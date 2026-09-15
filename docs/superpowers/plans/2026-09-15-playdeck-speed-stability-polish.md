# PlayDeck Speed / Stability / Polish Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make PlayDeck faster, stable for 100+ concurrent live users on Firebase, and polished, while swapping CodeMirror for Monaco.

**Architecture:** Firebase-only (Firestore + Auth + UploadThing for images). No Judge0. Stabilize first (rules + transactions + errors + server timers), then fix data/render hot paths, then swap editor to Monaco via stable DeckEditorApi, then split bundle and polish UX.

**Tech Stack:** Next.js 16.2.1, React 19, Firebase 11 (Firestore, Auth anonymous+Google), Reveal.js 6, Monaco via @monaco-editor/react (replacing @codemirror/* + @uiw/react-codemirror), marked + katex + isomorphic-dompurify, UploadThing, Tailwind 4, Vitest.

User decisions: Stability first, large live event scale, server-authoritative timers, Monaco over CodeMirror, ignore Judge0.

---

## Phase 0: Baseline + guardrails

**Files:**
- Modify: `next.config.mjs:1-11`, `eslint.config.mjs:1-18`
- Create: `app/loading.tsx`, `app/error.tsx`, `app/global-error.tsx`, `app/not-found.tsx`

- [ ] Step 1: Record baseline `pnpm build`, `tsc --noEmit`, `eslint`, Firestore read count for 1 vote
- [ ] Step 2: Add `experimental.optimizePackageImports: ["lucide-react","framer-motion"]`, `compiler.removeConsole` to `next.config.mjs`
- [ ] Step 3: Add route loading/error/not-found skeletons with `role=status` / `role=alert`
- [ ] Step 4: Commit `chore: baseline perf/lint guardrails`

## Phase 1.1: Lock Firestore rules (START NOW)

**Files:**
- Modify: `firestore.rules:79-106`
- Create: `firebase.json` (emulator), `test/firestore.rules.test.ts`

Current gaps:
- `joinCodes/{code}:102-106` any signed-in can create/update/delete, hijack `sessionId`, extend `expiresAt`
- `teamPrep/{prepId}:79-85` any signed-in can write any team's row
- `teams/{teamId}/powerups/{powerupId}:70-76` any signed-in can mint arbitrary powerups
- `players:30-41`, `pollVotes:43-50`, `questionSubmissions:58-64` no schema validation (`playPoints:1e9`, `optionIndex:9999`)

- [ ] Step 1: Write failing rules test for hijack/spoof/mint/overflow
- [ ] Step 2: Require presenterUid check for joinCodes write/delete, team membership for teamPrep/powerupSelections, presenter-only mint for powerups, schema checks for players/votes
- [ ] Step 3: Run `firebase emulators:exec "vitest run test/firestore.rules.test.ts"` – PASS
- [ ] Step 4: Commit `fix: lock Firestore rules for live sessions`

## Phase 1.2: Transactional mutations (next)

**Files:**
- Modify: `features/firestore/live-session-mutations.ts:396-438,444-478,675-698,792-822,1028-1198`
- Test: `features/firestore/live-session-mutations.test.ts`

- [ ] Replace `writeBatch` races in `joinTeam`, `purchasePowerup`, `upsertPollVote`, `startQuestion`, `resolveBattleRound` with `runTransaction` + compare-and-set on `battlePhase`
- [ ] Replace `.catch(()=>{})` at `:435,514,517,559,975` with typed `{ok,error}` + toast
- [ ] Verify double-join/double-spend/double-stop tests pass

## Phase 1.3: Error boundaries + join hardening

**Files:**
- Create: `features/slides/slide-error-boundary.tsx`
- Modify: `app/join/layout.tsx:13`, `features/firestore/auth-provider.tsx:55-85`, `app/join/page.tsx:112-131`, `features/firestore/hooks.ts`

- [ ] Add `ErrorBoundary` around `LiveRevealFollower`, `DeckRevealPresenter`, `JoinLiveSessionView`
- [ ] Surface `sessionState.error` with retry, fix anon-auth infinite loop, try/catch `localStorage`

## Phase 2: Server-authoritative timers

**Files:**
- Modify: `features/firestore/types.ts`, `live-session-mutations.ts:444-514`, `live-session-state.ts`, `deck-reveal-presenter.tsx:233,259-385`, `live-reveal-follower.tsx`, `firestore.rules`

- [ ] Add `questionStates/{key}: {status, openedAt, deadlineMs, durationSec}`, set via tx, validate in rules
- [ ] Derive countdown from `deadlineMs-Date.now()` at 500ms, followers share UI, `onStop` always passes `correctOptionIndex`
- [ ] Idempotent expiry tx `open->closed` when `now>=deadlineMs`

## Phase 3: Speed for large events

- Constrain `use-live-session.ts:43-87` listeners with `where+limit`, dedupe double-sub in `app/join/page.tsx:158`, memoize `aggregatePollCounts` in `live-session-state.ts:24-36`
- Debounce `deckSlidesToRevealModels` in `deck-editor-workspace.tsx:196-227` 150ms, cache `slideMarkdownToSafeHtml`
- Dynamic `import Reveal`, CodeMirror->Monaco lazy, `framer-motion` lazy; `next/image` for `render-slide-markdown.ts:105-111`; move `optimizeImageForSlide` off UI thread

## Phase 4: CodeMirror -> Monaco (approved, after stability)

CodeMirror surface (to remove):
- `package.json:27-33` `@codemirror/*`, `@uiw/*`
- `features/decks/components/deck-markdown-editor.tsx:1-378` main `@uiw/react-codemirror` + `markdown()`, `EditorSelection`, `EditorView`
- `features/decks/codemirror-ia-theme.ts:1-304` paper theme, `getSlideRanges`, `findBadgeLineNumber`, `slideNumberGutter`, `slideActiveHighlight`, syntax decos
- `features/decks/codemirror-markdown-formatting.ts:1-38` Mod-b/Mod-i
- `features/decks/codemirror-image-paste.ts:1-169` paste + `hasPendingImageUpload/replaceToken/deleteToken` (pure utils – keep)
- `features/decks/codemirror-image-drop.ts:1-103` drop
- `features/decks/codemirror-image-command.ts:1-37` `/image`+Enter
- Tests: `codemirror-ia-theme.test.ts` (uses `EditorState`), `codemirror-image-paste.test.ts` (pure – keep)

Monaco plan (keep `DeckEditorApi` stable so `deck-editor-workspace.tsx`, outline, syntax panel unchanged):
- [ ] Step 1: Extract pure `getSlideRanges`, `findSlideIndexForOffset`, `findBadgeLineNumber(lineText[])` to `features/decks/slide-marker-utils.ts` (no CM dep), update tests to use it
- [ ] Step 2: Extract pure image token utils to `features/decks/monaco-image-utils.ts` (re-export `hasPendingImageUpload/replaceToken/deleteToken`), update `deck-editor-workspace.tsx:29-30` imports
- [ ] Step 3: Add `monaco-editor` + `@monaco-editor/react`, remove `@codemirror/*` + `@uiw/*` from `package.json`
- [ ] Step 4: Rewrite `deck-markdown-editor.tsx` to `@monaco-editor/react` `Editor` `language=markdown`, `theme=playdeck-paper` via `monaco.editor.defineTheme`, `lineNumbers:false`, `wordWrap:on`, `glyphMargin:true`, decorations for slide badges/headings/breaks, actions for bold/italic, DOM `paste/drop` listeners + `onKeyDown` for `/image`+Enter, `next/dynamic(ssr:false)` wrapper
- [ ] Step 5: Re-implement `insertTextAtCursor/wrapSelection/appendSlideChunk/jumpToSlide` via `monaco.Range/Selection`, verify outline jump + syntax inserts + image upload flows
- [ ] Step 6: Run `tsc`, `eslint`, `vitest run features/decks/`, manual editor smoke

Tradeoff: Monaco bundle ~2MB (needs worker + lazy load) vs CodeMirror ~300KB, but wins authoring parity with VSCode, better a11y, no custom ViewPlugin churn per keystroke. Must lazy-load or LCP regresses.

## Phase 5: Polish

- Add `Skeleton/Toast/Alert/EmptyState` to `design-system/index.ts`, replace `alert/confirm` in `deck-card.tsx:34,80`, `present-deck-client.tsx:165-438`
- Fix a11y: `fieldset/legend` for options, `role=menu`, `role=alert`, `aria-live`, `prefers-reduced-motion`, touch-visible delete
- Fix `.prettierrc` stylesheet path, `target:ES2022`, update `README.md` + docs for Firebase live flow

## Verification

```bash
pnpm exec tsc --noEmit
pnpm exec eslint --max-warnings 0
pnpm test
pnpm build
firebase emulators:exec "vitest run test/firestore.rules.test.ts"
```

Large-event smoke: 2 presenters + 30 anon joiners, concurrent votes, kill presenter mid-timer, rejoin – no overfill, no negative points, countdown consistent.

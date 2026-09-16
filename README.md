# PlayDeck

Live interactive slide decks. Present with Reveal.js, engage 100+ concurrent audience members via Firebase live sessions (polls, questions, battle royale), author in Markdown with Monaco.

## Stack

- Next.js 16.2.1, React 19, Tailwind 4
- Firebase 11 (Firestore + Auth anonymous + Google), UploadThing for images
- Reveal.js 6 presenter/audience, Monaco markdown editor, Sonner toasts
- Vitest + Testing Library, Firestore emulator rules tests

## Quickstart

```bash
pnpm install
pnpm dev          # next dev --turbopack
pnpm build        # next build --webpack
pnpm typecheck    # tsc --noEmit
pnpm lint         # eslint
pnpm test         # vitest run
```

Firebase config lives in `features/firestore/firebase-app.ts` (env vars `NEXT_PUBLIC_FIREBASE_*`). Firestore rules in `firestore.rules`, emulator config in `firebase.json`.

## Firebase live flow

1. Presenter creates deck at `/presenter/decks`, edits Markdown (`features/decks/components/deck-markdown-editor.tsx` — Monaco, lazy-loaded SSR-off).
2. Presenter opens `/presenter/decks/[deckId]/present` → `PresentDeckClient` → **Go Live**:
   - `startLiveSession(db, uid, title, markdown, slideCount, index)` creates `liveSessions/{id}`
   - `registerJoinCode(db, sessionId, uid)` creates `joinCodes/{code}` (presenter-owned, expiring)
   - `setSessionJoinCode` links them; audience joins at `/join?code=XXXX`
3. Audience auth is anonymous (`auth-provider.tsx`), presenter is Google. All mutations in `live-session-mutations.ts` use `runTransaction` + compare-and-set (`battlePhase`, `questionStates/{key}: {status, openedAt, deadlineMs}`).
4. Countdowns are server-authoritative: `deadlineMs - Date.now()` at 500ms tick, shared by `deck-reveal-presenter.tsx` and `live-reveal-follower.tsx`. Expiry is idempotent `open → closed` tx.
5. End live tears down `endLiveSession` + `deleteJoinCode` on `pagehide`/unmount (best-effort).

Collections: `liveSessions`, `joinCodes`, `players`, `pollVotes`, `questionStates`, `questionSubmissions`, `teams`, `teamPrep`, `powerupSelections`, `roundSummaries`.

## Rules + large-event smoke

```bash
firebase emulators:exec "vitest run test/firestore.rules.test.ts"
```

Rules enforce: presenter-only `joinCodes` writes, team membership for `teamPrep`/`powerupSelections`, presenter-only powerup mint, schema checks (`optionIndex 0..20`, `playPoints` bounds).

Smoke: 2 presenters + 30 anon joiners, concurrent votes, kill presenter mid-timer, rejoin — expect no overfill, no negative points, consistent countdown.

## Design system

Primitives in `design-system/` (`cn`, `Button`, `Card`, `Input`, `Textarea`, `Dialog`, `Skeleton`, `Alert`, `EmptyState`, `Toaster`/`toast` via Sonner). Toasts: `toast.error/success(...)` with `richColors`, mounted once in `app/layout.tsx`. Dialogs replace all native `alert/confirm`.

A11y: poll/question options use `fieldset/legend`, errors use `role=alert`, loading uses `role=status` + `aria-live`, animations respect `prefers-reduced-motion` (`motion-reduce:` + `useReducedMotion`).

## Authoring Markdown

- `---` splits slides, `?` prompt + `A/B/C` = poll, `Q:` + options + `✓` = question
- `/image` + Enter inserts UploadThing image token, paste/drop supported
- Slide ranges/badges: `slide-marker-utils.ts` (pure, tested)

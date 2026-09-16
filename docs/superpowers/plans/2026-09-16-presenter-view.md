# Presenter View Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add Canva-style Presenter View: `Present` splits into `Full screen` / `Presenter view`; Presenter view opens a popup controller (current slide + filmstrip + timer + Notes / PlayDeck Live tabs) while the main tab becomes a clean audience display; Speaker Notes authored via markdown convention with no Firestore schema migration.

**Architecture:** Strip-notes-first parsing so `pollKey`/`questionKey` stay stable; single `BroadcastChannel` per deck for instant local slide + session handoff, Firestore remains source of truth for remote students; popup owns all `DeckLiveControls` mutations, audience window is read-only; reuse `GridSlideThumbnail` / `RevealSlideBody` for static previews to avoid two live Reveal.js instances fighting.

**Tech Stack:** Next.js App Router (`searchParams.role`), `BroadcastChannel` + `localStorage` fallback, existing Firestore live-session hooks/mutations, `@base-ui/react` for menu (no Dropdown in `design-system/index.ts`), `vitest run`, `tsc --noEmit`.

---

## Locked decisions

- Notes = markdown convention (`::: notes ... :::`), not a new `DeckSlideItem.notes` field. No Firestore migration; old decks keep working.
- Popup = controller, main tab = audience display. Current tab navigates to `?role=audience`, popup opens `?role=presenter` (screen-share the audience tab, read notes in popup).
- Full parity live controls in popup (Go Live/End, poll/question, lobby, teams, battle royale).
- Present menu has two options only for v1: `Full screen` + `Presenter view`. No Present-and-record / Autoplay.

## Notes convention (applies to all phases)

Poll parser (`features/decks/parse-slide-poll.ts:160-162`) and question parser (`features/decks/parse-slide-question.ts:233-238`) reject trailing content. Code parser (`features/decks/parse-slide-code.ts:11`) requires the body to be exactly one fence. So notes **must be stripped before** all other parsing:

```markdown
# AlphaMeow
Slide body here...

::: notes
Hi! Welcome to our AI project... (presenter only)
:::
```

```ts
// features/presenter-view/speaker-notes.ts
const NOTES_RE = /^[ \t]*:::[ \t]*notes[ \t]*\r?\n([\s\S]*?)\r?\n[ \t]*:::[ \t]*$/m;
export function extractSpeakerNotes(body: string): string | null { /* last match wins, trim */ }
export function stripSpeakerNotes(body: string): string { /* remove all matches, collapse >2 blank lines */ }
export function splitSlideNotes(body: string): { content: string; notes: string | null }
```

Rules: last `::: notes` block wins; stripped body feeds `computePollKey`/`computeQuestionKey`; audience HTML never sees notes; empty notes → Notes tab shows empty state with "Add `::: notes` in editor" hint.

## File map

**Create (`features/presenter-view/`):**
- `speaker-notes.ts` — `extractSpeakerNotes()`, `stripSpeakerNotes()`, `splitSlideNotes()`
- `speaker-notes.test.ts`
- `presenter-channel.ts` — `BroadcastChannel` wrapper + `localStorage` fallback, name `playdeck-presenter-${deckId}`
- `presenter-channel.test.ts`
- `use-presenter-timer.ts` — wall clock + elapsed + pause/restart
- `use-presenter-timer.test.ts`
- `presenter-view-shell.tsx` — Canva layout: top bar, current slide, filmstrip, Notes/Live tabs
- `upcoming-strip.tsx` — filmstrip thumbnails
- `speaker-notes-panel.tsx` — notes render + `− A A +` font-size controls
- `live-tab.tsx` — full-parity live controls UI (or folded into shell if small)
- `present-menu.tsx` — `Full screen` / `Presenter view` split button
- `use-live-controls.ts` — extracted from `present-deck-client.tsx:170-552` (recommended; else prop-drill)

**Modify:**
- `features/decks/slide-markdown-document.ts:104-212` — `stripSpeakerNotes()` before poll/question/code parsing in `deckSlidesToRevealModels()`
- `features/decks/render-slide-markdown.ts:154-172` — notes never reach `slideMarkdownToSafeHtml` (covered by strip above; no change if strip is complete)
- `features/slides/deck-reveal-presenter.tsx:454-964` — `role: "full" | "audience" | "presenter"` prop; audience hides header controls
- `features/decks/components/deck-markdown-workspace.tsx:18-94` — replace `Present` Link with `PresentMenu`
- `features/decks/components/present-deck-client.tsx:80-634` — handle `?role=&channel=`, broadcast slide/session, audience read-only
- `app/presenter/(dashboard)/decks/[deckId]/present/page.tsx:12-32` — parse `role` + `channel` searchParams, pass through
- `features/decks/components/deck-syntax-help-panel.tsx` — add `::: notes` snippet

**Channel message shape (shared):**

```ts
export type PresenterMsg =
  | { type: "slide"; index: number }
  | { type: "live-session"; sessionId: string; joinCode: string | null }
  | { type: "close" };
```

---

## Phase 1: Speaker notes foundation

Goal: notes convention parsed, stripped before slide parsing, keys stable, audience never renders notes.

### Task 1.1: Notes parse/strip module

**Files:**
- Create: `features/presenter-view/speaker-notes.ts`
- Test: `features/presenter-view/speaker-notes.test.ts`

- [ ] **Step 1: Write the failing test**

```ts
import { describe, expect, it } from "vitest";
import { extractSpeakerNotes, stripSpeakerNotes } from "./speaker-notes";

describe("speaker-notes", () => {
  it("extracts trailing ::: notes block", () => {
    const body = "Hello\n\n::: notes\nSecret\n:::";
    expect(extractSpeakerNotes(body)).toBe("Secret");
    expect(stripSpeakerNotes(body).trim()).toBe("Hello");
  });
  it("returns null when absent", () => {
    expect(extractSpeakerNotes("Just body")).toBeNull();
  });
  it("last block wins", () => {
    const body = "A\n\n::: notes\nFirst\n:::\n\n::: notes\nSecond\n:::";
    expect(extractSpeakerNotes(body)).toBe("Second");
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm vitest run features/presenter-view/speaker-notes.test.ts`
Expected: FAIL with module not found.

- [ ] **Step 3: Write minimal implementation** (`speaker-notes.ts` per convention above)

- [ ] **Step 4: Run test to verify it passes**

Run: `pnpm vitest run features/presenter-view/speaker-notes.test.ts`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add features/presenter-view/speaker-notes.ts features/presenter-view/speaker-notes.test.ts
git commit -m "feat: add speaker notes markdown convention"
```

### Task 1.2: Strip notes before reveal models

**Files:**
- Modify: `features/decks/slide-markdown-document.ts:104-112`
- Test: `features/decks/slide-markdown-document.test.ts`

- [ ] **Step 1: Write the failing test**

```ts
it("keeps pollKey stable when notes appended", () => {
  const base = [{ title: "P", body: "? Q?\n\n1. A\n2. B" }];
  const withNotes = [{ title: "P", body: "? Q?\n\n1. A\n2. B\n\n::: notes\nHi\n:::" }];
  expect(deckSlidesToRevealModels(withNotes)[0]?.poll?.pollKey)
    .toBe(deckSlidesToRevealModels(base)[0]?.poll?.pollKey);
  expect(deckSlidesToRevealModels(withNotes)[0]?.html).not.toContain("Hi");
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm vitest run features/decks/slide-markdown-document.test.ts`
Expected: FAIL (poll becomes invalid / key changes / html leaks notes)

- [ ] **Step 3: Write minimal implementation**

In `deckSlidesToRevealModels`, map slides to stripped bodies first:

```ts
import { stripSpeakerNotes } from "@/features/presenter-view/speaker-notes";
// at top of deckSlidesToRevealModels:
slides = slides.map((s) => ({ ...s, body: stripSpeakerNotes(s.body) }));
```

Also add a `notes: string | null` field to `RevealSlideModel` (`features/decks/slide-timeline.ts`) extracted from the original body, so the presenter shell does not re-parse.

- [ ] **Step 4: Run tests to verify they pass**

Run: `pnpm vitest run features/decks/slide-markdown-document.test.ts features/presenter-view/speaker-notes.test.ts`
Expected: PASS. Then: `pnpm typecheck` (`tsc --noEmit`) clean.

- [ ] **Step 5: Commit**

```bash
git add features/decks/slide-markdown-document.ts features/decks/slide-timeline.ts features/decks/slide-markdown-document.test.ts
git commit -m "fix: strip speaker notes before slide parsing"
```

### Task 1.3: Editor discoverability

**Files:**
- Modify: `features/decks/components/deck-syntax-help-panel.tsx`

- [ ] **Step 1: Add a `::: notes` insert snippet** (`Notes` → appends `\n\n::: notes\n\n:::`)
- [ ] **Step 2: Manual verify in editor** (`pnpm dev`, insert snippet, save)
- [ ] **Step 3: Commit**

```bash
git add features/decks/components/deck-syntax-help-panel.tsx
git commit -m "feat: add speaker notes snippet to editor help"
```

**Phase 1 exit criteria:** `pollKey`/`questionKey` unchanged by notes edits; audience HTML never contains notes; `pnpm test` green.

---

## Phase 2: Dual-window plumbing

Goal: `?role=audience|presenter&channel=` routing, instant local slide sync, session handoff, read-only audience display.

### Task 2.1: Local sync channel

**Files:**
- Create: `features/presenter-view/presenter-channel.ts`
- Test: `features/presenter-view/presenter-channel.test.ts`

- [ ] **Step 1: Write the failing test**

```ts
// channel name is `playdeck-presenter-${deckId}`;
// post({type:"slide", index:2}) reaches subscriber;
// post({type:"live-session", sessionId, joinCode}) reaches subscriber;
// unsubscribe stops delivery.
```

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm vitest run features/presenter-view/presenter-channel.test.ts`
Expected: FAIL with module not found.

- [ ] **Step 3: Write minimal implementation**

```ts
import type { PresenterMsg } from "./presenter-channel-types"; // or inline
export function presenterChannelName(deckId: string) { return `playdeck-presenter-${deckId}`; }
export function createPresenterChannel(deckId: string, channelId?: string) {
  // BroadcastChannel(channelId ?? name) with localStorage `storage`-event fallback
  // API: { post(msg: PresenterMsg): void; subscribe(fn): () => void; close(): void }
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `pnpm vitest run features/presenter-view/presenter-channel.test.ts`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add features/presenter-view/presenter-channel.ts features/presenter-view/presenter-channel.test.ts
git commit -m "feat: add presenter broadcast channel"
```

### Task 2.2: Role routing + audience read-only mode

**Files:**
- Modify: `app/presenter/(dashboard)/decks/[deckId]/present/page.tsx:12-32`
- Modify: `features/decks/components/present-deck-client.tsx:80-634`
- Modify: `features/slides/deck-reveal-presenter.tsx:454-964`

- [ ] **Step 1: Page parses searchParams**

```tsx
// page.tsx: extend searchParams to { slide?: string; role?: string; channel?: string }
// role = role === "audience" || role === "presenter" ? role : "full"
// pass { deckId, initialSlideIndex, role, channel } to PresentDeckClient
```

- [ ] **Step 2: `DeckRevealPresenter` accepts `role?: "full" | "audience" | "presenter"`** (default `"full"`). When `role === "audience"`: hide the Go Live / question / poll / Lobby / End Live button group (`deck-reveal-presenter.tsx:840-952`), keep prev/next + grid; show a small "Audience display — controlled by presenter view" badge in the header.
- [ ] **Step 3: `PresentDeckClient` audience behavior:** subscribe to channel `slide` messages → `goToSlide(i)`; on `live-session` message + `localStorage playdeck-live-${deckId}` keys, attach to that session instead of creating a new one; never call `handleGoLive` when `role === "audience"`.
- [ ] **Step 4: Manual verify:** `pnpm dev`, open `/present?role=audience`, confirm no live buttons and slide follows channel messages (test with two tabs).
- [ ] **Step 5: Commit**

```bash
git add app/presenter/ features/decks/components/present-deck-client.tsx features/slides/deck-reveal-presenter.tsx
git commit -m "feat: add audience role to present page"
```

### Task 2.3: Session handoff + teardown

**Files:**
- Modify: `features/decks/components/present-deck-client.tsx:170-232,314-329,554-574`

- [ ] **Step 1: Presenter (`role=presenter`) owns `handleGoLive`;** on success broadcast `{ type: "live-session", sessionId, joinCode }` and persist `localStorage["playdeck-live-${deckId}"] = JSON.stringify({ sessionId, joinCode, channel })`.
- [ ] **Step 2: Audience attaches on receipt;** on mount also reads `localStorage` for refresh recovery.
- [ ] **Step 3: Teardown:** presenter popup `pagehide` posts `{ type: "close" }` but does NOT auto-end the session if the audience window is still open — explicit End Live only. Document this in code comment (avoids killing a live class when the popup is accidentally closed).
- [ ] **Step 4: Unit-test handoff keys + manual two-window Go Live test**
- [ ] **Step 5: Commit**

```bash
git add features/decks/components/present-deck-client.tsx features/presenter-view/presenter-channel.ts
git commit -m "feat: presenter session handoff"
```

**Phase 2 exit criteria:** two windows on the same `channel` stay in slide sync; only the presenter window can create/end the live session; refresh of either window recovers.

---

## Phase 3: Present menu

Goal: `Present` split button with exactly two options, matching the requested copy.

### Task 3.1: PresentMenu component

**Files:**
- Create: `features/presenter-view/present-menu.tsx`
- Modify: `features/decks/components/deck-markdown-workspace.tsx:18-94`

- [ ] **Step 1: Build menu with `@base-ui/react` popover** (there is no Dropdown/Menu export in `design-system/index.ts`; follow the existing `Dialog` pattern from `@base-ui/react/dialog`). Items:
  - `Full screen` / `Present in full screen` → navigate to existing `presentHref`
  - `Presenter view` / `View notes and upcoming slides` → `onPresenterView()`:
```ts
const channel = `pd-${deckId}-${Date.now().toString(36)}`;
localStorage.setItem(`playdeck-channel-${deckId}`, channel);
window.location.href = `${presentHref}?role=audience&channel=${channel}`;
window.open(`${presentHref}?role=presenter&channel=${channel}`, "playdeck-presenter", "width=1280,height=860,popup=yes");
```
Popup-blocked (`window.open` returns null) → `toast.error("Allow popups…")` with an "Open anyway" action that opens the presenter URL in a `_blank` tab.

- [ ] **Step 2: Respect existing `presentDisabled` state** (dirty / uploading / saving) exactly like the current button, with the same tooltip titles.
- [ ] **Step 3: Swap the `Present` Link in `deck-markdown-workspace.tsx` for `PresentMenu`;** keep styling (`rounded-full bg-neutral-900`, `Play` icon).
- [ ] **Step 4: Manual verify in editor** (both options, disabled state, popup-blocked fallback)
- [ ] **Step 5: Commit**

```bash
git add features/presenter-view/present-menu.tsx features/decks/components/deck-markdown-workspace.tsx
git commit -m "feat: add present fullscreen vs presenter view menu"
```

**Phase 3 exit criteria:** editor header offers Full screen (unchanged behavior) + Presenter view (dual-window open); disabled states preserved.

---

## Phase 4: Presenter console UI (Canva layout)

Goal: popup window with top timer bar, current slide, upcoming filmstrip, Notes tab. No live controls yet (Phase 5).

### Task 4.1: Timer hook

**Files:**
- Create: `features/presenter-view/use-presenter-timer.ts`
- Test: `features/presenter-view/use-presenter-timer.test.ts`

- [ ] **Step 1: Write failing test** (starts at 0, ticks while running, pause freezes, restart resets; wall clock formatted like `10:09am`)
- [ ] **Step 2: Run, expect FAIL** (`pnpm vitest run features/presenter-view/use-presenter-timer.test.ts`)
- [ ] **Step 3: Implement with `setInterval`, refs for pause** (local-only; not synced to Firestore — YAGNI)
- [ ] **Step 4: Re-run, expect PASS**
- [ ] **Step 5: Commit** `feat: add presenter timer hook`

### Task 4.2: Shell + filmstrip + notes panel

**Files:**
- Create: `features/presenter-view/presenter-view-shell.tsx`, `upcoming-strip.tsx`, `speaker-notes-panel.tsx`

Layout mirrors the reference screenshot:
- Top dark bar: wall clock, elapsed `00:08` + pause/restart, slide `n/N`, `End Live` (Phase 5 wires it; disabled until then), `X` close
- Center: current slide static preview — reuse `RevealSlideBody` with fixed `activeIndex` or `GridSlideThumbnail variant="presenter"`. Do NOT mount a second full `DeckRevealPresenter` (avoids two Reveal.js instances fighting).
- Filmstrip below: next 3–4 thumbs, click → broadcast `{ type: "slide" }` + `updateLiveSlideIndex` (prop callback)
- Right: tabs `Notes` / `PlayDeck Live` (Live shows placeholder until Phase 5); Notes = large text from slide `notes`, `− A A +` font-size controls (local state), pencil hint "Edit in deck"
- Keyboard: `←/→` nav, `Space` next

- [ ] **Step 1: Shell renders mocked slides + notes** (test with `@testing-library/react`)
- [ ] **Step 2: Filmstrip click calls `onGoToSlide(i)`** (test)
- [ ] **Step 3: Notes font-size controls adjust size** (test or manual)
- [ ] **Step 4: Run** `pnpm vitest run features/presenter-view/`
- [ ] **Step 5: Commit** `feat: add presenter view shell`

**Phase 4 exit criteria:** popup shows current slide, upcoming strip navigates both windows, timer runs, Notes tab renders `::: notes` content.

---

## Phase 5: Live controls parity

Goal: `PlayDeck Live` tab owns every live mutation; audience window stays read-only.

### Task 5.1 (recommended): Extract `use-live-controls`

**Files:**
- Create: `features/presenter-view/use-live-controls.ts`
- Modify: `features/decks/components/present-deck-client.tsx:170-552`

- [ ] **Step 1: Move `handleGoLive`, `handleSlideIndexSync`, `handleChangeCode`, `handleClosePoll`, `handleStart/Stop/ExpireQuestion`, `handleSetLobbyVisible`, `handleKickPlayer`, team formation/assign/open/autoassign, `handleStartGameStore/Gameplay`, `handleResetBattleRound`, `handleShowBattleLog/Podium/LeaveAfterPodium`, `handleEndLive`, teardown effects** into the hook with identical signatures.
- [ ] **Step 2: `PresentDeckClient` consumes the hook;** `pnpm typecheck` + `pnpm test` green, present flow manually smoke-tested (no behavior change).
- [ ] **Step 3: Commit** `refactor: extract live controls hook`

### Task 5.2: Live tab wiring

**Files:**
- Create/modify: `features/presenter-view/live-tab.tsx` (or section in shell)

Must expose, wired to the same mutations via `DeckLiveControls` props: join code + copy + `onChangeCode`, attendance count, `Launch / End & Reveal` (question, with duration), `Countdown / End Poll`, `Lobby` toggle, team formation (`onStartTeamFormation`, `onAssignTeamLeader`, `onOpenTeamJoining`, `onAutoAssignTeams`), store/gameplay (`onStartGameStore`, `onStartGameplay`), battle (`onResetBattleRound`, `onShowBattleLog`, `onShowPodium`, `onLeaveBattleRoyaleAfterPodium`), `End Live`. Reuse `usePollTally` / `useQuestionTally` / `questionStatus` (see `deck-reveal-presenter.tsx:485-504`).

- [ ] **Step 1: Render Live tab against a mocked `LiveBundle`;** assert each button calls the right callback with the right key.
- [ ] **Step 2: Run** `pnpm vitest run features/presenter-view/`
- [ ] **Step 3: Commit** `feat: wire full live controls into presenter view`

**Phase 5 exit criteria:** a full class can be run from the popup alone: Go Live → questions/polls → lobby/teams → battle flow → End Live; audience window + student clients follow via Firestore.

---

## Phase 6: Verification + docs

### Task 6.1: Full verification

- [ ] **Step 1: Run** `pnpm typecheck && pnpm lint && pnpm test` — all green
- [ ] **Step 2: Manual end-to-end script:**
  1. Editor → `Present` chevron → `Presenter view` → audience tab + popup open
  2. Notes render for each slide; `− A A +` resizes
  3. Prev/next + filmstrip click sync both windows
  4. Go Live in popup → join code appears in popup AND audience lobby
  5. Launch question, countdown expiry, End & Reveal, End Poll, Lobby toggle
  6. Team formation + battle royale controls (if deck has them)
  7. Refresh popup → session recovers; End Live → both windows clean up
- [ ] **Step 3: Fix fallout, commit** `fix: presenter view verification follow-ups`

### Task 6.2: Docs

- [ ] Empty-state copy in Notes tab explains `::: notes` with one-line example
- [ ] If a presenter onboarding doc exists, add the two Present options; otherwise the snippet + empty state suffice (YAGNI — no new docs page)
- [ ] **Commit** `docs: presenter view usage`

---

## Risks / non-goals

- **Popup blockers:** `window.open` must run synchronously in the click handler; fallback opens a tab + toast.
- **Two Reveal instances:** popup uses static previews only — never mount `DeckRevealPresenter` twice.
- **Frozen `LiveSession.markdown` includes notes:** fine — audience strips at render.
- **`role` in URL is spoofable:** acceptable — Firestore rules still enforce `presenterUid`; the role only hides UI.
- **Non-goals for v1:** Present-and-record, Autoplay, editing notes inside the popup (edit stays in the deck editor), drawing/annotation toolbar icons from the screenshot.

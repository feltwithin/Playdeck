# PlayDeck

Live interactive slide decks. Present with Reveal.js, engage 100+ concurrent audience members via Jazz live sessions (polls, questions), author in Markdown with Monaco.

## Stack

- Next.js 16.2.1, React 19, Tailwind 4
- Jazz v2 alpha (local-first relational sync + local-first identities), UploadThing for images
- Reveal.js 6 presenter/audience, Monaco markdown editor, Sonner toasts
- Vitest + Testing Library, local Jazz authority tests + permission tests

## Quickstart

```bash
pnpm install
pnpm dev          # next dev --turbopack (withJazz: embedded server + schema push)
pnpm build        # next build --webpack
pnpm typecheck    # tsc --noEmit
pnpm lint         # eslint
pnpm test         # vitest run
```

Jazz schema lives in `schema.ts` + row-level permissions in `permissions.ts` (env vars `NEXT_PUBLIC_JAZZ_APP_ID` / `NEXT_PUBLIC_JAZZ_SERVER_URL`; the `withJazz` Next plugin generates them into `.env` on first dev run). Data layer in `features/live/` (`jazz-provider.tsx`, `auth-provider.tsx`, mutations, hooks).

For production (or any schema change on a shared app): `pnpm dlx jazz-tools@alpha deploy <appId>` publishes the migration + schema + permissions in one step. After a column type change (e.g. `deckId` string→uuid), clear the browser’s IndexedDB for that Jazz `appId` so the client does not keep a stale schema view.

## Jazz live flow

1. Presenter creates deck at `/presenter/decks`, edits Markdown (`features/decks/components/deck-markdown-editor.tsx` — Monaco, lazy-loaded SSR-off).
2. Presenter opens `/presenter/decks/[deckId]/present` → `PresentDeckClient` → **Go Live**:
   - `goLive(db, uid, deckId, title, markdown, slideCount, index)` inserts or resumes a `liveSessions` row (one live session per presenter+deck) with a join code on the same row
   - Audience joins at `/join?code=XXXXXX` via `resolveJoinCode` (6-digit code)
3. Everyone gets an automatic local-first Jazz identity; presenters/students sign in with Clerk. Contested mutations in `live-session-mutations.ts` use `db.exclusiveTransaction` + compare-and-set (`openQuestionKey`, `awardsSettled`).
4. Countdowns are server-authoritative: `deadlineMs - Date.now()` at 500ms tick, shared by `deck-reveal-presenter.tsx` and `live-reveal-follower.tsx`. Expiry is idempotent `open → revealed`.
5. Explicit End Live / Exit sets `status: "ended"` and clears `joinCode`. Refresh does **not** end the class — windows re-attach by querying the live row for the deck.

Tables: `liveSessions`, `players`, `pollVotes`, `questionStates`, `questionSubmissions`, `questionResults`.

## Auth model

Local-first identities for everyone — audience joins with just a display name, no signup. Presenter profiles (name + email) are per-device in `localStorage`; email passwords are accepted but not verified, so the same email on another device is a separate profile. Verified JWT issuance is explicitly future work.

## Permissions + large-event smoke

```bash
pnpm exec vitest run test/jazz-permissions.test.ts
pnpm exec vitest run features/live/live-transactions.test.ts features/live/live-questions.test.ts
```

Permissions enforce: presenter-private `decks`, presenter-only session/result writes, self-only votes/answers (presenter reads tallies), world-readable live sessions (the join code is the capability).

Smoke: 2 presenters + 30 guests, concurrent votes, kill presenter mid-timer, rejoin — expect no overfill, no negative points, consistent countdown.

## Design system

Primitives in `design-system/` (`cn`, `Button`, `Card`, `Input`, `Textarea`, `Dialog`, `Skeleton`, `Alert`, `EmptyState`, `Toaster`/`toast` via Sonner). Toasts: `toast.error/success(...)` with `richColors`, mounted once in `app/layout.tsx`. Dialogs replace all native `alert/confirm`.

A11y: poll/question options use `fieldset/legend`, errors use `role=alert`, loading uses `role=status` + `aria-live`, animations respect `prefers-reduced-motion` (`motion-reduce:` + `useReducedMotion`).

## Authoring Markdown

- `---` splits slides, `?` prompt + `A/B/C` = poll, `?` prompt + `{correct}` = question, optional `**Explain:**` shown when the question ends
- `/image` + Enter inserts UploadThing image token, paste/drop supported
- Slide ranges/badges: `slide-marker-utils.ts` (pure, tested)

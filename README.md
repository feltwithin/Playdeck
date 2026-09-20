# PlayDeck

Live interactive slide decks. Present with Reveal.js, engage 100+ concurrent audience members via Convex live sessions (polls, questions), author in Markdown with Monaco.

## Stack

- Next.js 16.2.1, React 19, Tailwind 4
- Convex (reactive database + functions), Clerk auth, UploadThing for images
- Reveal.js 6 presenter/audience, Monaco markdown editor, Sonner toasts
- Vitest + Testing Library, `convex-test` backend suites + component tests

## Quickstart

```bash
pnpm install
npx convex dev    # sync schema/functions to the dev deployment (keep running)
pnpm dev          # next dev --turbopack
pnpm build        # next build --webpack
pnpm typecheck    # tsc --noEmit
pnpm lint         # eslint
pnpm test         # vitest run
```

Backend lives in `convex/`: `schema.ts` (tables + indexes), `decks.ts`, `liveSessions.ts`, `players.ts`, `polls.ts`, `questions.ts`, `takeaway.ts`, plus shared pure helpers in `convex/lib/`. Auth is Clerk (`convex/auth.config.ts` verifies the `convex` JWT template). The client data layer lives in `features/live/` (`convex-provider.tsx`, `auth-provider.tsx`, `use-*.ts`, mutation adapters).

Convex deployment env: `npx convex env set CLERK_JWT_ISSUER_DOMAIN https://<instance>.clerk.accounts.dev`. Client env in `.env.local`: `NEXT_PUBLIC_CONVEX_URL` (+ `CONVEX_DEPLOYMENT`). Deploy with `npx convex deploy`.

## Live flow

1. Presenter creates deck at `/presenter/decks`, edits Markdown (`features/decks/components/deck-markdown-editor.tsx` — Monaco, lazy-loaded SSR-off).
2. Presenter opens `/presenter/decks/[deckId]/present` → `PresentDeckClient` → **Go Live**:
   - `goLive` inserts or resumes a `liveSessions` row (one live session per presenter+deck) with a join code on the same row
   - Audience joins at `/join?code=XXXXXX` via `resolveJoinCode` (6-digit code)
3. Everyone signs in with Clerk; Convex derives the identity server-side. Contested writes run as serializable Convex mutations with compare-and-set guards (`openQuestionKey`, `awardsSettled`), and question expiry is scheduled server-side (`ctx.scheduler`).
4. Countdowns are server-authoritative: `deadlineMs - Date.now()` at 500ms tick, shared by `deck-reveal-presenter.tsx` and `live-reveal-follower.tsx`. Expiry is idempotent `open → revealed`.
5. Explicit End Live / Exit sets `status: "ended"` and clears `joinCode`. Refresh does **not** end the class — windows re-attach by querying the live row for the deck.

Tables: `liveSessions`, `players`, `pollVotes`, `questionStates`, `questionSubmissions`, `questionResults`.

## Auth model

Clerk owns identity for everyone (students and presenters). The Convex identity is the JWT `tokenIdentifier`, stored in `ownerId` / `presenterId` / `uid` fields; roles come from Clerk metadata and are enforced in the UI (`PresenterAuthGuard`), while every server function authorizes by ownership.

## Permissions + large-event smoke

```bash
pnpm exec vitest run convex
```

Authorization is enforced inside Convex functions: presenter-private `decks`, presenter-only session/result writes, self-only votes/answers (presenter reads tallies), authenticated reads for live sessions (the join code is the capability).

Smoke: 2 presenters + 30 guests, concurrent votes, kill presenter mid-timer, rejoin — expect no overfill, no negative points, consistent countdown.

## Design system

Primitives in `design-system/` (`cn`, `Button`, `Card`, `Input`, `Textarea`, `Dialog`, `Skeleton`, `Alert`, `EmptyState`, `Toaster`/`toast` via Sonner). Toasts: `toast.error/success(...)` with `richColors`, mounted once in `app/layout.tsx`. Dialogs replace all native `alert/confirm`.

A11y: poll/question options use `fieldset/legend`, errors use `role=alert`, loading uses `role=status` + `aria-live`, animations respect `prefers-reduced-motion` (`motion-reduce:` + `useReducedMotion`).

## Authoring Markdown

- `---` splits slides, `?` prompt + `A/B/C` = poll, `?` prompt + `{correct}` = question, optional `**Explain:**` shown when the question ends
- `/image` + Enter inserts UploadThing image token, paste/drop supported
- Slide ranges/badges: `slide-marker-utils.ts` (pure, tested)

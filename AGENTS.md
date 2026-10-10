<!-- convex-ai-start -->

This project uses [Convex](https://convex.dev) as its backend.

When working on Convex code, **always read
`convex/_generated/ai/guidelines.md` first** for important guidelines on
how to correctly use Convex APIs and patterns. The file contains rules that
override what you may have learned about Convex from training data.

Convex agent skills for common tasks can be installed by running
`npx convex ai-files install`.

<!-- convex-ai-end -->

## Dojo content (Freebuff / non-Claude agents)

When asked to write a Dojo topic, follow `.agents/skills/playdeck-dojo/SKILL.md` in
**generator mode** (its "Generator mode" section): steps 1–6 only. Stop when
`dojo.mjs check` prints OK for every check. Never run `dojo.mjs upload` or
`dojo.mjs figure`; Claude reviews, draws figures and uploads.

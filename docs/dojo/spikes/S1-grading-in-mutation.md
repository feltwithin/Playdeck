# S1: grading inside a Convex mutation (dropped)

Date: 2026-10-10 · Verdict: **not needed**

Dropped before it was measured. Grading moved to the browser (SPEC decision 6):
the served item ships with its answer key, the client grades it with
`gradeInput`, the same code TakeAway uses, and submits `correct` together with
the raw response. If a student cheats, only their own model is wrong, which is
accepted.

Consequences, already written into the spec:

- `submitAttempt` stays one mutation and trusts `correct` (engine.md §14).
- Feedback is instant, because there is no round trip before showing correct or incorrect.
- Answer-key re-grades run in the admin's browser with the same grader, and
  `regradeItemBatch` writes the results (engine.md §10).
- Data-model invariant 1 is now "every answer attempt stores its raw response
  and the answerHash it was graded against".
- Convex never needs Compute Engine to grade. Templates were dropped later
  (2026-10-10), so it never evaluates LaTeX at publish either.

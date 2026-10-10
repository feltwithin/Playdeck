# Mistake tags

Every wrong MCQ option names the mistake that produces it: `3. 0.0090 {mistake=swapped-p}`. The
tag must be a key in the topic's front-matter `mistakes:` map. Its message is shown when a
student picks that option, so write it **to the student**: specific, short and kind.

```yaml
mistakes:
  swapped-p: "Check which outcome is the success: here p is the chance of a defect, not of a good part."
  off-by-one: "“At least 3” includes 3, so the sum starts at x = 3."
  no-complement: "This is P(X ≤ 2). The question asks for the other side: 1 − P(X ≤ 2)."
```

## Naming

- Lowercase-dashed, describing the **error**, not the option: `sign-error`, `forgot-coefficient`,
  `wrong-tail`, not `option-b` or `wrong`.
- One tag per distinct mistake, reused across items. Aim for 4–8 tags per topic.

## Finding good distractors

Work the problem the way a student who makes each mistake would, and **compute** that value with
`check-answers.mjs`. A distractor that no real mistake produces teaches nothing.

| Subject | Typical mistakes |
|---|---|
| Probability | swapped p and 1 − p, wrong tail, inclusive/exclusive bound off by one, forgot the binomial coefficient, forgot the complement |
| Algebra | sign error when moving a term, divided only one side, distributed wrongly, dropped a root |
| Sequences/series | off-by-one in the number of terms, used $a_n$ instead of $S_n$, wrong first term, ratio inverted |
| Calculus | forgot the chain rule, power rule on a constant, lost the constant of integration, wrong limits |
| Matrices | multiplied in the wrong order, added instead of multiplied entries, determinant sign error, transposed by mistake |

## Messages

- Say what went wrong and how to fix it in one or two sentences; no "Wrong!".
- Refer to the question's own words ("at least", "without replacement").
- Use `$…$` math freely; it renders.

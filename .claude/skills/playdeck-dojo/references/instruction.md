# Be instructional, not concise

A Dojo solution is a **lesson in miniature**, not an answer key. The student opens it because they
were stuck or wrong; a line of algebra they could not produce themselves does not help them.
Write it the way Math Academy does: a tutor talking through the problem, naming each move and
saying *why* it is the right move, so the student could do the next problem alone.

**Default to long and explicit.** Terse is the failure mode. If you are choosing between a step
that states the result and a step that explains how you got it, write the second.

## Start from MA's worked solution, then do better

Each item is linked to an MA sample, and that sample belongs to an MA worked example
(`_Variant of example: …_` in the brief). **Open that worked solution before writing.** It is
the model for the outline: how MA sets up ("Let $a_n = \dots$. To apply the test we need to
check two things…"), which conditions it checks, and in what order, and how it concludes ("…so by
the alternating series test the series converges"). Follow the same outline in your own words,
with your item's numbers. Then improve on it where MA is thin:

- MA often skips the cue. Say *why* this method (the cue in the problem).
- MA often jumps over algebra ("Clearly, the sequence is decreasing"). Show it, or say why it is
  clear (a bigger denominator gives a smaller fraction).
- MA rarely checks. Add the sanity check or the trap (step 5 below).
- Never copy MA's sentences (`originality.mjs` checks the solutions too).

For a "which of I, II, III" item, write **one step per statement**: its method, its work and
its verdict. Then write a final step that combines the verdicts into the answer, so the
student sees exactly which statement they got wrong.

## Always restate the theory first

Every Solution (and every worked example and lesson check) **opens by reminding the student of
the theory it uses**, before any number from the problem appears. The student who got it wrong
often forgot the formula or the rule, and can't follow work built on something they can't see.

- **A formula:** write it in general form as display math, and say in words what each symbol
  means. E.g. the sample variance shortcut
  $$s^2 = \dfrac{\sum x_i^2 - \dfrac{(\sum x_i)^2}{n}}{n-1}$$
  "where $n$ is the number of values, $\sum x_i$ their sum and $\sum x_i^2$ the sum of their
  squares."
- **A test or theorem:** state its hypotheses (every condition that must hold) and its
  conclusions (what each outcome tells us), by name. E.g. "The divergence test: if
  $\lim a_n \ne 0$ (or the limit does not exist), then $\sum a_n$ diverges. If the limit is $0$,
  the test tells us nothing." For the alternating series test, list both conditions ($b_n$
  decreasing, $b_n \to 0$) before checking either one. Then check each condition in its own step
  and say which one you are checking.
- **A definition or rule** (a probability axiom, the addition rule, a counting principle, a
  derivative rule): state it in general form the same way.
- **Several pieces of theory:** restate each one where it is first used, not all at the top.

Only then substitute. The work that follows should refer back to the formula ("the numerator
of the formula is…"), so the student sees how each number fits. Do this at every difficulty,
even when the lesson just stated the formula: the Solution must stand on its own.

## What every `**Solution:**` contains

Write the steps in this order (merge or split to fit, but cover all of it):

1. **Read the problem and restate the theory.** Say what is being asked and what is given, in
   words. Name the method and *the cue in the problem that calls for it* ("the terms have $n!$
   in them, so the ratio test is the natural tool"). Then state the formula, test conditions or
   rule in general form (see above).
2. **Set up.** Say what each symbol of the formula or test is in this problem. Nothing is
   substituted before it has been named.
3. **Do the work in small moves.** One idea per step. Show the substitution, then the
   simplification, then the arithmetic as separate steps. Before a non-obvious algebra move, say
   what it is and why it is allowed ("divide the top and bottom by $n^2$, the highest power, so
   each term has a limit we know").
4. **Interpret.** Turn the number back into an answer to the question that was asked, using the
   conclusion rule by name ("$L = \tfrac13 < 1$, so by the ratio test the series converges").
5. **Check or warn.** A sanity check (size, sign, limiting case, a different route) or the trap
   this problem sets ("note that $L = 1$ would have told us nothing"). Required at d ≥ 3.

A step is a short paragraph: usually 1–3 sentences plus the math. A step that is only a formula
is not enough.

## The Solution is the only walkthrough (no `**Explain:**`)

There is no Explain. The student sees the Solution after **every** answer: after a wrong one,
after "Don't know", and after a correct one. So it must:

- stand on its own for a student who got it wrong, since a wrong pick carries no other message;
- read well for a student who got it right, who checks their reasoning against it.

Put any equation the reasoning turns on on its own line as `$$…$$` (`format.md` §5).

## Lesson examples and checks

The same standard applies to `role=example` blocks and to lesson checks. Narrate the worked
example in full, with the reasoning for each move, not only the derivation. It should read like
a tutor working at a whiteboard: "First…, now that we have …, notice that …, so …".

A lesson check also ends with a `**Solution:**`. It may be shorter than a practice item's,
because the worked example just above it carries the method. One step can be enough. It still
names the move and why, and is never a bare result.

## Minimums the validator enforces

| Part | Rule |
|---|---|
| `**Solution:**` | present on **every** item (all difficulties) and every lesson check |
| item steps | ≥ 3 at d ≤ 2, ≥ 4 at d ≥ 3, ≥ 5 at d = 5 |
| item step length | average ≥ 70 characters of text (math included), no step under 25 |
| lesson check | ≥ 1 step, average ≥ 50 characters, no step under 25 |
| `**Explain:**` | not allowed (any `**Explain:**` line fails) |
| prompts | statements I, II, III each on their own line |

These are floors for a *bad* solution, not targets. Real solutions are usually well above them.

## Before and after

**Too concise** (do not write this):

```
**Solution:**
**Step:** $\dfrac{a_{n+1}}{a_n} = \dfrac{(n+1)^2}{3^{n+1}}\cdot\dfrac{3^n}{n^2}$.
**Step:** Simplify: $\dfrac13\left(\dfrac{n+1}{n}\right)^2$.
**Step:** The limit is $\tfrac13$.
```

**Instructional** (write this):

```
**Solution:**
**Step:** We need to decide whether $\sum \dfrac{n^2}{3^n}$ converges. Each term has an exponential
$3^n$ in it, and exponentials simplify well when we divide one term by the previous one, so we use
the **ratio test**. Recall the test: compute
$$L = \lim_{n\to\infty} \left|\dfrac{a_{n+1}}{a_n}\right|.$$
If $L < 1$ the series converges, if $L > 1$ (or $L = \infty$) it diverges, and if $L = 1$ the
test is inconclusive.
**Step:** Identify the terms. Here $a_n = \dfrac{n^2}{3^n}$, so replacing $n$ by $n+1$ everywhere
gives $a_{n+1} = \dfrac{(n+1)^2}{3^{n+1}}$.
**Step:** Form the ratio and flip the bottom fraction to multiply:
$\dfrac{a_{n+1}}{a_n} = \dfrac{(n+1)^2}{3^{n+1}}\cdot\dfrac{3^n}{n^2}$.
**Step:** Group the like pieces so each can be simplified separately. The powers of 3 combine as
$\dfrac{3^n}{3^{n+1}} = \dfrac13$, and the powers of $n$ as $\dfrac{(n+1)^2}{n^2} = \left(\dfrac{n+1}{n}\right)^2$.
So the ratio equals $\dfrac13\left(\dfrac{n+1}{n}\right)^2$.
**Step:** Take the limit. As $n \to \infty$, $\dfrac{n+1}{n} = 1 + \dfrac1n \to 1$, so
$L = \dfrac13 \cdot 1^2 = \dfrac13$.
**Step:** Interpret: $L = \tfrac13 < 1$, so by the ratio test the series **converges**. (Had we found
$L = 1$, the test would have been inconclusive and we would need another method.)
```

## How to write fast without going terse

- Draft the solution as if explaining to a student who knows the prerequisites but has never seen
  this method. If a step would make them ask "why?", add the because.
- Use the KP's own lesson vocabulary, so the solution reads as a continuation of the lesson.
- Variants of one seed should not all carry the same sentences. Re-explain with the new numbers
  and say what is *different* about this one (a negative sign, a factorial, a reversed question).
- Never pad: every sentence must teach a move, a reason or a check. Length comes from
  explaining, not from repeating.

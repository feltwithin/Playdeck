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

## What every `**Solution:**` contains

Write the steps in this order (merge or split to fit, but cover all of it):

1. **Read the problem.** Say what is being asked and what is given, in words. Name the method and
   *the cue in the problem that calls for it* ("the terms have $n!$ in them, so the ratio test is
   the natural tool").
2. **Set up.** Write the formula or template in general form, then say what each symbol is in
   this problem. Nothing is substituted before it has been named.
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

## What `**Explain:**` contains

Shown after every submit (also after a **correct** answer). It walks the student through the
problem so they understand it: *which method, why it applies, the key moves, the result*. It must
stand on its own for a student who got it wrong, since a wrong pick carries no other message.
Never just restate the answer or print one equation.

Lay it out in **short paragraphs, one move each, with a blank line between**. Put any equation the
reasoning turns on on its own line as `$$…$$` (`format.md` §5). For "which of I, II, III", give
each statement its own paragraph and end with the combined answer.

## Lesson examples and checks

The same standard applies to `role=example` blocks and to the `**Explain:**` of lesson checks:
narrate the worked example in full, with the reasoning for each move, not only the derivation.
A worked example should read like the tutor working it on a whiteboard: "First…, now that we
have …, notice that …, so …".

## Minimums the validator enforces

| Part | Rule |
|---|---|
| `**Solution:**` | present on **every** item (all difficulties) |
| steps | ≥ 3 at d ≤ 2, ≥ 4 at d ≥ 3, ≥ 5 at d = 5 |
| step length | average ≥ 70 characters of text (math included), no step under 25 |
| `**Explain:**` | ≥ 100 characters; over ~280 characters it needs paragraph breaks |
| prompts | statements I, II, III each on their own line |

These are floors for a *bad* solution, not targets. Real solutions are usually well above them.

## Before and after

**Too concise** (do not write this):

```
**Explain:** $L = 1/3$, converges.
**Solution:**
**Step:** $\dfrac{a_{n+1}}{a_n} = \dfrac{(n+1)^2}{3^{n+1}}\cdot\dfrac{3^n}{n^2}$.
**Step:** Simplify: $\dfrac13\left(\dfrac{n+1}{n}\right)^2$.
**Step:** The limit is $\tfrac13$.
```

**Instructional** (write this):

```
**Explain:** The terms mix a power of $n$ with $3^n$, which is exactly the shape where a ratio of
consecutive terms collapses nicely, so we use the ratio test.

Dividing one term by the previous one, the powers of 3 cancel to a single $\tfrac13$:

$$\frac{a_{n+1}}{a_n} = \frac13\left(\frac{n+1}{n}\right)^2 \to \frac13$$

The limit is below 1, so the ratio test says the series converges.
**Solution:**
**Step:** We need to decide whether $\sum \dfrac{n^2}{3^n}$ converges. Each term has an exponential
$3^n$ in it, and exponentials simplify well when we divide one term by the previous one, so we use
the **ratio test**: compute $L = \lim_{n\to\infty} \left|\dfrac{a_{n+1}}{a_n}\right|$.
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

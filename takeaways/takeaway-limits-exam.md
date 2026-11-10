## Welcome

This is the **exam practice** set for Chapter 2b (Limits and Continuity), drawn from the Chapter 1 Review in Stewart's *Calculus* (8th ed.), pages 95–97. It mixes everything, the way an exam does, so the first job on each card is to **recognise** which tool applies.

- **True–False quiz** (Review TF #7–27, the ones about limits and continuity): decide, then read why. A single counterexample makes a statement false.
- **Exercises** (Review #25–40, #45–52): limits by every method, a piecewise function, continuity, the IVT.

You need the whole Chapter 2b series: **Limits, Parts 1 and 2** and **Continuity**.

**How the cards work.** Typed cards: enter the answer, and the explanation appears after you submit. Cards with steps: try them on paper first, then reveal one step at a time.

---

## True–False: How to Decide

Exam True–False questions on limits test whether you know the **conditions** of each theorem. Before deciding, ask:

1. **Limit laws** need each limit to **exist**, and the quotient law needs the denominator's limit to be **non-zero**.
2. A limit ignores the value at the point; "**equal for $x \neq a$**" is enough for equal limits, but not for equal functions.
3. **$\infty$ is not a number**: $\infty - \infty$ and $\frac00$ are indeterminate.
4. The **IVT** needs continuity on the whole closed interval.

To show a statement is **false**, one counterexample is enough.

---

## Check: True–False (Limit Laws)

? **From Stewart Chapter 1 Review, True–False #7–9.** Decide each statement.

**Choose:**
| | Statement | |
|---|---|---|
| 7 | $\displaystyle\lim_{x\to4}\left(\frac{2x}{x - 4} - \frac{8}{x - 4}\right) = \lim_{x\to4}\frac{2x}{x - 4} - \lim_{x\to4}\frac{8}{x - 4}$ | [[True / False {correct}]] |
| 8 | $\displaystyle\lim_{x\to1}\frac{x^2 + 6x - 7}{x^2 + 5x - 6} = \frac{\lim_{x\to1}(x^2 + 6x - 7)}{\lim_{x\to1}(x^2 + 5x - 6)}$ | [[True / False {correct}]] |
| 9 | $\displaystyle\lim_{x\to1}\frac{x - 3}{x^2 + 2x - 4} = \frac{\lim_{x\to1}(x - 3)}{\lim_{x\to1}(x^2 + 2x - 4)}$ | [[True {correct} / False]] |

**Explain:** **#7 False.** The difference law needs both limits to exist, and neither does ($\frac{8}{0}$-type). The left side exists: $\frac{2x - 8}{x - 4} = 2$, so it equals $2$. **#8 False.** The denominator's limit is $1 + 5 - 6 = 0$, so the right side is $\frac00$, meaningless. (The left side is $\lim\frac{(x + 7)(x - 1)}{(x + 6)(x - 1)} = \frac87$.) **#9 True.** The denominator's limit is $1 + 2 - 4 = -1 \neq 0$, so the quotient law applies.

---

## Check: True–False (Limits and Values)

? **From Stewart Chapter 1 Review, True–False #10–11, #16–17.** Decide each statement.

**Choose:**
| | Statement | |
|---|---|---|
| 10 | $\dfrac{x^2 - 9}{x - 3} = x + 3$ | [[True / False {correct}]] |
| 11 | $\displaystyle\lim_{x\to3}\frac{x^2 - 9}{x - 3} = \lim_{x\to3}(x + 3)$ | [[True {correct} / False]] |
| 16 | If $\lim_{x\to6}[f(x)g(x)]$ exists, then the limit must be $f(6)g(6)$. | [[True / False {correct}]] |
| 17 | If $p$ is a polynomial, then $\lim_{x\to b}p(x) = p(b)$. | [[True {correct} / False]] |

**Explain:** **#10 False:** at $x = 3$ the left side is undefined and the right side is $6$; they agree only for $x \neq 3$. **#11 True:** a limit only uses $x \neq 3$, where the two functions agree. **#16 False:** a limit ignores the value at $6$; e.g. $f(x) = g(x) = 1$ for $x \neq 6$ and $f(6) = g(6) = 0$ gives limit $1$ but $f(6)g(6) = 0$. **#17 True:** polynomials are continuous (direct substitution).

---

## Check: True–False (Quotients and Sums)

? **From Stewart Chapter 1 Review, True–False #12–15.** Decide each statement.

**Choose:**
| | Statement | |
|---|---|---|
| 12 | If $\lim_{x\to5}f(x) = 2$ and $\lim_{x\to5}g(x) = 0$, then $\lim_{x\to5}[f(x)/g(x)]$ does not exist. | [[True {correct} / False]] |
| 13 | If $\lim_{x\to5}f(x) = 0$ and $\lim_{x\to5}g(x) = 0$, then $\lim_{x\to5}[f(x)/g(x)]$ does not exist. | [[True / False {correct}]] |
| 14 | If neither $\lim_{x\to a}f(x)$ nor $\lim_{x\to a}g(x)$ exists, then $\lim_{x\to a}[f(x) + g(x)]$ does not exist. | [[True / False {correct}]] |
| 15 | If $\lim_{x\to a}f(x)$ exists but $\lim_{x\to a}g(x)$ does not exist, then $\lim_{x\to a}[f(x) + g(x)]$ does not exist. | [[True {correct} / False]] |

**Explain:** **#12 True:** non-zero over $0$ makes the quotient blow up (or have different infinite sides). **#13 False:** $\frac00$ is indeterminate; $f(x) = g(x) = x - 5$ gives $\frac{f}{g} = 1 \to 1$. **#14 False:** $f(x) = \frac1{x - a}$ and $g(x) = -\frac1{x - a}$ have no limits, but $f + g = 0 \to 0$. **#15 True:** if $f + g$ had a limit, then $g = (f + g) - f$ would too, by the difference law.

---

## Check: True–False (Infinity and Asymptotes)

? **From Stewart Chapter 1 Review, True–False #18–19, #24.** Decide each statement.

**Choose:**
| | Statement | |
|---|---|---|
| 18 | If $\lim_{x\to0}f(x) = \infty$ and $\lim_{x\to0}g(x) = \infty$, then $\lim_{x\to0}[f(x) - g(x)] = 0$. | [[True / False {correct}]] |
| 19 | If the line $x = 1$ is a vertical asymptote of $y = f(x)$, then $f$ is not defined at $1$. | [[True / False {correct}]] |
| 24 | If $f(x) > 1$ for all $x$ and $\lim_{x\to0}f(x)$ exists, then $\lim_{x\to0}f(x) > 1$. | [[True / False {correct}]] |

**Explain:** **#18 False:** $\infty - \infty$ is indeterminate; $f = \frac{1}{x^2} + 1$ and $g = \frac{1}{x^2}$ give $f - g = 1$. **#19 False:** $f(x) = \frac{1}{x - 1}$ for $x \neq 1$ with $f(1) = 0$ still has the asymptote; the value at $1$ doesn't matter. **#24 False:** limits keep $\ge$ but not $>$: $f(x) = 1 + x^2$ for $x \neq 0$, $f(0) = 2$, is always $> 1$ but tends to $1$.

---

## Check: True–False (Continuity and the IVT)

? **From Stewart Chapter 1 Review, True–False #20–22, #25.** Decide each statement.

**Choose:**
| | Statement | |
|---|---|---|
| 20 | If $f(1) > 0$ and $f(3) < 0$, then there exists $c$ between $1$ and $3$ such that $f(c) = 0$. | [[True / False {correct}]] |
| 21 | If $f$ is continuous at $5$ and $f(5) = 2$ and $f(4) = 3$, then $\lim_{x\to2}f(4x^2 - 11) = 2$. | [[True {correct} / False]] |
| 22 | If $f$ is continuous on $[-1, 1]$ and $f(-1) = 4$ and $f(1) = 3$, then there exists $r$ with $\lvert r\rvert < 1$ and $f(r) = \pi$. | [[True {correct} / False]] |
| 25 | The equation $x^{10} - 10x^2 + 5 = 0$ has a root in $(0, 2)$. | [[True {correct} / False]] |

**Explain:** **#20 False:** the IVT needs continuity; $f(x) = \frac{1}{2 - x}$ has $f(1) = 1 > 0$, $f(3) = -1 < 0$, and is never $0$. **#21 True:** as $x\to2$, $4x^2 - 11\to5$, and $f$ is continuous at $5$, so the limit is $f(5) = 2$ ($f(4)$ is a distractor). **#22 True:** $\pi \approx 3.14$ is between $3$ and $4$, so the IVT gives $r$ in $(-1, 1)$. **#25 True:** $f(0) = 5 > 0$ and $f(1) = 1 - 10 + 5 = -4 < 0$, and $f$ is a polynomial.

---

## Check: True–False (Absolute Values)

? **From Stewart Chapter 1 Review, True–False #26–27.** Decide each statement.

**Choose:**
| | Statement | |
|---|---|---|
| 26 | If $f$ is continuous at $a$, so is $\lvert f\rvert$. | [[True {correct} / False]] |
| 27 | If $\lvert f\rvert$ is continuous at $a$, so is $f$. | [[True / False {correct}]] |

**Explain:** **#26 True:** $\lvert f\rvert$ is the composition of $f$ with the continuous function $\lvert x\rvert$. **#27 False:** $f(x) = 1$ for $x \ge 0$ and $-1$ for $x < 0$ jumps at $0$, but $\lvert f\rvert = 1$ is continuous. Only for the limit $0$ does $\lvert f\rvert$ control $f$ (the Zero Limit Theorem).

---

## Exercises: Choose the Method

The next exercises are Review #25–38: "Find the limit." Before computing, name the move:

- plug in (continuous there),
- non-zero over $0$: infinite, find the signs,
- $\frac00$: factor, conjugate, or common denominator,
- absolute value: split by sides,
- squeeze for oscillating factors.

---

## Review Exercise 25

? **From Stewart Chapter 1 Review #25.** Find $\lim_{x\to0}\cos(x + \sin x)$.

**Answer:** $1$

**Explain:** A composition of continuous functions, so plug in: $\cos(0 + \sin0) = \cos0 = 1$.

---

## Review Exercise 26

? **From Stewart Chapter 1 Review #26.** Find $\lim_{x\to3}\dfrac{x^2 - 9}{x^2 + 2x - 3}$.

**Answer:** $0$

**Explain:** The denominator at $3$ is $9 + 6 - 3 = 12 \neq 0$: plug in. The numerator is $0$, so the limit is $\frac{0}{12} = 0$. A zero on top only is not indeterminate.

---

## Review Exercise 27

? **From Stewart Chapter 1 Review #27.** Find $\lim_{x\to-3}\dfrac{x^2 - 9}{x^2 + 2x - 3}$.

**Answer:** $\frac32$

**Explain:** Now both are $0$: factor. $\frac{(x - 3)(x + 3)}{(x + 3)(x - 1)} = \frac{x - 3}{x - 1}$ for $x \neq -3$, which tends to $\frac{-6}{-4} = \frac32$.

---

## Review Exercise 28

? **From Stewart Chapter 1 Review #28.** Find $\lim_{x\to1^+}\dfrac{x^2 - 9}{x^2 + 2x - 3}$.

1. $\infty$
2. $-\infty$
3. $2$
4. $-2$
5. $0$

**Correct:** 2
**Explain:** The numerator tends to $1 - 9 = -8$; the denominator $(x + 3)(x - 1)$ tends to $0$. For $x > 1$, $x - 1 > 0$ and $x + 3 > 0$, so the denominator is small and positive. Negative over small positive: $-\infty$.

---

## Review Exercise 29

? **From Stewart Chapter 1 Review #29.** Find $\lim_{h\to0}\dfrac{(h - 1)^3 + 1}{h}$.

**Answer:** $3$

**Explain:** Expand: $(h - 1)^3 = h^3 - 3h^2 + 3h - 1$, so the top is $h^3 - 3h^2 + 3h = h(h^2 - 3h + 3)$. Cancel $h$: the limit is $0 - 0 + 3 = 3$.

---

## Review Exercise 30

? **From Stewart Chapter 1 Review #30.** Find $\lim_{t\to2}\dfrac{t^2 - 4}{t^3 - 8}$.

**Answer:** $\frac13$

**Explain:** $\frac{(t - 2)(t + 2)}{(t - 2)(t^2 + 2t + 4)} = \frac{t + 2}{t^2 + 2t + 4} \to \frac{4}{12} = \frac13$.

---

## Review Exercise 31

? **From Stewart Chapter 1 Review #31.** Find $\lim_{r\to9}\dfrac{\sqrt{r}}{(r - 9)^4}$.

1. $-\infty$
2. $0$
3. $\infty$
4. $3$
5. It does not exist: $\infty$ on one side, $-\infty$ on the other.

**Correct:** 3
**Explain:** The numerator tends to $3 > 0$. The denominator is a fourth power, so it is small and **positive** from both sides. Positive over small positive: $\infty$ on both sides.

---

## Review Exercise 32

? **From Stewart Chapter 1 Review #32.** Find $\lim_{v\to4^+}\dfrac{4 - v}{\lvert 4 - v\rvert}$.

**Answer:** $-1$

**Explain:** For $v > 4$, $4 - v < 0$, so $\lvert 4 - v\rvert = -(4 - v)$. The fraction is $\frac{4 - v}{-(4 - v)} = -1$ for every such $v$.

---

## Review Exercise 33

? **From Stewart Chapter 1 Review #33.** Find $\lim_{u\to1}\dfrac{u^4 - 1}{u^3 + 5u^2 - 6u}$.

**Answer:** $\frac47$

**Explain:** Factor: $u^4 - 1 = (u - 1)(u + 1)(u^2 + 1)$ and $u^3 + 5u^2 - 6u = u(u - 1)(u + 6)$. Cancel $u - 1$: $\frac{(u + 1)(u^2 + 1)}{u(u + 6)} \to \frac{2\cdot2}{1\cdot7} = \frac47$.

---

## Review Exercise 34

? **From Stewart Chapter 1 Review #34.** Find $\lim_{x\to3}\dfrac{\sqrt{x + 6} - x}{x^3 - 3x^2}$.

**Answer:** $-\frac{5}{54}$

**Explain:** $\frac00$ with a root: multiply by $\sqrt{x + 6} + x$. The top becomes $x + 6 - x^2 = -(x - 3)(x + 2)$, and $x^3 - 3x^2 = x^2(x - 3)$. Cancel $x - 3$: $\frac{-(x + 2)}{x^2(\sqrt{x + 6} + x)} \to \frac{-5}{9\cdot6} = -\frac{5}{54}$.

---

## Review Exercise 35

? **From Stewart Chapter 1 Review #35.** Find $\lim_{s\to16}\dfrac{4 - \sqrt{s}}{s - 16}$.

**Answer:** $-\frac18$

**Explain:** $s - 16 = (\sqrt s - 4)(\sqrt s + 4)$ and $4 - \sqrt s = -(\sqrt s - 4)$. So the fraction is $\frac{-1}{\sqrt s + 4} \to -\frac18$.

---

## Review Exercise 36

? **From Stewart Chapter 1 Review #36.** Find $\lim_{v\to2}\dfrac{v^2 + 2v - 8}{v^4 - 16}$.

**Answer:** $\frac{3}{16}$

**Explain:** $v^2 + 2v - 8 = (v - 2)(v + 4)$ and $v^4 - 16 = (v - 2)(v + 2)(v^2 + 4)$. Cancel: $\frac{v + 4}{(v + 2)(v^2 + 4)} \to \frac{6}{4\cdot8} = \frac{3}{16}$.

---

## Review Exercise 37

? **From Stewart Chapter 1 Review #37.** Find $\lim_{x\to0}\dfrac{1 - \sqrt{1 - x^2}}{x}$.

**Answer:** $0$

**Explain:** Conjugate: $\frac{1 - (1 - x^2)}{x(1 + \sqrt{1 - x^2})} = \frac{x^2}{x(1 + \sqrt{1 - x^2})} = \frac{x}{1 + \sqrt{1 - x^2}} \to \frac02 = 0$.

---

## Review Exercise 38

? **From Stewart Chapter 1 Review #38.** Find $\lim_{x\to1}\left(\dfrac{1}{x - 1} + \dfrac{1}{x^2 - 3x + 2}\right)$.

**Answer:** $-1$

**Explain:** $x^2 - 3x + 2 = (x - 1)(x - 2)$. Common denominator: $\frac{(x - 2) + 1}{(x - 1)(x - 2)} = \frac{x - 1}{(x - 1)(x - 2)} = \frac{1}{x - 2} \to -1$.

---

## Review Exercise 39

? **From Stewart Chapter 1 Review #39.** If $2x - 1 \le f(x) \le x^2$ for $0 < x < 3$, find $\lim_{x\to1}f(x)$.

**Answer:** $1$

**Explain:** Both bounds tend to $1$ at $x = 1$: $2(1) - 1 = 1$ and $1^2 = 1$. By the Squeeze Theorem, $f(x) \to 1$.

---

## Review Exercise 40

? **From Stewart Chapter 1 Review #40.** Prove that $\lim_{x\to0}x^2\cos(1/x^2) = 0$.

**Step:** $\lim_{x\to0}\cos(1/x^2)$ does not exist, so the product law can't be used.

**Step:** For $x \neq 0$, $-1 \le \cos(1/x^2) \le 1$; multiply by $x^2 \ge 0$: $-x^2 \le x^2\cos(1/x^2) \le x^2$.

**Step:** Both bounds tend to $0$.

**Answer:** By the Squeeze Theorem, the limit is $0$. (Equivalently: bounded times zero.)

---

## Review Exercise 45

? **From Stewart Chapter 1 Review #45.** Let $f(x) = \begin{cases} \sqrt{-x}, & x < 0, \\ 3 - x, & 0 \le x < 3, \\ (x - 3)^2, & x > 3. \end{cases}$ (a) Evaluate, if it exists: (i) $\lim_{x\to0^+}f$ (ii) $\lim_{x\to0^-}f$ (iii) $\lim_{x\to0}f$ (iv) $\lim_{x\to3^-}f$ (v) $\lim_{x\to3^+}f$ (vi) $\lim_{x\to3}f$. (b) Where is $f$ discontinuous? (c) Sketch $f$.

**Step:** (i) Right of $0$: $3 - x \to 3$. (ii) Left of $0$: $\sqrt{-x} \to 0$. (iii) $3 \neq 0$: DNE.

**Step:** (iv) Left of $3$: $3 - x \to 0$. (v) Right of $3$: $(x - 3)^2 \to 0$. (vi) Both $0$, so the limit is $0$.

**Step:** (b) At $0$ the limit doesn't exist (a jump). At $3$ the limit exists, but $f(3)$ is **not defined** (no piece includes $x = 3$): a removable discontinuity.

**Step:** (c) The curve $\sqrt{-x}$ rising to the left, ending at an open dot $(0, 0)$; the segment from $(0, 3)$ down to an open dot at $(3, 0)$; the half-parabola $(x - 3)^2$ rising from $(3, 0)$ (open).

**Answer:** (a) $3$, $0$, DNE, $0$, $0$, $0$. (b) Discontinuous at $0$ and $3$.

---

## Review Exercise 46

? **From Stewart Chapter 1 Review #46.** Let $g(x) = \begin{cases} 2x - x^2, & 0 \le x \le 2, \\ 2 - x, & 2 < x \le 3, \\ x - 4, & 3 < x < 4, \\ \pi, & x \ge 4. \end{cases}$ (a) For each of $2$, $3$, $4$, decide whether $g$ is continuous from the left, from the right, or continuous there. (b) Sketch $g$.

**Step:** At $2$: left and $g(2)$: $4 - 4 = 0$; right: $2 - 2 = 0$. All agree: **continuous**.

**Step:** At $3$: left and $g(3)$: $2 - 3 = -1$; right: $3 - 4 = -1$. **Continuous**.

**Step:** At $4$: left: $4 - 4 = 0$; right and $g(4)$: $\pi$. A jump, with $g(4)$ on the right: **continuous from the right** only.

**Step:** (b) An arch $2x - x^2$ from $(0, 0)$ up to $(1, 1)$ and down to $(2, 0)$; a line falling to $(3, -1)$; a line rising to an open dot at $(4, 0)$; then the horizontal line $y = \pi$ from a solid dot at $(4, \pi)$.

**Answer:** Continuous at $2$ and $3$; at $4$, continuous from the right only.

---

## Review Exercise 47

? **From Stewart Chapter 1 Review #47.** Show that $h(x) = \sqrt[4]{x} + x^3\cos x$ is continuous on its domain. What is the domain?

1. $(-\infty, \infty)$
2. $(0, \infty)$
3. $[0, \infty)$
4. $[0, 1]$
5. $(-\infty, 0]$

**Correct:** 3
**Explain:** $\sqrt[4]x$ (an even root) needs $x \ge 0$ and is continuous there; $x^3\cos x$ is continuous everywhere. A sum of continuous functions is continuous where both are defined: $[0, \infty)$. At $0$ the fourth root is $0$, defined, so the endpoint is included (option 2 drops it).

---

## Review Exercise 48

? **From Stewart Chapter 1 Review #48.** Show that $g(x) = \dfrac{\sqrt{x^2 - 9}}{x^2 - 2}$ is continuous on its domain. What is the domain?

1. $(-\infty, -3]\cup[3, \infty)$
2. $[-3, 3]$
3. $(-\infty, -3]\cup[3, \infty)$ except $x = \pm\sqrt2$
4. $(-\infty, -\sqrt2)\cup(-\sqrt2, \sqrt2)\cup(\sqrt2, \infty)$
5. $(-3, 3)$

**Correct:** 1
**Explain:** The root needs $x^2 \ge 9$: $x \le -3$ or $x \ge 3$. The denominator is $0$ at $x = \pm\sqrt2 \approx \pm1.41$, but those are already outside, so nothing more is removed (option 3's exception is empty). Root and rational parts are continuous where defined, so $g$ is continuous on its domain.

---

## Review Exercise 49

? **From Stewart Chapter 1 Review #49.** Use the IVT to show that $x^5 - x^3 + 3x - 5 = 0$ has a root in $(1, 2)$.

**Step:** $f(x) = x^5 - x^3 + 3x - 5$ is a polynomial, so it is continuous on $[1, 2]$.

**Step:** $f(1) = 1 - 1 + 3 - 5 = -2 < 0$.

**Step:** $f(2) = 32 - 8 + 6 - 5 = 25 > 0$.

**Answer:** A sign change: by the IVT there is a root in $(1, 2)$.

---

## Review Exercise 50

? **From Stewart Chapter 1 Review #50.** Use the IVT to show that $2\sin x = 3 - 2x$ has a root in $(0, 1)$.

**Step:** Move everything to one side: $f(x) = 2\sin x + 2x - 3$, continuous on $\mathbb{R}$.

**Step:** $f(0) = 0 + 0 - 3 = -3 < 0$.

**Step:** $f(1) = 2\sin1 + 2 - 3 \approx 1.683 - 1 = 0.683 > 0$.

**Answer:** By the IVT there is a root in $(0, 1)$.

---

## Review Exercise 51

? **From Stewart Chapter 1 Review #51.** Suppose that $\lvert f(x)\rvert \le g(x)$ for all $x$, where $\lim_{x\to a}g(x) = 0$. Find $\lim_{x\to a}f(x)$.

**Answer:** $0$

**Explain:** $0 \le \lvert f(x)\rvert \le g(x)$ and $g(x)\to0$, so by the Squeeze Theorem $\lvert f(x)\rvert \to 0$. By the Zero Limit Theorem, $f(x) \to 0$.

---

## Review Exercise 52

? **From Stewart Chapter 1 Review #52.** Let $f(x) = \lfloor x\rfloor + \lfloor -x\rfloor$. (a) For what values of $a$ does $\lim_{x\to a}f(x)$ exist? (b) At what numbers is $f$ discontinuous?

**Step:** If $x$ is not an integer, $\lfloor -x\rfloor = -\lfloor x\rfloor - 1$, so $f(x) = -1$.

**Step:** If $x$ is an integer, $\lfloor -x\rfloor = -x = -\lfloor x\rfloor$, so $f(x) = 0$.

**Step:** (a) Near any $a$, all points except possibly $a$ itself are non-integers, where $f = -1$. So $\lim_{x\to a}f(x) = -1$ for **every** $a$.

**Step:** (b) Continuity needs $f(a) = -1$. That fails exactly at the integers, where $f(a) = 0$.

**Answer:** (a) For all $a$ (the limit is always $-1$). (b) At every integer: removable discontinuities.

---

## Wrap-Up

What this exam set practised:

- **Conditions matter:** limit laws need existing limits and a non-zero denominator limit; the IVT needs continuity on the closed interval; $\frac00$ and $\infty - \infty$ are indeterminate; limits keep $\ge$, not $>$.
- **Limits:** plug in when continuous; non-zero over $0$ means infinite (read the signs; even powers keep one sign); factor, conjugate or combine for $\frac00$; split absolute values; squeeze oscillations.
- **Continuity:** check break points of piecewise functions and points where no piece applies; domains of continuity; the IVT for roots.

Next up: **Chapter 3, Differentiation.** The limits $\lim_{h\to0}\frac{f(a + h) - f(a)}{h}$ you computed here are derivatives.

---

## Check: Final

? Let $f(x) = \dfrac{x^2 - 1}{x^2 - x}$. Which statement is true?

1. $f$ has vertical asymptotes $x = 0$ and $x = 1$.
2. $f$ has a removable discontinuity at $x = 1$, a vertical asymptote $x = 0$, and horizontal asymptote $y = 1$.
3. $\lim_{x\to1}f(x) = 0$
4. $f$ is continuous everywhere.
5. $f$ has a jump at $x = 0$.

**Correct:** 2
**Explain:** $f(x) = \frac{(x - 1)(x + 1)}{x(x - 1)} = \frac{x + 1}{x}$ for $x \neq 0, 1$. At $1$: limit $2$, but $f(1)$ is undefined: removable. At $0$: $\frac{1}{0}$-type, infinite. At $\pm\infty$: equal degrees, $y = \frac11 = 1$. Option 1 forgets to cancel.

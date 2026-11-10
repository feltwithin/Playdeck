## Welcome

This is the first of two **practice sets** for Chapter 2b (Limits and Continuity): every homework exercise Prof. Van assigned from Stewart's *Calculus* (8th ed.), with a full worked solution.

- **This set: Stewart §1.6 #35–58**, pages 71–72 (the slides call it "Section 1.7, page 71"; page 71 is the end of §1.6): the Squeeze Theorem, limits with absolute values, signs and floors, piecewise limits, and why plugging in works. Tools from **Limits, Parts 1 and 2**.
- **Next set: Stewart §1.8 #1–62** (continuity and the IVT), in **Limits: Exercises, Part 2**.

**How the cards work.** Try each exercise on paper first. Then press **Reveal answer** to see the first step of the solution. If that was enough of a hint, go back to your own work. If not, press **Next step** for one more. **Show all** opens the full solution at once. Exercises with a single numerical answer are typed: enter it, and the explanation appears after you submit.

---

## Part 1: Stewart §1.6 (#35–58)

Three tools do most of the work in this part:

1. **Squeeze** an oscillating expression: $-1 \le \sin(\dots), \cos(\dots) \le 1$, then multiply by a factor that tends to $0$.
2. **Split** an absolute value, sign or floor function at the point where it changes formula, and take **one-sided limits**.
3. The limit **exists** exactly when the left and right limits exist and are equal.

---

## §1.6 Exercise 35

? **From Stewart §1.6 #35.** Use the Squeeze Theorem to show that $\lim_{x\to0}\left(x^2\cos20\pi x\right) = 0$.

**Step:** For every $x$, $-1 \le \cos20\pi x \le 1$.

**Step:** Multiply by $x^2 \ge 0$ (this keeps the inequalities): $-x^2 \le x^2\cos20\pi x \le x^2$.

**Step:** $\lim_{x\to0}(-x^2) = 0$ and $\lim_{x\to0}x^2 = 0$.

**Answer:** By the Squeeze Theorem, $\lim_{x\to0}x^2\cos20\pi x = 0$. (On a graph, the curve wiggles between the parabolas $y = x^2$ and $y = -x^2$.)

---

## §1.6 Exercise 36

? **From Stewart §1.6 #36.** Use the Squeeze Theorem to show that $\lim_{x\to0}\sqrt{x^3 + x^2}\,\sin\dfrac{\pi}{x} = 0$.

**Step:** For $x \neq 0$, $-1 \le \sin\frac\pi x \le 1$.

**Step:** The root $\sqrt{x^3 + x^2}$ is $\ge 0$ (where defined, $x \ge -1$), so multiplying keeps the inequalities: $-\sqrt{x^3 + x^2} \le \sqrt{x^3 + x^2}\,\sin\frac\pi x \le \sqrt{x^3 + x^2}$.

**Step:** The root is continuous at $0$, so $\lim_{x\to0}\sqrt{x^3 + x^2} = \sqrt0 = 0$, and the same for its negative.

**Answer:** By the Squeeze Theorem the limit is $0$.

---

## §1.6 Exercise 37

? **From Stewart §1.6 #37.** If $4x - 9 \le f(x) \le x^2 - 4x + 7$ for $x \ge 0$, find $\lim_{x\to4} f(x)$.

**Answer:** $7$

**Explain:** Both bounds are polynomials, so plug in $x = 4$: $4(4) - 9 = 7$ and $16 - 16 + 7 = 7$. They agree, so by the Squeeze Theorem $\lim_{x\to4} f(x) = 7$.

---

## §1.6 Exercise 38

? **From Stewart §1.6 #38.** If $2x \le g(x) \le x^4 - x^2 + 2$ for all $x$, evaluate $\lim_{x\to1} g(x)$.

**Answer:** $2$

**Explain:** At $x = 1$ the bounds give $2(1) = 2$ and $1 - 1 + 2 = 2$. Both tend to $2$, so $g$ is squeezed to $2$.

---

## §1.6 Exercise 39

? **From Stewart §1.6 #39.** Prove that $\lim_{x\to0}x^4\cos\dfrac2x = 0$.

**Step:** For $x \neq 0$, $-1 \le \cos\frac2x \le 1$.

**Step:** Multiply by $x^4 \ge 0$: $-x^4 \le x^4\cos\frac2x \le x^4$.

**Step:** $\lim_{x\to0}(-x^4) = 0 = \lim_{x\to0}x^4$.

**Answer:** By the Squeeze Theorem, $\lim_{x\to0}x^4\cos\frac2x = 0$. (This is the slides' $x^2\sin\frac1x$ argument with a different power.)

---

## §1.6 Exercise 40

? **From Stewart §1.6 #40.** Prove that $\lim_{x\to0^+}\sqrt{x}\left[1 + \sin^2(2\pi/x)\right] = 0$.

**Step:** $0 \le \sin^2(2\pi/x) \le 1$, so $1 \le 1 + \sin^2(2\pi/x) \le 2$.

**Step:** For $x > 0$, $\sqrt x > 0$. Multiply: $\sqrt x \le \sqrt x\left[1 + \sin^2(2\pi/x)\right] \le 2\sqrt x$.

**Step:** $\lim_{x\to0^+}\sqrt x = 0$ and $\lim_{x\to0^+}2\sqrt x = 0$.

**Answer:** By the Squeeze Theorem (one-sided version), the limit is $0$. Only $x\to0^+$ makes sense, because $\sqrt x$ is not defined for $x < 0$.

---

## §1.6 Exercise 41

? **From Stewart §1.6 #41.** Find $\lim_{x\to3}\left(2x + \lvert x - 3\rvert\right)$, if it exists.

**Answer:** $6$

**Explain:** No splitting is needed here: $\lvert x - 3\rvert$ is continuous and tends to $\lvert 0\rvert = 0$. So the limit is $2(3) + 0 = 6$. Check by sides: for $x > 3$ the expression is $3x - 3 \to 6$; for $x < 3$ it is $x + 3 \to 6$.

---

## §1.6 Exercise 42

? **From Stewart §1.6 #42.** Find $\lim_{x\to-6}\dfrac{2x + 12}{\lvert x + 6\rvert}$, if it exists. If the limit does not exist, explain why.

**Step:** Factor the top: $2x + 12 = 2(x + 6)$.

**Step:** For $x > -6$: $\lvert x + 6\rvert = x + 6$, so the fraction is $\frac{2(x + 6)}{x + 6} = 2$. Hence $\lim_{x\to-6^+} = 2$.

**Step:** For $x < -6$: $\lvert x + 6\rvert = -(x + 6)$, so the fraction is $-2$. Hence $\lim_{x\to-6^-} = -2$.

**Answer:** The limit does not exist: the left limit $-2$ and the right limit $2$ differ.

---

## §1.6 Exercise 43

? **From Stewart §1.6 #43.** Find $\lim_{x\to0.5^-}\dfrac{2x - 1}{\lvert 2x^3 - x^2\rvert}$.

**Answer:** $-4$

**Explain:** Factor: $2x^3 - x^2 = x^2(2x - 1)$. For $x$ just below $0.5$, $2x - 1 < 0$ and $x^2 > 0$, so $\lvert x^2(2x - 1)\rvert = -x^2(2x - 1)$. The fraction becomes $\frac{2x - 1}{-x^2(2x - 1)} = -\frac{1}{x^2} \to -\frac{1}{0.25} = -4$.

---

## §1.6 Exercise 44

? **From Stewart §1.6 #44.** Find $\lim_{x\to-2}\dfrac{2 - \lvert x\rvert}{2 + x}$.

**Answer:** $1$

**Explain:** Near $x = -2$ the values of $x$ are negative, so $\lvert x\rvert = -x$ on **both** sides. Then $\frac{2 - (-x)}{2 + x} = \frac{2 + x}{2 + x} = 1$ for $x \neq -2$, and the limit is $1$.

---

## §1.6 Exercise 45

? **From Stewart §1.6 #45.** Find $\lim_{x\to0^-}\left(\dfrac1x - \dfrac{1}{\lvert x\rvert}\right)$, if it exists.

**Step:** For $x < 0$, $\lvert x\rvert = -x$, so $\frac{1}{\lvert x\rvert} = -\frac1x$.

**Step:** The expression is $\frac1x - \left(-\frac1x\right) = \frac2x$.

**Step:** As $x\to0^-$, $\frac2x$ is a positive number over a small negative number: it tends to $-\infty$.

**Answer:** The limit does not exist; the expression decreases without bound ($-\infty$).

---

## §1.6 Exercise 46

? **From Stewart §1.6 #46.** Find $\lim_{x\to0^+}\left(\dfrac1x - \dfrac{1}{\lvert x\rvert}\right)$.

**Answer:** $0$

**Explain:** For $x > 0$, $\lvert x\rvert = x$, so the expression is $\frac1x - \frac1x = 0$ for every $x > 0$. The limit of the constant $0$ is $0$. Compare Exercise 45: the same formula from the other side blows up.

---

## §1.6 Exercise 47

? **From Stewart §1.6 #47.** The **signum** (sign) function is $\operatorname{sgn}x = -1$ if $x < 0$, $0$ if $x = 0$, $1$ if $x > 0$. (a) Sketch its graph. (b) Find, or explain why they don't exist: (i) $\lim_{x\to0^+}\operatorname{sgn}x$ (ii) $\lim_{x\to0^-}\operatorname{sgn}x$ (iii) $\lim_{x\to0}\operatorname{sgn}x$ (iv) $\lim_{x\to0}\lvert\operatorname{sgn}x\rvert$.

**Step:** (a) Two horizontal half-lines: $y = -1$ for $x < 0$ and $y = 1$ for $x > 0$, with open dots at $x = 0$, and a single solid dot at the origin.

**Step:** (i) For $x > 0$, $\operatorname{sgn}x = 1$, so the right limit is $1$. (ii) For $x < 0$ it is $-1$, so the left limit is $-1$.

**Step:** (iii) The one-sided limits differ, so $\lim_{x\to0}\operatorname{sgn}x$ does not exist.

**Step:** (iv) For $x \neq 0$, $\lvert\operatorname{sgn}x\rvert = 1$ on both sides, so the limit is $1$. (The value $0$ at $x = 0$ doesn't matter.)

**Answer:** (i) $1$ (ii) $-1$ (iii) DNE (iv) $1$.

---

## §1.6 Exercise 48

? **From Stewart §1.6 #48.** Let $g(x) = \operatorname{sgn}(\sin x)$. (a) Find, or explain why they don't exist: (i) $\lim_{x\to0^+}g$ (ii) $\lim_{x\to0^-}g$ (iii) $\lim_{x\to0}g$ (iv) $\lim_{x\to\pi^+}g$ (v) $\lim_{x\to\pi^-}g$ (vi) $\lim_{x\to\pi}g$. (b) For which $a$ does $\lim_{x\to a}g(x)$ not exist? (c) Sketch $g$.

**Step:** $g(x)$ is $1$ where $\sin x > 0$, $-1$ where $\sin x < 0$, and $0$ where $\sin x = 0$.

**Step:** Near $0$: just right, $\sin x > 0$, so (i) $= 1$; just left, $\sin x < 0$, so (ii) $= -1$; (iii) DNE.

**Step:** Near $\pi$: just right, $\sin x < 0$, so (iv) $= -1$; just left, $\sin x > 0$, so (v) $= 1$; (vi) DNE.

**Step:** (b) The same jump happens at every zero of $\sin x$: the limit fails to exist exactly at $a = n\pi$, $n$ an integer.

**Step:** (c) A square wave: $y = 1$ on $(0, \pi)$, $y = -1$ on $(\pi, 2\pi)$, and so on, with solid dots on the $x$-axis at each $n\pi$.

**Answer:** (i) $1$ (ii) $-1$ (iii) DNE (iv) $-1$ (v) $1$ (vi) DNE; (b) $a = n\pi$.

---

## §1.6 Exercise 49

? **From Stewart §1.6 #49.** Let $g(x) = \dfrac{x^2 + x - 6}{\lvert x - 2\rvert}$. (a) Find $\lim_{x\to2^+}g(x)$ and $\lim_{x\to2^-}g(x)$. (b) Does $\lim_{x\to2}g(x)$ exist? (c) Sketch $g$.

**Step:** Factor the top: $x^2 + x - 6 = (x + 3)(x - 2)$.

**Step:** For $x > 2$: $\lvert x - 2\rvert = x - 2$, so $g(x) = x + 3 \to 5$.

**Step:** For $x < 2$: $\lvert x - 2\rvert = -(x - 2)$, so $g(x) = -(x + 3) \to -5$.

**Step:** (c) The graph is the line $y = -(x + 3)$ for $x < 2$ and the line $y = x + 3$ for $x > 2$, with open dots at $(2, -5)$ and $(2, 5)$.

**Answer:** (a) $5$ and $-5$. (b) No: the one-sided limits differ.

---

## §1.6 Exercise 50

? **From Stewart §1.6 #50.** Let $f(x) = \begin{cases} x^2 + 1, & x < 1, \\ (x - 2)^2, & x \ge 1. \end{cases}$ (a) Find $\lim_{x\to1^-}f(x)$ and $\lim_{x\to1^+}f(x)$. (b) Does $\lim_{x\to1}f(x)$ exist? (c) Sketch $f$.

**Step:** Left of $1$: $x^2 + 1 \to 2$.

**Step:** Right of $1$: $(x - 2)^2 \to (-1)^2 = 1$.

**Step:** (c) Part of the parabola $y = x^2 + 1$ ending with an open dot at $(1, 2)$, then the parabola $y = (x - 2)^2$ from a solid dot at $(1, 1)$, down to its vertex $(2, 0)$ and up again.

**Answer:** (a) $2$ and $1$. (b) No: $2 \neq 1$.

---

## §1.6 Exercise 51

? **From Stewart §1.6 #51.** Let $B(t) = \begin{cases} 4 - \frac12t, & t < 2, \\ \sqrt{t + c}, & t \ge 2. \end{cases}$ Find the value of $c$ so that $\lim_{t\to2}B(t)$ exists.

**Answer:** $7$

**Explain:** Left: $4 - \frac12(2) = 3$. Right: $\sqrt{2 + c}$. The limit exists when they agree: $\sqrt{2 + c} = 3$, so $2 + c = 9$ and $c = 7$.

---

## §1.6 Exercise 52

? **From Stewart §1.6 #52.** Let $g(x) = \begin{cases} x, & x < 1, \\ 3, & x = 1, \\ 2 - x^2, & 1 < x \le 2, \\ x - 3, & x > 2. \end{cases}$ (a) Evaluate, if it exists: (i) $\lim_{x\to1^-}g$ (ii) $\lim_{x\to1}g$ (iii) $g(1)$ (iv) $\lim_{x\to2^-}g$ (v) $\lim_{x\to2^+}g$ (vi) $\lim_{x\to2}g$. (b) Sketch $g$.

**Step:** (i) Left of $1$: $g = x \to 1$.

**Step:** (ii) Right of $1$: $g = 2 - x^2 \to 1$. Both sides give $1$, so $\lim_{x\to1}g = 1$.

**Step:** (iii) $g(1) = 3$, directly from the second line. (Different from the limit, which ignores it.)

**Step:** (iv) Left of $2$: $2 - x^2 \to -2$. (v) Right of $2$: $x - 3 \to -1$. (vi) They differ, so DNE.

**Step:** (b) The line $y = x$ up to an open dot at $(1, 1)$; a lone solid dot at $(1, 3)$; the parabola $2 - x^2$ from $(1, 1)$ down to a solid dot at $(2, -2)$; the line $y = x - 3$ from an open dot at $(2, -1)$.

**Answer:** (i) $1$ (ii) $1$ (iii) $3$ (iv) $-2$ (v) $-1$ (vi) DNE.

---

## §1.6 Exercise 53

? **From Stewart §1.6 #53.** Let $\lfloor x\rfloor$ be the greatest integer function. (a) Evaluate (i) $\lim_{x\to-2^+}\lfloor x\rfloor$ (ii) $\lim_{x\to-2}\lfloor x\rfloor$ (iii) $\lim_{x\to-2.4}\lfloor x\rfloor$. (b) If $n$ is an integer, evaluate (i) $\lim_{x\to n^-}\lfloor x\rfloor$ (ii) $\lim_{x\to n^+}\lfloor x\rfloor$. (c) For what values of $a$ does $\lim_{x\to a}\lfloor x\rfloor$ exist?

**Step:** (a)(i) Just right of $-2$ (e.g. $-1.9$), $\lfloor x\rfloor = -2$. So the right limit is $-2$.

**Step:** (ii) Just left of $-2$ (e.g. $-2.1$), $\lfloor x\rfloor = -3$. The sides differ: DNE.

**Step:** (iii) Near $-2.4$, $\lfloor x\rfloor = -3$ on a whole interval, so the limit is $-3$.

**Step:** (b) Just left of $n$, $\lfloor x\rfloor = n - 1$; just right, $\lfloor x\rfloor = n$.

**Step:** (c) At every integer the sides differ. At a non-integer, $\lfloor x\rfloor$ is constant nearby.

**Answer:** (a) $-2$, DNE, $-3$. (b) $n - 1$, $n$. (c) Exactly when $a$ is not an integer.

---

## §1.6 Exercise 54

? **From Stewart §1.6 #54.** Let $f(x) = \lfloor\cos x\rfloor$, $-\pi \le x \le \pi$. (a) Sketch $f$. (b) Evaluate, if it exists: (i) $\lim_{x\to0}f$ (ii) $\lim_{x\to(\pi/2)^-}f$ (iii) $\lim_{x\to(\pi/2)^+}f$ (iv) $\lim_{x\to\pi/2}f$. (c) For what values of $a$ does $\lim_{x\to a}f(x)$ exist?

**Step:** Where is $\cos x$? It equals $1$ only at $x = 0$; it is in $[0, 1)$ for $-\frac\pi2 \le x \le \frac\pi2$, $x \neq 0$; and in $[-1, 0)$ for $\frac\pi2 < \lvert x\rvert \le \pi$.

**Step:** (a) So $f = -1$ on $[-\pi, -\frac\pi2)$, $f = 0$ on $[-\frac\pi2, \frac\pi2]$ except $f(0) = 1$, and $f = -1$ on $(\frac\pi2, \pi]$. A lone dot sits at $(0, 1)$.

**Step:** (b)(i) Near $0$ (but not at $0$), $0 < \cos x < 1$, so $f = 0$: the limit is $0$ (even though $f(0) = 1$).

**Step:** (ii) Just left of $\frac\pi2$, $\cos x$ is small and positive: $f = 0$. (iii) Just right, $\cos x$ is small and negative: $f = -1$. (iv) DNE.

**Step:** (c) The only jumps are at $\pm\frac\pi2$.

**Answer:** (b) $0$; $0$; $-1$; DNE. (c) Every $a$ in $(-\pi, \pi)$ except $a = \pm\frac\pi2$ (one-sided at the endpoints $\pm\pi$).

---

## §1.6 Exercise 55

? **From Stewart §1.6 #55.** If $f(x) = \lfloor x\rfloor + \lfloor -x\rfloor$, show that $\lim_{x\to2}f(x)$ exists but is not equal to $f(2)$.

**Step:** For $x$ just above $2$ (say $2.1$): $\lfloor x\rfloor = 2$ and $\lfloor -x\rfloor = \lfloor -2.1\rfloor = -3$. Sum: $-1$.

**Step:** For $x$ just below $2$ (say $1.9$): $\lfloor x\rfloor = 1$ and $\lfloor -1.9\rfloor = -2$. Sum: $-1$.

**Step:** Both one-sided limits are $-1$, so $\lim_{x\to2}f(x) = -1$.

**Step:** But $f(2) = 2 + (-2) = 0$.

**Answer:** $\lim_{x\to2}f(x) = -1 \neq 0 = f(2)$. (In fact $f = -1$ at every non-integer and $0$ at every integer.)

---

## §1.6 Exercise 56

? **From Stewart §1.6 #56.** In the theory of relativity, the Lorentz contraction formula $L = L_0\sqrt{1 - v^2/c^2}$ gives the length $L$ of an object moving at velocity $v$ relative to an observer, where $L_0$ is its length at rest and $c$ is the speed of light. Find $\lim_{v\to c^-}L$ and interpret the result. Why is a left-hand limit necessary?

**Step:** As $v\to c^-$, $\frac{v^2}{c^2}\to1$, so $1 - \frac{v^2}{c^2}\to0$.

**Step:** The root is continuous at $0$: $L \to L_0\sqrt0 = 0$.

**Step:** Interpretation: as its speed approaches the speed of light, the object's measured length shrinks towards $0$.

**Step:** For $v > c$, $1 - \frac{v^2}{c^2} < 0$ and $L$ is not defined. Only $v < c$ makes sense, so only the left-hand limit exists.

**Answer:** $\lim_{v\to c^-}L = 0$.

---

## §1.6 Exercise 57

? **From Stewart §1.6 #57.** If $p$ is a polynomial, show that $\lim_{x\to a}p(x) = p(a)$.

**Step:** Write $p(x) = c_nx^n + c_{n-1}x^{n-1} + \dots + c_1x + c_0$.

**Step:** Start from $\lim_{x\to a}x = a$ and $\lim_{x\to a}c = c$. The product law, applied $k$ times, gives $\lim_{x\to a}x^k = a^k$.

**Step:** The constant-multiple law gives $\lim_{x\to a}c_kx^k = c_ka^k$.

**Step:** The sum law adds the terms: $\lim_{x\to a}p(x) = c_na^n + \dots + c_1a + c_0$.

**Answer:** That sum is exactly $p(a)$, so $\lim_{x\to a}p(x) = p(a)$.

---

## §1.6 Exercise 58

? **From Stewart §1.6 #58.** If $r$ is a rational function, use Exercise 57 to show that $\lim_{x\to a}r(x) = r(a)$ for every number $a$ in the domain of $r$.

**Step:** Write $r(x) = \frac{p(x)}{q(x)}$ with polynomials $p$ and $q$.

**Step:** $a$ in the domain means $q(a) \neq 0$.

**Step:** By Exercise 57, $\lim_{x\to a}p(x) = p(a)$ and $\lim_{x\to a}q(x) = q(a) \neq 0$.

**Step:** So the quotient law applies: $\lim_{x\to a}r(x) = \frac{p(a)}{q(a)}$.

**Answer:** $\lim_{x\to a}r(x) = r(a)$. This is the direct substitution property.

---

## Wrap-Up

What this exercise set practised:

- **§1.6:** squeezing oscillating factors ($\cos$, $\sin$, $\sin^2$) between $\pm$(something $\to 0$); removing absolute values by splitting at the zero of the inside; sign and floor functions and their one-sided limits; finding a constant so a piecewise limit exists; why plugging in works for polynomials and rational functions.
Next up: **Limits: Exercises, Part 2**, the §1.8 homework on continuity and the Intermediate Value Theorem.

---

## Check: Final

? Find $\lim_{x\to-3}\dfrac{x^2 + 3x}{\lvert x + 3\rvert}$, if it exists.

1. $3$
2. $-3$
3. It does not exist: the left limit is $3$ and the right limit is $-3$.
4. It does not exist: the left limit is $-3$ and the right limit is $3$.
5. $0$

**Correct:** 3
**Explain:** $x^2 + 3x = x(x + 3)$. For $x > -3$, $\lvert x + 3\rvert = x + 3$ and the fraction is $x \to -3$. For $x < -3$, $\lvert x + 3\rvert = -(x + 3)$ and the fraction is $-x \to 3$. The sides differ, so the limit does not exist. Option 4 swaps the sides.

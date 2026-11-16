:: id=squeeze-01 kp=squeeze-theorem d=1 section=squeeze-sec1
? **From Stewart §1.6 #37.** If $4x - 9 \le f(x) \le x^2 - 4x + 7$ for $x \ge 0$, find $\lim_{x \to 4} f(x)$.

**Answer:** 7

**Solution:**
**Step:** The Squeeze Theorem: if $g(x) \le f(x) \le h(x)$ near $a$ and both $g$ and $h$ tend to the same $L$, then $f$ tends to $L$ too.
**Step:** The lower bound tends to $4 \cdot 4 - 9 = 7$ and the upper bound to $16 - 16 + 7 = 7$ as $x \to 4$.
**Step:** The outer limits agree, so $\lim_{x \to 4} f(x) = 7$.

---

:: id=squeeze-02 kp=squeeze-theorem d=2 section=squeeze-sec1
? **From Stewart §3.4 #63.** If $\dfrac{4x - 1}{x} < f(x) < \dfrac{4x^2 + 3x}{x^2}$ for all $x > 5$, find $\lim_{x \to \infty} f(x)$.

**Answer:** 4

**Solution:**
**Step:** The Squeeze Theorem also works as $x \to \infty$: find the limits of the two bounds there.
**Step:** Lower bound: $\frac{4x - 1}{x} = 4 - \frac1x \to 4$. Upper bound: $\frac{4x^2 + 3x}{x^2} = 4 + \frac3x \to 4$.
**Step:** Both tend to $4$, so $f(x) \to 4$. Strict inequalities squeeze just as well as $\le$.

---

:: id=squeeze-03 kp=squeeze-theorem d=3 section=squeeze-sec1
? Suppose $1 - x^2 \le f(x) \le \cos x$ for $x$ near $0$. Which statement is true?

1. $\lim_{x \to 0} f(x) = 1$.
2. $\lim_{x \to 0} f(x) = 0$.
3. The limit does not exist, because the bounds are different functions.
4. $\lim_{x \to 0} f(x)$ is between $0$ and $1$, but we cannot say which number.
5. The Squeeze Theorem needs the bounds to be polynomials, so it cannot be used.

**Correct:** 1

**Solution:**
**Step:** The Squeeze Theorem needs two things: $f$ is between the two bounds near $0$, and the bounds have the **same** limit there. The first is given; check the second.
**Step:** $1 - x^2 \to 1$ and $\cos x \to \cos 0 = 1$ as $x \to 0$.
**Step:** Equal outer limits, so $\lim_{x \to 0} f(x) = 1$.
**Step:** The bounds may be any functions (option 5) and may differ away from $0$ (option 3): only their limits at $0$ matter.

---

:: id=squeeze-04 kp=squeeze-theorem d=2 section=squeeze-sec2
? **From Stewart §1.6 #35.** Find $\lim_{x \to 0} x^2\cos(20\pi x)$.

**Answer:** 0

**Solution:**
**Step:** The product law fails here only if a factor has no limit; $\cos(20\pi x)$ does tend to $1$, so the answer is easy, but the Squeeze Theorem shows the robust method.
**Step:** $-1 \le \cos(20\pi x) \le 1$. Multiplying by $x^2 \ge 0$ keeps the order: $-x^2 \le x^2\cos(20\pi x) \le x^2$.
**Step:** Both bounds tend to $0$, so by the Squeeze Theorem the limit is $0$.

---

:: id=squeeze-05 kp=squeeze-theorem d=3 section=squeeze-sec2
? **From Stewart Ch. 1 Review #40.** Find $\lim_{x \to 0} x^2\cos\dfrac{1}{x^2}$.

**Answer:** 0

**Solution:**
**Step:** $\cos\frac{1}{x^2}$ oscillates faster and faster as $x \to 0$ and has no limit, so the product law cannot be used. Bound it instead.
**Step:** $-1 \le \cos\frac{1}{x^2} \le 1$ for all $x \ne 0$.
**Step:** Multiply by $x^2 > 0$: $-x^2 \le x^2\cos\frac{1}{x^2} \le x^2$.
**Step:** Both bounds tend to $0$, so by the Squeeze Theorem the limit is $0$. The oscillation is still there, but its height shrinks to $0$.

---

:: id=squeeze-06 kp=squeeze-theorem d=3 section=squeeze-sec2
? **From Stewart §1.6 #36.** Find $\lim_{x \to 0} \sqrt{x^3 + x^2}\,\sin\dfrac{\pi}{x}$.

**Answer:** 0

**Solution:**
**Step:** $\sin\frac{\pi}{x}$ oscillates without a limit at $0$, so use the bounded-times-zero idea.
**Step:** $\left\lvert\sin\frac{\pi}{x}\right\rvert \le 1$, so $\left\lvert\sqrt{x^3 + x^2}\sin\frac{\pi}{x}\right\rvert \le \sqrt{x^3 + x^2}$.
**Step:** The bound tends to $\sqrt{0} = 0$ as $x \to 0$ (the root is defined for $x \ge -1$).
**Step:** By the Zero Limit Theorem, the product tends to $0$.

---

:: id=squeeze-07 kp=squeeze-theorem d=4 section=squeeze-sec2
? **From Stewart §1.6 #40.** Find $\lim_{x \to 0^+} \sqrt{x}\left[1 + \sin^2\dfrac{2\pi}{x}\right]$.

**Answer:** 0

**Solution:**
**Step:** The bracket oscillates as $x \to 0^+$, so the product law cannot be used. Bound the bracket first.
**Step:** $0 \le \sin^2\frac{2\pi}{x} \le 1$, so $1 \le 1 + \sin^2\frac{2\pi}{x} \le 2$.
**Step:** Multiply by $\sqrt{x} \ge 0$: $\sqrt x \le \sqrt{x}\left[1 + \sin^2\frac{2\pi}{x}\right] \le 2\sqrt{x}$.
**Step:** As $x \to 0^+$, both $\sqrt x$ and $2\sqrt x$ tend to $0$.
**Step:** By the Squeeze Theorem the limit is $0$. A one-sided limit is needed because $\sqrt x$ is only defined for $x \ge 0$.

---

:: id=squeeze-08 kp=squeeze-theorem d=3 section=squeeze-sec2
? **From Stewart §6.2 #29.** Find $\lim_{x \to \infty} e^{-2x}\cos x$.

**Answer:** 0

**Solution:**
**Step:** $\cos x$ has no limit at infinity, so bound it: $\lvert\cos x\rvert \le 1$.
**Step:** Then $\lvert e^{-2x}\cos x \rvert \le e^{-2x}$, since $e^{-2x} > 0$.
**Step:** $e^{-2x} \to 0$ as $x \to \infty$, because its exponent tends to $-\infty$.
**Step:** By the Zero Limit Theorem the limit is $0$: a decaying exponential times a bounded wave dies out.

---

:: id=squeeze-09 kp=squeeze-theorem d=4 section=squeeze-sec2
? **From Stewart §3.4 #32.** Find $\lim_{x \to \infty} \sqrt{x}\,\sin\dfrac{1}{x}$.

**Answer:** 0

**Solution:**
**Step:** Here the sine's input tends to $0$, so $\sin\frac1x$ is small, but it is multiplied by $\sqrt x$, which grows. Bound the sine by something more precise than $1$.
**Step:** For $u > 0$, $\lvert\sin u\rvert \le u$. With $u = \frac1x$: $\left\lvert\sin\frac1x\right\rvert \le \frac1x$.
**Step:** So $\left\lvert\sqrt{x}\sin\frac1x\right\rvert \le \frac{\sqrt x}{x} = \frac{1}{\sqrt x}$.
**Step:** $\frac{1}{\sqrt x} \to 0$, so by the Zero Limit Theorem the limit is $0$.
**Step:** The cruder bound $\lvert\sin\rvert \le 1$ would give only $\lvert\dots\rvert \le \sqrt x$, which does not tend to $0$: the bound has to be good enough to squeeze.

---

:: id=squeeze-10 kp=squeeze-theorem d=5 section=squeeze-sec2
? **From Stewart Ch. 1 Review #51.** Suppose $\lvert f(x) \rvert \le g(x)$ for all $x$, where $\lim_{x \to a} g(x) = 0$. Find $\lim_{x \to a} f(x)$.

**Answer:** 0

**Solution:**
**Step:** This is the Zero Limit Theorem itself; prove it with the Squeeze Theorem. An absolute value bound unpacks into two inequalities.
**Step:** $\lvert f(x) \rvert \le g(x)$ means $-g(x) \le f(x) \le g(x)$.
**Step:** Both outer functions tend to $0$: $g(x) \to 0$ by assumption, and $-g(x) \to -0 = 0$ by the constant multiple law.
**Step:** By the Squeeze Theorem, $f(x) \to 0$.
**Step:** This is the rule behind every "bounded times zero" limit: find a $g$ that bounds $\lvert f\rvert$ and tends to $0$.

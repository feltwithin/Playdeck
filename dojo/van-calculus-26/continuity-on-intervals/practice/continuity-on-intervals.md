:: id=continuity-intervals-01 kp=continuity-on-intervals d=1 section=continuity-intervals-sec1
? **From Stewart §1.8 #25.** Where is $F(x) = \dfrac{2x^2 - x - 1}{x^2 + 1}$ continuous?

1. $\mathbb{R}$
2. $\mathbb{R}$ except $1$
3. $\mathbb{R}$ except $\pm 1$
4. $\mathbb{R}$ except $-\frac12$ and $1$
5. $(0, \infty)$

**Correct:** 1

**Solution:**
**Step:** A rational function is continuous on its domain, which is every $x$ where the denominator is not $0$.
**Step:** $x^2 + 1 \ge 1$ for every real $x$, so the denominator is never $0$.
**Step:** So $F$ is continuous on all of $\mathbb{R}$. Option 4 lists the zeros of the **numerator**, which do not matter.

---

:: id=continuity-intervals-02 kp=continuity-on-intervals d=2 section=continuity-intervals-sec1
? **From Stewart §1.8 #31.** Where is $M(x) = \sqrt{1 + \dfrac1x}$ continuous?

1. $(0, \infty)$
2. $(-\infty, -1] \cup (0, \infty)$
3. $[-1, \infty)$
4. $\mathbb{R}$ except $0$
5. $[-1, 0) \cup (0, \infty)$

**Correct:** 2

**Solution:**
**Step:** $M$ is a root of a rational function, so it is continuous on its domain. Two conditions: $x \ne 0$, and $1 + \frac1x \ge 0$.
**Step:** $1 + \frac1x = \frac{x + 1}{x} \ge 0$ when the top and bottom have the same sign (or the top is $0$): $x \le -1$ or $x > 0$.
**Step:** So $M$ is continuous on $(-\infty, -1] \cup (0, \infty)$. On $(-1, 0)$ the inside is negative, which rules out options 3 and 5.

---

:: id=continuity-intervals-03 kp=continuity-on-intervals d=2 section=continuity-intervals-sec1
? **From Stewart §1.8 #28.** Where is $R(x) = \dfrac{\sin x}{x + 1}$ continuous?

1. $\mathbb{R}$
2. $\mathbb{R}$ except $-1$
3. $\mathbb{R}$ except $0$
4. $(-1, \infty)$
5. $\mathbb{R}$ except the multiples of $\pi$

**Correct:** 2

**Solution:**
**Step:** A quotient of continuous functions is continuous wherever the denominator is not $0$. Both $\sin x$ and $x + 1$ are continuous everywhere.
**Step:** The denominator is $0$ only at $x = -1$.
**Step:** So $R$ is continuous on $\mathbb{R}$ except $-1$. The zeros of $\sin x$ (option 5) are zeros of $R$, not discontinuities.

---

:: id=continuity-intervals-04 kp=continuity-on-intervals d=3 section=continuity-intervals-sec1
? **From Stewart §1.8 #30.** Where is $B(x) = \dfrac{\tan x}{\sqrt{4 - x^2}}$ continuous?

1. $(-2, 2)$
2. $[-2, 2]$
3. $\left(-2, -\frac{\pi}{2}\right) \cup \left(-\frac{\pi}{2}, \frac{\pi}{2}\right) \cup \left(\frac{\pi}{2}, 2\right)$
4. $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$
5. $\mathbb{R}$ except $\pm 2$

**Correct:** 3

**Solution:**
**Step:** $B$ is continuous on its domain. The root in the denominator needs $4 - x^2 > 0$, so $-2 < x < 2$.
**Step:** $\tan x$ is undefined at $\pm\frac{\pi}{2} \approx \pm 1.57$, which lie inside $(-2, 2)$, so remove them.
**Step:** The domain, and so the set of continuity, is $\left(-2, -\frac{\pi}{2}\right) \cup \left(-\frac{\pi}{2}, \frac{\pi}{2}\right) \cup \left(\frac{\pi}{2}, 2\right)$.
**Step:** Option 1 forgets the tangent's gaps; option 2 also includes $\pm 2$, where the denominator is $0$.

---

:: id=continuity-intervals-05 kp=continuity-on-intervals d=2 section=continuity-intervals-sec1
? **From Stewart Ch. 1 Review #25.** Find $\lim_{x \to 0} \cos(x + \sin x)$.

**Answer:** 1

**Solution:**
**Step:** The function is a composition of continuous functions ($\cos$, a sum, $\sin$), defined at $0$, so it is continuous there and the limit is the value.
**Step:** The inside at $0$: $0 + \sin 0 = 0$.
**Step:** So the limit is $\cos 0 = 1$.

---

:: id=continuity-intervals-06 kp=continuity-on-intervals d=4 section=continuity-intervals-sec1
? **From Stewart §1.8 #33.** Where is $y = \dfrac{1}{1 + \sin x}$ discontinuous?

1. At $x = \frac{\pi}{2} + 2n\pi$, for integers $n$.
2. At $x = -\frac{\pi}{2} + 2n\pi$, for integers $n$.
3. At $x = n\pi$, for integers $n$.
4. Nowhere.
5. At $x = -1$.

**Correct:** 2

**Solution:**
**Step:** A quotient of continuous functions is discontinuous only where the denominator is $0$: here $1 + \sin x = 0$, that is $\sin x = -1$.
**Step:** $\sin x = -1$ at $x = -\frac{\pi}{2}$, and then every full turn $2\pi$ later or earlier.
**Step:** So $y$ is discontinuous at $x = -\frac{\pi}{2} + 2n\pi$, and continuous everywhere else, as a quotient of continuous functions.
**Step:** Option 1 is where $\sin x = 1$, which makes the bottom $2$, not $0$; option 5 confuses the value $-1$ of $\sin x$ with the input $x = -1$.

---

:: id=continuity-intervals-07 kp=continuity-on-intervals d=3 section=continuity-intervals-sec2
? **From Stewart §1.8 #41.** Let $f(x) = x^2$ for $x < -1$, $f(x) = x$ for $-1 \le x < 1$, $f(x) = \frac1x$ for $x \ge 1$. At which number is $f$ discontinuous?

**Answer:** -1

**Solution:**
**Step:** Each piece is continuous on its interval, so only the break points $-1$ and $1$ need checking.
**Step:** At $-1$: left $x^2 \to 1$, right $x \to -1$. Different: a jump.
**Step:** At $1$: left $x \to 1$, right $\frac1x \to 1$, value $f(1) = 1$. All equal: continuous.
**Step:** So the only discontinuity is at $-1$, where $f(-1) = -1$ matches the right side: $f$ is continuous from the right there.

---

:: id=continuity-intervals-08 kp=continuity-on-intervals d=4 section=continuity-intervals-sec2
? **From Stewart §1.8 #43.** Let $f(x) = x + 2$ for $x < 0$, $f(x) = 2x^2$ for $0 \le x \le 1$, $f(x) = 2 - x$ for $x > 1$. Where is $f$ discontinuous, and from which side is it continuous there?

1. At $0$ only, continuous from the right.
2. At $1$ only, continuous from the left.
3. At $0$ (continuous from the right) and at $1$ (continuous from the left).
4. At $0$ (continuous from the left) and at $1$ (continuous from the right).
5. Nowhere.

**Correct:** 3

**Solution:**
**Step:** Check the break points $0$ and $1$; each piece is a polynomial, continuous on its interval.
**Step:** At $0$: left $x + 2 \to 2$, right $2x^2 \to 0$, value $f(0) = 0$. A jump; the value matches the right side.
**Step:** At $1$: left $2x^2 \to 2$, right $2 - x \to 1$, value $f(1) = 2$. A jump; the value matches the left side.
**Step:** So $f$ is discontinuous at $0$ (continuous from the right) and at $1$ (continuous from the left).

---

:: id=continuity-intervals-09 kp=continuity-on-intervals d=5 section=continuity-intervals-sec2
? **From Stewart Ch. 1 Review #45.** Let $f(x) = \sqrt{-x}$ for $x < 0$, $f(x) = 3 - x$ for $0 \le x < 3$, $f(x) = (x - 3)^2$ for $x > 3$. Find $\lim_{x \to 0^+} f(x)$, $\lim_{x \to 0^-} f(x)$ and $\lim_{x \to 3} f(x)$.

**Input:** $\lim_{x \to 0^+} f(x) =$
**Answer:** 3
**Input:** $\lim_{x \to 0^-} f(x) =$
**Answer:** 0
**Input:** $\lim_{x \to 3} f(x) =$
**Answer:** 0

**Solution:**
**Step:** Each one-sided limit uses the piece on that side of the break point.
**Step:** At $0$: from the right, $3 - x \to 3$; from the left, $\sqrt{-x} \to 0$. The sides differ, so $f$ has a jump at $0$ (continuous from the right, since $f(0) = 3$).
**Step:** At $3$: from the left, $3 - x \to 0$; from the right, $(x - 3)^2 \to 0$. The two-sided limit is $0$.
**Step:** But $f(3)$ is not defined (no piece includes $x = 3$), so $f$ is also discontinuous at $3$: a removable discontinuity.
**Step:** So $f$ is discontinuous at $0$ and at $3$, for two different reasons.

---

:: id=continuity-intervals-10 kp=continuity-on-intervals d=3 section=continuity-intervals-sec1
? **From Stewart Ch. 1 Review #48.** Where is $h(x) = \dfrac{\sqrt{x^2 - 9}}{x^2 - 2}$ continuous?

1. $(-\infty, -3] \cup [3, \infty)$
2. $\mathbb{R}$ except $\pm\sqrt2$
3. $[3, \infty)$
4. $(-3, 3)$
5. $(-\infty, -3) \cup (3, \infty)$

**Correct:** 1

**Solution:**
**Step:** $h$ is continuous on its domain. The root needs $x^2 - 9 \ge 0$, so $x \le -3$ or $x \ge 3$.
**Step:** The denominator is $0$ at $x = \pm\sqrt2 \approx \pm 1.41$, but those points are already outside $x^2 \ge 9$, so they remove nothing more.
**Step:** So $h$ is continuous on $(-\infty, -3] \cup [3, \infty)$, end points included ($\sqrt0 = 0$ is fine on top).
**Step:** Option 5 wrongly drops $\pm 3$, where the root is $0$ but the denominator is $7$.

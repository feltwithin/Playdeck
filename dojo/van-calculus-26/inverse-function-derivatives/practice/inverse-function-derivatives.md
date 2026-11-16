:: id=inverse-function-derivatives-01 kp=inverse-function-derivatives d=1 section=inverse-function-derivatives-sec1
? **From Stewart §6.1 #44.** If $g(2) = 8$ and $g'(2) = 5$, where $g$ is one-to-one, find $(g^{-1})'(8)$.

**Answer:** \frac{1}{5}

**Solution:**
**Step:** Since $g(2) = 8$, the inverse sends $8$ back to $2$: $g^{-1}(8) = 2$. So the slope of $g$ is needed at $2$.
**Step:** The slope of the inverse is the reciprocal of the slope of $g$ at the matching point.
**Step:** So $(g^{-1})'(8) = \frac{1}{g'(2)} = \frac15$.

---

:: id=inverse-function-derivatives-02 kp=inverse-function-derivatives d=1 section=inverse-function-derivatives-sec1
? **From Stewart §6.1 #43.** If $f(4) = 5$ and $f'(4) = \frac23$, where $f$ is one-to-one, find $(f^{-1})'(5)$.

**Answer:** \frac{3}{2}

**Solution:**
**Step:** Since $f(4) = 5$, we have $f^{-1}(5) = 4$, so we need the slope of $f$ at $4$.
**Step:** Take the reciprocal: $(f^{-1})'(5) = \frac{1}{f'(4)} = \frac{1}{2/3}$.
**Step:** Dividing by a fraction flips it: $(f^{-1})'(5) = \frac32$. A gentle slope for $f$ means a steep slope for $f^{-1}$.

---

:: id=inverse-function-derivatives-03 kp=inverse-function-derivatives d=2 section=inverse-function-derivatives-sec1
? The graph of a one-to-one function $f$ passes through $(1, 3)$ with tangent slope $4$ there. What can you say about the graph of $f^{-1}$?

1. It passes through $(1, 3)$ with slope $\frac14$.
2. It passes through $(3, 1)$ with slope $4$.
3. It passes through $(3, 1)$ with slope $-4$.
4. It passes through $(3, 1)$ with slope $-\frac14$.
5. It passes through $(3, 1)$ with slope $\frac14$.

**Correct:** 5

**Solution:**
**Step:** The graph of $f^{-1}$ is the mirror image of the graph of $f$ in the line $y = x$, which swaps the coordinates: $(1, 3)$ becomes $(3, 1)$.
**Step:** Mirroring also swaps rise and run, so a slope $m$ becomes $\frac1m$: $(f^{-1})'(3) = \frac{1}{f'(1)} = \frac14$.
**Step:** Option 4, the negative reciprocal, is the slope of a line **perpendicular** to the tangent, not of the mirrored tangent.

---

:: id=inverse-function-derivatives-04 kp=inverse-function-derivatives d=2 section=inverse-function-derivatives-sec1
? **From Stewart §6.1 #35.** Let $f(x) = x^3$. Find $(f^{-1})'(8)$.

**Answer:** \frac{1}{12}

**Solution:**
**Step:** Solve $f(a) = 8$: $a^3 = 8$, so $a = 2$ and $f^{-1}(8) = 2$.
**Step:** The slope of $f$ there is $f'(2) = 3\cdot 2^2 = 12$, so $(f^{-1})'(8) = \frac{1}{12}$.
**Step:** Check with the formula: $f^{-1}(x) = x^{1/3}$ has derivative $\frac13x^{-2/3}$, which at $x = 8$ is $\frac13\cdot\frac14 = \frac{1}{12}$ ✓.

---

:: id=inverse-function-derivatives-05 kp=inverse-function-derivatives d=2 section=inverse-function-derivatives-sec1
? **From Stewart §6.1 #36.** Let $f(x) = \sqrt{x - 2}$. Find $(f^{-1})'(2)$.

**Answer:** 4

**Solution:**
**Step:** Solve $f(a) = 2$: $\sqrt{a - 2} = 2$, so $a - 2 = 4$ and $a = 6$.
**Step:** By the Chain Rule, $f'(x) = \frac{1}{2\sqrt{x - 2}}$, so $f'(6) = \frac{1}{2\cdot 2} = \frac14$, and $(f^{-1})'(2) = 4$.
**Step:** Check: $f^{-1}(x) = x^2 + 2$ for $x \ge 0$, with derivative $2x$, which is $4$ at $x = 2$ ✓. Using $f'(2)$ instead would fail: $f'(2)$ is undefined.

---

:: id=inverse-function-derivatives-06 kp=inverse-function-derivatives d=3 section=inverse-function-derivatives-sec1
? **From Stewart §6.1 #37.** Let $f(x) = 9 - x^2$ for $0 \le x \le 3$. Find $(f^{-1})'(8)$.

**Answer:** -\frac{1}{2}

**Solution:**
**Step:** Solve $f(a) = 8$: $9 - a^2 = 8$, so $a^2 = 1$. The domain is $0 \le x \le 3$, so $a = 1$ (not $-1$).
**Step:** The slope of $f$ is $f'(x) = -2x$, so $f'(1) = -2$.
**Step:** Take the reciprocal: $(f^{-1})'(8) = \frac{1}{-2} = -\frac12$.
**Step:** Check: $f^{-1}(x) = \sqrt{9 - x}$, with derivative $-\frac{1}{2\sqrt{9 - x}}$, which is $-\frac12$ at $x = 8$ ✓.

---

:: id=inverse-function-derivatives-07 kp=inverse-function-derivatives d=3 section=inverse-function-derivatives-sec1
? **From Stewart §6.1 #38.** Let $f(x) = \dfrac{1}{x - 1}$ for $x > 1$. Find $(f^{-1})'(2)$.

**Answer:** -\frac{1}{4}

**Solution:**
**Step:** Solve $f(a) = 2$: $\frac{1}{a - 1} = 2$, so $a - 1 = \frac12$ and $a = \frac32$.
**Step:** Differentiate: $f(x) = (x - 1)^{-1}$, so $f'(x) = -\frac{1}{(x - 1)^2}$ and $f'\left(\frac32\right) = -\frac{1}{1/4} = -4$.
**Step:** Take the reciprocal: $(f^{-1})'(2) = -\frac14$.
**Step:** Check: $f^{-1}(x) = 1 + \frac1x$, with derivative $-\frac{1}{x^2}$, which is $-\frac14$ at $x = 2$ ✓.

---

:: id=inverse-function-derivatives-08 kp=inverse-function-derivatives d=3 section=inverse-function-derivatives-sec2
? **From Stewart §6.1 #39.** Let $f(x) = 3x^3 + 4x^2 + 6x + 5$. Find $(f^{-1})'(5)$.

**Answer:** \frac{1}{6}

**Solution:**
**Step:** There is no nice formula for $f^{-1}$, so find the matching point instead: solve $f(a) = 5$.
**Step:** $3a^3 + 4a^2 + 6a + 5 = 5$ means $a(3a^2 + 4a + 6) = 0$. The quadratic has discriminant $16 - 72 < 0$, so $a = 0$.
**Step:** $f'(x) = 9x^2 + 8x + 6$, so $f'(0) = 6$.
**Step:** Take the reciprocal: $(f^{-1})'(5) = \frac16$.

---

:: id=inverse-function-derivatives-09 kp=inverse-function-derivatives d=3 section=inverse-function-derivatives-sec2
? **From Stewart §6.1 #40.** Let $f(x) = x^3 + 3\sin x + 2\cos x$. Find $(f^{-1})'(2)$.

**Answer:** \frac{1}{3}

**Solution:**
**Step:** Solve $f(a) = 2$ by trying simple values. At $x = 0$: $0 + 0 + 2\cos 0 = 2$ ✓, so $f^{-1}(2) = 0$.
**Step:** Differentiate term by term, using $(\sin x)' = \cos x$ and $(\cos x)' = -\sin x$: $f'(x) = 3x^2 + 3\cos x - 2\sin x$.
**Step:** Evaluate at the matching point $0$, not at $2$: $f'(0) = 0 + 3 - 0 = 3$.
**Step:** Take the reciprocal: $(f^{-1})'(2) = \frac13$. No formula for $f^{-1}$ was needed.

---

:: id=inverse-function-derivatives-10 kp=inverse-function-derivatives d=4 section=inverse-function-derivatives-sec2
? **From Stewart §6.1 #41.** Let $f(x) = 3 + x^2 + \tan\dfrac{\pi x}{2}$ for $-1 < x < 1$. Find $(f^{-1})'(3)$.

**Answer:** \frac{2}{\pi}

**Solution:**
**Step:** Solve $f(a) = 3$: we need $a^2 + \tan\frac{\pi a}{2} = 0$. Trying $a = 0$: $0 + \tan 0 = 0$ ✓, so $f^{-1}(3) = 0$.
**Step:** Differentiate. The tangent term needs the Chain Rule: $\left(\tan\frac{\pi x}{2}\right)' = \frac\pi2\sec^2\frac{\pi x}{2}$. So $f'(x) = 2x + \frac\pi2\sec^2\frac{\pi x}{2}$.
**Step:** At $0$: $f'(0) = 0 + \frac\pi2\sec^2 0 = \frac\pi2$.
**Step:** Take the reciprocal: $(f^{-1})'(3) = \frac{2}{\pi}$.

---

:: id=inverse-function-derivatives-11 kp=inverse-function-derivatives d=4 section=inverse-function-derivatives-sec2
? **From Stewart §6.1 #42.** Let $f(x) = \sqrt{x^3 + 4x + 4}$. Find $(f^{-1})'(3)$.

**Answer:** \frac{6}{7}

**Solution:**
**Step:** Solve $f(a) = 3$: $a^3 + 4a + 4 = 9$, that is $a^3 + 4a = 5$. Trying $a = 1$: $1 + 4 = 5$ ✓.
**Step:** By the Chain Rule, $f'(x) = \frac{3x^2 + 4}{2\sqrt{x^3 + 4x + 4}}$.
**Step:** Evaluate at the matching point $1$; the root is $\sqrt{1 + 4 + 4} = 3$: $f'(1) = \frac{3 + 4}{2\cdot 3} = \frac{7}{6}$.
**Step:** Take the reciprocal: $(f^{-1})'(3) = \frac{6}{7}$. Using $f'(3)$ instead would be the classic wrong-point slip.

---

:: id=inverse-function-derivatives-12 kp=inverse-function-derivatives d=4 section=inverse-function-derivatives-sec2
? **From Stewart §6.4 #89.** If $f(x) = 2x + \ln x$ and $g = f^{-1}$, find $g'(2)$.

**Answer:** \frac{1}{3}

**Solution:**
**Step:** Solve $f(a) = 2$: $2a + \ln a = 2$. Trying $a = 1$: $2 + \ln 1 = 2 + 0 = 2$ ✓, so $g(2) = 1$.
**Step:** Differentiate: $f'(x) = 2 + \frac1x$, so $f'(1) = 3$.
**Step:** Take the reciprocal: $g'(2) = \frac{1}{f'(1)} = \frac13$.
**Step:** The equation $2a + \ln a = 2$ cannot be solved with algebra in general; the simple value $a = 1$ is the whole trick.

---

:: id=inverse-function-derivatives-13 kp=inverse-function-derivatives d=4 section=inverse-function-derivatives-sec2
? **From Stewart §6.4 #90.** If $f(x) = e^x + \ln x$ and $h = f^{-1}$, find $h'(e)$.

**Answer:** \frac{1}{e+1}

**Solution:**
**Step:** Solve $f(a) = e$: $e^a + \ln a = e$. Trying $a = 1$: $e + 0 = e$ ✓, so $h(e) = 1$.
**Step:** Differentiate term by term: $(e^x)' = e^x$ and $(\ln x)' = \frac1x$, so $f'(x) = e^x + \frac1x$.
**Step:** Evaluate at the matching point $1$, not at $e$: $f'(1) = e + 1$.
**Step:** Take the reciprocal: $h'(e) = \frac{1}{e + 1}$. The value $e$ was chosen so that the simple guess $a = 1$ works.

---

:: id=inverse-function-derivatives-14 kp=inverse-function-derivatives d=5 section=inverse-function-derivatives-sec1
? **From Stewart §6.1 #46.** Suppose $f^{-1}$ is the inverse of a differentiable function $f$, and $G(x) = \dfrac{1}{f^{-1}(x)}$. If $f(3) = 2$ and $f'(3) = \frac19$, find $G'(2)$.

**Answer:** -1

**Solution:**
**Step:** $G$ is the reciprocal of $f^{-1}$, so by the Chain Rule (or the reciprocal rule) $G'(x) = -\frac{(f^{-1})'(x)}{\big(f^{-1}(x)\big)^2}$.
**Step:** At $x = 2$: since $f(3) = 2$, $f^{-1}(2) = 3$.
**Step:** The slope of the inverse there is $(f^{-1})'(2) = \frac{1}{f'(3)} = \frac{1}{1/9} = 9$.
**Step:** Substitute both values into the formula for $G'$: $G'(2) = -\frac{9}{3^2} = -\frac99 = -1$.
**Step:** The sign makes sense: $f^{-1}$ is increasing at $2$, so its reciprocal $G = \frac{1}{f^{-1}}$ is decreasing there.

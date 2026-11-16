:: id=derivative-definition-01 kp=derivative-from-definition d=1 section=derivative-definition-sec1
? **From Stewart §2.2 #21.** Use the definition of the derivative to find $f'(t)$ for $f(t) = 2.5t^2 + 6t$.

**Answer:** 5t+6

**Solution:**
**Step:** By definition $f'(t) = \lim_{h \to 0} \frac{f(t + h) - f(t)}{h}$. For a polynomial, expand $f(t + h)$ so the terms without $h$ cancel.
**Step:** $f(t + h) - f(t) = 2.5(2th + h^2) + 6h = 5th + 2.5h^2 + 6h$.
**Step:** Divide by $h$ to get $5t + 2.5h + 6$, and let $h \to 0$: $f'(t) = 5t + 6$.

---

:: id=derivative-definition-02 kp=derivative-from-definition d=2 section=derivative-definition-sec1
? **From Stewart §2.2 #22.** Use the definition to find $f'(x)$ for $f(x) = 4 + 8x - 5x^2$.

**Answer:** 8-10x

**Solution:**
**Step:** Form the difference quotient $\frac{f(x + h) - f(x)}{h}$ and expand; the constant $4$ and the $x$-only terms will cancel.
**Step:** $f(x + h) - f(x) = 8h - 5(2xh + h^2) = 8h - 10xh - 5h^2$.
**Step:** Dividing by $h$ gives $8 - 10x - 5h$, and letting $h \to 0$ gives $f'(x) = 8 - 10x$.

---

:: id=derivative-definition-03 kp=derivative-from-definition d=3 section=derivative-definition-sec1
? **From Stewart §2.1 #31.** Use the definition to find $f'(a)$ for $f(x) = 3x^2 - 4x + 1$.

**Answer:** 6a-4

**Solution:**
**Step:** Here we want the derivative at a general point $a$: $f'(a) = \lim_{h \to 0} \frac{f(a + h) - f(a)}{h}$.
**Step:** $f(a + h) = 3(a^2 + 2ah + h^2) - 4a - 4h + 1$, so $f(a + h) - f(a) = 6ah + 3h^2 - 4h$.
**Step:** Divide by $h$: $6a + 3h - 4$.
**Step:** Let $h \to 0$: $f'(a) = 6a - 4$. Check: the vertex of the parabola is at $a = \frac23$, where this is $0$ ✓.

---

:: id=derivative-definition-04 kp=derivative-from-definition d=3 section=derivative-definition-sec1
? **From Stewart §2.1 #32.** Use the definition to find $f'(a)$ for $f(t) = 2t^3 + t$.

**Answer:** 6a^2+1

**Solution:**
**Step:** Compute $\lim_{h \to 0} \frac{f(a + h) - f(a)}{h}$, expanding the cube with $(a + h)^3 = a^3 + 3a^2h + 3ah^2 + h^3$.
**Step:** $f(a + h) - f(a) = 2(3a^2h + 3ah^2 + h^3) + h = 6a^2h + 6ah^2 + 2h^3 + h$.
**Step:** Every term contains $h$, so divide by $h$: $6a^2 + 6ah + 2h^2 + 1$.
**Step:** Let $h \to 0$: the terms with $h$ vanish and $f'(a) = 6a^2 + 1$. Check at $a = 0$: the curve $2t^3 + t$ has slope $1$ at the origin ✓.

---

:: id=derivative-definition-05 kp=derivative-from-definition d=4 section=derivative-definition-sec2
? **From Stewart §2.1 #33.** Use the definition to find $f'(a)$ for $f(t) = \dfrac{2t + 1}{t + 3}$.

**Answer:** \frac{5}{(a+3)^2}

**Solution:**
**Step:** $f$ is a fraction, so combine $f(a + h) - f(a)$ over a common denominator before dividing by $h$.
**Step:** $\frac{2a + 2h + 1}{a + h + 3} - \frac{2a + 1}{a + 3} = \frac{(2a + 2h + 1)(a + 3) - (2a + 1)(a + h + 3)}{(a + h + 3)(a + 3)}$.
**Step:** Expand the numerator: $2a^2 + 2ah + 7a + 6h + 3 - (2a^2 + 2ah + 7a + h + 3) = 5h$.
**Step:** Divide by $h$: $\frac{5}{(a + h + 3)(a + 3)}$, which tends to $\frac{5}{(a + 3)^2}$.

---

:: id=derivative-definition-06 kp=derivative-from-definition d=3 section=derivative-definition-sec2
? **From Stewart §2.1 #34.** Use the definition to find $f'(a)$ for $f(x) = x^{-2}$.

**Answer:** -\frac{2}{a^3}

**Solution:**
**Step:** Write $f(x) = \frac{1}{x^2}$ and combine the two fractions in $f(a + h) - f(a)$.
**Step:** $\frac{1}{(a + h)^2} - \frac{1}{a^2} = \frac{a^2 - (a + h)^2}{a^2(a + h)^2} = \frac{-2ah - h^2}{a^2(a + h)^2}$.
**Step:** Divide by $h$: $\frac{-2a - h}{a^2(a + h)^2}$.
**Step:** Let $h \to 0$: $\frac{-2a}{a^4} = -\frac{2}{a^3}$, which matches the power rule for $x^{-2}$ you will meet next.

---

:: id=derivative-definition-07 kp=derivative-from-definition d=4 section=derivative-definition-sec2
? **From Stewart §2.1 #35.** Use the definition to find $f'(a)$ for $f(x) = \sqrt{1 - 2x}$.

**Answer:** -\frac{1}{\sqrt{1-2a}}

**Solution:**
**Step:** With a root, multiply the difference quotient by the conjugate: $\frac{\sqrt{1 - 2a - 2h} - \sqrt{1 - 2a}}{h} \cdot \frac{\sqrt{1 - 2a - 2h} + \sqrt{1 - 2a}}{\sqrt{1 - 2a - 2h} + \sqrt{1 - 2a}}$.
**Step:** The top becomes $(1 - 2a - 2h) - (1 - 2a) = -2h$.
**Step:** Cancel $h$: $\frac{-2}{\sqrt{1 - 2a - 2h} + \sqrt{1 - 2a}}$.
**Step:** Let $h \to 0$: $\frac{-2}{2\sqrt{1 - 2a}} = -\frac{1}{\sqrt{1 - 2a}}$, valid for $a < \frac12$.

---

:: id=derivative-definition-08 kp=derivative-from-definition d=4 section=derivative-definition-sec2
? **From Stewart §2.2 #25.** Use the definition to find $f'(x)$ for $f(x) = \sqrt{9 - x}$.

**Answer:** -\frac{1}{2\sqrt{9-x}}

**Solution:**
**Step:** Form $\frac{\sqrt{9 - x - h} - \sqrt{9 - x}}{h}$ and multiply top and bottom by the conjugate $\sqrt{9 - x - h} + \sqrt{9 - x}$.
**Step:** The top becomes $(9 - x - h) - (9 - x) = -h$.
**Step:** Cancel $h$: $\frac{-1}{\sqrt{9 - x - h} + \sqrt{9 - x}}$.
**Step:** Let $h \to 0$: $f'(x) = -\frac{1}{2\sqrt{9 - x}}$. The domain of $f$ is $(-\infty, 9]$, but $f'$ needs $x < 9$, since the bottom must not be $0$.

---

:: id=derivative-definition-09 kp=derivative-from-definition d=3 section=derivative-definition-sec2
? **From Stewart §2.2 #27.** Use the definition to find $G'(t)$ for $G(t) = \dfrac{1 - 2t}{3 + t}$.

**Answer:** -\frac{7}{(3+t)^2}

**Solution:**
**Step:** Combine $G(t + h) - G(t) = \frac{1 - 2t - 2h}{3 + t + h} - \frac{1 - 2t}{3 + t}$ over the common denominator $(3 + t + h)(3 + t)$.
**Step:** The numerator is $(1 - 2t - 2h)(3 + t) - (1 - 2t)(3 + t + h)$. The terms without $h$ cancel, leaving $-2h(3 + t) - h(1 - 2t) = -7h$.
**Step:** Divide by $h$: $\frac{-7}{(3 + t + h)(3 + t)}$.
**Step:** Let $h \to 0$: $G'(t) = -\frac{7}{(3 + t)^2}$, for $t \ne -3$.

---

:: id=derivative-definition-10 kp=derivative-from-definition d=2 section=derivative-definition-sec2
? **From Stewart §2.1 #39.** The limit $\lim_{x \to 2} \dfrac{x^6 - 64}{x - 2}$ is $f'(a)$ for some $f$ and $a$. With $f(x) = x^6$, what is $a$?

**Answer:** 2

**Solution:**
**Step:** Compare with the second form of the definition, $f'(a) = \lim_{x \to a} \frac{f(x) - f(a)}{x - a}$.
**Step:** With $f(x) = x^6$, we need $f(a) = 64 = 2^6$ and $x - a = x - 2$.
**Step:** So $a = 2$, and the limit equals $f'(2)$, the slope of $x^6$ at $x = 2$ (which the power rule will give as $6 \cdot 2^5 = 192$).

---

:: id=derivative-definition-11 kp=derivative-from-definition d=5 section=derivative-definition-sec2
? **From Stewart Ch. 2 Review #87.** Evaluate $\lim_{h \to 0} \dfrac{\sqrt[4]{16 + h} - 2}{h}$ by recognising it as a derivative.

**Answer:** \frac{1}{32}

**Solution:**
**Step:** The shape $\frac{f(a + h) - f(a)}{h}$ appears with $f(x) = \sqrt[4]{x} = x^{1/4}$ and $a = 16$, since $\sqrt[4]{16} = 2$. So the limit is $f'(16)$.
**Step:** Compute it directly with a substitution. Let $u = \sqrt[4]{16 + h}$, so $u^4 = 16 + h$, that is $h = u^4 - 16$, and $u \to 2$ as $h \to 0$.
**Step:** The quotient becomes $\frac{u - 2}{u^4 - 16}$. Factor the bottom as a difference of squares twice: $u^4 - 16 = (u^2 - 4)(u^2 + 4) = (u - 2)(u + 2)(u^2 + 4)$.
**Step:** Cancel $u - 2$: $\frac{1}{(u + 2)(u^2 + 4)} \to \frac{1}{4 \cdot 8} = \frac{1}{32}$. (The power rule of the next lessons gives the same: $\frac14 \cdot 16^{-3/4} = \frac{1}{32}$.)
**Step:** Check numerically: with $h = 0.01$, $\frac{\sqrt[4]{16.01} - 2}{0.01} \approx 0.03125$ ✓.

:: id=quotient-rule-01 kp=quotient-rule d=1 section=quotient-rule-sec1
? **From Stewart §2.3 #29.** Differentiate $g(x) = \dfrac{1 + 2x}{3 - 4x}$.

**Answer:** \frac{10}{(3-4x)^2}

**Solution:**
**Step:** Use the Quotient Rule $\left(\frac fg\right)' = \frac{f'g - fg'}{g^2}$ with top $1 + 2x$ (derivative $2$) and bottom $3 - 4x$ (derivative $-4$).
**Step:** Numerator: $2(3 - 4x) - (1 + 2x)(-4) = 6 - 8x + 4 + 8x = 10$.
**Step:** So $g'(x) = \frac{10}{(3 - 4x)^2}$, positive wherever it is defined.

---

:: id=quotient-rule-02 kp=quotient-rule d=2 section=quotient-rule-sec1
? **From Stewart §2.3 #30.** Differentiate $G(t) = \dfrac{6t + 1}{6t - 1}$.

**Answer:** -\frac{12}{(6t-1)^2}

**Solution:**
**Step:** Quotient Rule with top $6t + 1$ and bottom $6t - 1$; both have derivative $6$.
**Step:** Numerator: $6(6t - 1) - (6t + 1) \cdot 6 = 36t - 6 - 36t - 6 = -12$.
**Step:** So the derivative is $-\frac{12}{(6t - 1)^2}$. Starting the numerator with the bottom's derivative would flip the sign to $+12$.

---

:: id=quotient-rule-03 kp=quotient-rule d=3 section=quotient-rule-sec1
? **From Stewart §2.3 #32.** Differentiate $f(t) = \dfrac{1}{t^3 + 2t^2 - 1}$.

**Answer:** -\frac{3t^2+4t}{(t^3+2t^2-1)^2}

**Solution:**
**Step:** A reciprocal: the Quotient Rule with top $1$ (derivative $0$) and bottom $g = t^3 + 2t^2 - 1$ (derivative $3t^2 + 4t$).
**Step:** Numerator: $0 \cdot g - 1 \cdot (3t^2 + 4t) = -(3t^2 + 4t)$.
**Step:** So $f'(t) = -\frac{3t^2 + 4t}{(t^3 + 2t^2 - 1)^2}$.
**Step:** In general $\left(\frac1g\right)' = -\frac{g'}{g^2}$, a shortcut worth remembering.

---

:: id=quotient-rule-04 kp=quotient-rule d=3 section=quotient-rule-sec1
? **From Stewart §2.3 #36.** Differentiate $y = \dfrac{\sqrt{x}}{2 + x}$.

**Answer:** \frac{2-x}{2\sqrt{x}(2+x)^2}

**Solution:**
**Step:** Quotient Rule with top $\sqrt x$ (derivative $\frac{1}{2\sqrt x}$) and bottom $2 + x$ (derivative $1$).
**Step:** Numerator: $\frac{1}{2\sqrt x}(2 + x) - \sqrt x \cdot 1$.
**Step:** Put it over $2\sqrt x$: $\frac{(2 + x) - 2x}{2\sqrt x} = \frac{2 - x}{2\sqrt x}$.
**Step:** Divide by $(2 + x)^2$: $y' = \frac{2 - x}{2\sqrt{x}(2 + x)^2}$. The slope is $0$ at $x = 2$.

---

:: id=quotient-rule-05 kp=quotient-rule d=4 section=quotient-rule-sec1
? **From Stewart §2.3 #44.** Differentiate $f(x) = \dfrac{ax + b}{cx + d}$, where $a, b, c, d$ are constants.

**Answer:** \frac{ad-bc}{(cx+d)^2}

**Solution:**
**Step:** Quotient Rule with top $ax + b$ (derivative $a$) and bottom $cx + d$ (derivative $c$); the letters $a, b, c, d$ are constants.
**Step:** Numerator: $a(cx + d) - (ax + b)c = acx + ad - acx - bc$.
**Step:** The $acx$ terms cancel, leaving $ad - bc$.
**Step:** So $f'(x) = \frac{ad - bc}{(cx + d)^2}$. Check with $\frac{1 + 2x}{3 - 4x}$: $a = 2$, $b = 1$, $c = -4$, $d = 3$ give $6 + 4 = 10$ ✓.

---

:: id=quotient-rule-06 kp=quotient-rule d=2 section=quotient-rule-sec1
? **From Stewart §6.2 #34.** Differentiate $y = \dfrac{e^x}{1 - e^x}$.

**Answer:** \frac{e^x}{(1-e^x)^2}

**Solution:**
**Step:** Quotient Rule with top $e^x$ (derivative $e^x$) and bottom $1 - e^x$ (derivative $-e^x$).
**Step:** Numerator, starting with the top's derivative: $e^x(1 - e^x) - e^x(-e^x) = e^x - e^{2x} + e^{2x} = e^x$, because the $e^{2x}$ terms cancel.
**Step:** Keep the squared bottom as it is: $y' = \frac{e^x}{(1 - e^x)^2}$, positive wherever it is defined.

---

:: id=quotient-rule-07 kp=quotient-rule d=3 section=quotient-rule-sec1
? **From Stewart §2.4 #11.** Differentiate $f(\theta) = \dfrac{\sin\theta}{1 + \cos\theta}$.

**Answer:** \frac{1}{1+\cos\theta}

**Solution:**
**Step:** Quotient Rule with top $\sin\theta$ (derivative $\cos\theta$) and bottom $1 + \cos\theta$ (derivative $-\sin\theta$).
**Step:** Numerator: $\cos\theta(1 + \cos\theta) - \sin\theta(-\sin\theta) = \cos\theta + \cos^2\theta + \sin^2\theta$.
**Step:** Use $\sin^2\theta + \cos^2\theta = 1$: the numerator is $1 + \cos\theta$.
**Step:** It cancels one factor of the bottom: $f'(\theta) = \frac{1 + \cos\theta}{(1 + \cos\theta)^2} = \frac{1}{1 + \cos\theta}$.

---

:: id=quotient-rule-08 kp=quotient-rule d=2 section=quotient-rule-sec2
? **From Stewart §2.3 #69.** Suppose $f(5) = 1$, $f'(5) = 6$, $g(5) = -3$ and $g'(5) = 2$. Find $\left(\dfrac fg\right)'(5)$.

**Answer:** -\frac{20}{9}

**Solution:**
**Step:** At a point the Quotient Rule reads $\frac{f'(5)g(5) - f(5)g'(5)}{g(5)^2}$, with the top's derivative first.
**Step:** Numerator: $6 \cdot (-3) - 1 \cdot 2 = -18 - 2 = -20$. Denominator: $(-3)^2 = 9$, positive because it is a square.
**Step:** So the answer is $-\frac{20}{9}$. Swapping the two products in the numerator would give $+\frac{20}{9}$.

---

:: id=quotient-rule-09 kp=quotient-rule d=3 section=quotient-rule-sec2
? **From Stewart §2.3 #70.** Suppose $f(4) = 2$, $g(4) = 5$, $f'(4) = 6$ and $g'(4) = -3$. Find $h'(4)$ for $h(x) = \dfrac{f(x)}{g(x)}$.

**Answer:** \frac{36}{25}

**Solution:**
**Step:** Quotient Rule at the point $4$: $h'(4) = \frac{f'(4)g(4) - f(4)g'(4)}{g(4)^2}$.
**Step:** Numerator: $f'(4)g(4) - f(4)g'(4) = 6 \cdot 5 - 2 \cdot (-3) = 30 + 6 = 36$.
**Step:** Denominator: the bottom squared, $g(4)^2 = 5^2 = 25$.
**Step:** So $h'(4) = \frac{36}{25}$. Subtracting a negative product turns into adding, the step most often slipped.

---

:: id=quotient-rule-10 kp=quotient-rule d=5 section=quotient-rule-sec2
? **From Stewart §2.3 #70.** With $f(4) = 2$, $g(4) = 5$, $f'(4) = 6$, $g'(4) = -3$, find $h'(4)$ for $h(x) = \dfrac{g(x)}{f(x) + g(x)}$.

**Answer:** -\frac{36}{49}

**Solution:**
**Step:** The top is $g$ and the bottom is $f + g$. At $4$ the bottom is $2 + 5 = 7$ and its derivative is $6 + (-3) = 3$.
**Step:** Quotient Rule: $h'(4) = \frac{g'(4)\,(f + g)(4) - g(4)\,(f + g)'(4)}{(f + g)(4)^2}$.
**Step:** Numerator: $(-3)(7) - 5 \cdot 3 = -21 - 15 = -36$.
**Step:** Denominator: the bottom's value squared, $(f + g)(4)^2 = 7^2 = 49$.
**Step:** So $h'(4) = -\frac{36}{49}$. Treating the bottom as a single function and computing its value and slope first keeps the substitution tidy.

---

:: id=quotient-rule-11 kp=quotient-rule d=4 section=quotient-rule-sec1
? **From Stewart §6.2 #38.** Differentiate $y = \dfrac{4 + t}{te^t}$.

**Answer:** -\frac{t^2+4t+4}{t^2e^t}

**Solution:**
**Step:** Quotient Rule with top $4 + t$ (derivative $1$) and bottom $te^t$, whose derivative needs the Product Rule: $(te^t)' = e^t + te^t = e^t(1 + t)$.
**Step:** Numerator: $1 \cdot te^t - (4 + t)e^t(1 + t) = e^t\big[t - (4 + 5t + t^2)\big] = -e^t(t^2 + 4t + 4)$.
**Step:** Denominator: $(te^t)^2 = t^2e^{2t}$.
**Step:** Cancel one $e^t$: $y' = -\frac{t^2 + 4t + 4}{t^2e^t} = -\frac{(t + 2)^2}{t^2e^t}$.

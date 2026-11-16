:: id=linear-approximation-01 kp=linear-approximation d=1 section=linear-approximation-sec1
? **From Stewart §2.9 #3.** Find the linearization $L(x)$ of $f(x) = \sqrt x$ at $a = 4$. Write it as $mx + b$.

**Answer:** \frac{1}{4}x+1

**Solution:**
**Step:** The value at the base point is easy, because $4$ is a perfect square: $f(4) = \sqrt4 = 2$.
**Step:** The slope comes from $f'(x) = \frac{1}{2\sqrt x}$, so $f'(4) = \frac{1}{2\cdot 2} = \frac14$.
**Step:** Substitute into $L(x) = f(4) + f'(4)(x - 4) = 2 + \frac14(x - 4)$, which simplifies to $\frac14x + 1$.

---

:: id=linear-approximation-02 kp=linear-approximation d=2 section=linear-approximation-sec1
? **From Stewart §2.9 #1.** Find the linearization $L(x)$ of $f(x) = x^3 - x^2 + 3$ at $a = -2$. Write it as $mx + b$.

**Answer:** 16x+23

**Solution:**
**Step:** The value at the base point: $f(-2) = -8 - 4 + 3 = -9$. Watch the signs: $(-2)^3 = -8$ and $-(-2)^2 = -4$.
**Step:** The slope: $f'(x) = 3x^2 - 2x$, so $f'(-2) = 12 + 4 = 16$.
**Step:** Substitute into $L(x) = f(-2) + f'(-2)(x + 2) = -9 + 16(x + 2)$, which simplifies to $16x + 23$.

---

:: id=linear-approximation-03 kp=linear-approximation d=2 section=linear-approximation-sec1
? **From Stewart §2.9 #5.** Find the linearization of $f(x) = \sqrt{1 - x}$ at $a = 0$.

**Answer:** 1-\frac{x}{2}

**Solution:**
**Step:** The value at the base point is $f(0) = \sqrt1 = 1$.
**Step:** The Chain Rule gives $f'(x) = \frac{-1}{2\sqrt{1 - x}}$; the $-1$ is the derivative of the inner function $1 - x$. So $f'(0) = -\frac12$.
**Step:** Substitute into $L(x) = f(0) + f'(0)\,x = 1 - \frac{x}{2}$. So $\sqrt{1 - x} \approx 1 - \frac x2$ for small $x$.

---

:: id=linear-approximation-04 kp=linear-approximation d=2 section=linear-approximation-sec2
? **From Stewart §2.9 #5.** Use the linearization $\sqrt{1 - x} \approx 1 - \frac x2$ to estimate $\sqrt{0.99}$.

**Answer:** 0.995
**Tolerance:** 0.0005

**Solution:**
**Step:** Write the number as a value of the function: $\sqrt{0.99} = \sqrt{1 - 0.01}$, so $x = 0.01$, which is close to the base point $0$.
**Step:** Evaluate the linearization: $1 - \frac{0.01}{2} = 1 - 0.005 = 0.995$.
**Step:** The true value is $0.994987\ldots$, so the estimate is very good because $0.01$ is so close to $0$.

---

:: id=linear-approximation-05 kp=linear-approximation d=3 section=linear-approximation-sec1
? **From Stewart §2.9 #4.** Find the linearization of $f(x) = \dfrac{2}{\sqrt{x^2 - 5}}$ at $a = 3$. Write it as $mx + b$.

**Answer:** -\frac{3}{4}x+\frac{13}{4}

**Solution:**
**Step:** The value at the base point: $f(3) = \frac{2}{\sqrt{9 - 5}} = \frac22 = 1$.
**Step:** Write $f(x) = 2(x^2 - 5)^{-1/2}$. The Chain Rule gives $f'(x) = 2\cdot\left(-\frac12\right)(x^2 - 5)^{-3/2}\cdot 2x = -\frac{2x}{(x^2 - 5)^{3/2}}$.
**Step:** At $3$: $f'(3) = -\frac{6}{4^{3/2}} = -\frac68 = -\frac34$.
**Step:** So $L(x) = 1 - \frac34(x - 3) = -\frac34x + \frac94 + 1 = -\frac34x + \frac{13}{4}$.

---

:: id=linear-approximation-06 kp=linear-approximation d=3 section=linear-approximation-sec2
? **From Stewart §2.9 #26.** Use a linear approximation to estimate $\sqrt{100.5}$.

**Answer:** 10.025
**Tolerance:** 0.0005

**Solution:**
**Step:** Use $f(x) = \sqrt x$ with the nearby easy point $a = 100$, a perfect square: $f(100) = 10$.
**Step:** The slope there is $f'(100) = \frac{1}{2\sqrt{100}} = \frac{1}{20}$.
**Step:** So $L(x) = 10 + \frac{1}{20}(x - 100)$, and $L(100.5) = 10 + \frac{0.5}{20} = 10 + 0.025$.
**Step:** The estimate is $10.025$. The true value is $10.02497\ldots$.

---

:: id=linear-approximation-07 kp=linear-approximation d=3 section=linear-approximation-sec2
? **From Stewart §2.9 #23.** Use a linear approximation to estimate $(1.999)^4$.

**Answer:** 15.968
**Tolerance:** 0.0005

**Solution:**
**Step:** Use $f(x) = x^4$ with the nearby easy point $a = 2$: $f(2) = 16$.
**Step:** The slope there is $f'(2) = 4\cdot 2^3 = 32$.
**Step:** The step from $a$ to $1.999$ is $x - a = -0.001$, so $L(1.999) = 16 + 32(-0.001) = 16 - 0.032$.
**Step:** The estimate is $15.968$. The true value is $15.968023\ldots$, so the tangent line is accurate to five digits here.

---

:: id=linear-approximation-08 kp=linear-approximation d=3 section=linear-approximation-sec2
? **From Stewart §2.9 #24.** Use a linear approximation to estimate $\dfrac{1}{4.002}$.

**Answer:** 0.249875
**Tolerance:** 0.0000005

**Solution:**
**Step:** Use $f(x) = \frac1x$ with the nearby easy point $a = 4$: $f(4) = \frac14 = 0.25$.
**Step:** The slope comes from $f'(x) = -\frac{1}{x^2}$, so $f'(4) = -\frac{1}{16} = -0.0625$.
**Step:** The step is $x - a = 0.002$, so $L(4.002) = 0.25 - 0.0625(0.002) = 0.25 - 0.000125$.
**Step:** The estimate is $0.249875$. The function is decreasing, so a slightly bigger input gives a slightly smaller output, as expected.

---

:: id=linear-approximation-09 kp=linear-approximation d=3 section=linear-approximation-sec2
? **From Stewart §2.9 #6.** Use the linearization of $\sqrt[3]{1 + x}$ at $a = 0$ to estimate $\sqrt[3]{1.1}$.

**Answer:** 1.0333
**Tolerance:** 0.0005

**Solution:**
**Step:** With $f(x) = (1 + x)^{1/3}$, the value at $0$ is $f(0) = 1$.
**Step:** The slope comes from $f'(x) = \frac13(1 + x)^{-2/3}$, so $f'(0) = \frac13$, and $L(x) = 1 + \frac x3$.
**Step:** Here $\sqrt[3]{1.1} = f(0.1)$, so the estimate is $L(0.1) = 1 + \frac{0.1}{3} \approx 1.0333$.
**Step:** The true value is $1.03228\ldots$: the estimate is a little high, because the cube-root curve bends below its tangent line.

---

:: id=linear-approximation-10 kp=linear-approximation d=4 section=linear-approximation-sec2
? **From Stewart §2.9 #25.** Use a linear approximation to estimate $\sqrt[3]{1001}$. Give at least four decimal places.

**Answer:** 10.00333
**Tolerance:** 0.0001

**Solution:**
**Step:** Use $f(x) = x^{1/3}$ with the nearby easy point $a = 1000 = 10^3$: $f(1000) = 10$.
**Step:** The slope comes from $f'(x) = \frac13x^{-2/3}$. Since $1000^{2/3} = 100$, $f'(1000) = \frac{1}{300}$.
**Step:** The step is $x - a = 1$, so $L(1001) = 10 + \frac{1}{300}$.
**Step:** The estimate is $10.00333\ldots$. The true value is $10.003332\ldots$.

---

:: id=linear-approximation-11 kp=linear-approximation d=4 section=linear-approximation-sec1
? **From Stewart §2.9 #2.** Find the linearization of $f(x) = \sin x$ at $a = \frac\pi6$.

**Answer:** \frac{1}{2}+\frac{\sqrt{3}}{2}\left(x-\frac{\pi}{6}\right)

**Solution:**
**Step:** The value at the base point is a known angle: $f\left(\frac\pi6\right) = \sin\frac\pi6 = \frac12$.
**Step:** The slope comes from $f'(x) = \cos x$, so $f'\left(\frac\pi6\right) = \cos\frac\pi6 = \frac{\sqrt3}{2}$.
**Step:** Substitute into $L(x) = f(a) + f'(a)(x - a)$: $L(x) = \frac12 + \frac{\sqrt3}{2}\left(x - \frac\pi6\right)$.
**Step:** It is fine to leave it in point-slope form, because the base point $\frac\pi6$ is not a whole number.

---

:: id=linear-approximation-12 kp=linear-approximation d=4 section=linear-approximation-sec2
? **From Stewart §2.9 #28.** Use a linear approximation to estimate $\cos 29^\circ$. Give four decimal places.

**Answer:** 0.8748
**Tolerance:** 0.0005

**Solution:**
**Step:** The nearby easy angle is $30^\circ = \frac\pi6$. The derivative rule $(\cos x)' = -\sin x$ holds only in radians, so convert the step: $-1^\circ = -\frac{\pi}{180}$.
**Step:** Use $f(x) = \cos x$ at $a = \frac\pi6$: $f(a) = \frac{\sqrt3}{2}$ and $f'(a) = -\sin\frac\pi6 = -\frac12$.
**Step:** So $\cos 29^\circ \approx \frac{\sqrt3}{2} - \frac12\left(-\frac{\pi}{180}\right) = \frac{\sqrt3}{2} + \frac{\pi}{360}$.
**Step:** Numerically, $0.866025 + 0.008727 \approx 0.8748$. The true value is $0.87462\ldots$.

---

:: id=linear-approximation-13 kp=linear-approximation d=4 section=linear-approximation-sec2
? **From Stewart §2.9 #42.** Suppose $g(2) = -4$ and $g'(x) = \sqrt{x^2 + 5}$ for all $x$. Use a linear approximation to estimate $g(2.05)$.

**Answer:** -3.85
**Tolerance:** 0.0005

**Solution:**
**Step:** We do not know a formula for $g$, but a linearization needs only $g(2)$ and $g'(2)$.
**Step:** The slope is $g'(2) = \sqrt{4 + 5} = 3$, so $L(x) = -4 + 3(x - 2)$.
**Step:** The step is $x - 2 = 0.05$, so $L(2.05) = -4 + 3(0.05) = -4 + 0.15$.
**Step:** The estimate is $g(2.05) \approx -3.85$. In the same way $g(1.95) \approx -4 + 3(-0.05) = -4.15$.

---

:: id=linear-approximation-14 kp=linear-approximation d=5 section=linear-approximation-sec2
? **From Stewart §2.9 #42.** With $g(2) = -4$ and $g'(x) = \sqrt{x^2 + 5}$, the linear approximation gives $g(1.95) \approx -4.15$ and $g(2.05) \approx -3.85$. Are these estimates too large or too small?

1. Both are too large.
2. Both are too small.
3. $g(1.95)$ is too small and $g(2.05)$ is too large.
4. $g(1.95)$ is too large and $g(2.05)$ is too small.
5. Both are exact, because $g'$ is known exactly.

**Correct:** 2

**Solution:**
**Step:** The question is whether the curve lies above or below its tangent line near $x = 2$. That depends on whether the slope $g'$ is increasing or decreasing.
**Step:** For $x > 0$, $g'(x) = \sqrt{x^2 + 5}$ increases as $x$ increases, so the graph of $g$ bends upward (concave up) there.
**Step:** A graph that bends upward lies **above** its tangent line on both sides of the point of contact.
**Step:** The tangent line therefore gives values below the true ones at $x = 1.95$ and at $x = 2.05$: both estimates are too small.
**Step:** Option 5 is wrong because the linearization uses only the slope at $2$, while the true slope changes between $2$ and the other point.

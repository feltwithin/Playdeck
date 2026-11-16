:: id=finding-inverses-01 kp=finding-inverses d=1 section=finding-inverses-sec1
? **From Stewart §6.1 #23.** Find a formula for the inverse of $f(x) = 5 - 4x$.

**Answer:** \frac{5-x}{4}

**Solution:**
**Step:** Follow the three steps: write $y = f(x)$, solve for $x$, then swap the letters. Start with $y = 5 - 4x$.
**Step:** Solve for $x$: move $4x$ to one side, $4x = 5 - y$, then divide, $x = \frac{5 - y}{4}$.
**Step:** Swap to write the inverse with input $x$: $f^{-1}(x) = \frac{5 - x}{4}$. Check: $f\left(\frac{5 - x}{4}\right) = 5 - (5 - x) = x$ ✓.

---

:: id=finding-inverses-02 kp=finding-inverses d=2 section=finding-inverses-sec1
? Find a formula for the inverse of $f(x) = \dfrac{x}{3} + 7$.

**Answer:** 3x-21

**Solution:**
**Step:** Write $y = \frac{x}{3} + 7$ and solve for $x$. The inverse undoes the steps of $f$ in reverse order: $f$ divides by $3$ and then adds $7$.
**Step:** Subtract $7$: $y - 7 = \frac x3$. Multiply by $3$: $x = 3(y - 7) = 3y - 21$.
**Step:** Swap: $f^{-1}(x) = 3x - 21$. Check: $f(3x - 21) = x - 7 + 7 = x$ ✓.

---

:: id=finding-inverses-03 kp=finding-inverses d=3 section=finding-inverses-sec2
? **From Stewart §6.1 #24.** Find a formula for the inverse of $f(x) = \dfrac{4x - 1}{2x + 3}$.

**Answer:** \frac{3x+1}{4-2x}

**Solution:**
**Step:** For a rational function, write $y = \frac{4x - 1}{2x + 3}$ and clear the denominator: $y(2x + 3) = 4x - 1$, so $2xy + 3y = 4x - 1$.
**Step:** Collect every term with $x$ on one side: $2xy - 4x = -1 - 3y$.
**Step:** Factor out $x$ and divide: $x(2y - 4) = -(1 + 3y)$, so $x = \frac{3y + 1}{4 - 2y}$ (multiplying top and bottom by $-1$).
**Step:** Swap: $f^{-1}(x) = \frac{3x + 1}{4 - 2x}$. Check at $x = 1$: $f(1) = \frac35$, and $f^{-1}\left(\frac35\right) = \frac{\frac{14}{5}}{\frac{14}{5}} = 1$ ✓.

---

:: id=finding-inverses-04 kp=finding-inverses d=3 section=finding-inverses-sec2
? **From Stewart §6.1 #25.** Find a formula for the inverse of $f(x) = 1 + \sqrt{2 + 3x}$ (its domain will be $x \ge 1$).

**Answer:** \frac{(x-1)^2-2}{3}

**Solution:**
**Step:** Write $y = 1 + \sqrt{2 + 3x}$. To solve for $x$, first isolate the root: $y - 1 = \sqrt{2 + 3x}$.
**Step:** Square both sides: $(y - 1)^2 = 2 + 3x$, so $x = \frac{(y - 1)^2 - 2}{3}$.
**Step:** Swap: $f^{-1}(x) = \frac{(x - 1)^2 - 2}{3}$.
**Step:** The root is never negative, so the range of $f$ is $[1, \infty)$. That is the domain of $f^{-1}$, $x \ge 1$, which removes the extra half of the parabola that squaring introduced.

---

:: id=finding-inverses-05 kp=finding-inverses d=4 section=finding-inverses-sec2
? **From Stewart §6.1 #26.** Find a formula for the inverse of $f(x) = x^2 - x$, $x \ge \frac12$.

**Answer:** \frac{1}{2}+\sqrt{x+\frac{1}{4}}

**Solution:**
**Step:** The restriction $x \ge \frac12$ keeps only the right half of the parabola (its vertex is at $x = \frac12$), so $f$ is one-to-one there. Write $y = x^2 - x$ and solve for $x$.
**Step:** Complete the square: $x^2 - x = \left(x - \frac12\right)^2 - \frac14$, so $\left(x - \frac12\right)^2 = y + \frac14$.
**Step:** Take the square root. Because $x \ge \frac12$, $x - \frac12 \ge 0$, so take the **positive** root: $x - \frac12 = \sqrt{y + \frac14}$.
**Step:** So $x = \frac12 + \sqrt{y + \frac14}$, and swapping gives $f^{-1}(x) = \frac12 + \sqrt{x + \frac14}$, for $x \ge -\frac14$.
**Step:** Check: $f(1) = 0$, and $f^{-1}(0) = \frac12 + \frac12 = 1$ ✓.

---

:: id=finding-inverses-06 kp=finding-inverses d=4 section=finding-inverses-sec2
? **From Stewart §6.1 #27.** Find a formula for the inverse of $f(x) = \dfrac{1 - \sqrt{x}}{1 + \sqrt{x}}$.

**Answer:** \left(\frac{1-x}{1+x}\right)^2

**Solution:**
**Step:** Treat $\sqrt{x}$ as the unknown first. Write $y = \frac{1 - \sqrt x}{1 + \sqrt x}$ and clear the denominator: $y + y\sqrt{x} = 1 - \sqrt{x}$.
**Step:** Collect the $\sqrt x$ terms: $y\sqrt{x} + \sqrt{x} = 1 - y$, so $\sqrt{x}(1 + y) = 1 - y$ and $\sqrt{x} = \frac{1 - y}{1 + y}$.
**Step:** Square to get $x$: $x = \left(\frac{1 - y}{1 + y}\right)^2$.
**Step:** Swap: $f^{-1}(x) = \left(\frac{1 - x}{1 + x}\right)^2$, for $-1 < x \le 1$, the range of $f$.
**Step:** Check: $f(0) = 1$, and $f^{-1}(1) = 0$ ✓.

---

:: id=finding-inverses-07 kp=finding-inverses d=4 section=finding-inverses-sec2
? **From Stewart §6.1 #28.** Find a formula for the inverse of $f(x) = 2x^2 - 8x$, $x \ge 2$.

**Answer:** 2+\sqrt{\frac{x+8}{2}}

**Solution:**
**Step:** The vertex of $2x^2 - 8x$ is at $x = 2$, so the restriction keeps the increasing half: $f$ is one-to-one. Write $y = 2x^2 - 8x$.
**Step:** Complete the square: $2x^2 - 8x = 2(x - 2)^2 - 8$, so $2(x - 2)^2 = y + 8$ and $(x - 2)^2 = \frac{y + 8}{2}$.
**Step:** Since $x \ge 2$, $x - 2 \ge 0$: take the positive root, $x - 2 = \sqrt{\frac{y + 8}{2}}$.
**Step:** So $f^{-1}(x) = 2 + \sqrt{\frac{x + 8}{2}}$, for $x \ge -8$ (the range of $f$).
**Step:** Check: $f(4) = 32 - 32 = 0$, and $f^{-1}(0) = 2 + \sqrt4 = 4$ ✓.

---

:: id=finding-inverses-08 kp=finding-inverses d=2 section=finding-inverses-sec2
? **From Stewart §6.1 #29.** Find a formula for the inverse of $f(x) = \sqrt{4x + 3}$ (its domain will be $x \ge 0$).

**Answer:** \frac{x^2-3}{4}

**Solution:**
**Step:** Write $y = \sqrt{4x + 3}$. The root is already alone, so square both sides: $y^2 = 4x + 3$.
**Step:** Solve: $x = \frac{y^2 - 3}{4}$, then swap: $f^{-1}(x) = \frac{x^2 - 3}{4}$.
**Step:** The range of $f$ is $[0, \infty)$, since a square root is never negative, so $f^{-1}$ has domain $x \ge 0$: only the right half of the parabola.

---

:: id=finding-inverses-09 kp=finding-inverses d=3 section=finding-inverses-sec2
? **From Stewart §6.1 #30.** Find a formula for the inverse of $f(x) = 2 - x^4$, $x \ge 0$.

**Answer:** \sqrt[4]{2-x}

**Solution:**
**Step:** On $x \ge 0$, $x^4$ increases, so $2 - x^4$ decreases and is one-to-one. Write $y = 2 - x^4$.
**Step:** Solve for $x^4$: $x^4 = 2 - y$.
**Step:** Since $x \ge 0$, take the non-negative fourth root: $x = \sqrt[4]{2 - y}$. Swap: $f^{-1}(x) = \sqrt[4]{2 - x}$.
**Step:** The range of $f$ is $(-\infty, 2]$, so the inverse has domain $x \le 2$, which is exactly where $\sqrt[4]{2 - x}$ is defined ✓.

---

:: id=finding-inverses-10 kp=finding-inverses d=5 section=finding-inverses-sec1
? **From Stewart §6.1 #22.** In relativity, the mass of a particle with speed $v$ is $m = f(v) = \dfrac{m_0}{\sqrt{1 - v^2/c^2}}$, where $m_0$ is the rest mass and $c$ the speed of light. Find the inverse: $v$ in terms of $m$.

**Answer:** c\sqrt{1-\frac{m_0^2}{m^2}}

**Solution:**
**Step:** Here the quantities have names, so the inverse expresses $v$ in terms of $m$; no letters are swapped. Solve $m = \frac{m_0}{\sqrt{1 - v^2/c^2}}$ for $v$.
**Step:** Isolate the root: $\sqrt{1 - \frac{v^2}{c^2}} = \frac{m_0}{m}$.
**Step:** Square: $1 - \frac{v^2}{c^2} = \frac{m_0^2}{m^2}$, so $\frac{v^2}{c^2} = 1 - \frac{m_0^2}{m^2}$.
**Step:** Multiply by $c^2$ and take the positive root (speed is non-negative): $v = c\sqrt{1 - \frac{m_0^2}{m^2}}$.
**Step:** Check: at $m = m_0$ (the particle at rest) the formula gives $v = 0$ ✓, and $v < c$ for every $m \ge m_0$.

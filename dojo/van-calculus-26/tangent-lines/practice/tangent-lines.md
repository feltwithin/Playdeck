:: id=tangent-lines-01 kp=tangent-lines d=1 section=tangent-lines-sec1
? **From Stewart §2.1 #5.** Find the tangent line to $y = 4x - 3x^2$ at $(2, -4)$. Enter the right-hand side of $y = \dots$

**Answer:** -8x+12

**Solution:**
**Step:** The tangent at $x = a$ is $y = f(a) + f'(a)(x - a)$. First find the slope: $y' = 4 - 6x$, so at $x = 2$ the slope is $4 - 12 = -8$.
**Step:** The point is given: $(2, -4)$. Point-slope form: $y = -4 - 8(x - 2)$.
**Step:** Expand: $y = -4 - 8x + 16 = -8x + 12$. Check: at $x = 2$, $-16 + 12 = -4$ ✓.

---

:: id=tangent-lines-02 kp=tangent-lines d=2 section=tangent-lines-sec1
? **From Stewart §2.1 #8.** Find the tangent line to $y = \dfrac{2x + 1}{x + 2}$ at $(1, 1)$. Enter the right-hand side of $y = \dots$

**Answer:** \frac{1}{3}x+\frac{2}{3}

**Solution:**
**Step:** Slope from the Quotient Rule: $y' = \frac{2(x + 2) - (2x + 1)}{(x + 2)^2} = \frac{3}{(x + 2)^2}$, so at $x = 1$ the slope is $\frac39 = \frac13$.
**Step:** Point-slope form through $(1, 1)$: $y = 1 + \frac13(x - 1)$.
**Step:** Expand: $y = \frac13 x + \frac23$.

---

:: id=tangent-lines-03 kp=tangent-lines d=2 section=tangent-lines-sec1
? **From Stewart §2.3 #53.** Find the tangent line to the curve $y = \dfrac{1}{1 + x^2}$ (the witch of Agnesi) at $\left(-1, \frac12\right)$. Enter the right-hand side of $y = \dots$

**Answer:** \frac{1}{2}x+1

**Solution:**
**Step:** Differentiate the reciprocal: $y' = -\frac{2x}{(1 + x^2)^2}$ (using $\left(\frac1g\right)' = -\frac{g'}{g^2}$).
**Step:** At $x = -1$: $y' = -\frac{-2}{4} = \frac12$.
**Step:** Tangent: $y = \frac12 + \frac12(x + 1) = \frac12 x + 1$.

---

:: id=tangent-lines-04 kp=tangent-lines d=3 section=tangent-lines-sec1
? **From Stewart §2.3 #57.** Find the **normal** line to $y = \dfrac{3x + 1}{x^2 + 1}$ at $(1, 2)$. Enter the right-hand side of $y = \dots$

**Answer:** 2x

**Solution:**
**Step:** First the tangent slope. By the Quotient Rule, $y' = \frac{3(x^2 + 1) - (3x + 1)2x}{(x^2 + 1)^2}$; at $x = 1$ this is $\frac{6 - 8}{4} = -\frac12$.
**Step:** The normal is perpendicular to the tangent, so its slope is $-\frac{1}{-1/2} = 2$.
**Step:** Point-slope form through $(1, 2)$: $y = 2 + 2(x - 1) = 2x$.
**Step:** The normal passes through the origin. The tangent there is $y = -\frac12 x + \frac52$, and $2 \cdot \left(-\frac12\right) = -1$ ✓.

---

:: id=tangent-lines-05 kp=tangent-lines d=3 section=tangent-lines-sec1
? **From Stewart §2.4 #23.** Find the tangent line to $y = \cos x - \sin x$ at $(\pi, -1)$. Enter the right-hand side of $y = \dots$

**Answer:** x-\pi-1

**Solution:**
**Step:** The slope comes from the derivative: $y' = -\sin x - \cos x$. At $x = \pi$: $-\sin\pi - \cos\pi = 0 - (-1) = 1$.
**Step:** The point of tangency is $(\pi, -1)$; check that it lies on the curve: $\cos\pi - \sin\pi = -1 - 0 = -1$ ✓.
**Step:** Point-slope form: $y = -1 + 1 \cdot (x - \pi) = x - \pi - 1$.
**Step:** The tangent makes a $45^\circ$ angle with the $x$-axis, since its slope is $1$.

---

:: id=tangent-lines-06 kp=tangent-lines d=2 section=tangent-lines-sec1
? **From Stewart §2.1 #20.** If $g(5) = -3$ and $g'(5) = 4$, find the tangent line to $y = g(x)$ at $x = 5$. Enter the right-hand side of $y = \dots$

**Answer:** 4x-23

**Solution:**
**Step:** The tangent at $a$ only needs the value $g(a)$ (the point) and the derivative $g'(a)$ (the slope), so no formula for $g$ is needed.
**Step:** The point is $(5, g(5)) = (5, -3)$ and the slope is $g'(5) = 4$, so point-slope form gives $y = -3 + 4(x - 5)$.
**Step:** Expand: $y = 4x - 20 - 3 = 4x - 23$. Check: at $x = 5$ the line gives $20 - 23 = -3$ ✓.

---

:: id=tangent-lines-07 kp=tangent-lines d=2 section=tangent-lines-sec2
? **From Stewart §2.3 #77.** Find the points on $y = 2x^3 + 3x^2 - 12x + 1$ where the tangent is horizontal. Enter their $x$-coordinates.

**Input:**
**Answer:** 1
**Input:**
**Answer:** -2
**Order:** any

**Solution:**
**Step:** A horizontal tangent has slope $0$, so we solve the equation $y' = 0$ for $x$.
**Step:** Differentiate and factor: $y' = 6x^2 + 6x - 12 = 6(x^2 + x - 2) = 6(x + 2)(x - 1)$.
**Step:** So $x = -2$ or $x = 1$. The points are $(-2, 21)$ and $(1, -6)$, a local top and a local bottom of the cubic.

---

:: id=tangent-lines-08 kp=tangent-lines d=4 section=tangent-lines-sec2
? **From Stewart §2.3 #81.** Find the equations of the tangents to $y = x^3 - 3x^2 + 3x - 3$ that are parallel to the line $3x - y = 15$. Enter the right-hand sides.

**Input:**
**Answer:** 3x-3
**Input:**
**Answer:** 3x-7
**Order:** any

**Solution:**
**Step:** Rewrite the line as $y = 3x - 15$: its slope is $3$. Parallel tangents have slope $3$, so solve $y' = 3$.
**Step:** $y' = 3x^2 - 6x + 3 = 3$ gives $3x^2 - 6x = 0$, so $x = 0$ or $x = 2$.
**Step:** At $x = 0$: $y = -3$, tangent $y = -3 + 3x$. At $x = 2$: $y = 8 - 12 + 6 - 3 = -1$, tangent $y = -1 + 3(x - 2) = 3x - 7$.
**Step:** So the two tangents are $y = 3x - 3$ and $y = 3x - 7$.

---

:: id=tangent-lines-09 kp=tangent-lines d=4 section=tangent-lines-sec2
? **From Stewart §2.3 #83.** Find the normal line to $y = \sqrt{x}$ that is parallel to the line $2x + y = 1$. Enter the right-hand side of $y = \dots$

**Answer:** -2x+3

**Solution:**
**Step:** The line $y = -2x + 1$ has slope $-2$, so the normal must have slope $-2$. A normal of slope $-2$ belongs to a tangent of slope $\frac12$ (since $-2 \cdot \frac12 = -1$).
**Step:** Solve $y' = \frac{1}{2\sqrt x} = \frac12$: $\sqrt x = 1$, so $x = 1$ and the point is $(1, 1)$.
**Step:** The normal through $(1, 1)$ with slope $-2$: $y = 1 - 2(x - 1) = -2x + 3$.
**Step:** The trap is to set $y' = -2$, which would find a tangent, not a normal, of that slope.

---

:: id=tangent-lines-10 kp=tangent-lines d=5 section=tangent-lines-sec2
? **From Stewart §2.3 #85.** Two tangent lines to the parabola $y = x^2$ pass through the point $(0, -4)$. Find the $x$-coordinates of the points where they touch the parabola.

**Input:**
**Answer:** 2
**Input:**
**Answer:** -2
**Order:** any

**Solution:**
**Step:** The point $(0, -4)$ is not on the parabola, so we cannot use it as the point of tangency. Call the unknown point of tangency $(a, a^2)$.
**Step:** The tangent there has slope $2a$: $y = a^2 + 2a(x - a) = 2ax - a^2$.
**Step:** It must pass through $(0, -4)$: substitute $x = 0$, $y = -4$, giving $-4 = -a^2$.
**Step:** So $a^2 = 4$ and $a = \pm 2$: the tangents touch at $(2, 4)$ and $(-2, 4)$.
**Step:** The lines are $y = 4x - 4$ and $y = -4x - 4$; both give $-4$ at $x = 0$ ✓.

---

:: id=tangent-lines-11 kp=tangent-lines d=3 section=tangent-lines-sec2
? **From Stewart §2.4 #33.** For $f(x) = x + 2\sin x$, at which $x$ in $[0, 2\pi]$ is the tangent horizontal? Enter both values.

**Input:**
**Answer:** \frac{2\pi}{3}
**Input:**
**Answer:** \frac{4\pi}{3}
**Order:** any

**Solution:**
**Step:** Horizontal tangent means $f'(x) = 0$. Here $f'(x) = 1 + 2\cos x$.
**Step:** $1 + 2\cos x = 0$ gives $\cos x = -\frac12$.
**Step:** In $[0, 2\pi]$, cosine is $-\frac12$ at $x = \frac{2\pi}{3}$ (second quadrant) and $x = \frac{4\pi}{3}$ (third quadrant).
**Step:** In general the solutions are $\frac{2\pi}{3} + 2n\pi$ and $\frac{4\pi}{3} + 2n\pi$.

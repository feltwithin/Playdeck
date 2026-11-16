:: id=implicit-tangents-and-second-derivatives-01 kp=implicit-tangents-and-second-derivatives d=2 section=implicit-tangents-and-second-derivatives-sec1
? **From Stewart §2.6 #27.** Find the tangent line to the hyperbola $x^2 - xy - y^2 = 1$ at $(2, 1)$. Enter the right-hand side of $y = \dots$

**Answer:** \frac{3}{4}x-\frac{1}{2}

**Solution:**
**Step:** Differentiate implicitly, with the Product Rule on $xy$: $2x - (y + xy') - 2yy' = 0$, so $y'(x + 2y) = 2x - y$ and $y' = \frac{2x - y}{x + 2y}$.
**Step:** The point is on the curve ($4 - 2 - 1 = 1$). At $(2, 1)$ the slope is $\frac{4 - 1}{2 + 2} = \frac34$.
**Step:** Point-slope form: $y = 1 + \frac34(x - 2) = \frac34x - \frac12$.

---

:: id=implicit-tangents-and-second-derivatives-02 kp=implicit-tangents-and-second-derivatives d=2 section=implicit-tangents-and-second-derivatives-sec1
? **From Stewart §2.6 #28.** Find the tangent line to the ellipse $x^2 + 2xy + 4y^2 = 12$ at $(2, 1)$. Enter the right-hand side of $y = \dots$

**Answer:** -\frac{1}{2}x+2

**Solution:**
**Step:** Differentiate implicitly: $2x + 2(y + xy') + 8yy' = 0$, so $y'(2x + 8y) = -(2x + 2y)$ and $y' = -\frac{x + y}{x + 4y}$.
**Step:** The point is on the curve ($4 + 4 + 4 = 12$). At $(2, 1)$ the slope is $-\frac{3}{6} = -\frac12$.
**Step:** Point-slope form: $y = 1 - \frac12(x - 2) = -\frac12x + 2$.

---

:: id=implicit-tangents-and-second-derivatives-03 kp=implicit-tangents-and-second-derivatives d=2 section=implicit-tangents-and-second-derivatives-sec2
? **From Stewart §2.6 #35.** Find $y''$ by implicit differentiation: $x^2 + 4y^2 = 4$. Write it in terms of $y$ only.

**Answer:** -\frac{1}{4y^3}

**Solution:**
**Step:** First derivative: $2x + 8yy' = 0$, so $y' = -\frac{x}{4y}$.
**Step:** Differentiate again with the Quotient Rule, keeping in mind that $y$ depends on $x$: $y'' = -\frac{1\cdot 4y - x\cdot 4y'}{16y^2} = -\frac{y - xy'}{4y^2}$.
**Step:** Substitute $y' = -\frac{x}{4y}$: the top becomes $y + \frac{x^2}{4y} = \frac{4y^2 + x^2}{4y}$, so $y'' = -\frac{x^2 + 4y^2}{16y^3}$.
**Step:** The equation says $x^2 + 4y^2 = 4$, so $y'' = -\frac{4}{16y^3} = -\frac{1}{4y^3}$.

---

:: id=implicit-tangents-and-second-derivatives-04 kp=implicit-tangents-and-second-derivatives d=3 section=implicit-tangents-and-second-derivatives-sec1
? **From Stewart §2.6 #25.** Find the tangent line to $y\sin 2x = x\cos 2y$ at $\left(\frac\pi2, \frac\pi4\right)$. Enter the right-hand side of $y = \dots$

**Answer:** \frac{1}{2}x

**Solution:**
**Step:** Both sides are products. Differentiate: $y'\sin 2x + 2y\cos 2x = \cos 2y - 2x\sin 2y\;y'$.
**Step:** At the point, $\sin 2x = \sin\pi = 0$, $\cos 2x = \cos\pi = -1$, $\cos 2y = \cos\frac\pi2 = 0$ and $\sin 2y = \sin\frac\pi2 = 1$.
**Step:** Substitute: $0 + 2\cdot\frac\pi4\cdot(-1) = 0 - 2\cdot\frac\pi2\cdot y'$, that is $-\frac\pi2 = -\pi y'$, so $y' = \frac12$.
**Step:** Tangent: $y = \frac\pi4 + \frac12\left(x - \frac\pi2\right) = \frac12x$. It passes through the origin.

---

:: id=implicit-tangents-and-second-derivatives-05 kp=implicit-tangents-and-second-derivatives d=3 section=implicit-tangents-and-second-derivatives-sec1
? **From Stewart §2.6 #33.** Find the tangent line to the kampyle of Eudoxus $y^2 = 5x^4 - x^2$ at $(1, 2)$. Enter the right-hand side of $y = \dots$

**Answer:** \frac{9}{2}x-\frac{5}{2}

**Solution:**
**Step:** Differentiate implicitly: $2yy' = 20x^3 - 2x$, so $y' = \frac{10x^3 - x}{y}$.
**Step:** The point is on the curve ($4 = 5 - 1$). At $(1, 2)$ the slope is $\frac{10 - 1}{2} = \frac92$.
**Step:** Use the point-slope form of a line through $(1, 2)$ with slope $\frac92$: $y = 2 + \frac92(x - 1)$.
**Step:** Expand and collect the constants, $2 - \frac92 = -\frac52$: $y = \frac92x - \frac52$.

---

:: id=implicit-tangents-and-second-derivatives-06 kp=implicit-tangents-and-second-derivatives d=3 section=implicit-tangents-and-second-derivatives-sec1
? **From Stewart §2.6 #57.** The ellipse $x^2 - xy + y^2 = 3$ crosses the $x$-axis at $(\sqrt3, 0)$ and $(-\sqrt3, 0)$. Find the slope of the tangent at $(\sqrt3, 0)$.

**Answer:** 2

**Solution:**
**Step:** Check the crossing points: with $y = 0$ the equation is $x^2 = 3$, so $x = \pm\sqrt3$.
**Step:** Differentiate implicitly: $2x - (y + xy') + 2yy' = 0$, so $y'(2y - x) = y - 2x$ and $y' = \frac{y - 2x}{2y - x}$.
**Step:** At $(\sqrt3, 0)$: $y' = \frac{-2\sqrt3}{-\sqrt3} = 2$.
**Step:** At $(-\sqrt3, 0)$ the same formula gives $\frac{2\sqrt3}{\sqrt3} = 2$ as well, so the two tangents are parallel.

---

:: id=implicit-tangents-and-second-derivatives-07 kp=implicit-tangents-and-second-derivatives d=3 section=implicit-tangents-and-second-derivatives-sec2
? **From Stewart §2.6 #38.** Find $y''$ by implicit differentiation: $x^3 - y^3 = 7$. Write it without $y'$.

**Answer:** -\frac{14x}{y^5}

**Solution:**
**Step:** First derivative: $3x^2 - 3y^2y' = 0$, so $y' = \frac{x^2}{y^2}$.
**Step:** Differentiate again with the Quotient Rule: $y'' = \frac{2x\cdot y^2 - x^2\cdot 2yy'}{y^4} = \frac{2xy - 2x^2y'}{y^3}$.
**Step:** Substitute $y' = \frac{x^2}{y^2}$: the top becomes $2xy - \frac{2x^4}{y^2} = \frac{2x(y^3 - x^3)}{y^2}$, so $y'' = \frac{2x(y^3 - x^3)}{y^5}$.
**Step:** The equation gives $y^3 - x^3 = -7$, so $y'' = -\frac{14x}{y^5}$.

---

:: id=implicit-tangents-and-second-derivatives-08 kp=implicit-tangents-and-second-derivatives d=4 section=implicit-tangents-and-second-derivatives-sec1
? **From Stewart §2.6 #30.** Find the tangent line to the astroid $x^{2/3} + y^{2/3} = 4$ at $\left(-3\sqrt3, 1\right)$. Enter the right-hand side of $y = \dots$

**Answer:** \frac{1}{\sqrt{3}}x+4

**Solution:**
**Step:** Differentiate implicitly: $\frac23x^{-1/3} + \frac23y^{-1/3}y' = 0$, so $y' = -\frac{y^{1/3}}{x^{1/3}} = -\sqrt[3]{\frac yx}$.
**Step:** At the point, $x^{1/3} = \sqrt[3]{-3\sqrt3} = -\sqrt3$ (since $(-\sqrt3)^3 = -3\sqrt3$), and $y^{1/3} = 1$.
**Step:** So the slope is $-\frac{1}{-\sqrt3} = \frac{1}{\sqrt3}$.
**Step:** Point-slope form: $y = 1 + \frac{1}{\sqrt3}\left(x + 3\sqrt3\right) = \frac{1}{\sqrt3}x + 1 + 3 = \frac{1}{\sqrt3}x + 4$.

---

:: id=implicit-tangents-and-second-derivatives-09 kp=implicit-tangents-and-second-derivatives d=4 section=implicit-tangents-and-second-derivatives-sec1
? **From Stewart §2.6 #34.** At which points does the Tschirnhausen cubic $y^2 = x^3 + 3x^2$ have a horizontal tangent?

1. $(0, 0)$ only
2. $(-2, 2)$ and $(-2, -2)$
3. $(-3, 0)$ and $(0, 0)$
4. $(-2, 2)$, $(-2, -2)$ and $(0, 0)$
5. $(1, 2)$ and $(1, -2)$

**Correct:** 2

**Solution:**
**Step:** Differentiate implicitly: $2yy' = 3x^2 + 6x$, so $y' = \frac{3x^2 + 6x}{2y}$.
**Step:** The numerator is zero when $3x(x + 2) = 0$, so $x = 0$ or $x = -2$. Find the matching points on the curve.
**Step:** For $x = -2$: $y^2 = -8 + 12 = 4$, so $y = \pm2$, and the denominator $2y = \pm4$ is not zero. Both points have horizontal tangents.
**Step:** For $x = 0$: $y = 0$, and then the denominator is zero too, so $y'$ is undefined. The curve crosses itself there (a node) and has no single tangent, which rules out options 1, 3 and 4.

---

:: id=implicit-tangents-and-second-derivatives-10 kp=implicit-tangents-and-second-derivatives d=4 section=implicit-tangents-and-second-derivatives-sec2
? **From Stewart §2.6 #36.** Find $y''$ by implicit differentiation: $x^2 + xy + y^2 = 3$. Simplify using the equation.

**Answer:** -\frac{18}{(x+2y)^3}

**Solution:**
**Step:** First derivative: $2x + y + xy' + 2yy' = 0$, so $y' = -\frac{2x + y}{x + 2y}$.
**Step:** Quotient Rule: $y'' = -\frac{(2 + y')(x + 2y) - (2x + y)(1 + 2y')}{(x + 2y)^2}$. Expanding, the top is $3y - 3xy'$, so $y'' = -\frac{3(y - xy')}{(x + 2y)^2}$.
**Step:** Substitute $y'$: $y - xy' = y + \frac{x(2x + y)}{x + 2y} = \frac{2(x^2 + xy + y^2)}{x + 2y}$.
**Step:** So $y'' = -\frac{6(x^2 + xy + y^2)}{(x + 2y)^3}$.
**Step:** The equation says $x^2 + xy + y^2 = 3$, so $y'' = -\frac{18}{(x + 2y)^3}$.

---

:: id=implicit-tangents-and-second-derivatives-11 kp=implicit-tangents-and-second-derivatives d=4 section=implicit-tangents-and-second-derivatives-sec2
? **From Stewart §2.6 #39.** If $xy + y^3 = 1$, find the value of $y''$ at the point where $x = 0$.

**Answer:** 0

**Solution:**
**Step:** At $x = 0$ the equation reads $y^3 = 1$, so $y = 1$.
**Step:** First derivative: $y + xy' + 3y^2y' = 0$. At $(0, 1)$: $1 + 0 + 3y' = 0$, so $y' = -\frac13$.
**Step:** Differentiate the line $y + xy' + 3y^2y' = 0$ again: $y' + (y' + xy'') + 6y(y')^2 + 3y^2y'' = 0$.
**Step:** At $(0, 1)$ with $y' = -\frac13$: $-\frac23 + 6\cdot\frac19 + 3y'' = 0$, that is $-\frac23 + \frac23 + 3y'' = 0$, so $y'' = 0$.

---

:: id=implicit-tangents-and-second-derivatives-12 kp=implicit-tangents-and-second-derivatives d=4 section=implicit-tangents-and-second-derivatives-sec1
? **From Stewart §2.6 #59.** At which points on the curve $x^2y^2 + xy = 2$ is the slope of the tangent line $-1$?

1. $(1, 1)$ and $(-1, -1)$
2. $(1, -1)$ and $(-1, 1)$
3. $(2, 1)$ and $(1, 2)$
4. $(0, 0)$ only
5. Every point of the curve

**Correct:** 1

**Solution:**
**Step:** Differentiate implicitly: $2xy^2 + 2x^2yy' + y + xy' = 0$, so $y'(2x^2y + x) = -(2xy^2 + y)$ and $y' = -\frac{y(2xy + 1)}{x(2xy + 1)}$.
**Step:** The factor $2xy + 1$ cancels (it cannot be $0$ on this curve: with $xy = -\frac12$ the left side would be $\frac14 - \frac12 \neq 2$), so $y' = -\frac yx$.
**Step:** Slope $-1$ means $-\frac yx = -1$, that is $y = x$. Substitute into the curve: $x^4 + x^2 = 2$, so $(x^2 + 2)(x^2 - 1) = 0$ and $x = \pm1$.
**Step:** The points are $(1, 1)$ and $(-1, -1)$. Option 2 has $y = -x$, where the slope is $+1$.

---

:: id=implicit-tangents-and-second-derivatives-13 kp=implicit-tangents-and-second-derivatives d=5 section=implicit-tangents-and-second-derivatives-sec2
? **From Stewart §2.6 #40.** If $x^2 + xy + y^3 = 1$, find the value of $y'''$ at the point where $x = 1$.

**Answer:** 42

**Solution:**
**Step:** At $x = 1$: $1 + y + y^3 = 1$, so $y(1 + y^2) = 0$ and $y = 0$. The point is $(1, 0)$.
**Step:** First derivative: $2x + y + xy' + 3y^2y' = 0$. At $(1, 0)$: $2 + 0 + y' + 0 = 0$, so $y' = -2$.
**Step:** Differentiate again: $2 + 2y' + xy'' + 6y(y')^2 + 3y^2y'' = 0$. At $(1, 0)$: $2 - 4 + y'' = 0$, so $y'' = 2$.
**Step:** Differentiate once more: $3y'' + xy''' + 6(y')^3 + 18yy'y'' + 3y^2y''' = 0$. (The $6(y')^3$ and $18yy'y''$ come from differentiating $6y(y')^2$ and $3y^2y''$.)
**Step:** At $(1, 0)$ with $y' = -2$ and $y'' = 2$: $6 + y''' + 6(-8) + 0 + 0 = 0$, so $y''' = 42$.

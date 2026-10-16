:: id=type-i-double-integrals-01 kp=type-i-double-integrals d=1 section=type-i-double-integrals-sec1
? Let $D$ be the finite region enclosed by the lines $x = 1$ and $x = 2$ and the curves $y = x^2$ and $y = 2x^2$. Write $\displaystyle\iint\limits_D y\,e^{x}\,dA$ as a repeated integral.

**Template:** $\displaystyle\iint\limits_D y\,e^{x}\,dA = \int_{\blank{1}}^{\blank{2}}\int_{\blank{x^2}}^{\blank{2x^2}} y\,e^{x}\,dy\,dx$

**Solution:**
**Step:** On a type I region the double integral is $\displaystyle\int_a^b\int_{g(x)}^{f(x)} h\,dy\,dx$: numbers for $x$ on the outside, and the lower and upper functions for $y$ on the inside.

**Step:** The vertical lines give $1 \le x \le 2$.

**Step:** To find the lower curve, test $x = 1$: $y = x^2$ gives $1$ and $y = 2x^2$ gives $2$. For positive $x$ we always have $x^2 \le 2x^2$, so $x^2$ is the lower function and $2x^2$ is the upper one.

**Step:** So $D = \{1 \le x \le 2,\ x^2 \le y \le 2x^2\}$, and the repeated integral has $dy$ inside and $dx$ outside.

---

:: id=type-i-double-integrals-02 kp=type-i-double-integrals d=1 section=type-i-double-integrals-sec1
? Let $D$ be the finite region enclosed by the lines $x = 0$ and $x = 4$ and the lines $y = x$ and $y = 2x + 1$. Write $\displaystyle\iint\limits_D (x - y)\,dA$ as a repeated integral.

**Template:** $\displaystyle\iint\limits_D (x - y)\,dA = \int_{\blank{0}}^{\blank{4}}\int_{\blank{x}}^{\blank{2x+1}} (x - y)\,dy\,dx$

**Solution:**
**Step:** The inner integral is in $y$, with limits that are functions of $x$. The outer integral is in $x$, with numbers as limits.

**Step:** The vertical lines give $0 \le x \le 4$.

**Step:** To find the lower line, test $x = 1$: $y = x$ gives $1$ and $y = 2x + 1$ gives $3$. The difference $(2x + 1) - x = x + 1$ is positive for $x \ge 0$, so $y = x$ is below on the whole interval.

**Step:** So $D = \{0 \le x \le 4,\ x \le y \le 2x + 1\}$, and the integral is $\displaystyle\int_0^4\int_x^{2x+1}(x - y)\,dy\,dx$.

---

:: id=type-i-double-integrals-03 kp=type-i-double-integrals d=2 section=type-i-double-integrals-sec1
? Let $D$ be the finite region enclosed by the lines $x = -1$ and $x = 1$ and the curves $y = x^2$ and $y = 2 - x^2$. Write $\displaystyle\iint\limits_D (3x + y)\,dA$ as a repeated integral.

**Template:** $\displaystyle\iint\limits_D (3x + y)\,dA = \int_{\blank{-1}}^{\blank{1}}\int_{\blank{x^2}}^{\blank{2-x^2}} (3x + y)\,dy\,dx$

**Solution:**
**Step:** A type I description needs the $x$ range and the lower and upper curve. The vertical lines give $-1 \le x \le 1$.

**Step:** Test $x = 0$: the parabola $y = x^2$ gives $0$ and the parabola $y = 2 - x^2$ gives $2$. The difference is $(2 - x^2) - x^2 = 2(1 - x^2)$, which is $\ge 0$ for $|x| \le 1$. So $y = x^2$ is the lower curve on the whole interval.

**Step:** A vertical arrow enters through $y = x^2$ and leaves through $y = 2 - x^2$, so $D = \{-1 \le x \le 1,\ x^2 \le y \le 2 - x^2\}$.

**Step:** Copy the pieces into the repeated integral with $dy$ first: $\displaystyle\int_{-1}^{1}\int_{x^2}^{2-x^2}(3x + y)\,dy\,dx$.

---

:: id=type-i-double-integrals-04 kp=type-i-double-integrals d=2 section=type-i-double-integrals-sec1
? Let $D$ be the finite region enclosed by the lines $x = 0$ and $x = \pi$, below by the $x$-axis and above by the curve $y = \sin x$. Write $\displaystyle\iint\limits_D y\,dA$ as a repeated integral.

**Template:** $\displaystyle\iint\limits_D y\,dA = \int_{\blank{0}}^{\blank{\pi}}\int_{\blank{0}}^{\blank{\sin x}} y\,dy\,dx$

**Solution:**
**Step:** A type I description needs the $x$ range and the lower and upper curve. The vertical lines give $0 \le x \le \pi$.

**Step:** The $x$-axis is the curve $y = 0$. On $[0, \pi]$ the sine is never negative, so $y = \sin x$ lies on or above the axis.

**Step:** A vertical arrow enters at $y = 0$ and leaves through $y = \sin x$, so $D = \{0 \le x \le \pi,\ 0 \le y \le \sin x\}$.

**Step:** The repeated integral has $dy$ inside and $dx$ outside: $\displaystyle\int_0^\pi\int_0^{\sin x} y\,dy\,dx$.

---

:: id=type-i-double-integrals-05 kp=type-i-double-integrals d=1 section=type-i-double-integrals-sec2
? Let $D$ be the finite region enclosed by the curves $y = x$ and $y = x^2$. Write $\displaystyle\iint\limits_D x\,y\,dA$ as a repeated integral.

**Template:** $\displaystyle\iint\limits_D x\,y\,dA = \int_{\blank{0}}^{\blank{1}}\int_{\blank{x^2}}^{\blank{x}} x\,y\,dy\,dx$

**Solution:**
**Step:** No vertical lines are given, so the $x$ limits are where the curves cross. Set $x^2 = x$, so $x(x - 1) = 0$ and $x = 0$ or $x = 1$. Hence $0 \le x \le 1$.

**Step:** To decide which curve is on top, test $x = \tfrac12$: the line gives $\tfrac12$ and the parabola gives $\tfrac14$. So the line is above the parabola.

**Step:** A vertical arrow enters through $y = x^2$ and leaves through $y = x$, so $D = \{0 \le x \le 1,\ x^2 \le y \le x\}$ and the integral is $\displaystyle\int_0^1\int_{x^2}^{x} x\,y\,dy\,dx$.

---

:: id=type-i-double-integrals-06 kp=type-i-double-integrals d=2 section=type-i-double-integrals-sec2
? Let $D$ be the finite region enclosed by the curves $y = 2x$ and $y = x^2$. Write $\displaystyle\iint\limits_D (x + y)\,dA$ as a repeated integral.

**Template:** $\displaystyle\iint\limits_D (x + y)\,dA = \int_{\blank{0}}^{\blank{2}}\int_{\blank{x^2}}^{\blank{2x}} (x + y)\,dy\,dx$

**Solution:**
**Step:** The $x$ limits are where the curves cross. Set $x^2 = 2x$, so $x(x - 2) = 0$ and the curves cross at $x = 0$ and $x = 2$. Hence $0 \le x \le 2$.

**Step:** To decide which curve is on top, test $x = 1$: the line gives $2$ and the parabola gives $1$. So the line is above the parabola.

**Step:** A vertical arrow enters through $y = x^2$ and leaves through $y = 2x$, so $D = \{0 \le x \le 2,\ x^2 \le y \le 2x\}$.

**Step:** The repeated integral has $dy$ inside and $dx$ outside: $\displaystyle\int_0^2\int_{x^2}^{2x}(x + y)\,dy\,dx$.

---

:: id=type-i-double-integrals-07 kp=type-i-double-integrals d=2 section=type-i-double-integrals-sec2
? Let $D$ be the finite region enclosed by the lines $x = 0$, $y = 0$ and $y = 4 - 2x$. Write $\displaystyle\iint\limits_D x^2y\,dA$ as a repeated integral.

**Template:** $\displaystyle\iint\limits_D x^2y\,dA = \int_{\blank{0}}^{\blank{2}}\int_{\blank{0}}^{\blank{4-2x}} x^2y\,dy\,dx$

**Solution:**
**Step:** The region is a triangle. The line $y = 4 - 2x$ meets the $x$-axis where $4 - 2x = 0$, at $x = 2$, and meets the $y$-axis at $y = 4$. So the corners are $(0, 0)$, $(2, 0)$ and $(0, 4)$ and $0 \le x \le 2$.

**Step:** A vertical arrow enters at the $x$-axis, $y = 0$, and leaves through the slanted line $y = 4 - 2x$.

**Step:** So $D = \{0 \le x \le 2,\ 0 \le y \le 4 - 2x\}$.

**Step:** The repeated integral has $dy$ inside and $dx$ outside: $\displaystyle\int_0^2\int_0^{4-2x}x^2y\,dy\,dx$.

---

:: id=type-i-double-integrals-08 kp=type-i-double-integrals d=3 section=type-i-double-integrals-sec2
? Let $D$ be the finite region enclosed by the curves $y = x^2$ and $y = x + 6$. Write $\displaystyle\iint\limits_D x\,dA$ as a repeated integral.

**Template:** $\displaystyle\iint\limits_D x\,dA = \int_{\blank{-2}}^{\blank{3}}\int_{\blank{x^2}}^{\blank{x+6}} x\,dy\,dx$

**Solution:**
**Step:** The $x$ limits are where the curves cross. Set $x^2 = x + 6$, so $x^2 - x - 6 = 0$ and $(x - 3)(x + 2) = 0$. The curves cross at $x = -2$ and $x = 3$.

**Step:** Nothing restricts the region to one quadrant, so we keep both, and $-2 \le x \le 3$.

**Step:** To decide which curve is on top, test $x = 0$: the parabola gives $0$ and the line gives $6$. So the line is above the parabola.

**Step:** A vertical arrow enters through $y = x^2$ and leaves through $y = x + 6$, so $D = \{-2 \le x \le 3,\ x^2 \le y \le x + 6\}$ and the integral is $\displaystyle\int_{-2}^{3}\int_{x^2}^{x+6}x\,dy\,dx$.

---

:: id=type-i-double-integrals-09 kp=type-i-double-integrals d=1 section=type-i-double-integrals-sec3
? Evaluate $\displaystyle\int_0^1\int_0^{x} 6y\,dy\,dx$.

**Answer:** 1

**Solution:**
**Step:** Work from the inside out. The inner integral is in $y$ and its upper limit is $x$, so we integrate $6y$ and substitute the limits as if $x$ were a number.

**Step:** The antiderivative of $6y$ is $3y^2$:

$$\int_0^x 6y\,dy = \Big[3y^2\Big]_{y=0}^{y=x} = 3x^2.$$

**Step:** No $y$ is left, so the outer integral is an ordinary integral in $x$:

$$\int_0^1 3x^2\,dx = \Big[x^3\Big]_0^1 = 1.$$

---

:: id=type-i-double-integrals-10 kp=type-i-double-integrals d=1 section=type-i-double-integrals-sec3
? Evaluate $\displaystyle\int_0^2\int_0^{x} (x + y)\,dy\,dx$.

**Answer:** 4

**Solution:**
**Step:** Work from the inside out. The inner integral is in $y$, from $0$ to $x$, and $x$ is a constant for it.

**Step:** The antiderivative of $x + y$ in $y$ is $xy + \dfrac{y^2}{2}$:

$$\int_0^x (x + y)\,dy = \left[xy + \frac{y^2}{2}\right]_{y=0}^{y=x} = x^2 + \frac{x^2}{2} = \frac{3x^2}{2}.$$

**Step:** No $y$ is left. The outer integral is

$$\int_0^2 \frac{3x^2}{2}\,dx = \left[\frac{x^3}{2}\right]_0^2 = 4.$$

---

:: id=type-i-double-integrals-11 kp=type-i-double-integrals d=2 section=type-i-double-integrals-sec3
? Evaluate $\displaystyle\int_0^1\int_x^{2x} (y + x)\,dy\,dx$.

**Answer:** \frac{5}{6}

**Solution:**
**Step:** Work from the inside out. The inner integral is in $y$, from $x$ to $2x$, with $x$ as a constant.

**Step:** The antiderivative of $y + x$ in $y$ is $\dfrac{y^2}{2} + xy$. Substitute the upper limit, then subtract the lower limit:

$$\left[\frac{y^2}{2} + xy\right]_{y=x}^{y=2x} = \left(2x^2 + 2x^2\right) - \left(\frac{x^2}{2} + x^2\right) = 4x^2 - \frac{3x^2}{2} = \frac{5x^2}{2}.$$

**Step:** No $y$ is left. The outer integral is

$$\int_0^1 \frac{5x^2}{2}\,dx = \left[\frac{5x^3}{6}\right]_0^1 = \frac56.$$

---

:: id=type-i-double-integrals-12 kp=type-i-double-integrals d=2 section=type-i-double-integrals-sec3
? Evaluate $\displaystyle\int_1^2\int_0^{x^2} 4y\,dy\,dx$.

**Answer:** \frac{62}{5}

**Solution:**
**Step:** Work from the inside out. The inner integral is in $y$, from $0$ to $x^2$. The antiderivative of $4y$ is $2y^2$.

**Step:** Substitute the limits. The upper limit $x^2$ gives $2(x^2)^2 = 2x^4$:

$$\int_0^{x^2} 4y\,dy = \Big[2y^2\Big]_{y=0}^{y=x^2} = 2x^4.$$

**Step:** No $y$ is left. The outer integral is

$$\int_1^2 2x^4\,dx = \left[\frac{2x^5}{5}\right]_1^2 = \frac{64}{5} - \frac{2}{5} = \frac{62}{5}.$$

---

:: id=type-i-double-integrals-13 kp=type-i-double-integrals d=2 section=type-i-double-integrals-sec3
? Evaluate $\displaystyle\int_0^1\int_{x^2}^{x} 6x^3\,dy\,dx$.

**Answer:** \frac{1}{5}

**Solution:**
**Step:** Work from the inside out. The inner integral is in $y$, and the integrand $6x^3$ does not contain $y$, so it is a constant for this integral.

**Step:** The integral of a constant $c$ in $y$ is $c\,y$, so the inner integral is the constant times the length of the interval:

$$\int_{x^2}^{x} 6x^3\,dy = 6x^3\,(x - x^2) = 6x^4 - 6x^5.$$

**Step:** No $y$ is left. The outer integral is

$$\int_0^1 \left(6x^4 - 6x^5\right)dx = \left[\frac{6x^5}{5} - x^6\right]_0^1 = \frac65 - 1 = \frac15.$$

---

:: id=type-i-double-integrals-14 kp=type-i-double-integrals d=2 section=type-i-double-integrals-sec3
? Evaluate $\displaystyle\int_0^{\pi}\int_{\cos x}^{1+\cos x} x^2\,dy\,dx$.

**Answer:** \frac{\pi^3}{3}

**Solution:**
**Step:** Work from the inside out. The inner integral is in $y$, and $x^2$ does not contain $y$, so it is a constant for this integral.

**Step:** The inner integral is the constant times the length of the $y$ interval. The length is $(1 + \cos x) - \cos x = 1$, so

$$\int_{\cos x}^{1+\cos x} x^2\,dy = x^2\,(1 + \cos x - \cos x) = x^2.$$

**Step:** No $y$ is left. The outer integral is

$$\int_0^{\pi} x^2\,dx = \left[\frac{x^3}{3}\right]_0^{\pi} = \frac{\pi^3}{3}.$$

---

:: id=type-i-double-integrals-15 kp=type-i-double-integrals d=3 section=type-i-double-integrals-sec3
? Evaluate $\displaystyle\int_0^1\int_0^{x} 4e^{2y}\,dy\,dx$.

**Answer:** e^2-3

**Solution:**
**Step:** Work from the inside out. The inner integral is in $y$, from $0$ to $x$. For an exponential $\displaystyle\int e^{ky}\,dy = \frac{e^{ky}}{k}$, here with $k = 2$.

**Step:** Substitute the limits:

$$\int_0^x 4e^{2y}\,dy = \Big[2e^{2y}\Big]_{y=0}^{y=x} = 2e^{2x} - 2.$$

**Step:** No $y$ is left. The outer integral is an ordinary integral in $x$, with $\displaystyle\int e^{2x}\,dx = \frac{e^{2x}}{2}$:

$$\int_0^1 \left(2e^{2x} - 2\right)dx = \Big[e^{2x} - 2x\Big]_0^1 = (e^2 - 2) - 1.$$

**Step:** Simplify: $(e^2 - 2) - 1 = e^2 - 3$.

---

:: id=type-i-double-integrals-16 kp=type-i-double-integrals d=2 section=type-i-double-integrals-sec3
? Evaluate $\displaystyle\int_0^1\int_0^{x} e^{y}\,dy\,dx$.

**Answer:** e-2

**Solution:**
**Step:** Work from the inside out. The inner integral is in $y$, from $0$ to $x$, and $\displaystyle\int e^{y}\,dy = e^{y}$.

**Step:** Substitute the limits:

$$\int_0^x e^{y}\,dy = \Big[e^{y}\Big]_{y=0}^{y=x} = e^{x} - 1.$$

**Step:** No $y$ is left. The outer integral is

$$\int_0^1 \left(e^{x} - 1\right)dx = \Big[e^{x} - x\Big]_0^1 = (e - 1) - 1 = e - 2.$$

---

:: id=type-i-double-integrals-17 kp=type-i-double-integrals d=2 section=type-i-double-integrals-sec4
? Evaluate $\displaystyle\iint\limits_D x\,y\,dA$, where $D$ is the triangle enclosed by the lines $x = 0$, $y = 0$ and $y = 2 - x$.

**Answer:** \frac{2}{3}

**Solution:**
**Step:** Describe $D$ as a type I region. The line $y = 2 - x$ meets the axes at $(2, 0)$ and $(0, 2)$, so $0 \le x \le 2$. A vertical arrow enters at $y = 0$ and leaves through $y = 2 - x$:

$$\iint\limits_D x\,y\,dA = \int_0^2\int_0^{2-x} x\,y\,dy\,dx.$$

**Step:** Inner integral, with $x$ as a constant:

$$\int_0^{2-x} x\,y\,dy = x\left[\frac{y^2}{2}\right]_0^{2-x} = \frac{x(2 - x)^2}{2} = \frac{4x - 4x^2 + x^3}{2}.$$

**Step:** No $y$ is left. The outer integral is

$$\int_0^2 \left(2x - 2x^2 + \frac{x^3}{2}\right)dx = \left[x^2 - \frac{2x^3}{3} + \frac{x^4}{8}\right]_0^2 = 4 - \frac{16}{3} + 2 = \frac23.$$

---

:: id=type-i-double-integrals-18 kp=type-i-double-integrals d=2 section=type-i-double-integrals-sec4
? Evaluate $\displaystyle\iint\limits_D (x + y)\,dA$, where $D$ is the finite region enclosed by the curves $y = x$ and $y = x^2$.

**Answer:** \frac{3}{20}

**Solution:**
**Step:** Describe $D$ as a type I region. The curves cross where $x^2 = x$, at $x = 0$ and $x = 1$, and the line is above the parabola in between. So $D = \{0 \le x \le 1,\ x^2 \le y \le x\}$ and

$$\iint\limits_D (x + y)\,dA = \int_0^1\int_{x^2}^{x} (x + y)\,dy\,dx.$$

**Step:** Inner integral, with $x$ as a constant:

$$\int_{x^2}^{x} (x + y)\,dy = \left[xy + \frac{y^2}{2}\right]_{y=x^2}^{y=x} = \left(x^2 + \frac{x^2}{2}\right) - \left(x^3 + \frac{x^4}{2}\right) = \frac{3x^2}{2} - x^3 - \frac{x^4}{2}.$$

**Step:** No $y$ is left. The outer integral is

$$\int_0^1 \left(\frac{3x^2}{2} - x^3 - \frac{x^4}{2}\right)dx = \left[\frac{x^3}{2} - \frac{x^4}{4} - \frac{x^5}{10}\right]_0^1 = \frac12 - \frac14 - \frac1{10} = \frac{3}{20}.$$

---

:: id=type-i-double-integrals-19 kp=type-i-double-integrals d=3 section=type-i-double-integrals-sec4
? Evaluate $\displaystyle\iint\limits_D y\,dA$, where $D$ is the region in the first quadrant enclosed by the circle $x^2 + y^2 = 9$.

**Answer:** 9

**Solution:**
**Step:** Solve the circle for $y$: $y = \pm\sqrt{9 - x^2}$. The first quadrant has $y \ge 0$, so the boundary is $y = \sqrt{9 - x^2}$. The circle meets the $x$-axis at $x = 3$, so

$$D = \big\{0 \le x \le 3,\ 0 \le y \le \sqrt{9 - x^2}\big\}.$$

**Step:** Write the repeated integral, with $dy$ inside and $dx$ outside:

$$\iint\limits_D y\,dA = \int_0^3\int_0^{\sqrt{9-x^2}} y\,dy\,dx.$$

**Step:** Do the inner integral. The square root disappears when we substitute the limit, because $\left(\sqrt{9 - x^2}\right)^2 = 9 - x^2$:

$$\int_0^{\sqrt{9-x^2}} y\,dy = \left[\frac{y^2}{2}\right]_0^{\sqrt{9-x^2}} = \frac{9 - x^2}{2}.$$

**Step:** No $y$ is left. The outer integral is

$$\int_0^3 \frac{9 - x^2}{2}\,dx = \frac12\left[9x - \frac{x^3}{3}\right]_0^3 = \frac12\,(27 - 9) = 9.$$

---

:: id=type-i-double-integrals-20 kp=type-i-double-integrals d=3 section=type-i-double-integrals-sec4
? Evaluate $\displaystyle\iint\limits_D y\,dA$, where $D$ is the region above the $x$-axis enclosed by the circle $x^2 + y^2 = 9$.

**Answer:** 18

**Solution:**
**Step:** Solve the circle for $y$. The region is above the axis, so the upper half applies: $y = \sqrt{9 - x^2}$. The circle meets the $x$-axis at $x = \pm 3$, so

$$D = \big\{-3 \le x \le 3,\ 0 \le y \le \sqrt{9 - x^2}\big\}.$$

**Step:** Write the repeated integral, with $dy$ inside and $dx$ outside:

$$\iint\limits_D y\,dA = \int_{-3}^{3}\int_0^{\sqrt{9-x^2}} y\,dy\,dx.$$

**Step:** Inner integral. The square root disappears when we substitute the limit:

$$\int_0^{\sqrt{9-x^2}} y\,dy = \frac{9 - x^2}{2}.$$

**Step:** No $y$ is left. The outer integral runs over a symmetric interval, so we can double the half from $0$ to $3$:

$$\int_{-3}^{3} \frac{9 - x^2}{2}\,dx = 2\cdot\frac12\left[9x - \frac{x^3}{3}\right]_0^{3} = 27 - 9 = 18.$$

---

:: id=type-i-double-integrals-21 kp=type-i-double-integrals d=4 section=type-i-double-integrals-sec4
? Evaluate $\displaystyle\iint\limits_D y\,dA$, where $D$ is the finite region above the $x$-axis enclosed by the ellipse $9x^2 + 4y^2 = 36$.

**Answer:** 12

**Solution:**
**Step:** Solve the ellipse for $y$. From $4y^2 = 36 - 9x^2$ we get $y^2 = \dfrac{36 - 9x^2}{4}$, so the upper half is $y = \dfrac{\sqrt{36 - 9x^2}}{2}$. The ellipse meets the $x$-axis where $9x^2 = 36$, at $x = \pm 2$.

**Step:** Describe $D$ as a type I region: $-2 \le x \le 2$ and $0 \le y \le \dfrac{\sqrt{36 - 9x^2}}{2}$.

**Step:** Inner integral. Squaring the upper limit removes the square root:

$$\int_0^{\sqrt{36-9x^2}/2} y\,dy = \frac12\left(\frac{\sqrt{36 - 9x^2}}{2}\right)^2 = \frac{36 - 9x^2}{8}.$$

**Step:** No $y$ is left. The outer integral over the symmetric interval is twice the integral from $0$ to $2$:

$$\int_{-2}^{2} \frac{36 - 9x^2}{8}\,dx = 2\cdot\frac18\Big[36x - 3x^3\Big]_0^{2} = \frac14\,(72 - 24) = 12.$$

---

:: id=type-i-double-integrals-22 kp=type-i-double-integrals d=4 section=type-i-double-integrals-sec4
? Evaluate $\displaystyle\iint\limits_D \cos(x + y)\,dA$, where $D = \{(x, y) : 0 \le x \le \pi,\ 0 \le y \le x\}$.

**Answer:** -2

**Solution:**
**Step:** The region is already given as a type I region, so the repeated integral is

$$\int_0^{\pi}\int_0^{x} \cos(x + y)\,dy\,dx.$$

**Step:** Inner integral, with $x$ as a constant. The antiderivative of $\cos(x + y)$ in $y$ is $\sin(x + y)$:

$$\int_0^{x} \cos(x + y)\,dy = \Big[\sin(x + y)\Big]_{y=0}^{y=x} = \sin 2x - \sin x.$$

**Step:** No $y$ is left. The outer integral uses $\displaystyle\int\sin 2x\,dx = -\frac{\cos 2x}{2}$ and $\displaystyle\int\sin x\,dx = -\cos x$:

$$\int_0^{\pi}\left(\sin 2x - \sin x\right)dx = \left[-\frac{\cos 2x}{2} + \cos x\right]_0^{\pi}.$$

**Step:** At $x = \pi$ the bracket is $-\tfrac12 - 1 = -\tfrac32$, and at $x = 0$ it is $-\tfrac12 + 1 = \tfrac12$. The difference is $-\tfrac32 - \tfrac12 = -2$.

---

:: id=type-i-double-integrals-23 kp=type-i-double-integrals d=4 section=type-i-double-integrals-sec4
? Evaluate $\displaystyle\iint\limits_D x^2y\,dA$, where $D$ is the finite region enclosed by the parabola $y = x^2$ and the line $y = 4$.

**Answer:** \frac{512}{21}

**Solution:**
**Step:** The curves cross where $x^2 = 4$, at $x = \pm 2$. Between them the line $y = 4$ is above the parabola, so $D = \{-2 \le x \le 2,\ x^2 \le y \le 4\}$ and

$$\iint\limits_D x^2y\,dA = \int_{-2}^{2}\int_{x^2}^{4} x^2y\,dy\,dx.$$

**Step:** Inner integral, with $x^2$ as a constant:

$$\int_{x^2}^{4} x^2y\,dy = x^2\left[\frac{y^2}{2}\right]_{x^2}^{4} = x^2\cdot\frac{16 - x^4}{2} = 8x^2 - \frac{x^6}{2}.$$

**Step:** No $y$ is left. The integrand of the outer integral is even, so the integral over $[-2, 2]$ is twice the one over $[0, 2]$:

$$\int_{-2}^{2}\left(8x^2 - \frac{x^6}{2}\right)dx = 2\left[\frac{8x^3}{3} - \frac{x^7}{14}\right]_0^{2}.$$

**Step:** At $x = 2$ the bracket is $\dfrac{64}{3} - \dfrac{128}{14} = \dfrac{64}{3} - \dfrac{64}{7} = \dfrac{256}{21}$. Doubling gives $\dfrac{512}{21}$.

---

:: id=type-i-double-integrals-24 kp=type-i-double-integrals d=2 section=type-i-double-integrals-sec2
? Let $D$ be the finite region in the first quadrant enclosed by the curves $y = x^2$ and $y = 2x$. Which of these equalities are true?

I. $\displaystyle\iint\limits_D f\,dA = \int_0^2\int_{x^2}^{2x} f\,dy\,dx$

II. $\displaystyle\iint\limits_D f\,dA = \int_0^2\int_{2x}^{x^2} f\,dy\,dx$

III. $\displaystyle\iint\limits_D f\,dA = \int_{x^2}^{2x}\int_0^2 f\,dy\,dx$

1. II only
2. I only
3. III only
4. I and II only
5. II and III only

**Correct:** 2

**Solution:**
**Step:** The curves cross where $x^2 = 2x$, at $x = 0$ and $x = 2$, and the line $y = 2x$ is above the parabola between them. So $D = \{0 \le x \le 2,\ x^2 \le y \le 2x\}$.

**Step:** Statement I has $dy$ inside, from the lower curve $x^2$ to the upper curve $2x$, and $dx$ outside from $0$ to $2$. This matches $D$, so I is true.

**Step:** Statement II has the limits of the inner integral swapped, so it integrates from the upper curve down to the lower one. It gives the negative of the correct value, so II is false.

**Step:** Statement III puts functions of $x$ as the limits of the **outer** integral, which is the one in $x$. The outer limits must be numbers, so III is false. Only I is true.

---

:: id=type-i-double-integrals-25 kp=type-i-double-integrals d=3 section=type-i-double-integrals-sec2
? Let $D$ be the triangle enclosed by the lines $x = 0$, $y = 0$ and $y = 2 - x$. Which of these equalities are true?

I. $\displaystyle\iint\limits_D f\,dA = \int_0^2\int_0^{2-x} f\,dy\,dx$

II. $\displaystyle\iint\limits_D f\,dA = \int_0^2\int_0^{2-y} f\,dx\,dy$

III. $\displaystyle\iint\limits_D f\,dA = \int_0^2\int_0^{2-x} f\,dx\,dy$

1. I only
2. II only
3. I and II only
4. II and III only
5. I and III only

**Correct:** 3

**Solution:**
**Step:** The triangle has corners $(0, 0)$, $(2, 0)$ and $(0, 2)$. As a type I region it is $D = \{0 \le x \le 2,\ 0 \le y \le 2 - x\}$.

**Step:** Statement I is exactly this description, with $dy$ inside and $dx$ outside, so I is true.

**Step:** Statement II integrates in $x$ first. Rewriting the slanted side as $x = 2 - y$, the triangle is also $\{0 \le y \le 2,\ 0 \le x \le 2 - y\}$: a horizontal line enters at $x = 0$ and leaves through $x = 2 - y$. The statement matches, so II is true. A triangle is both type I and type II.

**Step:** Statement III has $dx$ inside but gives it the limits $0$ to $2 - x$. The inner variable $x$ appears in its own limits, which makes no sense. So III is false. I and II are true.

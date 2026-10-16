:: id=type-ii-double-integrals-01 kp=type-ii-double-integrals d=1 section=type-ii-double-integrals-sec1
? Let $D$ be the finite region enclosed by the curves $x = y^2$ and $x = 6 - y$ and the line $y = 0$, up to the point where the curves meet, $y = 2$. Write $\displaystyle\iint\limits_D (x + y)\,dA$ as a repeated integral.

**Template:** $\displaystyle\iint\limits_D (x + y)\,dA = \int_{\blank{0}}^{\blank{2}}\int_{\blank{y^2}}^{\blank{6-y}} (x + y)\,dx\,dy$

**Solution:**
**Step:** On a type II region the double integral is $\displaystyle\int_c^d\int_{g(y)}^{f(y)} h\,dx\,dy$: numbers for $y$ on the outside, and the left and right functions for $x$ on the inside.

**Step:** Both curves are already functions of $y$, and the $y$ limits are given: $0 \le y \le 2$. At $y = 2$ the curves give $x = 4$ and $x = 4$, so they do meet there.

**Step:** To find which is on the left, test $y = 1$: the parabola gives $x = 1$ and the line gives $x = 5$. So $x = y^2$ is on the left.

**Step:** A horizontal arrow enters through $x = y^2$ and leaves through $x = 6 - y$. The repeated integral has $dx$ inside and $dy$ outside.

---

:: id=type-ii-double-integrals-02 kp=type-ii-double-integrals d=1 section=type-ii-double-integrals-sec1
? Let $D$ be the finite region enclosed by the lines $y = 1$ and $y = 3$ and the curves $x = y^2$ and $x = 3y$. Write $\displaystyle\iint\limits_D \frac{x}{y}\,dA$ as a repeated integral.

**Template:** $\displaystyle\iint\limits_D \frac{x}{y}\,dA = \int_{\blank{1}}^{\blank{3}}\int_{\blank{y^2}}^{\blank{3y}} \frac{x}{y}\,dx\,dy$

**Solution:**
**Step:** The inner integral is in $x$, with limits that are functions of $y$. The outer integral is in $y$, with numbers as limits.

**Step:** The horizontal lines give $1 \le y \le 3$.

**Step:** To find which curve is on the left, test $y = 2$: the parabola gives $x = 4$ and the line gives $x = 6$. The difference $3y - y^2 = y(3 - y)$ is $\ge 0$ on $[1, 3]$, so $x = y^2$ is on the left throughout.

**Step:** So $D = \{1 \le y \le 3,\ y^2 \le x \le 3y\}$, and the integral is $\displaystyle\int_1^3\int_{y^2}^{3y}\frac{x}{y}\,dx\,dy$.

---

:: id=type-ii-double-integrals-03 kp=type-ii-double-integrals d=2 section=type-ii-double-integrals-sec1
? Let $D$ be the finite region enclosed by the curves $y = \sqrt{x + 1}$ and $y = 1 - x$, from $y = 0$ to $y = 1$. Write $\displaystyle\iint\limits_D x\,y\,dA$ as a repeated integral.

**Template:** $\displaystyle\iint\limits_D x\,y\,dA = \int_{\blank{0}}^{\blank{1}}\int_{\blank{y^2-1}}^{\blank{1-y}} x\,y\,dx\,dy$

**Solution:**
**Step:** A type II description needs every curve written as $x = \dots$. Squaring $y = \sqrt{x + 1}$ gives $y^2 = x + 1$, so $x = y^2 - 1$. This is right, because $y \ge 0$ on this curve. The line $y = 1 - x$ gives $x = 1 - y$.

**Step:** The $y$ limits are given: $0 \le y \le 1$.

**Step:** Test $y = 0$: the first curve gives $x = -1$ and the line gives $x = 1$. At $y = 1$ both give $x = 0$, where the curves meet. So $x = y^2 - 1$ is on the left on the whole interval.

**Step:** A horizontal arrow enters through $x = y^2 - 1$ and leaves through $x = 1 - y$, so the integral is $\displaystyle\int_0^1\int_{y^2-1}^{1-y}x\,y\,dx\,dy$.

---

:: id=type-ii-double-integrals-04 kp=type-ii-double-integrals d=2 section=type-ii-double-integrals-sec1
? Let $D$ be the finite region enclosed by the lines $y = 3x$ and $y = -x$, from $y = 0$ to $y = 6$. Write $\displaystyle\iint\limits_D (x^2 + y^2)\,dA$ as a repeated integral.

**Template:** $\displaystyle\iint\limits_D (x^2 + y^2)\,dA = \int_{\blank{0}}^{\blank{6}}\int_{\blank{-y}}^{\blank{y/3}} (x^2 + y^2)\,dx\,dy$

**Solution:**
**Step:** A type II description needs every curve written as $x = \dots$. The line $y = 3x$ gives $x = \dfrac{y}{3}$, and the line $y = -x$ gives $x = -y$.

**Step:** The $y$ limits are given: $0 \le y \le 6$.

**Step:** To find which is on the left, test $y = 3$: the first line gives $x = 1$ and the second gives $x = -3$. So $x = -y$ is on the left.

**Step:** A horizontal arrow enters through $x = -y$ and leaves through $x = \dfrac{y}{3}$, so the integral is $\displaystyle\int_0^6\int_{-y}^{y/3}(x^2 + y^2)\,dx\,dy$.

---

:: id=type-ii-double-integrals-05 kp=type-ii-double-integrals d=1 section=type-ii-double-integrals-sec2
? Let $D$ be the finite region enclosed by the curves $y = x^2$ and $y = x$ in the first quadrant. Write $\displaystyle\iint\limits_D x\,y\,dA$ as a repeated integral.

**Template:** $\displaystyle\iint\limits_D x\,y\,dA = \int_{\blank{0}}^{\blank{1}}\int_{\blank{y}}^{\blank{\sqrt{y}}} x\,y\,dx\,dy$

**Solution:**
**Step:** Write the curves as functions of $y$: the parabola gives $x = \sqrt{y}$ (the first quadrant has $x \ge 0$) and the line gives $x = y$.

**Step:** The curves cross where $x^2 = x$, so at $x = 0$ and $x = 1$. The matching $y$ values are $y = 0$ and $y = 1$, so $0 \le y \le 1$.

**Step:** To find the left curve, test $y = \tfrac14$: the line gives $x = \tfrac14$ and the square root gives $x = \tfrac12$. So $x = y$ is on the left.

**Step:** A horizontal arrow enters through $x = y$ and leaves through $x = \sqrt{y}$, so the integral is $\displaystyle\int_0^1\int_{y}^{\sqrt{y}}x\,y\,dx\,dy$.

---

:: id=type-ii-double-integrals-06 kp=type-ii-double-integrals d=2 section=type-ii-double-integrals-sec2
? Let $D$ be the finite region enclosed by the curves $y = x^3$ and $y = x$ in the first quadrant. Write $\displaystyle\iint\limits_D (2x + y)\,dA$ as a repeated integral.

**Template:** $\displaystyle\iint\limits_D (2x + y)\,dA = \int_{\blank{0}}^{\blank{1}}\int_{\blank{y}}^{\blank{\sqrt[3]{y}}} (2x + y)\,dx\,dy$

**Solution:**
**Step:** Write the curves as functions of $y$: the cubic gives $x = \sqrt[3]{y}$ and the line gives $x = y$.

**Step:** The curves cross where $x^3 = x$, so $x(x^2 - 1) = 0$. In the first quadrant $x = 0$ or $x = 1$, and the matching $y$ values are $0$ and $1$. So $0 \le y \le 1$.

**Step:** To find the left curve, test $y = \tfrac18$: the line gives $x = \tfrac18$ and the cube root gives $x = \tfrac12$. So $x = y$ is on the left.

**Step:** A horizontal arrow enters through $x = y$ and leaves through $x = \sqrt[3]{y}$, so the integral is $\displaystyle\int_0^1\int_{y}^{\sqrt[3]{y}}(2x + y)\,dx\,dy$.

---

:: id=type-ii-double-integrals-07 kp=type-ii-double-integrals d=2 section=type-ii-double-integrals-sec2
? Let $D$ be the finite region enclosed by the curves $x = y^2$ and $x = y + 2$. Write $\displaystyle\iint\limits_D x\,dA$ as a repeated integral.

**Template:** $\displaystyle\iint\limits_D x\,dA = \int_{\blank{-1}}^{\blank{2}}\int_{\blank{y^2}}^{\blank{y+2}} x\,dx\,dy$

**Solution:**
**Step:** Both curves are already functions of $y$, so the work is in the limits. They cross where $y^2 = y + 2$, so $y^2 - y - 2 = 0$ and $(y - 2)(y + 1) = 0$.

**Step:** The crossing points are at $y = -1$ and $y = 2$, which gives $-1 \le y \le 2$.

**Step:** To find the left curve, test $y = 0$: the parabola gives $x = 0$ and the line gives $x = 2$. So the parabola is on the left.

**Step:** A horizontal arrow enters through $x = y^2$ and leaves through $x = y + 2$, so the integral is $\displaystyle\int_{-1}^{2}\int_{y^2}^{y+2}x\,dx\,dy$.

---

:: id=type-ii-double-integrals-08 kp=type-ii-double-integrals d=3 section=type-ii-double-integrals-sec2
? Let $D$ be the finite region enclosed by the curves $y = 2x$ and $y = x^2$ above the line $y = 2$. Write $\displaystyle\iint\limits_D f(x, y)\,dA$ as a repeated integral.

**Template:** $\displaystyle\iint\limits_D f(x, y)\,dA = \int_{\blank{2}}^{\blank{4}}\int_{\blank{y/2}}^{\blank{\sqrt{y}}} f(x, y)\,dx\,dy$

**Solution:**
**Step:** Write the curves as functions of $y$: the line gives $x = \dfrac{y}{2}$ and the parabola gives $x = \sqrt{y}$ (the region is on the right of the $y$-axis).

**Step:** The curves cross where $x^2 = 2x$, so at $x = 0$ and $x = 2$. The matching $y$ values from $y = 2x$ are $y = 0$ and $y = 4$. The region lies above the line $y = 2$, so $2 \le y \le 4$.

**Step:** To find the left curve, test $y = 3$: the line gives $x = 1.5$ and the square root gives $x \approx 1.73$. So the line is on the left.

**Step:** A horizontal arrow enters through $x = \dfrac{y}{2}$ and leaves through $x = \sqrt{y}$, so the integral is $\displaystyle\int_2^4\int_{y/2}^{\sqrt{y}}f(x, y)\,dx\,dy$.

---

:: id=type-ii-double-integrals-09 kp=type-ii-double-integrals d=1 section=type-ii-double-integrals-sec3
? Evaluate $\displaystyle\int_0^1\int_0^{2y} 3x^2\,dx\,dy$.

**Answer:** 2

**Solution:**
**Step:** Work from the inside out. The inner integral is in $x$, from $0$ to $2y$, so we integrate $3x^2$ and substitute the limits as if $y$ were a number.

**Step:** The antiderivative of $3x^2$ is $x^3$:

$$\int_0^{2y} 3x^2\,dx = \Big[x^3\Big]_{x=0}^{x=2y} = 8y^3.$$

**Step:** No $x$ is left, so the outer integral is an ordinary integral in $y$:

$$\int_0^1 8y^3\,dy = \Big[2y^4\Big]_0^1 = 2.$$

---

:: id=type-ii-double-integrals-10 kp=type-ii-double-integrals d=1 section=type-ii-double-integrals-sec3
? Evaluate $\displaystyle\int_0^2\int_0^{y} (x + y)\,dx\,dy$.

**Answer:** 4

**Solution:**
**Step:** Work from the inside out. The inner integral is in $x$, from $0$ to $y$, and $y$ is a constant for it.

**Step:** The antiderivative of $x + y$ in $x$ is $\dfrac{x^2}{2} + xy$:

$$\int_0^{y} (x + y)\,dx = \left[\frac{x^2}{2} + xy\right]_{x=0}^{x=y} = \frac{y^2}{2} + y^2 = \frac{3y^2}{2}.$$

**Step:** No $x$ is left. The outer integral is

$$\int_0^2 \frac{3y^2}{2}\,dy = \left[\frac{y^3}{2}\right]_0^2 = 4.$$

---

:: id=type-ii-double-integrals-11 kp=type-ii-double-integrals d=2 section=type-ii-double-integrals-sec3
? Evaluate $\displaystyle\int_1^2\int_y^{2y} (x - y)\,dx\,dy$.

**Answer:** \frac{7}{6}

**Solution:**
**Step:** Work from the inside out. The inner integral is in $x$, from $y$ to $2y$, with $y$ as a constant.

**Step:** The antiderivative of $x - y$ in $x$ is $\dfrac{x^2}{2} - xy$. Substitute the upper limit, then subtract the lower limit:

$$\left[\frac{x^2}{2} - xy\right]_{x=y}^{x=2y} = \left(2y^2 - 2y^2\right) - \left(\frac{y^2}{2} - y^2\right) = \frac{y^2}{2}.$$

**Step:** No $x$ is left. The outer integral is

$$\int_1^2 \frac{y^2}{2}\,dy = \left[\frac{y^3}{6}\right]_1^2 = \frac86 - \frac16 = \frac76.$$

---

:: id=type-ii-double-integrals-12 kp=type-ii-double-integrals d=2 section=type-ii-double-integrals-sec3
? Evaluate $\displaystyle\int_0^1\int_{y^2}^{y} 6\,x\,y\,dx\,dy$.

**Answer:** \frac{1}{4}

**Solution:**
**Step:** Work from the inside out. The inner integral is in $x$, from $y^2$ to $y$. The factor $6y$ is a constant for it.

**Step:** Integrate $x$ to get $\dfrac{x^2}{2}$ and substitute the limits:

$$\int_{y^2}^{y} 6xy\,dx = 6y\left[\frac{x^2}{2}\right]_{y^2}^{y} = 3y\left(y^2 - y^4\right) = 3y^3 - 3y^5.$$

**Step:** No $x$ is left. The outer integral is

$$\int_0^1 \left(3y^3 - 3y^5\right)dy = \left[\frac{3y^4}{4} - \frac{y^6}{2}\right]_0^1 = \frac34 - \frac12 = \frac14.$$

---

:: id=type-ii-double-integrals-13 kp=type-ii-double-integrals d=2 section=type-ii-double-integrals-sec3
? Evaluate $\displaystyle\int_0^2\int_0^{y^2} 4x\,dx\,dy$.

**Answer:** \frac{64}{5}

**Solution:**
**Step:** Work from the inside out. The inner integral is in $x$, from $0$ to $y^2$. The antiderivative of $4x$ is $2x^2$.

**Step:** Substitute the limits. The upper limit $y^2$ gives $2\left(y^2\right)^2 = 2y^4$:

$$\int_0^{y^2} 4x\,dx = \Big[2x^2\Big]_{x=0}^{x=y^2} = 2y^4.$$

**Step:** No $x$ is left. The outer integral is

$$\int_0^2 2y^4\,dy = \left[\frac{2y^5}{5}\right]_0^2 = \frac{64}{5}.$$

---

:: id=type-ii-double-integrals-14 kp=type-ii-double-integrals d=2 section=type-ii-double-integrals-sec3
? Evaluate $\displaystyle\int_0^1\int_0^{2y} \left(x + e^{x}\right)dx\,dy$.

**Answer:** \frac{e^2}{2}-\frac{5}{6}

**Solution:**
**Step:** Work from the inside out. The inner integral is in $x$, from $0$ to $2y$. The antiderivative of $x + e^x$ is $\dfrac{x^2}{2} + e^x$.

**Step:** Substitute the limits:

$$\int_0^{2y}\left(x + e^{x}\right)dx = \left[\frac{x^2}{2} + e^{x}\right]_{x=0}^{x=2y} = \left(2y^2 + e^{2y}\right) - \left(0 + 1\right) = 2y^2 + e^{2y} - 1.$$

**Step:** No $x$ is left. The outer integral uses $\displaystyle\int e^{2y}\,dy = \frac{e^{2y}}{2}$:

$$\int_0^1\left(2y^2 + e^{2y} - 1\right)dy = \left[\frac{2y^3}{3} + \frac{e^{2y}}{2} - y\right]_0^1 = \left(\frac23 + \frac{e^2}{2} - 1\right) - \frac12.$$

**Step:** Simplify: $\dfrac23 - 1 - \dfrac12 = -\dfrac56$, so the answer is $\dfrac{e^2}{2} - \dfrac56$.

---

:: id=type-ii-double-integrals-15 kp=type-ii-double-integrals d=3 section=type-ii-double-integrals-sec3
? Evaluate $\displaystyle\int_0^1\int_0^{y} 2e^{2x}\,dx\,dy$.

**Answer:** \frac{e^2-3}{2}

**Solution:**
**Step:** Work from the inside out. The inner integral is in $x$, from $0$ to $y$. For an exponential $\displaystyle\int e^{kx}\,dx = \frac{e^{kx}}{k}$, here with $k = 2$, so the antiderivative of $2e^{2x}$ is $e^{2x}$.

**Step:** Substitute the limits:

$$\int_0^{y} 2e^{2x}\,dx = \Big[e^{2x}\Big]_{x=0}^{x=y} = e^{2y} - 1.$$

**Step:** No $x$ is left. The outer integral is an ordinary integral in $y$:

$$\int_0^1 \left(e^{2y} - 1\right)dy = \left[\frac{e^{2y}}{2} - y\right]_0^1 = \left(\frac{e^2}{2} - 1\right) - \frac12.$$

**Step:** Simplify: $\dfrac{e^2}{2} - \dfrac32 = \dfrac{e^2 - 3}{2}$.

---

:: id=type-ii-double-integrals-16 kp=type-ii-double-integrals d=3 section=type-ii-double-integrals-sec3
? Evaluate $\displaystyle\int_1^2\int_0^{y} \frac{6x}{y}\,dx\,dy$.

**Answer:** \frac{9}{2}

**Solution:**
**Step:** Work from the inside out. The inner integral is in $x$, from $0$ to $y$, and the factor $\dfrac{6}{y}$ is a constant for it.

**Step:** The power rule gives $\dfrac{x^2}{2}$ for the integral of $x$.

**Step:** Substitute the limits:

$$\int_0^{y} \frac{6x}{y}\,dx = \frac{6}{y}\left[\frac{x^2}{2}\right]_{x=0}^{x=y} = \frac{6}{y}\cdot\frac{y^2}{2} = 3y.$$

**Step:** No $x$ is left. The outer integral is

$$\int_1^2 3y\,dy = \left[\frac{3y^2}{2}\right]_1^2 = 6 - \frac32 = \frac92.$$

---

:: id=type-ii-double-integrals-17 kp=type-ii-double-integrals d=2 section=type-ii-double-integrals-sec4
? Evaluate $\displaystyle\iint\limits_D x\,y\,dA$, where $D$ is the triangle with corners $(0, 0)$, $(3, 0)$ and $(0, 3)$.

**Answer:** \frac{27}{8}

**Solution:**
**Step:** Describe $D$ as a type II region. The slanted side joins $(3, 0)$ and $(0, 3)$, so it is the line $x + y = 3$, which gives $x = 3 - y$. A horizontal arrow enters at the $y$-axis, $x = 0$, and leaves through this line, for $0 \le y \le 3$:

$$\iint\limits_D x\,y\,dA = \int_0^3\int_0^{3-y} x\,y\,dx\,dy.$$

**Step:** Inner integral, with $y$ as a constant:

$$\int_0^{3-y} x\,y\,dx = y\left[\frac{x^2}{2}\right]_0^{3-y} = \frac{y(3 - y)^2}{2} = \frac{9y - 6y^2 + y^3}{2}.$$

**Step:** No $x$ is left. The outer integral is

$$\int_0^3 \left(\frac{9y}{2} - 3y^2 + \frac{y^3}{2}\right)dy = \left[\frac{9y^2}{4} - y^3 + \frac{y^4}{8}\right]_0^3 = \frac{81}{4} - 27 + \frac{81}{8} = \frac{27}{8}.$$

---

:: id=type-ii-double-integrals-18 kp=type-ii-double-integrals d=2 section=type-ii-double-integrals-sec4
? Evaluate $\displaystyle\iint\limits_D x\,dA$, where $D$ is the finite region enclosed by the curves $x = y^2$ and $x = 2y$.

**Answer:** \frac{32}{15}

**Solution:**
**Step:** Describe $D$ as a type II region. The curves cross where $y^2 = 2y$, at $y = 0$ and $y = 2$. To find the left curve, test $y = 1$: the parabola gives $x = 1$ and the line gives $x = 2$. So the parabola is on the left:

$$\iint\limits_D x\,dA = \int_0^2\int_{y^2}^{2y} x\,dx\,dy.$$

**Step:** Inner integral:

$$\int_{y^2}^{2y} x\,dx = \left[\frac{x^2}{2}\right]_{y^2}^{2y} = \frac{4y^2 - y^4}{2} = 2y^2 - \frac{y^4}{2}.$$

**Step:** No $x$ is left. The outer integral is

$$\int_0^2 \left(2y^2 - \frac{y^4}{2}\right)dy = \left[\frac{2y^3}{3} - \frac{y^5}{10}\right]_0^2 = \frac{16}{3} - \frac{16}{5} = \frac{32}{15}.$$

---

:: id=type-ii-double-integrals-19 kp=type-ii-double-integrals d=3 section=type-ii-double-integrals-sec4
? Evaluate $\displaystyle\iint\limits_D x\,dA$, where $D$ is the region between the $y$-axis and the circle $x^2 + y^2 = 9$, with $x \ge 0$.

**Answer:** 18

**Solution:**
**Step:** Solve the circle for $x$: $x = \pm\sqrt{9 - y^2}$. The region has $x \ge 0$, so the boundary is the right half, $x = \sqrt{9 - y^2}$. The circle meets the $y$-axis at $y = \pm 3$, so

$$D = \big\{-3 \le y \le 3,\ 0 \le x \le \sqrt{9 - y^2}\big\}.$$

**Step:** Write the repeated integral, with $dx$ inside and $dy$ outside:

$$\iint\limits_D x\,dA = \int_{-3}^{3}\int_0^{\sqrt{9-y^2}} x\,dx\,dy.$$

**Step:** Inner integral. The square root disappears when we substitute the limit, because $\left(\sqrt{9 - y^2}\right)^2 = 9 - y^2$:

$$\int_0^{\sqrt{9-y^2}} x\,dx = \left[\frac{x^2}{2}\right]_0^{\sqrt{9-y^2}} = \frac{9 - y^2}{2}.$$

**Step:** No $x$ is left. The outer integral over the symmetric interval is twice the integral over $[0, 3]$:

$$\int_{-3}^{3} \frac{9 - y^2}{2}\,dy = 2\cdot\frac12\left[9y - \frac{y^3}{3}\right]_0^{3} = 27 - 9 = 18.$$

---

:: id=type-ii-double-integrals-20 kp=type-ii-double-integrals d=4 section=type-ii-double-integrals-sec4
? Evaluate $\displaystyle\iint\limits_D x\,y^2\,dA$, where $D$ is the region between the $y$-axis and the circle $x^2 + y^2 = 9$, with $x \ge 0$.

**Answer:** \frac{162}{5}

**Solution:**
**Step:** As before, the right half of the circle is $x = \sqrt{9 - y^2}$ and the circle meets the $y$-axis at $y = \pm 3$:

$$D = \big\{-3 \le y \le 3,\ 0 \le x \le \sqrt{9 - y^2}\big\},\qquad \iint\limits_D x\,y^2\,dA = \int_{-3}^{3}\int_0^{\sqrt{9-y^2}} x\,y^2\,dx\,dy.$$

**Step:** Inner integral. The factor $y^2$ is a constant, and squaring the upper limit removes the square root:

$$\int_0^{\sqrt{9-y^2}} x\,y^2\,dx = y^2\left[\frac{x^2}{2}\right]_0^{\sqrt{9-y^2}} = \frac{y^2\left(9 - y^2\right)}{2} = \frac{9y^2}{2} - \frac{y^4}{2}.$$

**Step:** No $x$ is left. The integrand of the outer integral is even, so the integral over $[-3, 3]$ is twice the integral over $[0, 3]$:

$$\int_{-3}^{3}\left(\frac{9y^2}{2} - \frac{y^4}{2}\right)dy = 2\left[\frac{3y^3}{2} - \frac{y^5}{10}\right]_0^3.$$

**Step:** At $y = 3$ the bracket is $\dfrac{81}{2} - \dfrac{243}{10} = \dfrac{405}{10} - \dfrac{243}{10} = \dfrac{162}{10}$. Doubling gives $\dfrac{162}{5}$.

---

:: id=type-ii-double-integrals-21 kp=type-ii-double-integrals d=4 section=type-ii-double-integrals-sec4
? Evaluate $\displaystyle\iint\limits_D x\,y\,dA$, where $D$ is the region between the $y$-axis and the circle $x^2 + y^2 = 4$, with $x \ge 0$ and above the line $y = -1$.

**Answer:** \frac{9}{8}

**Solution:**
**Step:** The right half of the circle is $x = \sqrt{4 - y^2}$. The circle meets the $y$-axis at $y = \pm 2$, but the region lies above $y = -1$, so the $y$ limits are $-1 \le y \le 2$:

$$D = \big\{-1 \le y \le 2,\ 0 \le x \le \sqrt{4 - y^2}\big\}.$$

**Step:** Write the repeated integral and do the inner integral. The factor $y$ is a constant, and squaring the upper limit removes the square root:

$$\int_0^{\sqrt{4-y^2}} x\,y\,dx = y\left[\frac{x^2}{2}\right]_0^{\sqrt{4-y^2}} = \frac{y\left(4 - y^2\right)}{2} = 2y - \frac{y^3}{2}.$$

**Step:** No $x$ is left. The outer integral over $[-1, 2]$ is not symmetric, so we substitute both limits:

$$\int_{-1}^{2}\left(2y - \frac{y^3}{2}\right)dy = \left[y^2 - \frac{y^4}{8}\right]_{-1}^{2}.$$

**Step:** At $y = 2$ the bracket is $4 - 2 = 2$, and at $y = -1$ it is $1 - \tfrac18 = \tfrac78$. The difference is $2 - \tfrac78 = \tfrac98$.

---

:: id=type-ii-double-integrals-22 kp=type-ii-double-integrals d=3 section=type-ii-double-integrals-sec4
? Evaluate $\displaystyle\iint\limits_D e^{x-y}\,dA$, where $D = \{(x, y) : 0 \le y \le 1,\ 0 \le x \le 3y\}$.

**Answer:** \frac{e^2-3}{2}+e^{-1}

**Solution:**
**Step:** The region is already given as a type II region, so the repeated integral is

$$\int_0^{1}\int_0^{3y} e^{x-y}\,dx\,dy.$$

**Step:** Inner integral, with $y$ as a constant. Write $e^{x-y} = e^{x}e^{-y}$, so $e^{-y}$ waits outside:

$$\int_0^{3y} e^{x}e^{-y}\,dx = e^{-y}\Big[e^{x}\Big]_0^{3y} = e^{-y}\left(e^{3y} - 1\right) = e^{2y} - e^{-y}.$$

**Step:** No $x$ is left. The outer integral uses $\displaystyle\int e^{2y}\,dy = \frac{e^{2y}}{2}$ and $\displaystyle\int e^{-y}\,dy = -e^{-y}$:

$$\int_0^1\left(e^{2y} - e^{-y}\right)dy = \left[\frac{e^{2y}}{2} + e^{-y}\right]_0^1 = \left(\frac{e^2}{2} + e^{-1}\right) - \left(\frac12 + 1\right).$$

**Step:** Simplify: $\dfrac{e^2}{2} - \dfrac32 + e^{-1} = \dfrac{e^2 - 3}{2} + e^{-1}$.

---

:: id=type-ii-double-integrals-23 kp=type-ii-double-integrals d=4 section=type-ii-double-integrals-sec4
? Evaluate $\displaystyle\iint\limits_D y\,dA$, where $D$ is the finite region enclosed by the curves $x = y^2$ and $x = y + 2$.

**Answer:** \frac{9}{4}

**Solution:**
**Step:** The curves cross where $y^2 = y + 2$, so $(y - 2)(y + 1) = 0$ and $y = -1$ or $y = 2$. To find the left curve, test $y = 0$: the parabola gives $x = 0$ and the line gives $x = 2$. So the parabola is on the left:

$$D = \big\{-1 \le y \le 2,\ y^2 \le x \le y + 2\big\},\qquad \iint\limits_D y\,dA = \int_{-1}^{2}\int_{y^2}^{y+2} y\,dx\,dy.$$

**Step:** Inner integral. The factor $y$ is a constant, so we multiply it by the length of the $x$ interval:

$$\int_{y^2}^{y+2} y\,dx = y\left(y + 2 - y^2\right) = y^2 + 2y - y^3.$$

**Step:** No $x$ is left. The outer integral is

$$\int_{-1}^{2}\left(y^2 + 2y - y^3\right)dy = \left[\frac{y^3}{3} + y^2 - \frac{y^4}{4}\right]_{-1}^{2}.$$

**Step:** At $y = 2$ the bracket is $\dfrac83 + 4 - 4 = \dfrac83$. At $y = -1$ it is $-\dfrac13 + 1 - \dfrac14 = \dfrac{5}{12}$. The difference is $\dfrac{32}{12} - \dfrac{5}{12} = \dfrac{27}{12} = \dfrac94$.

---

:: id=type-ii-double-integrals-24 kp=type-ii-double-integrals d=2 section=type-ii-double-integrals-sec2
? Let $D$ be the finite region in the first quadrant enclosed by the curves $y = x^2$ and $y = 2x$. Which of these equalities are true?

I. $\displaystyle\iint\limits_D f\,dA = \int_0^4\int_{y/2}^{\sqrt{y}} f\,dx\,dy$

II. $\displaystyle\iint\limits_D f\,dA = \int_0^4\int_{\sqrt{y}}^{y/2} f\,dx\,dy$

III. $\displaystyle\iint\limits_D f\,dA = \int_{y/2}^{\sqrt{y}}\int_0^4 f\,dx\,dy$

1. II only
2. I only
3. III only
4. I and II only
5. II and III only

**Correct:** 2

**Solution:**
**Step:** The curves cross at $(0, 0)$ and $(2, 4)$. Written as functions of $y$, the line is $x = \dfrac{y}{2}$ and the parabola is $x = \sqrt{y}$. At $y = 1$ they give $\tfrac12$ and $1$, so the line is on the left. So $D = \{0 \le y \le 4,\ \tfrac{y}{2} \le x \le \sqrt{y}\}$.

**Step:** Statement I has $dx$ inside, from the left curve $\dfrac{y}{2}$ to the right curve $\sqrt{y}$, and $dy$ outside from $0$ to $4$. This matches $D$, so I is true.

**Step:** Statement II has the inner limits swapped, so it integrates from the right curve back to the left one. It gives the negative of the correct value, so II is false.

**Step:** Statement III puts functions of $y$ as the limits of the **outer** integral, which is the one in $y$. The outer limits must be numbers, so III is false. Only I is true.

---

:: id=type-ii-double-integrals-25 kp=type-ii-double-integrals d=3 section=type-ii-double-integrals-sec2
? Let $D$ be the triangle with corners $(0, 0)$, $(2, 0)$ and $(0, 2)$. Which of these equalities are true?

I. $\displaystyle\iint\limits_D f\,dA = \int_0^2\int_0^{2-y} f\,dx\,dy$

II. $\displaystyle\iint\limits_D f\,dA = \int_0^2\int_0^{2-x} f\,dy\,dx$

III. $\displaystyle\iint\limits_D f\,dA = \int_0^2\int_0^{2-y} f\,dy\,dx$

1. I only
2. II only
3. I and II only
4. II and III only
5. I and III only

**Correct:** 3

**Solution:**
**Step:** The slanted side is the line $x + y = 2$. As a type II region, a horizontal line at height $y$ enters at $x = 0$ and leaves at $x = 2 - y$, so $D = \{0 \le y \le 2,\ 0 \le x \le 2 - y\}$.

**Step:** Statement I is exactly this description, with $dx$ inside and $dy$ outside, so I is true.

**Step:** Statement II integrates in $y$ first. The slanted side is also $y = 2 - x$, so the triangle is also the type I region $\{0 \le x \le 2,\ 0 \le y \le 2 - x\}$. The statement matches, so II is true. A triangle is both type I and type II.

**Step:** Statement III has $dy$ inside but gives it the limits $0$ to $2 - y$. The inner variable $y$ appears in its own limits, which makes no sense. So III is false. I and II are true.

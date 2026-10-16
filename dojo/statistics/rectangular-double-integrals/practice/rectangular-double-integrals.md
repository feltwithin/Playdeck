:: id=rectangular-double-integrals-01 kp=rectangular-double-integrals d=1 section=rectangular-double-integrals-sec1
? Evaluate $\displaystyle\int_0^1\int_0^4 x\,y\,dx\,dy$.

**Answer:** 4

**Solution:**
**Step:** A repeated integral is worked from the inside out, so the inner integral, the one that goes with $dx$, comes first.

**Step:** In it $x$ runs from $0$ to $4$ and $y$ is a constant. The factor $y$ waits outside:

$$\int_0^4 x\,y\,dx = y\left[\frac{x^2}{2}\right]_0^4 = 8y.$$

**Step:** Only $y$ is left, running from $0$ to $1$:

$$\int_0^1 8y\,dy = \Big[4y^2\Big]_0^1 = 4.$$

---

:: id=rectangular-double-integrals-02 kp=rectangular-double-integrals d=1 section=rectangular-double-integrals-sec1
? Evaluate $\displaystyle\int_1^3\int_0^1 6x^2y\,dx\,dy$.

**Answer:** 8

**Solution:**
**Step:** Work from the inside out. The inner integral goes with $dx$, so $x$ runs from $0$ to $1$ and $y$ is a constant.

**Step:** Since $6y$ does not contain $x$, it waits outside:

$$\int_0^1 6x^2y\,dx = 6y\left[\frac{x^3}{3}\right]_0^1 = 2y.$$

**Step:** The outer integral has $y$ from $1$ to $3$:

$$\int_1^3 2y\,dy = \Big[y^2\Big]_1^3 = 9 - 1 = 8.$$

---

:: id=rectangular-double-integrals-03 kp=rectangular-double-integrals d=1 section=rectangular-double-integrals-sec1
? Evaluate $\displaystyle\int_0^2\int_0^3 (x + y)\,dx\,dy$.

**Answer:** 15

**Solution:**
**Step:** Work from the inside out. The inner integral goes with $dx$, so $x$ runs from $0$ to $3$ and $y$ is a constant.

**Step:** Integrating the constant $y$ with respect to $x$ gives $xy$:

$$\int_0^3 (x + y)\,dx = \left[\frac{x^2}{2} + xy\right]_0^3 = \frac92 + 3y.$$

**Step:** The outer integral has $y$ from $0$ to $2$:

$$\int_0^2\left(\frac92 + 3y\right)dy = \left[\frac92\,y + \frac{3y^2}{2}\right]_0^2 = 9 + 6 = 15.$$

---

:: id=rectangular-double-integrals-04 kp=rectangular-double-integrals d=2 section=rectangular-double-integrals-sec1
? Evaluate $\displaystyle\int_1^4\int_0^2 \frac{x^3}{y^2}\,dx\,dy$.

**Answer:** 3

**Solution:**
**Step:** Work from the inside out. The inner integral goes with $dx$, so $x$ runs from $0$ to $2$ and $y$ is a constant.

**Step:** The factor $\dfrac{1}{y^2}$ does not contain $x$, so it waits outside:

$$\int_0^2 \frac{x^3}{y^2}\,dx = \frac{1}{y^2}\left[\frac{x^4}{4}\right]_0^2 = \frac{4}{y^2}.$$

**Step:** The outer integral has $y$ from $1$ to $4$. Write $\dfrac{4}{y^2} = 4y^{-2}$, whose antiderivative is $-\dfrac{4}{y}$:

$$\int_1^4 4y^{-2}\,dy = \left[-\frac{4}{y}\right]_1^4 = -1 - (-4) = 3.$$

---

:: id=rectangular-double-integrals-05 kp=rectangular-double-integrals d=3 section=rectangular-double-integrals-sec1
? Evaluate $\displaystyle\int_1^2\int_0^1 \frac{e^{3x}}{y}\,dx\,dy$.

**Answer:** \frac{(e^3-1)\ln 2}{3}

**Solution:**
**Step:** Work from the inside out. The inner integral goes with $dx$, so $x$ runs from $0$ to $1$ and $y$ is a constant. The factor $\dfrac1y$ waits outside.

**Step:** For the exponential, $\displaystyle\int e^{kx}\,dx = \frac{e^{kx}}{k}$, here with $k = 3$:

$$\int_0^1 \frac{e^{3x}}{y}\,dx = \frac1y\left[\frac{e^{3x}}{3}\right]_0^1 = \frac{e^3 - 1}{3}\cdot\frac1y.$$

**Step:** The $x$ is gone, so what remains is a single-variable integral over $y$ from $1$ to $2$. The number $\dfrac{e^3-1}{3}$ is now a constant.

**Step:** The outer integral only needs $\displaystyle\int_1^2 \frac{1}{y}\,dy = \ln 2 - \ln 1 = \ln 2$, so the answer is

$$\frac{e^3-1}{3}\,\ln 2.$$

---

:: id=rectangular-double-integrals-06 kp=rectangular-double-integrals d=3 section=rectangular-double-integrals-sec1
? Evaluate $\displaystyle\int_0^2\int_0^1 3^{y}\,x\,dx\,dy$.

**Answer:** \frac{4}{\ln 3}

**Solution:**
**Step:** Work from the inside out. The inner integral goes with $dx$, so $x$ runs from $0$ to $1$ and $3^y$ is a constant that waits outside.

**Step:** The power rule gives $\dfrac{x^2}{2}$ for the $x$ that is left:

$$\int_0^1 3^y\,x\,dx = 3^y\left[\frac{x^2}{2}\right]_0^1 = \frac{3^y}{2}.$$

**Step:** The $x$ is gone, so what remains is a single-variable integral over $y$ from $0$ to $2$.

**Step:** For it recall $\displaystyle\int a^y\,dy = \frac{a^y}{\ln a}$. With $a = 3$:

$$\int_0^2 \frac{3^y}{2}\,dy = \frac12\left[\frac{3^y}{\ln 3}\right]_0^2 = \frac12\cdot\frac{9 - 1}{\ln 3} = \frac{4}{\ln 3}.$$

---

:: id=rectangular-double-integrals-07 kp=rectangular-double-integrals d=3 section=rectangular-double-integrals-sec1
? Evaluate $\displaystyle\int_0^1\int_0^2 y\,e^{xy}\,dx\,dy$.

**Answer:** \frac{e^2-3}{2}

**Solution:**
**Step:** Work from the inside out. The inner integral goes with $dx$, so $x$ runs from $0$ to $2$ and $y$ is a constant.

**Step:** In $e^{xy}$ the variable $x$ is multiplied by the constant $y$, so $\displaystyle\int e^{xy}\,dx = \frac{e^{xy}}{y}$. The factor $y$ then cancels:

$$\int_0^2 y\,e^{xy}\,dx = y\left[\frac{e^{xy}}{y}\right]_0^2 = e^{2y} - 1.$$

**Step:** The $x$ is gone, so what remains is a single-variable integral over $y$ from $0$ to $1$.

**Step:** Here $\displaystyle\int e^{2y}\,dy = \frac{e^{2y}}{2}$, so

$$\int_0^1 \left(e^{2y} - 1\right)dy = \left[\frac{e^{2y}}{2} - y\right]_0^1 = \frac{e^2}{2} - 1 - \frac12 = \frac{e^2 - 3}{2}.$$

---

:: id=rectangular-double-integrals-08 kp=rectangular-double-integrals d=4 section=rectangular-double-integrals-sec1
? Evaluate $\displaystyle\int_{-1}^{1}\int_0^2 \left(x^2y - 3xy^2 + 4\right)dx\,dy$.

**Answer:** 12

**Solution:**
**Step:** Work from the inside out. The inner integral goes with $dx$, so $x$ runs from $0$ to $2$ and $y$ is a constant. Each term is integrated on its own.

**Step:** The antiderivative of $x^2y$ is $\dfrac{x^3y}{3}$, of $3xy^2$ is $\dfrac{3x^2y^2}{2}$, and of the constant $4$ is $4x$:

$$\int_0^2 \left(x^2y - 3xy^2 + 4\right)dx = \left[\frac{x^3y}{3} - \frac{3x^2y^2}{2} + 4x\right]_0^2 = \frac{8y}{3} - 6y^2 + 8.$$

**Step:** The $x$ is gone, so what remains is a single-variable integral over $y$ from $-1$ to $1$. The term $\dfrac{8y}{3}$ is odd, so it integrates to $0$ over a symmetric interval.

**Step:** The other terms give

$$\int_{-1}^{1} \left(\frac{8y}{3} - 6y^2 + 8\right)dy = \left[\frac{4y^2}{3} - 2y^3 + 8y\right]_{-1}^{1} = \left(\frac43 - 2 + 8\right) - \left(\frac43 + 2 - 8\right) = 12.$$

---

:: id=rectangular-double-integrals-09 kp=rectangular-double-integrals d=4 section=rectangular-double-integrals-sec1
? Evaluate $\displaystyle\int_1^4\int_0^2 \frac{x^2}{\sqrt{y}}\,dx\,dy$.

**Answer:** \frac{16}{3}

**Solution:**
**Step:** Work from the inside out. The inner integral goes with $dx$, so $x$ runs from $0$ to $2$ and the factor $\dfrac{1}{\sqrt{y}}$ is a constant that waits outside.

**Step:** The power rule gives $\dfrac{x^3}{3}$ for $x^2$:

$$\int_0^2 \frac{x^2}{\sqrt{y}}\,dx = \frac{1}{\sqrt{y}}\left[\frac{x^3}{3}\right]_0^2 = \frac{8}{3}\,y^{-1/2}.$$

**Step:** The $x$ is gone, so what remains is a single-variable integral over $y$ from $1$ to $4$.

**Step:** The power rule gives $\displaystyle\int y^{-1/2}\,dy = 2y^{1/2}$, so

$$\frac83\int_1^4 y^{-1/2}\,dy = \frac83\Big[2\sqrt{y}\Big]_1^4 = \frac83\,(4 - 2) = \frac{16}{3}.$$

---

:: id=rectangular-double-integrals-10 kp=rectangular-double-integrals d=1 section=rectangular-double-integrals-sec2
? Evaluate $\displaystyle\iint\limits_D x^2y\,dA$, where $D = \{(x, y) : 0 \le x \le 3,\ -2 \le y \le 0\}$.

**Answer:** -18

**Solution:**
**Step:** The region is a rectangle, so write the double integral as a repeated integral with each variable keeping its own limits:

$$\iint\limits_D x^2y\,dA = \int_{-2}^{0}\int_0^3 x^2y\,dx\,dy.$$

**Step:** Inner integral, with $y$ constant: $\displaystyle\int_0^3 x^2y\,dx = y\left[\frac{x^3}{3}\right]_0^3 = 9y$.

**Step:** Outer integral. Put the negative limit in parentheses:

$$\int_{-2}^{0} 9y\,dy = \left[\frac{9y^2}{2}\right]_{-2}^{0} = 0 - \frac{9\cdot 4}{2} = -18.$$

The answer is negative because $y \le 0$ on $D$ while $x^2 \ge 0$, so the surface lies below the $xy$-plane.

---

:: id=rectangular-double-integrals-11 kp=rectangular-double-integrals d=1 section=rectangular-double-integrals-sec2
? Evaluate $\displaystyle\iint\limits_D x\,y\,dA$, where $D = \{(x, y) : 1 \le x \le 3,\ 0 \le y \le 2\}$.

**Answer:** 8

**Solution:**
**Step:** Write it as a repeated integral. The variable $x$ runs from $1$ to $3$ and $y$ from $0$ to $2$:

$$\iint\limits_D x\,y\,dA = \int_0^2\int_1^3 x\,y\,dx\,dy.$$

**Step:** Inner integral, with $y$ constant: $\displaystyle\int_1^3 x\,y\,dx = y\left[\frac{x^2}{2}\right]_1^3 = y\cdot\frac{9 - 1}{2} = 4y$.

**Step:** Outer integral: $\displaystyle\int_0^2 4y\,dy = \Big[2y^2\Big]_0^2 = 8$.

---

:: id=rectangular-double-integrals-12 kp=rectangular-double-integrals d=1 section=rectangular-double-integrals-sec2
? Evaluate $\displaystyle\iint\limits_D (2x + y)\,dA$, where $D = \{(x, y) : 0 \le x \le 1,\ 0 \le y \le 3\}$.

**Answer:** \frac{15}{2}

**Solution:**
**Step:** The region is a rectangle, so the double integral is the repeated integral

$$\iint\limits_D (2x + y)\,dA = \int_0^3\int_0^1 (2x + y)\,dx\,dy.$$

**Step:** Inner integral, with $y$ constant: $\displaystyle\int_0^1 (2x + y)\,dx = \Big[x^2 + xy\Big]_0^1 = 1 + y$.

**Step:** Outer integral: $\displaystyle\int_0^3 (1 + y)\,dy = \left[y + \frac{y^2}{2}\right]_0^3 = 3 + \frac92 = \frac{15}{2}$.

---

:: id=rectangular-double-integrals-13 kp=rectangular-double-integrals d=2 section=rectangular-double-integrals-sec2
? Evaluate $\displaystyle\iint\limits_D \frac{y}{x^3}\,dA$, where $D = \{(x, y) : 1 \le x \le 2,\ 0 \le y \le 4\}$.

**Answer:** 3

**Solution:**
**Step:** Write it as a repeated integral with $x$ from $1$ to $2$ inside and $y$ from $0$ to $4$ outside:

$$\iint\limits_D \frac{y}{x^3}\,dA = \int_0^4\int_1^2 y\,x^{-3}\,dx\,dy.$$

**Step:** Inner integral, with $y$ constant. The power rule gives $\displaystyle\int x^{-3}\,dx = -\frac{1}{2x^2}$:

$$y\left[-\frac{1}{2x^2}\right]_1^2 = y\left(-\frac18 + \frac12\right) = \frac{3y}{8}.$$

**Step:** Outer integral: $\displaystyle\int_0^4 \frac{3y}{8}\,dy = \frac38\left[\frac{y^2}{2}\right]_0^4 = \frac38\cdot 8 = 3$.

---

:: id=rectangular-double-integrals-14 kp=rectangular-double-integrals d=2 section=rectangular-double-integrals-sec2
? Evaluate $\displaystyle\iint\limits_D \sqrt{xy}\,dA$, where $D = \{(x, y) : 0 \le x \le 4,\ 0 \le y \le 1\}$.

**Answer:** \frac{32}{9}

**Solution:**
**Step:** Since $\sqrt{xy} = x^{1/2}y^{1/2}$, write the repeated integral with $x$ inside:

$$\iint\limits_D \sqrt{xy}\,dA = \int_0^1\int_0^4 x^{1/2}\,y^{1/2}\,dx\,dy.$$

**Step:** Inner integral, with $y$ constant. The power rule gives $\displaystyle\int x^{1/2}\,dx = \frac23 x^{3/2}$:

$$y^{1/2}\cdot\frac23\left[x^{3/2}\right]_0^4 = y^{1/2}\cdot\frac23\cdot 8 = \frac{16}{3}\,y^{1/2}.$$

**Step:** Outer integral: $\displaystyle\int_0^1 \frac{16}{3}\,y^{1/2}\,dy = \frac{16}{3}\cdot\frac23\Big[y^{3/2}\Big]_0^1 = \frac{32}{9}$.

---

:: id=rectangular-double-integrals-15 kp=rectangular-double-integrals d=2 section=rectangular-double-integrals-sec2
? Evaluate $\displaystyle\iint\limits_D (x^2 + y^2)\,dA$, where $D = \{(x, y) : 0 \le x \le 1,\ 0 \le y \le 2\}$.

**Answer:** \frac{10}{3}

**Solution:**
**Step:** The region is a rectangle, so use the repeated integral

$$\iint\limits_D (x^2 + y^2)\,dA = \int_0^2\int_0^1 (x^2 + y^2)\,dx\,dy.$$

**Step:** Inner integral, with $y$ constant, so $y^2$ is a constant term:

$$\int_0^1 (x^2 + y^2)\,dx = \left[\frac{x^3}{3} + x\,y^2\right]_0^1 = \frac13 + y^2.$$

**Step:** Outer integral:

$$\int_0^2 \left(\frac13 + y^2\right)dy = \left[\frac{y}{3} + \frac{y^3}{3}\right]_0^2 = \frac23 + \frac83 = \frac{10}{3}.$$

---

:: id=rectangular-double-integrals-16 kp=rectangular-double-integrals d=2 section=rectangular-double-integrals-sec2
? Find the signed volume under the surface $z = 3 - x^2 - y^2$ and above the rectangle $D = \{(x, y) : 0 \le x \le 1,\ 0 \le y \le 1\}$.

**Answer:** \frac{7}{3}

**Solution:**
**Step:** The signed volume between a surface $z = f(x, y)$ and the $xy$-plane over $D$ is the double integral $\displaystyle\iint\limits_D f\,dA$. On a rectangle it is the repeated integral

$$\int_0^1\int_0^1 \left(3 - x^2 - y^2\right)dx\,dy.$$

**Step:** Inner integral, with $y$ constant:

$$\int_0^1 \left(3 - x^2 - y^2\right)dx = \left[3x - \frac{x^3}{3} - xy^2\right]_0^1 = \frac83 - y^2.$$

**Step:** Outer integral:

$$\int_0^1 \left(\frac83 - y^2\right)dy = \left[\frac{8y}{3} - \frac{y^3}{3}\right]_0^1 = \frac83 - \frac13 = \frac73.$$

On the rectangle the height $3 - x^2 - y^2$ stays between $1$ and $3$, and the base has area $1$, so a volume between $1$ and $3$ is the right size.

---

:: id=rectangular-double-integrals-17 kp=rectangular-double-integrals d=3 section=rectangular-double-integrals-sec2
? Evaluate $\displaystyle\iint\limits_D e^{x-y}\,dA$, where $D = \{(x, y) : 0 \le x \le 1,\ 0 \le y \le 2\}$.

**Answer:** (e-1)(1-e^{-2})

**Solution:**
**Step:** Write it as a repeated integral. Since $e^{x-y} = e^{x}\,e^{-y}$, the factor $e^{-y}$ waits outside the inner $dx$ integral:

$$\iint\limits_D e^{x-y}\,dA = \int_0^2\int_0^1 e^{x}\,e^{-y}\,dx\,dy.$$

**Step:** Inner integral: $\displaystyle\int_0^1 e^{x}e^{-y}\,dx = e^{-y}\Big[e^{x}\Big]_0^1 = (e - 1)\,e^{-y}$.

**Step:** The $x$ is gone, so the outer integral is over $y$ from $0$ to $2$, and $(e-1)$ is a constant factor.

**Step:** Since $\displaystyle\int e^{-y}\,dy = -e^{-y}$,

$$(e-1)\int_0^2 e^{-y}\,dy = (e-1)\Big[-e^{-y}\Big]_0^2 = (e-1)\left(1 - e^{-2}\right).$$

---

:: id=rectangular-double-integrals-18 kp=rectangular-double-integrals d=3 section=rectangular-double-integrals-sec2
? Evaluate $\displaystyle\iint\limits_D \frac{1}{(x + y)^2}\,dA$, where $D = \{(x, y) : 0 \le x \le 1,\ 1 \le y \le 2\}$.

**Answer:** \ln\frac{4}{3}

**Solution:**
**Step:** Write it as a repeated integral with $x$ inside:

$$\int_1^2\int_0^1 \frac{1}{(x + y)^2}\,dx\,dy.$$

**Step:** Inner integral. With $y$ constant, $\dfrac{1}{(x+y)^2} = (x + y)^{-2}$ has antiderivative $-\dfrac{1}{x + y}$ in $x$:

$$\left[-\frac{1}{x+y}\right]_{x=0}^{x=1} = -\frac{1}{1+y} + \frac{1}{y} = \frac1y - \frac1{y+1}.$$

**Step:** The $x$ is gone, so the outer integral is over $y$ from $1$ to $2$ of $\dfrac1y - \dfrac1{y+1}$.

**Step:** Its antiderivative is $\ln y - \ln(y+1)$:

$$\Big[\ln y - \ln(y+1)\Big]_1^2 = (\ln 2 - \ln 3) - (0 - \ln 2) = 2\ln 2 - \ln 3 = \ln\frac43.$$

---

:: id=rectangular-double-integrals-19 kp=rectangular-double-integrals d=4 section=rectangular-double-integrals-sec2
? Evaluate $\displaystyle\iint\limits_D e^{2x+3y}\,dA$, where $D = \{(x, y) : 0 \le x \le 1,\ 0 \le y \le 2\}$.

**Answer:** \frac{(e^2-1)(e^6-1)}{6}

**Solution:**
**Step:** Since $e^{2x+3y} = e^{2x}e^{3y}$, the integrand splits into a function of $x$ times a function of $y$, and the repeated integral is

$$\int_0^2\int_0^1 e^{2x}\,e^{3y}\,dx\,dy.$$

**Step:** Inner integral, with $e^{3y}$ constant. For an exponential $\displaystyle\int e^{kx}\,dx = \frac{e^{kx}}{k}$, here with $k = 2$:

$$\int_0^1 e^{2x}e^{3y}\,dx = e^{3y}\left[\frac{e^{2x}}{2}\right]_0^1 = \frac{e^2 - 1}{2}\,e^{3y}.$$

**Step:** The $x$ is gone, so the outer integral is over $y$ from $0$ to $2$, and $\dfrac{e^2-1}{2}$ is a constant factor.

**Step:** With $k = 3$, $\displaystyle\int_0^2 e^{3y}\,dy = \frac{e^6 - 1}{3}$, so the answer is $\displaystyle\frac{e^2-1}{2}\cdot\frac{e^6-1}{3} = \frac{(e^2-1)(e^6-1)}{6}$.

---

:: id=rectangular-double-integrals-20 kp=rectangular-double-integrals d=4 section=rectangular-double-integrals-sec2
? Evaluate $\displaystyle\iint\limits_D 2^{x}\,3^{y}\,dA$, where $D = \{(x, y) : 0 \le x \le 2,\ 0 \le y \le 1\}$.

**Answer:** \frac{6}{\ln 2\,\ln 3}

**Solution:**
**Step:** The integrand is a function of $x$ times a function of $y$, so the repeated integral is

$$\int_0^1\int_0^2 2^{x}\,3^{y}\,dx\,dy.$$

**Step:** Inner integral, with $3^y$ constant. For a base $a$ we have $\displaystyle\int a^x\,dx = \frac{a^x}{\ln a}$, here with $a = 2$:

$$\int_0^2 2^{x}3^{y}\,dx = 3^{y}\left[\frac{2^x}{\ln 2}\right]_0^2 = \frac{3}{\ln 2}\,3^{y}.$$

**Step:** The $x$ is gone, so the outer integral is over $y$ from $0$ to $1$, and $\dfrac{3}{\ln 2}$ is a constant factor.

**Step:** With $a = 3$, $\displaystyle\int_0^1 3^{y}\,dy = \frac{3 - 1}{\ln 3} = \frac{2}{\ln 3}$, so the answer is $\displaystyle\frac{3}{\ln 2}\cdot\frac{2}{\ln 3} = \frac{6}{\ln 2\,\ln 3}$.

---

:: id=rectangular-double-integrals-21 kp=rectangular-double-integrals d=5 section=rectangular-double-integrals-sec2
? Evaluate $\displaystyle\iint\limits_D x\,e^{xy}\,dA$, where $D = \{(x, y) : 0 \le x \le 1,\ 1 \le y \le 2\}$.

**Answer:** \frac{(e-1)^2}{2}

**Solution:**
**Step:** Integrating in $x$ first would need integration by parts, because $x\,e^{xy}$ is a product of $x$ and an exponential in $x$.

**Step:** Integrating in $y$ first avoids that, because $x$ is then a constant. On a rectangle either order is allowed:

$$\iint\limits_D x\,e^{xy}\,dA = \int_0^1\int_1^2 x\,e^{xy}\,dy\,dx.$$

**Step:** Inner integral. In $y$ the antiderivative of $e^{xy}$ is $\dfrac{e^{xy}}{x}$, and the factor $x$ cancels it:

$$\int_1^2 x\,e^{xy}\,dy = \Big[e^{xy}\Big]_{y=1}^{y=2} = e^{2x} - e^{x}.$$

**Step:** The $y$ is gone, so the outer integral is over $x$ from $0$ to $1$ of $e^{2x} - e^{x}$.

**Step:** Using $\displaystyle\int e^{2x}\,dx = \frac{e^{2x}}{2}$:

$$\int_0^1 \left(e^{2x} - e^{x}\right)dx = \left[\frac{e^{2x}}{2} - e^{x}\right]_0^1 = \left(\frac{e^2}{2} - e\right) - \left(\frac12 - 1\right) = \frac{e^2 - 2e + 1}{2} = \frac{(e-1)^2}{2}.$$

---

:: id=rectangular-double-integrals-22 kp=rectangular-double-integrals d=1 section=rectangular-double-integrals-sec3
? Let $D = \{(x, y) : 0 \le x \le 1,\ 1 \le y \le 3\}$. Which of these equalities are true?

I. $\displaystyle\iint\limits_D y\sqrt{x}\,dA = \int_0^1\int_1^3 y\sqrt{x}\,dx\,dy$

II. $\displaystyle\iint\limits_D y\sqrt{x}\,dA = \int_0^1\int_1^3 y\sqrt{x}\,dy\,dx$

III. $\displaystyle\iint\limits_D y\sqrt{x}\,dA = \int_1^3\int_0^1 y\sqrt{x}\,dy\,dx$

1. I only
2. II only
3. III only
4. I and II only
5. II and III only

**Correct:** 2

**Solution:**
**Step:** On a rectangle either order works, as long as each variable carries its own limits: $x$ from $0$ to $1$ and $y$ from $1$ to $3$.

**Step:** Statement I has $dx$ inside with the limits $1$ to $3$. Those are the limits of $y$, so the limits are swapped and I is false.

**Step:** Statement II has $dy$ inside with $y$ from $1$ to $3$ and $dx$ outside with $x$ from $0$ to $1$. Both match, so II is true.

**Step:** Statement III has $dy$ inside with the limits $0$ to $1$. Those are the limits of $x$, so III is false. Only II is true.

---

:: id=rectangular-double-integrals-23 kp=rectangular-double-integrals d=2 section=rectangular-double-integrals-sec3
? Let $D = \{(x, y) : 2 \le x \le 5,\ 0 \le y \le \pi\}$. Which of these equalities are true?

I. $\displaystyle\iint\limits_D x\sin y\,dA = \int_0^\pi\int_2^5 x\sin y\,dx\,dy$

II. $\displaystyle\iint\limits_D x\sin y\,dA = \int_2^5\int_0^\pi x\sin y\,dx\,dy$

III. $\displaystyle\iint\limits_D x\sin y\,dA = \int_2^5\int_0^\pi x\sin y\,dy\,dx$

1. I only
2. III only
3. II only
4. II and III only
5. I and III only

**Correct:** 5

**Solution:**
**Step:** The variable $x$ runs from $2$ to $5$ and $y$ runs from $0$ to $\pi$. A repeated integral is correct when each variable carries its own limits.

**Step:** Statement I has $dx$ inside with $x$ from $2$ to $5$ and $dy$ outside with $y$ from $0$ to $\pi$. Both match, so I is true.

**Step:** Statement II has $dx$ inside with the limits $0$ to $\pi$, which belong to $y$. The limits are swapped, so II is false.

**Step:** Statement III has $dy$ inside with $y$ from $0$ to $\pi$ and $dx$ outside with $x$ from $2$ to $5$. Both match, so III is true. I and III are true.

---

:: id=rectangular-double-integrals-24 kp=rectangular-double-integrals d=2 section=rectangular-double-integrals-sec3
? Let $D = \{(x, y) : -2 \le x \le 0,\ 3 \le y \le 4\}$. Which of these equalities are true?

I. $\displaystyle\iint\limits_D \frac{e^{x}}{y}\,dA = \int_3^4\int_{-2}^{0} \frac{e^{x}}{y}\,dy\,dx$

II. $\displaystyle\iint\limits_D \frac{e^{x}}{y}\,dA = \int_{-2}^{0}\int_3^4 \frac{e^{x}}{y}\,dy\,dx$

III. $\displaystyle\iint\limits_D \frac{e^{x}}{y}\,dA = \int_3^4\int_{-2}^{0} \frac{e^{x}}{y}\,dx\,dy$

1. I only
2. I and II only
3. II and III only
4. III only
5. I and III only

**Correct:** 3

**Solution:**
**Step:** The variable $x$ runs from $-2$ to $0$ and $y$ runs from $3$ to $4$. A repeated integral is correct when each variable carries its own limits.

**Step:** Statement I has $dy$ inside with the limits $-2$ to $0$. Those are the limits of $x$, so they are swapped and I is false.

**Step:** Statement II has $dy$ inside with $y$ from $3$ to $4$ and $dx$ outside with $x$ from $-2$ to $0$. Both match, so II is true.

**Step:** Statement III has $dx$ inside with $x$ from $-2$ to $0$ and $dy$ outside with $y$ from $3$ to $4$. Both match, so III is true. II and III are true.

---

:: id=rectangular-double-integrals-25 kp=rectangular-double-integrals d=3 section=rectangular-double-integrals-sec3
? Let $D = \{(x, y) : 0 \le x \le 2,\ -1 \le y \le 4\}$. Which of these equalities are true?

I. $\displaystyle\iint\limits_D x^2y\,dA = \int_{-1}^{4}\int_0^2 x^2y\,dx\,dy$

II. $\displaystyle\iint\limits_D x^2y\,dA = \int_0^2\int_{-1}^{4} x^2y\,dy\,dx$

III. $\displaystyle\iint\limits_D x^2y\,dA = \int_0^2\int_{-1}^{4} x^2y\,dx\,dy$

1. I only
2. III only
3. I and III only
4. I and II only
5. II and III only

**Correct:** 4

**Solution:**
**Step:** The variable $x$ runs from $0$ to $2$ and $y$ runs from $-1$ to $4$. A repeated integral is correct when each variable carries its own limits.

**Step:** Statement I has $dx$ inside with $x$ from $0$ to $2$ and $dy$ outside with $y$ from $-1$ to $4$. Both match, so I is true.

**Step:** Statement II has $dy$ inside with $y$ from $-1$ to $4$ and $dx$ outside with $x$ from $0$ to $2$. Both match, so II is true. The two orders of I and II give the same number.

**Step:** Statement III has $dx$ inside with the limits $-1$ to $4$. Those are the limits of $y$, so the limits are swapped and III is false. I and II are true.

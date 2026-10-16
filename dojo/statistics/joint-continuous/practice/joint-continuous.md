:: id=joint-continuous-01 kp=joint-continuous d=1 section=joint-continuous-sec1
? $X$ and $Y$ have joint pdf $f(x, y) = c$ for $0 \le x \le 3$ and $1 \le y \le 3$, and $0$ elsewhere, where $c$ is a positive constant. Find $c$.

**Answer:** \frac{1}{6}

**Solution:**
**Step:** A joint pdf must satisfy $\displaystyle\iint_D f(x,y)\,dA = 1$ over its support $D$. Here $f$ is the constant $c$, so the volume is $c$ times the area of $D$.

**Step:** The support is a rectangle $3$ wide and $2$ tall, so its area is $3 \times 2 = 6$ and the volume is $6c$.

**Step:** Set $6c = 1$, so $c = \tfrac16$.

**Step:** This is positive, so $f \ge 0$ and both conditions hold.

---

:: id=joint-continuous-02 kp=joint-continuous d=1 section=joint-continuous-sec1
? A sensor on a chip reports a position $(X, Y)$ in mm with joint pdf $f(x, y) = c$ for $0 \le x \le 5$ and $0 \le y \le 4$, and $0$ elsewhere. Find $c$.

**Answer:** \frac{1}{20}

**Solution:**
**Step:** A valid joint pdf integrates to $1$ over its support: $\displaystyle\iint_D f\,dA = 1$. For a constant density, the volume under the surface is $c$ times the area of $D$.

**Step:** The support is a $5$ by $4$ rectangle, with area $20$.

**Step:** So $20c = 1$ and $c = \tfrac{1}{20}$.

**Step:** The density is a positive constant, so the first condition ($f \ge 0$) holds as well.

---

:: id=joint-continuous-03 kp=joint-continuous d=2 section=joint-continuous-sec1
? A defect is equally likely to be anywhere on a plate, so $(X, Y)$ has joint pdf $f(x, y) = c$ for $2 \le x \le 6$ and $1 \le y \le 4$, and $0$ elsewhere. Find $c$.

**Answer:** \frac{1}{12}

**Solution:**
**Step:** The total volume must be $1$: $\displaystyle\iint_D f\,dA = 1$. A constant density makes this $c \times \text{area}(D)$.

**Step:** The plate spans $6 - 2 = 4$ in $x$ and $4 - 1 = 3$ in $y$. The corners are not the lengths: only the differences count.

**Step:** The area is $4 \times 3 = 12$, so $12c = 1$.

**Step:** Therefore $c = \tfrac{1}{12}$.

---

:: id=joint-continuous-04 kp=joint-continuous d=2 section=joint-continuous-sec1
? $X$ and $Y$ have joint pdf $f(x, y) = c\,x\,y^2$ for $0 \le x \le 2$ and $0 \le y \le 3$, and $0$ elsewhere, where $c > 0$. Find $c$.

**Answer:** \frac{1}{18}

**Solution:**
**Step:** The density is non-negative on the support because $c > 0$, $x \ge 0$ and $y^2 \ge 0$. The remaining condition is $\displaystyle\int_0^2\int_0^3 c\,x\,y^2\,dy\,dx = 1$.

**Step:** The inner integral in $y$ treats $x$ as a constant: $\displaystyle\int_0^3 x\,y^2\,dy = x\cdot\tfrac{y^3}{3}\Big|_0^3 = 9x$.

**Step:** The outer integral is $\displaystyle\int_0^2 9x\,dx = \tfrac{9}{2}\big[x^2\big]_0^2 = 18$, so the volume is $18c$.

**Step:** $18c = 1$ gives $c = \tfrac{1}{18}$.

---

:: id=joint-continuous-05 kp=joint-continuous d=3 section=joint-continuous-sec1
? $X$ and $Y$ have joint pdf $f(x, y) = c\,(x^2 + y)$ for $0 \le x \le 1$ and $0 \le y \le 2$, and $0$ elsewhere, where $c > 0$. Find $c$.

**Answer:** \frac{3}{8}

**Solution:**
**Step:** Since $c > 0$ and $x^2 + y \ge 0$ on the support, $f \ge 0$. The volume condition is $\displaystyle\int_0^1\int_0^2 c\,(x^2 + y)\,dy\,dx = 1$.

**Step:** The inner integral in $y$ treats $x^2$ as a constant: $\displaystyle\int_0^2 (x^2 + y)\,dy = \Big[x^2y + \tfrac{y^2}{2}\Big]_0^2 = 2x^2 + 2$.

**Step:** The outer integral in $x$ is $\displaystyle\int_0^1 (2x^2 + 2)\,dx = \Big[\tfrac{2x^3}{3} + 2x\Big]_0^1 = \tfrac23 + 2 = \tfrac83$.

**Step:** The volume is $\tfrac{8c}{3}$, so $\tfrac{8c}{3} = 1$ and $c = \tfrac38$.

---

:: id=joint-continuous-06 kp=joint-continuous d=3 section=joint-continuous-sec1
? The width $X$ and thickness $Y$ of a wafer have joint pdf $f(x, y) = c\,(2x + 3y)$ for $0 \le x \le 1$ and $0 \le y \le 1$, and $0$ elsewhere, where $c > 0$. Find $c$.

**Answer:** \frac{2}{5}

**Solution:**
**Step:** The density is non-negative for $c > 0$, so use the volume condition $\displaystyle\int_0^1\int_0^1 c\,(2x + 3y)\,dy\,dx = 1$.

**Step:** The inner integral in $y$ is $\displaystyle\int_0^1 (2x + 3y)\,dy = \Big[2xy + \tfrac{3y^2}{2}\Big]_0^1 = 2x + \tfrac32$.

**Step:** The outer integral is $\displaystyle\int_0^1\Big(2x + \tfrac32\Big)\,dx = \big[x^2 + \tfrac32 x\big]_0^1 = 1 + \tfrac32 = \tfrac52$.

**Step:** Then $\tfrac{5c}{2} = 1$, so $c = \tfrac25$.

---

:: id=joint-continuous-07 kp=joint-continuous d=2 section=joint-continuous-sec1
? Let $D = [0, 1] \times [0, 2]$. Each of the functions below is $0$ outside $D$.

$f(x, y) = x\,y$

$g(x, y) = x - y$

$h(x, y) = \tfrac13(x + y)$

Which of them are valid joint pdfs?

1. $f$ only
2. $f$ and $h$ only
3. $g$ and $h$ only
4. $h$ only
5. $f$, $g$ and $h$

**Correct:** 2

**Solution:**
**Step:** A function is a valid joint pdf when it is non-negative and its integral over $D$ is $1$. Test each condition for each function.

**Step:** $f = xy$ is non-negative on $D$, and $\displaystyle\int_0^1\int_0^2 xy\,dy\,dx = \int_0^1 2x\,dx = 1$. So $f$ is valid.

**Step:** $g = x - y$ is negative at $(0, 1)$, which lies in $D$ (it gives $-1$). So $g$ fails the first condition and is not valid.

**Step:** $h = \tfrac13(x + y)$ is non-negative, and $\displaystyle\int_0^1\int_0^2 (x + y)\,dy\,dx = \int_0^1 (2x + 2)\,dx = 3$, so $h$ integrates to $\tfrac13\cdot 3 = 1$. It is valid. The answer is $f$ and $h$ only.

---

:: id=joint-continuous-08 kp=joint-continuous d=3 section=joint-continuous-sec1
? Let $D = [0, 2] \times [0, 1]$. Each of the functions below is $0$ outside $D$.

$f(x, y) = 2\,x\,y$

$g(x, y) = x - 2y$

$h(x, y) = x\,y$

Which of them are valid joint pdfs?

1. $f$ only
2. $g$ only
3. $f$ and $h$ only
4. $f$ and $g$ only
5. $h$ only

**Correct:** 5

**Solution:**
**Step:** A valid joint pdf needs $f \ge 0$ and a total integral of $1$ over $D$. Check both for each function, and remember that one failure is enough to rule a function out.

**Step:** $f = 2xy$ is non-negative, but $\displaystyle\int_0^2\int_0^1 2xy\,dy\,dx = \int_0^2 x\,dx = 2$. The total is $2$, not $1$, so $f$ is not valid.

**Step:** $g = x - 2y$ is negative at $(0, 1)$ (it gives $-2$), so $g$ is not valid.

**Step:** $h = xy$ is non-negative, and $\displaystyle\int_0^2\int_0^1 xy\,dy\,dx = \int_0^2 \tfrac{x}{2}\,dx = \tfrac12\cdot 2 = 1$. So $h$ is valid, and only $h$ is.

---

:: id=joint-continuous-09 kp=joint-continuous d=4 section=joint-continuous-sec1
? Two components have lifetimes $X$ and $Y$ (in years) with joint pdf $f(x, y) = c\,e^{-2x - 3y}$ for $x \ge 0$ and $y \ge 0$, and $0$ elsewhere, where $c > 0$. Find $c$.

**Answer:** 6

**Solution:**
**Step:** The support is the whole first quadrant. The density is non-negative, and the volume condition is $\displaystyle\int_0^\infty\int_0^\infty c\,e^{-2x-3y}\,dy\,dx = 1$.

**Step:** The exponent separates, $e^{-2x-3y} = e^{-2x}e^{-3y}$, so the integral is a product of two one-variable integrals over fixed limits.

**Step:** $\displaystyle\int_0^\infty e^{-2x}\,dx = \tfrac12$ and $\displaystyle\int_0^\infty e^{-3y}\,dy = \tfrac13$, so the volume is $c\cdot\tfrac12\cdot\tfrac13 = \tfrac{c}{6}$.

**Step:** $\tfrac{c}{6} = 1$ gives $c = 6$.

---

:: id=joint-continuous-10 kp=joint-continuous d=1 section=joint-continuous-sec2
? $X$ and $Y$ have joint pdf $f(x, y) = c\,x$ for $0 \le x \le y \le 1$, and $0$ elsewhere, where $c > 0$. Find $c$.

**Answer:** 6

**Solution:**
**Step:** The support is the triangle $0 \le x \le y \le 1$. For each $y$, $x$ runs from $0$ to $y$, so the volume condition is $\displaystyle\int_0^1\int_0^y c\,x\,dx\,dy = 1$.

**Step:** The inner integral is $\displaystyle\int_0^y x\,dx = \tfrac{y^2}{2}$.

**Step:** The outer integral is $\displaystyle\int_0^1 \tfrac{y^2}{2}\,dy = \tfrac{1}{6}$, so the volume is $\tfrac{c}{6}$.

**Step:** $\tfrac{c}{6} = 1$, so $c = 6$.

---

:: id=joint-continuous-11 kp=joint-continuous d=2 section=joint-continuous-sec2
? $X$ and $Y$ have joint pdf $f(x, y) = c\,(x + y)$ for $0 \le x \le y \le 2$, and $0$ elsewhere, where $c > 0$. Find $c$.

**Answer:** \frac{1}{4}

**Solution:**
**Step:** The support is the triangle $0 \le x \le y \le 2$. Integrate $x$ from $0$ to $y$ first, then $y$ from $0$ to $2$: $\displaystyle\int_0^2\int_0^y c\,(x+y)\,dx\,dy = 1$.

**Step:** The inner integral is $\displaystyle\int_0^y (x + y)\,dx = \tfrac{y^2}{2} + y^2 = \tfrac{3y^2}{2}$.

**Step:** The outer integral is $\displaystyle\int_0^2 \tfrac{3y^2}{2}\,dy = \tfrac{y^3}{2}\Big|_0^2 = 4$, so the volume is $4c$.

**Step:** $4c = 1$ gives $c = \tfrac14$.

---

:: id=joint-continuous-12 kp=joint-continuous d=2 section=joint-continuous-sec2
? $X$ and $Y$ have joint pdf $f(x, y) = c\,y$ for $0 \le y \le x \le 2$, and $0$ elsewhere, where $c > 0$. Fill in the limits of the repeated integral that sets the total volume equal to $1$.

**Template:** $\displaystyle\int_{\blank{0}}^{\blank{2}}\int_{\blank{0}}^{\blank{x}} c\,y\,dy\,dx = 1$

**Solution:**
**Step:** The volume condition is $\displaystyle\iint_D f\,dA = 1$ over the support $D$. The support $0 \le y \le x \le 2$ is the triangle below the line $y = x$.

**Step:** The inner integral is $dy$, and for a fixed $x$ the variable $y$ runs from $0$ up to $x$. So the inner limits are $0$ and $x$.

**Step:** The outer integral is $dx$, and $x$ runs from $0$ to $2$ (numbers, because nothing is left to depend on).

**Step:** The result is $\displaystyle\int_0^2\int_0^x c\,y\,dy\,dx = \int_0^2 \tfrac{c\,x^2}{2}\,dx = \tfrac{4c}{3}$, which gives $c = \tfrac34$ once set equal to $1$.

---

:: id=joint-continuous-13 kp=joint-continuous d=3 section=joint-continuous-sec2
? $X$ and $Y$ have joint pdf $f(x, y) = c\,y$ for $-1 \le x \le 1$ and $x^2 \le y \le 1$, and $0$ elsewhere, where $c > 0$. Find $c$.

**Answer:** \frac{5}{4}

**Solution:**
**Step:** The support lies between the parabola $y = x^2$ below and the line $y = 1$ above, for $-1 \le x \le 1$. For each $x$, $y$ runs from $x^2$ to $1$, so the condition is $\displaystyle\int_{-1}^{1}\int_{x^2}^{1} c\,y\,dy\,dx = 1$.

**Step:** The inner integral is $\displaystyle\int_{x^2}^{1} y\,dy = \tfrac{1 - x^4}{2}$.

**Step:** The outer integral is $\displaystyle\int_{-1}^{1}\tfrac{1 - x^4}{2}\,dx = \tfrac12\Big[x - \tfrac{x^5}{5}\Big]_{-1}^{1} = \tfrac12\Big(\tfrac85\Big) = \tfrac45$.

**Step:** The volume is $\tfrac{4c}{5}$, so $\tfrac{4c}{5} = 1$ and $c = \tfrac54$.

---

:: id=joint-continuous-14 kp=joint-continuous d=3 section=joint-continuous-sec2
? $X$ and $Y$ have joint pdf $f(x, y) = c\,y^2$ for $-1 \le x \le 1$ and $x^2 \le y \le 1$, and $0$ elsewhere, where $c > 0$. Find $c$.

**Answer:** \frac{7}{4}

**Solution:**
**Step:** For each $x$ between $-1$ and $1$, $y$ runs from the parabola $x^2$ up to $1$. The volume condition is $\displaystyle\int_{-1}^{1}\int_{x^2}^{1} c\,y^2\,dy\,dx = 1$.

**Step:** The inner integral is $\displaystyle\int_{x^2}^{1} y^2\,dy = \tfrac{1 - x^6}{3}$.

**Step:** The outer integral is $\displaystyle\int_{-1}^{1}\tfrac{1 - x^6}{3}\,dx = \tfrac13\Big[x - \tfrac{x^7}{7}\Big]_{-1}^{1} = \tfrac13\cdot\tfrac{12}{7} = \tfrac47$.

**Step:** The volume is $\tfrac{4c}{7}$, so $c = \tfrac74$.

---

:: id=joint-continuous-15 kp=joint-continuous d=3 section=joint-continuous-sec2
? $X$ and $Y$ have joint pdf $f(x, y) = c\,x\,y^2$ for $0 \le x \le y \le 1$, and $0$ elsewhere, where $c > 0$. Find $c$.

**Answer:** 10

**Solution:**
**Step:** The support is the triangle $0 \le x \le y \le 1$. For each $y$, $x$ runs from $0$ to $y$, so the condition is $\displaystyle\int_0^1\int_0^y c\,x\,y^2\,dx\,dy = 1$.

**Step:** The inner integral treats $y^2$ as a constant: $\displaystyle\int_0^y x\,y^2\,dx = y^2\cdot\tfrac{y^2}{2} = \tfrac{y^4}{2}$.

**Step:** The outer integral is $\displaystyle\int_0^1\tfrac{y^4}{2}\,dy = \tfrac{1}{10}$, so the volume is $\tfrac{c}{10}$.

**Step:** $\tfrac{c}{10} = 1$ gives $c = 10$.

---

:: id=joint-continuous-16 kp=joint-continuous d=3 section=joint-continuous-sec2
? A part has two stage times $X$ and $Y$ with joint pdf $f(x, y) = c\,e^{-3x - y}$ for $0 \le x \le y < \infty$, and $0$ elsewhere, where $c > 0$. Find $c$.

**Answer:** 4

**Solution:**
**Step:** For each $x$, $y$ runs from $x$ to infinity, so $dy$ goes inside: $\displaystyle\int_0^\infty\int_x^\infty c\,e^{-3x-y}\,dy\,dx = 1$.

**Step:** The inner integral treats $e^{-3x}$ as a constant: $\displaystyle e^{-3x}\int_x^\infty e^{-y}\,dy = e^{-3x}\big[-e^{-y}\big]_x^\infty = e^{-3x}e^{-x} = e^{-4x}$.

**Step:** The outer integral is $\displaystyle\int_0^\infty e^{-4x}\,dx = \tfrac14$, so the volume is $\tfrac{c}{4}$.

**Step:** $\tfrac{c}{4} = 1$ gives $c = 4$.

---

:: id=joint-continuous-17 kp=joint-continuous d=4 section=joint-continuous-sec2
? $X$ and $Y$ have joint pdf $f(x, y) = c\,e^{-x - 2y}$ for $0 \le y \le x < \infty$, and $0$ elsewhere, where $c > 0$. Find $c$.

**Answer:** 3

**Solution:**
**Step:** Here $y$ is the smaller variable. For each $y$, $x$ runs from $y$ to infinity, so $dx$ goes inside and $y$ from $0$ to infinity goes outside: $\displaystyle\int_0^\infty\int_y^\infty c\,e^{-x-2y}\,dx\,dy = 1$. Putting $dy$ inside would need limits for $y$ in terms of $x$, which is also possible but takes more work.

**Step:** The inner integral treats $e^{-2y}$ as a constant: $\displaystyle e^{-2y}\int_y^\infty e^{-x}\,dx = e^{-2y}\cdot e^{-y} = e^{-3y}$.

**Step:** The outer integral is $\displaystyle\int_0^\infty e^{-3y}\,dy = \tfrac13$, so the volume is $\tfrac{c}{3}$.

**Step:** $\tfrac{c}{3} = 1$, so $c = 3$.

---

:: id=joint-continuous-18 kp=joint-continuous d=3 section=joint-continuous-sec2
? $X$ and $Y$ have joint pdf $f(x, y) = c\,x$ for $x \ge 0$, $y \ge 0$ and $x + y \le 1$, and $0$ elsewhere, where $c > 0$. Find $c$.

**Answer:** 6

**Solution:**
**Step:** The support is the triangle with corners $(0,0)$, $(1,0)$ and $(0,1)$. For each $x$ from $0$ to $1$, $y$ runs from $0$ up to the line $y = 1 - x$, so the condition is $\displaystyle\int_0^1\int_0^{1-x} c\,x\,dy\,dx = 1$.

**Step:** The inner integral treats $x$ as a constant: $\displaystyle\int_0^{1-x} x\,dy = x(1 - x)$.

**Step:** The outer integral is $\displaystyle\int_0^1 (x - x^2)\,dx = \tfrac12 - \tfrac13 = \tfrac16$, so the volume is $\tfrac{c}{6}$.

**Step:** $\tfrac{c}{6} = 1$ gives $c = 6$.

---

:: id=joint-continuous-19 kp=joint-continuous d=5 section=joint-continuous-sec2
? $X$ and $Y$ have joint pdf $f(x, y) = c\,(x + y)$ on the region between the curves $y = x^2$ and $y = x$ for $0 \le x \le 1$, and $0$ elsewhere, where $c > 0$. Find $c$.

**Answer:** \frac{20}{3}

**Solution:**
**Step:** On $0 \le x \le 1$ we have $x^2 \le x$, so the parabola $y = x^2$ is the lower boundary and the line $y = x$ is the upper one. For each $x$, $y$ runs from $x^2$ to $x$: $\displaystyle\int_0^1\int_{x^2}^{x} c\,(x + y)\,dy\,dx = 1$.

**Step:** The inner integral is $\displaystyle\int_{x^2}^{x}(x + y)\,dy = \Big[xy + \tfrac{y^2}{2}\Big]_{x^2}^{x} = \Big(x^2 + \tfrac{x^2}{2}\Big) - \Big(x^3 + \tfrac{x^4}{2}\Big) = \tfrac{3x^2}{2} - x^3 - \tfrac{x^4}{2}$.

**Step:** The outer integral is $\displaystyle\int_0^1\Big(\tfrac{3x^2}{2} - x^3 - \tfrac{x^4}{2}\Big)\,dx = \tfrac12 - \tfrac14 - \tfrac1{10}$.

**Step:** Over a common denominator of $20$: $\tfrac{10}{20} - \tfrac{5}{20} - \tfrac{2}{20} = \tfrac{3}{20}$, so the volume is $\tfrac{3c}{20}$.

**Step:** $\tfrac{3c}{20} = 1$ gives $c = \tfrac{20}{3}$. A quick check: the support is a thin sliver of area $\tfrac16$ where $x + y$ is small, so a density larger than $1$ is expected.

---

:: id=joint-continuous-20 kp=joint-continuous d=1 section=joint-continuous-sec3
? The position $(X, Y)$ of a drill hit has constant density $f(x, y) = \tfrac{1}{20}$ on $0 \le x \le 5$, $0 \le y \le 4$, and $0$ elsewhere. Find $P(X > 3,\ Y < 1)$.

**Answer:** \frac{1}{10}

**Solution:**
**Step:** The probability of an event is $\displaystyle\iint_{A\cap D} f\,dA$. With a constant density this is $\tfrac1{20}$ times the area of $A \cap D$.

**Step:** Inside the support, $X > 3$ means $3 < x \le 5$ and $Y < 1$ means $0 \le y < 1$. This is a rectangle $2$ wide and $1$ tall, with area $2$.

**Step:** $P = \tfrac{1}{20}\cdot 2 = \tfrac{1}{10}$.

---

:: id=joint-continuous-21 kp=joint-continuous d=2 section=joint-continuous-sec3
? $X$ and $Y$ have joint pdf $f(x, y) = x + y$ for $0 \le x \le 1$ and $0 \le y \le 1$, and $0$ elsewhere. Find $P\big(X < \tfrac12\big)$.

**Answer:** \frac{3}{8}

**Solution:**
**Step:** The event $X < \tfrac12$ puts no restriction on $y$, so within the support it is the rectangle $0 \le x < \tfrac12$, $0 \le y \le 1$. The probability is $\displaystyle\int_0^{1/2}\int_0^1 (x + y)\,dy\,dx$.

**Step:** The inner integral is $\displaystyle\int_0^1 (x + y)\,dy = x + \tfrac12$.

**Step:** The outer integral is $\displaystyle\int_0^{1/2}\Big(x + \tfrac12\Big)\,dx = \Big[\tfrac{x^2}{2} + \tfrac{x}{2}\Big]_0^{1/2} = \tfrac18 + \tfrac14$.

**Step:** Adding the two pieces gives $P = \tfrac18 + \tfrac14 = \tfrac38$.

---

:: id=joint-continuous-22 kp=joint-continuous d=3 section=joint-continuous-sec3
? $X$ and $Y$ have constant density $f(x, y) = \tfrac19$ on $0 \le x \le 3$, $0 \le y \le 3$, and $0$ elsewhere. Find $P(Y > X + 1)$.

**Answer:** \frac{2}{9}

**Solution:**
**Step:** The probability is $\tfrac19$ times the area of $A \cap D$, where $A$ is the region above the line $y = x + 1$ and $D$ is the $3 \times 3$ square.

**Step:** The line $y = x + 1$ meets the top of the square $y = 3$ at $x = 2$ and meets the left side $x = 0$ at $y = 1$. So $A \cap D$ is a triangle with corners $(0, 1)$, $(0, 3)$ and $(2, 3)$.

**Step:** That triangle has a vertical leg of length $2$ and a horizontal leg of length $2$, so its area is $\tfrac12\cdot 2\cdot 2 = 2$. (Equivalently, $\displaystyle\int_0^2 (3 - (x + 1))\,dx = \int_0^2 (2 - x)\,dx = 2$.)

**Step:** $P = \tfrac19\cdot 2 = \tfrac29$.

---

:: id=joint-continuous-23 kp=joint-continuous d=3 section=joint-continuous-sec3
? $X$ and $Y$ have joint pdf $f(x, y) = \tfrac{3}{16}\,x^2\,y$ for $0 \le x \le 2$ and $0 \le y \le 2$, and $0$ elsewhere. Find $P(X < 1,\ Y > 1)$.

**Answer:** \frac{3}{32}

**Solution:**
**Step:** Within the support, the event is the rectangle $0 \le x < 1$, $1 < y \le 2$. Integrate the density over it: $\displaystyle P = \int_1^2\int_0^1 \tfrac{3}{16}x^2 y\,dx\,dy$.

**Step:** The inner integral in $x$ treats $y$ as a constant: $\displaystyle\int_0^1 \tfrac{3}{16}x^2y\,dx = \tfrac{3}{16}y\cdot\tfrac13 = \tfrac{y}{16}$.

**Step:** The outer integral is $\displaystyle\int_1^2 \tfrac{y}{16}\,dy = \tfrac{1}{32}\big[y^2\big]_1^2 = \tfrac{3}{32}$.

**Step:** Check: the density factors as $\tfrac{3}{8}x^2\cdot\tfrac{y}{2}$, and $\int_0^1\tfrac38 x^2\,dx\cdot\int_1^2\tfrac y2\,dy = \tfrac18\cdot\tfrac34 = \tfrac{3}{32}$.

---

:: id=joint-continuous-24 kp=joint-continuous d=4 section=joint-continuous-sec3
? Two stage times $X$ and $Y$ have joint pdf $f(x, y) = 2\,e^{-2x - y}$ for $x \ge 0$ and $y \ge 0$, and $0$ elsewhere. Find $P(X > 1,\ Y > 1)$, rounded to $4$ decimal places.

**Answer:** 0.0498

**Tolerance:** 0.0005

**Solution:**
**Step:** The event is the region $x > 1$, $y > 1$, which lies inside the support. The probability is $\displaystyle\int_1^\infty\int_1^\infty 2e^{-2x}e^{-y}\,dy\,dx$.

**Step:** The exponent separates, so the integral is a product: $\displaystyle\int_1^\infty 2e^{-2x}\,dx \cdot \int_1^\infty e^{-y}\,dy$.

**Step:** The first factor is $\big[-e^{-2x}\big]_1^\infty = e^{-2}$ and the second is $\big[-e^{-y}\big]_1^\infty = e^{-1}$.

**Step:** $P = e^{-2}\cdot e^{-1} = e^{-3} \approx 0.0498$.

---

:: id=joint-continuous-25 kp=joint-continuous d=4 section=joint-continuous-sec3
? $X$ and $Y$ have joint pdf $f(x, y) = 2$ for $0 \le x \le y \le 1$, and $0$ elsewhere. Find $P(X + Y \le 1)$.

**Answer:** \frac{1}{2}

**Solution:**
**Step:** The event $X + Y \le 1$ intersected with the support $0 \le x \le y \le 1$ is the region where $x \le y \le 1 - x$. This needs $x \le 1 - x$, so $x$ runs from $0$ to $\tfrac12$.

**Step:** The probability is $\displaystyle\int_0^{1/2}\int_x^{1-x} 2\,dy\,dx$. The inner integral is $2(1 - x - x) = 2(1 - 2x)$.

**Step:** The outer integral is $\displaystyle\int_0^{1/2} 2(1 - 2x)\,dx = 2\Big[x - x^2\Big]_0^{1/2} = 2\Big(\tfrac12 - \tfrac14\Big) = \tfrac12$.

**Step:** Check by area: the region is a triangle with corners $(0,0)$, $(0,1)$ and $(\tfrac12,\tfrac12)$, with area $\tfrac14$, and $2\cdot\tfrac14 = \tfrac12$.

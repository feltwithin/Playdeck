:: id=quadratic-functions-01 kp=quadratic-functions d=1 section=quadratic-functions-sec1
? Find the $x$-coordinate of the vertex of $f(x) = x^2 - 6x + 2$.

**Answer:** 3

**Solution:**
**Step:** The vertex of $f(x) = ax^2 + bx + c$ is at $x_v = -\dfrac{b}{2a}$, where the parabola turns around.
**Step:** Here $a = 1$ and $b = -6$, so $x_v = -\dfrac{-6}{2 \cdot 1} = 3$.
**Step:** Check by symmetry: $f(0) = 2$ and $f(6) = 36 - 36 + 2 = 2$, and $3$ is halfway between $0$ and $6$ ✓.

---

:: id=quadratic-functions-02 kp=quadratic-functions d=2 section=quadratic-functions-sec1
? Find the $y$-coordinate of the vertex of $f(x) = -2x^2 + 12x - 7$.

**Answer:** 11

**Solution:**
**Step:** For $ax^2 + bx + c$ the vertex is at $x_v = -\frac{b}{2a}$ and $y_v = f(x_v)$. Since $a = -2 < 0$, this is the highest point.
**Step:** $x_v = -\frac{12}{2 \cdot (-2)} = 3$.
**Step:** $y_v = f(3) = -2 \cdot 9 + 36 - 7 = -18 + 36 - 7 = 11$.

---

:: id=quadratic-functions-03 kp=quadratic-functions d=2 section=quadratic-functions-sec1
? Find the two $x$-intercepts of $f(x) = 2x^2 - 5x - 3$.

**Input:**
**Answer:** 3
**Input:**
**Answer:** -\frac{1}{2}
**Order:** any

**Solution:**
**Step:** The $x$-intercepts are the solutions of $f(x) = 0$. Use the quadratic formula $x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$ with $a = 2$, $b = -5$, $c = -3$.
**Step:** The discriminant is $b^2 - 4ac = 25 + 24 = 49$, so $\sqrt{49} = 7$.
**Step:** $x = \frac{5 \pm 7}{4}$, giving $x = 3$ or $x = -\frac12$. Check: $2 \cdot 9 - 15 - 3 = 0$ ✓.

---

:: id=quadratic-functions-04 kp=quadratic-functions d=3 section=quadratic-functions-sec1
? Which description fits the graph of $f(x) = x^2 + 2x + 5$?

1. Opens upward, vertex $(-1, 4)$, no $x$-intercepts.
2. Opens upward, vertex $(1, 8)$, no $x$-intercepts.
3. Opens upward, vertex $(-1, 4)$, $x$-intercepts $-1 \pm 2$.
4. Opens downward, vertex $(-1, 4)$, no $x$-intercepts.
5. Opens upward, vertex $(-2, 5)$, $x$-intercept $-2$.

**Correct:** 1

**Solution:**
**Step:** Read $a = 1$, $b = 2$, $c = 5$. Since $a > 0$, the parabola opens upward.
**Step:** Vertex: $x_v = -\frac{2}{2} = -1$ and $f(-1) = 1 - 2 + 5 = 4$, so the vertex is $(-1, 4)$.
**Step:** Intercepts: the discriminant is $b^2 - 4ac = 4 - 20 = -16 < 0$, so $f(x) = 0$ has no real solutions.
**Step:** This agrees with the picture: an upward parabola whose lowest point is at height $4$ never reaches the $x$-axis. Option 3 would need a negative minimum.

---

:: id=quadratic-functions-05 kp=quadratic-functions d=3 section=quadratic-functions-sec2
? **From Stewart §1.2 #10(a).** A parabola has its vertex at $(3, 0)$ and passes through $(4, 2)$. Find its formula, expanded.

**Answer:** 2x^2-12x+18

**Solution:**
**Step:** The vertex is known, so use vertex form $f(x) = a(x - h)^2 + k$ with $(h, k) = (3, 0)$: $f(x) = a(x - 3)^2$.
**Step:** The other point fixes $a$: $f(4) = a(1)^2 = 2$, so $a = 2$.
**Step:** So $f(x) = 2(x - 3)^2 = 2(x^2 - 6x + 9) = 2x^2 - 12x + 18$.
**Step:** Check: $f(3) = 18 - 36 + 18 = 0$ ✓ and $f(4) = 32 - 48 + 18 = 2$ ✓.

---

:: id=quadratic-functions-06 kp=quadratic-functions d=4 section=quadratic-functions-sec2
? **From Stewart §1.2 #10(b).** A parabola passes through $(-2, 2)$, $(0, 1)$ and $(1, -2.5)$. Find its formula $g(x) = ax^2 + bx + c$.

**Answer:** -x^2-\frac{5}{2}x+1

**Solution:**
**Step:** With three points and no vertex, use the general form $g(x) = ax^2 + bx + c$. The $y$-intercept gives $c$ at once: $g(0) = c = 1$.
**Step:** The other two points give two equations. From $(-2, 2)$: $4a - 2b + 1 = 2$, so $4a - 2b = 1$. From $(1, -2.5)$: $a + b + 1 = -2.5$, so $a + b = -3.5$.
**Step:** From the second, $b = -3.5 - a$. Substitute into the first: $4a + 7 + 2a = 1$, so $6a = -6$ and $a = -1$. Then $b = -2.5$.
**Step:** So $g(x) = -x^2 - \frac52 x + 1$.
**Step:** Check $(-2, 2)$: $-4 + 5 + 1 = 2$ ✓. The parabola opens downward ($a < 0$).

---

:: id=quadratic-functions-07 kp=quadratic-functions d=5 section=quadratic-functions-sec2
? **From Stewart §1.2 #11.** Find an expression for a cubic function $f$ with $f(1) = 6$ and $f(-1) = f(0) = f(2) = 0$. Give it expanded.

**Answer:** -3x^3+3x^2+6x

**Solution:**
**Step:** The three zeros $-1$, $0$ and $2$ are known, so use the factored form of a cubic: $f(x) = a(x - r)(x - s)(x - t)$, here $f(x) = a(x + 1)\,x\,(x - 2)$.
**Step:** The remaining fact fixes $a$: $f(1) = a(2)(1)(-1) = -2a = 6$, so $a = -3$.
**Step:** So $f(x) = -3x(x + 1)(x - 2)$.
**Step:** Expand: $(x + 1)(x - 2) = x^2 - x - 2$, then $-3x(x^2 - x - 2) = -3x^3 + 3x^2 + 6x$.
**Step:** Check: $f(1) = -3 + 3 + 6 = 6$ ✓, and each zero makes a factor $0$ ✓.

---

:: id=quadratic-functions-08 kp=quadratic-functions d=2 section=quadratic-functions-sec2
? A parabola has $x$-intercepts $2$ and $6$ and passes through $(4, -8)$. Find the coefficient $a$ in $f(x) = a(x - 2)(x - 6)$.

**Answer:** 2

**Solution:**
**Step:** With the zeros known, the factored form $f(x) = a(x - 2)(x - 6)$ has only $a$ left to find, and one more point fixes it.
**Step:** Substitute $(4, -8)$: $a(4 - 2)(4 - 6) = a \cdot 2 \cdot (-2) = -4a = -8$.
**Step:** So $a = 2$. The point $(4, -8)$ is the vertex (halfway between the zeros), and the parabola opens upward.

---

:: id=quadratic-functions-09 kp=quadratic-functions d=2 section=quadratic-functions-sec3
? **From Stewart §1.2 #2.** Which statement classifies $f(x) = \pi^x$ and $g(x) = x^\pi$ correctly?

1. $f$ is a power function and $g$ is exponential.
2. Both are power functions.
3. $f$ is exponential and $g$ is a power function.
4. Both are exponential.
5. $f$ is a polynomial and $g$ is exponential.

**Correct:** 3

**Solution:**
**Step:** The rule: if the **variable is in the exponent** with a constant base, the function is exponential; if the **variable is in the base** with a constant exponent, it is a power function.
**Step:** In $\pi^x$ the base $\pi$ is constant and $x$ is the exponent, so $f$ is exponential.
**Step:** In $x^\pi$ the exponent $\pi$ is constant and $x$ is the base, so $g$ is a power function. It is not a polynomial, because $\pi$ is not a whole number.

---

:: id=quadratic-functions-10 kp=quadratic-functions d=3 section=quadratic-functions-sec3
? **From Stewart §1.2 #1.** Classify $y = \dfrac{2x^3}{1 - x^2}$.

1. Polynomial of degree $3$
2. Power function
3. Rational function
4. Exponential function
5. Polynomial of degree $1$

**Correct:** 3

**Solution:**
**Step:** A rational function is a ratio of two polynomials. Check the top and the bottom separately.
**Step:** The numerator $2x^3$ and the denominator $1 - x^2$ are both polynomials, so the quotient is rational.
**Step:** It is not a polynomial: dividing by $1 - x^2$ cannot be undone, and the function is undefined at $x = \pm 1$, which no polynomial is.
**Step:** It is not a single power $x^a$ either, so option 2 fails. Option 5 comes from "cancelling" powers, which is not allowed across a difference.

---

:: id=quadratic-functions-11 kp=quadratic-functions d=4 section=quadratic-functions-sec3
? **From Stewart §1.2 #2(f).** Classify $y = \dfrac{\sqrt{x^3} - 1}{1 + \sqrt[3]{x}}$.

1. Rational function
2. Algebraic function (but not rational)
3. Polynomial
4. Exponential function
5. Power function

**Correct:** 2

**Solution:**
**Step:** An algebraic function is built from polynomials using sums, products, quotients and **roots**. A rational function uses only the first three.
**Step:** The formula contains $\sqrt{x^3} = x^{3/2}$ and $\sqrt[3]{x} = x^{1/3}$, roots with fractional exponents. So it is not a ratio of polynomials, and not rational.
**Step:** It is built from $x$ with roots, subtraction, addition and division, so it is algebraic.
**Step:** It is not a single power function either: it is a quotient of sums of different powers. The variable is never in an exponent, so it is not exponential.

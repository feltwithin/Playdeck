:: id=piecewise-definite-integrals-01 kp=piecewise-definite-integrals d=1 section=piecewise-definite-integrals-sec1
? The function $f$ is defined by

$$f(x) = \begin{cases} 6, & x < 0 \\ 6 - 2x, & x \ge 0. \end{cases}$$

Find $\displaystyle\int_{-2}^{3} f(x)\,dx$.

**Answer:** 21

**Solution:**
**Step:** The formula for $f$ changes at $x = 0$. If $a < c < b$ and the formula changes at $c$, then $\int_a^b f\,dx = \int_a^c f\,dx + \int_c^b f\,dx$, with the matching formula on each piece. The break $x = 0$ lies between the limits $-2$ and $3$, so we cut there.
**Step:** For $x$ from $-2$ to $0$ we have $x < 0$, so $f(x) = 6$. For $x$ from $0$ to $3$ we have $x \ge 0$, so $f(x) = 6 - 2x$. That gives

$$\int_{-2}^{3} f\,dx = \int_{-2}^{0} 6\,dx + \int_{0}^{3} (6 - 2x)\,dx.$$

**Step:** The left piece is $6x\Big|_{-2}^{0} = 0 - (-12) = 12$. The right piece is $\left(6x - x^2\right)\Big|_0^3 = (18 - 9) - 0 = 9$.
**Step:** Add the pieces: $12 + 9 = 21$.

---

:: id=piecewise-definite-integrals-02 kp=piecewise-definite-integrals d=1 section=piecewise-definite-integrals-sec1
? The function $f$ is defined by

$$f(x) = \begin{cases} 3x^2, & x < 1 \\[4pt] \dfrac{1}{x^2}, & x \ge 1. \end{cases}$$

Find $\displaystyle\int_{0}^{4} f(x)\,dx$.

**Answer:** \frac{7}{4}

**Solution:**
**Step:** Recall the rule: when the formula for $f$ changes at a point $c$ between the limits, $\int_a^b f\,dx = \int_a^c f\,dx + \int_c^b f\,dx$, using on each piece the formula that holds there. The formula changes at $x = 1$, which is between $0$ and $4$.
**Step:** On $[0, 1)$ we use $3x^2$, and on $[1, 4]$ we use $x^{-2}$:

$$\int_{0}^{4} f\,dx = \int_{0}^{1} 3x^2\,dx + \int_{1}^{4} x^{-2}\,dx.$$

**Step:** The left piece is $x^3\Big|_0^1 = 1$. An antiderivative of $x^{-2}$ is $-x^{-1}$, so the right piece is $-\dfrac1x\Big|_1^4 = -\dfrac14 + 1 = \dfrac34$.
**Step:** Add: $1 + \tfrac34 = \tfrac74$.

---

:: id=piecewise-definite-integrals-03 kp=piecewise-definite-integrals d=2 section=piecewise-definite-integrals-sec1
? The function $f$ is defined by

$$f(x) = \begin{cases} -1, & x < 2 \\ x - 3, & x \ge 2. \end{cases}$$

Find $\displaystyle\int_{0}^{5} f(x)\,dx$.

**Answer:** -\frac{1}{2}

**Solution:**
**Step:** For a piecewise function, split the integral at the break point: $\int_a^b f\,dx = \int_a^c f\,dx + \int_c^b f\,dx$. The break is at $x = 2$, which lies between $0$ and $5$.
**Step:** To the left of $2$ the formula is $-1$, and to the right it is $x - 3$:

$$\int_{0}^{5} f\,dx = \int_{0}^{2} (-1)\,dx + \int_{2}^{5} (x - 3)\,dx.$$

**Step:** The left piece is $-x\Big|_0^2 = -2$. The right piece is $\left(\tfrac12 x^2 - 3x\right)\Big|_2^5 = \left(\tfrac{25}{2} - 15\right) - (2 - 6) = -\tfrac52 + 4 = \tfrac32$.
**Step:** Add: $-2 + \tfrac32 = -\tfrac12$. The left piece is negative and the right piece is only partly positive, so a small negative total is believable.

---

:: id=piecewise-definite-integrals-04 kp=piecewise-definite-integrals d=2 section=piecewise-definite-integrals-sec1
? The function $f$ is defined by

$$f(x) = \begin{cases} x^3, & x < 1 \\[4pt] \dfrac{2}{x^2}, & x \ge 1. \end{cases}$$

Find $\displaystyle\int_{-1}^{2} f(x)\,dx$.

**Answer:** 1

**Solution:**
**Step:** When the formula changes at a number $c$ between the limits, cut there: $\int_a^b f\,dx = \int_a^c f\,dx + \int_c^b f\,dx$. Here the formula changes at $x = 1$, between $-1$ and $2$.
**Step:** Use $x^3$ on $[-1, 1)$ and $2x^{-2}$ on $[1, 2]$:

$$\int_{-1}^{2} f\,dx = \int_{-1}^{1} x^3\,dx + \int_{1}^{2} 2x^{-2}\,dx.$$

**Step:** The left piece is $\tfrac14 x^4\Big|_{-1}^{1} = \tfrac14 - \tfrac14 = 0$. The positive and negative parts of $x^3$ cancel because $x^3$ is symmetric about the origin. The right piece is $-\dfrac2x\Big|_1^2 = -1 + 2 = 1$.
**Step:** Add the two pieces to get the whole integral: $0 + 1 = 1$.

---

:: id=piecewise-definite-integrals-05 kp=piecewise-definite-integrals d=3 section=piecewise-definite-integrals-sec1
? The function $f$ is defined by

$$f(x) = \begin{cases} x, & x < 0 \\ 4, & x \ge 0. \end{cases}$$

Find $\displaystyle\int_{3}^{-2} f(x)\,dx$.

**Answer:** -10

**Solution:**
**Step:** Two rules are needed. Swapping the limits changes the sign: $\int_b^a f\,dx = -\int_a^b f\,dx$. And for a piecewise function we cut at the break point between the limits. The limits here are written backwards, $3$ then $-2$, so first we flip them.
**Step:** Flip the limits: $\int_3^{-2} f\,dx = -\int_{-2}^{3} f\,dx$. The break at $x = 0$ lies between $-2$ and $3$, so

$$\int_{-2}^{3} f\,dx = \int_{-2}^{0} x\,dx + \int_{0}^{3} 4\,dx.$$

**Step:** The left piece is $\tfrac12 x^2\Big|_{-2}^{0} = 0 - 2 = -2$. The right piece is $4x\Big|_0^3 = 12$. So $\int_{-2}^{3} f\,dx = -2 + 12 = 10$.
**Step:** Put the sign back: $\int_3^{-2} f\,dx = -10$.
**Step:** Check: if you integrate in the written direction, from $3$ down to $-2$, every width is negative, so a mostly positive function must give a negative answer, and $-10$ agrees.

---

:: id=piecewise-definite-integrals-06 kp=piecewise-definite-integrals d=3 section=piecewise-definite-integrals-sec1
? The function $f$ is defined by

$$f(x) = \begin{cases} 2x, & x < 1 \\[4pt] \dfrac{1}{x^2}, & x \ge 1. \end{cases}$$

Find $\displaystyle\int_{2}^{4} f(x)\,dx$.

**Answer:** \frac{1}{4}

**Solution:**
**Step:** The rule is to cut the interval at every break that lies **between** the limits. A break outside the interval does not matter, and then a single formula covers the whole interval.
**Step:** The formula changes at $x = 1$. The limits are $2$ and $4$, and $1$ is not between them, so no cut is needed. On the whole interval $[2, 4]$ we have $x \ge 1$, so $f(x) = \dfrac{1}{x^2}$.
**Step:** Integrate that one formula: $\displaystyle\int_{2}^{4} x^{-2}\,dx = -\dfrac1x\Big|_2^4 = -\dfrac14 + \dfrac12 = \dfrac14$.
**Step:** Check: it would be wrong to include the other formula $2x$, which only applies for $x < 1$. Always ask which piece the interval lies in before splitting.

---

:: id=piecewise-definite-integrals-07 kp=piecewise-definite-integrals d=3 section=piecewise-definite-integrals-sec1
? The function $f$ is defined by

$$f(x) = \begin{cases} 1, & x < 0 \\ x + 1, & 0 \le x < 2 \\ 3, & x \ge 2. \end{cases}$$

Find $\displaystyle\int_{-1}^{4} f(x)\,dx$.

**Answer:** 11

**Solution:**
**Step:** With more than one break, cut at every break between the limits, one integral per piece. The formula changes at $x = 0$ and at $x = 2$, and both lie between $-1$ and $4$, so there are three pieces.
**Step:** Match each piece to its formula. On $[-1, 0)$ it is $1$, on $[0, 2)$ it is $x + 1$, and on $[2, 4]$ it is $3$:

$$\int_{-1}^{4} f\,dx = \int_{-1}^{0} 1\,dx + \int_{0}^{2} (x + 1)\,dx + \int_{2}^{4} 3\,dx.$$

**Step:** The first piece is $x\Big|_{-1}^{0} = 1$. The second is $\left(\tfrac12 x^2 + x\right)\Big|_0^2 = 2 + 2 = 4$. The third is $3x\Big|_2^4 = 12 - 6 = 6$.
**Step:** Add the three pieces to get the whole integral: $1 + 4 + 6 = 11$.
**Step:** Check: the first and third pieces are rectangles of area $1 \cdot 1$ and $2 \cdot 3$, matching $1$ and $6$. The middle is a trapezoid with sides $1$ and $3$ and width $2$, area $\tfrac12(1 + 3)\cdot 2 = 4$, which also matches.

---

:: id=piecewise-definite-integrals-08 kp=piecewise-definite-integrals d=3 section=piecewise-definite-integrals-sec1
? The function $f$ is defined by

$$f(x) = \begin{cases} x^3, & x < 0 \\ x^2, & x \ge 0. \end{cases}$$

Find $\displaystyle\int_{-2}^{3} f(x)\,dx$.

**Answer:** 5

**Solution:**
**Step:** The formula changes at $x = 0$, which lies between the limits, so the rule $\int_a^b f\,dx = \int_a^c f\,dx + \int_c^b f\,dx$ applies with $c = 0$. We use $x^3$ on the left and $x^2$ on the right.
**Step:** Write the two integrals:

$$\int_{-2}^{3} f\,dx = \int_{-2}^{0} x^3\,dx + \int_{0}^{3} x^2\,dx.$$

**Step:** The left piece is $\tfrac14 x^4\Big|_{-2}^{0} = 0 - 4 = -4$, which is negative because $x^3 < 0$ for $x < 0$. The right piece is $\tfrac13 x^3\Big|_0^3 = 9$.
**Step:** Add the two pieces to get the whole integral: $-4 + 9 = 5$.
**Step:** Check the sign: the negative part comes from the region left of $0$ where $f$ lies below the axis, so having $-4$ there is right.

---

:: id=piecewise-definite-integrals-09 kp=piecewise-definite-integrals d=3 section=piecewise-definite-integrals-sec1
? The function $f$ is defined by

$$f(x) = \begin{cases} x + 1, & x < 2 \\ 6 - 2x, & x \ge 2. \end{cases}$$

Find $\displaystyle\int_{0}^{5} f(x)\,dx$.

**Answer:** 1

**Solution:**
**Step:** The formula changes at $x = 2$, between the limits $0$ and $5$. So $\int_0^5 f\,dx = \int_0^2 f\,dx + \int_2^5 f\,dx$, with $f = x + 1$ on the first piece and $f = 6 - 2x$ on the second.
**Step:** The first piece is $\left(\tfrac12 x^2 + x\right)\Big|_0^2 = 2 + 2 = 4$.
**Step:** The second piece is $\left(6x - x^2\right)\Big|_2^5 = (30 - 25) - (12 - 4) = 5 - 8 = -3$. It is negative because $6 - 2x$ is negative when $x > 3$, and that part of the interval is long enough to outweigh the positive part.
**Step:** Add the two pieces to get the whole integral: $4 + (-3) = 1$.
**Step:** Check: on $[2, 3]$ the function is positive and on $[3, 5]$ it is negative, which explains why the second piece came out smaller than the first.

---

:: id=piecewise-definite-integrals-10 kp=piecewise-definite-integrals d=4 section=piecewise-definite-integrals-sec1
? The function $f$ is defined by

$$f(x) = \begin{cases} -x, & x < 0 \\ x^2, & 0 \le x < 2 \\[4pt] \dfrac{8}{x^2}, & x \ge 2. \end{cases}$$

Find $\displaystyle\int_{-3}^{4} f(x)\,dx$.

**Answer:** \frac{55}{6}

**Solution:**
**Step:** Cut at every break between the limits. The formula changes at $x = 0$ and at $x = 2$, and both lie between $-3$ and $4$, so we need three integrals, with a different formula on each:

$$\int_{-3}^{4} f\,dx = \int_{-3}^{0} (-x)\,dx + \int_{0}^{2} x^2\,dx + \int_{2}^{4} 8x^{-2}\,dx.$$

**Step:** The first piece: $-\tfrac12 x^2\Big|_{-3}^{0} = 0 - \left(-\tfrac92\right) = \tfrac92$. Positive, because $-x > 0$ when $x < 0$.
**Step:** The second piece: $\tfrac13 x^3\Big|_0^2 = \tfrac83$.
**Step:** The third piece uses the antiderivative $-8x^{-1}$ of $8x^{-2}$: $-\dfrac8x\Big|_2^4 = -2 + 4 = 2$.
**Step:** Add with a common denominator: $\tfrac92 + \tfrac83 + 2 = \tfrac{27}{6} + \tfrac{16}{6} + \tfrac{12}{6} = \tfrac{55}{6}$.
**Step:** Check: every piece is positive, and $\tfrac{55}{6} \approx 9.17$ is larger than each piece, as it should be.

---

:: id=piecewise-definite-integrals-11 kp=piecewise-definite-integrals d=4 section=piecewise-definite-integrals-sec1
? The function $f$ is defined by

$$f(x) = \begin{cases} 3, & x < 0 \\ 3 - x, & 0 \le x < 2 \\ 1, & x \ge 2. \end{cases}$$

Find $\displaystyle\int_{5}^{-1} f(x)\,dx$.

**Answer:** -10

**Solution:**
**Step:** Two rules are in play. Swapping the limits changes the sign, $\int_b^a f\,dx = -\int_a^b f\,dx$, and a piecewise function is integrated by cutting at every break between the limits. The limits are backwards ($5$ then $-1$), so we first rewrite the integral as $-\int_{-1}^{5} f\,dx$.
**Step:** The breaks at $x = 0$ and $x = 2$ both lie between $-1$ and $5$, so

$$\int_{-1}^{5} f\,dx = \int_{-1}^{0} 3\,dx + \int_{0}^{2} (3 - x)\,dx + \int_{2}^{5} 1\,dx.$$

**Step:** The first piece is $3x\Big|_{-1}^{0} = 3$. The second is $\left(3x - \tfrac12 x^2\right)\Big|_0^2 = 6 - 2 = 4$. The third is $x\Big|_2^5 = 3$.
**Step:** So $\int_{-1}^{5} f\,dx = 3 + 4 + 3 = 10$.
**Step:** Apply the sign flip from the first step: $\int_5^{-1} f\,dx = -10$. Check: $f$ is positive everywhere, and integrating from the larger limit to the smaller one must give a negative number.

---

:: id=piecewise-definite-integrals-12 kp=piecewise-definite-integrals d=5 section=piecewise-definite-integrals-sec1
? The function $f$ is defined by

$$f(x) = \begin{cases} x, & x < 0 \\ 3, & x \ge 0. \end{cases}$$

Find $\displaystyle\int_{-2}^{4} \big(2f(x) + 1\big)\,dx$.

**Answer:** 26

**Solution:**
**Step:** Two ideas combine here. The sum and constant multiple rules say $\int (2f + 1)\,dx = 2\int f\,dx + \int 1\,dx$ on the same limits. And since $f$ is piecewise, $\int f\,dx$ must be cut at the break between the limits. We can either split $f$ first or combine first. We do the split first.
**Step:** Substitute the formula for $f$ on each piece. The break at $x = 0$ is between $-2$ and $4$. On $[-2, 0)$ the integrand is $2x + 1$, and on $[0, 4]$ it is $2 \cdot 3 + 1 = 7$:

$$\int_{-2}^{4} (2f + 1)\,dx = \int_{-2}^{0} (2x + 1)\,dx + \int_{0}^{4} 7\,dx.$$

**Step:** The left piece is $\left(x^2 + x\right)\Big|_{-2}^{0} = 0 - (4 - 2) = -2$.
**Step:** The right piece is $7x\Big|_0^4 = 28$.
**Step:** Add the two pieces to get the whole integral: $-2 + 28 = 26$.
**Step:** Cross-check with the other route: $\int_{-2}^{4} f\,dx = \int_{-2}^{0} x\,dx + \int_0^4 3\,dx = -2 + 12 = 10$, and $\int_{-2}^{4} 1\,dx = 6$, so $2 \cdot 10 + 6 = 26$. Both routes agree.

---

:: id=piecewise-definite-integrals-13 kp=piecewise-definite-integrals d=1 section=piecewise-definite-integrals-sec2
? ![Graph of three line segments through (-3, 0), (-1, 2), (2, 2) and (4, 0)](https://posh-nightingale-269.convex.site/dojo/figures/a504a54c326e4849.svg)

The graph of $y = f(x)$ above consists of three line segments. Find $\displaystyle\int_{-3}^{4} f(x)\,dx$.

**Answer:** 10

**Solution:**
**Step:** For a graph, $\int_a^b f\,dx$ is the signed area between the graph and the $x$-axis: positive above the axis and negative below. We cut the interval where the graph changes direction and name the shape over each part (a rectangle has area $bh$, a triangle has area $\tfrac12 bh$).
**Step:** The graph changes at $x = -1$ and $x = 2$, so there are three pieces, all above the axis. From $-3$ to $-1$ the shape is a triangle with base $2$ and height $2$, so its area is $\tfrac12 \cdot 2 \cdot 2 = 2$.
**Step:** From $-1$ to $2$ the shape is a rectangle $3$ wide and $2$ tall, so its area is $6$. From $2$ to $4$ it is a triangle with base $2$ and height $2$, so its area is $2$.
**Step:** The total is $2 + 6 + 2 = 10$.

---

:: id=piecewise-definite-integrals-14 kp=piecewise-definite-integrals d=2 section=piecewise-definite-integrals-sec2
? ![Graph of two line segments through (-3, -2), (0, 4) and (3, 1)](https://posh-nightingale-269.convex.site/dojo/figures/980f74f8632a7c3f.svg)

The graph of $y = f(x)$ above consists of two line segments. Find $\displaystyle\int_{-3}^{3} f(x)\,dx$.

**Answer:** \frac{21}{2}

**Solution:**
**Step:** The integral is the signed area between the graph and the $x$-axis, with area below the axis counted as negative. We cut where the graph changes direction, and also where it crosses the axis, because the sign changes there.
**Step:** The graph turns at $x = 0$, and the first segment crosses the axis at $x = -2$, so cut at $-2$ and $0$. From $-3$ to $-2$ there is a small triangle **below** the axis with base $1$ and height $2$, so the integral is $-\tfrac12 \cdot 1 \cdot 2 = -1$. From $-2$ to $0$ there is a triangle above the axis with base $2$ and height $4$, so it gives $\tfrac12 \cdot 2 \cdot 4 = 4$.
**Step:** From $0$ to $3$ the region is a trapezoid with parallel sides $4$ and $1$ and width $3$, so its area is $\tfrac12(4 + 1) \cdot 3 = \tfrac{15}{2}$.
**Step:** Add the signed areas: $-1 + 4 + \tfrac{15}{2} = \tfrac{21}{2}$.

---

:: id=piecewise-definite-integrals-15 kp=piecewise-definite-integrals d=2 section=piecewise-definite-integrals-sec2
? ![Graph of three line segments through (-3, 0), (-1, 2), (2, 2) and (4, 0)](https://posh-nightingale-269.convex.site/dojo/figures/a504a54c326e4849.svg)

The graph of $y = f(x)$ above consists of three line segments. Find $\displaystyle\int_{-1}^{4} f(x)\,dx$.

**Answer:** 8

**Solution:**
**Step:** The integral is the signed area between the graph and the $x$-axis over the interval from $-1$ to $4$. Only the part of the graph above that interval counts, so the first segment, which lies left of $-1$, is not part of this question.
**Step:** Cut where the graph changes direction. Inside $[-1, 4]$ the graph changes at $x = 2$. From $-1$ to $2$ the region is a rectangle $3$ wide and $2$ tall, so its area is $6$.
**Step:** From $2$ to $4$ the region is a triangle with base $2$ and height $2$, so its area is $\tfrac12 \cdot 2 \cdot 2 = 2$. Both pieces lie above the axis.
**Step:** The total is $6 + 2 = 8$.

---

:: id=piecewise-definite-integrals-16 kp=piecewise-definite-integrals d=3 section=piecewise-definite-integrals-sec2
? ![Graph of three line segments through (-2, 0), (0, -3), (2, 0) and (4, 3)](https://posh-nightingale-269.convex.site/dojo/figures/b3875ba659401972.svg)

The graph of $y = f(x)$ above consists of three line segments. Find $\displaystyle\int_{-2}^{4} f(x)\,dx$.

**Answer:** -3

**Solution:**
**Step:** The integral over an interval is the signed area between the graph and the $x$-axis: area above the axis is positive and area below is negative. Cut at every place where the graph changes direction or touches the axis.
**Step:** The graph changes at $x = 0$ and at $x = 2$, so there are three pieces. From $-2$ to $0$ it is a triangle below the axis with base $2$ and height $3$, so it gives $-\tfrac12 \cdot 2 \cdot 3 = -3$. From $0$ to $2$ it is another triangle below the axis, again with base $2$ and height $3$, giving $-3$.
**Step:** From $2$ to $4$ it is a triangle **above** the axis with base $2$ and height $3$, giving $+\tfrac12 \cdot 2 \cdot 3 = 3$.
**Step:** Add the signed areas: $-3 - 3 + 3 = -3$.
**Step:** Check: two of the three triangles lie below the axis and they are all the same size, so the negative area is twice the positive one and the answer must be negative.

---

:: id=piecewise-definite-integrals-17 kp=piecewise-definite-integrals d=3 section=piecewise-definite-integrals-sec2
? ![Graph of three line segments through (-3, 2), (0, 2), (3, -1) and (5, -1)](https://posh-nightingale-269.convex.site/dojo/figures/f775c4d9d06c6379.svg)

The graph of $y = f(x)$ above consists of three line segments. Find $\displaystyle\int_{-3}^{5} f(x)\,dx$.

**Answer:** \frac{11}{2}

**Solution:**
**Step:** The integral is the signed area between the graph and the $x$-axis. The graph changes direction at $x = 0$ and $x = 3$, and the sloped segment crosses the axis at $x = 2$, where the sign of the area switches. So we cut at $0$, $2$ and $3$.
**Step:** From $-3$ to $0$ the region is a rectangle $3$ wide and $2$ tall above the axis, so it gives $6$. From $0$ to $2$ it is a triangle above the axis with base $2$ and height $2$, so it gives $\tfrac12 \cdot 2 \cdot 2 = 2$.
**Step:** From $2$ to $3$ it is a triangle below the axis with base $1$ and height $1$, so it gives $-\tfrac12$. From $3$ to $5$ it is a rectangle $2$ wide and $1$ tall below the axis, so it gives $-2$.
**Step:** Add the signed areas: $6 + 2 - \tfrac12 - 2 = \tfrac{11}{2}$.
**Step:** Check: the positive areas total $8$, the negative areas total $2.5$, and $8 - 2.5 = 5.5$.

---

:: id=piecewise-definite-integrals-18 kp=piecewise-definite-integrals d=4 section=piecewise-definite-integrals-sec2
? ![Graph of three line segments through (-3, 2), (0, 2), (3, -1) and (5, -1)](https://posh-nightingale-269.convex.site/dojo/figures/f775c4d9d06c6379.svg)

The graph of $y = f(x)$ above consists of three line segments. Find $\displaystyle\int_{-1}^{4} f(x)\,dx$.

**Answer:** \frac{5}{2}

**Solution:**
**Step:** The integral is the signed area between the graph and the $x$-axis, but only over the interval from $-1$ to $4$. The limits do not sit at the corners of the graph, so we cut at the interval's ends and at every place the graph changes or crosses the axis inside it.
**Step:** Inside $[-1, 4]$ the graph changes at $x = 0$ and $x = 3$ and crosses the axis at $x = 2$. The first piece, from $-1$ to $0$, is a rectangle $1$ wide and $2$ tall above the axis, so it gives $2$. From $0$ to $2$ the region is a triangle above the axis with base $2$ and height $2$, so it gives $2$.
**Step:** From $2$ to $3$ it is a triangle below the axis with base $1$ and height $1$, so it gives $-\tfrac12$. From $3$ to $4$ it is a rectangle $1$ wide and $1$ tall below the axis, so it gives $-1$.
**Step:** Add: $2 + 2 - \tfrac12 - 1 = \tfrac52$.
**Step:** Check: compared with the whole graph (which gives $\tfrac{11}{2}$), we dropped the left rectangle's first $2$ units ($4$), and dropped the final unit from $4$ to $5$ ($-1$), which gives $\tfrac{11}{2} - 4 + 1 = \tfrac52$.

---

:: id=piecewise-definite-integrals-19 kp=piecewise-definite-integrals d=1 section=piecewise-definite-integrals-sec3
? ![Graph with y = 2 from x = -2 to 1 (open dot at x = 1) and an upper semicircle of radius 2 from x = 1 to 5](https://posh-nightingale-269.convex.site/dojo/figures/6dce71a7860f9aeb.svg)

The graph of $y = f(x)$ above is a flat segment followed by a semicircle of radius $2$. Find $\displaystyle\int_{-2}^{5} f(x)\,dx$, in terms of $\pi$.

**Answer:** 6+2\pi

**Solution:**
**Step:** The integral is the signed area between the graph and the $x$-axis. A semicircle of radius $r$ has area $\tfrac12 \pi r^2$. The graph changes at $x = 1$, so we cut there. The jump at $x = 1$ makes no difference to any area.
**Step:** From $-2$ to $1$ the region under the flat segment is a rectangle $3$ wide and $2$ tall above the axis, so it gives $3 \cdot 2 = 6$.
**Step:** From $1$ to $5$ the region is a semicircle of radius $2$ above the axis, so it gives $\tfrac12 \pi \cdot 2^2 = 2\pi$.
**Step:** Add the two signed areas to get the whole integral: $6 + 2\pi$.

---

:: id=piecewise-definite-integrals-20 kp=piecewise-definite-integrals d=2 section=piecewise-definite-integrals-sec3
? ![Graph with a lower semicircle of radius 2 from x = -3 to 1 and a line from (1, 0) to (4, 3)](https://posh-nightingale-269.convex.site/dojo/figures/078598dadcfdb894.svg)

The graph of $y = f(x)$ above is a semicircle of radius $2$ followed by a line segment. Find $\displaystyle\int_{-3}^{4} f(x)\,dx$, in terms of $\pi$.

**Answer:** \frac{9}{2}-2\pi

**Solution:**
**Step:** The integral is the signed area between the graph and the $x$-axis, with area below the axis counted as negative. The graph changes at $x = 1$, so we cut there and name a shape on each part. Recall that a semicircle of radius $r$ has area $\tfrac12 \pi r^2$.
**Step:** From $-3$ to $1$ the region is a semicircle of radius $2$ lying **below** the axis, so it gives $-\tfrac12 \pi \cdot 2^2 = -2\pi$.
**Step:** From $1$ to $4$ the region is a triangle above the axis with base $3$ and height $3$, so it gives $\tfrac12 \cdot 3 \cdot 3 = \tfrac92$.
**Step:** Add: $\tfrac92 - 2\pi$. Since $2\pi \approx 6.28$, the answer is about $-1.78$.

---

:: id=piecewise-definite-integrals-21 kp=piecewise-definite-integrals d=3 section=piecewise-definite-integrals-sec3
? ![Graph of three semicircles of radius 1 on 0 to 6: above the axis, below it, then above it](https://posh-nightingale-269.convex.site/dojo/figures/8314628c3c3765cc.svg)

The graph of $y = f(x)$ above is made of three semicircles of radius $1$. Find $\displaystyle\int_{0}^{6} f(x)\,dx$, in terms of $\pi$.

**Answer:** \frac{\pi}{2}

**Solution:**
**Step:** The integral is the signed area between the graph and the $x$-axis. A semicircle of radius $r$ has area $\tfrac12 \pi r^2$, which is $\tfrac{\pi}{2}$ here. A semicircle above the axis counts as positive and one below the axis counts as negative.
**Step:** The graph changes at $x = 2$ and $x = 4$, so there are three pieces. From $0$ to $2$ the semicircle is above the axis, so it gives $+\tfrac{\pi}{2}$. From $2$ to $4$ it is below the axis, so it gives $-\tfrac{\pi}{2}$.
**Step:** From $4$ to $6$ the semicircle is above the axis, so it gives $+\tfrac{\pi}{2}$.
**Step:** Add: $\tfrac{\pi}{2} - \tfrac{\pi}{2} + \tfrac{\pi}{2} = \tfrac{\pi}{2}$.
**Step:** Check: the first two pieces cancel exactly, so only the last semicircle is left, which is $\tfrac{\pi}{2}$.

---

:: id=piecewise-definite-integrals-22 kp=piecewise-definite-integrals d=4 section=piecewise-definite-integrals-sec3
? ![Graph with a lower semicircle of radius 2 from x = -3 to 1 and a line from (1, 0) to (4, 3)](https://posh-nightingale-269.convex.site/dojo/figures/078598dadcfdb894.svg)

The graph of $y = f(x)$ above is a semicircle of radius $2$ followed by a line segment. Find $\displaystyle\int_{-1}^{4} f(x)\,dx$, in terms of $\pi$.

**Answer:** \frac{9}{2}-\pi

**Solution:**
**Step:** The integral is the signed area between the graph and the $x$-axis, but now the left limit $-1$ is not an end of the semicircle. The semicircle is centred at $x = -1$ (it runs from $-3$ to $1$), so $x = -1$ cuts it into two equal quarter circles. A quarter of a disk of radius $r$ has area $\tfrac14 \pi r^2$.
**Step:** Only the right half of the semicircle, from $-1$ to $1$, is in the interval. That is a quarter of a disk of radius $2$, lying below the axis, so it gives $-\tfrac14 \pi \cdot 2^2 = -\pi$.
**Step:** From $1$ to $4$ the region is a triangle above the axis with base $3$ and height $3$, so it gives $\tfrac12 \cdot 3 \cdot 3 = \tfrac92$.
**Step:** Add the two signed areas to get the whole integral: $\tfrac92 - \pi$.
**Step:** Check: this is the previous interval's total, $\tfrac92 - 2\pi$, with the left quarter circle, $-\pi$, removed, giving $\tfrac92 - 2\pi + \pi = \tfrac92 - \pi$.

---

:: id=piecewise-definite-integrals-23 kp=piecewise-definite-integrals d=4 section=piecewise-definite-integrals-sec3
? ![Graph with y = 2 from x = -2 to 1 (open dot at x = 1) and an upper semicircle of radius 2 from x = 1 to 5](https://posh-nightingale-269.convex.site/dojo/figures/6dce71a7860f9aeb.svg)

The graph of $y = f(x)$ above is a flat segment followed by a semicircle of radius $2$. Find $\displaystyle\int_{-1}^{3} f(x)\,dx$, in terms of $\pi$.

**Answer:** 4+\pi

**Solution:**
**Step:** The integral is the signed area between the graph and the $x$-axis over $[-1, 3]$ only. Cut where the graph changes, at $x = 1$. The semicircle runs from $1$ to $5$, so it is centred at $x = 3$, and the right limit $3$ cuts it into two equal quarter circles. A quarter of a disk of radius $r$ has area $\tfrac14 \pi r^2$.
**Step:** From $-1$ to $1$ the region under the flat segment is a rectangle $2$ wide and $2$ tall above the axis, so it gives $4$.
**Step:** From $1$ to $3$ only the left half of the semicircle is included, which is a quarter of a disk of radius $2$ above the axis, so it gives $\tfrac14 \pi \cdot 2^2 = \pi$.
**Step:** Add the two signed areas to get the whole integral: $4 + \pi$.
**Step:** Check: the full semicircle would give $2\pi$, and we took exactly half of it, which is $\pi$.

---

:: id=piecewise-definite-integrals-24 kp=piecewise-definite-integrals d=5 section=piecewise-definite-integrals-sec3
? ![Graph of three semicircles of radius 1 on 0 to 6: above the axis, below it, then above it](https://posh-nightingale-269.convex.site/dojo/figures/8314628c3c3765cc.svg)

The graph of $y = f(x)$ above is made of three semicircles of radius $1$. Find $\displaystyle\int_{1}^{6} f(x)\,dx$, in terms of $\pi$.

**Answer:** \frac{\pi}{4}

**Solution:**
**Step:** The integral is the signed area between the graph and the $x$-axis over $[1, 6]$. A semicircle of radius $1$ has area $\tfrac{\pi}{2}$, and a quarter of a disk of radius $1$ has area $\tfrac{\pi}{4}$. Above the axis counts as positive and below counts as negative.
**Step:** The first semicircle runs from $0$ to $2$ and is centred at $x = 1$, so the left limit $1$ cuts it in half. Only the right half is inside the interval. That is a quarter of a disk above the axis, so it gives $+\tfrac{\pi}{4}$.
**Step:** The second semicircle, from $2$ to $4$, lies entirely inside the interval and is below the axis, so it gives $-\tfrac{\pi}{2}$.
**Step:** The third semicircle, from $4$ to $6$, also lies entirely inside the interval and is above the axis, so it gives $+\tfrac{\pi}{2}$.
**Step:** Add: $\tfrac{\pi}{4} - \tfrac{\pi}{2} + \tfrac{\pi}{2} = \tfrac{\pi}{4}$.
**Step:** Check: the last two pieces cancel exactly, so only the quarter circle is left.

---

:: id=piecewise-definite-integrals-25 kp=piecewise-definite-integrals d=3 section=piecewise-definite-integrals-sec1
? The function $f$ is defined by

$$f(x) = \begin{cases} 3, & x < 1 \\ x^2 + 2, & x \ge 1. \end{cases}$$

Which of the following statements are true?

I. $\displaystyle\int_{-2}^{4} f(x)\,dx = \int_{-2}^{1} 3\,dx + \int_{1}^{4} (x^2 + 2)\,dx$.

II. $\displaystyle\int_{-2}^{4} f(x)\,dx = \int_{-2}^{4} 3\,dx + \int_{-2}^{4} (x^2 + 2)\,dx$.

III. The value of $\displaystyle\int_{1}^{4} f(x)\,dx$ does not depend on the formula that $f$ uses for $x < 1$.

1. I only
2. II only
3. I and III only
4. II and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** The rule for a piecewise function is to cut the interval at the break point that lies between the limits, and to integrate on each piece the formula that is valid there: $\int_a^b f\,dx = \int_a^c f\,dx + \int_c^b f\,dx$.
**Step:** Statement I: the break is at $x = 1$, between $-2$ and $4$. On $[-2, 1)$ the formula is $3$, and on $[1, 4]$ it is $x^2 + 2$. That is exactly what the statement writes, so I is **true**.
**Step:** Statement II: this integrates each formula over the **whole** interval $[-2, 4]$, even where it does not apply, and it also adds the two, which is not what $f$ does. The formula $x^2 + 2$ is only valid for $x \ge 1$, so II is **false**.
**Step:** Statement III: the interval $[1, 4]$ lies entirely at or to the right of the break, so only the formula $x^2 + 2$ is used there. What $f$ does left of $1$ is irrelevant, so III is **true**.
**Step:** Combine the verdicts: I and III are true and II is false, which is option 3.

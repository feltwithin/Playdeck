:: id=definite-integral-rules-01 kp=definite-integral-rules d=1 section=definite-integral-rules-sec1
? Evaluate $\displaystyle\int_0^2 6x^2\,dx$.

**Answer:** 16

**Solution:**
**Step:** The constant multiple rule says $\int_a^b k\,f(x)\,dx = k\int_a^b f(x)\,dx$ for a constant $k$. Here $k = 6$, so the integral equals $6\int_0^2 x^2\,dx$.
**Step:** The power rule gives the antiderivative $\dfrac{x^3}{3}$. Multiplying by the $6$ gives $2x^3$, because $6\cdot\dfrac13 = 2$.
**Step:** The fundamental theorem says to take the top limit minus the bottom limit: $2\cdot 2^3 - 2\cdot 0^3 = 16 - 0 = 16$. The curve is above the axis, so a positive answer is expected.

---

:: id=definite-integral-rules-02 kp=definite-integral-rules d=1 section=definite-integral-rules-sec1
? Evaluate $\displaystyle\int_1^3 4x\,dx$.

**Answer:** 16

**Solution:**
**Step:** The constant multiple rule says $\int_a^b k\,f(x)\,dx = k\int_a^b f(x)\,dx$. The constant is $4$ and $f(x) = x$, so the integral is $4\int_1^3 x\,dx$.
**Step:** The power rule gives $\dfrac{x^2}{2}$ for $x$, so the antiderivative with the constant is $4\cdot\dfrac{x^2}{2} = 2x^2$.
**Step:** Top minus bottom: $2\cdot 3^2 - 2\cdot 1^2 = 18 - 2 = 16$. As a check, the region is a trapezoid of width $2$ with parallel sides $4$ and $12$, whose area is $2\cdot\dfrac{4 + 12}{2} = 16$.

---

:: id=definite-integral-rules-03 kp=definite-integral-rules d=1 section=definite-integral-rules-sec1
? Evaluate $\displaystyle\int_0^1 10x^4\,dx$.

**Answer:** 2

**Solution:**
**Step:** Recall that a constant can be pulled out of a definite integral: $\int_a^b k\,f(x)\,dx = k\int_a^b f(x)\,dx$. So the integral is $10\int_0^1 x^4\,dx$.
**Step:** By the power rule, $\int x^4\,dx = \dfrac{x^5}{5}$. With the constant, the antiderivative is $10\cdot\dfrac{x^5}{5} = 2x^5$.
**Step:** Substitute the limits and subtract: $2\cdot 1^5 - 2\cdot 0^5 = 2 - 0 = 2$.

---

:: id=definite-integral-rules-04 kp=definite-integral-rules d=2 section=definite-integral-rules-sec1
? Evaluate $\displaystyle\int_{-2}^{1} 12x^3\,dx$.

**Answer:** -45

**Solution:**
**Step:** The constant multiple rule says $\int_a^b k\,f(x)\,dx = k\int_a^b f(x)\,dx$, so we factor out $12$ and integrate $x^3$ alone.
**Step:** The power rule gives $\dfrac{x^4}{4}$, so the antiderivative with the constant is $12\cdot\dfrac{x^4}{4} = 3x^4$.
**Step:** Top minus bottom, with parentheses around the negative limit: $3\cdot 1^4 - 3\cdot(-2)^4 = 3 - 3\cdot 16 = 3 - 48 = -45$.
**Step:** The sign is plausible. The function $x^3$ is negative on $[-2, 0]$ and that part is far larger than the positive part on $[0, 1]$, so the signed area is negative.

---

:: id=definite-integral-rules-05 kp=definite-integral-rules d=2 section=definite-integral-rules-sec1
? Evaluate $\displaystyle\int_0^4 3\sqrt{x}\,dx$.

**Answer:** 16

**Solution:**
**Step:** The constant multiple rule says $\int_a^b k\,f(x)\,dx = k\int_a^b f(x)\,dx$. The integral is $3\int_0^4 x^{1/2}\,dx$, after we write the root as a power.
**Step:** The power rule gives $\dfrac{x^{3/2}}{3/2} = \dfrac23 x^{3/2}$. With the constant $3$ the antiderivative is $3\cdot\dfrac23 x^{3/2} = 2x^{3/2}$.
**Step:** Evaluate in two stages, root first: $4^{3/2} = (\sqrt4)^3 = 8$. Then $2\cdot 8 - 2\cdot 0 = 16$.

---

:: id=definite-integral-rules-06 kp=definite-integral-rules d=3 section=definite-integral-rules-sec1
? Evaluate $\displaystyle\int_1^2 \frac{5}{x^3}\,dx$.

**Answer:** \frac{15}{8}

**Solution:**
**Step:** The integrand has a constant on top and a reciprocal power, so we rewrite it as $5x^{-3}$. The constant multiple rule $\int_a^b k\,f(x)\,dx = k\int_a^b f(x)\,dx$ lets us write the integral as $5\int_1^2 x^{-3}\,dx$.
**Step:** The power rule adds $1$ to the exponent: $-3 + 1 = -2$, and we divide by $-2$. So $\int x^{-3}\,dx = -\dfrac{x^{-2}}{2}$, and with the constant the antiderivative is $F(x) = -\dfrac{5}{2x^2}$.
**Step:** Substitute the limits: $F(2) = -\dfrac{5}{8}$ and $F(1) = -\dfrac52$.
**Step:** Subtract, top minus bottom: $-\dfrac58 - \left(-\dfrac52\right) = -\dfrac58 + \dfrac{20}{8} = \dfrac{15}{8}$.
**Step:** Check: $\dfrac5{x^3}$ is positive, so the area is positive. It falls from height $5$ to $\dfrac58$ across a width of $1$, so an area between $0.6$ and $5$ is expected, and $1.875$ fits.

---

:: id=definite-integral-rules-07 kp=definite-integral-rules d=1 section=definite-integral-rules-sec2
? Evaluate $\displaystyle\int_0^3 (x^2 + x)\,dx$.

**Answer:** \frac{27}{2}

**Solution:**
**Step:** The sum rule says $\int_a^b \big(f(x) + g(x)\big)\,dx = \int_a^b f(x)\,dx + \int_a^b g(x)\,dx$. So the integral splits into $\int_0^3 x^2\,dx + \int_0^3 x\,dx$.
**Step:** The first piece is $\dfrac{x^3}{3}\Big|_0^3 = \dfrac{27}{3} - 0 = 9$. The second is $\dfrac{x^2}{2}\Big|_0^3 = \dfrac92 - 0 = \dfrac92$.
**Step:** Add the two pieces: $9 + \dfrac92 = \dfrac{18}{2} + \dfrac92 = \dfrac{27}{2}$.

---

:: id=definite-integral-rules-08 kp=definite-integral-rules d=2 section=definite-integral-rules-sec2
? Which of the following statements are true?

I. $\displaystyle\int_0^9 (\sqrt{x} - 1)\,dx = \int_0^9 \sqrt{x}\,dx - \int_0^9 x\,dx$.

II. $\displaystyle\int_0^2 (x^3 - x)\,dx = \int_0^2 x^3\,dx - \int_0^2 x\,dx$.

III. $\displaystyle\int_0^2 (x^2 + x)\,dx = \int_0^2 x^2\,dx + \int_0^1 x\,dx$.

1. I only
2. II only
3. I and III only
4. II and III only
5. I, II and III

**Correct:** 2

**Solution:**
**Step:** The sum rule says $\int_a^b \big(f(x) \pm g(x)\big)\,dx = \int_a^b f(x)\,dx \pm \int_a^b g(x)\,dx$. Each piece keeps the same limits, and each piece is the function that was actually in the sum. We test every statement against that.
**Step:** Statement I: the function being subtracted is the constant $1$, but the right-hand side subtracts $x$ instead. The correct split ends with $\int_0^9 1\,dx$, so the statement is false.
**Step:** Statement II: the integrand $x^3 - x$ splits into $x^3$ and $x$, subtracted, and both integrals use the limits $0$ and $2$. This is exactly the rule, so it is true.
**Step:** Statement III: the first piece has the limits $0$ to $2$ but the second has $0$ to $1$. The sum rule needs the same limits on both pieces, so it is false.
**Step:** Only statement II is true, so the answer is "II only".

---

:: id=definite-integral-rules-09 kp=definite-integral-rules d=2 section=definite-integral-rules-sec2
? Evaluate $\displaystyle\int_0^2 (x^3 - x)\,dx$.

**Answer:** 2

**Solution:**
**Step:** The sum rule covers differences too: $\int_a^b (f - g)\,dx = \int_a^b f\,dx - \int_a^b g\,dx$. Here the integral is $\int_0^2 x^3\,dx - \int_0^2 x\,dx$.
**Step:** The first piece is $\dfrac{x^4}{4}\Big|_0^2 = \dfrac{16}{4} - 0 = 4$. The second is $\dfrac{x^2}{2}\Big|_0^2 = \dfrac42 - 0 = 2$.
**Step:** Subtract the second from the first: $4 - 2 = 2$. The integrand is negative on $(0, 1)$ and positive on $(1, 2)$, and the positive part is bigger, so a small positive answer is reasonable.

---

:: id=definite-integral-rules-10 kp=definite-integral-rules d=3 section=definite-integral-rules-sec2
? Evaluate $\displaystyle\int_1^4 (\sqrt{x} + x)\,dx$.

**Answer:** \frac{73}{6}

**Solution:**
**Step:** The sum rule says $\int_a^b (f + g)\,dx = \int_a^b f\,dx + \int_a^b g\,dx$. We split into $\int_1^4 x^{1/2}\,dx$ and $\int_1^4 x\,dx$ after writing the root as a power.
**Step:** For the root, the power rule gives $\dfrac{x^{3/2}}{3/2} = \dfrac23 x^{3/2}$. Then $\dfrac23\left(4^{3/2} - 1^{3/2}\right) = \dfrac23(8 - 1) = \dfrac{14}{3}$.
**Step:** For the second piece, $\dfrac{x^2}{2}\Big|_1^4 = \dfrac{16 - 1}{2} = \dfrac{15}{2}$.
**Step:** Add with a common denominator: $\dfrac{14}{3} + \dfrac{15}{2} = \dfrac{28}{6} + \dfrac{45}{6} = \dfrac{73}{6}$.
**Step:** Check: both terms are positive on $[1, 4]$, and the sum grows from $2$ to $6$ across a width of $3$, so an area between $6$ and $18$ is expected. $\dfrac{73}{6} \approx 12.2$ fits.

---

:: id=definite-integral-rules-11 kp=definite-integral-rules d=3 section=definite-integral-rules-sec2
? Evaluate $\displaystyle\int_{-1}^{3} (x^2 - x^3)\,dx$.

**Answer:** -\frac{32}{3}

**Solution:**
**Step:** The sum rule for a difference is $\int_a^b (f - g)\,dx = \int_a^b f\,dx - \int_a^b g\,dx$, so the integral is $\int_{-1}^{3} x^2\,dx - \int_{-1}^{3} x^3\,dx$.
**Step:** The first piece: $\dfrac{x^3}{3}\Big|_{-1}^{3} = \dfrac{27}{3} - \dfrac{(-1)^3}{3} = 9 + \dfrac13 = \dfrac{28}{3}$.
**Step:** The second piece: $\dfrac{x^4}{4}\Big|_{-1}^{3} = \dfrac{81}{4} - \dfrac{1}{4} = 20$.
**Step:** Subtract: $\dfrac{28}{3} - 20 = \dfrac{28}{3} - \dfrac{60}{3} = -\dfrac{32}{3}$.
**Step:** Check: for $x > 1$ the term $x^3$ beats $x^2$, so the integrand is negative on most of the interval, and a negative total is expected.

---

:: id=definite-integral-rules-12 kp=definite-integral-rules d=3 section=definite-integral-rules-sec2
? Evaluate $\displaystyle\int_{-2}^{-1} (x^3 + x^2)\,dx$.

**Answer:** -\frac{17}{12}

**Solution:**
**Step:** The sum rule says $\int_a^b (f + g)\,dx = \int_a^b f\,dx + \int_a^b g\,dx$. Both limits are negative, so we keep parentheses around every substituted value.
**Step:** The first piece is $\dfrac{x^4}{4}\Big|_{-2}^{-1} = \dfrac{1}{4} - \dfrac{16}{4} = -\dfrac{15}{4}$.
**Step:** The second piece is $\dfrac{x^3}{3}\Big|_{-2}^{-1} = \dfrac{-1}{3} - \dfrac{-8}{3} = \dfrac73$.
**Step:** Add: $-\dfrac{15}{4} + \dfrac73 = -\dfrac{45}{12} + \dfrac{28}{12} = -\dfrac{17}{12}$.
**Step:** Check: on $[-2, -1]$ we have $x^3 < 0$ and $x^2 > 0$, with $|x^3| = |x|\,x^2 \ge x^2$. So the integrand is negative, and so is the area.

---

:: id=definite-integral-rules-13 kp=definite-integral-rules d=1 section=definite-integral-rules-sec3
? Evaluate $\displaystyle\int_0^2 (3x^2 + 4x)\,dx$.

**Answer:** 16

**Solution:**
**Step:** Combine both rules: split at the plus sign and factor out each constant, $\int_a^b (c\,f + k\,g)\,dx = c\int_a^b f\,dx + k\int_a^b g\,dx$. Here the integral is $3\int_0^2 x^2\,dx + 4\int_0^2 x\,dx$.
**Step:** The antiderivatives with the constants are $3\cdot\dfrac{x^3}{3} = x^3$ and $4\cdot\dfrac{x^2}{2} = 2x^2$.
**Step:** Top minus bottom: $x^3\Big|_0^2 = 8$ and $2x^2\Big|_0^2 = 8$. The total is $8 + 8 = 16$.

---

:: id=definite-integral-rules-14 kp=definite-integral-rules d=1 section=definite-integral-rules-sec3
? Evaluate $\displaystyle\int_0^1 (4t^3 - 6t)\,dt$.

**Answer:** -2

**Solution:**
**Step:** The letter $t$ is just the variable, and the rules work the same. Split the difference and factor the constants: $4\int_0^1 t^3\,dt - 6\int_0^1 t\,dt$.
**Step:** With the constants, the antiderivatives are $4\cdot\dfrac{t^4}{4} = t^4$ and $6\cdot\dfrac{t^2}{2} = 3t^2$.
**Step:** Top minus bottom for each: $t^4\Big|_0^1 = 1$ and $3t^2\Big|_0^1 = 3$. Subtract: $1 - 3 = -2$.

---

:: id=definite-integral-rules-15 kp=definite-integral-rules d=2 section=definite-integral-rules-sec3
? Evaluate $\displaystyle\int_{-2}^{1} (3x^2 - 4)\,dx$.

**Answer:** -3

**Solution:**
**Step:** Split the difference and factor out the constants: $3\int_{-2}^{1} x^2\,dx - 4\int_{-2}^{1} 1\,dx$. A constant term integrates to that constant times $x$.
**Step:** The antiderivatives are $3\cdot\dfrac{x^3}{3} = x^3$ and $4x$. So the integral is $x^3\Big|_{-2}^{1} - 4x\Big|_{-2}^{1}$.
**Step:** Evaluate each: $1^3 - (-2)^3 = 1 + 8 = 9$ and $4\big(1 - (-2)\big) = 12$.
**Step:** Subtract: $9 - 12 = -3$. The integrand is $3x^2 - 4$, which is negative near $0$ and positive near the ends, so a small negative answer is reasonable.

---

:: id=definite-integral-rules-16 kp=definite-integral-rules d=2 section=definite-integral-rules-sec3
? Evaluate $\displaystyle\int_{-1}^{2} (x^3 - 2x)\,dx$.

**Answer:** \frac{3}{4}

**Solution:**
**Step:** Split the difference and factor the constant $2$ out of the second piece: $\int_{-1}^{2} x^3\,dx - 2\int_{-1}^{2} x\,dx$.
**Step:** The antiderivatives are $\dfrac{x^4}{4}$ and $2\cdot\dfrac{x^2}{2} = x^2$.
**Step:** For the first piece, $\dfrac{x^4}{4}\Big|_{-1}^{2} = \dfrac{16}{4} - \dfrac14 = \dfrac{15}{4}$. For the second, $x^2\Big|_{-1}^{2} = 4 - 1 = 3$.
**Step:** Subtract: $\dfrac{15}{4} - 3 = \dfrac{15}{4} - \dfrac{12}{4} = \dfrac34$.

---

:: id=definite-integral-rules-17 kp=definite-integral-rules d=3 section=definite-integral-rules-sec3
? Evaluate $\displaystyle\int_{-2}^{3} (2x^3 - 3x^2 + 5)\,dx$.

**Answer:** \frac{45}{2}

**Solution:**
**Step:** The sum rule extends to three terms. Split at each sign and factor the constants: $2\int x^3\,dx - 3\int x^2\,dx + 5\int 1\,dx$, all over $[-2, 3]$.
**Step:** The antiderivatives with the constants are $2\cdot\dfrac{x^4}{4} = \dfrac{x^4}{2}$, then $3\cdot\dfrac{x^3}{3} = x^3$, and $5x$. Together, $F(x) = \dfrac{x^4}{2} - x^3 + 5x$.
**Step:** Top limit: $F(3) = \dfrac{81}{2} - 27 + 15 = \dfrac{81}{2} - 12 = \dfrac{57}{2}$.
**Step:** Bottom limit: $F(-2) = \dfrac{16}{2} - (-8) + (-10) = 8 + 8 - 10 = 6$.
**Step:** Subtract: $\dfrac{57}{2} - 6 = \dfrac{57}{2} - \dfrac{12}{2} = \dfrac{45}{2}$.
**Step:** Check: the $5$ alone adds a rectangle of area $5\cdot 5 = 25$, and $2x^3 - 3x^2$ is large and positive near $x = 3$, so a total near $22$ is believable.

---

:: id=definite-integral-rules-18 kp=definite-integral-rules d=4 section=definite-integral-rules-sec3
? Evaluate $\displaystyle\int_{-2}^{4} \left(\frac{x^2}{6} - \frac{x}{4}\right)dx$.

**Answer:** \frac{5}{2}

**Solution:**
**Step:** The constants here are fractions: $\dfrac{x^2}{6} = \dfrac16 x^2$ and $\dfrac{x}{4} = \dfrac14 x$. The rules do not care. Split the difference and factor: $\dfrac16\int_{-2}^{4} x^2\,dx - \dfrac14\int_{-2}^{4} x\,dx$.
**Step:** The antiderivatives with the constants are $\dfrac16\cdot\dfrac{x^3}{3} = \dfrac{x^3}{18}$ and $\dfrac14\cdot\dfrac{x^2}{2} = \dfrac{x^2}{8}$. So $F(x) = \dfrac{x^3}{18} - \dfrac{x^2}{8}$.
**Step:** Top limit: $F(4) = \dfrac{64}{18} - \dfrac{16}{8} = \dfrac{32}{9} - 2 = \dfrac{14}{9}$.
**Step:** Bottom limit: $F(-2) = \dfrac{-8}{18} - \dfrac48 = -\dfrac49 - \dfrac12 = -\dfrac{8}{18} - \dfrac{9}{18} = -\dfrac{17}{18}$.
**Step:** Subtract: $\dfrac{14}{9} - \left(-\dfrac{17}{18}\right) = \dfrac{28}{18} + \dfrac{17}{18} = \dfrac{45}{18} = \dfrac52$.
**Step:** Check: the $x^2$ term is non-negative and the $x$ term changes sign. Over the longer positive side the first term dominates, so a small positive total is reasonable.

---

:: id=definite-integral-rules-19 kp=definite-integral-rules d=2 section=definite-integral-rules-sec4
? Evaluate $\displaystyle\int_1^4 \left(\frac{3}{x^2} + x\right)dx$.

**Answer:** \frac{39}{4}

**Solution:**
**Step:** Rewrite the reciprocal as a power, $\dfrac3{x^2} = 3x^{-2}$, then split and factor: $3\int_1^4 x^{-2}\,dx + \int_1^4 x\,dx$.
**Step:** The power rule gives $\dfrac{x^{-1}}{-1} = -\dfrac1x$ for the first, so with the $3$ it is $-\dfrac3x$. The second antiderivative is $\dfrac{x^2}{2}$.
**Step:** The first piece: $-\dfrac3x\Big|_1^4 = -\dfrac34 - (-3) = \dfrac94$. The second: $\dfrac{16 - 1}{2} = \dfrac{15}{2}$.
**Step:** Add: $\dfrac94 + \dfrac{15}{2} = \dfrac94 + \dfrac{30}{4} = \dfrac{39}{4}$.

---

:: id=definite-integral-rules-20 kp=definite-integral-rules d=3 section=definite-integral-rules-sec4
? Evaluate $\displaystyle\int_1^8 \left(\frac{3}{\sqrt[3]{x^2}} + x\right)dx$.

**Answer:** \frac{81}{2}

**Solution:**
**Step:** Rewrite $\dfrac{3}{\sqrt[3]{x^2}} = 3x^{-2/3}$, then split and factor out the $3$: $3\int_1^8 x^{-2/3}\,dx + \int_1^8 x\,dx$.
**Step:** The power rule adds $1$ to the exponent: $-\dfrac23 + 1 = \dfrac13$. Dividing by $\dfrac13$ multiplies by $3$, so $\int x^{-2/3}\,dx = 3x^{1/3}$, and with the constant the antiderivative is $9x^{1/3}$.
**Step:** The first piece: $9\left(8^{1/3} - 1^{1/3}\right) = 9(2 - 1) = 9$. The second piece: $\dfrac{x^2}{2}\Big|_1^8 = \dfrac{64 - 1}{2} = \dfrac{63}{2}$.
**Step:** Add: $9 + \dfrac{63}{2} = \dfrac{18}{2} + \dfrac{63}{2} = \dfrac{81}{2}$.
**Step:** Check: both terms are positive, so the area is positive. The $x$ term alone gives $31.5$, and the other term adds a smaller positive amount, which matches $40.5$.

---

:: id=definite-integral-rules-21 kp=definite-integral-rules d=3 section=definite-integral-rules-sec4
? Evaluate $\displaystyle\int_1^{16} \left(\frac{8}{\sqrt[4]{x^3}} + \frac{x}{8}\right)dx$.

**Answer:** \frac{767}{16}

**Solution:**
**Step:** Rewrite $\dfrac{8}{\sqrt[4]{x^3}} = 8x^{-3/4}$ and $\dfrac{x}{8} = \dfrac18 x$. Split and factor: $8\int_1^{16} x^{-3/4}\,dx + \dfrac18\int_1^{16} x\,dx$.
**Step:** For the first, the new exponent is $-\dfrac34 + 1 = \dfrac14$, and dividing by $\dfrac14$ gives $4x^{1/4}$. With the $8$, the antiderivative is $32x^{1/4}$.
**Step:** For the second, $\dfrac18\cdot\dfrac{x^2}{2} = \dfrac{x^2}{16}$.
**Step:** The first piece: $32\left(16^{1/4} - 1\right) = 32(2 - 1) = 32$. The second piece: $\dfrac{16^2 - 1}{16} = \dfrac{255}{16}$.
**Step:** Add: $32 + \dfrac{255}{16} = \dfrac{512}{16} + \dfrac{255}{16} = \dfrac{767}{16}$.
**Step:** Check: both terms are positive. The second term is a triangle-like area of about $16$ and the first falls from $8$ to $1$ over a width of $15$, so a total near $48$ is plausible.

---

:: id=definite-integral-rules-22 kp=definite-integral-rules d=4 section=definite-integral-rules-sec4
? Evaluate $\displaystyle\int_{1/4}^{4} \left(\frac{2}{x^2} - \sqrt{x}\right)dx$.

**Answer:** \frac{9}{4}

**Solution:**
**Step:** Rewrite both terms as powers: $\dfrac{2}{x^2} = 2x^{-2}$ and $\sqrt{x} = x^{1/2}$. Split and factor: $2\int_{1/4}^{4} x^{-2}\,dx - \int_{1/4}^{4} x^{1/2}\,dx$.
**Step:** The antiderivatives are $2\cdot\dfrac{x^{-1}}{-1} = -\dfrac2x$ and $\dfrac23 x^{3/2}$. So $F(x) = -\dfrac2x - \dfrac23 x^{3/2}$.
**Step:** Top limit: $F(4) = -\dfrac12 - \dfrac23\cdot 8 = -\dfrac12 - \dfrac{16}{3} = -\dfrac{3}{6} - \dfrac{32}{6} = -\dfrac{35}{6}$.
**Step:** Bottom limit: $\dfrac{2}{1/4} = 8$ and $\left(\tfrac14\right)^{3/2} = \left(\tfrac12\right)^3 = \dfrac18$, so $F\!\left(\tfrac14\right) = -8 - \dfrac23\cdot\dfrac18 = -8 - \dfrac1{12} = -\dfrac{97}{12}$.
**Step:** Subtract: $-\dfrac{35}{6} + \dfrac{97}{12} = -\dfrac{70}{12} + \dfrac{97}{12} = \dfrac{27}{12} = \dfrac94$.
**Step:** Check: near the left end $\dfrac2{x^2}$ is huge (height $32$), so the first term dominates there and makes the total positive, which matches $2.25$.

---

:: id=definite-integral-rules-23 kp=definite-integral-rules d=4 section=definite-integral-rules-sec4
? Evaluate $\displaystyle\int_1^4 \left(\frac{6}{x\sqrt{x}} - \frac{1}{x^2}\right)dx$.

**Answer:** \frac{21}{4}

**Solution:**
**Step:** First combine the denominator: $x\sqrt{x} = x^{3/2}$, so $\dfrac{6}{x\sqrt{x}} = 6x^{-3/2}$, and $\dfrac1{x^2} = x^{-2}$. Split and factor: $6\int_1^4 x^{-3/2}\,dx - \int_1^4 x^{-2}\,dx$.
**Step:** For the first, the new exponent is $-\dfrac32 + 1 = -\dfrac12$, and dividing by it gives $-2x^{-1/2}$. With the $6$ the antiderivative is $-12x^{-1/2}$. For the second, the antiderivative is $-x^{-1}$.
**Step:** The first piece: $-12x^{-1/2}\Big|_1^4 = -\dfrac{12}{2} - (-12) = -6 + 12 = 6$.
**Step:** The second piece: $-\dfrac1x\Big|_1^4 = -\dfrac14 - (-1) = \dfrac34$. It is subtracted, so the total is $6 - \dfrac34 = \dfrac{21}{4}$.
**Step:** Check: the integrand is $\dfrac{6}{x^{3/2}} - \dfrac1{x^2}$, which is positive on $[1, 4]$ (at $x = 4$ it is $\dfrac34 - \dfrac1{16}$). So a positive total is expected.

---

:: id=definite-integral-rules-24 kp=definite-integral-rules d=4 section=definite-integral-rules-sec4
? Evaluate $\displaystyle\int_1^{16} \left(\frac{3}{\sqrt{x}} - \frac{2}{\sqrt[4]{x}}\right)dx$.

**Answer:** -\frac{2}{3}

**Solution:**
**Step:** Rewrite both terms as powers: $\dfrac{3}{\sqrt{x}} = 3x^{-1/2}$ and $\dfrac{2}{\sqrt[4]{x}} = 2x^{-1/4}$. Split and factor: $3\int_1^{16} x^{-1/2}\,dx - 2\int_1^{16} x^{-1/4}\,dx$.
**Step:** For the first, the new exponent is $\dfrac12$, so the antiderivative is $3\cdot 2x^{1/2} = 6\sqrt{x}$. For the second, the new exponent is $\dfrac34$, and dividing by it gives $\dfrac43 x^{3/4}$, so with the $2$ it is $\dfrac83 x^{3/4}$.
**Step:** The first piece: $6\left(\sqrt{16} - \sqrt{1}\right) = 6(4 - 1) = 18$.
**Step:** The second piece: $16^{3/4} = (\sqrt[4]{16})^3 = 8$, so $\dfrac83(8 - 1) = \dfrac{56}{3}$.
**Step:** Subtract: $18 - \dfrac{56}{3} = \dfrac{54}{3} - \dfrac{56}{3} = -\dfrac23$.
**Step:** Check: at $x = 1$ the integrand is $3 - 2 = 1 > 0$, but at $x = 16$ it is $\dfrac34 - 1 < 0$. The two parts nearly cancel, which matches a small answer.

---

:: id=definite-integral-rules-25 kp=definite-integral-rules d=5 section=definite-integral-rules-sec4
? Evaluate $\displaystyle\int_{1/8}^{8} \left(\frac{4}{x^{4/3}} - \frac{6}{\sqrt[3]{x}}\right)dx$.

**Answer:** -\frac{63}{4}

**Solution:**
**Step:** The integral of a difference splits into two integrals, and constants factor out: $\int_a^b (c\,f - k\,g)\,dx = c\int_a^b f\,dx - k\int_a^b g\,dx$. Writing both terms as powers gives $4x^{-4/3}$ and $6x^{-1/3}$, so we need $4\int x^{-4/3}\,dx - 6\int x^{-1/3}\,dx$ over $\left[\tfrac18, 8\right]$.
**Step:** For $x^{-4/3}$ the new exponent is $-\dfrac43 + 1 = -\dfrac13$, and dividing by it gives $-3x^{-1/3}$. With the $4$ the antiderivative is $-12x^{-1/3}$.
**Step:** For $x^{-1/3}$ the new exponent is $\dfrac23$, and dividing by it gives $\dfrac32 x^{2/3}$. With the $6$ the antiderivative is $9x^{2/3}$, which will be subtracted.
**Step:** The first piece: $8^{-1/3} = \dfrac12$ and $\left(\tfrac18\right)^{-1/3} = 2$, so $-12\left(\dfrac12 - 2\right) = -12\left(-\dfrac32\right) = 18$.
**Step:** The second piece: $8^{2/3} = 4$ and $\left(\tfrac18\right)^{2/3} = \dfrac14$, so $9\left(4 - \dfrac14\right) = 9\cdot\dfrac{15}{4} = \dfrac{135}{4}$.
**Step:** Subtract: $18 - \dfrac{135}{4} = \dfrac{72}{4} - \dfrac{135}{4} = -\dfrac{63}{4}$.
**Step:** Check: near $x = \tfrac18$ the first term is $4\cdot 16 = 64$, which is huge, but the interval is narrow there. Across most of $[1, 8]$ the second term wins, and the first piece's area ($18$) is smaller than the second's ($33.75$), so a negative total is consistent.

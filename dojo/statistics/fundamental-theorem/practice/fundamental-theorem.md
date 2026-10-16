:: id=fundamental-theorem-01 kp=fundamental-theorem d=1 section=fundamental-theorem-sec1
? Evaluate $\displaystyle\int_0^3 x^2\,dx$.

**Answer:** 9

**Solution:**
**Step:** The fundamental theorem of calculus says $\int_a^b f(x)\,dx = F(b) - F(a)$, where $F$ is any antiderivative of $f$. For $f(x) = x^2$ the power rule $\int x^n\,dx = \dfrac{x^{n+1}}{n+1}$ gives $F(x) = \dfrac{x^3}{3}$.
**Step:** Substitute the upper limit $b = 3$: $F(3) = \dfrac{27}{3} = 9$. Substitute the lower limit $a = 0$: $F(0) = 0$.
**Step:** Subtract, top minus bottom: $9 - 0 = 9$. The curve $y = x^2$ lies above the axis, so a positive answer is expected.

---

:: id=fundamental-theorem-02 kp=fundamental-theorem d=1 section=fundamental-theorem-sec1
? Evaluate $\displaystyle\int_0^2 x^3\,dx$.

**Answer:** 4

**Solution:**
**Step:** The theorem says $\int_a^b f(x)\,dx = F(b) - F(a)$ with $F' = f$. By the power rule, an antiderivative of $x^3$ is $F(x) = \dfrac{x^4}{4}$. We omit $+C$ because it cancels in the subtraction.
**Step:** Substitute the limits: $F(2) = \dfrac{16}{4} = 4$ and $F(0) = 0$.
**Step:** Subtract: $F(2) - F(0) = 4 - 0 = 4$. The curve $y = x^3$ is above the axis on $[0, 2]$, so a positive area is right.

---

:: id=fundamental-theorem-03 kp=fundamental-theorem d=1 section=fundamental-theorem-sec1
? Evaluate $\displaystyle\int_1^3 x\,dx$.

**Answer:** 4

**Solution:**
**Step:** The theorem says $\int_a^b f(x)\,dx = F(b) - F(a)$. Since $x = x^1$, the power rule $\int x^n\,dx = \dfrac{x^{n+1}}{n+1}$ gives $F(x) = \dfrac{x^2}{2}$.
**Step:** The upper limit gives $F(3) = \dfrac92$ and the lower limit gives $F(1) = \dfrac12$.
**Step:** Subtract: $\dfrac92 - \dfrac12 = \dfrac82 = 4$. As a check, the region is a trapezoid of width $2$ with parallel sides $1$ and $3$, whose area is $2\cdot\dfrac{1+3}{2} = 4$.

---

:: id=fundamental-theorem-04 kp=fundamental-theorem d=1 section=fundamental-theorem-sec1
? Evaluate $\displaystyle\int_{-1}^{1} x^5\,dx$.

**Answer:** 0

**Solution:**
**Step:** The theorem says $\int_a^b f(x)\,dx = F(b) - F(a)$. By the power rule, $x^5$ has the antiderivative $F(x) = \dfrac{x^6}{6}$.
**Step:** Substitute the limits, using parentheses for the negative one: $F(1) = \dfrac16$ and $F(-1) = \dfrac{(-1)^6}{6} = \dfrac16$, because an even power of $-1$ is $1$.
**Step:** Subtract: $\dfrac16 - \dfrac16 = 0$. This makes sense: $x^5$ is an odd function, so the area to the left of the axis is the negative of the area to the right, and they cancel.

---

:: id=fundamental-theorem-05 kp=fundamental-theorem d=2 section=fundamental-theorem-sec1
? Evaluate $\displaystyle\int_{-3}^{2} x^2\,dx$.

**Answer:** \frac{35}{3}

**Solution:**
**Step:** The theorem says $\int_a^b f(x)\,dx = F(b) - F(a)$. For $x^2$ the power rule gives $F(x) = \dfrac{x^3}{3}$. Here the limits are $a = -3$ and $b = 2$.
**Step:** The upper limit gives $F(2) = \dfrac83$. The lower limit gives $F(-3) = \dfrac{(-3)^3}{3} = \dfrac{-27}{3} = -9$, since an odd power keeps the minus sign.
**Step:** Subtract, keeping the minus sign of the subtraction: $\dfrac83 - (-9) = \dfrac83 + 9 = \dfrac{8 + 27}{3} = \dfrac{35}{3}$.
**Step:** The curve $y = x^2$ is never negative, so the area must be positive. The answer $\dfrac{35}{3} \approx 11.7$ fits.

---

:: id=fundamental-theorem-06 kp=fundamental-theorem d=3 section=fundamental-theorem-sec1
? Evaluate $\displaystyle\int_{-2}^{3} x^3\,dx$.

**Answer:** \frac{65}{4}

**Solution:**
**Step:** The theorem says $\int_a^b f(x)\,dx = F(b) - F(a)$ where $F' = f$. The power rule gives $F(x) = \dfrac{x^4}{4}$ for $f(x) = x^3$.
**Step:** The upper limit $b = 3$ gives $F(3) = \dfrac{81}{4}$. The lower limit $a = -2$ gives $F(-2) = \dfrac{(-2)^4}{4} = \dfrac{16}{4} = 4$, because an even power removes the sign.
**Step:** Subtract: $\dfrac{81}{4} - 4 = \dfrac{81}{4} - \dfrac{16}{4} = \dfrac{65}{4}$.
**Step:** Check the sign with the picture. Over $[-2, 0]$ the curve is below the axis (area $-4$). Over $[0, 3]$ it is above (area $\dfrac{81}{4}$). The positive part is larger, so the total is positive. Do not answer $0$ here: the limits are not symmetric, so the two parts do not cancel.

---

:: id=fundamental-theorem-07 kp=fundamental-theorem d=2 section=fundamental-theorem-sec1
? Evaluate $\displaystyle\int_{-3}^{0} x^3\,dx$.

**Answer:** -\frac{81}{4}

**Solution:**
**Step:** The theorem says $\int_a^b f(x)\,dx = F(b) - F(a)$. For $x^3$ the power rule gives $F(x) = \dfrac{x^4}{4}$.
**Step:** The upper limit gives $F(0) = 0$. The lower limit gives $F(-3) = \dfrac{(-3)^4}{4} = \dfrac{81}{4}$.
**Step:** Subtract: $0 - \dfrac{81}{4} = -\dfrac{81}{4}$. The answer is negative, and that is correct: on $[-3, 0]$ the curve $y = x^3$ lies below the $x$-axis, and area below the axis counts as negative.

---

:: id=fundamental-theorem-08 kp=fundamental-theorem d=2 section=fundamental-theorem-sec1
? Which of the following statements are true?

I. $\displaystyle\int_{-3}^{3} x^3\,dx = 0$.

II. $\displaystyle\int_{-3}^{3} x^2\,dx = 0$.

III. $\displaystyle\int_{0}^{2} x\,dx = 2$.

1. I only
2. I and II only
3. I and III only
4. II and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** The theorem says $\int_a^b f(x)\,dx = F(b) - F(a)$, and the power rule gives antiderivatives of powers. We evaluate each statement with it.
**Step:** Statement I: $F(x) = \dfrac{x^4}{4}$, so $F(3) - F(-3) = \dfrac{81}{4} - \dfrac{81}{4} = 0$. True. (An odd function over symmetric limits cancels.)
**Step:** Statement II: $F(x) = \dfrac{x^3}{3}$, so $F(3) - F(-3) = 9 - (-9) = 18$. False. The function $x^2$ is even and never negative, so both halves add up and the area cannot be $0$.
**Step:** Statement III: $F(x) = \dfrac{x^2}{2}$, so $F(2) - F(0) = 2 - 0 = 2$. True.
**Step:** Statements I and III are true and II is false, so the answer is "I and III only".

---

:: id=fundamental-theorem-09 kp=fundamental-theorem d=3 section=fundamental-theorem-sec1
? Evaluate $\displaystyle\int_{-6}^{-2} x^3\,dx$.

**Answer:** -320

**Solution:**
**Step:** The theorem says $\int_a^b f(x)\,dx = F(b) - F(a)$ where $F' = f$. The power rule gives $F(x) = \dfrac{x^4}{4}$ for $f(x) = x^3$. Both limits are negative here, so every substitution needs parentheses.
**Step:** The upper limit $b = -2$ gives $F(-2) = \dfrac{(-2)^4}{4} = \dfrac{16}{4} = 4$.
**Step:** The lower limit $a = -6$ gives $F(-6) = \dfrac{(-6)^4}{4} = \dfrac{1296}{4} = 324$.
**Step:** Subtract: $4 - 324 = -320$.
**Step:** Check the sign. On $[-6, -2]$ the curve $y = x^3$ is below the axis, so the signed area must be negative. The answer $-320$ agrees. A common slip is to forget that an even power makes $(-6)^4$ positive.

---

:: id=fundamental-theorem-10 kp=fundamental-theorem d=3 section=fundamental-theorem-sec1
? Evaluate $\displaystyle\int_{-2}^{2} x^4\,dx$.

**Answer:** \frac{64}{5}

**Solution:**
**Step:** The theorem says $\int_a^b f(x)\,dx = F(b) - F(a)$. The power rule gives $F(x) = \dfrac{x^5}{5}$ for $f(x) = x^4$.
**Step:** The upper limit gives $F(2) = \dfrac{32}{5}$. The lower limit gives $F(-2) = \dfrac{(-2)^5}{5} = -\dfrac{32}{5}$, because an odd power keeps the minus sign.
**Step:** Subtract: $\dfrac{32}{5} - \left(-\dfrac{32}{5}\right) = \dfrac{32}{5} + \dfrac{32}{5} = \dfrac{64}{5}$.
**Step:** Check against the picture. $x^4$ is even and never negative, so the area is positive, and it is twice the area over $[0, 2]$, which is $\dfrac{32}{5}$. Doubling gives $\dfrac{64}{5}$, as found.

---

:: id=fundamental-theorem-11 kp=fundamental-theorem d=1 section=fundamental-theorem-sec2
? Evaluate $\displaystyle\int_1^4 \frac{1}{x^2}\,dx$.

**Answer:** \frac{3}{4}

**Solution:**
**Step:** The theorem says $\int_a^b f(x)\,dx = F(b) - F(a)$. The power rule needs a power of $x$, so rewrite $\dfrac1{x^2} = x^{-2}$. Then $F(x) = \dfrac{x^{-1}}{-1} = -\dfrac1x$.
**Step:** The upper limit gives $F(4) = -\dfrac14$ and the lower limit gives $F(1) = -1$.
**Step:** Subtract: $-\dfrac14 - (-1) = -\dfrac14 + 1 = \dfrac34$. The curve is above the axis, so a positive answer is expected.

---

:: id=fundamental-theorem-12 kp=fundamental-theorem d=2 section=fundamental-theorem-sec2
? Evaluate $\displaystyle\int_1^3 \frac{1}{x^3}\,dx$.

**Answer:** \frac{4}{9}

**Solution:**
**Step:** The theorem says $\int_a^b f(x)\,dx = F(b) - F(a)$. Rewrite $\dfrac1{x^3} = x^{-3}$. The power rule adds $1$ to the exponent, giving $-2$, and divides by it: $F(x) = \dfrac{x^{-2}}{-2} = -\dfrac{1}{2x^2}$.
**Step:** The upper limit gives $F(3) = -\dfrac{1}{18}$ and the lower limit gives $F(1) = -\dfrac12$.
**Step:** Subtract: $-\dfrac1{18} - \left(-\dfrac12\right) = -\dfrac1{18} + \dfrac9{18} = \dfrac{8}{18} = \dfrac49$.

---

:: id=fundamental-theorem-13 kp=fundamental-theorem d=2 section=fundamental-theorem-sec2
? Evaluate $\displaystyle\int_{1/2}^{1} \frac{1}{x^3}\,dx$.

**Answer:** \frac{3}{2}

**Solution:**
**Step:** The theorem says $\int_a^b f(x)\,dx = F(b) - F(a)$. Rewrite $\dfrac1{x^3} = x^{-3}$, so $F(x) = \dfrac{x^{-2}}{-2} = -\dfrac{1}{2x^2}$.
**Step:** The upper limit gives $F(1) = -\dfrac12$. The lower limit is a fraction: $F\!\left(\tfrac12\right) = -\dfrac{1}{2\cdot\frac14} = -2$.
**Step:** Subtract: $-\dfrac12 - (-2) = -\dfrac12 + 2 = \dfrac32$. The answer is positive, as it must be for a curve above the axis.

---

:: id=fundamental-theorem-14 kp=fundamental-theorem d=3 section=fundamental-theorem-sec2
? Evaluate $\displaystyle\int_1^2 \frac{1}{x^5}\,dx$.

**Answer:** \frac{15}{64}

**Solution:**
**Step:** The theorem says $\int_a^b f(x)\,dx = F(b) - F(a)$. Rewrite $\dfrac1{x^5} = x^{-5}$. The new exponent is $-5 + 1 = -4$, so $F(x) = \dfrac{x^{-4}}{-4} = -\dfrac{1}{4x^4}$.
**Step:** The upper limit gives $F(2) = -\dfrac{1}{4\cdot 16} = -\dfrac1{64}$.
**Step:** The lower limit gives $F(1) = -\dfrac14 = -\dfrac{16}{64}$.
**Step:** Subtract: $-\dfrac1{64} - \left(-\dfrac{16}{64}\right) = \dfrac{15}{64}$.
**Step:** Check: the curve is positive and drops from $1$ to $\dfrac1{32}$ over a width of $1$, so an area well below $1$ is plausible, and $\dfrac{15}{64} \approx 0.23$ fits.

---

:: id=fundamental-theorem-15 kp=fundamental-theorem d=3 section=fundamental-theorem-sec2
? Evaluate $\displaystyle\int_{1/3}^{1} \frac{1}{x^4}\,dx$.

**Answer:** \frac{26}{3}

**Solution:**
**Step:** The theorem says $\int_a^b f(x)\,dx = F(b) - F(a)$. Rewrite $\dfrac1{x^4} = x^{-4}$, so the power rule gives $F(x) = \dfrac{x^{-3}}{-3} = -\dfrac{1}{3x^3}$.
**Step:** The upper limit gives $F(1) = -\dfrac13$.
**Step:** For the lower limit, $\left(\tfrac13\right)^3 = \dfrac1{27}$, so $F\!\left(\tfrac13\right) = -\dfrac{1}{3\cdot\frac1{27}} = -9$.
**Step:** Subtract: $-\dfrac13 - (-9) = 9 - \dfrac13 = \dfrac{27}{3} - \dfrac13 = \dfrac{26}{3}$.
**Step:** The answer is large because near $x = \dfrac13$ the curve is tall, with height $81$. That fits an area of $\dfrac{26}{3} \approx 8.7$ over a width of $\dfrac23$.

---

:: id=fundamental-theorem-16 kp=fundamental-theorem d=3 section=fundamental-theorem-sec2
? Evaluate $\displaystyle\int_{-2}^{-1} \frac{1}{x^3}\,dx$.

**Answer:** -\frac{3}{8}

**Solution:**
**Step:** The theorem says $\int_a^b f(x)\,dx = F(b) - F(a)$. The function $x^{-3}$ is continuous on $[-2, -1]$ (the interval stays away from $0$), so the theorem applies. The power rule gives $F(x) = \dfrac{x^{-2}}{-2} = -\dfrac{1}{2x^2}$.
**Step:** The upper limit gives $F(-1) = -\dfrac{1}{2\cdot 1} = -\dfrac12$, since $(-1)^2 = 1$.
**Step:** The lower limit gives $F(-2) = -\dfrac{1}{2\cdot 4} = -\dfrac18$.
**Step:** Subtract: $-\dfrac12 - \left(-\dfrac18\right) = -\dfrac48 + \dfrac18 = -\dfrac38$.
**Step:** Check the sign: for negative $x$ the value of $\dfrac1{x^3}$ is negative, so the curve lies below the axis and the signed area must be negative.

---

:: id=fundamental-theorem-17 kp=fundamental-theorem d=4 section=fundamental-theorem-sec2
? Evaluate $\displaystyle\int_{1/4}^{1/2} \frac{1}{x^6}\,dx$.

**Answer:** \frac{992}{5}

**Solution:**
**Step:** The theorem says $\int_a^b f(x)\,dx = F(b) - F(a)$. Rewrite $\dfrac1{x^6} = x^{-6}$. The new exponent is $-5$, so $F(x) = \dfrac{x^{-5}}{-5} = -\dfrac{1}{5x^5}$.
**Step:** For the upper limit, $\left(\tfrac12\right)^5 = \dfrac1{32}$, so $F\!\left(\tfrac12\right) = -\dfrac{32}{5}$.
**Step:** For the lower limit, $\left(\tfrac14\right)^5 = \dfrac1{1024}$, so $F\!\left(\tfrac14\right) = -\dfrac{1024}{5}$.
**Step:** Subtract: $-\dfrac{32}{5} - \left(-\dfrac{1024}{5}\right) = \dfrac{1024 - 32}{5} = \dfrac{992}{5}$.
**Step:** Check: dividing by a fraction multiplies, so $\dfrac1{x^5}$ at $x = \tfrac14$ is $4^5 = 1024$. The curve is very tall on this interval, so a large positive area is expected. The usual error is to flip the order of the limits and get $-\dfrac{992}{5}$.

---

:: id=fundamental-theorem-18 kp=fundamental-theorem d=1 section=fundamental-theorem-sec3
? Evaluate $\displaystyle\int_0^9 \sqrt{x}\,dx$.

**Answer:** 18

**Solution:**
**Step:** The theorem says $\int_a^b f(x)\,dx = F(b) - F(a)$. Write the root as a power, $\sqrt x = x^{1/2}$. The power rule gives $F(x) = \dfrac{x^{3/2}}{3/2} = \dfrac23 x^{3/2}$.
**Step:** $9^{3/2} = (\sqrt9)^3 = 27$, so $F(9) = \dfrac23\cdot 27 = 18$. Also $F(0) = 0$.
**Step:** Subtract: $18 - 0 = 18$. The curve is above the axis, so a positive area is right.

---

:: id=fundamental-theorem-19 kp=fundamental-theorem d=2 section=fundamental-theorem-sec3
? Evaluate $\displaystyle\int_1^8 \sqrt[3]{x}\,dx$.

**Answer:** \frac{45}{4}

**Solution:**
**Step:** The theorem says $\int_a^b f(x)\,dx = F(b) - F(a)$. Write the cube root as a power, $\sqrt[3]{x} = x^{1/3}$. The new exponent is $\dfrac13 + 1 = \dfrac43$, so $F(x) = \dfrac{x^{4/3}}{4/3} = \dfrac34 x^{4/3}$.
**Step:** Evaluate the powers: $8^{4/3} = (\sqrt[3]{8})^4 = 2^4 = 16$ and $1^{4/3} = 1$.
**Step:** Subtract: $F(8) - F(1) = \dfrac34\cdot 16 - \dfrac34\cdot 1 = \dfrac34(16 - 1) = \dfrac{45}{4}$.

---

:: id=fundamental-theorem-20 kp=fundamental-theorem d=2 section=fundamental-theorem-sec3
? Evaluate $\displaystyle\int_0^4 \sqrt{x^3}\,dx$.

**Answer:** \frac{64}{5}

**Solution:**
**Step:** The theorem says $\int_a^b f(x)\,dx = F(b) - F(a)$. Write $\sqrt{x^3} = x^{3/2}$. The new exponent is $\dfrac32 + 1 = \dfrac52$, so $F(x) = \dfrac{x^{5/2}}{5/2} = \dfrac25 x^{5/2}$.
**Step:** $4^{5/2} = (\sqrt4)^5 = 2^5 = 32$, so $F(4) = \dfrac25\cdot 32 = \dfrac{64}{5}$, and $F(0) = 0$.
**Step:** Subtract: $\dfrac{64}{5} - 0 = \dfrac{64}{5}$.

---

:: id=fundamental-theorem-21 kp=fundamental-theorem d=3 section=fundamental-theorem-sec3
? Evaluate $\displaystyle\int_0^1 \sqrt[4]{x^3}\,dx$.

**Answer:** \frac{4}{7}

**Solution:**
**Step:** The theorem says $\int_a^b f(x)\,dx = F(b) - F(a)$. A root of a power is a fractional exponent: $\sqrt[4]{x^3} = x^{3/4}$, with the root index $4$ in the denominator.
**Step:** The new exponent is $\dfrac34 + 1 = \dfrac74$, so the power rule gives $F(x) = \dfrac{x^{7/4}}{7/4} = \dfrac47 x^{7/4}$.
**Step:** At the upper limit, $1^{7/4} = 1$, so $F(1) = \dfrac47$. At the lower limit, $0^{7/4} = 0$, so $F(0) = 0$.
**Step:** Subtract: $\dfrac47 - 0 = \dfrac47$. Check: the curve rises from $0$ to $1$ on an interval of width $1$, so the area lies between $0$ and $1$, and $\dfrac47 \approx 0.57$ does.

---

:: id=fundamental-theorem-22 kp=fundamental-theorem d=4 section=fundamental-theorem-sec3
? Evaluate $\displaystyle\int_{1/4}^{4} \sqrt{x}\,dx$.

**Answer:** \frac{21}{4}

**Solution:**
**Step:** The theorem says $\int_a^b f(x)\,dx = F(b) - F(a)$. Write $\sqrt x = x^{1/2}$, so $F(x) = \dfrac23 x^{3/2}$.
**Step:** For the upper limit, $4^{3/2} = (\sqrt4)^3 = 8$, so $F(4) = \dfrac{16}{3}$.
**Step:** For the lower limit, $\left(\tfrac14\right)^{3/2} = \left(\sqrt{\tfrac14}\right)^3 = \left(\tfrac12\right)^3 = \dfrac18$, so $F\!\left(\tfrac14\right) = \dfrac23\cdot\dfrac18 = \dfrac1{12}$.
**Step:** Subtract: $\dfrac{16}{3} - \dfrac1{12} = \dfrac{64}{12} - \dfrac1{12} = \dfrac{63}{12} = \dfrac{21}{4}$.
**Step:** Check: on $[\tfrac14, 4]$ the height $\sqrt x$ runs from $\tfrac12$ to $2$ across a width of $\dfrac{15}{4}$, so the area should be between $\dfrac{15}{8}$ and $\dfrac{15}{2}$. The answer $5.25$ is in that range.

---

:: id=fundamental-theorem-23 kp=fundamental-theorem d=4 section=fundamental-theorem-sec3
? Evaluate $\displaystyle\int_1^{16} \frac{1}{\sqrt[4]{x^3}}\,dx$.

**Answer:** 4

**Solution:**
**Step:** The theorem says $\int_a^b f(x)\,dx = F(b) - F(a)$. First turn the reciprocal root into a power: $\dfrac{1}{\sqrt[4]{x^3}} = \dfrac{1}{x^{3/4}} = x^{-3/4}$.
**Step:** The new exponent is $-\dfrac34 + 1 = \dfrac14$, and dividing by $\dfrac14$ multiplies by $4$: $F(x) = 4x^{1/4}$.
**Step:** The upper limit gives $F(16) = 4\sqrt[4]{16} = 4\cdot 2 = 8$. The lower limit gives $F(1) = 4\cdot 1 = 4$. Subtracting, top minus bottom, gives $8 - 4 = 4$.
**Step:** Check: the height $x^{-3/4}$ falls from $1$ to $\dfrac18$ over a width of $15$, so an area of $4$ is plausible, between $\dfrac{15}{8}$ and $15$.

---

:: id=fundamental-theorem-24 kp=fundamental-theorem d=4 section=fundamental-theorem-sec3
? Evaluate $\displaystyle\int_1^4 \frac{1}{x\sqrt{x}}\,dx$.

**Answer:** 1

**Solution:**
**Step:** The theorem says $\int_a^b f(x)\,dx = F(b) - F(a)$. We need a single power of $x$ first. Since $x\sqrt{x} = x^1\cdot x^{1/2} = x^{3/2}$, the integrand is $\dfrac1{x^{3/2}} = x^{-3/2}$.
**Step:** The new exponent is $-\dfrac32 + 1 = -\dfrac12$, and dividing by $-\dfrac12$ multiplies by $-2$: $F(x) = -2x^{-1/2} = -\dfrac{2}{\sqrt x}$.
**Step:** The upper limit gives $F(4) = -\dfrac{2}{2} = -1$. The lower limit gives $F(1) = -\dfrac21 = -2$.
**Step:** Subtract: $-1 - (-2) = 1$.
**Step:** Check: the height $x^{-3/2}$ falls from $1$ to $\dfrac18$ over a width of $3$, so an area between $\dfrac38$ and $3$ is expected, and $1$ is in range. The answer is positive because the curve is above the axis.

---

:: id=fundamental-theorem-25 kp=fundamental-theorem d=5 section=fundamental-theorem-sec3
? Evaluate $\displaystyle\int_{1/8}^{8} \frac{1}{\sqrt[3]{x}}\,dx$.

**Answer:** \frac{45}{8}

**Solution:**
**Step:** The theorem says $\int_a^b f(x)\,dx = F(b) - F(a)$ where $F' = f$. The integrand is a reciprocal of a root, so write it as one power: $\dfrac1{\sqrt[3]{x}} = \dfrac{1}{x^{1/3}} = x^{-1/3}$.
**Step:** The power rule adds $1$ to the exponent: $-\dfrac13 + 1 = \dfrac23$. Dividing by $\dfrac23$ multiplies by $\dfrac32$, so $F(x) = \dfrac32 x^{2/3}$.
**Step:** For the upper limit, $8^{2/3} = (\sqrt[3]{8})^2 = 2^2 = 4$, so $F(8) = \dfrac32\cdot 4 = 6$.
**Step:** For the lower limit, $\left(\tfrac18\right)^{2/3} = \left(\sqrt[3]{\tfrac18}\right)^2 = \left(\tfrac12\right)^2 = \dfrac14$, so $F\!\left(\tfrac18\right) = \dfrac32\cdot\dfrac14 = \dfrac38$.
**Step:** Subtract: $6 - \dfrac38 = \dfrac{48}{8} - \dfrac38 = \dfrac{45}{8}$.
**Step:** Check: the curve is positive, so the area is positive. Its height falls from $2$ at $x = \tfrac18$ to $\tfrac12$ at $x = 8$, across a width of about $8$, so an area between $4$ and $16$ is expected. The answer $5.6$ fits, and the area is mostly the tall left part of the curve.

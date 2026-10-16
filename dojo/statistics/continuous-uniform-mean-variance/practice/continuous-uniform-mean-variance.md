:: id=continuous-uniform-mean-variance-01 kp=continuous-uniform-mean-variance d=1 section=continuous-uniform-mean-variance-sec1
? Given $X \sim U[-6, 10]$, find $E[X]$.

**Answer:** 2

**Solution:**
**Step:** For $X \sim U[a, b]$ the density is flat between the two ends, so the mean is the midpoint $$E[X] = \dfrac{a+b}{2}.$$ Here $a = -6$ and $b = 10$.
**Step:** Substitute, keeping the sign of the negative end: $E[X] = \dfrac{-6 + 10}{2} = \dfrac{4}{2}$.
**Step:** So $E[X] = 2$. Check: $2$ is $8$ above $-6$ and $8$ below $10$, so it is the midpoint.

---

:: id=continuous-uniform-mean-variance-02 kp=continuous-uniform-mean-variance d=1 section=continuous-uniform-mean-variance-sec1
? Given $X \sim U[-15, -5]$, find $E[X]$.

**Answer:** -10

**Solution:**
**Step:** The mean of a uniform variable on $[a, b]$ is the midpoint of the two ends, $$E[X] = \dfrac{a+b}{2}.$$ Here $a = -15$ and $b = -5$.
**Step:** Add the two ends with their signs: $-15 + (-5) = -20$, then halve: $E[X] = \dfrac{-20}{2}$.
**Step:** So $E[X] = -10$. Both ends are negative, so a negative answer between them is what we expect.

---

:: id=continuous-uniform-mean-variance-03 kp=continuous-uniform-mean-variance d=1 section=continuous-uniform-mean-variance-sec2
? Given $X \sim U[3, 13]$, find $\operatorname{Var}[X]$, as a fraction.

**Answer:** \frac{25}{3}

**Solution:**
**Step:** For $X \sim U[a, b]$ the variance is $$\operatorname{Var}[X] = \dfrac{(b-a)^2}{12},$$ where $b - a$ is the width of the interval. Here $a = 3$ and $b = 13$.
**Step:** The width is $13 - 3 = 10$, and squaring it gives $100$.
**Step:** Divide by $12$: $\operatorname{Var}[X] = \dfrac{100}{12} = \dfrac{25}{3}$.

---

:: id=continuous-uniform-mean-variance-04 kp=continuous-uniform-mean-variance d=1 section=continuous-uniform-mean-variance-sec2
? Given $X \sim U[-5, 10]$, find $\operatorname{Var}[X]$.

**Answer:** 18.75
**Tolerance:** 0.0005

**Solution:**
**Step:** For $X \sim U[a, b]$ the variance is $$\operatorname{Var}[X] = \dfrac{(b-a)^2}{12},$$ with $b - a$ the width. Here $a = -5$ and $b = 10$.
**Step:** The width is $10 - (-5) = 15$. Subtracting a negative end adds, so do not write $10 - 5$.
**Step:** $\operatorname{Var}[X] = \dfrac{15^2}{12} = \dfrac{225}{12} = 18.75$.

---

:: id=continuous-uniform-mean-variance-05 kp=continuous-uniform-mean-variance d=1 section=continuous-uniform-mean-variance-sec3
? Given $X \sim U[0, 12]$, find $\operatorname{SD}[X]$, rounded to three decimal places.

**Answer:** 3.464
**Tolerance:** 0.0005

**Solution:**
**Step:** The standard deviation is the square root of the variance, and for $X \sim U[a, b]$ $$\operatorname{Var}[X] = \dfrac{(b-a)^2}{12}.$$ Here the width is $12 - 0 = 12$.
**Step:** $\operatorname{Var}[X] = \dfrac{12^2}{12} = 12$.
**Step:** Take the square root and round once at the end: $\sigma = \sqrt{12} \approx 3.464$.

---

:: id=continuous-uniform-mean-variance-06 kp=continuous-uniform-mean-variance d=1 section=continuous-uniform-mean-variance-sec3
? Given $X \sim U[-4, 7]$, find $\operatorname{SD}[X]$, rounded to three decimal places.

**Answer:** 3.175
**Tolerance:** 0.0005

**Solution:**
**Step:** The standard deviation is $\sigma = \sqrt{\operatorname{Var}[X]}$, and for $X \sim U[a, b]$ $$\operatorname{Var}[X] = \dfrac{(b-a)^2}{12}.$$
**Step:** The width is $7 - (-4) = 11$, so $\operatorname{Var}[X] = \dfrac{121}{12} \approx 10.083$.
**Step:** $\sigma = \sqrt{121/12} = \dfrac{11}{\sqrt{12}} \approx 3.175$. Rounding only at the end avoids a drifting last digit.

---

:: id=continuous-uniform-mean-variance-07 kp=continuous-uniform-mean-variance d=2 section=continuous-uniform-mean-variance-sec1
? A diameter error $X$ (in mm) is uniformly distributed between $1.5$ and $6.5$. Find $E[X]$.

**Answer:** 4
**Tolerance:** 0.0005

**Solution:**
**Step:** The story says every value from $1.5$ to $6.5$ is equally likely, so $X \sim U[1.5, 6.5]$. For a uniform variable the mean is the midpoint $$E[X] = \dfrac{a+b}{2}.$$
**Step:** Substitute $a = 1.5$ and $b = 6.5$: $E[X] = \dfrac{1.5 + 6.5}{2} = \dfrac{8}{2}$.
**Step:** So $E[X] = 4$ mm. Decimal ends make no difference to the formula.

---

:: id=continuous-uniform-mean-variance-08 kp=continuous-uniform-mean-variance d=2 section=continuous-uniform-mean-variance-sec2
? Given $X \sim U[2.5, 7.5]$, find $\operatorname{Var}[X]$, rounded to three decimal places.

**Answer:** 2.083
**Tolerance:** 0.0005

**Solution:**
**Step:** For $X \sim U[a, b]$ the variance is $$\operatorname{Var}[X] = \dfrac{(b-a)^2}{12},$$ so the width $b - a$ comes first.
**Step:** The width is $7.5 - 2.5 = 5$, and $5^2 = 25$.
**Step:** $\operatorname{Var}[X] = \dfrac{25}{12} \approx 2.083$. Check: a width of $5$ gives a standard deviation of about $1.44$, a believable spread inside a window of $5$.

---

:: id=continuous-uniform-mean-variance-09 kp=continuous-uniform-mean-variance d=2 section=continuous-uniform-mean-variance-sec3
? Given $X \sim U[2, 20]$, find $\operatorname{SD}[X]$, rounded to three decimal places.

**Answer:** 5.196
**Tolerance:** 0.0005

**Solution:**
**Step:** The standard deviation is the square root of the variance $\dfrac{(b-a)^2}{12}$, where $b - a$ is the width of $U[a, b]$.
**Step:** The width is $20 - 2 = 18$, so $\operatorname{Var}[X] = \dfrac{18^2}{12} = \dfrac{324}{12} = 27$.
**Step:** $\sigma = \sqrt{27} = 3\sqrt3 \approx 5.196$. Check: $\sigma$ should be about $0.29$ times the width, and $0.29 \cdot 18 \approx 5.2$.

---

:: id=continuous-uniform-mean-variance-10 kp=continuous-uniform-mean-variance d=2 section=continuous-uniform-mean-variance-sec1
? A train arrives at a uniformly random time between $0$ and $18$ minutes from now. Find the mean number of minutes until it arrives.

**Answer:** 9

**Solution:**
**Step:** Let $X$ be the waiting time in minutes. Every time from $0$ to $18$ is equally likely, so $X \sim U[0, 18]$. The mean of $U[a, b]$ is the midpoint $$E[X] = \dfrac{a+b}{2}.$$
**Step:** Substitute $a = 0$ and $b = 18$: $E[X] = \dfrac{0 + 18}{2}$.
**Step:** So $E[X] = 9$ minutes, halfway through the window.

---

:: id=continuous-uniform-mean-variance-11 kp=continuous-uniform-mean-variance d=2 section=continuous-uniform-mean-variance-sec2
? A machine cuts rods whose length error $X$ (in mm) is uniformly distributed between $-0.6$ and $0.6$. Find $\operatorname{Var}[X]$.

**Answer:** 0.12
**Tolerance:** 0.0005

**Solution:**
**Step:** Every error from $-0.6$ to $0.6$ is equally likely, so $X \sim U[-0.6, 0.6]$, and $$\operatorname{Var}[X] = \dfrac{(b-a)^2}{12}.$$
**Step:** The width is $0.6 - (-0.6) = 1.2$, and $1.2^2 = 1.44$.
**Step:** $\operatorname{Var}[X] = \dfrac{1.44}{12} = 0.12$ mm squared.

---

:: id=continuous-uniform-mean-variance-12 kp=continuous-uniform-mean-variance d=3 section=continuous-uniform-mean-variance-sec5
? Given $X \sim U[0, 6]$, find $E[X^2]$ using $E[X^2] = \displaystyle\int_0^6 \frac{x^2}{6}\,dx$.

**Answer:** 12

**Solution:**
**Step:** For a continuous variable, $E[X^2] = \int x^2 f(x)\,dx$ over the values where the density is positive. Here the density is $\dfrac{1}{6-0} = \dfrac16$ on $[0, 6]$.
**Step:** The constant comes out: $E[X^2] = \dfrac16 \displaystyle\int_0^6 x^2\,dx$, and an antiderivative of $x^2$ is $\dfrac{x^3}{3}$.
**Step:** $\dfrac16 \cdot \dfrac{6^3 - 0^3}{3} = \dfrac16 \cdot 72 = 12$.
**Step:** Check with the formula $\dfrac{a^2 + ab + b^2}{3} = \dfrac{36}{3} = 12$.

---

:: id=continuous-uniform-mean-variance-13 kp=continuous-uniform-mean-variance d=3 section=continuous-uniform-mean-variance-sec1
? $X \sim U[4, b]$ and $E[X] = 9$. Find $b$.

**Answer:** 14

**Solution:**
**Step:** The mean of $U[a, b]$ is the midpoint $E[X] = \dfrac{a+b}{2}$. Here $a = 4$ and $E[X] = 9$, and $b$ is unknown.
**Step:** Write the equation: $\dfrac{4 + b}{2} = 9$.
**Step:** Multiply both sides by $2$ to get $4 + b = 18$, so $b = 14$.
**Step:** Check: the midpoint of $[4, 14]$ is $\dfrac{4 + 14}{2} = 9$, and the midpoint must be as far from $4$ as from $b$ ($5$ each way).

---

:: id=continuous-uniform-mean-variance-14 kp=continuous-uniform-mean-variance d=3 section=continuous-uniform-mean-variance-sec2
? $X \sim U[a, b]$ with $a < b$ and $\operatorname{Var}[X] = 27$. Find the width $b - a$.

**Answer:** 18

**Solution:**
**Step:** For $X \sim U[a, b]$ the variance is $\operatorname{Var}[X] = \dfrac{(b-a)^2}{12}$, which depends only on the width $b - a$.
**Step:** Set it equal to $27$: $\dfrac{(b-a)^2}{12} = 27$, so $(b-a)^2 = 324$.
**Step:** Take the square root. A width is positive because $a < b$, so $b - a = 18$ and we discard $-18$.
**Step:** Check: $\dfrac{18^2}{12} = \dfrac{324}{12} = 27$.

---

:: id=continuous-uniform-mean-variance-15 kp=continuous-uniform-mean-variance d=3 section=continuous-uniform-mean-variance-sec3
? A sensor's reading error $X$ (in units) is uniformly distributed from $-2.4$ to $3.6$. Find $\operatorname{SD}[X]$, rounded to three decimal places.

**Answer:** 1.732
**Tolerance:** 0.0005

**Solution:**
**Step:** So $X \sim U[-2.4, 3.6]$. The standard deviation is the square root of $\operatorname{Var}[X] = \dfrac{(b-a)^2}{12}$.
**Step:** The width is $3.6 - (-2.4) = 6$, so $\operatorname{Var}[X] = \dfrac{36}{12} = 3$.
**Step:** $\sigma = \sqrt{3} \approx 1.732$ units.
**Step:** Check: $\sigma \approx 0.289 \cdot 6 \approx 1.73$, as expected for a uniform variable of width $6$.

---

:: id=continuous-uniform-mean-variance-16 kp=continuous-uniform-mean-variance d=3 section=continuous-uniform-mean-variance-sec5
? Given $X \sim U[-3, 9]$, find $E[X^2]$.

**Answer:** 21

**Solution:**
**Step:** The variance shortcut says $\operatorname{Var}[X] = E[X^2] - (E[X])^2$, so $E[X^2] = \operatorname{Var}[X] + (E[X])^2$. We can get both pieces from the uniform formulas.
**Step:** The mean is the midpoint: $E[X] = \dfrac{-3 + 9}{2} = 3$.
**Step:** The variance is $\dfrac{(b-a)^2}{12} = \dfrac{12^2}{12} = 12$.
**Step:** $E[X^2] = 12 + 3^2 = 21$.
**Step:** Check with $\dfrac{a^2 + ab + b^2}{3} = \dfrac{9 - 27 + 81}{3} = \dfrac{63}{3} = 21$.

---

:: id=continuous-uniform-mean-variance-17 kp=continuous-uniform-mean-variance d=3 section=continuous-uniform-mean-variance-sec3
? A dial's position $X$ (in degrees) is uniformly distributed on $[-8, 8]$. Find $\operatorname{SD}[X]$, rounded to three decimal places.

**Answer:** 4.619
**Tolerance:** 0.0005

**Solution:**
**Step:** For $X \sim U[a, b]$, $\sigma = \sqrt{\dfrac{(b-a)^2}{12}}$. The interval is centred at $0$, but the variance only cares about the width.
**Step:** The width is $8 - (-8) = 16$, so $\operatorname{Var}[X] = \dfrac{256}{12} \approx 21.333$.
**Step:** $\sigma = \sqrt{21.333} = \dfrac{16}{\sqrt{12}} \approx 4.619$ degrees.
**Step:** Check: $E[X] = 0$, and $4.62$ is well inside the range $[-8, 8]$.

---

:: id=continuous-uniform-mean-variance-18 kp=continuous-uniform-mean-variance d=4 section=continuous-uniform-mean-variance-sec2
? $X \sim U[a, b]$ with $E[X] = 7$ and $\operatorname{Var}[X] = 3$. Find the smaller endpoint $a$.

**Answer:** 4

**Solution:**
**Step:** For $X \sim U[a, b]$ the mean is $\dfrac{a+b}{2}$ and the variance is $\dfrac{(b-a)^2}{12}$. The mean fixes the centre and the variance fixes the width, so together they pin down both ends.
**Step:** The variance gives $\dfrac{(b-a)^2}{12} = 3$, so $(b-a)^2 = 36$. A width is positive, so $b - a = 6$.
**Step:** The mean $7$ is the midpoint, so each end is half a width, $3$, away from it: $a = 7 - 3$ and $b = 7 + 3$.
**Step:** So $a = 4$ and $b = 10$. Check: $E[X] = \dfrac{4 + 10}{2} = 7$ and $\operatorname{Var}[X] = \dfrac{36}{12} = 3$.

---

:: id=continuous-uniform-mean-variance-19 kp=continuous-uniform-mean-variance d=4 section=continuous-uniform-mean-variance-sec5
? Given $X \sim U[1, 7]$, find $E[X^2] = \displaystyle\int_1^7 \frac{x^2}{6}\,dx$.

**Answer:** 19

**Solution:**
**Step:** $E[X^2] = \int x^2 f(x)\,dx$, and here the density is $\dfrac{1}{7-1} = \dfrac16$ on $[1, 7]$, so the constant $\dfrac16$ comes out of the integral.
**Step:** An antiderivative of $x^2$ is $\dfrac{x^3}{3}$, so $E[X^2] = \dfrac16 \cdot \dfrac{7^3 - 1^3}{3}$.
**Step:** $7^3 - 1^3 = 343 - 1 = 342$, so $E[X^2] = \dfrac{342}{18} = 19$.
**Step:** Check with $\dfrac{a^2 + ab + b^2}{3} = \dfrac{1 + 7 + 49}{3} = 19$, and note $E[X^2] \ge (E[X])^2 = 16$.

---

:: id=continuous-uniform-mean-variance-20 kp=continuous-uniform-mean-variance d=4 section=continuous-uniform-mean-variance-sec2
? $X \sim U[0, b]$ with $b > 0$ has $\operatorname{Var}[X] = E[X]$. Find $b$.

**Answer:** 6

**Solution:**
**Step:** For $X \sim U[a, b]$ the mean is $\dfrac{a+b}{2}$ and the variance is $\dfrac{(b-a)^2}{12}$. With $a = 0$ these are $E[X] = \dfrac b2$ and $\operatorname{Var}[X] = \dfrac{b^2}{12}$.
**Step:** Set them equal: $\dfrac{b^2}{12} = \dfrac{b}{2}$.
**Step:** Multiply by $12$ to get $b^2 = 6b$. Since $b > 0$ we may divide by $b$, giving $b = 6$ (the solution $b = 0$ is not allowed).
**Step:** Check: $E[X] = 3$ and $\operatorname{Var}[X] = \dfrac{36}{12} = 3$.

---

:: id=continuous-uniform-mean-variance-21 kp=continuous-uniform-mean-variance d=5 section=continuous-uniform-mean-variance-sec5
? $X \sim U[-b, b]$ with $b > 0$ and $E[X^2] = 27$. Find $b$.

**Answer:** 9

**Solution:**
**Step:** For $X \sim U[a, b]$, $E[X^2] = \dfrac{a^2 + ab + b^2}{3}$. This comes from integrating $\dfrac{x^2}{b-a}$ over $[a, b]$.
**Step:** The ends here are $a = -b$ and $b$, so $a^2 + ab + b^2 = b^2 - b^2 + b^2 = b^2$ and $E[X^2] = \dfrac{b^2}{3}$.
**Step:** Set $\dfrac{b^2}{3} = 27$, so $b^2 = 81$.
**Step:** The problem says $b > 0$, so we take the positive root and $b = 9$.
**Step:** Check: the mean is $0$, so $E[X^2]$ equals the variance $\dfrac{(2b)^2}{12} = \dfrac{324}{12} = 27$. The two routes agree.

---

:: id=continuous-uniform-mean-variance-22 kp=continuous-uniform-mean-variance d=5 section=continuous-uniform-mean-variance-sec5
? $X \sim U[a, b]$ with $E[X] = 4$ and $E[X^2] = 28$. Find the larger endpoint $b$.

**Answer:** 10

**Solution:**
**Step:** The variance shortcut gives $\operatorname{Var}[X] = E[X^2] - (E[X])^2$, so we can turn the two moments into the variance and then into the width.
**Step:** $\operatorname{Var}[X] = 28 - 4^2 = 12$.
**Step:** For a uniform variable $\operatorname{Var}[X] = \dfrac{(b-a)^2}{12}$, so $(b-a)^2 = 144$ and the width is $b - a = 12$.
**Step:** The mean $4$ is the midpoint, so the ends are $4 \pm 6$. Half the width is $6$, giving $a = -2$ and $b = 10$.
**Step:** Check: $E[X^2] = \dfrac{a^2 + ab + b^2}{3} = \dfrac{4 - 20 + 100}{3} = 28$.

---

:: id=continuous-uniform-mean-variance-23 kp=continuous-uniform-mean-variance d=2 section=continuous-uniform-mean-variance-sec4
? For $X \sim U[-2, 10]$, evaluate $E[X] = \displaystyle\int_{-2}^{10} \frac{x}{12}\,dx$.

**Answer:** 4

**Solution:**
**Step:** The mean of a continuous variable is $E[X] = \int x f(x)\,dx$, and here $f(x) = \dfrac{1}{10 - (-2)} = \dfrac{1}{12}$ on $[-2, 10]$.
**Step:** An antiderivative of $\dfrac{x}{12}$ is $\dfrac{x^2}{24}$, so evaluate it from $-2$ to $10$.
**Step:** $\dfrac{10^2}{24} - \dfrac{(-2)^2}{24} = \dfrac{100 - 4}{24} = 4$.
**Step:** This is the midpoint $\dfrac{-2 + 10}{2} = 4$.

---

:: id=continuous-uniform-mean-variance-24 kp=continuous-uniform-mean-variance d=3 section=continuous-uniform-mean-variance-sec2
? Given $X \sim U[0.4, 2.8]$, find $\operatorname{Var}[X]$.

**Answer:** 0.48
**Tolerance:** 0.0005

**Solution:**
**Step:** For $X \sim U[a, b]$ the variance is $\operatorname{Var}[X] = \dfrac{(b-a)^2}{12}$, where $b - a$ is the width.
**Step:** The width is $2.8 - 0.4 = 2.4$, and $2.4^2 = 5.76$.
**Step:** Divide by $12$: $\operatorname{Var}[X] = \dfrac{5.76}{12} = 0.48$.
**Step:** Check: a width of $2.4$ gives a standard deviation of about $0.69$, and $0.69^2 \approx 0.48$.

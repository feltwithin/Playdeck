:: id=beta-01 kp=beta d=1 section=beta-sec1
? A random variable $X$ has a beta distribution with parameters $\alpha$ and $\beta$ on $(0, 1)$. Which expression is the constant in front of $x^{\alpha - 1}(1 - x)^{\beta - 1}$ in its density?

1. $\dfrac{\Gamma(\alpha + \beta)}{\Gamma(\alpha)\Gamma(\beta)}$
2. $\dfrac{\Gamma(\alpha)\Gamma(\beta)}{\Gamma(\alpha + \beta)}$
3. $\dfrac{\Gamma(\alpha\beta)}{\Gamma(\alpha)\Gamma(\beta)}$
4. $\dfrac{(\alpha + \beta)!}{\alpha!\,\beta!}$
5. $\dfrac{\alpha}{\alpha + \beta}$

**Correct:** 1

**Solution:**
**Step:** The density $f(x) = c\,x^{\alpha-1}(1 - x)^{\beta-1}$ must have total area $1$ over $(0, 1)$. The area of $x^{\alpha-1}(1 - x)^{\beta-1}$ alone is $\Gamma(\alpha)\Gamma(\beta)/\Gamma(\alpha + \beta)$, so the constant that fixes the area at $1$ is the reciprocal, $\Gamma(\alpha + \beta)/(\Gamma(\alpha)\Gamma(\beta))$.
**Step:** The inverted fraction is the area itself, not the constant that cancels it. The option $\Gamma(\alpha\beta)$ multiplies the parameters instead of adding them.
**Step:** The factorial option is not the same, since $\Gamma(n) = (n - 1)!$, so $(\alpha + \beta)!$ is off by one factor. The last option is the mean of the distribution, not the constant.

---

:: id=beta-02 kp=beta d=1 section=beta-sec1
? Find the density constant $\dfrac{\Gamma(\alpha + \beta)}{\Gamma(\alpha)\Gamma(\beta)}$ of the beta distribution with $\alpha = 2$ and $\beta = 2$.

**Answer:** 6

**Solution:**
**Step:** The constant is $\Gamma(\alpha + \beta)/(\Gamma(\alpha)\Gamma(\beta))$. Here $\alpha + \beta = 4$, so it is $\Gamma(4)/(\Gamma(2)\Gamma(2))$.
**Step:** Use $\Gamma(n) = (n - 1)!$: $\Gamma(4) = 3! = 6$ and $\Gamma(2) = 1! = 1$.
**Step:** The constant is $\dfrac{6}{1\times1} = 6$, so the density is $f(x) = 6x(1 - x)$. Check: its total area is $6\left(\tfrac12 - \tfrac13\right) = 1$.

---

:: id=beta-03 kp=beta d=1 section=beta-sec1
? Find the density constant $\dfrac{\Gamma(\alpha + \beta)}{\Gamma(\alpha)\Gamma(\beta)}$ of the beta distribution with $\alpha = 2$ and $\beta = 4$.

**Answer:** 20

**Solution:**
**Step:** The constant is $\Gamma(\alpha + \beta)/(\Gamma(\alpha)\Gamma(\beta))$. Here $\alpha + \beta = 6$, so it is $\Gamma(6)/(\Gamma(2)\Gamma(4))$.
**Step:** Use $\Gamma(n) = (n - 1)!$: $\Gamma(6) = 5! = 120$, $\Gamma(2) = 1$ and $\Gamma(4) = 3! = 6$.
**Step:** The constant is $\dfrac{120}{1\times6} = 20$, so $f(x) = 20x(1 - x)^3$ on $(0, 1)$.

---

:: id=beta-04 kp=beta d=2 section=beta-sec1
? The fraction $X$ of a shipment that arrives on time has a beta distribution with $\alpha = 3$ and $\beta = 3$. Find the constant of its density.

**Answer:** 30

**Solution:**
**Step:** The constant of a Beta$(\alpha, \beta)$ density is $\Gamma(\alpha + \beta)/(\Gamma(\alpha)\Gamma(\beta))$. Read the parameters from the problem: $\alpha = 3$, $\beta = 3$, so $\alpha + \beta = 6$.
**Step:** Use $\Gamma(n) = (n - 1)!$: $\Gamma(6) = 120$ and $\Gamma(3) = 2$.
**Step:** The constant is $\dfrac{120}{2\times2} = 30$, so $f(x) = 30x^2(1 - x)^2$. Check: the density is symmetric about $\tfrac12$, as it must be when $\alpha = \beta$.

---

:: id=beta-05 kp=beta d=2 section=beta-sec1
? The fraction $X$ of a day that a machine is idle has a beta distribution with $\alpha = 5$ and $\beta = 2$. Find the constant of its density.

**Answer:** 30

**Solution:**
**Step:** The constant is $\Gamma(\alpha + \beta)/(\Gamma(\alpha)\Gamma(\beta))$, with $\alpha = 5$ and $\beta = 2$, so $\alpha + \beta = 7$.
**Step:** Use $\Gamma(n) = (n - 1)!$: $\Gamma(7) = 6! = 720$, $\Gamma(5) = 4! = 24$ and $\Gamma(2) = 1$.
**Step:** The constant is $\dfrac{720}{24\times1} = 30$, so $f(x) = 30x^4(1 - x)$. Check: the factor $x^4$ pushes the mass toward $1$, as expected for $\alpha > \beta$.

---

:: id=beta-06 kp=beta d=2 section=beta-sec1
? The fraction $X$ of a batch that is defective has a beta distribution with $\alpha = 2$ and $\beta = 3$, so $f(x) = 12\,x(1 - x)^2$ on $(0, 1)$. Find $f(0.25)$. Round to 4 decimal places.

**Answer:** 1.6875

**Solution:**
**Step:** The density is $f(x) = \dfrac{\Gamma(\alpha + \beta)}{\Gamma(\alpha)\Gamma(\beta)}x^{\alpha - 1}(1 - x)^{\beta - 1}$, and for these parameters the constant is $\Gamma(5)/(\Gamma(2)\Gamma(3)) = 24/2 = 12$, as given.
**Step:** Substitute $x = 0.25$: $f(0.25) = 12\times0.25\times(1 - 0.25)^2 = 12\times0.25\times0.5625$.
**Step:** $12\times0.25 = 3$ and $3\times0.5625 = 1.6875$. A density value above $1$ is possible, because only the total area has to equal $1$.

---

:: id=beta-07 kp=beta d=1 section=beta-sec1
? Which choice of parameters makes the beta density a constant on $(0, 1)$, that is, the uniform distribution?

1. $\alpha = 1$ and $\beta = 1$
2. $\alpha = 2$ and $\beta = 2$
3. $\alpha = 1$ and $\beta = 2$
4. $\alpha = 0.5$ and $\beta = 0.5$
5. $\alpha = 3$ and $\beta = 1$

**Correct:** 1

**Solution:**
**Step:** The density is proportional to $x^{\alpha-1}(1 - x)^{\beta-1}$. It is constant exactly when both exponents are $0$, so $\alpha - 1 = 0$ and $\beta - 1 = 0$, which gives $\alpha = \beta = 1$.
**Step:** Then the constant is $\Gamma(2)/(\Gamma(1)\Gamma(1)) = 1$, so $f(x) = 1$ on $(0, 1)$, the uniform density.
**Step:** The other options keep a factor of $x$ or $1 - x$ with a positive power, so the density changes along $(0, 1)$. For $\alpha = \beta = 2$ the density is $6x(1 - x)$, which peaks in the middle. For $\alpha = \beta = 0.5$ the exponents are negative and the density blows up at both ends.

---

:: id=beta-08 kp=beta d=3 section=beta-sec1
? The fraction $X$ of capacity used by a link has a beta distribution with $\alpha = 3$ and $\beta = 4$. Find the value of its density at $x = 0.5$. Round to 4 decimal places.

**Answer:** 1.875

**Solution:**
**Step:** The density is $f(x) = c\,x^{\alpha-1}(1 - x)^{\beta-1}$ with $c = \Gamma(\alpha + \beta)/(\Gamma(\alpha)\Gamma(\beta))$. Here $\alpha + \beta = 7$.
**Step:** Use $\Gamma(n) = (n - 1)!$ to get $c = \Gamma(7)/(\Gamma(3)\Gamma(4)) = 720/(2\times6) = 60$, so $f(x) = 60\,x^2(1 - x)^3$.
**Step:** Substitute $x = 0.5$: $f(0.5) = 60\times0.5^2\times0.5^3 = 60\times0.25\times0.125$.
**Step:** $60\times0.25 = 15$ and $15\times0.125 = 1.875$. Check: the density peaks at $x = \dfrac{\alpha - 1}{\alpha + \beta - 2} = 0.4$, close to $0.5$, so a value near the maximum is expected.

---

:: id=beta-09 kp=beta d=4 section=beta-sec1
? A beta distribution has $\alpha = \beta = 1.5$. Given $\Gamma(1.5) \approx 0.8862$, find the constant $\dfrac{\Gamma(\alpha + \beta)}{\Gamma(\alpha)\Gamma(\beta)}$. Round to 3 decimal places.

**Answer:** 2.546
**Tolerance:** 0.005

**Solution:**
**Step:** The constant is $\Gamma(\alpha + \beta)/(\Gamma(\alpha)\Gamma(\beta))$. Here $\alpha + \beta = 3$, so it is $\Gamma(3)/\Gamma(1.5)^2$.
**Step:** $\Gamma(3) = 2! = 2$, and the given value $\Gamma(1.5) \approx 0.8862$ squares to $0.8862^2 \approx 0.7854$.
**Step:** The constant is $\dfrac{2}{0.7854} \approx 2.546$.
**Step:** Check: $\Gamma(1.5) = \tfrac{\sqrt\pi}{2}$, so the exact constant is $\dfrac{2}{\pi/4} = \dfrac{8}{\pi} \approx 2.5465$.

---

:: id=beta-10 kp=beta d=1 section=beta-sec2
? A random variable $X$ has a beta distribution with parameters $\alpha$ and $\beta$. Which expression is its mean?

1. $\dfrac{\alpha}{\alpha + \beta}$
2. $\dfrac{\beta}{\alpha + \beta}$
3. $\dfrac{\alpha}{\beta}$
4. $\alpha\beta$
5. $\dfrac{\alpha + \beta}{2}$

**Correct:** 1

**Solution:**
**Step:** The mean of a Beta$(\alpha, \beta)$ variable is $E[X] = \dfrac{\alpha}{\alpha + \beta}$, the share that $\alpha$ has of the total $\alpha + \beta$.
**Step:** A check on the formula: for $\alpha = \beta$ the density is symmetric about $\tfrac12$ and the formula gives $\tfrac12$. For $\alpha > \beta$ the mass leans toward $1$, and the formula gives a mean above $\tfrac12$, which the second option reverses.
**Step:** The options $\alpha/\beta$, $\alpha\beta$ and $(\alpha + \beta)/2$ can exceed $1$, which is impossible for a variable that lives on $(0, 1)$.

---

:: id=beta-11 kp=beta d=1 section=beta-sec2
? The fraction $X$ of seeds that germinate has a beta distribution with $\alpha = 3$ and $\beta = 2$. Find $E[X]$.

**Answer:** 0.6

**Solution:**
**Step:** The mean of a beta variable is $E[X] = \alpha/(\alpha + \beta)$, and here $\alpha + \beta = 5$.
**Step:** Divide the share of $\alpha$ by the total: $E[X] = 3/5 = 0.6$, so on average $60\%$ of the seeds germinate.
**Step:** Check: $\alpha > \beta$, so the mean should be above $\tfrac12$, and $0.6$ is.

---

:: id=beta-12 kp=beta d=2 section=beta-sec2
? The fraction $X$ of a day that a web server is overloaded has a beta distribution with $\alpha = 3$ and $\beta = 7$. Find $E[X]$.

**Answer:** 0.3

**Solution:**
**Step:** Use $E[X] = \alpha/(\alpha + \beta)$ for a beta variable. Read $\alpha = 3$ and $\beta = 7$, so $\alpha + \beta = 10$.
**Step:** Divide the share of $\alpha$ by the total: $E[X] = 3/10 = 0.3$.
**Step:** So the server is overloaded $30\%$ of the day on average. Check: $\alpha < \beta$ puts the mean below $\tfrac12$.

---

:: id=beta-13 kp=beta d=2 section=beta-sec2
? A beta distribution has $\alpha = 3$ and $\beta = 3$. Find its variance. Round to 4 decimal places.

**Answer:** 0.0357
**Tolerance:** 0.0005

**Solution:**
**Step:** The variance is $\operatorname{Var}[X] = \dfrac{\alpha\beta}{(\alpha + \beta)^2(\alpha + \beta + 1)}$. With $\alpha = \beta = 3$ the numerator is $\alpha\beta = 9$ and $\alpha + \beta = 6$.
**Step:** The denominator is $6^2\times7 = 36\times7 = 252$.
**Step:** $\operatorname{Var}[X] = 9/252 = 1/28 \approx 0.0357$. Check: the standard deviation is about $0.19$, reasonable for a distribution on $(0, 1)$ with mean $\tfrac12$.

---

:: id=beta-14 kp=beta d=2 section=beta-sec2
? The uniform distribution on $(0, 1)$ is the beta distribution with $\alpha = \beta = 1$. Use the beta variance formula to find its variance. Round to 4 decimal places.

**Answer:** 0.0833
**Tolerance:** 0.0005

**Solution:**
**Step:** The variance of Beta$(\alpha, \beta)$ is $\dfrac{\alpha\beta}{(\alpha + \beta)^2(\alpha + \beta + 1)}$. With $\alpha = \beta = 1$ the numerator is $1$ and $\alpha + \beta = 2$.
**Step:** The denominator is $2^2\times3 = 12$, so the variance is $1/12 \approx 0.0833$.
**Step:** Check: the known variance of a uniform variable on $(a, b)$ is $(b - a)^2/12 = 1/12$, the same value.

---

:: id=beta-15 kp=beta d=2 section=beta-sec2
? The fraction $X$ of a signal's energy that reaches the receiver has a beta distribution with $\alpha = 9$ and $\beta = 1$. Find $E[X]$.

**Answer:** 0.9

**Solution:**
**Step:** For a beta variable $E[X] = \alpha/(\alpha + \beta)$, with $\alpha = 9$ and $\beta = 1$, so $\alpha + \beta = 10$.
**Step:** Divide the share of $\alpha$ by the total: $E[X] = 9/10 = 0.9$.
**Step:** On average $90\%$ of the energy arrives, which fits a density that leans strongly toward $1$ because $\alpha$ is much larger than $\beta$.

---

:: id=beta-16 kp=beta d=3 section=beta-sec2
? A beta distribution has $\alpha = \beta = 2$. Find its standard deviation. Round to 4 decimal places.

**Answer:** 0.2236
**Tolerance:** 0.001

**Solution:**
**Step:** The standard deviation is the square root of the variance, and the variance is $\dfrac{\alpha\beta}{(\alpha + \beta)^2(\alpha + \beta + 1)}$. Here $\alpha\beta = 4$ and $\alpha + \beta = 4$.
**Step:** The denominator is $4^2\times5 = 80$, so $\operatorname{Var}[X] = 4/80 = 0.05$.
**Step:** The standard deviation is $\sqrt{0.05} \approx 0.2236$.
**Step:** Check: the density $6x(1 - x)$ is spread over most of $(0, 1)$, and a standard deviation of about $0.22$ is reasonable for that.

---

:: id=beta-17 kp=beta d=3 section=beta-sec2
? A beta distribution has $\beta = 6$ and mean $0.25$. Find $\alpha$.

**Answer:** 2

**Solution:**
**Step:** The mean of a beta variable is $E[X] = \dfrac{\alpha}{\alpha + \beta}$. Setting it equal to the given mean with $\beta = 6$ gives $\dfrac{\alpha}{\alpha + 6} = 0.25$.
**Step:** Multiply both sides by $\alpha + 6$: $\alpha = 0.25(\alpha + 6) = 0.25\alpha + 1.5$.
**Step:** Collect the $\alpha$ terms: $0.75\alpha = 1.5$, so $\alpha = 2$.
**Step:** Check: $\dfrac{2}{2 + 6} = 0.25$.

---

:: id=beta-18 kp=beta d=4 section=beta-sec2
? A beta distribution has mean $0.6$ and $\alpha + \beta = 10$. Find its variance. Round to 4 decimal places.

**Answer:** 0.0218
**Tolerance:** 0.0005

**Solution:**
**Step:** The mean is $\alpha/(\alpha + \beta)$ and the sum is $10$, so $\alpha = 0.6\times10 = 6$ and $\beta = 10 - 6 = 4$.
**Step:** The variance is $\dfrac{\alpha\beta}{(\alpha + \beta)^2(\alpha + \beta + 1)}$. The numerator is $6\times4 = 24$.
**Step:** The denominator is $10^2\times11 = 1100$, so $\operatorname{Var}[X] = 24/1100 \approx 0.0218$.
**Step:** Check: for a fixed mean, the variance is $\dfrac{\mu(1 - \mu)}{\alpha + \beta + 1} = \dfrac{0.24}{11} \approx 0.0218$, the same value.

---

:: id=beta-19 kp=beta d=4 section=beta-sec2
? A beta distribution has mean $0.4$ and variance $0.04$. Find $\alpha$.

**Answer:** 2

**Solution:**
**Step:** Let $s = \alpha + \beta$. The mean gives $\alpha = 0.4s$ and $\beta = 0.6s$. The variance $\dfrac{\alpha\beta}{s^2(s + 1)}$ then becomes $\dfrac{0.4s\times0.6s}{s^2(s + 1)} = \dfrac{0.24}{s + 1}$, because the $s^2$ cancels.
**Step:** Set this equal to the variance: $\dfrac{0.24}{s + 1} = 0.04$, so $s + 1 = \dfrac{0.24}{0.04} = 6$ and $s = 5$.
**Step:** Then $\alpha = 0.4\times5 = 2$ and $\beta = 0.6\times5 = 3$.
**Step:** Check: Beta$(2, 3)$ has mean $2/5 = 0.4$ and variance $6/(25\times6) = 0.04$.

---

:: id=beta-20 kp=beta d=2 section=beta-sec3
? The fraction $X$ of a battery's charge used in an hour has a beta distribution with $\alpha = 4$ and $\beta = 1$. Find $P(X \le 0.5)$. Round to 4 decimal places.

**Answer:** 0.0625

**Solution:**
**Step:** For $\beta = 1$ the constant is $\Gamma(5)/(\Gamma(4)\Gamma(1)) = 24/6 = 4$, so the density is $f(x) = 4x^3$ on $(0, 1)$.
**Step:** Integrate with the power rule: $P(X \le x) = \displaystyle\int_0^x 4t^3\,dt = x^4$.
**Step:** $P(X \le 0.5) = 0.5^4 = 0.0625$. Check: the density rises steeply toward $1$, so very little of the mass lies below $0.5$.

---

:: id=beta-21 kp=beta d=2 section=beta-sec3
? A beta distribution has $\alpha = 1$ and $\beta = 3$. Find $P(X > 0.2)$. Round to 4 decimal places.

**Answer:** 0.512

**Solution:**
**Step:** For $\alpha = 1$ the constant is $\Gamma(4)/(\Gamma(1)\Gamma(3)) = 6/2 = 3$, so $f(x) = 3(1 - x)^2$ on $(0, 1)$.
**Step:** Integrate the upper tail: $P(X > a) = \displaystyle\int_a^1 3(1 - t)^2\,dt = \big[-(1 - t)^3\big]_a^1 = (1 - a)^3$.
**Step:** With $a = 0.2$ we get $P(X > 0.2) = 0.8^3 = 0.512$. Check: the lower part has probability $1 - 0.512 = 0.488$, so the two parts add to $1$, and the density is largest near $0$, so the lowest fifth of the range holding almost half the mass is reasonable.

---

:: id=beta-22 kp=beta d=3 section=beta-sec3
? A beta distribution has $\alpha = 3$ and $\beta = 1$. Find $P(0.5 < X < 0.9)$. Round to 4 decimal places.

**Answer:** 0.604

**Solution:**
**Step:** The constant is $\Gamma(4)/(\Gamma(3)\Gamma(1)) = 6/2 = 3$, so $f(x) = 3x^2$ on $(0, 1)$.
**Step:** An antiderivative of $3x^2$ is $x^3$, so $P(a < X < b) = \big[x^3\big]_a^b = b^3 - a^3$.
**Step:** With $a = 0.5$ and $b = 0.9$: $0.9^3 - 0.5^3 = 0.729 - 0.125$.
**Step:** $P(0.5 < X < 0.9) = 0.604$. Check: the interval has length $0.4$ and sits where the density is large, so a probability above $0.4$ is expected.

---

:: id=beta-23 kp=beta d=3 section=beta-sec3
? A beta distribution has $\alpha = 1$ and $\beta = 4$. Find $P(X \le 0.3)$. Round to 4 decimal places.

**Answer:** 0.7599
**Tolerance:** 0.0005

**Solution:**
**Step:** For $\alpha = 1$ the constant is $\Gamma(5)/(\Gamma(1)\Gamma(4)) = 24/6 = 4$, so $f(x) = 4(1 - x)^3$.
**Step:** The lower tail is $P(X \le x) = \displaystyle\int_0^x 4(1 - t)^3\,dt = \big[-(1 - t)^4\big]_0^x = 1 - (1 - x)^4$.
**Step:** With $x = 0.3$: $(1 - 0.3)^4 = 0.7^4 = 0.2401$.
**Step:** $P(X \le 0.3) = 1 - 0.2401 = 0.7599$. Check: the density is largest near $0$, so most of the mass lies in the lowest part of the range.

---

:: id=beta-24 kp=beta d=4 section=beta-sec3
? A beta distribution has $\alpha = 5$ and $\beta = 1$. Find its median, that is, the value $m$ with $P(X \le m) = 0.5$. Round to 4 decimal places.

**Answer:** 0.8706
**Tolerance:** 0.002

**Solution:**
**Step:** For $\beta = 1$ the constant is $\Gamma(6)/(\Gamma(5)\Gamma(1)) = 120/24 = 5$, so $f(x) = 5x^4$ and $P(X \le x) = \displaystyle\int_0^x 5t^4\,dt = x^5$.
**Step:** The median solves $P(X \le m) = 0.5$, that is $m^5 = 0.5$.
**Step:** Take the fifth root: $m = 0.5^{1/5} = e^{\ln 0.5/5} = e^{-0.1386} \approx 0.8706$.
**Step:** Check: $0.8706^5 \approx 0.5$. The median is near $1$, which fits a density that is strongly weighted toward the right, and it is a little above the mean $5/6 \approx 0.833$.

---

:: id=beta-25 kp=beta d=5 section=beta-sec3
? A beta distribution has $\alpha = \beta = 2$. Find $P(0.25 < X < 0.75)$. Round to 4 decimal places.

**Answer:** 0.6875

**Solution:**
**Step:** The constant is $\Gamma(4)/(\Gamma(2)\Gamma(2)) = 6$, so $f(x) = 6x(1 - x) = 6x - 6x^2$ on $(0, 1)$.
**Step:** Integrate term by term with the power rule: an antiderivative is $3x^2 - 2x^3$, and it is $0$ at $x = 0$, so the cdf is $F(x) = 3x^2 - 2x^3$.
**Step:** At the upper end, $F(0.75) = 3\times0.5625 - 2\times0.421875 = 1.6875 - 0.84375 = 0.84375$.
**Step:** At the lower end, $F(0.25) = 3\times0.0625 - 2\times0.015625 = 0.1875 - 0.03125 = 0.15625$.
**Step:** Subtract: $P(0.25 < X < 0.75) = 0.84375 - 0.15625 = 0.6875$. Check: the density is symmetric about $0.5$ and the two tails $F(0.25) = 0.15625$ and $1 - F(0.75) = 0.15625$ are equal, as symmetry requires.

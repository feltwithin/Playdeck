:: id=weibull-01 kp=weibull d=1 section=weibull-sec1
? A lifetime $X$ has a Weibull distribution with shape $\beta$ and scale $\delta$. Which expression equals $P(X > x)$?

1. $e^{-(x/\delta)^{\beta}}$
2. $e^{-(x/\beta)^{\delta}}$
3. $1 - e^{-(x/\delta)^{\beta}}$
4. $e^{-\beta x/\delta}$
5. $(x/\delta)^{\beta}e^{-x/\delta}$

**Correct:** 1

**Solution:**
**Step:** The Weibull density is $f(t) = \frac\beta\delta(t/\delta)^{\beta-1}e^{-(t/\delta)^\beta}$. The substitution $u = (t/\delta)^\beta$ gives $du = \frac\beta\delta(t/\delta)^{\beta-1}dt$, so the tail integral from $x$ to $\infty$ becomes $\int e^{-u}\,du$ and
$$P(X > x) = e^{-(x/\delta)^{\beta}}.$$
**Step:** The scale $\delta$ divides $x$ (it sets the unit) and the shape $\beta$ is the power, which rules out the option with the two swapped. The option $1 - e^{-(x/\delta)^\beta}$ is $P(X \le x)$, the cdf, not the survival probability.
**Step:** The last two options are not Weibull formulas. A check: at $x = \delta$ the correct formula gives $e^{-1}$ for every $\beta$, which is what a scale parameter should do.

---

:: id=weibull-02 kp=weibull d=1 section=weibull-sec1
? A component has a lifetime in hours with a Weibull distribution, $\beta = 2$ and $\delta = 10$. Find $P(X > 10)$. Round to 4 decimal places.

**Answer:** 0.3679
**Tolerance:** 0.0005

**Solution:**
**Step:** For a Weibull variable the survival probability is $P(X > x) = e^{-(x/\delta)^\beta}$, with scale $\delta$ and shape $\beta$.
**Step:** Here $x/\delta = 10/10 = 1$, and $1^2 = 1$, so $P(X > 10) = e^{-1}$.
**Step:** $e^{-1} \approx 0.3679$. Check: $x$ equals the scale $\delta$, and at $x = \delta$ the survival probability is $e^{-1}$ whatever $\beta$ is.

---

:: id=weibull-03 kp=weibull d=1 section=weibull-sec1
? A lamp has a lifetime in thousands of hours with a Weibull distribution, $\beta = 1$ and $\delta = 5$. Find $P(X > 10)$. Round to 4 decimal places.

**Answer:** 0.1353
**Tolerance:** 0.0005

**Solution:**
**Step:** Recall $P(X > x) = e^{-(x/\delta)^\beta}$ for a Weibull variable with shape $\beta$ and scale $\delta$.
**Step:** The ratio is $x/\delta = 10/5 = 2$, and with $\beta = 1$ the power leaves it as $2$.
**Step:** $P(X > 10) = e^{-2} \approx 0.1353$. This is the exponential survival probability with rate $\lambda = 1/5$, because $\beta = 1$ is the exponential case.

---

:: id=weibull-04 kp=weibull d=2 section=weibull-sec1
? The lifetime of a bearing in hours has a Weibull distribution with $\beta = 2$ and $\delta = 1000$. Find the probability that a bearing lasts more than $800$ hours. Round to 4 decimal places.

**Answer:** 0.5273
**Tolerance:** 0.0005

**Solution:**
**Step:** "Lasts more than $800$ hours" is $P(X > 800)$, a survival probability, so use $P(X > x) = e^{-(x/\delta)^\beta}$ with $\delta$ the scale and $\beta$ the shape.
**Step:** The ratio is $x/\delta = 800/1000 = 0.8$, and squaring it gives $0.8^2 = 0.64$.
**Step:** $P(X > 800) = e^{-0.64} \approx 0.5273$. Check: $800$ is below the scale $1000$, so the survival probability must be above $e^{-1} \approx 0.37$, and it is.

---

:: id=weibull-05 kp=weibull d=2 section=weibull-sec1
? A battery has a lifetime in years with a Weibull distribution, $\beta = 0.5$ and $\delta = 4$. Find $P(X > 9)$. Round to 4 decimal places.

**Answer:** 0.2231
**Tolerance:** 0.0005

**Solution:**
**Step:** Use $P(X > x) = e^{-(x/\delta)^\beta}$, where $\delta$ is the scale and $\beta$ the shape. A shape of $0.5$ means a square root.
**Step:** $x/\delta = 9/4 = 2.25$, and $2.25^{0.5} = \sqrt{2.25} = 1.5$.
**Step:** $P(X > 9) = e^{-1.5} \approx 0.2231$. Check: $9$ is beyond the scale $4$, so the probability should be below $e^{-1} \approx 0.3679$.

---

:: id=weibull-06 kp=weibull d=3 section=weibull-sec1
? A cooling fan has a lifetime in hours with a Weibull distribution, $\beta = 3$ and $\delta = 200$. Find the probability that it lasts more than $150$ hours. Round to 4 decimal places.

**Answer:** 0.6558
**Tolerance:** 0.0005

**Solution:**
**Step:** The survival probability for a Weibull lifetime is
$$P(X > x) = e^{-(x/\delta)^{\beta}},$$
where $\delta = 200$ is the scale and $\beta = 3$ is the shape. We need $x = 150$.
**Step:** Form the ratio: $150/200 = 0.75$. Then cube it: $0.75^3 = 0.421875$.
**Step:** $P(X > 150) = e^{-0.421875} \approx 0.6558$.
**Step:** Check: $150 < \delta$, so the survival probability should be above $e^{-1}$. A large shape makes the early survival even higher than for $\beta = 1$ (which would give $e^{-0.75} \approx 0.47$), because wear-out failures come late.

---

:: id=weibull-07 kp=weibull d=3 section=weibull-sec1
? A cable has a lifetime in months with a Weibull distribution, $\beta = 1.5$ and $\delta = 30$. Find $P(X > 45)$. Round to 4 decimal places.

**Answer:** 0.1593
**Tolerance:** 0.0005

**Solution:**
**Step:** Recall $P(X > x) = e^{-(x/\delta)^\beta}$ for a Weibull variable with scale $\delta = 30$ and shape $\beta = 1.5$.
**Step:** The ratio is $45/30 = 1.5$. Raising it to the power $1.5$ means $1.5^{1.5} = 1.5\times\sqrt{1.5}$.
**Step:** $\sqrt{1.5} \approx 1.2247$, so $1.5^{1.5} \approx 1.8371$.
**Step:** $P(X > 45) = e^{-1.8371} \approx 0.1593$. Check: $45$ is well beyond the scale $30$, so a value well below $e^{-1} \approx 0.37$ is right.

---

:: id=weibull-08 kp=weibull d=4 section=weibull-sec1
? A lifetime $X$ has a Weibull distribution with shape $\beta = 2$ and an unknown scale $\delta$. The probability that it lasts more than $100$ hours is $e^{-4}$. Find $\delta$.

**Answer:** 50

**Solution:**
**Step:** For a Weibull lifetime, $P(X > x) = e^{-(x/\delta)^\beta}$. We know the survival probability at $x = 100$ and the shape $\beta = 2$, and we want $\delta$, so we match exponents.
**Step:** Setting $e^{-(100/\delta)^2} = e^{-4}$ and removing the exponentials gives $(100/\delta)^2 = 4$.
**Step:** Take the positive square root: $100/\delta = 2$. Solving, $\delta = 100/2 = 50$ hours.
**Step:** Check: with $\delta = 50$ we get $(100/50)^2 = 4$, so $P(X > 100) = e^{-4}$ as given. A negative root is not allowed because $\delta > 0$.

---

:: id=weibull-09 kp=weibull d=1 section=weibull-sec2
? A pump has a lifetime in years with a Weibull distribution, $\beta = 2$ and $\delta = 5$. Find $P(X \le 5)$. Round to 4 decimal places.

**Answer:** 0.6321
**Tolerance:** 0.0005

**Solution:**
**Step:** "At most" is the cdf. For a Weibull variable, $P(X \le x) = 1 - e^{-(x/\delta)^\beta}$, the complement of the survival probability.
**Step:** $x/\delta = 5/5 = 1$, so the power is $1$ and $P(X \le 5) = 1 - e^{-1}$.
**Step:** $1 - 0.3679 = 0.6321$. Check: at $x = \delta$ the cdf is $1 - e^{-1}$ for every shape.

---

:: id=weibull-10 kp=weibull d=2 section=weibull-sec2
? A switch has a lifetime in years with a Weibull distribution, $\beta = 2$ and $\delta = 100$. Find the probability that it fails before year $50$. Round to 4 decimal places.

**Answer:** 0.2212
**Tolerance:** 0.0005

**Solution:**
**Step:** Failing before year $50$ is $P(X \le 50)$, the cdf. The formula is $P(X \le x) = 1 - e^{-(x/\delta)^\beta}$ with scale $\delta = 100$ and shape $\beta = 2$.
**Step:** $x/\delta = 50/100 = 0.5$, and $0.5^2 = 0.25$.
**Step:** $P(X \le 50) = 1 - e^{-0.25} \approx 1 - 0.7788 = 0.2212$. Check: $50$ is half the scale, so a small failure probability is expected.

---

:: id=weibull-11 kp=weibull d=3 section=weibull-sec2
? A bearing has a lifetime in hours with a Weibull distribution, $\beta = 2$ and $\delta = 100$. Find $P(50 < X < 150)$. Round to 4 decimal places.

**Answer:** 0.6734
**Tolerance:** 0.0005

**Solution:**
**Step:** For a window, subtract survival probabilities:
$$P(a < X < b) = P(X > a) - P(X > b),$$
with $P(X > x) = e^{-(x/\delta)^\beta}$. Here $a = 50$ and $b = 150$.
**Step:** At $a = 50$: $(0.5)^2 = 0.25$, so $P(X > 50) = e^{-0.25} \approx 0.7788$.
**Step:** At $b = 150$: $(1.5)^2 = 2.25$, so $P(X > 150) = e^{-2.25} \approx 0.1054$.
**Step:** Subtract: $0.7788 - 0.1054 = 0.6734$. Check: the answer is smaller than $P(X > 50)$, as it must be.

---

:: id=weibull-12 kp=weibull d=3 section=weibull-sec2
? A valve has a lifetime in years with a Weibull distribution, $\beta = 3$ and $\delta = 10$. Find the probability that it fails between year $8$ and year $12$. Round to 4 decimal places.

**Answer:** 0.4217
**Tolerance:** 0.0005

**Solution:**
**Step:** "Fails between $8$ and $12$" is $P(8 < X < 12) = P(X > 8) - P(X > 12)$, using $P(X > x) = e^{-(x/\delta)^\beta}$ with $\delta = 10$ and $\beta = 3$.
**Step:** At $x = 8$: $(0.8)^3 = 0.512$, so $P(X > 8) = e^{-0.512} \approx 0.5993$.
**Step:** At $x = 12$: $(1.2)^3 = 1.728$, so $P(X > 12) = e^{-1.728} \approx 0.1776$.
**Step:** $0.5993 - 0.1776 = 0.4217$. Check: the window is centred on $\delta = 10$, where most of the mass lies for a wear-out shape, so a probability near $0.4$ is plausible.

---

:: id=weibull-13 kp=weibull d=3 section=weibull-sec2
? A lifetime $X$ has a Weibull distribution with shape $\beta$ and scale $\delta$. Which statements are true?

I. $P(X \le x) = 1 - e^{-(x/\delta)^\beta}$.

II. $P(a < X < b) = P(X > a) - P(X > b)$.

III. $P(X > x)$ increases as $x$ increases.

1. I only
2. I and II only
3. II and III only
4. I and III only
5. I, II and III

**Correct:** 2

**Solution:**
**Step:** Statement I: the cdf is one minus the survival probability, and $P(X > x) = e^{-(x/\delta)^\beta}$, so I is true.
**Step:** Statement II: surviving past $a$ means failing in $(a, b)$ or surviving past $b$. Removing the second leaves the window, so II is true.
**Step:** Statement III: as $x$ grows, $(x/\delta)^\beta$ grows, so $e^{-(x/\delta)^\beta}$ shrinks. The survival probability falls with time, so III is false.
**Step:** I and II are true and III is false, so the answer is option 2.

---

:: id=weibull-14 kp=weibull d=4 section=weibull-sec2
? A sensor has a lifetime in years with a Weibull distribution, $\beta = 0.5$ and $\delta = 2$. Find $P(1 < X < 9)$. Round to 4 decimal places.

**Answer:** 0.3732
**Tolerance:** 0.0005

**Solution:**
**Step:** Use $P(a < X < b) = P(X > a) - P(X > b)$ with $P(X > x) = e^{-(x/\delta)^\beta}$. A shape of $0.5$ means each power is a square root.
**Step:** At $a = 1$: $(1/2)^{0.5} = \sqrt{0.5} \approx 0.7071$, so $P(X > 1) = e^{-0.7071} \approx 0.4931$.
**Step:** At $b = 9$: $(9/2)^{0.5} = \sqrt{4.5} \approx 2.1213$, so $P(X > 9) = e^{-2.1213} \approx 0.1199$.
**Step:** The difference is $0.4931 - 0.1199 = 0.3732$.
**Step:** Check: with $\beta < 1$ the failure risk falls with age, so many failures come early. Here $P(X \le 1) \approx 0.51$, which agrees with the left-heavy shape.

---

:: id=weibull-15 kp=weibull d=4 section=weibull-sec2
? A bearing has a lifetime in hours with a Weibull distribution, $\beta = 2$ and $\delta = 100$. Given that it has already lasted $100$ hours, find the probability that it lasts more than $150$ hours, $P(X > 150 \mid X > 100)$. Round to 4 decimal places.

**Answer:** 0.2865
**Tolerance:** 0.0005

**Solution:**
**Step:** Conditional probability says $P(A \mid B) = \dfrac{P(A \cap B)}{P(B)}$. Here $A = \{X > 150\}$ is inside $B = \{X > 100\}$, so $A \cap B = A$ and the ratio is $\dfrac{P(X > 150)}{P(X > 100)}$.
**Step:** Survival probabilities: $P(X > 150) = e^{-(1.5)^2} = e^{-2.25}$ and $P(X > 100) = e^{-(1)^2} = e^{-1}$.
**Step:** Divide: $e^{-2.25}/e^{-1} = e^{-1.25} \approx 0.2865$.
**Step:** Compare with the exponential distribution, which is memoryless: it would give $P(X > 50) = e^{-0.5}$ for the next $50$ hours, whatever the age. For $\beta = 2$ the answer $0.2865$ is lower than the unconditional $P(X > 50) \approx 0.7788$, because an old part is more likely to fail.

---

:: id=weibull-16 kp=weibull d=5 section=weibull-sec2
? A lifetime $X$ in hours has a Weibull distribution with $\beta = 2$ and $\delta = 100$. Find the time $x$ by which $90\%$ of the parts have failed, so that $P(X \le x) = 0.9$. Round to 2 decimal places.

**Answer:** 151.74
**Tolerance:** 0.02

**Solution:**
**Step:** We need $P(X \le x) = 1 - e^{-(x/\delta)^\beta} = 0.9$ for $\delta = 100$ and $\beta = 2$. This is the cdf run backwards: given the probability, find $x$.
**Step:** Rearrange: $e^{-(x/\delta)^\beta} = 0.1$. Take the natural log of both sides: $-(x/\delta)^\beta = \ln 0.1 = -\ln 10$, so $(x/100)^2 = \ln 10 \approx 2.3026$.
**Step:** Undo the power with a square root: $x/100 = \sqrt{2.3026} \approx 1.5174$, so $x \approx 151.74$ hours.
**Step:** Check by going forward: $(1.5174)^2 \approx 2.3026$ gives $P(X > x) = e^{-2.3026} = 0.1$, so $P(X \le x) = 0.9$.
**Step:** Sanity check: $90\%$ failing needs a time above the scale $\delta = 100$ (where only $63\%$ have failed), and $151.74$ is.

---

:: id=weibull-17 kp=weibull d=1 section=weibull-sec3
? A lifetime has a Weibull distribution with shape $\beta = 1$ and scale $\delta = 8$ hours. Which distribution is this?

1. Exponential with rate $\lambda = \tfrac18$
2. Exponential with rate $\lambda = 8$
3. Uniform on $(0, 8)$
4. Gamma with shape $8$
5. Normal with mean $8$

**Correct:** 1

**Solution:**
**Step:** With $\beta = 1$ the Weibull density is $f(x) = \frac1\delta\,(x/\delta)^0 e^{-x/\delta} = \frac1\delta e^{-x/\delta}$, which matches the exponential density $\lambda e^{-\lambda x}$ with $\lambda = \frac1\delta$.
**Step:** Here $\delta = 8$, so $\lambda = \tfrac18$, which is option 1. The option with $\lambda = 8$ forgets that the scale is the mean, not the rate.
**Step:** The survival probability confirms it: $e^{-(x/8)^1} = e^{-x/8}$. A uniform density is flat and a normal is symmetric, and neither has this tail.

---

:: id=weibull-18 kp=weibull d=1 section=weibull-sec3
? A lifetime in years has a Weibull distribution with $\beta = 1$ and $\delta = 8$. Find $E[X]$.

**Answer:** 8

**Solution:**
**Step:** The mean of a Weibull variable is $E[X] = \delta\,\Gamma\!\left(1 + \frac1\beta\right)$, where $\delta$ is the scale and $\beta$ the shape.
**Step:** With $\beta = 1$ the argument is $1 + 1 = 2$, and $\Gamma(2) = 1! = 1$.
**Step:** So $E[X] = 8\times1 = 8$ years. Check: $\beta = 1$ is the exponential distribution with mean $1/\lambda = \delta$.

---

:: id=weibull-19 kp=weibull d=2 section=weibull-sec3
? A bearing has a lifetime in hours with a Weibull distribution, $\beta = 2$ and $\delta = 250$. Given $\Gamma(1.5) \approx 0.8862$, find $E[X]$. Round to 2 decimal places.

**Answer:** 221.55
**Tolerance:** 0.02

**Solution:**
**Step:** Use $E[X] = \delta\,\Gamma\!\left(1 + \frac1\beta\right)$, with scale $\delta = 250$ and shape $\beta = 2$.
**Step:** The argument is $1 + \frac12 = 1.5$, and we are given $\Gamma(1.5) \approx 0.8862$.
**Step:** $E[X] = 250\times0.8862 = 221.55$ hours. Check: the mean is a little below $\delta = 250$, as for $\beta = 2$.

---

:: id=weibull-20 kp=weibull d=2 section=weibull-sec3
? A fuse has a lifetime in hours with a Weibull distribution, $\beta = 0.5$ and $\delta = 10$. Find $E[X]$.

**Answer:** 20

**Solution:**
**Step:** The mean is $E[X] = \delta\,\Gamma(1 + 1/\beta)$. With $\beta = 0.5$, $1/\beta = 2$, so the argument is $3$.
**Step:** $\Gamma(3) = 2! = 2$, from $\Gamma(n) = (n-1)!$.
**Step:** $E[X] = 10\times2 = 20$ hours. Check: for $\beta < 1$ the mean is larger than $\delta$, because a few very long lifetimes pull it up.

---

:: id=weibull-21 kp=weibull d=3 section=weibull-sec3
? A coating has a lifetime in years with a Weibull distribution, $\beta = \tfrac13$ and $\delta = 2$. Find $E[X]$.

**Answer:** 12

**Solution:**
**Step:** Use $E[X] = \delta\,\Gamma\!\left(1 + \frac1\beta\right)$ for a Weibull lifetime with scale $\delta = 2$ and shape $\beta = \frac13$.
**Step:** Since $\frac1\beta = 3$, the argument is $1 + 3 = 4$.
**Step:** $\Gamma(4) = 3! = 6$, because $\Gamma(n) = (n-1)!$ for whole numbers.
**Step:** $E[X] = 2\times6 = 12$ years. Check: a shape well below $1$ gives a heavy right tail, so a mean far above the scale $\delta = 2$ is expected.

---

:: id=weibull-22 kp=weibull d=3 section=weibull-sec3
? A lifetime $X$ in hours has a Weibull distribution with $\beta = 2$ and an unknown scale $\delta$. Its mean is $50$ hours. Given $\Gamma(1.5) \approx 0.8862$, find $\delta$. Round to 2 decimal places.

**Answer:** 56.42
**Tolerance:** 0.02

**Solution:**
**Step:** The mean formula is $E[X] = \delta\,\Gamma\!\left(1 + \frac1\beta\right)$. Here $\beta = 2$, so $E[X] = \delta\,\Gamma(1.5)$.
**Step:** Substitute the known values: $50 = \delta\times0.8862$.
**Step:** Divide both sides by $0.8862$: $\delta = 50/0.8862 \approx 56.42$ hours.
**Step:** Check: $56.42\times0.8862 \approx 50.0$. The scale is bigger than the mean, which fits $\beta = 2$.

---

:: id=weibull-23 kp=weibull d=4 section=weibull-sec3
? A seal has a lifetime in years with a Weibull distribution, $\beta = 0.8$ and $\delta = 100$. Given $\Gamma(2.25) \approx 1.1330$, find $E[X]$. Round to 2 decimal places.

**Answer:** 113.30
**Tolerance:** 0.02

**Solution:**
**Step:** The mean of a Weibull variable is $E[X] = \delta\,\Gamma\!\left(1 + \frac1\beta\right)$. We must first find the argument of $\Gamma$ from $\beta$.
**Step:** $\frac1\beta = \frac1{0.8} = 1.25$, so $1 + \frac1\beta = 2.25$. This is exactly the value that was given.
**Step:** Multiply: $E[X] = 100\times1.1330 = 113.30$ years.
**Step:** Check: $\beta < 1$ again puts the mean above $\delta = 100$, and $113.30 > 100$. A common slip is to use $\Gamma(\beta)$ or $\Gamma(1 + \beta)$, which would give a different argument.

---

:: id=weibull-24 kp=weibull d=3 section=weibull-sec3
? A lifetime $X$ in hours has a Weibull distribution with $\beta = 1$ and mean $4$. Find $P(X > 6)$. Round to 4 decimal places.

**Answer:** 0.2231
**Tolerance:** 0.0005

**Solution:**
**Step:** The mean is $E[X] = \delta\,\Gamma(1 + 1/\beta)$. For $\beta = 1$ this is $\delta\,\Gamma(2) = \delta$, so the scale is the mean: $\delta = 4$.
**Step:** The survival formula $P(X > x) = e^{-(x/\delta)^\beta}$ then reads $P(X > 6) = e^{-(6/4)^1}$. The ratio is $6/4 = 1.5$ and the power $1$ leaves it unchanged.
**Step:** So $P(X > 6) = e^{-1.5}$.
**Step:** $e^{-1.5} \approx 0.2231$. Check: the same answer comes from the exponential distribution with $\lambda = \tfrac14$, which is what $\beta = 1$ means.

---

:: id=weibull-25 kp=weibull d=5 section=weibull-sec3
? A lifetime $X$ has a Weibull distribution with $\beta = 2$ and any scale $\delta$. Find the probability that $X$ exceeds its own mean, $P(X > E[X])$. Use $\Gamma(1.5) = \tfrac{\sqrt\pi}{2}$ and round to 4 decimal places.

**Answer:** 0.4559
**Tolerance:** 0.0005

**Solution:**
**Step:** The mean is $E[X] = \delta\,\Gamma(1.5) = \delta\,\tfrac{\sqrt\pi}{2}$ for $\beta = 2$, using $E[X] = \delta\,\Gamma(1 + 1/\beta)$. We then need the survival probability at this value: $P(X > x) = e^{-(x/\delta)^\beta}$.
**Step:** Substitute $x = E[X]$: the ratio is $x/\delta = \tfrac{\sqrt\pi}2$. The scale $\delta$ cancels, so the answer does not depend on it.
**Step:** Square the ratio: $\left(\tfrac{\sqrt\pi}{2}\right)^2 = \tfrac\pi4 \approx 0.7854$.
**Step:** $P(X > E[X]) = e^{-\pi/4} \approx 0.4559$.
**Step:** Check: for a symmetric distribution this would be $0.5$. A little below $0.5$ means the mean sits slightly to the right of the median, which is typical of a right-skewed density.

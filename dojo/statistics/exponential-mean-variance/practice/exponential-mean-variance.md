:: id=exponential-mean-variance-01 kp=exponential-mean-variance d=1 section=exponential-mean-variance-sec1
? Given $X \sim \text{Exp}\left(\dfrac18\right)$, find $E[X]$.

**Answer:** 8

**Solution:**
**Step:** For an exponential random variable $X \sim \text{Exp}(\lambda)$, the mean is the reciprocal of the rate: $E[X] = \dfrac1\lambda$.
**Step:** Here $\lambda = \tfrac18$, so $E[X] = \dfrac{1}{1/8} = 8$.
**Step:** Check: a small rate means rare events and a long average wait, and $\lambda = \tfrac18$ is small while $8$ is large.

---

:: id=exponential-mean-variance-02 kp=exponential-mean-variance d=1 section=exponential-mean-variance-sec1
? Given $X \sim \text{Exp}(0.4)$, find $E[X]$.

**Answer:** 2.5

**Solution:**
**Step:** The mean of $X \sim \text{Exp}(\lambda)$ is $E[X] = \dfrac1\lambda$, where $\lambda$ is the rate parameter.
**Step:** Read off $\lambda = 0.4$ and substitute: $E[X] = \dfrac1{0.4} = 2.5$.
**Step:** Check: $0.4$ is a bit under one half, so the reciprocal is a bit over $2$, and $2.5$ is.

---

:: id=exponential-mean-variance-03 kp=exponential-mean-variance d=2 section=exponential-mean-variance-sec1
? Given $X \sim \text{Exp}\left(\dfrac34\right)$, find $E[X]$. Give an exact fraction.

**Answer:** \frac{4}{3}

**Solution:**
**Step:** For $X \sim \text{Exp}(\lambda)$, $E[X] = \dfrac1\lambda$. The mean is the reciprocal of the rate, and the reciprocal of a fraction swaps its numerator and denominator.
**Step:** With $\lambda = \tfrac34$ we get $E[X] = \dfrac{1}{3/4} = \dfrac43$.
**Step:** Check: $\lambda < 1$, so the mean must be above $1$, and $\tfrac43 \approx 1.33$ is.

---

:: id=exponential-mean-variance-04 kp=exponential-mean-variance d=2 section=exponential-mean-variance-sec1
? Given $X \sim \text{Exp}\left(\dfrac{\sqrt5}{5}\right)$, find $E[X]$.

**Answer:** \sqrt{5}

**Solution:**
**Step:** The mean of $X \sim \text{Exp}(\lambda)$ is $E[X] = \dfrac1\lambda$, whatever form $\lambda$ takes.
**Step:** Here $\lambda = \dfrac{\sqrt5}{5}$, so $E[X] = \dfrac{5}{\sqrt5}$.
**Step:** Rationalise: $\dfrac{5}{\sqrt5} = \dfrac{5\sqrt5}{5} = \sqrt5$. Check: $\lambda = \tfrac{\sqrt5}{5} = \tfrac1{\sqrt5} \approx 0.447$, and its reciprocal is $\sqrt5 \approx 2.236$.

---

:: id=exponential-mean-variance-05 kp=exponential-mean-variance d=3 section=exponential-mean-variance-sec1
? The mean of an exponential random variable $X$ is $E[X] = 12$. Find its rate $\lambda$. Give an exact fraction.

**Answer:** \frac{1}{12}

**Solution:**
**Step:** For $X \sim \text{Exp}(\lambda)$, $E[X] = \dfrac1\lambda$. This relation works in both directions: if the mean is known, the rate is its reciprocal.
**Step:** Set up the equation $\dfrac1\lambda = 12$.
**Step:** Solve for $\lambda$ by taking reciprocals of both sides: $\lambda = \dfrac1{12}$.
**Step:** Check: a rate of $\tfrac1{12}$ per unit of time means one event every $12$ units on average, which is the mean we started with.

---

:: id=exponential-mean-variance-06 kp=exponential-mean-variance d=1 section=exponential-mean-variance-sec2
? The time $X$, in minutes, between two customers entering a bank is modeled by $X \sim \text{Exp}(4)$. What is the average time between customers, in seconds?

**Answer:** 15

**Solution:**
**Step:** For $X \sim \text{Exp}(\lambda)$ the mean is $E[X] = \dfrac1\lambda$, in the unit of $X$. Here $X$ is in minutes and $\lambda = 4$ per minute.
**Step:** $E[X] = \tfrac14$ minute.
**Step:** The question asks for seconds, and one minute is $60$ seconds, so $\tfrac14 \cdot 60 = 15$ seconds.
**Step:** Check: four customers a minute is one every $15$ seconds.

---

:: id=exponential-mean-variance-07 kp=exponential-mean-variance d=2 section=exponential-mean-variance-sec2
? The time $X$, in hours, between two users logging in to a network is modeled by $X \sim \text{Exp}(2)$. What is the average time until the next user logs in, in minutes?

**Answer:** 30

**Solution:**
**Step:** The mean of $X \sim \text{Exp}(\lambda)$ is $E[X] = \dfrac1\lambda$, in the unit of $X$. Here $X$ is in hours and $\lambda = 2$ per hour.
**Step:** Take the reciprocal of the rate: $E[X] = \tfrac12$ hour, which is the mean in the unit of $X$.
**Step:** Convert to minutes by multiplying by $60$: $\tfrac12 \cdot 60 = 30$ minutes.
**Step:** Check: two logins an hour is one every $30$ minutes.

---

:: id=exponential-mean-variance-08 kp=exponential-mean-variance d=3 section=exponential-mean-variance-sec2
? The time $X$, in hours, between two orders at a cafe is modeled by $X \sim \text{Exp}(8)$. If an order has just been placed, what is the average time until the next order, in minutes? Give a decimal.

**Answer:** 7.5

**Solution:**
**Step:** For $X \sim \text{Exp}(\lambda)$, $E[X] = \dfrac1\lambda$, in the unit of $X$. The rate $\lambda = 8$ is per hour, so the mean comes out in hours first.
**Step:** Take the reciprocal of the rate: $E[X] = \tfrac18$ hour, still in the unit of $X$.
**Step:** Convert to minutes: $\tfrac18 \cdot 60 = 7.5$ minutes.
**Step:** Check: $60$ minutes divided by $8$ orders is $7.5$ minutes per order, the same number. The conversion must be done after taking the reciprocal, not before.

---

:: id=exponential-mean-variance-09 kp=exponential-mean-variance d=3 section=exponential-mean-variance-sec2
? The time between two calls to a support line is exponential, with an average of $4$ minutes. Find the rate $\lambda$ of the distribution in calls per hour.

**Answer:** 15

**Solution:**
**Step:** For $X \sim \text{Exp}(\lambda)$, $E[X] = \dfrac1\lambda$, so the rate is the reciprocal of the mean. The rate must be in the unit we are asked for, calls per hour.
**Step:** The mean is $4$ minutes, so the rate is $\tfrac14$ call per minute.
**Step:** There are $60$ minutes in an hour, so $\lambda = \tfrac14 \cdot 60 = 15$ calls per hour.
**Step:** Check: one call every $4$ minutes fits $15$ times into an hour.

---

:: id=exponential-mean-variance-10 kp=exponential-mean-variance d=4 section=exponential-mean-variance-sec2
? The time $X$, in seconds, between two photons hitting a sensor is modeled by $X \sim \text{Exp}(0.05)$. What is the average time between photons, in minutes? Give an exact fraction.

**Answer:** \frac{1}{3}

**Solution:**
**Step:** For $X \sim \text{Exp}(\lambda)$, $E[X] = \dfrac1\lambda$, in the unit of $X$. Here $X$ is in seconds, so the mean comes out in seconds and we convert at the end.
**Step:** $E[X] = \dfrac1{0.05} = 20$ seconds.
**Step:** One minute is $60$ seconds, so to go from seconds to minutes we divide by $60$: $\dfrac{20}{60} = \dfrac13$ minute.
**Step:** Check: $\tfrac13$ minute is $20$ seconds, the mean we found. Going to a larger unit makes the number smaller, so a number below $20$ is expected.

---

:: id=exponential-mean-variance-11 kp=exponential-mean-variance d=1 section=exponential-mean-variance-sec3
? Given $X \sim \text{Exp}(0.5)$, find $\operatorname{Var}[X]$.

**Answer:** 4

**Solution:**
**Step:** For $X \sim \text{Exp}(\lambda)$ the variance is $\operatorname{Var}[X] = \dfrac1{\lambda^2}$, with the rate squared in the denominator.
**Step:** Here $\lambda = 0.5$, so $\lambda^2 = 0.25$.
**Step:** $\operatorname{Var}[X] = \dfrac1{0.25} = 4$. Check: the mean is $2$ and so is the standard deviation, and $2^2 = 4$.

---

:: id=exponential-mean-variance-12 kp=exponential-mean-variance d=2 section=exponential-mean-variance-sec3
? Given $X \sim \text{Exp}(0.25)$, find $\operatorname{Var}[X]$.

**Answer:** 16

**Solution:**
**Step:** The variance of $X \sim \text{Exp}(\lambda)$ is $\operatorname{Var}[X] = \dfrac1{\lambda^2}$.
**Step:** The rate is $\lambda = 0.25 = \tfrac14$, so $\lambda^2 = \tfrac1{16}$.
**Step:** $\operatorname{Var}[X] = \dfrac1{1/16} = 16$. Check: the standard deviation is $\tfrac1\lambda = 4$, and $4^2 = 16$.

---

:: id=exponential-mean-variance-13 kp=exponential-mean-variance d=2 section=exponential-mean-variance-sec3
? Given $X \sim \text{Exp}(0.05)$, find $\operatorname{SD}[X]$.

**Answer:** 20

**Solution:**
**Step:** The standard deviation is the square root of the variance. For $X \sim \text{Exp}(\lambda)$, $\operatorname{Var}[X] = \dfrac1{\lambda^2}$, so $\operatorname{SD}[X] = \sqrt{\dfrac1{\lambda^2}} = \dfrac1\lambda$.
**Step:** With $\lambda = 0.05$, $\operatorname{SD}[X] = \dfrac1{0.05}$.
**Step:** That equals $20$. Check: the mean of an exponential distribution is also $\tfrac1\lambda$, so the standard deviation and the mean should match, and both are $20$.

---

:: id=exponential-mean-variance-14 kp=exponential-mean-variance d=3 section=exponential-mean-variance-sec3
? Given $X \sim \text{Exp}\left(\dfrac49\right)$, find $\operatorname{SD}[X]$. Give an exact fraction.

**Answer:** \frac{9}{4}

**Solution:**
**Step:** For $X \sim \text{Exp}(\lambda)$, $\operatorname{Var}[X] = \dfrac1{\lambda^2}$, and the standard deviation is the square root: $\operatorname{SD}[X] = \dfrac1\lambda$.
**Step:** The rate is $\lambda = \tfrac49$, so $\operatorname{SD}[X] = \dfrac{1}{4/9}$.
**Step:** Taking the reciprocal of the fraction gives $\operatorname{SD}[X] = \dfrac94$.
**Step:** Check: the variance would be $\left(\tfrac94\right)^2 = \tfrac{81}{16}$, and $\tfrac{1}{\lambda^2} = \tfrac{1}{16/81} = \tfrac{81}{16}$ agrees.

---

:: id=exponential-mean-variance-15 kp=exponential-mean-variance d=3 section=exponential-mean-variance-sec3
? Given $X \sim \text{Exp}\left(\dfrac27\right)$, find $\operatorname{Var}[X]$. Give an exact fraction.

**Answer:** \frac{49}{4}

**Solution:**
**Step:** The variance of $X \sim \text{Exp}(\lambda)$ is $\operatorname{Var}[X] = \dfrac1{\lambda^2}$. The rate is squared before taking the reciprocal.
**Step:** For $\lambda = \tfrac27$, $\lambda^2 = \tfrac{4}{49}$.
**Step:** $\operatorname{Var}[X] = \dfrac{1}{4/49} = \dfrac{49}{4}$.
**Step:** Check: the standard deviation is $\tfrac1\lambda = \tfrac72$, and $\left(\tfrac72\right)^2 = \tfrac{49}{4}$. Squaring only the numerator, a common slip, would give a different value.

---

:: id=exponential-mean-variance-16 kp=exponential-mean-variance d=4 section=exponential-mean-variance-sec3
? An exponential random variable $X$ has variance $\operatorname{Var}[X] = 100$. Find its mean $E[X]$.

**Answer:** 10

**Solution:**
**Step:** For $X \sim \text{Exp}(\lambda)$, $\operatorname{Var}[X] = \dfrac1{\lambda^2}$ and $E[X] = \dfrac1\lambda$. The mean is the square root of the variance, because $\sqrt{1/\lambda^2} = 1/\lambda$ with $\lambda > 0$.
**Step:** Solve for the rate: $\dfrac1{\lambda^2} = 100$ gives $\lambda^2 = \dfrac1{100}$, so $\lambda = \dfrac1{10}$ (the rate is positive).
**Step:** Then $E[X] = \dfrac1\lambda = 10$.
**Step:** Check: with mean $10$ the variance is $10^2 = 100$, as given.

---

:: id=exponential-mean-variance-17 kp=exponential-mean-variance d=3 section=exponential-mean-variance-sec3
? The time $X$, in minutes, between two buses is exponential with an average of $6$ minutes. Find $\operatorname{Var}[X]$. (Give the number only; the unit is minutes squared.)

**Answer:** 36

**Solution:**
**Step:** For $X \sim \text{Exp}(\lambda)$, $E[X] = \dfrac1\lambda$ and $\operatorname{Var}[X] = \dfrac1{\lambda^2}$. The variance is the square of the mean.
**Step:** The mean is $6$, so $\dfrac1\lambda = 6$ and $\lambda = \tfrac16$ per minute.
**Step:** $\operatorname{Var}[X] = \dfrac1{\lambda^2} = 6^2 = 36$.
**Step:** Check: the standard deviation is $6$ minutes, the same as the mean, and its square is $36$ minutes squared.

---

:: id=exponential-mean-variance-18 kp=exponential-mean-variance d=4 section=exponential-mean-variance-sec3
? Let $X \sim \text{Exp}(0.5)$ and $Y = 3X + 2$. Find $\operatorname{Var}[Y]$.

**Answer:** 36

**Solution:**
**Step:** Two facts are needed. For $X \sim \text{Exp}(\lambda)$, $\operatorname{Var}[X] = \dfrac1{\lambda^2}$. And for constants $a$ and $b$, $\operatorname{Var}[aX + b] = a^2\operatorname{Var}[X]$: shifting by $b$ does not change the spread, and scaling by $a$ multiplies the variance by $a^2$.
**Step:** First find $\operatorname{Var}[X]$. With $\lambda = 0.5$, $\operatorname{Var}[X] = \dfrac1{0.25} = 4$.
**Step:** Now apply the scaling rule with $a = 3$ and $b = 2$: the $+2$ drops out, and the factor $3$ is squared.
$$\operatorname{Var}[Y] = 3^2 \cdot 4 = 36.$$
**Step:** Check: $\operatorname{SD}[X] = 2$, so $\operatorname{SD}[Y] = 3 \cdot 2 = 6$, and $6^2 = 36$.

---

:: id=exponential-mean-variance-19 kp=exponential-mean-variance d=3 section=exponential-mean-variance-sec4
? Evaluate $\displaystyle\int_0^\infty 4x e^{-4x}\,dx$. Give a decimal.

**Answer:** 0.25

**Solution:**
**Step:** This integral is $E[X]$ for $X \sim \text{Exp}(4)$, since $\lambda x e^{-\lambda x}$ with $\lambda = 4$ is $x$ times the density. We evaluate it by parts: $\int u\,v'\,dx = uv - \int u'v\,dx$.
**Step:** Take $u = x$ and $v' = 4e^{-4x}$, so $u' = 1$ and $v = -e^{-4x}$. Then the integral equals $\Big[-xe^{-4x}\Big]_0^\infty + \int_0^\infty e^{-4x}\,dx$.
**Step:** The boundary term is $0$ at $x = 0$ (the factor $x$) and at $\infty$ (the exponential wins), so it contributes nothing.
**Step:** The remaining integral is $\Big[-\tfrac14 e^{-4x}\Big]_0^\infty = \tfrac14$, so the value is $0.25$. Check: it equals $\tfrac1\lambda = \tfrac14$.

---

:: id=exponential-mean-variance-20 kp=exponential-mean-variance d=3 section=exponential-mean-variance-sec4
? Evaluate $\displaystyle\int_0^\infty 0.5\,x e^{-0.5x}\,dx$.

**Answer:** 2

**Solution:**
**Step:** Here $0.5xe^{-0.5x}$ is $x$ times the $\text{Exp}(0.5)$ density, so the integral is $E[X]$ for $\lambda = 0.5$. We use integration by parts, $\int u\,v'\,dx = uv - \int u'v\,dx$.
**Step:** Let $u = x$ and $v' = 0.5e^{-0.5x}$, so $u' = 1$ and $v = -e^{-0.5x}$. The integral becomes $\Big[-xe^{-0.5x}\Big]_0^\infty + \int_0^\infty e^{-0.5x}\,dx$.
**Step:** The boundary term vanishes at both ends. The remaining integral is $\Big[-2e^{-0.5x}\Big]_0^\infty = 2$.
**Step:** So the value is $2$. Check: $\tfrac1\lambda = \tfrac1{0.5} = 2$.

---

:: id=exponential-mean-variance-21 kp=exponential-mean-variance d=4 section=exponential-mean-variance-sec5
? Evaluate $\displaystyle\int_0^\infty 3x^2 e^{-3x}\,dx$. Give an exact fraction.

**Answer:** \frac{2}{9}

**Solution:**
**Step:** This is $E[X^2]$ for $X \sim \text{Exp}(3)$. We use integration by parts, $\int u\,v'\,dx = uv - \int u'v\,dx$, choosing $u = x^2$, which gets simpler when differentiated.
**Step:** With $u = x^2$ and $v' = 3e^{-3x}$ we have $u' = 2x$ and $v = -e^{-3x}$, so the integral is $\Big[-x^2e^{-3x}\Big]_0^\infty + \int_0^\infty 2xe^{-3x}\,dx$. The boundary term is $0$ at both ends.
**Step:** Rewrite the remaining integral so it contains the mean integral: $\int_0^\infty 2xe^{-3x}\,dx = \dfrac23\int_0^\infty 3xe^{-3x}\,dx = \dfrac23 E[X]$.
**Step:** With $E[X] = \tfrac13$, the value is $\tfrac23 \cdot \tfrac13 = \tfrac29$.
**Step:** Check: the general result is $E[X^2] = \tfrac2{\lambda^2} = \tfrac29$ for $\lambda = 3$.

---

:: id=exponential-mean-variance-22 kp=exponential-mean-variance d=5 section=exponential-mean-variance-sec5
? For an exponential random variable $X$ with rate $\lambda > 0$, the second moment is $E[X^2] = 18$. Find $\lambda$. Give an exact fraction.

**Answer:** \frac{1}{3}

**Solution:**
**Step:** The second moment of $X \sim \text{Exp}(\lambda)$ is $E[X^2] = \displaystyle\int_0^\infty \lambda x^2e^{-\lambda x}\,dx = \dfrac{2}{\lambda^2}$. This comes from integrating by parts once and recognising $E[X] = \tfrac1\lambda$ in what remains.
**Step:** Set up the equation with the given value: $\dfrac{2}{\lambda^2} = 18$.
**Step:** Solve for $\lambda^2$: $\lambda^2 = \dfrac{2}{18} = \dfrac19$.
**Step:** Take the positive root, because a rate is positive: $\lambda = \dfrac13$.
**Step:** Check: for $\lambda = \tfrac13$, $E[X^2] = \dfrac{2}{1/9} = 18$, as given.

---

:: id=exponential-mean-variance-23 kp=exponential-mean-variance d=5 section=exponential-mean-variance-sec5
? For an exponential random variable $X$, the second moment is $E[X^2] = 72$. Find $\operatorname{Var}[X]$.

**Answer:** 36

**Solution:**
**Step:** Two facts are needed. For $X \sim \text{Exp}(\lambda)$, $E[X^2] = \dfrac2{\lambda^2}$, and the variance shortcut is $\operatorname{Var}[X] = E[X^2] - (E[X])^2$ with $E[X] = \dfrac1\lambda$.
**Step:** Use the second moment to find $\tfrac1{\lambda^2}$: $\dfrac2{\lambda^2} = 72$ gives $\dfrac1{\lambda^2} = 36$.
**Step:** The square of the mean is $(E[X])^2 = \dfrac1{\lambda^2} = 36$.
**Step:** Apply the shortcut: $\operatorname{Var}[X] = 72 - 36 = 36$.
**Step:** Check: the variance formula $\dfrac1{\lambda^2}$ is exactly the $36$ we found in the second step, and half of $E[X^2]$ is the variance, because $\dfrac2{\lambda^2} - \dfrac1{\lambda^2} = \dfrac1{\lambda^2}$.

---

:: id=exponential-mean-variance-24 kp=exponential-mean-variance d=3 section=exponential-mean-variance-sec1
? Given $X \sim \text{Exp}(0.25)$, find the probability that $X$ is greater than its mean, $P(X > E[X])$. Round the answer to $4$ decimal places.

**Answer:** 0.3679
**Tolerance:** 0.0001

**Solution:**
**Step:** Two facts are needed. For $X \sim \text{Exp}(\lambda)$, the mean is $E[X] = \dfrac1\lambda$, and the upper tail is $P(X > a) = e^{-\lambda a}$.
**Step:** The mean is $E[X] = \dfrac1{0.25} = 4$, so we need $P(X > 4)$.
**Step:** The exponent is $\lambda a = 0.25 \cdot 4 = 1$, so $P(X > 4) = e^{-1} \approx 0.3679$.
**Step:** Check: since $\lambda \cdot \tfrac1\lambda = 1$ for every rate, the answer is $e^{-1}$ for every exponential distribution: the chance of a wait longer than the average is always about $0.37$, less than one half, because the long waits are stretched far out.

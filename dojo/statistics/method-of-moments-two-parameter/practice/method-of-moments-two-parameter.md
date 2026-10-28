:: id=method-of-moments-two-parameter-01 kp=method-of-moments-two-parameter d=1 section=method-of-moments-two-parameter-sec1
? A sample of $n = 5$ values from $X \sim \text{Uniform}(\theta, \theta + 6)$ has $\sum x_i = 20$. Find the method of moments estimate $\hat\theta$.

**Answer:** 1

**Solution:**
**Step:** For a uniform variable on $(\theta, \theta + 6)$ the mean is the midpoint, $E[X] = \dfrac{\theta + (\theta + 6)}{2} = \theta + 3$. We are given a sum of the values, so we use the first moment.

**Step:** The first sample moment is $m_1 = 20/5 = 4$.

**Step:** Equate $\hat\theta + 3 = 4$, which gives $\hat\theta = 1$. Check: the window $(1, 7)$ has midpoint $4$. ✓

---

:: id=method-of-moments-two-parameter-02 kp=method-of-moments-two-parameter d=2 section=method-of-moments-two-parameter-sec1
? A sample of $n = 8$ values from $X \sim \text{Uniform}(\theta, \theta + 4)$ has $\sum x_i = 30$. Find the method of moments estimate $\hat\theta$.

**Answer:** 1.75

**Solution:**
**Step:** The window has width $4$, so its midpoint, and hence the mean, is $E[X] = \theta + 2$. A sum of the values calls for the first moment.

**Step:** The sample moment is $m_1 = 30/8 = 3.75$.

**Step:** Equating $\hat\theta + 2 = 3.75$ gives $\hat\theta = 1.75$.

**Step:** Sense check: the window $(1.75, 5.75)$ is centred on $3.75$, the sample mean. ✓

---

:: id=method-of-moments-two-parameter-03 kp=method-of-moments-two-parameter d=2 section=method-of-moments-two-parameter-sec1
? A sample of $n = 6$ values from $X \sim \text{Uniform}(\theta, \theta + 12)$ has $\sum x_i = 15$. Find the method of moments estimate $\hat\theta$.

**Answer:** -3.5

**Solution:**
**Step:** The window has width $12$, so $E[X] = \theta + 6$. We use the first moment because we are given $\sum x_i$.

**Step:** The sample moment is $m_1 = 15/6 = 2.5$.

**Step:** Equating $\hat\theta + 6 = 2.5$ gives $\hat\theta = -3.5$.

**Step:** Nothing in the problem says $\theta > 0$, so a negative start is allowed: the window is $(-3.5, 8.5)$.

---

:: id=method-of-moments-two-parameter-04 kp=method-of-moments-two-parameter d=3 section=method-of-moments-two-parameter-sec1
? A sample of $n = 3$ values from $X \sim \text{Uniform}(\theta, \theta + 6)$, with $\theta > 0$, has $\sum x_i^2 = 117$. Find the method of moments estimate $\hat\theta$.

**Answer:** 3

**Solution:**
**Step:** The sum is of squares, so we match second moments. For a uniform window of width $6$, $E[X^2] = V(X) + (E[X])^2 = \dfrac{6^2}{12} + (\theta + 3)^2 = 3 + (\theta + 3)^2$.

**Step:** The sample moment is $m_2 = 117/3 = 39$.

**Step:** Set $3 + (\hat\theta + 3)^2 = 39$, so $(\hat\theta + 3)^2 = 36$ and $\hat\theta + 3 = \pm 6$.

**Step:** The roots are $\hat\theta = 3$ and $\hat\theta = -9$. Since $\theta > 0$ we keep $\hat\theta = 3$.

---

:: id=method-of-moments-two-parameter-05 kp=method-of-moments-two-parameter d=3 section=method-of-moments-two-parameter-sec1
? A sample of $n = 3$ values from $X \sim \text{Uniform}(\theta, \theta + 2)$, with $\theta > 0$, has $\sum x_i^2 = 76$. Find the method of moments estimate $\hat\theta$.

**Answer:** 4

**Solution:**
**Step:** We equate second moments. With width $2$, $E[X^2] = \dfrac{2^2}{12} + (\theta + 1)^2 = \dfrac13 + (\theta + 1)^2$.

**Step:** The sample moment is $m_2 = 76/3 = 25\tfrac13$.

**Step:** Then $(\hat\theta + 1)^2 = \dfrac{76}{3} - \dfrac13 = 25$, so $\hat\theta + 1 = \pm 5$.

**Step:** The roots are $\hat\theta = 4$ and $\hat\theta = -6$. We keep the positive one, $\hat\theta = 4$.

---

:: id=method-of-moments-two-parameter-06 kp=method-of-moments-two-parameter d=4 section=method-of-moments-two-parameter-sec1
? A sample of $n = 4$ values from $X \sim \text{Uniform}(\theta, \theta + 3)$, with $\theta > 0$, has $\sum x_i^2 = 39$. Find the method of moments estimate $\hat\theta$.

**Answer:** 1.5

**Solution:**
**Step:** The window has width $3$, so $E[X] = \theta + 1.5$ and $V(X) = 3^2/12 = 0.75$. Then

$$E[X^2] = V(X) + (E[X])^2 = 0.75 + (\theta + 1.5)^2.$$

**Step:** The sample moment is $m_2 = 39/4 = 9.75$.

**Step:** Equate $0.75 + (\hat\theta + 1.5)^2 = 9.75$, so $(\hat\theta + 1.5)^2 = 9$ and $\hat\theta + 1.5 = \pm 3$.

**Step:** The roots are $\hat\theta = 1.5$ and $\hat\theta = -4.5$. The problem says $\theta > 0$, so $\hat\theta = 1.5$.

**Step:** Check: the window $(1.5, 4.5)$ has $E[X^2] = 0.75 + 9 = 9.75$. ✓

---

:: id=method-of-moments-two-parameter-07 kp=method-of-moments-two-parameter d=1 section=method-of-moments-two-parameter-sec2
? A sample of $n = 6$ values from $X \sim B(4, \theta)$ has $\sum x_i = 15$. Find the method of moments estimate $\hat\theta$.

**Answer:** 0.625

**Solution:**
**Step:** For $X \sim B(4, \theta)$ the mean is $E[X] = 4\theta$ (number of trials times success probability). A given $\sum x_i$ calls for the first moment.

**Step:** The sample moment is $m_1 = 15/6 = 2.5$.

**Step:** Equating $4\hat\theta = 2.5$ gives $\hat\theta = 2.5/4 = 0.625$.

---

:: id=method-of-moments-two-parameter-08 kp=method-of-moments-two-parameter d=2 section=method-of-moments-two-parameter-sec2
? A sample of $n = 8$ values from $X \sim B(5, \theta)$ has $\sum x_i = 20$. Find the method of moments estimate $\hat\theta$.

**Answer:** 0.5

**Solution:**
**Step:** The first moment of $B(5, \theta)$ is $E[X] = 5\theta$, and we are given $\sum x_i$.

**Step:** The sample moment is $m_1 = 20/8 = 2.5$.

**Step:** Equating $5\hat\theta = 2.5$ and dividing both sides by $5$ gives $\hat\theta = 0.5$, a success chance of one half per trial.

---

:: id=method-of-moments-two-parameter-09 kp=method-of-moments-two-parameter d=2 section=method-of-moments-two-parameter-sec2
? A sample of $n = 4$ values from $X \sim B(10, \theta)$ has $\sum x_i = 13$. Find the method of moments estimate $\hat\theta$.

**Answer:** 0.325

**Solution:**
**Step:** For $B(10, \theta)$ the mean is $E[X] = 10\theta$, so the first moment determines $\theta$.

**Step:** The sample moment is $m_1 = 13/4 = 3.25$.

**Step:** Equating $10\hat\theta = 3.25$ and dividing both sides by $10$ gives $\hat\theta = 0.325$.

---

:: id=method-of-moments-two-parameter-10 kp=method-of-moments-two-parameter d=3 section=method-of-moments-two-parameter-sec2
? A sample of $n = 4$ values from $X \sim B(3, \theta)$ has $\sum x_i^2 = 12$. Find the method of moments estimate $\hat\theta$.

**Answer:** 0.5

**Solution:**
**Step:** The sum is of squares, so we match second moments. For $B(3, \theta)$, $E[X^2] = V(X) + (E[X])^2 = 3\theta(1-\theta) + 9\theta^2$.

**Step:** Expand: $3\theta - 3\theta^2 + 9\theta^2 = 3\theta + 6\theta^2$.

**Step:** The sample moment is $m_2 = 12/4 = 3$, so $6\hat\theta^2 + 3\hat\theta - 3 = 0$, i.e. $2\hat\theta^2 + \hat\theta - 1 = 0$.

**Step:** Factor as $(2\hat\theta - 1)(\hat\theta + 1) = 0$, with roots $0.5$ and $-1$. A probability is positive, so $\hat\theta = 0.5$.

---

:: id=method-of-moments-two-parameter-11 kp=method-of-moments-two-parameter d=3 section=method-of-moments-two-parameter-sec2
? A sample of $n = 8$ values from $X \sim B(2, \theta)$ has $\sum x_i^2 = 5$. Find the method of moments estimate $\hat\theta$.

**Answer:** 0.25

**Solution:**
**Step:** We match second moments. For $B(2, \theta)$, $E[X^2] = 2\theta(1-\theta) + 4\theta^2 = 2\theta + 2\theta^2$.

**Step:** The sample moment is $m_2 = 5/8 = 0.625$.

**Step:** The equation $2\hat\theta^2 + 2\hat\theta - 0.625 = 0$ becomes $16\hat\theta^2 + 16\hat\theta - 5 = 0$ after multiplying by $8$.

**Step:** The discriminant is $256 + 320 = 576 = 24^2$, so $\hat\theta = \dfrac{-16 \pm 24}{32}$, giving $0.25$ or $-1.25$. The valid probability is $\hat\theta = 0.25$.

---

:: id=method-of-moments-two-parameter-12 kp=method-of-moments-two-parameter d=4 section=method-of-moments-two-parameter-sec2
? A sample of $n = 4$ values from $X \sim B(4, \theta)$ has $\sum x_i^2 = 39$. Find the method of moments estimate $\hat\theta$.

**Answer:** 0.75

**Solution:**
**Step:** We match second moments. For $B(4, \theta)$, $E[X^2] = 4\theta(1-\theta) + 16\theta^2 = 4\theta + 12\theta^2$.

**Step:** The sample moment is $m_2 = 39/4 = 9.75$, so $12\hat\theta^2 + 4\hat\theta - 9.75 = 0$.

**Step:** Multiply by $4$ to clear the decimal: $48\hat\theta^2 + 16\hat\theta - 39 = 0$.

**Step:** The discriminant is $16^2 + 4(48)(39) = 256 + 7488 = 7744 = 88^2$, so $\hat\theta = \dfrac{-16 \pm 88}{96}$, giving $0.75$ or $-\tfrac{13}{12}$.

**Step:** Only $\hat\theta = 0.75$ is a probability. Check: $4(0.75) + 12(0.5625) = 3 + 6.75 = 9.75$. ✓

---

:: id=method-of-moments-two-parameter-13 kp=method-of-moments-two-parameter d=4 section=method-of-moments-two-parameter-sec2
? A sample of $n = 5$ values from $X \sim B(6, \theta)$ has $\sum x_i^2 = 12$. Find the method of moments estimate $\hat\theta$.

**Answer:** 0.2

**Solution:**
**Step:** We match second moments. For $B(6, \theta)$, $E[X^2] = 6\theta(1-\theta) + 36\theta^2 = 6\theta + 30\theta^2$.

**Step:** The sample moment is $m_2 = 12/5 = 2.4$, so $30\hat\theta^2 + 6\hat\theta - 2.4 = 0$.

**Step:** Dividing by $6$ gives $5\hat\theta^2 + \hat\theta - 0.4 = 0$, and multiplying by $5$ gives $25\hat\theta^2 + 5\hat\theta - 2 = 0$.

**Step:** The discriminant is $25 + 200 = 225 = 15^2$, so $\hat\theta = \dfrac{-5 \pm 15}{50}$, giving $0.2$ or $-0.4$. Keep $\hat\theta = 0.2$.

---

:: id=method-of-moments-two-parameter-14 kp=method-of-moments-two-parameter d=2 section=method-of-moments-two-parameter-sec3
? A sample of $n = 4$ values from $N(\mu, \sigma^2)$ has $\sum x_i = 20$ and $\sum x_i^2 = 130$.

**Input:** $\hat\mu$:
**Answer:** 5
**Input:** $\hat\sigma^2$:
**Answer:** 7.5

**Solution:**
**Step:** For a normal model $E[X] = \mu$ and $E[X^2] = \sigma^2 + \mu^2$. With two unknowns we match the first two moments.

**Step:** The sample moments are $m_1 = 20/4 = 5$ and $m_2 = 130/4 = 32.5$. Equating $\mu$ with $m_1$ gives $\hat\mu = 5$.

**Step:** From $\hat\sigma^2 + \hat\mu^2 = m_2$ we get $\hat\sigma^2 = 32.5 - 25 = 7.5$.

---

:: id=method-of-moments-two-parameter-15 kp=method-of-moments-two-parameter d=2 section=method-of-moments-two-parameter-sec3
? A sample of $n = 5$ values from $N(\mu, \sigma^2)$ has $\sum x_i = 15$ and $\sum x_i^2 = 55$.

**Input:** $\hat\mu$:
**Answer:** 3
**Input:** $\hat\sigma^2$:
**Answer:** 2

**Solution:**
**Step:** The normal model has $E[X] = \mu$ and $E[X^2] = \sigma^2 + \mu^2$, so the first two sample moments give both parameters.

**Step:** $m_1 = 15/5 = 3$, so $\hat\mu = 3$, and $m_2 = 55/5 = 11$.

**Step:** Then $\hat\sigma^2 = m_2 - \hat\mu^2 = 11 - 9 = 2$.

---

:: id=method-of-moments-two-parameter-16 kp=method-of-moments-two-parameter d=1 section=method-of-moments-two-parameter-sec3
? A sample of $n = 12$ values from $N(\mu, \sigma^2)$ has $\sum x_i = 90$. Find the method of moments estimate $\hat\mu$.

**Answer:** 7.5

**Solution:**
**Step:** For a normal model the first theoretical moment is $E[X] = \mu$, so the first sample moment estimates $\mu$ directly.

**Step:** The sample moment is $m_1 = 90/12 = 7.5$.

**Step:** Equating the first sample moment to $\mu$ gives $\hat\mu = 7.5$, the sample mean.

---

:: id=method-of-moments-two-parameter-17 kp=method-of-moments-two-parameter d=3 section=method-of-moments-two-parameter-sec3
? A sample of $n = 6$ values from $N(\mu, \sigma^2)$ has $\sum x_i = -12$ and $\sum x_i^2 = 48$.

**Input:** $\hat\mu$:
**Answer:** -2
**Input:** $\hat\sigma^2$:
**Answer:** 4

**Solution:**
**Step:** The first two theoretical moments are $E[X] = \mu$ and $E[X^2] = \sigma^2 + \mu^2$. We match them to $m_1$ and $m_2$.

**Step:** $m_1 = -12/6 = -2$, so $\hat\mu = -2$. A negative mean is fine for a normal model.

**Step:** $m_2 = 48/6 = 8$. Because $\hat\mu^2 = (-2)^2 = 4$ (a square, never negative), $\hat\sigma^2 = 8 - 4 = 4$.

**Step:** Check: the variance is positive. ✓

---

:: id=method-of-moments-two-parameter-18 kp=method-of-moments-two-parameter d=3 section=method-of-moments-two-parameter-sec3
? A sample of $n = 20$ values from $N(\mu, \sigma^2)$ has $\sum x_i = 100$ and $\sum x_i^2 = 640$.

**Input:** $\hat\mu$:
**Answer:** 5
**Input:** $\hat\sigma^2$:
**Answer:** 7

**Solution:**
**Step:** For a normal model $E[X] = \mu$ and $E[X^2] = \sigma^2 + \mu^2$, so we equate the first two sample moments to these.

**Step:** The first sample moment is the mean, $m_1 = 100/20 = 5$, so $\hat\mu = 5$.

**Step:** Next compute the second sample moment, the average square: $m_2 = 640/20 = 32$.

**Step:** Subtract the squared mean from the second moment: $\hat\sigma^2 = m_2 - \hat\mu^2 = 32 - 25 = 7$.

---

:: id=method-of-moments-two-parameter-19 kp=method-of-moments-two-parameter d=3 section=method-of-moments-two-parameter-sec3
? A sample of $n = 9$ values from $N(\mu, \sigma^2)$ has $\sum x_i = 63$ and $\sum x_i^2 = 522$.

**Input:** $\hat\mu$:
**Answer:** 7
**Input:** $\hat\sigma^2$:
**Answer:** 9

**Solution:**
**Step:** We match $E[X] = \mu$ and $E[X^2] = \sigma^2 + \mu^2$ to the first two sample moments.

**Step:** The first sample moment is the mean, $m_1 = 63/9 = 7$, so $\hat\mu = 7$.

**Step:** Next compute the second sample moment, the average square: $m_2 = 522/9 = 58$.

**Step:** Subtract the squared mean from the second moment: $\hat\sigma^2 = 58 - 7^2 = 58 - 49 = 9$.

---

:: id=method-of-moments-two-parameter-20 kp=method-of-moments-two-parameter d=3 section=method-of-moments-two-parameter-sec3
? Four measurements are modelled as $N(\mu, \sigma^2)$: $2,\ 4,\ 4,\ 6$. Find the method of moments estimate $\hat\sigma^2$.

**Answer:** 2

**Solution:**
**Step:** The method of moments estimates the variance by $\hat\sigma^2 = m_2 - m_1^2$.

**Step:** The sums are $\sum x_i = 16$ and $\sum x_i^2 = 4 + 16 + 16 + 36 = 72$, so $m_1 = 4$ and $m_2 = 18$.

**Step:** $\hat\sigma^2 = 18 - 16 = 2$.

**Step:** This divides by $n = 4$. The usual sample variance $s^2$ divides by $n - 1$ and would be $8/3$, so the method of moments estimate is slightly smaller. ✓

---

:: id=method-of-moments-two-parameter-21 kp=method-of-moments-two-parameter d=3 section=method-of-moments-two-parameter-sec4
? A sample of $n = 4$ values from $\text{Uniform}(a, b)$ has $\sum x_i = 32$ and $\sum x_i^2 = 268$.

**Input:** $\hat a$:
**Answer:** 5
**Input:** $\hat b$:
**Answer:** 11

**Solution:**
**Step:** The model has two unknowns, so we use two moments: $E[X] = \dfrac{a+b}{2}$ and $V(X) = \dfrac{(b-a)^2}{12}$, estimated by $m_1$ and $m_2 - m_1^2$.

**Step:** $m_1 = 32/4 = 8$ and $m_2 = 268/4 = 67$, so the estimated variance is $67 - 64 = 3$.

**Step:** The half-width is $\dfrac{b-a}{2} = \sqrt{3 \times 3} = 3$, since $(b-a)^2 = 12 \times 3 = 36$.

**Step:** The window is centred at $8$, so $\hat a = 8 - 3 = 5$ and $\hat b = 8 + 3 = 11$.

---

:: id=method-of-moments-two-parameter-22 kp=method-of-moments-two-parameter d=4 section=method-of-moments-two-parameter-sec4
? A sample of $n = 5$ values from $\text{Uniform}(a, b)$ has $\sum x_i = 25$ and $\sum x_i^2 = 185$.

**Input:** $\hat a$:
**Answer:** -1
**Input:** $\hat b$:
**Answer:** 11

**Solution:**
**Step:** We match the mean $\dfrac{a+b}{2}$ and the variance $\dfrac{(b-a)^2}{12}$ to $m_1$ and $m_2 - m_1^2$.

**Step:** $m_1 = 25/5 = 5$ and $m_2 = 185/5 = 37$, so the estimated variance is $37 - 25 = 12$.

**Step:** Then $(b - a)^2 = 12 \times 12 = 144$, so $b - a = 12$ and the half-width is $6$.

**Step:** The window is centred at $5$, so $\hat a = 5 - 6 = -1$ and $\hat b = 5 + 6 = 11$. A negative end is allowed here.

---

:: id=method-of-moments-two-parameter-23 kp=method-of-moments-two-parameter d=4 section=method-of-moments-two-parameter-sec4
? A sample of $n = 3$ values from $\text{Uniform}(a, b)$ has $\sum x_i = 15$ and $\sum x_i^2 = 100$.

**Input:** $\hat a$:
**Answer:** 0
**Input:** $\hat b$:
**Answer:** 10

**Solution:**
**Step:** Two unknowns need two equations: $\dfrac{a+b}{2} = m_1$ and $\dfrac{(b-a)^2}{12} = m_2 - m_1^2$.

**Step:** $m_1 = 15/3 = 5$ and $m_2 = 100/3$, so $m_2 - m_1^2 = \dfrac{100}{3} - 25 = \dfrac{25}{3}$.

**Step:** Then $(b - a)^2 = 12 \times \dfrac{25}{3} = 100$, so $b - a = 10$ and the half-width is $5$.

**Step:** Centred at $5$: $\hat a = 0$ and $\hat b = 10$.

---

:: id=method-of-moments-two-parameter-24 kp=method-of-moments-two-parameter d=5 section=method-of-moments-two-parameter-sec4
? A sample of $n = 8$ values from $\text{Uniform}(a, b)$ has $\sum x_i = 36$ and $\sum x_i^2 = 186$. Find the estimated width $\hat b - \hat a$.

**Answer:** 6

**Solution:**
**Step:** The width is tied to the variance: $V(X) = \dfrac{(b-a)^2}{12}$, so $b - a = \sqrt{12\,V(X)}$. We estimate $V(X)$ by $m_2 - m_1^2$.

**Step:** $m_1 = 36/8 = 4.5$ and $m_2 = 186/8 = 23.25$.

**Step:** The estimated variance is $23.25 - 4.5^2 = 23.25 - 20.25 = 3$.

**Step:** Then $\hat b - \hat a = \sqrt{12 \times 3} = \sqrt{36} = 6$.

**Step:** Check by finding the ends: the centre is $4.5$ and the half-width is $3$, so $\hat a = 1.5$ and $\hat b = 7.5$, which are $6$ apart. ✓

---

:: id=method-of-moments-two-parameter-25 kp=method-of-moments-two-parameter d=4 section=method-of-moments-two-parameter-sec3
? A sample of $n = 6$ values from $N(\mu, \sigma^2)$ has $\sum x_i = 9$ and $\sum x_i^2 = 28.5$.

**Input:** $\hat\mu$:
**Answer:** 1.5
**Input:** $\hat\sigma^2$:
**Answer:** 2.5

**Solution:**
**Step:** For a normal model $E[X] = \mu$ and $E[X^2] = \sigma^2 + \mu^2$, so the first two sample moments give both parameters.

**Step:** The first sample moment is the mean, $m_1 = 9/6 = 1.5$, which gives $\hat\mu = 1.5$.

**Step:** Next compute the second sample moment, the average of the squares: $m_2 = 28.5/6 = 4.75$.

**Step:** Subtract the squared mean from the second moment: $\hat\sigma^2 = m_2 - \hat\mu^2 = 4.75 - 2.25 = 2.5$, which is positive as a variance must be.

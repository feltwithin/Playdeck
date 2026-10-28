:: id=method-of-moments-01 kp=method-of-moments d=1 section=method-of-moments-sec1
? A sample of $n = 10$ independent $\text{Bernoulli}(\theta)$ values has $\sum x_i = 7$. Find the method of moments estimate $\hat\theta$.

**Answer:** 0.7

**Solution:**
**Step:** The method of moments sets a sample moment equal to the matching theoretical moment. We are given $\sum x_i$, so we use the first moment: $m_1 = \dfrac{1}{n}\sum x_i$.

**Step:** The sample moment is $m_1 = 7/10 = 0.7$. For a Bernoulli variable the theoretical first moment is $E[X] = \theta$.

**Step:** Equating them gives $\hat\theta = 0.7$, the observed fraction of successes.

---

:: id=method-of-moments-02 kp=method-of-moments d=1 section=method-of-moments-sec1
? A sample of $n = 20$ independent $\text{Bernoulli}(\theta)$ values has $\sum x_i = 5$. Find the method of moments estimate $\hat\theta$.

**Answer:** 0.25

**Solution:**
**Step:** Given a sum of the values, the relevant sample moment is the first one, $m_1 = \dfrac{1}{n}\sum x_i$, and the model says $E[X] = \theta$.

**Step:** Here $m_1 = 5/20 = 0.25$.

**Step:** Setting $\hat\theta = m_1$ gives $\hat\theta = 0.25$.

---

:: id=method-of-moments-03 kp=method-of-moments d=2 section=method-of-moments-sec1
? A sample of $n = 12$ independent $\text{Bernoulli}(\theta)$ values has $\sum x_i^2 = 9$. Find the method of moments estimate $\hat\theta$.

**Answer:** 0.75

**Solution:**
**Step:** The sum given is of the **squares**, so the sample moment is the second one: $m_2 = \dfrac{1}{n}\sum x_i^2 = 9/12 = 0.75$.

**Step:** The theoretical second moment is $E[X^2] = V(X) + (E[X])^2 = \theta(1-\theta) + \theta^2 = \theta$.

**Step:** Equating $E[X^2] = \theta$ to $m_2$ gives $\hat\theta = 0.75$. This is no surprise: each $x_i$ is $0$ or $1$, so $x_i^2 = x_i$ and the two sums are equal.

---

:: id=method-of-moments-04 kp=method-of-moments d=2 section=method-of-moments-sec1
? A sample of $n = 25$ independent $\text{Bernoulli}(\theta)$ values has $\sum x_i^2 = 18$. Find the method of moments estimate $\hat\theta$.

**Answer:** 0.72

**Solution:**
**Step:** We are given the sum of squares, so we need the second sample moment $m_2 = \dfrac{1}{n}\sum x_i^2 = 18/25 = 0.72$.

**Step:** Its theoretical partner is $E[X^2] = V(X) + (E[X])^2 = \theta(1-\theta) + \theta^2$.

**Step:** Expanding, $\theta - \theta^2 + \theta^2 = \theta$, so $E[X^2] = \theta$ for a Bernoulli variable.

**Step:** Setting $\hat\theta = m_2$ gives $\hat\theta = 0.72$.

---

:: id=method-of-moments-05 kp=method-of-moments d=2 section=method-of-moments-sec1
? A machine cuts wire to a length that is uniform between $0$ and an unknown limit $\theta$, so $X \sim \text{Uniform}(0, \theta)$ and $E[X] = \theta/2$. Eight measured lengths have a mean of $\bar x = 9.3$ cm. Find the method of moments estimate $\hat\theta$.

**Answer:** 18.6

**Solution:**
**Step:** One unknown parameter needs one equation, and the first moment contains $\theta$: $E[X] = \theta/2$. The sample first moment is $m_1 = \bar x = 9.3$.

**Step:** Equate them with $\hat\theta$ in place of $\theta$: $\dfrac{\hat\theta}{2} = 9.3$.

**Step:** Multiply both sides by $2$: $\hat\theta = 18.6$ cm.

**Step:** Sense check: the largest possible length is $\theta$, so $\hat\theta$ should exceed every observation, and it is about twice the average, as it should be for a variable spread evenly over $[0, \theta]$.

---

:: id=method-of-moments-06 kp=method-of-moments d=3 section=method-of-moments-sec1
? A sample of $n = 5$ lengths comes from $X \sim \text{Uniform}(0, \theta)$, for which $E[X] = \theta/2$. The lengths add up to $\sum x_i = 52.5$ cm. Find the method of moments estimate $\hat\theta$.

**Answer:** 21

**Solution:**
**Step:** The model's first moment is $E[X] = \theta/2$, and the first sample moment is the sample mean $m_1 = \dfrac{1}{n}\sum x_i$.

**Step:** We are given a sum, not a mean, so first divide: $m_1 = 52.5/5 = 10.5$.

**Step:** Equate $\hat\theta/2 = 10.5$ and double: $\hat\theta = 21$.

**Step:** Check that the estimate is plausible: the average of $10.5$ sits halfway along $[0, 21]$, and any observation must be below $\hat\theta$.

---

:: id=method-of-moments-07 kp=method-of-moments d=2 section=method-of-moments-sec1
? Twelve independent trials of a switch give the results (1 = works, 0 = fails): $1, 0, 1, 1, 0, 1, 1, 1, 0, 1, 0, 1$. Model them as $\text{Bernoulli}(\theta)$. Find the method of moments estimate $\hat\theta$ to three decimal places.

**Answer:** 0.667
**Tolerance:** 0.001

**Solution:**
**Step:** For a Bernoulli variable $E[X] = \theta$, so the method of moments sets $\hat\theta$ equal to the first sample moment, the sample mean.

**Step:** Count the sum of the values: there are eight $1$s, so $\sum x_i = 8$.

**Step:** $m_1 = 8/12 = 2/3$, so $\hat\theta \approx 0.667$.

---

:: id=method-of-moments-08 kp=method-of-moments d=1 section=method-of-moments-sec2
? A sample of $n = 5$ independent $\text{Poisson}(\theta)$ counts has $\sum x_i = 22$. Find the method of moments estimate $\hat\theta$.

**Answer:** 4.4

**Solution:**
**Step:** We use the first moment because we are given $\sum x_i$. For a Poisson variable $E[X] = \theta$.

**Step:** The first sample moment is $m_1 = 22/5 = 4.4$.

**Step:** Equating the two moments gives $\hat\theta = 4.4$ events per observation period, the average count.

---

:: id=method-of-moments-09 kp=method-of-moments d=2 section=method-of-moments-sec2
? Calls arrive at a switchboard as a Poisson process with unknown hourly rate $\theta$. Over $8$ hours, $26$ calls arrive in total, so $\sum x_i = 26$ for the hourly counts. Find the method of moments estimate $\hat\theta$.

**Answer:** 3.25

**Solution:**
**Step:** For $X \sim \text{Poisson}(\theta)$ the first theoretical moment is $E[X] = \theta$, and the first sample moment is the mean count per hour.

**Step:** The mean is $m_1 = 26/8 = 3.25$.

**Step:** Equating gives $\hat\theta = 3.25$ calls per hour.

---

:: id=method-of-moments-10 kp=method-of-moments d=3 section=method-of-moments-sec2
? A sample of $n = 6$ independent $\text{Poisson}(\theta)$ counts has $\sum x_i^2 = 72$. Find the method of moments estimate $\hat\theta$.

**Answer:** 3

**Solution:**
**Step:** The sum given is of squares, so we use the second moment. For a Poisson variable $E[X] = V(X) = \theta$, so $E[X^2] = V(X) + (E[X])^2 = \theta + \theta^2$.

**Step:** The second sample moment is $m_2 = 72/6 = 12$.

**Step:** Equate $\hat\theta + \hat\theta^2 = 12$ and rearrange to $\hat\theta^2 + \hat\theta - 12 = 0$.

**Step:** Factor as $(\hat\theta + 4)(\hat\theta - 3) = 0$, which gives $\hat\theta = 3$ or $-4$. A rate must be positive, so $\hat\theta = 3$.

---

:: id=method-of-moments-11 kp=method-of-moments d=3 section=method-of-moments-sec2
? A sample of $n = 4$ independent $\text{Poisson}(\theta)$ counts has $\sum x_i^2 = 80$. Find the method of moments estimate $\hat\theta$.

**Answer:** 4

**Solution:**
**Step:** Given $\sum x_i^2$, we equate the second moments. For a Poisson variable $E[X^2] = \theta + \theta^2$, the variance plus the squared mean.

**Step:** The sample moment is $m_2 = 80/4 = 20$, so $\hat\theta^2 + \hat\theta = 20$.

**Step:** Rearranged, $\hat\theta^2 + \hat\theta - 20 = 0$, which factors as $(\hat\theta + 5)(\hat\theta - 4) = 0$.

**Step:** The roots are $4$ and $-5$. We discard the negative root, so $\hat\theta = 4$. Check: $4 + 16 = 20$. ✓

---

:: id=method-of-moments-12 kp=method-of-moments d=3 section=method-of-moments-sec2
? A sample of $n = 7$ independent $\text{Poisson}(\theta)$ counts has $\sum x_i^2 = 294$. Find the method of moments estimate $\hat\theta$.

**Answer:** 6

**Solution:**
**Step:** We use the second moment, and the Poisson model gives $E[X^2] = \theta + \theta^2$.

**Step:** The sample moment is $m_2 = 294/7 = 42$.

**Step:** The equation $\hat\theta^2 + \hat\theta - 42 = 0$ factors as $(\hat\theta + 7)(\hat\theta - 6) = 0$, since $7 \times 6 = 42$ and $7 - 6 = 1$.

**Step:** The roots are $6$ and $-7$; the rate must be positive, so $\hat\theta = 6$. Check: $6 + 36 = 42$. ✓

---

:: id=method-of-moments-13 kp=method-of-moments d=4 section=method-of-moments-sec2
? A sample of $n = 10$ independent $\text{Poisson}(\theta)$ counts has $\sum x_i = 30$ and $\sum x_i^2 = 240$. Find the method of moments estimate $\hat\theta$, using the **lowest moment that contains $\theta$**.

**Answer:** 3

**Solution:**
**Step:** There is one unknown parameter, so one equation is enough. The method of moments uses the lowest moment containing $\theta$, here the first: $E[X] = \theta$. The second moment would also work in principle, but it gives a different (and harder) equation.

**Step:** The first sample moment is $m_1 = 30/10 = 3$, so $\hat\theta = 3$.

**Step:** For comparison, the second moment gives $m_2 = 24$ and $\hat\theta^2 + \hat\theta = 24$, whose positive root is about $4.42$. The two estimates differ because the sample does not match the Poisson model perfectly; with one parameter we use the simpler first-moment equation.

**Step:** So the estimate is $\hat\theta = 3$.

---

:: id=method-of-moments-14 kp=method-of-moments d=1 section=method-of-moments-sec3
? A sample of $n = 10$ independent $\text{Geom}(\theta)$ values has $\sum x_i = 40$. Find the method of moments estimate $\hat\theta$.

**Answer:** 0.25

**Solution:**
**Step:** For a geometric variable, the number of trials until the first success, $E[X] = 1/\theta$. We are given $\sum x_i$, so we use the first moment.

**Step:** The sample moment is $m_1 = 40/10 = 4$.

**Step:** Equate $1/\hat\theta = 4$, which gives $\hat\theta = 1/4 = 0.25$.

---

:: id=method-of-moments-15 kp=method-of-moments d=2 section=method-of-moments-sec3
? A sample of $n = 8$ independent $\text{Geom}(\theta)$ values has $\sum x_i = 20$. Find the method of moments estimate $\hat\theta$.

**Answer:** 0.4

**Solution:**
**Step:** The first moment of $\text{Geom}(\theta)$ is $E[X] = 1/\theta$, and a sum of values calls for the first sample moment.

**Step:** The first sample moment is the average number of trials needed: $m_1 = 20/8 = 2.5$.

**Step:** Setting $1/\hat\theta = 2.5$ and taking reciprocals of both sides gives $\hat\theta = 1/2.5 = 0.4$, a success chance of $40\%$ per trial.

---

:: id=method-of-moments-16 kp=method-of-moments d=3 section=method-of-moments-sec3
? A sample of $n = 5$ independent $\text{Geom}(\theta)$ values has $\sum x_i^2 = 140$. Find the method of moments estimate $\hat\theta$.

**Answer:** 0.25

**Solution:**
**Step:** The sum is of squares, so we need $E[X^2]$ for a geometric variable. With $E[X] = 1/\theta$ and $V(X) = (1-\theta)/\theta^2$,

$$E[X^2] = \frac{1-\theta}{\theta^2} + \frac{1}{\theta^2} = \frac{2-\theta}{\theta^2}.$$

**Step:** The sample moment is $m_2 = 140/5 = 28$, so $\dfrac{2 - \hat\theta}{\hat\theta^2} = 28$.

**Step:** Multiply by $\hat\theta^2$ to get $2 - \hat\theta = 28\hat\theta^2$, i.e. $28\hat\theta^2 + \hat\theta - 2 = 0$.

**Step:** The quadratic formula gives $\hat\theta = \dfrac{-1 \pm \sqrt{1 + 224}}{56} = \dfrac{-1 \pm 15}{56}$, so $\hat\theta = 0.25$ or $-\tfrac{2}{7}$. Keep the positive root: $\hat\theta = 0.25$.

---

:: id=method-of-moments-17 kp=method-of-moments d=4 section=method-of-moments-sec3
? A sample of $n = 16$ independent $\text{Geom}(\theta)$ values has $\sum x_i^2 = 30$. Find the method of moments estimate $\hat\theta$.

**Answer:** 0.8

**Solution:**
**Step:** We use the second moment. For $X \sim \text{Geom}(\theta)$, $E[X^2] = V(X) + (E[X])^2 = \dfrac{2-\theta}{\theta^2}$.

**Step:** The sample moment is $m_2 = 30/16 = 1.875$, so $\dfrac{2 - \hat\theta}{\hat\theta^2} = 1.875$.

**Step:** Clearing the denominator, $2 - \hat\theta = 1.875\hat\theta^2$. Multiply by $8$ to remove the decimal: $15\hat\theta^2 + 8\hat\theta - 16 = 0$.

**Step:** The quadratic formula gives $\hat\theta = \dfrac{-8 \pm \sqrt{64 + 960}}{30} = \dfrac{-8 \pm 32}{30}$, so $\hat\theta = 0.8$ or $-\tfrac43$.

**Step:** A probability cannot be negative, so $\hat\theta = 0.8$. Check: $(2 - 0.8)/0.64 = 1.875$. ✓

---

:: id=method-of-moments-18 kp=method-of-moments d=4 section=method-of-moments-sec3
? A sample of $n = 14$ independent $\text{Geom}(\theta)$ values has $\sum x_i^2 = 56$. Find the method of moments estimate $\hat\theta$ to three decimal places.

**Answer:** 0.593
**Tolerance:** 0.001

**Solution:**
**Step:** The sum given is of squares, so we match the second moments. For a geometric variable $E[X^2] = \dfrac{2-\theta}{\theta^2}$.

**Step:** The sample moment is $m_2 = 56/14 = 4$, so $\dfrac{2 - \hat\theta}{\hat\theta^2} = 4$.

**Step:** Multiply by $\hat\theta^2$ and collect terms: $4\hat\theta^2 + \hat\theta - 2 = 0$.

**Step:** The quadratic formula gives $\hat\theta = \dfrac{-1 \pm \sqrt{1 + 32}}{8} = \dfrac{-1 \pm \sqrt{33}}{8}$, which is about $0.593$ or $-0.843$.

**Step:** Only the positive root is a valid probability, so $\hat\theta \approx 0.593$.

---

:: id=method-of-moments-19 kp=method-of-moments d=1 section=method-of-moments-sec4
? A sample of $n = 5$ independent $\text{Exp}(\theta)$ values has $\sum x_i = 2.5$. Find the method of moments estimate $\hat\theta$.

**Answer:** 2

**Solution:**
**Step:** For an exponential variable with rate $\theta$, $E[X] = 1/\theta$. A given $\sum x_i$ calls for the first moment.

**Step:** The first sample moment is the average of the values: $m_1 = 2.5/5 = 0.5$.

**Step:** Equating $1/\hat\theta = 0.5$ gives $\hat\theta = 2$.

---

:: id=method-of-moments-20 kp=method-of-moments d=3 section=method-of-moments-sec4
? A sample of $n = 6$ independent $\text{Exp}(\theta)$ values has $\sum x_i = \dfrac{9}{4}$. Find the method of moments estimate $\hat\theta$ to three decimal places.

**Answer:** 2.667
**Tolerance:** 0.001

**Solution:**
**Step:** The first moment of an exponential variable is $E[X] = 1/\theta$, and we are given the sum of the values.

**Step:** First find the sample mean: $m_1 = \dfrac{9/4}{6} = \dfrac{9}{24} = \dfrac{3}{8}$.

**Step:** Equate $1/\hat\theta = 3/8$. Taking reciprocals, $\hat\theta = 8/3$.

**Step:** In decimals $\hat\theta \approx 2.667$. Check: a rate of $2.667$ per unit has mean waiting time $0.375$, which matches $m_1$. ✓

---

:: id=method-of-moments-21 kp=method-of-moments d=3 section=method-of-moments-sec4
? Five waiting times (in minutes) at a help desk are $0.5,\ 1.5,\ 0.5,\ 2.5,\ 1.0$. Model them as $\text{Exp}(\theta)$. Find the method of moments estimate $\hat\theta$ to three decimal places.

**Answer:** 0.833
**Tolerance:** 0.001

**Solution:**
**Step:** We have the raw data, so we compute the first sample moment, the mean waiting time. For an exponential variable $E[X] = 1/\theta$.

**Step:** The sum is $0.5 + 1.5 + 0.5 + 2.5 + 1.0 = 6$, so $m_1 = 6/5 = 1.2$ minutes.

**Step:** Equate $1/\hat\theta = 1.2$, giving $\hat\theta = 1/1.2 = 5/6$.

**Step:** So $\hat\theta \approx 0.833$ arrivals per minute. The rate is the **reciprocal** of the mean, so a mean wait longer than a minute must give a rate below $1$.

---

:: id=method-of-moments-22 kp=method-of-moments d=3 section=method-of-moments-sec4
? A sample of $n = 6$ independent $\text{Exp}(\theta)$ values has $\sum x_i^2 = 27$. Find the method of moments estimate $\hat\theta$ to three decimal places.

**Answer:** 0.667
**Tolerance:** 0.001

**Solution:**
**Step:** The sum is of squares, so we use the second moment. For $X \sim \text{Exp}(\theta)$, $E[X^2] = V(X) + (E[X])^2 = \dfrac{1}{\theta^2} + \dfrac{1}{\theta^2} = \dfrac{2}{\theta^2}$.

**Step:** The sample moment is $m_2 = 27/6 = 4.5$, so $\dfrac{2}{\hat\theta^2} = 4.5$.

**Step:** Solve for $\hat\theta^2 = 2/4.5 = 4/9$, so $\hat\theta = \pm\tfrac23$.

**Step:** A rate must be positive, so $\hat\theta = 2/3 \approx 0.667$.

---

:: id=method-of-moments-23 kp=method-of-moments d=3 section=method-of-moments-sec4
? A sample of $n = 9$ independent $\text{Exp}(\theta)$ values has $\sum x_i^2 = 72$. Find the method of moments estimate $\hat\theta$.

**Answer:** 0.5

**Solution:**
**Step:** With a sum of squares we match second moments, and the exponential model gives $E[X^2] = 2/\theta^2$ (the variance $1/\theta^2$ plus the squared mean $1/\theta^2$).

**Step:** The sample moment is $m_2 = 72/9 = 8$, so $2/\hat\theta^2 = 8$.

**Step:** Then $\hat\theta^2 = 2/8 = 1/4$.

**Step:** Taking the positive square root, $\hat\theta = 0.5$. Check: $2/0.25 = 8$. ✓

---

:: id=method-of-moments-24 kp=method-of-moments d=4 section=method-of-moments-sec4
? A sample of $n = 4$ independent $\text{Exp}(\theta)$ values has $\sum x_i^2 = 24$. Find the method of moments estimate $\hat\theta$ to three decimal places.

**Answer:** 0.577
**Tolerance:** 0.001

**Solution:**
**Step:** The given sum is of squares, so we use $E[X^2] = 2/\theta^2$ for an exponential variable and the second sample moment $m_2 = \dfrac{1}{n}\sum x_i^2$.

**Step:** Compute the sample moment, the average of the squares: $m_2 = 24/4 = 6$.

**Step:** Equating, $2/\hat\theta^2 = 6$, so $\hat\theta^2 = 2/6 = 1/3$.

**Step:** The positive root is $\hat\theta = 1/\sqrt{3} \approx 0.577$. We discard $-1/\sqrt 3$ because a rate cannot be negative.

---

:: id=method-of-moments-25 kp=method-of-moments d=5 section=method-of-moments-sec3
? A sample of $n = 20$ independent $\text{Geom}(\theta)$ values has $\sum x_i^2 = 130$. Find the method of moments estimate $\hat\theta$ to three decimal places.

**Answer:** 0.483
**Tolerance:** 0.001

**Solution:**
**Step:** We are given a sum of squares, so we equate second moments. Recall that for a geometric variable $E[X] = 1/\theta$ and $V(X) = (1-\theta)/\theta^2$, so

$$E[X^2] = V(X) + \big(E[X]\big)^2 = \frac{2-\theta}{\theta^2}.$$

**Step:** The sample moment is $m_2 = 130/20 = 6.5$.

**Step:** Set $\dfrac{2 - \hat\theta}{\hat\theta^2} = 6.5$ and multiply by $\hat\theta^2$: $2 - \hat\theta = 6.5\hat\theta^2$. Double everything to clear the decimal, giving $13\hat\theta^2 + 2\hat\theta - 4 = 0$.

**Step:** The quadratic formula gives $\hat\theta = \dfrac{-2 \pm \sqrt{4 + 208}}{26} = \dfrac{-2 \pm \sqrt{212}}{26}$, and $\sqrt{212} \approx 14.560$.

**Step:** The roots are about $0.483$ and $-0.637$. A probability must be positive, so $\hat\theta \approx 0.483$.

**Step:** Check: $(2 - 0.483)/0.483^2 = 1.517/0.2333 \approx 6.50$. ✓

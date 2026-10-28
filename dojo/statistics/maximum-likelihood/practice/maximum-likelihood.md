:: id=maximum-likelihood-01 kp=maximum-likelihood d=1 section=maximum-likelihood-sec1
? The log-likelihood of a Bernoulli sample is
$$l(\theta) = 4\ln\theta + 2\ln(1-\theta).$$
Find the maximum likelihood estimate $\hat\theta$ as a fraction.

**Answer:** \frac{2}{3}

**Solution:**
**Step:** The MLE is where the slope of $l$ is zero, so we differentiate, set the derivative to $0$ and solve. We use $\dfrac{d}{d\theta}\ln\theta = \dfrac1\theta$ and $\dfrac{d}{d\theta}\ln(1-\theta) = \dfrac{-1}{1-\theta}$.
**Step:** The derivative is $\dfrac{dl}{d\theta} = \dfrac{4}{\theta} - \dfrac{2}{1-\theta}$.
**Step:** Setting it to zero gives $4(1-\theta) = 2\theta$, so $4 = 6\theta$ and $\hat\theta = \dfrac{4}{6} = \dfrac{2}{3}$. This equals successes over trials, $4/6$.

---

:: id=maximum-likelihood-02 kp=maximum-likelihood d=1 section=maximum-likelihood-sec1
? The log-likelihood of a Bernoulli sample is
$$l(\theta) = 7\ln\theta + 3\ln(1-\theta).$$
Find the maximum likelihood estimate $\hat\theta$ as a fraction.

**Answer:** \frac{7}{10}

**Solution:**
**Step:** To maximize $l$ we differentiate and set the derivative equal to zero. Recall that the derivative of $\ln(1-\theta)$ is $-\dfrac{1}{1-\theta}$.
**Step:** $\dfrac{dl}{d\theta} = \dfrac{7}{\theta} - \dfrac{3}{1-\theta}$.
**Step:** Setting this to zero gives $7(1-\theta) = 3\theta$, so $7 = 10\theta$ and $\hat\theta = \dfrac{7}{10}$. That is $7$ successes out of $10$ trials.

---

:: id=maximum-likelihood-03 kp=maximum-likelihood d=1 section=maximum-likelihood-sec1
? The log-likelihood of a Bernoulli sample is
$$l(\theta) = 2\ln\theta + 9\ln(1-\theta).$$
Find the maximum likelihood estimate $\hat\theta$ as a fraction.

**Answer:** \frac{2}{11}

**Solution:**
**Step:** The maximum of $l$ is at the point where $\dfrac{dl}{d\theta} = 0$, so we differentiate first.
**Step:** $\dfrac{dl}{d\theta} = \dfrac{2}{\theta} - \dfrac{9}{1-\theta}$.
**Step:** Setting it to zero: $2(1-\theta) = 9\theta$, so $2 = 11\theta$ and $\hat\theta = \dfrac{2}{11}$. Few successes among many failures gives a small estimate, as it should.

---

:: id=maximum-likelihood-04 kp=maximum-likelihood d=2 section=maximum-likelihood-sec1
? The log-likelihood of a binomial sample is
$$l(\theta) = \ln 45 + 6\ln\theta + 9\ln(1-\theta).$$
Find the maximum likelihood estimate $\hat\theta$ as a fraction in lowest terms.

**Answer:** \frac{2}{5}

**Solution:**
**Step:** We maximize $l$ by setting its derivative to zero. The constant $\ln 45$ does not depend on $\theta$, so its derivative is $0$ and it does not affect the answer.
**Step:** $\dfrac{dl}{d\theta} = \dfrac{6}{\theta} - \dfrac{9}{1-\theta}$.
**Step:** Setting it to zero gives $6(1-\theta) = 9\theta$, so $6 = 15\theta$ and $\hat\theta = \dfrac{6}{15} = \dfrac{2}{5}$.
**Step:** Check with the general result $\hat\theta = \dfrac{a}{a+b} = \dfrac{6}{6+9}$, which is the same fraction.

---

:: id=maximum-likelihood-05 kp=maximum-likelihood d=2 section=maximum-likelihood-sec1
? The log-likelihood of a Bernoulli sample is $l(\theta) = 6\ln\theta + 4\ln(1-\theta)$. Fill in the blanks of its derivative.

**Template:** $\dfrac{dl}{d\theta} = \dfrac{\blank{6}}{\theta} - \dfrac{\blank{4}}{1-\theta}$

**Solution:**
**Step:** The derivative of $a\ln\theta$ is $\dfrac{a}{\theta}$, and the derivative of $b\ln(1-\theta)$ is $-\dfrac{b}{1-\theta}$, because the inside function $1-\theta$ has derivative $-1$.
**Step:** With $a = 6$ the first blank is $6$.
**Step:** With $b = 4$ the second blank is $4$; the minus sign is already printed in the template. Setting this to zero would give $\hat\theta = 6/10$.

---

:: id=maximum-likelihood-06 kp=maximum-likelihood d=4 section=maximum-likelihood-sec1
? The log-likelihood of a sample is
$$l(\theta) = 5\ln\theta + 7\ln(1-2\theta), \qquad 0 < \theta < \tfrac12.$$
Find the maximum likelihood estimate $\hat\theta$ as a fraction.

**Answer:** \frac{5}{24}

**Solution:**
**Step:** The recipe is the same: differentiate, set to zero, solve. The new feature is that the inside function of the second logarithm is $1 - 2\theta$, whose derivative is $-2$.
**Step:** By the chain rule, $\dfrac{d}{d\theta}\ln(1-2\theta) = \dfrac{-2}{1-2\theta}$. Therefore
$$\frac{dl}{d\theta} = \frac{5}{\theta} - \frac{14}{1-2\theta}.$$
**Step:** Set this to zero and cross-multiply: $5(1-2\theta) = 14\theta$.
**Step:** Expanding gives $5 - 10\theta = 14\theta$, so $5 = 24\theta$ and $\hat\theta = \dfrac{5}{24}$.
**Step:** Check that the answer lies in the allowed range: $5/24 \approx 0.208 < \tfrac12$. Note that the answer is not $5/12$: the factor $2$ from the chain rule changes it.

---

:: id=maximum-likelihood-07 kp=maximum-likelihood d=3 section=maximum-likelihood-sec1
? Let $X_1, X_2, X_3$ be i.i.d. $B(5,\theta)$ with observed sample $2, 4, 1$. The log-likelihood has the form $l(\theta) = c + a\ln\theta + b\ln(1-\theta)$, where $c$ does not depend on $\theta$. Find the maximum likelihood estimate $\hat\theta$ as a fraction.

**Answer:** \frac{7}{15}

**Solution:**
**Step:** For a binomial sample the likelihood is a constant times $\theta^{S}(1-\theta)^{Nn - S}$, where $S = \sum x_i$ counts all successes and $Nn$ counts all trials. So $a = S$ and $b = Nn - S$.
**Step:** The sample has $S = 2 + 4 + 1 = 7$ successes. There are $n = 3$ binomial variables with $N = 5$ trials each, so $Nn = 15$ trials and $b = 15 - 7 = 8$.
**Step:** Differentiate and set to zero: $\dfrac{7}{\theta} - \dfrac{8}{1-\theta} = 0$, so $7(1-\theta) = 8\theta$ and $7 = 15\theta$.
**Step:** Hence $\hat\theta = \dfrac{7}{15}$, the overall fraction of successes. Check: do not divide by $3$ (the number of observations) or by $5$ alone; the denominator is the total number of trials.

---

:: id=maximum-likelihood-08 kp=maximum-likelihood d=1 section=maximum-likelihood-sec2
? The log-likelihood of an exponential sample is
$$l(\theta) = 5\ln\theta - 12.5\,\theta.$$
Find the maximum likelihood estimate $\hat\theta$.

**Answer:** 0.4

**Solution:**
**Step:** We differentiate $l$, set the derivative to $0$ and solve for $\theta$.
**Step:** $\dfrac{dl}{d\theta} = \dfrac{5}{\theta} - 12.5$.
**Step:** Setting it to zero gives $\dfrac{5}{\theta} = 12.5$, so $\hat\theta = \dfrac{5}{12.5} = 0.4$.

---

:: id=maximum-likelihood-09 kp=maximum-likelihood d=1 section=maximum-likelihood-sec2
? The log-likelihood of an exponential sample is
$$l(\theta) = 9\ln\theta - 36\,\theta.$$
Find the maximum likelihood estimate $\hat\theta$ as a fraction.

**Answer:** \frac{1}{4}

**Solution:**
**Step:** The MLE is where the derivative of $l$ is zero. Differentiating term by term, $\dfrac{d}{d\theta}9\ln\theta = \dfrac{9}{\theta}$ and $\dfrac{d}{d\theta}(-36\theta) = -36$.
**Step:** So $\dfrac{dl}{d\theta} = \dfrac{9}{\theta} - 36 = 0$, which gives $\theta = \dfrac{9}{36}$.
**Step:** Hence $\hat\theta = \dfrac{1}{4}$.

---

:: id=maximum-likelihood-10 kp=maximum-likelihood d=2 section=maximum-likelihood-sec2
? The log-likelihood of a sample of independent normal variables $X_i \sim N(\theta,1)$ is
$$l(\theta) = -6\ln(2\pi) - 20.7 + 25.3\,\theta - 6\,\theta^2.$$
Find the maximum likelihood estimate $\hat\theta$, rounded to three decimal places.

**Answer:** 2.108
**Tolerance:** 0.0005

**Solution:**
**Step:** To find the peak of $l$, differentiate and set the result to zero. Terms without $\theta$ (here $-6\ln(2\pi)$ and $-20.7$) are constants and vanish.
**Step:** $\dfrac{dl}{d\theta} = 25.3 - 12\theta$, using $\dfrac{d}{d\theta}\theta^2 = 2\theta$.
**Step:** Setting it to zero: $12\theta = 25.3$, so $\hat\theta = \dfrac{25.3}{12} \approx 2.108$.
**Step:** This is the sample mean: the coefficient $-6$ of $\theta^2$ means $n = 12$, and the coefficient $25.3$ is the sum of the data.

---

:: id=maximum-likelihood-11 kp=maximum-likelihood d=2 section=maximum-likelihood-sec2
? The log-likelihood of a sample of independent normal variables $X_i \sim N(\theta,1)$ is
$$l(\theta) = -4\ln(2\pi) - 3.2 + 7.4\,\theta - 4\,\theta^2.$$
Find the maximum likelihood estimate $\hat\theta$.

**Answer:** 0.925

**Solution:**
**Step:** The maximum of $l$ is at the zero of its derivative. The constants $-4\ln(2\pi)$ and $-3.2$ drop out.
**Step:** $\dfrac{dl}{d\theta} = 7.4 - 8\theta$.
**Step:** Setting this to zero: $8\theta = 7.4$, so $\hat\theta = \dfrac{7.4}{8} = 0.925$.
**Step:** The negative $\theta^2$ coefficient confirms that $l$ is a downward parabola, so this point is its maximum.

---

:: id=maximum-likelihood-12 kp=maximum-likelihood d=2 section=maximum-likelihood-sec2
? The log-likelihood of an exponential sample is
$$l(\theta) = 14\ln\theta - 52.5\,\theta.$$
Find the maximum likelihood estimate $\hat\theta$, rounded to three decimal places.

**Answer:** 0.267
**Tolerance:** 0.0005

**Solution:**
**Step:** For $l(\theta) = n\ln\theta - S\theta$ the derivative is $\dfrac{n}{\theta} - S$, and it is zero at $\hat\theta = \dfrac{n}{S}$.
**Step:** Here $n = 14$ and $S = 52.5$.
**Step:** So $\hat\theta = \dfrac{14}{52.5} \approx 0.267$, which is $1/\bar{x}$ with $\bar{x} = 52.5/14 = 3.75$.

---

:: id=maximum-likelihood-13 kp=maximum-likelihood d=2 section=maximum-likelihood-sec2
? The log-likelihood of a Poisson sample with unknown rate $\theta$ is
$$l(\theta) = 18\ln\theta - 6\,\theta - 5.2.$$
Find the maximum likelihood estimate $\hat\theta$.

**Answer:** 3

**Solution:**
**Step:** We differentiate $l$ and set the derivative to zero. The constant $-5.2$ comes from the $\ln x_i!$ terms in the pmf and does not involve $\theta$, so it vanishes.
**Step:** $\dfrac{dl}{d\theta} = \dfrac{18}{\theta} - 6$.
**Step:** Setting it to zero gives $\theta = \dfrac{18}{6} = 3$, so $\hat\theta = 3$.
**Step:** Interpretation: $18$ is the total count and $6$ is the number of observations, so $\hat\theta$ is the average count, as expected for a Poisson rate.

---

:: id=maximum-likelihood-14 kp=maximum-likelihood d=3 section=maximum-likelihood-sec2
? An exponential population is parametrized by its **mean** $\theta$, with density $f(x;\theta) = \dfrac{1}{\theta}e^{-x/\theta}$. For a sample, the log-likelihood is
$$l(\theta) = -10\ln\theta - \frac{45}{\theta}.$$
Find the maximum likelihood estimate $\hat\theta$.

**Answer:** 4.5

**Solution:**
**Step:** We still differentiate and set the derivative to zero. Write the second term as $-45\,\theta^{-1}$ so the power rule applies: $\dfrac{d}{d\theta}\left(-45\theta^{-1}\right) = 45\,\theta^{-2}$.
**Step:** The first term has derivative $-\dfrac{10}{\theta}$, so
$$\frac{dl}{d\theta} = -\frac{10}{\theta} + \frac{45}{\theta^{2}}.$$
**Step:** Set this to zero and multiply through by $\theta^2$: $-10\theta + 45 = 0$, so $\theta = 4.5$.
**Step:** Check: this is the sample mean, $\dfrac{45}{10} = 4.5$ (the sum of the data over $n$). It is consistent with the earlier rate result: the MLE of the rate $1/\theta$ is $1/4.5$, the reciprocal of the mean.

---

:: id=maximum-likelihood-15 kp=maximum-likelihood d=4 section=maximum-likelihood-sec2
? The log-likelihood of a sample of independent normal variables $X_i \sim N(\theta,1)$ is
$$l(\theta) = -\tfrac{5}{2}\ln(2\pi) - \tfrac{1}{2}\left(23 - 14\,\theta + 5\,\theta^2\right).$$
Find the maximum likelihood estimate $\hat\theta$.

**Answer:** 1.4

**Solution:**
**Step:** This is the unexpanded form $-\tfrac12\sum(x_i-\theta)^2 = -\tfrac12\left(C - 2S\theta + n\theta^2\right)$ plus a constant. We can differentiate it as given.
**Step:** The first term is a constant. For the bracket, the derivative of $23 - 14\theta + 5\theta^2$ is $-14 + 10\theta$, so
$$\frac{dl}{d\theta} = -\frac{1}{2}\left(-14 + 10\theta\right) = 7 - 5\theta.$$
**Step:** Setting this to zero gives $5\theta = 7$, so $\hat\theta = \dfrac{7}{5} = 1.4$.
**Step:** Check by reading the bracket as $C - 2S\theta + n\theta^2$: here $2S = 14$ gives $S = 7$ and $n = 5$, so $\bar{x} = S/n = 1.4$, the same value.

---

:: id=maximum-likelihood-16 kp=maximum-likelihood d=2 section=maximum-likelihood-sec3
? Out of $80$ tested units, $14$ fail. Model each unit as Bernoulli with failure probability $p$. Find the maximum likelihood estimate $\hat p$.

**Answer:** 0.175

**Solution:**
**Step:** For a Bernoulli sample the log-likelihood is $l(p) = S\ln p + (n-S)\ln(1-p)$, and setting its derivative to zero gives $\hat p = \dfrac{S}{n} = \bar{x}$, the sample proportion.
**Step:** Here $n = 80$ units and $S = 14$ failures.
**Step:** So $\hat p = \dfrac{14}{80} = 0.175$.

---

:: id=maximum-likelihood-17 kp=maximum-likelihood d=2 section=maximum-likelihood-sec3
? A Poisson sample of eight counts is $2, 0, 3, 1, 4, 2, 1, 3$. Find the maximum likelihood estimate $\hat\lambda$ of the rate.

**Answer:** 2

**Solution:**
**Step:** For a Poisson sample the log-likelihood is $l(\lambda) = S\ln\lambda - n\lambda + \text{const}$, and its derivative $\dfrac{S}{\lambda} - n$ is zero at $\hat\lambda = \dfrac{S}{n} = \bar{x}$.
**Step:** The total count is $S = 2 + 0 + 3 + 1 + 4 + 2 + 1 + 3 = 16$, and there are $n = 8$ counts.
**Step:** So $\hat\lambda = \dfrac{16}{8} = 2$.

---

:: id=maximum-likelihood-18 kp=maximum-likelihood d=2 section=maximum-likelihood-sec3
? An exponential sample of five waiting times is $2.5, 1.5, 4, 3, 2$. Find the maximum likelihood estimate $\hat\lambda$ of the rate, rounded to three decimal places.

**Answer:** 0.385
**Tolerance:** 0.0005

**Solution:**
**Step:** For an exponential sample $l(\lambda) = n\ln\lambda - S\lambda$, and its derivative is zero at $\hat\lambda = \dfrac{n}{S} = \dfrac{1}{\bar{x}}$, the reciprocal of the sample mean.
**Step:** The total is $S = 2.5 + 1.5 + 4 + 3 + 2 = 13$ and $n = 5$, so $\bar{x} = 2.6$.
**Step:** Then $\hat\lambda = \dfrac{5}{13} \approx 0.385$.
**Step:** Do not report the mean $2.6$ as the rate: the rate is its reciprocal.

---

:: id=maximum-likelihood-19 kp=maximum-likelihood d=3 section=maximum-likelihood-sec3
? The number of trials needed to get the first success is modeled as geometric with pmf $(1-p)^{x-1}p$. Four independent runs needed $3, 6, 4, 7$ trials. Find the maximum likelihood estimate $\hat p$ of the success probability.

**Answer:** 0.2

**Solution:**
**Step:** For a geometric sample the likelihood is $p^{n}(1-p)^{S-n}$ with $S = \sum x_i$, so $l(p) = n\ln p + (S-n)\ln(1-p)$. The derivative is zero at $\hat p = \dfrac{n}{S} = \dfrac{1}{\bar{x}}$.
**Step:** The total number of trials is $S = 3 + 6 + 4 + 7 = 20$, with $n = 4$ runs. That is $4$ successes in $20$ trials.
**Step:** So $\hat p = \dfrac{4}{20} = 0.2$, the reciprocal of the mean $\bar{x} = 5$.
**Step:** Check by the derivative: $\dfrac{4}{p} - \dfrac{16}{1-p} = 0$ gives $4(1-p) = 16p$, so $p = 0.2$.

---

:: id=maximum-likelihood-20 kp=maximum-likelihood d=3 section=maximum-likelihood-sec4
? A normal sample is $4, 6, 5, 9, 6$, with both $\mu$ and $\sigma^2$ unknown. Find $\hat\mu$ and $\hat\sigma^2$.

**Input:** $\hat\mu$:
**Answer:** 6
**Input:** $\hat\sigma^2$:
**Answer:** 2.8

**Solution:**
**Step:** The maximum likelihood estimates of a normal population are
$$\hat\mu = \bar{x}, \qquad \hat\sigma^2 = \frac{1}{n}\sum(x_i-\bar{x})^2.$$
**Step:** The mean is $\bar{x} = \dfrac{4+6+5+9+6}{5} = \dfrac{30}{5} = 6$, so $\hat\mu = 6$.
**Step:** The deviations from $6$ are $-2, 0, -1, 3, 0$, so the squared deviations add up to $4 + 0 + 1 + 9 + 0 = 14$.
**Step:** The MLE divides by $n = 5$: $\hat\sigma^2 = \dfrac{14}{5} = 2.8$.
**Step:** Check: the sample variance $s^2 = 14/4 = 3.5$ divides by $n - 1$ and is larger. The MLE is always $\dfrac{n-1}{n}s^2$, here $\dfrac45\cdot 3.5 = 2.8$.

---

:: id=maximum-likelihood-21 kp=maximum-likelihood d=4 section=maximum-likelihood-sec3
? Let $X_1, \dots, X_4$ be i.i.d. $B(12,p)$ with observed sample $5, 3, 4, 6$. Find the maximum likelihood estimate $\hat p$.

**Answer:** 0.375

**Solution:**
**Step:** For a binomial sample the likelihood is a constant times $p^{S}(1-p)^{Nn-S}$, where $S = \sum x_i$ is the number of successes and $Nn$ the total number of trials. Setting the derivative of $l$ to zero gives $\hat p = \dfrac{S}{Nn} = \dfrac{\bar{x}}{N}$.
**Step:** The total number of successes is $S = 5 + 3 + 4 + 6 = 18$.
**Step:** There are $n = 4$ observations of $N = 12$ trials each, so $Nn = 48$ trials in all.
**Step:** So $\hat p = \dfrac{18}{48} = 0.375$.
**Step:** Check with the mean: $\bar{x} = 4.5$ successes per $12$ trials, and $4.5/12 = 0.375$. Dividing $S$ by $n = 4$ alone, giving $4.5$, would not be a probability.

---

:: id=maximum-likelihood-22 kp=maximum-likelihood d=3 section=maximum-likelihood-sec4
? Let $X_1, \dots, X_{20}$ be an exponential sample with rate $\lambda$ and $\sum x_i = 50$. Fill in the blanks of the derivation.

**Template:** $\dfrac{d\ln L}{d\lambda} = \dfrac{\blank{20}}{\lambda} - \blank{50} \quad\Longrightarrow\quad \hat\lambda = \blank{0.4}$

**Solution:**
**Step:** For an exponential sample $\ln L(\lambda) = n\ln\lambda - \lambda\sum x_i$. The derivative of $n\ln\lambda$ is $\dfrac{n}{\lambda}$ and the derivative of $-\lambda\sum x_i$ is $-\sum x_i$.
**Step:** With $n = 20$ and $\sum x_i = 50$, the derivative is $\dfrac{20}{\lambda} - 50$, which gives the first two blanks.
**Step:** Setting it to zero gives $\dfrac{20}{\lambda} = 50$, so $\hat\lambda = \dfrac{20}{50} = 0.4$, the third blank.
**Step:** In general $\hat\lambda = \dfrac{n}{\sum x_i} = \dfrac{1}{\bar{x}}$, the reciprocal of the sample mean, here $1/2.5$.

---

:: id=maximum-likelihood-23 kp=maximum-likelihood d=3 section=maximum-likelihood-sec4
? Let $X_1, \dots, X_6$ be a Poisson sample with rate $\lambda$ and $\sum x_i = 15$. Fill in the blanks of the derivation.

**Template:** $\dfrac{d\ln L}{d\lambda} = \dfrac{\blank{15}}{\lambda} - \blank{6} \quad\Longrightarrow\quad \hat\lambda = \blank{2.5}$

**Solution:**
**Step:** The Poisson pmf is $\dfrac{\lambda^{x}e^{-\lambda}}{x!}$, so $\ln L(\lambda) = \left(\sum x_i\right)\ln\lambda - n\lambda - \sum\ln x_i!$. The last term does not involve $\lambda$.
**Step:** Differentiating gives $\dfrac{\sum x_i}{\lambda} - n$. With $\sum x_i = 15$ and $n = 6$, the first two blanks are $15$ and $6$.
**Step:** Setting the derivative to zero gives $\dfrac{15}{\lambda} = 6$, so $\hat\lambda = \dfrac{15}{6} = 2.5$, the third blank.
**Step:** In general $\hat\lambda = \bar{x}$, the sample mean, which here is the average count $15/6$.

---

:: id=maximum-likelihood-24 kp=maximum-likelihood d=4 section=maximum-likelihood-sec4
? A normal sample of $n = 10$ values has $\sum x_i = 40$ and $\sum x_i^2 = 180$. Both parameters are unknown. Find the maximum likelihood estimate $\hat\sigma^2$.

**Answer:** 2

**Solution:**
**Step:** The MLE of the variance is $\hat\sigma^2 = \dfrac1n\sum(x_i-\bar{x})^2$, with division by $n$.
**Step:** We are given sums rather than the data, so use the shortcut
$$\sum(x_i-\bar{x})^2 = \sum x_i^2 - \frac{\left(\sum x_i\right)^2}{n}.$$
**Step:** Substituting: $180 - \dfrac{40^2}{10} = 180 - 160 = 20$.
**Step:** Divide by $n = 10$: $\hat\sigma^2 = \dfrac{20}{10} = 2$.
**Step:** Check: $\bar{x} = 4$, and $\sum x_i^2/n - \bar{x}^2 = 18 - 16 = 2$ gives the same value. Dividing by $n-1 = 9$ would give $s^2 \approx 2.22$, which is not the MLE.

---

:: id=maximum-likelihood-25 kp=maximum-likelihood d=5 section=maximum-likelihood-sec4
? Which statements about maximum likelihood estimates are true?

1. For a Bernoulli sample, the MLE of the success probability is the sample proportion of successes.
2. The MLE of a normal variance divides the sum of squared deviations by $n-1$.
3. Maximizing $\ln L(\theta)$ gives the same estimate as maximizing $L(\theta)$.
4. For a small sample, an MLE can be biased.
5. An MLE is reliable even if the assumed family of distributions is wrong.

**Correct:** 1, 3, 4

**Solution:**
**Step:** Statement 1 is true. For a Bernoulli sample the derivative of $l$ is zero at $\hat p = S/n$, which is the proportion of successes in the sample.
**Step:** Statement 2 is false. The MLE of the variance divides by $n$. Dividing by $n-1$ gives the sample variance $s^2$, which is a different estimator.
**Step:** Statement 3 is true. The logarithm is an increasing function, so a value of $\theta$ that makes $L$ largest also makes $\ln L$ largest. We use $\ln L$ only because a sum is easier to differentiate than a product.
**Step:** Statement 4 is true. The normal variance MLE has $E(\hat\sigma^2) = \dfrac{n-1}{n}\sigma^2$, which is biased low. Its bias vanishes only as $n$ grows.
**Step:** Statement 5 is false. The MLE is the best fit within the assumed family only. If the model is wrong the estimate can be confidently wrong.
**Step:** The true statements are 1, 3 and 4.

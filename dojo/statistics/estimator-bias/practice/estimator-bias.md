:: id=estimator-bias-01 kp=estimator-bias d=1 section=estimator-bias-sec1
? Let $X_1, X_2$ be independent with mean $\mu$, and let $\hat\Theta = \dfrac{2X_1 + X_2}{6}$. Write $E(\hat\Theta) = c\mu$ and find $c$.

**Answer:** 0.5

**Solution:**
**Step:** For a linear estimator $\sum a_iX_i$ of independent values with mean $\mu$, linearity gives $E(\hat\Theta) = (\sum a_i)\mu$. The number $c$ is the sum of the coefficients.

**Step:** The coefficients are $\tfrac26$ and $\tfrac16$, so $\hat\Theta = \tfrac26X_1 + \tfrac16X_2$.

**Step:** $c = \tfrac26 + \tfrac16 = \tfrac36 = 0.5$. Since $c \ne 1$, the estimator is biased low.

---

:: id=estimator-bias-02 kp=estimator-bias d=1 section=estimator-bias-sec1
? Let $X_1, X_2$ be independent with mean $\mu$, and let $\hat\Theta = \dfrac{X_1 + 3X_2}{5}$. Write $E(\hat\Theta) = c\mu$ and find $c$.

**Answer:** 0.8

**Solution:**
**Step:** Linearity of expectation gives $E(\hat\Theta) = \tfrac15E(X_1) + \tfrac35E(X_2) = (\tfrac15 + \tfrac35)\mu$. We need the sum of the coefficients.

**Step:** $c = \tfrac15 + \tfrac35 = \tfrac45 = 0.8$.

**Step:** The weights add to less than $1$, so the estimator shrinks toward $0$ and is biased low for positive $\mu$.

---

:: id=estimator-bias-03 kp=estimator-bias d=2 section=estimator-bias-sec1
? Let $X_1, X_2$ be independent with mean $\mu$. Which of the following estimators of $\mu$ are unbiased?

1. $\dfrac{X_1 + X_2}{2}$
2. $\dfrac{X_1 + 2X_2}{3}$
3. $\dfrac{X_1 + X_2}{3}$
4. $\dfrac{3X_1 - X_2}{2}$
5. $X_1 + X_2$

**Correct:** 1, 2, 4

**Solution:**
**Step:** A linear estimator $a_1X_1 + a_2X_2$ is unbiased for $\mu$ exactly when $a_1 + a_2 = 1$, because $E = (a_1 + a_2)\mu$. We add the coefficients of each option.

**Step:** Option 1: $\tfrac12 + \tfrac12 = 1$, unbiased. Option 2: $\tfrac13 + \tfrac23 = 1$, unbiased. Option 3: $\tfrac13 + \tfrac13 = \tfrac23$, biased low.

**Step:** Option 4: $\tfrac32 - \tfrac12 = 1$, unbiased even though one coefficient is negative. Option 5: $1 + 1 = 2$, so $E = 2\mu$, biased high.

**Step:** The unbiased ones are 1, 2 and 4.

---

:: id=estimator-bias-04 kp=estimator-bias d=2 section=estimator-bias-sec1
? Let $X_1, X_2, X_3$ be independent with mean $\mu$, and let $\hat\Theta = \dfrac{4X_1 - X_2 + X_3}{5}$. Write $E(\hat\Theta) = c\mu$ and find $c$.

**Answer:** 0.8

**Solution:**
**Step:** The expectation of a linear estimator is the sum of its coefficients times $\mu$, so we add the coefficients, keeping their signs.

**Step:** The coefficients are $\tfrac45, -\tfrac15, \tfrac15$.

**Step:** $c = \tfrac45 - \tfrac15 + \tfrac15 = \tfrac45 = 0.8$. The $-\tfrac15$ and $+\tfrac15$ cancel.

---

:: id=estimator-bias-05 kp=estimator-bias d=3 section=estimator-bias-sec1
? Let $X_1, X_2, X_3$ be independent with mean $\mu = 40$, and let $\hat\Theta = \dfrac{X_1 + 2X_2 + X_3}{5}$. Find $E(\hat\Theta)$.

**Answer:** 32

**Solution:**
**Step:** By linearity, $E(\hat\Theta) = \tfrac15E(X_1) + \tfrac25E(X_2) + \tfrac15E(X_3)$, and every $E(X_i) = \mu$. So $E(\hat\Theta) = (\sum a_i)\mu$.

**Step:** The coefficients add to $\tfrac15 + \tfrac25 + \tfrac15 = \tfrac45$.

**Step:** With $\mu = 40$, $E(\hat\Theta) = 0.8 \times 40 = 32$.

**Step:** Check: $32 < 40$, consistent with weights that add to less than $1$ (biased low, bias $-8$).

---

:: id=estimator-bias-06 kp=estimator-bias d=3 section=estimator-bias-sec1
? Let $X_1, X_2, \dots, X_5$ be independent with mean $\mu$. Which statements are true?

I. $\hat\Theta_1 = \overline{X} = \dfrac{X_1 + \cdots + X_5}{5}$ is unbiased for $\mu$.

II. $\hat\Theta_2 = \dfrac{X_1 + X_5}{2}$ is unbiased for $\mu$.

III. $\hat\Theta_3 = \dfrac{X_1 + X_2 + X_3}{2}$ is unbiased for $\mu$.

1. I only
2. II only
3. I and II only
4. II and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** A linear estimator of independent values with mean $\mu$ has $E = (\sum a_i)\mu$, so it is unbiased exactly when its coefficients add to $1$. We check each statement.

**Step:** Statement I: five coefficients of $\tfrac15$ add to $1$. True.

**Step:** Statement II: $\tfrac12 + \tfrac12 = 1$. True, even though it ignores three observations (unbiased does not mean good, only that the average is right).

**Step:** Statement III: three coefficients of $\tfrac12$ add to $\tfrac32$, so $E(\hat\Theta_3) = 1.5\mu$. False, it is biased high. The answer is I and II only.

---

:: id=estimator-bias-07 kp=estimator-bias d=4 section=estimator-bias-sec1
? Let $X_1, \dots, X_{20}$ be independent with mean $\mu$, and let $\hat\Theta = \dfrac{X_1 + X_2 + \cdots + X_{20}}{21}$. Write $E(\hat\Theta) = c\mu$ and find $c$ as an exact fraction.

**Answer:** \frac{20}{21}
**Tolerance:** 0.0005

**Solution:**
**Step:** $\hat\Theta$ is a linear estimator with $20$ equal coefficients $\tfrac1{21}$, so $E(\hat\Theta) = (\sum a_i)\mu$ with $\sum a_i = 20 \times \tfrac1{21}$.

**Step:** Equivalently, $\hat\Theta = \tfrac{20}{21}\overline{X}$, because $X_1 + \cdots + X_{20} = 20\overline{X}$. Both routes give $c = \tfrac{20}{21}$.

**Step:** Since $c < 1$, the estimator is biased low, with bias $-\mu/21$.

**Step:** A common slip is dividing by the number of terms. The divisor here is $21$ but there are only $20$ terms, which is exactly what creates the bias.

---

:: id=estimator-bias-08 kp=estimator-bias d=4 section=estimator-bias-sec1
? Let $X_1, X_2$ be independent with mean $\mu$, and let $\hat\Theta = \dfrac{X_1 + 2X_2}{4}$. A student argues: "If $\mu = 0$ then $E(\hat\Theta) = 0 = \mu$, so $\hat\Theta$ is unbiased." Which response is correct?

1. The student is right, because the bias is $0$ at $\mu = 0$.
2. The student is wrong, because $E(\hat\Theta) = 0.75\mu$ is not equal to $\mu$ for any $\mu \ne 0$.
3. The student is wrong, because $E(\hat\Theta) = 1.5\mu$.
4. The student is right, because $E(\hat\Theta) = \mu/4$ and this tends to $0$.
5. The student is wrong, because estimators cannot be unbiased when they use only two observations.

**Correct:** 2

**Solution:**
**Step:** Unbiased means $E(\hat\Theta) = \theta$ for **every** possible value of the parameter, not just for one. Checking a single value of $\mu$ proves nothing.

**Step:** The coefficients $\tfrac14$ and $\tfrac24$ add to $\tfrac34$, so $E(\hat\Theta) = 0.75\mu$ and the bias is $-0.25\mu$.

**Step:** The bias is $0$ only at the single value $\mu = 0$. At $\mu = 8$ the bias is $-2$, so the estimator is biased. Option 2 is correct.

**Step:** Option 5 is false because two observations can be unbiased, for example $\tfrac12(X_1 + X_2)$. Option 3 miscomputes the sum as $\tfrac34 \times 2$.

---

:: id=estimator-bias-09 kp=estimator-bias d=1 section=estimator-bias-sec2
? An estimator is $\hat\Theta = 0.8\,\overline{X}$ and the true mean is $\mu = 50$. Find $\mathrm{Bias}(\hat\Theta)$.

**Answer:** -10

**Solution:**
**Step:** The bias is $E(\hat\Theta) - \mu$. Since $E(\overline{X}) = \mu$, we get $E(0.8\overline{X}) = 0.8\mu$.

**Step:** With $\mu = 50$ this is $0.8 \times 50 = 40$.

**Step:** $\mathrm{Bias} = 40 - 50 = -10$, so the estimator is biased low.

---

:: id=estimator-bias-10 kp=estimator-bias d=1 section=estimator-bias-sec2
? An estimator $\hat\Theta$ of a parameter $\theta = 30$ has $E(\hat\Theta) = 35$. Find $\mathrm{Bias}(\hat\Theta)$.

**Answer:** 5

**Solution:**
**Step:** The bias is defined as $\mathrm{Bias}(\hat\Theta) = E(\hat\Theta) - \theta$: the average value of the estimator minus the true value.

**Step:** Substitute the two numbers: $35 - 30 = 5$.

**Step:** A positive bias means the estimator is biased high, overshooting $\theta$ by $5$ on average.

---

:: id=estimator-bias-11 kp=estimator-bias d=2 section=estimator-bias-sec2
? An estimator is $\hat\Theta = 1.25\,\overline{X}$ and the true mean is $\mu = 40$. Find $\mathrm{Bias}(\hat\Theta)$.

**Answer:** 10

**Solution:**
**Step:** For a scaled mean $a\overline{X}$ the expectation is $a\mu$ and the bias is $(a - 1)\mu$.

**Step:** Here $a = 1.25$ and $\mu = 40$, so $E(\hat\Theta) = 1.25 \times 40 = 50$.

**Step:** $\mathrm{Bias} = 50 - 40 = 10$ (or $0.25 \times 40 = 10$). The estimator is biased high because $a > 1$.

---

:: id=estimator-bias-12 kp=estimator-bias d=2 section=estimator-bias-sec2
? The true mean is $\mu = 100$ and an estimator is $\hat\Theta = 0.95\,\overline{X}$. Which description is correct?

1. Unbiased
2. Biased high by $5$
3. Biased low by $5$
4. Biased high by $0.05$
5. Biased low by $0.05$

**Correct:** 3

**Solution:**
**Step:** The bias is $E(\hat\Theta) - \mu$, and $E(0.95\overline{X}) = 0.95\mu$. Because $0.95 < 1$, the estimator should land below $\mu$.

**Step:** $E(\hat\Theta) = 0.95 \times 100 = 95$, so $\mathrm{Bias} = 95 - 100 = -5$.

**Step:** The negative sign means biased low, and the size is $5$, not $0.05$. The $0.05$ is the *fraction* $1 - 0.95$, which must still be multiplied by $\mu$.

---

:: id=estimator-bias-13 kp=estimator-bias d=3 section=estimator-bias-sec2
? An estimator is $\hat\Theta = 0.5\,\overline{X} + 10$. Find its bias when the true mean is $\mu = 30$.

**Answer:** -5

**Solution:**
**Step:** For $\hat\Theta = a\overline{X} + b$, $E(\hat\Theta) = a\mu + b$ because $E(\overline{X}) = \mu$ and a constant has expectation equal to itself. The bias is $E(\hat\Theta) - \mu$.

**Step:** With $a = 0.5$, $b = 10$ and $\mu = 30$, we get $E(\hat\Theta) = 0.5 \times 30 + 10 = 25$.

**Step:** $\mathrm{Bias} = 25 - 30 = -5$, so the estimator is biased low at $\mu = 30$.

**Step:** The bias formula $(a - 1)\mu + b = -0.5(30) + 10 = -5$ gives the same value. Notice the bias changes with $\mu$, so this estimator is not unbiased overall.

---

:: id=estimator-bias-14 kp=estimator-bias d=4 section=estimator-bias-sec2
? The estimator $\hat\Theta = 0.5\,\overline{X} + 10$ has bias $0$ at exactly one value of $\mu$. Find that value.

**Answer:** 20

**Solution:**
**Step:** The bias of $a\overline{X} + b$ is $(a - 1)\mu + b$. Here it is $-0.5\mu + 10$. We want the value of $\mu$ that makes it $0$.

**Step:** Set $-0.5\mu + 10 = 0$, so $0.5\mu = 10$ and $\mu = 20$.

**Step:** Check: $E(\hat\Theta) = 0.5(20) + 10 = 20 = \mu$. At that single value the estimator happens to be right on average.

**Step:** At any other $\mu$ the bias is not $0$ (at $\mu = 40$ it is $-10$), so the estimator is still biased: unbiased requires $0$ bias for every $\mu$, not one.

---

:: id=estimator-bias-15 kp=estimator-bias d=1 section=estimator-bias-sec3
? Let $X_1, X_2$ be independent with mean $\mu$, and let $\hat\Theta = c\,(X_1 + X_2)$. Find $c$ so that $\hat\Theta$ is unbiased for $\mu$.

**Answer:** 0.5

**Solution:**
**Step:** Unbiased means $E(\hat\Theta) = \mu$ for every $\mu$, so we first need the expectation of the estimator.

**Step:** By linearity, $E(\hat\Theta) = cE(X_1) + cE(X_2) = 2c\mu$.

**Step:** Set $2c = 1$, so $c = 0.5$. This is just the sample mean of two values.

---

:: id=estimator-bias-16 kp=estimator-bias d=2 section=estimator-bias-sec3
? Let $X_1, X_2, X_3$ be independent with mean $\mu$, and let $\hat\Theta = c\,X_1 + 0.3\,X_2 + 0.1\,X_3$. Find $c$ so that $\hat\Theta$ is unbiased for $\mu$.

**Answer:** 0.6

**Solution:**
**Step:** By linearity $E(\hat\Theta) = (c + 0.3 + 0.1)\mu$. Unbiased means this equals $\mu$, so the coefficients must add to $1$.

**Step:** $c + 0.4 = 1$, so $c = 0.6$.

**Step:** Check by adding the three weights: $0.6 + 0.3 + 0.1 = 1$, as an unbiased linear estimator requires.

---

:: id=estimator-bias-17 kp=estimator-bias d=3 section=estimator-bias-sec3
? Let $X_1, X_2, X_3$ be independent with mean $\mu$, and let $\hat\Theta = c\,(X_1 + 2X_2 + 3X_3)$. Find $c$ as an exact fraction so that $\hat\Theta$ is unbiased for $\mu$.

**Answer:** \frac{1}{6}
**Tolerance:** 0.0005

**Solution:**
**Step:** Expand $\hat\Theta = cX_1 + 2cX_2 + 3cX_3$. The expectation of a linear estimator is the sum of the coefficients times $\mu$.

**Step:** $E(\hat\Theta) = (c + 2c + 3c)\mu = 6c\mu$.

**Step:** Unbiased requires $6c = 1$, so $c = \tfrac16 \approx 0.1667$.

**Step:** Check: the weights are $\tfrac16, \tfrac26, \tfrac36$, and they add to $1$.

---

:: id=estimator-bias-18 kp=estimator-bias d=4 section=estimator-bias-sec3
? Let $X_1, X_2$ be independent with mean $\mu$, and let $\hat\Theta = aX_1 + bX_2$ where the second weight is twice the first, $b = 2a$. Find $a$ and $b$ so that $\hat\Theta$ is unbiased for $\mu$. Give exact fractions.

**Input:** a:
**Answer:** \frac{1}{3}
**Input:** b:
**Answer:** \frac{2}{3}

**Solution:**
**Step:** $E(\hat\Theta) = (a + b)\mu$, so unbiased requires $a + b = 1$. We have two unknowns and two conditions: $a + b = 1$ and $b = 2a$.

**Step:** Substitute $b = 2a$ into the first condition: $a + 2a = 1$, so $3a = 1$ and $a = \tfrac13$.

**Step:** Then $b = 2a = \tfrac23$.

**Step:** Check: $\tfrac13 + \tfrac23 = 1$, and the second weight is twice the first. The estimator $\tfrac13X_1 + \tfrac23X_2$ is unbiased.

---

:: id=estimator-bias-19 kp=estimator-bias d=5 section=estimator-bias-sec3
? Let $X_1, X_2$ be independent with mean $\mu$, and let $\hat\Theta = c\,X_1 + c^2X_2$ with $c > 0$. Find $c$ so that $\hat\Theta$ is unbiased for $\mu$. Round to three decimal places.

**Answer:** 0.618
**Tolerance:** 0.001

**Solution:**
**Step:** The expectation of a linear estimator is the sum of its coefficients times $\mu$. Here the coefficients are $c$ and $c^2$, so $E(\hat\Theta) = (c + c^2)\mu$.

**Step:** Unbiased requires $c + c^2 = 1$, which is the quadratic $c^2 + c - 1 = 0$.

**Step:** The quadratic formula gives
$$c = \frac{-1 \pm \sqrt{1 + 4}}{2} = \frac{-1 \pm \sqrt5}{2}.$$

**Step:** We need $c > 0$, so we take the plus sign: $c = \dfrac{-1 + 2.2361}{2} \approx 0.618$. The other root, $-1.618$, is rejected.

**Step:** Check: $0.618 + 0.618^2 = 0.618 + 0.382 = 1.000$.

---

:: id=estimator-bias-20 kp=estimator-bias d=1 section=estimator-bias-sec4
? A sample of $n = 10$ values comes from a population with variance $\sigma^2 = 50$. Find the bias of $\hat\sigma^2 = \frac1n\sum (X_i - \overline{X})^2$.

**Answer:** -5

**Solution:**
**Step:** The divide-by-$n$ variance has $E(\hat\sigma^2) = \frac{n-1}{n}\sigma^2$, so its bias is $-\sigma^2/n$.

**Step:** Substitute $\sigma^2 = 50$ and $n = 10$ into the formula: $-50/10 = -5$.

**Step:** The negative sign says the estimator underestimates the variance on average, here by $5$.

---

:: id=estimator-bias-21 kp=estimator-bias d=2 section=estimator-bias-sec4
? A sample of $n = 20$ values comes from a population with variance $\sigma^2 = 40$. Find the bias of $\hat\sigma^2 = \frac1n\sum (X_i - \overline{X})^2$.

**Answer:** -2

**Solution:**
**Step:** The bias of the divide-by-$n$ variance is $-\sigma^2/n$. It comes from $E(\hat\sigma^2) = \frac{n-1}{n}\sigma^2$.

**Step:** $E(\hat\sigma^2) = \frac{19}{20} \times 40 = 38$, and $38 - 40 = -2$.

**Step:** Same answer from the shortcut: $-40/20 = -2$.

---

:: id=estimator-bias-22 kp=estimator-bias d=2 section=estimator-bias-sec4
? Let $\hat\sigma^2 = \frac1n\sum (X_i - \overline{X})^2$ be used to estimate the population variance $\sigma^2$ from a sample of size $n = 12$. Which statement is correct?

1. It is unbiased for $\sigma^2$.
2. It is biased high.
3. It is biased low, with bias $-\sigma^2/12$.
4. It is biased low, with bias $-12\sigma^2$.
5. It is biased high, with bias $+\sigma^2/12$.

**Correct:** 3

**Solution:**
**Step:** $\hat\sigma^2 = \frac{n-1}{n}S^2$ and $S^2$ is unbiased for $\sigma^2$, so $E(\hat\sigma^2) = \frac{n-1}{n}\sigma^2$, which is smaller than $\sigma^2$.

**Step:** The bias is $\frac{n-1}{n}\sigma^2 - \sigma^2 = -\frac{\sigma^2}{n}$. For $n = 12$ this is $-\sigma^2/12$.

**Step:** So the estimator is biased low, and the bias is small (it is $1/12$ of $\sigma^2$). Option 4 mixes up the factor.

---

:: id=estimator-bias-23 kp=estimator-bias d=3 section=estimator-bias-sec4
? A sample of $n = 5$ values comes from a population with variance $\sigma^2 = 30$. Find $E(\hat\sigma^2)$ for $\hat\sigma^2 = \frac1n\sum (X_i - \overline{X})^2$.

**Answer:** 24

**Solution:**
**Step:** Write $\hat\sigma^2 = \frac{n-1}{n}S^2$, where $S^2 = \frac{1}{n-1}\sum(X_i - \overline{X})^2$ is unbiased for $\sigma^2$. Then $E(\hat\sigma^2) = \frac{n-1}{n}\sigma^2$.

**Step:** With $n = 5$, the factor is $\frac45$.

**Step:** $E(\hat\sigma^2) = \frac45 \times 30 = 24$.

**Step:** Check: $24 < 30$, as expected for an estimator that is biased low; the bias is $24 - 30 = -6 = -30/5$.

---

:: id=estimator-bias-24 kp=estimator-bias d=4 section=estimator-bias-sec4
? A sample of $n = 16$ values is used with $\hat\sigma^2 = \frac1n\sum (X_i - \overline{X})^2$. Its bias is $-0.5$. Find the population variance $\sigma^2$.

**Answer:** 8

**Solution:**
**Step:** The bias of $\hat\sigma^2$ is $-\sigma^2/n$. We are given the bias and $n$, and must solve for $\sigma^2$.

**Step:** Set $-\sigma^2/16 = -0.5$.

**Step:** Multiply both sides by $-16$ to isolate $\sigma^2$: $\sigma^2 = 0.5 \times 16 = 8$.

**Step:** Check: $E(\hat\sigma^2) = \frac{15}{16} \times 8 = 7.5$, and $7.5 - 8 = -0.5$.

---

:: id=estimator-bias-25 kp=estimator-bias d=4 section=estimator-bias-sec4
? A population has variance $\sigma^2 = 25$. What is the smallest sample size $n$ for which the bias of $\hat\sigma^2 = \frac1n\sum (X_i - \overline{X})^2$ has absolute value at most $0.1$?

**Answer:** 250

**Solution:**
**Step:** The bias of $\hat\sigma^2$ is $-\sigma^2/n$, so its absolute value is $\sigma^2/n = 25/n$. The bias shrinks as $n$ grows.

**Step:** The condition we need is therefore the inequality $25/n \le 0.1$.

**Step:** Multiply both sides by $n$ and divide by $0.1$: $n \ge 25/0.1 = 250$.

**Step:** At $n = 250$ the bias is exactly $-0.1$, so the smallest sample size is $250$. This shows the bias is harmless for large samples, which is why the $n-1$ correction matters most for small ones.

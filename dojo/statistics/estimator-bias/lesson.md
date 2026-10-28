---
topic: estimator-bias
title: Bias of an Estimator
order: 400
kps:
  - key: estimator-bias
    title: "Bias(Θ̂) = E(Θ̂) − θ: unbiased linear estimators, scaled estimators, and the bias of the ÷n variance"
    prerequisites: [sample-variance-unbiased, expectation-of-sums/expectation-of-sums]
---

# Lesson: full
:: id=estimator-bias-lesson minutes=20 title="Bias of an estimator"

## Does the estimator aim at the right target?
:: role=tutorial kp=estimator-bias

An estimator $\hat\Theta$ is a random variable: a new sample gives a new value. A single value can be too high or too low, so we cannot judge an estimator from one sample. We ask instead what happens **on average** over all possible samples. The gap between that average and the true parameter $\theta$ is the **bias**:

$$\mathrm{Bias}(\hat\Theta) = E(\hat\Theta) - \theta.$$

If the bias is $0$ for every possible value of $\theta$, the estimator is **unbiased**. A positive bias means the estimator is *biased high* (it overshoots on average) and a negative bias means *biased low* (it undershoots).

---

## Linear estimators
:: role=tutorial kp=estimator-bias

Let $X_1, \dots, X_n$ be independent with the same mean $\mu$. A **linear estimator** has the form $\hat\Theta = a_1X_1 + a_2X_2 + \cdots + a_nX_n$ for fixed numbers $a_i$. By linearity of expectation,

$$E(\hat\Theta) = a_1\mu + a_2\mu + \cdots + a_n\mu = (a_1 + a_2 + \cdots + a_n)\,\mu.$$

So $E(\hat\Theta) = c\,\mu$ with $c = \sum a_i$, and the bias is $(c - 1)\mu$. The estimator is unbiased for $\mu$ exactly when **the coefficients add up to $1$**. Negative coefficients are allowed, and the sample mean is the special case $a_i = \tfrac1n$.

---

## Example: is a linear estimator unbiased?
:: role=example kp=estimator-bias id=estimator-bias-sec1

Let $X_1, X_2$ be independent observations with mean $\mu$, and let $\hat\Theta = \dfrac{X_1 + 2X_2}{4}$. Write $E(\hat\Theta) = c\mu$, find $c$, and decide whether $\hat\Theta$ is unbiased for $\mu$.

**Step 1: the rule.** For $\hat\Theta = a_1X_1 + a_2X_2$ we have $E(\hat\Theta) = (a_1 + a_2)\mu$. The estimator is unbiased when $a_1 + a_2 = 1$.

**Step 2: read off the coefficients.** Here $\hat\Theta = \tfrac14X_1 + \tfrac24X_2$, so $a_1 = \tfrac14$ and $a_2 = \tfrac12$.

**Step 3: add them.** $c = \tfrac14 + \tfrac12 = \tfrac34$, so $E(\hat\Theta) = 0.75\mu$.

**Step 4: decide.** $c \ne 1$, so $\hat\Theta$ is **not** unbiased. Its bias is $(0.75 - 1)\mu = -0.25\mu$: it is biased low (for positive $\mu$) because the weights add up to less than $1$.

---

:: role=check kp=estimator-bias id=estimator-bias-lesson-check-1a
? Let $X_1, X_2, X_3$ be independent with mean $\mu$, and let $\hat\Theta = \dfrac{X_1 + 2X_2 + X_3}{8}$. Write $E(\hat\Theta) = c\mu$ and find $c$.

**Answer:** 0.5

**Solution:**
**Step:** The coefficients are $\tfrac18, \tfrac28, \tfrac18$, and $E(\hat\Theta)$ is their sum times $\mu$.

**Step:** $c = \tfrac18 + \tfrac28 + \tfrac18 = \tfrac48 = 0.5$. Since $c \ne 1$, this estimator is biased low.

---

:: role=check kp=estimator-bias id=estimator-bias-lesson-check-1b
? Let $X_1, X_2, X_3$ be independent with mean $\mu$, and let $\hat\Theta = \dfrac{3X_1 - X_2 + 2X_3}{4}$. Write $E(\hat\Theta) = c\mu$ and find $c$.

**Answer:** 1

**Solution:**
**Step:** The coefficients are $\tfrac34, -\tfrac14, \tfrac24$. A negative coefficient is fine, it simply subtracts from the total.

**Step:** $c = \tfrac34 - \tfrac14 + \tfrac24 = \tfrac44 = 1$, so $E(\hat\Theta) = \mu$ and this estimator **is** unbiased.

---

## Scaled and shifted estimators
:: role=tutorial kp=estimator-bias

Many estimators are the sample mean rescaled or shifted: $\hat\Theta = a\overline{X} + b$. Since $E(\overline{X}) = \mu$,

$$E(\hat\Theta) = a\mu + b, \qquad \mathrm{Bias}(\hat\Theta) = (a\mu + b) - \mu = (a - 1)\mu + b.$$

Notice that the bias can **depend on the unknown $\mu$**. A shift $b$ gives the same bias at every $\mu$, but a scale $a \ne 1$ gives a bias that grows with $\mu$.

---

## Example: the bias of a scaled mean
:: role=example kp=estimator-bias id=estimator-bias-sec2

An analyst uses $\hat\Theta = 0.9\,\overline{X}$ to estimate a mean $\mu = 50$ (shrinking the sample mean a little). Find $E(\hat\Theta)$, the bias, and say whether it is biased high or low.

**Step 1: the definition.** $\mathrm{Bias}(\hat\Theta) = E(\hat\Theta) - \mu$, so we need $E(\hat\Theta)$ first.

**Step 2: the expectation.** $E(0.9\overline{X}) = 0.9\,E(\overline{X}) = 0.9\mu = 0.9 \times 50 = 45$.

**Step 3: the bias.** $\mathrm{Bias} = 45 - 50 = -5$. In general it is $-0.1\mu$, which is why $-5$ appears at $\mu = 50$.

**Step 4: interpret.** The bias is negative, so the estimator is biased **low**: on average it lands $5$ below the target. At $\mu = 100$ the bias would be $-10$.

---

:: role=check kp=estimator-bias id=estimator-bias-lesson-check-2a
? An estimator is $\hat\Theta = 1.2\,\overline{X}$ and the true mean is $\mu = 25$. Find $\mathrm{Bias}(\hat\Theta)$.

**Answer:** 5

**Solution:**
**Step:** $E(\hat\Theta) = 1.2\mu = 1.2 \times 25 = 30$, and the bias is $E(\hat\Theta) - \mu = 30 - 25 = 5$.

**Step:** The sign is positive, so the estimator is biased high (it overshoots because the scale factor exceeds $1$).

---

:: role=check kp=estimator-bias id=estimator-bias-lesson-check-2b
? An estimator is $\hat\Theta = 0.8\,\overline{X}$ and the true mean is $\mu = 60$. Find $\mathrm{Bias}(\hat\Theta)$.

**Answer:** -12

**Solution:**
**Step:** $E(\hat\Theta) = 0.8 \times 60 = 48$, so $\mathrm{Bias} = 48 - 60 = -12$.

**Step:** The negative sign means biased low. Check with the general formula: $(a - 1)\mu = (0.8 - 1)(60) = -12$.

---

## Making an estimator unbiased
:: role=tutorial kp=estimator-bias

Sometimes a weight is left unknown, and we choose it to remove the bias. The recipe has three moves:

1. Write $E(\hat\Theta)$ using linearity, which gives an expression in the unknown constant times $\mu$.
2. Set $E(\hat\Theta) = \mu$, which is the definition of unbiased.
3. Solve for the constant. For a linear estimator this is just "the coefficients add up to $1$".

---

## Example: finding the constant
:: role=example kp=estimator-bias id=estimator-bias-sec3

Let $X_1, X_2, X_3$ be independent with mean $\mu$, and let $\hat\Theta = c\,X_1 + 0.3\,X_2 + 0.3\,X_3$. Find $c$ so that $\hat\Theta$ is unbiased for $\mu$.

**Step 1: the expectation.** By linearity, $E(\hat\Theta) = c\mu + 0.3\mu + 0.3\mu = (c + 0.6)\mu$.

**Step 2: the condition.** Unbiased means $E(\hat\Theta) = \mu$ for every $\mu$, so $c + 0.6 = 1$.

**Step 3: solve.** $c = 0.4$.

**Step 4: check.** The coefficients $0.4, 0.3, 0.3$ add to $1$, as an unbiased linear estimator requires.

---

:: role=check kp=estimator-bias id=estimator-bias-lesson-check-3a
? Let $X_1, X_2, X_3, X_4$ be independent with mean $\mu$, and let $\hat\Theta = c\,(X_1 + X_2 + X_3 + X_4)$. Find $c$ so that $\hat\Theta$ is unbiased for $\mu$.

**Answer:** 0.25

**Solution:**
**Step:** $E(\hat\Theta) = 4c\mu$, and unbiased requires $4c = 1$.

**Step:** So $c = 0.25$. This is just the sample mean $\overline{X}$.

---

:: role=check kp=estimator-bias id=estimator-bias-lesson-check-3b
? Let $X_1, X_2, X_3$ be independent with mean $\mu$, and let $\hat\Theta = 0.2\,X_1 + c\,X_2 + 0.5\,X_3$. Find $c$ so that $\hat\Theta$ is unbiased for $\mu$.

**Answer:** 0.3

**Solution:**
**Step:** $E(\hat\Theta) = (0.2 + c + 0.5)\mu$, and unbiased requires $0.2 + c + 0.5 = 1$.

**Step:** The known weights add to $0.7$, so the missing weight is $c = 1 - 0.7 = 0.3$.

---

## The bias of the divide-by-n variance
:: role=tutorial kp=estimator-bias

Recall that $S^2 = \dfrac{1}{n-1}\sum (X_i - \overline{X})^2$ is unbiased for $\sigma^2$. The "natural" estimator that divides by $n$ is

$$\hat\sigma^2 = \frac{1}{n}\sum_{i=1}^n (X_i - \overline{X})^2 = \frac{n-1}{n}\,S^2.$$

It is a constant times $S^2$, so $E(\hat\sigma^2) = \dfrac{n-1}{n}\sigma^2$, and its bias is

$$\mathrm{Bias}(\hat\sigma^2) = \frac{n-1}{n}\sigma^2 - \sigma^2 = -\frac{\sigma^2}{n}.$$

It is always biased **low**, but the bias shrinks as $n$ grows.

---

## Example: the bias of the divide-by-n estimator
:: role=example kp=estimator-bias id=estimator-bias-sec4

A sample of $n = 8$ values comes from a population with variance $\sigma^2 = 16$. Find the bias of $\hat\sigma^2 = \frac1n\sum (X_i - \overline{X})^2$.

**Step 1: write $\hat\sigma^2$ in terms of $S^2$.** $\hat\sigma^2 = \frac{n-1}{n}S^2$, and $E(S^2) = \sigma^2$.

**Step 2: its expectation.** $E(\hat\sigma^2) = \dfrac{7}{8}\times 16 = 14$.

**Step 3: the bias.** $\mathrm{Bias} = 14 - 16 = -2$, which agrees with the formula $-\sigma^2/n = -16/8 = -2$.

**Step 4: interpret.** The estimator is biased low by $2$ on average, which is $12.5\%$ of $\sigma^2$. With $n = 80$ the bias would only be $-0.2$.

---

:: role=check kp=estimator-bias id=estimator-bias-lesson-check-4a
? A sample of $n = 25$ values comes from a population with variance $\sigma^2 = 100$. Find the bias of $\hat\sigma^2 = \frac1n\sum (X_i - \overline{X})^2$.

**Answer:** -4

**Solution:**
**Step:** The bias of the divide-by-$n$ variance is $-\sigma^2/n$.

**Step:** $-100/25 = -4$. The negative sign says it underestimates $\sigma^2$ on average.

---

:: role=check kp=estimator-bias id=estimator-bias-lesson-check-4b
? A sample of $n = 4$ values comes from a population with variance $\sigma^2 = 20$. Find the bias of $\hat\sigma^2 = \frac1n\sum (X_i - \overline{X})^2$.

**Answer:** -5

**Solution:**
**Step:** The bias is $-\sigma^2/n = -20/4 = -5$.

**Step:** With a tiny sample the underestimate is large: $E(\hat\sigma^2) = \tfrac34 \times 20 = 15$ instead of $20$.

---

# Lesson: recap
:: id=estimator-bias-recap minutes=4 title="Bias of an estimator: recap"

## Bias in four moves
:: role=tutorial kp=estimator-bias

$\mathrm{Bias}(\hat\Theta) = E(\hat\Theta) - \theta$, and **unbiased** means $0$ for every $\theta$. A linear estimator $\sum a_iX_i$ has $E = (\sum a_i)\mu$, so it is unbiased exactly when the coefficients add to $1$. A scaled mean $a\overline{X} + b$ has bias $(a-1)\mu + b$. Dividing the squared deviations by $n$ instead of $n-1$ gives bias $-\sigma^2/n$.

Fresh example: $\hat\Theta = 0.5X_1 + cX_2 + 0.1X_3$ is unbiased when $0.5 + c + 0.1 = 1$, so $c = 0.4$.

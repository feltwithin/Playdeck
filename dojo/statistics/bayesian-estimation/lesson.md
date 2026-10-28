---
topic: bayesian-estimation
title: Bayesian estimation of a proportion
order: 430
kps:
  - key: bayesian-estimation
    title: "Beta prior, posterior update and posterior mean for a binomial proportion"
    prerequisites: [maximum-likelihood, bayes-two-events]
---

# Lesson: full
:: id=bayesian-estimation-lesson minutes=18 title="Bayesian estimation of a proportion"

## A parameter with a prior
:: role=tutorial kp=bayesian-estimation

Everything so far treated an unknown parameter $\theta$ as a **fixed constant** that we estimate from data. This is the **frequentist** view. The **Bayesian** view treats $\theta$ itself as a random variable with a distribution:

- The **prior** is what we believe about $\theta$ *before* seeing the sample (from history, experts or earlier studies).
- The **posterior** is what we believe *after* seeing the sample.

The update is Bayes' theorem from Lecture 3, applied to a parameter instead of an event:

$$\underbrace{f(\theta \mid \text{data})}_{\text{posterior}} \;\propto\; \underbrace{L(\theta)}_{\text{likelihood}} \times \underbrace{\pi(\theta)}_{\text{prior}}.$$

For a proportion $p$, a convenient prior is a **Beta$(a, b)$ curve**, a bell-shaped curve on $[0, 1]$. You do not need its formula. You only need two facts:

$$\text{prior mean} = \frac{a}{a+b}, \qquad \text{reading: the prior is worth } a+b \text{ trials already seen, with } a \text{ successes.}$$

So Beta$(4, 36)$ has mean $\dfrac{4}{40} = 0.10$ and says "we have already seen $40$ trials, $4$ of them successes".

The picture shows the three curves for a defect rate: the prior, the likelihood of the data, and the posterior, which falls between them.

![Prior Beta(2,38), scaled likelihood of 6 defects in 60, and the posterior Beta(8,92) lying between them](https://posh-nightingale-269.convex.site/dojo/figures/98d2831b19d38dca.svg)

---

:: role=check kp=bayesian-estimation id=bayesian-estimation-lesson-check-0
? A prior for a success probability $p$ is Beta$(3, 17)$. Find the prior mean of $p$.

**Answer:** 0.15

**Solution:**
**Step:** For a Beta$(a, b)$ prior the mean is $\dfrac{a}{a+b}$.
**Step:** Here $a = 3$ and $b = 17$, so the mean is $\dfrac{3}{20} = 0.15$.

---

## Example: reading a Beta prior
:: role=example kp=bayesian-estimation id=bayesian-estimation-sec1

A bakery expects about $10\%$ of its loaves to be under weight. It encodes this belief as a Beta$(6, 54)$ prior for the under-weight rate $p$. Find the prior mean and say how many loaves the prior "has already seen".

**Step 1: recall the facts.** A Beta$(a, b)$ prior has mean $\dfrac{a}{a+b}$ and is worth $a + b$ trials with $a$ successes.

**Step 2: the mean.** Here $a = 6$ and $b = 54$, so
$$\frac{a}{a+b} = \frac{6}{60} = 0.10.$$
This matches the bakery's belief of about $10\%$.

**Step 3: the strength of the belief.** $a + b = 60$, so the prior is worth $60$ loaves already inspected, $6$ of them under weight.

**Step 4: interpret.** A bigger $a + b$ means a more confident prior. Beta$(60, 540)$ has the same mean $0.10$ but is worth $600$ loaves, so new data would have to be large to move it.

---

:: role=check kp=bayesian-estimation id=bayesian-estimation-lesson-check-1
? A prior for $p$ is Beta$(5, 95)$. Find the prior mean of $p$.

**Answer:** 0.05

**Solution:**
**Step:** The mean of a Beta$(a, b)$ prior is $\dfrac{a}{a+b}$.
**Step:** With $a = 5$ and $b = 95$: $\dfrac{5}{100} = 0.05$.

---

:: role=check kp=bayesian-estimation id=bayesian-estimation-lesson-check-1b
? A prior for $p$ is Beta$(9, 21)$. Find the prior mean of $p$.

**Answer:** 0.3

**Solution:**
**Step:** The mean of a Beta$(a, b)$ prior is $\dfrac{a}{a+b}$.
**Step:** With $a = 9$ and $b = 21$: $\dfrac{9}{30} = 0.3$.

---

## Updating the prior with data
:: role=tutorial kp=bayesian-estimation

Now collect data: $n$ independent trials with $x$ successes. For a Beta prior and binomial data the posterior is again a Beta curve, and the update is just **adding counts**:

$$\text{Beta}(a, b) \;\xrightarrow{\;x \text{ successes in } n \text{ trials}\;}\; \text{Beta}(a + x,\; b + n - x).$$

Successes are added to $a$ and failures ($n - x$ of them) are added to $b$. The posterior mean is the usual Bayesian point estimate:

$$\hat{p}_{\text{Bayes}} = \frac{a + x}{a + b + n}.$$

It reads like a pooled proportion: the $a + b$ imaginary prior trials plus the $n$ real ones, with $a + x$ successes in all.

---

## Example: posterior parameters and mean
:: role=example kp=bayesian-estimation id=bayesian-estimation-sec2

A call centre believes about $10\%$ of calls are escalated, with prior Beta$(3, 27)$. In a new sample of $n = 40$ calls, $x = 8$ are escalated. Find the posterior and the Bayesian estimate of $p$.

**Step 1: recall the rule.** The posterior is Beta$(a + x,\; b + n - x)$ and its mean is $\dfrac{a + x}{a + b + n}$.

**Step 2: add the counts.** Successes: $a + x = 3 + 8 = 11$. Failures: $n - x = 32$, so $b + n - x = 27 + 32 = 59$. The posterior is Beta$(11, 59)$.

**Step 3: the posterior mean.**
$$\hat{p}_{\text{Bayes}} = \frac{11}{11 + 59} = \frac{11}{70} \approx 0.1571.$$

**Step 4: compare.** The prior mean is $0.10$ and the sample proportion (the MLE) is $\dfrac{8}{40} = 0.20$. The Bayesian estimate $0.157$ sits between them.

---

:: role=check kp=bayesian-estimation id=bayesian-estimation-lesson-check-2
? A prior for $p$ is Beta$(2, 18)$. A sample of $n = 10$ trials has $x = 4$ successes. Find the posterior parameters.

**Input:** $a$:
**Answer:** 6
**Input:** $b$:
**Answer:** 24

**Solution:**
**Step:** The posterior is Beta$(a + x,\; b + n - x)$.
**Step:** $a + x = 2 + 4 = 6$ and $b + n - x = 18 + 6 = 24$, so the posterior is Beta$(6, 24)$.

---

:: role=check kp=bayesian-estimation id=bayesian-estimation-lesson-check-2b
? A prior for $p$ is Beta$(4, 16)$. A sample of $n = 50$ trials has $x = 5$ successes. Find the posterior mean of $p$ to four decimal places.

**Answer:** 0.1286
**Tolerance:** 0.0005

**Solution:**
**Step:** Add the successes and failures to the prior: $a + x = 4 + 5 = 9$ and $b + n - x = 16 + 45 = 61$, so the posterior is Beta$(9, 61)$.
**Step:** Its mean is $\dfrac{9}{9 + 61} = \dfrac{9}{70} \approx 0.1286$.

---

## The posterior mean is a weighted average
:: role=tutorial kp=bayesian-estimation

The posterior mean can be split into two parts, one from the prior and one from the data:

$$\frac{a + x}{a + b + n} = \underbrace{\frac{a+b}{a+b+n}}_{\text{prior weight}} \cdot \underbrace{\frac{a}{a+b}}_{\text{prior mean}} + \underbrace{\frac{n}{a+b+n}}_{\text{data weight}} \cdot \underbrace{\frac{x}{n}}_{\text{MLE}}.$$

The two weights are positive and add to $1$, so the Bayesian estimate always lies **between the prior mean and the MLE**. Each side is weighted by how many trials it is worth: $a + b$ for the prior, $n$ for the data.

As $n$ grows the data weight $\dfrac{n}{a+b+n}$ approaches $1$, so the posterior mean approaches the MLE $\dfrac{x}{n}$. With a lot of data the prior is overruled and the Bayesian and frequentist answers agree.

The picture keeps the observed rate at $0.10$ and raises $n$ from $10$ to $60$ to $600$: the posterior narrows and moves toward $0.10$.

![Posterior curves for a Beta(2,38) prior when the observed rate stays 0.10 and n = 10, 60, 600: the curve narrows and moves toward 0.10](https://posh-nightingale-269.convex.site/dojo/figures/b73aa94934dcb45a.svg)

---

## Example: weights and the pull of the data
:: role=example kp=bayesian-estimation id=bayesian-estimation-sec3

A prior for $p$ is Beta$(4, 16)$. In $n = 80$ trials there are $x = 40$ successes. Find the prior weight, the data weight and the posterior mean.

**Step 1: recall the weights.** The prior weight is $\dfrac{a+b}{a+b+n}$ and the data weight is $\dfrac{n}{a+b+n}$.

**Step 2: weights.** $a + b = 20$ and $a + b + n = 100$, so the prior weight is $0.2$ and the data weight is $0.8$.

**Step 3: the two means.** The prior mean is $\dfrac{4}{20} = 0.2$ and the MLE is $\dfrac{40}{80} = 0.5$.

**Step 4: combine.**
$$0.2(0.2) + 0.8(0.5) = 0.04 + 0.40 = 0.44.$$
Direct check: $\dfrac{a + x}{a + b + n} = \dfrac{44}{100} = 0.44$. The two routes agree.

**Step 5: interpret.** Because the data is worth $80$ trials against the prior's $20$, the estimate $0.44$ is much closer to the MLE $0.5$ than to the prior mean $0.2$.

---

:: role=check kp=bayesian-estimation id=bayesian-estimation-lesson-check-3
? A prior for $p$ is Beta$(10, 10)$. A sample of $n = 30$ trials has $x = 6$ successes. Find the posterior mean of $p$.

**Answer:** 0.32

**Solution:**
**Step:** The posterior mean is $\dfrac{a + x}{a + b + n}$.
**Step:** $\dfrac{10 + 6}{20 + 30} = \dfrac{16}{50} = 0.32$.
**Step:** Check with weights: $0.4(0.5) + 0.6(0.2) = 0.20 + 0.12 = 0.32$.

---

:: role=check kp=bayesian-estimation id=bayesian-estimation-lesson-check-3b
? A prior for $p$ is Beta$(2, 8)$. A sample of $n = 90$ trials has $x = 45$ successes. Find the data weight in the posterior mean.

**Answer:** 0.9

**Solution:**
**Step:** The data weight in the posterior mean is $\dfrac{n}{a + b + n}$, the share of all trials that are real.
**Step:** Here $a + b = 10$, so the weight is $\dfrac{90}{10 + 90} = \dfrac{90}{100} = 0.9$.

---

# Lesson: recap
:: id=bayesian-estimation-recap minutes=4 title="Bayesian estimation of a proportion: recap"

## Bayesian estimation
:: role=tutorial kp=bayesian-estimation

- **Framework:** frequentist $\theta$ is a fixed constant; Bayesian $\theta$ has a prior. Posterior $\propto$ likelihood $\times$ prior.
- **Beta$(a, b)$ prior:** mean $\dfrac{a}{a+b}$, worth $a + b$ trials already seen with $a$ successes.
- **Update:** $x$ successes in $n$ trials gives Beta$(a + x,\; b + n - x)$ with mean $\dfrac{a+x}{a+b+n}$.
- **Weights:** posterior mean $= \dfrac{a+b}{a+b+n}$ (prior mean) $+ \dfrac{n}{a+b+n}$ (MLE). More data moves it toward the MLE.

**Fresh example.** Prior Beta$(1, 9)$, then $x = 3$ successes in $n = 10$ trials: the posterior is Beta$(4, 16)$ with mean $\dfrac{4}{20} = 0.2$.

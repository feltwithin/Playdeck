---
topic: clt-proportions
title: The CLT for sample proportions
order: 394
kps:
  - key: clt-proportions
    title: "p̂ ≈ N(p, p(1 − p)/n) when n ≤ 5% of N, np > 5 and n(1 − p) > 5; probabilities for p̂ and for counts"
    prerequisites: [central-limit-theorem, sample-proportion, normal-approx-binomial]
---

# Lesson: full
:: id=clt-proportions-lesson minutes=18 title="The CLT for sample proportions"

## Why $\hat p$ is approximately normal
:: role=tutorial kp=clt-proportions

A population has a proportion $p$ of members with some property (defective, left-handed, supports a measure). We draw a sample of size $n$ and code each member $X_i = 1$ if it has the property and $X_i = 0$ if not. Each $X_i$ is a Bernoulli variable with mean $p$ and variance $p(1 - p)$.

The sample proportion $\hat p$ is the **sample mean of these zeros and ones**:

$$\hat p = \frac{X_1 + \dots + X_n}{n} = \overline{X}.$$

So the central limit theorem applies to it directly, with $\mu = p$ and $\sigma^2 = p(1 - p)$:

$$\boxed{\hat p \approx N\!\left(p,\ \frac{p(1 - p)}{n}\right)}$$

For this to be a good model we need three conditions:

- **Independence:** the sample is at most $5\%$ of the population, $n \le 0.05N$ (here $N$ is the population size). Then drawing without replacement is almost the same as independent draws.
- **Enough successes:** $np > 5$, so more than $5$ members of the sample are expected to have the property.
- **Enough failures:** $n(1 - p) > 5$, so more than $5$ are expected to lack it.

If any condition fails, do not use this model.

---

## Example: when can we use the model?
:: role=example kp=clt-proportions id=clt-proportions-sec1

For which of these situations can $\hat p$ be modelled as $N\!\left(p,\ \dfrac{p(1 - p)}{n}\right)$?

I. A sample of $150$ voters from a district of $12\,000$ voters, where $40\%$ favour a measure.

II. A sample of $40$ members from a club of $500$ members, where $70\%$ cycle to the club.

III. A sample of $200$ widgets from a very large production run, where $1.5\%$ are defective.

**Step 1: recall the three conditions.** We need $n \le 0.05N$, $np > 5$ and $n(1 - p) > 5$, **all three**.

**Step 2: situation I.** $0.05N = 0.05 \times 12\,000 = 600$ and $n = 150 \le 600$. Also $np = 150 \times 0.4 = 60 > 5$ and $n(1 - p) = 150 \times 0.6 = 90 > 5$. All three hold, so the model is allowed.

**Step 3: situation II.** $0.05N = 0.05 \times 500 = 25$, but $n = 40 > 25$. The sample is too large a share of the club, so the draws are not nearly independent. The model is not allowed (we need not check the other two).

**Step 4: situation III.** The population is very large, so the first condition holds. But $np = 200 \times 0.015 = 3$, which is not above $5$: we would expect only about $3$ defective widgets, too few for a bell curve. The model is not allowed.

**Step 5: answer.** Only situation I qualifies: "I only".

---

:: role=check kp=clt-proportions id=clt-proportions-lesson-check-1a
? For which of these situations can $\hat p$ be modelled as $N\!\left(p,\ \dfrac{p(1 - p)}{n}\right)$? In each case the population is much larger than the sample.

I. A sample of $80$ people, where $5\%$ of the population is left-handed.

II. A sample of $60$ people, where $35\%$ of the population wears glasses.

III. A sample of $30$ people, where $90\%$ of the population own a phone.

1. I only
2. II only
3. III only
4. I and II only
5. II and III only

**Correct:** 2

**Solution:**
**Step:** The population is much larger than the sample, so only $np > 5$ and $n(1 - p) > 5$ need checking, in each situation.

**Step:** Situation I: $np = 80 \times 0.05 = 4$, which is not above $5$. Situation III: $n(1 - p) = 30 \times 0.1 = 3$, also not above $5$. Both fail.

**Step:** Situation II: $np = 60 \times 0.35 = 21$ and $n(1 - p) = 60 \times 0.65 = 39$, both above $5$. So only II qualifies.

---

:: role=check kp=clt-proportions id=clt-proportions-lesson-check-1b
? For which of these situations can $\hat p$ be modelled as $N\!\left(p,\ \dfrac{p(1 - p)}{n}\right)$?

I. A sample of $90$ students from a school of $1\,500$, where $50\%$ walk to school.

II. A sample of $90$ students from a school of $6\,000$, where $50\%$ walk to school.

III. A sample of $90$ students from a school of $6\,000$, where $3\%$ walk to school.

1. I only
2. II only
3. III only
4. I and II only
5. II and III only

**Correct:** 2

**Solution:**
**Step:** All three conditions must hold: $n \le 0.05N$, $np > 5$ and $n(1 - p) > 5$.

**Step:** Situation I: $0.05 \times 1500 = 75 < 90$, so the sample is too large a share of the school. Not allowed.

**Step:** Situation II: $0.05 \times 6000 = 300 \ge 90$, and $np = n(1 - p) = 45 > 5$. Allowed. Situation III: $np = 90 \times 0.03 = 2.7$ fails. So only II qualifies.

---

## Probabilities for the sample proportion
:: role=tutorial kp=clt-proportions

Once the conditions are checked, probabilities for $\hat p$ work exactly like those for $\overline{X}$.

1. Write the approximate distribution: mean $p$ and variance $\dfrac{p(1 - p)}{n}$.
2. Take the square root to get the standard error $\sqrt{p(1 - p)/n}$.
3. Standardize: $z = \dfrac{\hat p - p}{\sqrt{p(1 - p)/n}}$.
4. Use $\Phi$ for the tail or the interval.

Keep $\hat p$ as a **proportion** (a number between $0$ and $1$). A statement such as "more than $50\%$ of the sample" means $\hat p > 0.5$.

---

## Example: a probability for $\hat p$
:: role=example kp=clt-proportions id=clt-proportions-sec2

In a large population, $40\%$ of the items have a certain property. A random sample of $n = 96$ is drawn. Find the approximate probability that more than $50\%$ of the sample has the property. Use $\Phi(2) = 0.9772$.

**Step 1: check the model.** The population is large, $np = 96 \times 0.4 = 38.4 > 5$ and $n(1 - p) = 96 \times 0.6 = 57.6 > 5$. So $\hat p \approx N\!\left(p,\ \dfrac{p(1 - p)}{n}\right)$.

**Step 2: its parameters.** The mean is $0.4$ and the variance is $\dfrac{0.4 \times 0.6}{96} = \dfrac{0.24}{96} = 0.0025$, so the standard error is $\sqrt{0.0025} = 0.05$.

**Step 3: standardize.** "More than $50\%$" is $\hat p > 0.5$, and

$$z = \frac{0.5 - 0.4}{0.05} = 2.$$

**Step 4: finish.** $P(\hat p > 0.5) \approx 1 - \Phi(2) = 1 - 0.9772 = 0.0228$. Only about $2.3\%$ of such samples have more than half of the items with the property.

---

:: role=check kp=clt-proportions id=clt-proportions-lesson-check-2a
? In a large population, $20\%$ of the items have a certain property. A random sample of $n = 64$ is drawn. Find the approximate probability that fewer than $12\%$ of the sample have the property. Use $\Phi(1.6) = 0.9452$.

**Answer:** 0.0548
**Tolerance:** 0.001

**Solution:**
**Step:** Check the model: $np = 12.8 > 5$ and $n(1 - p) = 51.2 > 5$. So $\hat p \approx N(0.2,\ 0.2 \times 0.8/64) = N(0.2,\ 0.0025)$, with standard error $0.05$.

**Step:** $z = (0.12 - 0.2)/0.05 = -1.6$, so $P(\hat p < 0.12) \approx \Phi(-1.6) = 1 - \Phi(1.6) = 1 - 0.9452 = 0.0548$.

---

:: role=check kp=clt-proportions id=clt-proportions-lesson-check-2b
? In a large population, $25\%$ of the items have a certain property. A random sample of $n = 75$ is drawn. Find the approximate probability that between $20\%$ and $35\%$ of the sample have the property. Use $\Phi(1) = 0.8413$ and $\Phi(2) = 0.9772$.

**Answer:** 0.8185
**Tolerance:** 0.001

**Solution:**
**Step:** Check the model: $np = 18.75 > 5$ and $n(1 - p) = 56.25 > 5$. So $\hat p \approx N(0.25,\ 0.25 \times 0.75/75) = N(0.25,\ 0.0025)$, with standard error $0.05$.

**Step:** The limits standardize to $z = (0.2 - 0.25)/0.05 = -1$ and $z = (0.35 - 0.25)/0.05 = 2$.

**Step:** $P \approx \Phi(2) - \Phi(-1) = 0.9772 - (1 - 0.8413) = 0.9772 - 0.1587 = 0.8185$.

---

## From counts to proportions
:: role=tutorial kp=clt-proportions

Many questions give a **count** instead of a proportion ("between $54$ and $66$ of the $150$ people"). Divide by the sample size to convert it, because $\hat p = x/n$:

$$a \le x \le b \quad\Longleftrightarrow\quad \frac{a}{n} \le \hat p \le \frac{b}{n}.$$

Then proceed exactly as before. The population proportion $p$ may also come as a count, such as "$64$ million of $100$ million", which gives $p = 0.64$. In this lesson we work with $\hat p$ directly and do not apply a continuity correction.

---

## Example: a count in a sample
:: role=example kp=clt-proportions id=clt-proportions-sec3

In a large city, $40\%$ of residents ride public transport every week. A survey asks $150$ randomly chosen residents. Find the approximate probability that between $51$ and $69$ of them (inclusive) ride weekly. Use $\Phi(1.5) = 0.9332$.

**Step 1: check the model.** $np = 150 \times 0.4 = 60 > 5$, $n(1 - p) = 90 > 5$, and the city is much larger than the sample. So $\hat p \approx N(p,\ p(1 - p)/n)$.

**Step 2: its parameters.** The mean is $0.4$ and the variance is $\dfrac{0.4 \times 0.6}{150} = 0.0016$, so the standard error is $0.04$.

**Step 3: convert the counts to proportions.** $51/150 = 0.34$ and $69/150 = 0.46$, so we want $P(0.34 \le \hat p \le 0.46)$.

**Step 4: standardize.** $z = (0.34 - 0.4)/0.04 = -1.5$ and $z = (0.46 - 0.4)/0.04 = 1.5$.

**Step 5: finish.** $P \approx \Phi(1.5) - \Phi(-1.5) = 2\Phi(1.5) - 1 = 2(0.9332) - 1 = 0.8664$.

---


:: role=check kp=clt-proportions id=clt-proportions-lesson-check-3a
? In a large town, $25\%$ of households have a dog. A random sample of $75$ households is taken. Find the approximate probability that more than $24$ of them have a dog. Use $\Phi(1.4) = 0.9192$.

**Answer:** 0.0808
**Tolerance:** 0.001

**Solution:**
**Step:** The conditions hold: $np = 18.75 > 5$ and $n(1 - p) = 56.25 > 5$. So $\hat p \approx N(0.25,\ 0.25 \times 0.75/75) = N(0.25,\ 0.0025)$, with standard error $0.05$.

**Step:** Convert the count: more than $24$ households means $\hat p > 24/75 = 0.32$.

**Step:** $z = (0.32 - 0.25)/0.05 = 1.4$, so $P(\hat p > 0.32) \approx 1 - \Phi(1.4) = 1 - 0.9192 = 0.0808$.

---

:: role=check kp=clt-proportions id=clt-proportions-lesson-check-3b
? In a large population, $60\%$ of people prefer tea. A random sample of $96$ people is taken. Find the approximate probability that at most $48$ of them prefer tea. Use $\Phi(2) = 0.9772$.

**Answer:** 0.0228
**Tolerance:** 0.001

**Solution:**
**Step:** The conditions hold: $np = 57.6 > 5$ and $n(1 - p) = 38.4 > 5$. So $\hat p \approx N(0.6,\ 0.6 \times 0.4/96) = N(0.6,\ 0.0025)$, with standard error $0.05$.

**Step:** "At most $48$" means $\hat p \le 48/96 = 0.5$, and $z = (0.5 - 0.6)/0.05 = -2$.

**Step:** $P(\hat p \le 0.5) \approx \Phi(-2) = 1 - \Phi(2) = 1 - 0.9772 = 0.0228$.

---

# Lesson: recap
:: id=clt-proportions-recap minutes=5 title="Recap: the CLT for sample proportions"

## The CLT for sample proportions
:: role=tutorial kp=clt-proportions

- $\hat p$ is the sample mean of zeros and ones, so $\hat p \approx N\!\left(p,\ \dfrac{p(1 - p)}{n}\right)$.
- Use it only if $n \le 0.05N$, $np > 5$ and $n(1 - p) > 5$. All three must hold.
- Standardize with the standard error: $z = \dfrac{\hat p - p}{\sqrt{p(1 - p)/n}}$, then use $\Phi$.
- A count $x$ becomes a proportion $x/n$ before standardizing.

For example, $p = 0.5$ and $n = 100$ give $\hat p \approx N(0.5,\ 0.0025)$, so $P(\hat p > 0.6) \approx 1 - \Phi(2)$.

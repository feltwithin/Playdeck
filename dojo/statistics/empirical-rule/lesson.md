---
topic: empirical-rule
title: The empirical rule
order: 276
kps:
  - key: empirical-rule
    title: "The 68–95–99.7 empirical rule: estimating normal percentages without tables, and estimating σ² from a sample"
    prerequisites: [normal-distribution/standardizing]
---

# Lesson: full
:: id=empirical-rule-lesson minutes=16 title="The empirical rule"

## Three numbers that cover every normal distribution
:: role=tutorial kp=empirical-rule

To find a normal probability with the $\Phi$ table we standardize. But some normal facts are so useful that they are worth remembering without any table. They hold for **every** normal distribution $X \sim N(\mu, \sigma^2)$, whatever its mean and spread, because every normal is just a stretched and shifted standard normal. In terms of how many standard deviations $\sigma$ a value is from the mean $\mu$:

$$P(\mu - \sigma < X < \mu + \sigma) \approx 0.68,$$

$$P(\mu - 2\sigma < X < \mu + 2\sigma) \approx 0.95,$$

$$P(\mu - 3\sigma < X < \mu + 3\sigma) \approx 0.997.$$

So about $68\%$ of the values lie within one standard deviation of the mean, about $95\%$ within two, and about $99.7\%$ within three. Beyond four standard deviations there is almost nothing left, and we treat it as $0\%$. This is the **empirical rule**, also called the 68–95–99.7 rule.

It is easier to use once it is cut into **bands**, one standard deviation wide. The bell is symmetric, so each outer share is split evenly between the left and the right:

![Normal bell curve with band areas from mu minus 3 sigma to mu plus 3 sigma: 0.15, 2.35, 13.5, 34, 34, 13.5, 2.35, 0.15 percent](https://posh-nightingale-269.convex.site/dojo/figures/a5b68232487e91de.svg)

Where do these numbers come from? Within one standard deviation is $68\%$, and half of it is $34\%$ on each side of $\mu$. Between one and two standard deviations is $95\% - 68\% = 27\%$, so $13.5\%$ per side. Between two and three is $99.7\% - 95\% = 4.7\%$, so $2.35\%$ per side. What remains, $100\% - 99.7\% = 0.3\%$, is $0.15\%$ per side.

To use the rule: turn each value into "how many $\sigma$ from $\mu$", find the matching band edges, and add up the bands you need. Half of the whole distribution, $50\%$, lies on each side of $\mu$.

---

## Example: adding bands
:: role=example kp=empirical-rule id=empirical-rule-sec1

A normal distribution has mean $60$ and variance $16$. Use the empirical rule to estimate the percentage of the data points that are less than $60$ or greater than $72$.

**Step 1: find $\sigma$.** The variance is $16$, so $\sigma = \sqrt{16} = 4$.

**Step 2: place each value in standard deviations.**

$$60 = \mu \qquad\text{and}\qquad 72 = 60 + 3 \cdot 4 = \mu + 3\sigma.$$

**Step 3: see what is asked.** "Less than $60$" is everything left of the mean: $50\%$. "Greater than $72$" is everything beyond $\mu + 3\sigma$, which is the outermost right band: $0.15\%$.

**Step 4: add the two regions.** They do not overlap.

$$50\% + 0.15\% = 50.15\%.$$

**Step 5: check.** The answer is a little more than half, which makes sense: one half plus a sliver.

---

:: role=check kp=empirical-rule id=empirical-rule-lesson-check-1a
? A normal distribution has mean $100$ and standard deviation $10$. Use the empirical rule to estimate the percentage of data points between $90$ and $110$. Give the answer as a number of percent, without the % sign.

**Answer:** 68

**Solution:**
**Step:** The values $90$ and $110$ are $10 = 1\sigma$ below and above the mean $100$, so the interval is $\mu \pm \sigma$.
**Step:** The empirical rule says about $68\%$ of the data lies within one standard deviation of the mean, so the answer is $68$.

---

:: role=check kp=empirical-rule id=empirical-rule-lesson-check-1b
? A normal distribution has mean $8$ and variance $4$. Use the empirical rule to estimate the percentage of data points between $4$ and $10$. Give the answer as a number of percent, without the % sign.

**Answer:** 81.5

**Solution:**
**Step:** The variance is $4$, so $\sigma = 2$. Then $4 = 8 - 2 \cdot 2 = \mu - 2\sigma$ and $10 = 8 + 2 = \mu + \sigma$.
**Step:** Add the bands from $\mu - 2\sigma$ to $\mu + \sigma$: $13.5\% + 34\% + 34\% = 81.5\%$.

---

## Percentages in a real setting
:: role=tutorial kp=empirical-rule

Real questions describe the values in words: "scores", "waiting times", "admitted", "not accepted". Translate the words into an inequality first, then into standard deviations from the mean.

Two habits help. First, draw the bell and mark $\mu - 3\sigma, \dots, \mu + 3\sigma$; then shade the region the question asks for and add the band percentages. Second, when the shaded region is "everything except" a simple region, it is often faster to find the simple region and subtract it from $100\%$.

---

## Example: a percentage in context
:: role=example kp=empirical-rule id=empirical-rule-sec2

A competition only accepts entries scoring at least $41$. Scores are normally distributed with mean $50$ and variance $81$. Use the empirical rule to estimate the percentage of entries that are **not** accepted.

**Step 1: find $\sigma$.** The variance is $81$, so $\sigma = \sqrt{81} = 9$.

**Step 2: translate the words.** "Not accepted" means a score of less than $41$.

**Step 3: place $41$.** $41 = 50 - 9 = \mu - \sigma$, one standard deviation below the mean.

**Step 4: add the bands to the left of $\mu - \sigma$.** These are the three outer bands on the left:

$$13.5\% + 2.35\% + 0.15\% = 16\%.$$

**Step 5: cross-check another way.** Within one standard deviation is $68\%$, so outside it is $32\%$. The left half of that is $16\%$. Both routes agree.

---

:: role=check kp=empirical-rule id=empirical-rule-lesson-check-2a
? A plant species has heights that are normally distributed with mean $40$ cm and standard deviation $5$ cm. Use the empirical rule to estimate the percentage of plants that are shorter than $30$ cm or taller than $50$ cm. Give the answer as a number of percent, without the % sign.

**Answer:** 5

**Solution:**
**Step:** $30 = 40 - 2 \cdot 5 = \mu - 2\sigma$ and $50 = 40 + 2 \cdot 5 = \mu + 2\sigma$, so the plants outside the interval are those further than two standard deviations from the mean.
**Step:** About $95\%$ lie within two standard deviations, so about $100\% - 95\% = 5\%$ lie outside. (Equivalently, $2.5\%$ in each tail.)

---

:: role=check kp=empirical-rule id=empirical-rule-lesson-check-2b
? Exam scores are normally distributed with mean $65$ and variance $100$. Use the empirical rule to estimate the percentage of students scoring below $35$. Give the answer as a number of percent, without the % sign.

**Answer:** 0.15

**Solution:**
**Step:** The variance is $100$, so $\sigma = 10$. Then $35 = 65 - 3 \cdot 10 = \mu - 3\sigma$.
**Step:** The region below $\mu - 3\sigma$ is the outermost left band, $0.15\%$.

---

## Estimating the variance from a sample
:: role=tutorial kp=empirical-rule

The rule also works backwards. Suppose a normal population has a known mean $\mu$ but an **unknown** variance, and a sample shows that about $68\%$ of its values lie between two numbers. By the empirical rule, $68\%$ is the share within one standard deviation of the mean, so those two numbers are $\mu - \sigma$ and $\mu + \sigma$.

The sample only gives an *estimate*, so we write $\hat\sigma$ ("sigma hat") for the standard deviation we obtain. For a sample with $\mu = 12$ and about $68\%$ of the values between $7$ and $17$:

$$\mu - \hat\sigma = 7, \qquad \mu + \hat\sigma = 17.$$

Subtracting the two equations gives $2\hat\sigma = 10$, so $\hat\sigma = 5$ and the estimated variance is $\hat\sigma^2 = 25$.

The percentage tells you how many standard deviations the interval spans on each side:

| Share of the sample in the interval | Interval is | So $\hat\sigma$ equals |
|---|---|---|
| about $68\%$ | $\mu \pm 1\hat\sigma$ | (width) $\div\ 2$ |
| about $95\%$ | $\mu \pm 2\hat\sigma$ | (width) $\div\ 4$ |
| about $99.7\%$ | $\mu \pm 3\hat\sigma$ | (width) $\div\ 6$ |

---

## Example: estimating the variance
:: role=example kp=empirical-rule id=empirical-rule-sec3

A normal population has mean $\mu = 30$ and unknown variance. A sample is drawn and about $95\%$ of its values lie between $22$ and $38$. Use the empirical rule to estimate the population variance.

**Step 1: match the percentage to a width.** About $95\%$ of normal data lies within $2$ standard deviations of the mean, so the interval is $\mu \pm 2\hat\sigma$.

**Step 2: write the two endpoint equations.**

$$30 - 2\hat\sigma = 22, \qquad 30 + 2\hat\sigma = 38.$$

**Step 3: solve for $\hat\sigma$.** Subtract the first equation from the second: $4\hat\sigma = 38 - 22 = 16$, so $\hat\sigma = 4$.

**Step 4: square.** The question asks for the variance, so $\hat\sigma^2 = 4^2 = 16$.

**Step 5: check.** The interval $22$ to $38$ is centred on the mean $30$ and has half-width $8 = 2 \cdot 4$. That is $2$ standard deviations, matching $95\%$.

---

:: role=check kp=empirical-rule id=empirical-rule-lesson-check-3a
? A normal population has mean $50$ and unknown variance. About $68\%$ of a sample lies between $44$ and $56$. Use the empirical rule to estimate the population variance.

**Answer:** 36

**Solution:**
**Step:** $68\%$ is the share within one standard deviation, so $50 - \hat\sigma = 44$ and $50 + \hat\sigma = 56$. Both give $\hat\sigma = 6$.
**Step:** The variance estimate is $\hat\sigma^2 = 6^2 = 36$.

---

:: role=check kp=empirical-rule id=empirical-rule-lesson-check-3b
? A normal population has mean $25$ and unknown standard deviation. About $99.7\%$ of a sample lies between $16$ and $34$. Use the empirical rule to estimate the standard deviation.

**Answer:** 3

**Solution:**
**Step:** $99.7\%$ is the share within three standard deviations, so $25 - 3\hat\sigma = 16$ and $25 + 3\hat\sigma = 34$. Both give $3\hat\sigma = 9$.
**Step:** So $\hat\sigma = \dfrac{9}{3} = 3$. Check: the interval's width is $34 - 16 = 18$, which is $6\hat\sigma$.

---

# Lesson: recap
:: id=empirical-rule-recap minutes=3 title="Recap: the empirical rule"

## The empirical rule
:: role=tutorial kp=empirical-rule

- About $68\%$ of a normal distribution lies within $1\sigma$ of $\mu$, about $95\%$ within $2\sigma$ and about $99.7\%$ within $3\sigma$.
- Band shares, each side of $\mu$: $34\%$, $13.5\%$, $2.35\%$, $0.15\%$ (and about $0$ beyond $4\sigma$). Half the data lies on each side of $\mu$.
- To use it: find $\sigma$ (square-root the variance), write each value as "$\mu$ plus or minus $k\sigma$", then add the bands you need, or subtract from $100\%$.
- To estimate $\sigma$: an interval holding about $68\%$ is $\mu \pm \hat\sigma$, $95\%$ is $\mu \pm 2\hat\sigma$, $99.7\%$ is $\mu \pm 3\hat\sigma$.

Example: mean $20$, $\sigma = 3$: the share above $26$ is the band beyond $\mu + 2\sigma$, so $2.5\%$.

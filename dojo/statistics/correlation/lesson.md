---
topic: correlation
title: The Linear Correlation Coefficient
order: 74
kps:
  - key: sample-correlation
    title: The correlation coefficient
    prerequisites: [scatter-diagrams/scatter-diagrams, mean-and-variance/sample-variance]
---

# Lesson: full
:: id=correlation-lesson minutes=35 title="The Linear Correlation Coefficient"

## How tight is the pattern? The correlation coefficient
:: role=tutorial kp=sample-correlation

A scatter diagram shows the direction of a relationship (do the dots rise or fall?) and how closely the dots follow a straight line. The **sample correlation coefficient** $r$ puts both into one number.

$$-1 \le r \le 1.$$

- The **sign** gives the direction: $r > 0$ when $y$ tends to rise with $x$, and $r < 0$ when $y$ tends to fall as $x$ rises.
- The **size** $|r|$ gives the tightness. $|r| = 1$ means every dot lies exactly on a straight line, and $r = 0$ means no straight-line relationship at all.

![Four small scatter diagrams: points hugging a rising line, points hugging a falling line, points loosely following a rising line, and points with no pattern](https://posh-nightingale-269.convex.site/dojo/figures/5c08dd9459a620c2.svg)

A common rule of thumb for the size:

- $|r| > 0.7$: **strong**. The dots hug a line.
- $0.3 \le |r| \le 0.7$: **weak**. The dots follow a line, but many are far from it.
- $|r| < 0.3$: **negligible**. There is no real straight-line pattern.

Two warnings. $r$ only measures *straight-line* patterns: dots that follow a clear curve can have $r$ close to $0$. And a strong correlation does not by itself show that $x$ causes $y$: both might be driven by something else.

---

:: role=check kp=sample-correlation id=sample-correlation-lesson-check-0
? Five scatter diagrams have these correlation coefficients. Which one shows the **tightest** straight-line pattern?

1. $r = 0.6$
2. $r = -0.9$
3. $r = 0.05$
4. $r = 0.75$
5. $r = -0.3$

**Correct:** 2

**Solution:**
**Step:** Recall that the correlation coefficient satisfies $-1 \le r \le 1$: the sign gives the direction of the trend and $|r|$ gives how tightly the dots follow a line. Tightness is the size $|r|$, not the sign, because the sign only gives the direction. The sizes are $0.6$, $0.9$, $0.05$, $0.75$ and $0.3$, and the largest is $0.9$, which belongs to $r = -0.9$: the dots hug a falling line very closely.

---

## Computing r
:: role=tutorial kp=sample-correlation

The correlation coefficient compares how $x$ and $y$ vary *together* with how each varies *alone*:

$$r = \frac{\operatorname{Cov}(x, y)}{\sigma_x\,\sigma_y},$$

where $\operatorname{Cov}(x, y)$ is the **covariance**, the average of the products of the deviations $(x_i - \bar{x})(y_i - \bar{y})$, and $\sigma_x, \sigma_y$ are the standard deviations. A dot with both deviations of the same sign (up-right or down-left of the centre) adds a positive product, and a dot with opposite signs adds a negative one. So the covariance, and with it $r$, is positive when the dots rise and negative when they fall.

Writing the sums of squared deviations that you met for the variance, with one more for the cross-products,

$$S_{xx} = \sum (x_i - \bar{x})^2, \qquad S_{yy} = \sum (y_i - \bar{y})^2, \qquad S_{xy} = \sum (x_i - \bar{x})(y_i - \bar{y}),$$

the covariance is $S_{xy}$ divided by $n$ and the variances are $S_{xx}$ and $S_{yy}$ divided by $n$. The $n$'s cancel in the ratio, so

$$r = \frac{S_{xy}}{\sqrt{S_{xx}\,S_{yy}}}.$$

It does not matter whether a source divides by $n$ or by $n - 1$, provided the covariance and both standard deviations use the same one. The value of $r$ is the same either way.

**Recipe from data:** find the two means; write each deviation; form the squares and the cross-products; add them to get $S_{xx}$, $S_{yy}$, $S_{xy}$; then divide.

---

## Example: r from the covariance and the standard deviations
:: role=example kp=sample-correlation id=sample-correlation-sec4

A study of a soldering process finds that the covariance of oven temperature $x$ and a joint's strength $y$ is $\operatorname{Cov}(x, y) = -10.8$, with standard deviations $\sigma_x = 3$ and $\sigma_y = 6$. Find $r$ and describe the correlation.

**Pick the formula.** The covariance and both standard deviations are given, so use $r = \dfrac{\operatorname{Cov}(x, y)}{\sigma_x\,\sigma_y}$.

**Substitute.**

$$r = \frac{-10.8}{3 \cdot 6} = \frac{-10.8}{18} = -0.6.$$

**Interpret.** The sign is negative, so $y$ tends to fall as $x$ rises. The size is $|r| = 0.6$, which lies between $0.3$ and $0.7$, so the correlation is weak. It is a **weak negative correlation**.

**Check.** A correlation must lie between $-1$ and $1$. If the answer had been $-1.4$, the covariance would have been mis-copied.

---

:: role=check kp=sample-correlation id=sample-correlation-lesson-check-4
? The covariance of $x$ and $y$ is $15.6$, and the standard deviations are $\sigma_x = 4$ and $\sigma_y = 5$. Find $r$.

**Answer:** 0.78

**Solution:**
**Step:** Recall $r = \dfrac{\operatorname{Cov}(x, y)}{\sigma_x\,\sigma_y}$. Divide the covariance by the product of the standard deviations: $r = \dfrac{15.6}{4 \cdot 5} = \dfrac{15.6}{20} = 0.78$. This is above $0.7$, so it is a strong positive correlation.

---

## Example: r from the data, using the sums of squares
:: role=example kp=sample-correlation id=sample-correlation-sec5

Four sensors were run at different settings $x$ and gave outputs $y$:

| $x$ | 4 | 7 | 8 | 13 |
|---|---|---|---|---|
| $y$ | 10 | 6 | 12 | 16 |

The means are $\bar{x} = 8$ and $\bar{y} = 11$. Find $r$ to $2$ decimal places.

**Set up.** Use $r = \dfrac{S_{xy}}{\sqrt{S_{xx}\,S_{yy}}}$. Start with the deviations $x - 8$ and $y - 11$:

| $x - \bar{x}$ | $-4$ | $-1$ | $0$ | $5$ |
|---|---|---|---|---|
| $y - \bar{y}$ | $-1$ | $-5$ | $1$ | $5$ |

**The cross-products.** Multiply each pair of deviations and add:

$$S_{xy} = (-4)(-1) + (-1)(-5) + (0)(1) + (5)(5) = 4 + 5 + 0 + 25 = 34.$$

**The squares.**

$$S_{xx} = 16 + 1 + 0 + 25 = 42, \qquad S_{yy} = 1 + 25 + 1 + 25 = 52.$$

**Divide.**

$$r = \frac{34}{\sqrt{42 \cdot 52}} = \frac{34}{\sqrt{2184}} \approx \frac{34}{46.73} \approx 0.73.$$

**Interpret.** The value is positive and just above $0.7$, so the correlation is strong and positive.

---

:: role=check kp=sample-correlation id=sample-correlation-lesson-check-5
? Four readings have

| $x$ | 3 | 5 | 6 | 10 |
|---|---|---|---|---|
| $y$ | 11 | 9 | 14 | 18 |

with $\bar{x} = 6$ and $\bar{y} = 13$. Find $r$ to $2$ decimal places.

**Answer:** 0.87
**Tolerance:** 0.005

**Solution:**
**Step:** Recall $r = \dfrac{S_{xy}}{\sqrt{S_{xx}\,S_{yy}}}$ with $S_{xy} = \sum (x_i - \bar{x})(y_i - \bar{y})$, $S_{xx} = \sum (x_i - \bar{x})^2$ and $S_{yy} = \sum (y_i - \bar{y})^2$. The deviations of $x$ are $-3, -1, 0, 4$ and of $y$ are $-2, -4, 1, 5$. So $S_{xy} = 6 + 4 + 0 + 20 = 30$, $S_{xx} = 9 + 1 + 0 + 16 = 26$ and $S_{yy} = 4 + 16 + 1 + 25 = 46$.
**Step:** Then $r = \dfrac{30}{\sqrt{26 \cdot 46}} = \dfrac{30}{\sqrt{1196}} \approx \dfrac{30}{34.58} \approx 0.87$, a strong positive correlation.

---

## A shortcut when the means are untidy
:: role=tutorial kp=sample-correlation

When the means are not whole numbers, subtracting them from every value is tedious and invites rounding slips. The sums of squared deviations can be rewritten using only the raw sums $\sum x$, $\sum y$, $\sum x^2$, $\sum y^2$ and $\sum xy$ (you met the first form of this for the variance):

$$S_{xx} = \sum x^2 - \frac{\left(\sum x\right)^2}{n}, \qquad S_{yy} = \sum y^2 - \frac{\left(\sum y\right)^2}{n}, \qquad S_{xy} = \sum xy - \frac{\left(\sum x\right)\left(\sum y\right)}{n}.$$

These are the same numbers as before: expanding $(x_i - \bar{x})^2$ and adding up gives the first form. The recipe becomes: add up the five raw sums, then compute the three $S$ values, then $r = \dfrac{S_{xy}}{\sqrt{S_{xx}\,S_{yy}}}$. Keep full precision through the $S$ values and round only at the end.

---

## Example: r from the raw sums
:: role=example kp=sample-correlation id=sample-correlation-sec6

A heater is run at five power settings $x$ (in watts) and the time $y$ (in minutes) to reach a set temperature is recorded:

| $x$ | 10 | 20 | 30 | 40 | 50 |
|---|---|---|---|---|---|
| $y$ | 41 | 38 | 28 | 25 | 19 |

Find $r$ to $2$ decimal places.

**Collect the sums.** With $n = 5$:

$$\sum x = 150, \quad \sum y = 151, \quad \sum x^2 = 5500, \quad \sum y^2 = 4895, \quad \sum xy = 3960.$$

**The three $S$ values.**

$$S_{xx} = 5500 - \frac{150^2}{5} = 5500 - 4500 = 1000,$$

$$S_{yy} = 4895 - \frac{151^2}{5} = 4895 - 4560.2 = 334.8,$$

$$S_{xy} = 3960 - \frac{150 \cdot 151}{5} = 3960 - 4530 = -570.$$

**Divide.**

$$r = \frac{-570}{\sqrt{1000 \cdot 334.8}} = \frac{-570}{\sqrt{334\,800}} \approx \frac{-570}{578.6} \approx -0.99.$$

**Interpret.** The correlation is very strong and negative: more power means a shorter heating time, which fits the physics.

---

:: role=check kp=sample-correlation id=sample-correlation-lesson-check-6
? Five pairs have $n = 5$ and

$$\sum x = 40, \quad \sum y = 150, \quad \sum x^2 = 366, \quad \sum y^2 = 4734, \quad \sum xy = 1302.$$

Find $r$ to $2$ decimal places.

**Answer:** 0.98
**Tolerance:** 0.005

**Solution:**
**Step:** Recall $r = \dfrac{S_{xy}}{\sqrt{S_{xx}\,S_{yy}}}$ and the shortcut forms $S_{xx} = \sum x^2 - \dfrac{(\sum x)^2}{n}$, $S_{yy} = \sum y^2 - \dfrac{(\sum y)^2}{n}$, $S_{xy} = \sum xy - \dfrac{(\sum x)(\sum y)}{n}$. Here $S_{xx} = 366 - \dfrac{40^2}{5} = 366 - 320 = 46$, $S_{yy} = 4734 - \dfrac{150^2}{5} = 4734 - 4500 = 234$ and $S_{xy} = 1302 - \dfrac{40 \cdot 150}{5} = 1302 - 1200 = 102$.
**Step:** So $r = \dfrac{102}{\sqrt{46 \cdot 234}} = \dfrac{102}{\sqrt{10\,764}} \approx \dfrac{102}{103.75} \approx 0.98$, a strong positive correlation.

---

## Example: interpreting r in context
:: role=example kp=sample-correlation id=sample-correlation-sec7

A plant engineer records the humidity $x$ (in percent) and the number of rejected parts $y$ over four days:

| $x$ | 4 | 7 | 16 | 5 |
|---|---|---|---|---|
| $y$ | 23 | 35 | 11 | 15 |

The means are $\bar{x} = 8$ and $\bar{y} = 21$. Which statements are true?

I. $r \approx -0.48$.

II. There is a strong negative correlation between $x$ and $y$.

III. There is a weak negative correlation between $x$ and $y$.

**Compute $r$ first.** The deviations of $x$ are $-4, -1, 8, -3$ and of $y$ are $2, 14, -10, -6$. Then

$$S_{xy} = -8 - 14 - 80 + 18 = -84,$$

$$S_{xx} = 16 + 1 + 64 + 9 = 90, \qquad S_{yy} = 4 + 196 + 100 + 36 = 336,$$

$$r = \frac{-84}{\sqrt{90 \cdot 336}} = \frac{-84}{\sqrt{30\,240}} \approx \frac{-84}{173.9} \approx -0.48.$$

**Statement I** is **true**: the computed value is $-0.48$.

**Statement II** is **false**: $|r| = 0.48$ is not above $0.7$, so the correlation is not strong.

**Statement III** is **true**: $0.3 \le 0.48 \le 0.7$ and the sign is negative, so it is a weak negative correlation.

Only I and III are true.

---

:: role=check kp=sample-correlation id=sample-correlation-lesson-check-7
? A technician records the age $x$ (in weeks) of a cutting tool and the number of defective parts $y$ from four runs:

| $x$ | 2 | 4 | 6 | 8 |
|---|---|---|---|---|
| $y$ | 9 | 7 | 8 | 4 |

The means are $\bar{x} = 5$ and $\bar{y} = 7$. Which statements are true?

I. $r \approx -0.84$.

II. There is a strong negative correlation between $x$ and $y$.

III. There is a weak negative correlation between $x$ and $y$.

1. I only
2. I and II only
3. II and III only
4. III only
5. I, II and III

**Correct:** 2

**Solution:**
**Step:** Recall $r = \dfrac{S_{xy}}{\sqrt{S_{xx}\,S_{yy}}}$ with $S_{xy} = \sum (x_i - \bar{x})(y_i - \bar{y})$, $S_{xx} = \sum (x_i - \bar{x})^2$ and $S_{yy} = \sum (y_i - \bar{y})^2$. The deviations of $x$ are $-3, -1, 1, 3$ and of $y$ are $2, 0, 1, -3$. So $S_{xy} = -6 + 0 + 1 - 9 = -14$, $S_{xx} = 9 + 1 + 1 + 9 = 20$ and $S_{yy} = 4 + 0 + 1 + 9 = 14$, which gives $r = \dfrac{-14}{\sqrt{20 \cdot 14}} = \dfrac{-14}{\sqrt{280}} \approx -0.84$. Statement I is true.
**Step:** $|r| = 0.84$ is above $0.7$, so the correlation is strong (II true) and not weak (III false). The answer is "I and II only".

---

:: role=check kp=sample-correlation id=sample-correlation-lesson-check-7b
? A lab records the oven set-point $x$ (in coded units) and the resulting hardness $y$ of four samples:

| $x$ | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| $y$ | 5 | 9 | 6 | 10 |

The means are $\bar{x} = 2.5$ and $\bar{y} = 7.5$. Which best describes the correlation between $x$ and $y$?

1. Strong and positive.
2. Weak and positive.
3. Weak and negative.
4. Strong and negative.
5. Negligible.

**Correct:** 2

**Solution:**
**Step:** Recall $r = \dfrac{S_{xy}}{\sqrt{S_{xx}\,S_{yy}}}$ with $S_{xy} = \sum (x_i - \bar{x})(y_i - \bar{y})$, $S_{xx} = \sum (x_i - \bar{x})^2$ and $S_{yy} = \sum (y_i - \bar{y})^2$. The deviations of $x$ are $-1.5, -0.5, 0.5, 1.5$ and of $y$ are $-2.5, 1.5, -1.5, 2.5$. Then $S_{xy} = 3.75 - 0.75 - 0.75 + 3.75 = 6$, $S_{xx} = 5$ and $S_{yy} = 17$, so $r = \dfrac{6}{\sqrt{5 \cdot 17}} = \dfrac{6}{\sqrt{85}} \approx 0.65$.
**Step:** The sign is positive, and $0.3 \le 0.65 \le 0.7$ puts the size in the weak band, so the correlation is weak and positive (option 2).

---

# Lesson: recap
:: id=correlation-recap minutes=3 title="The correlation coefficient: recap"

## Computing and reading r
:: role=tutorial kp=sample-correlation

$$r = \frac{S_{xy}}{\sqrt{S_{xx}\,S_{yy}}} = \frac{\operatorname{Cov}(x, y)}{\sigma_x\,\sigma_y}, \qquad -1 \le r \le 1,$$

with $S_{xx} = \sum x^2 - \dfrac{(\sum x)^2}{n}$ and $S_{xy} = \sum xy - \dfrac{\sum x \sum y}{n}$. The sign gives the direction. Rule of thumb: $|r| > 0.7$ strong, $0.3 \le |r| \le 0.7$ weak, $|r| < 0.3$ negligible. It measures straight-line patterns only, and correlation is not cause.

---

## Example: computing r
:: role=example kp=sample-correlation

For $x = 2, 4, 6$ and $y = 3, 7, 8$: $\bar{x} = 4$, $\bar{y} = 6$, $S_{xy} = (-2)(-3) + 0 + (2)(2) = 10$, $S_{xx} = 8$ and $S_{yy} = 9 + 1 + 4 = 14$. So $r = \dfrac{10}{\sqrt{8 \cdot 14}} = \dfrac{10}{\sqrt{112}} \approx 0.94$, a strong positive correlation.

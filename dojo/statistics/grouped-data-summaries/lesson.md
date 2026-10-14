---
topic: grouped-data-summaries
title: Estimating Means and Variances From Grouped Data
order: 40
kps:
  - key: grouped-mean-and-variance
    title: Mean and variance from grouped data
    prerequisites: [weighted-mean/weighted-mean, sample-variance/variance-sd-range]
---

# Lesson: full
:: id=grouped-data-summaries-lesson minutes=30 title="Estimating Means and Variances From Grouped Data"

## Grouped data: estimating from classes
:: role=tutorial kp=grouped-mean-and-variance

Sometimes you don't get the individual measurements at all, only how many fell into each **class** (an interval). A frequency table of VS-100 warm-up times might look like this:

| warm-up time (s) | $0 \le x < 20$ | $20 \le x < 40$ | $40 \le x < 60$ | $60 \le x < 80$ |
|---|---|---|---|---|
| frequency, $f_i$ | 6 | 9 | 10 | 5 |

We can't recover the exact mean because the exact values are gone. We can estimate it by pretending every observation in a class sits at the class's **midpoint** $m_i$, the average of its two endpoints. The class $20 \le x < 40$ then counts as nine observations of $30$.

That turns the problem into the weighted mean you already know, with the midpoints as the values:

$$\bar{x} \approx \frac{\sum f_i m_i}{n}, \qquad n = \sum f_i.$$

The same trick gives an estimate of the **sample variance**. Replace each $x_i$ by its class midpoint, and weight each squared deviation by its frequency:

$$s^2 \approx \frac{\sum f_i (m_i - \bar{x})^2}{n - 1}, \qquad s = \sqrt{s^2}.$$

We divide by $n - 1$ for the same reason as before: $\bar{x}$ is estimated from the same data. (If a table described an entire population, you would divide by $N$ instead.) If the mean isn't given, estimate it first.

An equivalent form, handy if you already have the column totals, is $s^2 \approx \dfrac{\sum f_i m_i^2 - (\sum f_i m_i)^2/n}{n - 1}$.

All of this is an **estimate**. Classes with a lot of spread inside them, or very wide classes, make it less accurate.

---

## Example: estimating a mean from a frequency table
:: role=example kp=grouped-mean-and-variance id=grouped-mean-and-variance-sec1

Use the warm-up table above to estimate the mean warm-up time.

**Find the midpoints.** Each is halfway between the class's endpoints: $\tfrac{0+20}{2} = 10$, then $30$, $50$ and $70$.

**Multiply by the frequencies.**

| class | $f_i$ | $m_i$ | $f_i m_i$ |
|---|---|---|---|
| $0 \le x < 20$ | 6 | 10 | 60 |
| $20 \le x < 40$ | 9 | 30 | 270 |
| $40 \le x < 60$ | 10 | 50 | 500 |
| $60 \le x < 80$ | 5 | 70 | 350 |

**Total and divide.** The frequencies add to $n = 30$ and the products add to $1180$:

$$\bar{x} \approx \frac{1180}{30} = 39.33\ldots \approx 39.3 \text{ s}.$$

**Check.** The estimate lies inside the data's range and near the middle class boundary of $40$, which fits a table whose biggest frequencies are in the middle.

---

:: role=check kp=grouped-mean-and-variance id=grouped-mean-and-variance-lesson-check-1
? The settling times of thirty sensors are grouped as follows:

| time (ms) | $50 \le x < 60$ | $60 \le x < 70$ | $70 \le x < 80$ | $80 \le x < 90$ |
|---|---|---|---|---|
| frequency | 4 | 10 | 12 | 4 |

Estimate the mean, to one decimal place.

**Answer:** 70.3
**Tolerance:** 0.05

**Solution:**
**Step:** Recall the grouped-data mean, with class midpoints $m_i$ and frequencies $f_i$: $\bar{x} \approx \dfrac{\sum f_i m_i}{\sum f_i}$. The midpoints are $55, 65, 75, 85$, and the products $f_i m_i$ are $220, 650, 900, 340$, which add to $2110$. With $n = 30$, $\bar{x} \approx \dfrac{2110}{30} = 70.33 \approx 70.3$ ms.

---

:: role=check kp=grouped-mean-and-variance id=grouped-mean-and-variance-lesson-check-1b
? The number of defects found on fifty boards is grouped as follows:

| defects | $0 \le x < 2$ | $2 \le x < 4$ | $4 \le x < 6$ | $6 \le x < 10$ |
|---|---|---|---|---|
| boards | 10 | 15 | 15 | 10 |

Estimate the mean number of defects.

**Answer:** 4.2

**Solution:**
**Step:** Recall the grouped-data mean, with class midpoints $m_i$ and frequencies $f_i$: $\bar{x} \approx \dfrac{\sum f_i m_i}{\sum f_i}$. Midpoints: $1, 3, 5, 8$. Note the last class is wider, so its midpoint is $\tfrac{6+10}{2} = 8$. The products are $10, 45, 75, 80$, adding to $210$, and $\bar{x} \approx \dfrac{210}{50} = 4.2$.

---

## Example: classes of unequal width
:: role=example kp=grouped-mean-and-variance id=grouped-mean-and-variance-sec2

Thirty customers' waiting times, in minutes, are grouped into classes of different widths:

| wait (min) | $0 \le x < 5$ | $5 \le x < 10$ | $10 \le x < 20$ | $20 \le x < 40$ |
|---|---|---|---|---|
| frequency | 8 | 12 | 6 | 4 |

Estimate the mean wait, to one decimal place.

**Midpoints still come from the endpoints.** Class widths don't have to match. The midpoints are $2.5$, $7.5$, $15$ and $30$.

**Products.** $8 \times 2.5 = 20$, $12 \times 7.5 = 90$, $6 \times 15 = 90$, $4 \times 30 = 120$. These add to $320$.

**Divide by $n = 30$.**

$$\bar{x} \approx \frac{320}{30} = 10.67 \approx 10.7 \text{ min}.$$

**Check.** Most customers waited under $10$ minutes, but a few waited much longer, so a mean just above $10$ is believable.

---

:: role=check kp=grouped-mean-and-variance id=grouped-mean-and-variance-lesson-check-2
? Twenty rivets are grouped by diameter, in millimetres:

| diameter | $1 \le x < 3$ | $3 \le x < 5$ | $5 \le x < 7$ |
|---|---|---|---|
| frequency | 7 | 10 | 3 |

Estimate the mean diameter.

**Answer:** 3.6

**Solution:**
**Step:** Recall the grouped-data mean, with class midpoints $m_i$ and frequencies $f_i$: $\bar{x} \approx \dfrac{\sum f_i m_i}{\sum f_i}$. Midpoints: $2, 4, 6$. Products: $14, 40, 18$, adding to $72$. With $n = 20$, $\bar{x} \approx \dfrac{72}{20} = 3.6$ mm.

---

:: role=check kp=grouped-mean-and-variance id=grouped-mean-and-variance-lesson-check-2b
? Forty-five bearings are grouped by running time, in thousands of hours:

| time | $2 \le x < 4$ | $4 \le x < 6$ | $6 \le x < 8$ | $8 \le x < 10$ | $10 \le x < 14$ |
|---|---|---|---|---|---|
| frequency | 5 | 12 | 16 | 9 | 3 |

Estimate the mean, to one decimal place.

**Answer:** 6.8
**Tolerance:** 0.05

**Solution:**
**Step:** Recall the grouped-data mean, with class midpoints $m_i$ and frequencies $f_i$: $\bar{x} \approx \dfrac{\sum f_i m_i}{\sum f_i}$. Midpoints: $3, 5, 7, 9, 12$ (the last class is four wide, so its midpoint is $12$). Products: $15, 60, 112, 81, 36$, adding to $304$. With $n = 45$, $\bar{x} \approx \dfrac{304}{45} = 6.76 \approx 6.8$.

---

## Example: estimating a variance
:: role=example kp=grouped-mean-and-variance id=grouped-mean-and-variance-sec3

Twenty-one cables are grouped by length deviation, in millimetres:

| class | $0 \le x < 10$ | $10 \le x < 20$ | $20 \le x < 30$ |
|---|---|---|---|
| frequency | 5 | 11 | 5 |

The estimated mean is $\bar{x} = 15$. Estimate the sample variance.

**Midpoints and deviations.** The midpoints are $5, 15, 25$. Their deviations from $15$ are $-10, 0, 10$.

**Square, weight and add.** Each squared deviation is multiplied by its frequency:

| $m_i$ | $f_i$ | $(m_i - \bar{x})^2$ | $f_i (m_i - \bar{x})^2$ |
|---|---|---|---|
| 5 | 5 | 100 | 500 |
| 15 | 11 | 0 | 0 |
| 25 | 5 | 100 | 500 |

The total is $\sum f_i (m_i - \bar{x})^2 = 1000$.

**Divide by $n - 1$.** Here $n = 21$, so

$$s^2 \approx \frac{1000}{20} = 50 \text{ mm}^2.$$

**Check.** The deviations are at most $10$, so squared deviations are at most $100$, and an average of $50$ is plausible with a heavy middle class at zero.

---

:: role=check kp=grouped-mean-and-variance id=grouped-mean-and-variance-lesson-check-3
? Twenty-one parts are grouped by length deviation (mm):

| class | $0 \le x < 10$ | $10 \le x < 20$ | $20 \le x < 30$ |
|---|---|---|---|
| frequency | 6 | 9 | 6 |

The estimated mean is $15$. Estimate the sample variance.

**Answer:** 60

**Solution:**
**Step:** Recall the grouped-data variance, with class midpoints $m_i$, frequencies $f_i$ and estimated mean $\bar{x}$: $s^2 \approx \dfrac{\sum f_i (m_i - \bar{x})^2}{n - 1}$. The midpoints $5, 15, 25$ are $-10, 0, 10$ away from the mean. The weighted squared deviations are $6 \times 100 = 600$, $9 \times 0 = 0$ and $6 \times 100 = 600$, adding to $1200$. With $n = 21$, $s^2 \approx \dfrac{1200}{20} = 60$.

---

:: role=check kp=grouped-mean-and-variance id=grouped-mean-and-variance-lesson-check-3b
? Twenty-one resistors are grouped by tolerance error (in $\Omega$):

| class | $0 \le x < 4$ | $4 \le x < 8$ | $8 \le x < 12$ |
|---|---|---|---|
| frequency | 5 | 11 | 5 |

The estimated mean is $6$. Estimate the sample variance.

**Answer:** 8

**Solution:**
**Step:** Recall the grouped-data variance, with class midpoints $m_i$, frequencies $f_i$ and estimated mean $\bar{x}$: $s^2 \approx \dfrac{\sum f_i (m_i - \bar{x})^2}{n - 1}$. The midpoints are $2, 6, 10$, which are $-4, 0, 4$ from the mean. The weighted squared deviations are $5 \times 16 = 80$, $0$ and $5 \times 16 = 80$, adding to $160$. With $n = 21$, $s^2 \approx \dfrac{160}{20} = 8$.

---

## Example: estimating a standard deviation when the mean is not given
:: role=example kp=grouped-mean-and-variance id=grouped-mean-and-variance-sec4

Sixteen sensor offsets, in millivolts, are grouped as follows:

| offset | $10 \le x < 12$ | $12 \le x < 14$ | $14 \le x < 16$ | $16 \le x < 18$ |
|---|---|---|---|---|
| frequency | 2 | 5 | 6 | 3 |

Estimate the standard deviation.

**The variance formula needs the mean, so estimate that first.** The midpoints are $11, 13, 15, 17$. The products $f_i m_i$ are $22, 65, 90, 51$, which add to $228$, so

$$\bar{x} \approx \frac{228}{16} = 14.25.$$

**Squared deviations, weighted.**

| $m_i$ | $f_i$ | $(m_i - 14.25)^2$ | $f_i (m_i - 14.25)^2$ |
|---|---|---|---|
| 11 | 2 | 10.5625 | 21.125 |
| 13 | 5 | 1.5625 | 7.8125 |
| 15 | 6 | 0.5625 | 3.375 |
| 17 | 3 | 7.5625 | 22.6875 |

These add to $55$.

**Variance, then square root.** With $n = 16$,

$$s^2 \approx \frac{55}{15} = 3.67, \qquad s = \sqrt{3.67} \approx 1.9 \text{ mV}.$$

**Check.** The offsets all lie between $10$ and $18$ mV, a span of $8$, and a standard deviation near $2$ is typical for data like this.

---

:: role=check kp=grouped-mean-and-variance id=grouped-mean-and-variance-lesson-check-4
? Sixteen parts are grouped by weight deviation:

| class | $0 \le x < 10$ | $10 \le x < 20$ | $20 \le x < 30$ |
|---|---|---|---|
| frequency | 6 | 4 | 6 |

The estimated mean is $15$. Estimate the standard deviation, to one decimal place.

**Answer:** 8.9
**Tolerance:** 0.05

**Solution:**
**Step:** Recall $s = \sqrt{s^2}$ and the grouped-data variance $s^2 \approx \dfrac{\sum f_i (m_i - \bar{x})^2}{n - 1}$. The midpoints $5, 15, 25$ deviate by $-10, 0, 10$. The weighted squared deviations are $600, 0, 600$, adding to $1200$. With $n = 16$, $s^2 \approx \dfrac{1200}{15} = 80$, and $s = \sqrt{80} \approx 8.9$.

---

:: role=check kp=grouped-mean-and-variance id=grouped-mean-and-variance-lesson-check-4b
? Thirty cells are grouped by capacity deviation:

| class | $0 \le x < 20$ | $20 \le x < 40$ | $40 \le x < 60$ |
|---|---|---|---|
| frequency | 9 | 12 | 9 |

The estimated mean is $30$. Estimate the standard deviation, to one decimal place.

**Answer:** 15.8
**Tolerance:** 0.05

**Solution:**
**Step:** Recall $s = \sqrt{s^2}$ and the grouped-data variance $s^2 \approx \dfrac{\sum f_i (m_i - \bar{x})^2}{n - 1}$. The midpoints $10, 30, 50$ deviate by $-20, 0, 20$. The weighted squared deviations are $9 \times 400 = 3600$, $0$ and $3600$, adding to $7200$. With $n = 30$, $s^2 \approx \dfrac{7200}{29} = 248.3$, and $s = \sqrt{248.3} \approx 15.8$.

---

# Lesson: recap
:: id=grouped-data-summaries-recap minutes=3 title="Grouped data: recap"

## Mean and variance from grouped data
:: role=tutorial kp=grouped-mean-and-variance

$$\bar{x} \approx \frac{\sum f_i m_i}{n}, \qquad s^2 \approx \frac{\sum f_i (m_i - \bar{x})^2}{n - 1}.$$

Use class midpoints $m_i$ as the values, and $n = \sum f_i$. Find the mean first if it isn't given. These are estimates, because the exact values inside each class are lost.

---

## Example: grouped variance
:: role=example kp=grouped-mean-and-variance

Classes $0$–$10$, $10$–$20$, $20$–$30$ with frequencies $4, 9, 4$ ($n = 17$) have midpoints $5, 15, 25$ and mean $15$. Then $\sum f_i (m_i - 15)^2 = 400 + 0 + 400 = 800$, so $s^2 \approx \dfrac{800}{16} = 50$.

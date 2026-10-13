---
topic: grouped-data-summaries
title: Weighted, Grouped and Categorical Summaries
order: 40
kps:
  - key: weighted-mean
    title: Weighted mean and frequency data
    prerequisites: [mean-and-variance/sample-mean]
  - key: grouped-mean-and-variance
    title: Mean and variance from grouped data
    prerequisites: [weighted-mean, mean-and-variance/sample-variance]
  - key: sample-proportion
    title: The sample proportion
  - key: coefficient-of-variation
    title: The coefficient of variation
    prerequisites: [mean-and-variance/sample-variance]
---

# Lesson: full
:: id=grouped-data-summaries-lesson minutes=55 title="Weighted, grouped and categorical summaries"

## Data in a frequency table
:: role=tutorial kp=weighted-mean

Real measurements often come already tallied. A test engineer doesn't hand over fifty separate numbers. They hand over a table: *this value occurred this many times.*

| bit errors in a packet, $x_i$ | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| number of packets, $f_i$ | 21 | 12 | 8 | 5 | 4 |

The mean is still the total divided by the count, but now the total comes from multiplication. Twelve packets with one error contribute $12 \times 1$ errors, eight packets with two contribute $8 \times 2$, and so on. The number of observations is the sum of the frequencies, $n = \sum f_i$:

$$\bar{x} = \frac{\sum f_i x_i}{\sum f_i}.$$

Here $n = 21 + 12 + 8 + 5 + 4 = 50$ and $\sum f_i x_i = 0 + 12 + 16 + 15 + 16 = 59$, so $\bar{x} = \dfrac{59}{50} = 1.18$ errors per packet.

This is a **weighted mean**: each value $x_i$ is weighted by how often it occurs. The same formula works whenever the weights $w_i$ say how much each value should count, with $\bar{x} = \dfrac{\sum w_i x_i}{\sum w_i}$. Frequencies are weights that happen to be counts.

---

## Example: the mean from a frequency table
:: role=example kp=weighted-mean id=weighted-mean-sec1

A server logs how many retries each of $25$ uploads needed:

| retries, $x_i$ | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| uploads, $f_i$ | 4 | 9 | 7 | 3 | 2 |

Find the mean number of retries per upload.

**Add a row for the products.** For each column multiply the value by its frequency:

| $x_i$ | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| $f_i$ | 4 | 9 | 7 | 3 | 2 |
| $f_i x_i$ | 4 | 18 | 21 | 12 | 10 |

**Total both rows.** The frequencies add to $25$, the number of uploads, and the products add to $65$, the total number of retries.

**Divide.**

$$\bar{x} = \frac{65}{25} = 2.6.$$

**Check.** The mean should fall between the smallest and largest values ($1$ and $5$), and nearer the low end because the biggest frequencies are at $2$ and $3$. It does.

---

:: role=check kp=weighted-mean id=weighted-mean-lesson-check-1
? A table records how many connectors in a batch had $x$ bent pins:

| bent pins, $x_i$ | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| connectors, $f_i$ | 5 | 8 | 4 | 3 |

Find the mean number of bent pins per connector.

**Answer:** 2.25

**Solution:**
**Step:** Recall the mean of a frequency table, $\bar{x} = \dfrac{\sum f_i x_i}{\sum f_i}$, with $f_i$ the frequency of value $x_i$. The frequencies add to $5 + 8 + 4 + 3 = 20$ connectors. The products $f_i x_i$ are $5, 16, 12, 12$, which add to $45$ bent pins. So $\bar{x} = \dfrac{45}{20} = 2.25$.

---

:: role=check kp=weighted-mean id=weighted-mean-lesson-check-1b
? The hold times of twenty relays are tallied below, in milliseconds:

| hold time, $x_i$ | 10 | 20 | 30 | 40 | 50 |
|---|---|---|---|---|---|
| relays, $f_i$ | 3 | 5 | 8 | 3 | 1 |

Find the mean hold time.

**Answer:** 27

**Solution:**
**Step:** Recall the mean of a frequency table, $\bar{x} = \dfrac{\sum f_i x_i}{\sum f_i}$. The products $f_i x_i$ are $30, 100, 240, 120, 50$, which add to $540$. There are $3 + 5 + 8 + 3 + 1 = 20$ relays, so $\bar{x} = \dfrac{540}{20} = 27$ ms.

---

## Example: combining the means of groups
:: role=example kp=weighted-mean id=weighted-mean-sec2

A first lot of $30$ resistors has a mean resistance of $8.0\ \text{k}\Omega$. A second lot of $20$ resistors has a mean of $9.5\ \text{k}\Omega$. What is the mean of all $50$ resistors together?

**Why not average the two means?** The simple average, $\dfrac{8.0 + 9.5}{2} = 8.75$, treats the lots as equally important. They aren't: the first lot has more resistors, so it should pull the overall mean harder. The lot sizes are the weights.

**Recover each lot's total.** A mean times its count is a total: $30 \times 8.0 = 240$ and $20 \times 9.5 = 190$.

**Combine.**

$$\bar{x} = \frac{240 + 190}{30 + 20} = \frac{430}{50} = 8.6.$$

**Check.** $8.6$ lies between the two lot means, and it is closer to $8.0$ because that lot is bigger.

---

:: role=check kp=weighted-mean id=weighted-mean-lesson-check-2
? A lot of $50$ capacitors has a mean capacitance of $4.2\ \mu\text{F}$ and a lot of $150$ capacitors has a mean of $5.0\ \mu\text{F}$. Find the mean of all $200$ capacitors.

**Answer:** 4.8

**Solution:**
**Step:** Recall that for groups of sizes $n_i$ with means $\bar{x}_i$, the combined mean is $\bar{x} = \dfrac{\sum n_i \bar{x}_i}{\sum n_i}$. The lot totals are $50 \times 4.2 = 210$ and $150 \times 5.0 = 750$. The combined mean is $\dfrac{210 + 750}{50 + 150} = \dfrac{960}{200} = 4.8$. It sits nearer $5.0$ because the second lot is three times larger.

---

:: role=check kp=weighted-mean id=weighted-mean-lesson-check-2b
? Three groups have sizes $10$, $30$ and $20$ and means $12$, $15$ and $18$. Find the mean of all the observations together.

**Answer:** 15.5

**Solution:**
**Step:** Recall that for groups of sizes $n_i$ with means $\bar{x}_i$, the combined mean is $\bar{x} = \dfrac{\sum n_i \bar{x}_i}{\sum n_i}$. The group totals are $10 \times 12 = 120$, $30 \times 15 = 450$ and $20 \times 18 = 360$, which add to $930$. There are $10 + 30 + 20 = 60$ observations, so the combined mean is $\dfrac{930}{60} = 15.5$. The plain average of the three means would be $15$, which is off because the groups have different sizes.

---

## Example: finding a missing frequency
:: role=example kp=weighted-mean id=weighted-mean-sec3

The table below has one frequency missing, called $k$. The mean is known to be $2.4$. Find $k$.

| $x_i$ | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| $f_i$ | 5 | $k$ | 7 | 3 |

**Write the mean in terms of $k$.** The count is $n = 5 + k + 7 + 3 = 15 + k$, and the total is $5 + 2k + 21 + 12 = 38 + 2k$. So

$$\bar{x} = \frac{38 + 2k}{15 + k}.$$

**Set it equal to $2.4$ and solve.** Multiply through by the denominator:

$$38 + 2k = 2.4(15 + k) = 36 + 2.4k.$$

Collect the $k$ terms: $2 = 0.4k$, so $k = 5$.

**Check.** With $k = 5$ the count is $20$ and the total is $5 + 10 + 21 + 12 = 48$, and $\dfrac{48}{20} = 2.4$. ✓

---

:: role=check kp=weighted-mean id=weighted-mean-lesson-check-3
? The table has one frequency missing, called $k$. The mean is $21$. Find $k$.

| $x_i$ | 10 | 20 | 30 |
|---|---|---|---|
| $f_i$ | 4 | $k$ | 6 |

**Answer:** 10

**Solution:**
**Step:** Recall the mean of a frequency table, $\bar{x} = \dfrac{\sum f_i x_i}{\sum f_i}$. The count is $10 + k$ and the total is $40 + 20k + 180 = 220 + 20k$. Setting $\dfrac{220 + 20k}{10 + k} = 21$ gives $220 + 20k = 210 + 21k$, so $k = 10$. Check: $n = 20$, total $= 420$, and $\dfrac{420}{20} = 21$.

---

:: role=check kp=weighted-mean id=weighted-mean-lesson-check-3b
? The table has one frequency missing, called $k$. The mean is $12$. Find $k$.

| $x_i$ | 5 | 10 | 15 | 20 |
|---|---|---|---|---|
| $f_i$ | 6 | 9 | $k$ | 3 |

**Answer:** 12

**Solution:**
**Step:** Recall the mean of a frequency table, $\bar{x} = \dfrac{\sum f_i x_i}{\sum f_i}$. The count is $18 + k$ and the total is $30 + 90 + 15k + 60 = 180 + 15k$. Setting $\dfrac{180 + 15k}{18 + k} = 12$ gives $180 + 15k = 216 + 12k$, so $3k = 36$ and $k = 12$. Check: $n = 30$, total $= 360$, mean $12$. ✓

---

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

## The sample proportion
:: role=tutorial kp=sample-proportion

Not every measurement is a number. Often each item is simply classified: a joint is defective or not, a unit passes or fails, a reading is inside the specification or outside it. For this kind of data the useful summary is the **sample proportion**: the fraction of the sample that has the property.

$$\hat{p} = \frac{x}{n},$$

where $n$ is the sample size and $x$ is the number of items with the property. The symbol $\hat{p}$ is read "p-hat". It is always between $0$ and $1$, and multiplying by $100$ gives a percentage.

The sample proportion is really a mean in disguise. Code every item $1$ if it has the property and $0$ if it doesn't, and the mean of those zeros and ones is $x/n$.

You can also work backwards. If you know $\hat{p}$ and $n$, then $x = \hat{p}\, n$. If you know $x$ and $\hat{p}$, then $n = x/\hat{p}$. And the proportion *without* the property is $1 - \hat{p}$.

---

## Example: computing a sample proportion
:: role=example kp=sample-proportion id=sample-proportion-sec1

A sample of $80$ solder joints contains $7$ defective ones. Find the sample proportion defective.

**Identify the two numbers.** The sample size is $n = 80$ and the count with the property (defective) is $x = 7$.

**Divide.**

$$\hat{p} = \frac{7}{80} = 0.0875.$$

**Express it as a percentage.** $0.0875 \times 100 = 8.75\%$ of the sample is defective.

---

:: role=check kp=sample-proportion id=sample-proportion-lesson-check-1
? In a sample of $60$ resistors, $15$ are out of tolerance. Find the sample proportion out of tolerance.

**Answer:** 0.25

**Solution:**
**Step:** Recall the sample proportion $\hat{p} = \dfrac{x}{n}$, with $x$ the count with the property and $n$ the sample size. The count with the property is $x = 15$ and the sample size is $n = 60$, so $\hat{p} = \dfrac{15}{60} = 0.25$, or $25\%$.

---

:: role=check kp=sample-proportion id=sample-proportion-lesson-check-1b
? A sample of $150$ chips includes $12$ that fail burn-in. Find the sample proportion that fail.

**Answer:** 0.08

**Solution:**
**Step:** Recall the sample proportion $\hat{p} = \dfrac{x}{n}$, with $x$ the count with the property and $n$ the sample size. The count with the property is $x = 12$ and $n = 150$, so $\hat{p} = \dfrac{12}{150} = 0.08$, which is $8\%$.

---

## Example: a proportion from raw measurements
:: role=example kp=sample-proportion id=sample-proportion-sec2

Ten wall thicknesses, in millimetres, are

$$2.1, \quad 1.8, \quad 2.4, \quad 2.0, \quad 1.7, \quad 2.2, \quad 1.9, \quad 2.5, \quad 2.0, \quad 1.6.$$

The specification requires at least $1.9$ mm. Find the sample proportion of walls that are below specification.

**Decide the property first.** We are counting walls with thickness *less than* $1.9$ mm, so $1.9$ itself does not count.

**Go through the list and mark them.** The values below $1.9$ are $1.8$, $1.7$ and $1.6$. So $x = 3$ out of $n = 10$.

**Divide.**

$$\hat{p} = \frac{3}{10} = 0.3.$$

**Interpret.** About $30\%$ of this sample is out of specification.

---

:: role=check kp=sample-proportion id=sample-proportion-lesson-check-2
? Seven voltage readings, in volts, are $4.9, 5.2, 5.0, 4.7, 5.3, 5.1, 4.8$. Find the sample proportion of readings greater than $5.0$ V, to two decimal places.

**Answer:** 0.43
**Tolerance:** 0.005

**Solution:**
**Step:** Recall the sample proportion $\hat{p} = \dfrac{x}{n}$, with $x$ the count with the property and $n$ the sample size. The readings above $5.0$ are $5.2$, $5.3$ and $5.1$. The reading $5.0$ itself is not greater than $5.0$. So $x = 3$ and $n = 7$, giving $\hat{p} = \dfrac{3}{7} \approx 0.43$.

---

:: role=check kp=sample-proportion id=sample-proportion-lesson-check-2b
? Eight breaking loads, in kN, are $120, 95, 140, 110, 160, 90, 130, 105$. Find the sample proportion of loads that are at least $120$ kN.

**Answer:** 0.5

**Solution:**
**Step:** Recall the sample proportion $\hat{p} = \dfrac{x}{n}$, with $x$ the count with the property and $n$ the sample size. "At least $120$" includes $120$ itself. The qualifying loads are $120$, $140$, $160$ and $130$, so $x = 4$ out of $n = 8$, and $\hat{p} = \dfrac{4}{8} = 0.5$.

---

## Example: working backwards from a proportion
:: role=example kp=sample-proportion id=sample-proportion-sec3

A sample of $250$ units has a sample proportion defective of $\hat{p} = 0.04$. How many units are defective?

**Rearrange.** $\hat{p} = x/n$, so $x = \hat{p}\, n$.

**Substitute.**

$$x = 0.04 \times 250 = 10.$$

**Check.** $\dfrac{10}{250} = 0.04$. ✓

---

:: role=check kp=sample-proportion id=sample-proportion-lesson-check-3
? A sample of $80$ connectors has a sample proportion defective of $0.15$. How many connectors are defective?

**Answer:** 12

**Solution:**
**Step:** Recall the sample proportion $\hat{p} = \dfrac{x}{n}$. Since $\hat{p} = x/n$, we have $x = \hat{p}\, n = 0.15 \times 80 = 12$ defective connectors.

---

:: role=check kp=sample-proportion id=sample-proportion-lesson-check-3b
? In a sample, $18$ items are defective and the sample proportion defective is $0.06$. How many items are in the sample?

**Answer:** 300

**Solution:**
**Step:** Recall the sample proportion $\hat{p} = \dfrac{x}{n}$. Since $\hat{p} = x/n$, we have $n = x/\hat{p} = \dfrac{18}{0.06} = 300$ items. Check: $\dfrac{18}{300} = 0.06$.

---

## The coefficient of variation
:: role=tutorial kp=coefficient-of-variation

A standard deviation of $2$ mV is large for a signal whose mean is $20$ mV and tiny for one whose mean is $2000$ mV. The standard deviation alone doesn't tell you whether the spread is large; you have to compare it with the size of the measurements.

The **coefficient of variation** does that. It is the standard deviation as a fraction of the mean, usually written as a percentage:

$$\text{CV} = \frac{s}{\bar{x}} \times 100\%.$$

Because $s$ and $\bar{x}$ are in the same units, the units cancel, so the CV is a pure number. That makes it the right tool for comparing the variability of two things measured on different scales or in different units.

It makes sense only when the mean is positive and the data are measured from a true zero (lengths, voltages, times), not temperatures in degrees Celsius, where zero is arbitrary. Where it applies, a **smaller CV means more consistent measurements relative to their size.**

---

## Example: computing the CV
:: role=example kp=coefficient-of-variation id=coefficient-of-variation-sec1

A batch of resistors has $\bar{x} = 48\ \Omega$ and $s = 3.6\ \Omega$. Find the coefficient of variation.

**Set up.** $\text{CV} = \dfrac{s}{\bar{x}} \times 100\%$.

**Substitute.**

$$\text{CV} = \frac{3.6}{48} \times 100\% = 0.075 \times 100\% = 7.5\%.$$

**Interpret.** The standard deviation is $7.5\%$ of the mean. The ohms cancel, so the answer has no unit.

---

:: role=check kp=coefficient-of-variation id=coefficient-of-variation-lesson-check-1
? A sample has mean $250$ and standard deviation $20$. Find the coefficient of variation, as a percentage.

**Answer:** 8

**Solution:**
**Step:** Recall the coefficient of variation $\text{CV} = \dfrac{s}{\bar{x}} \times 100\%$. Here $\text{CV} = \dfrac{20}{250} \times 100\% = 0.08 \times 100\% = 8\%$.

---

:: role=check kp=coefficient-of-variation id=coefficient-of-variation-lesson-check-1b
? A sample has mean $0.8$ A and standard deviation $0.06$ A. Find the coefficient of variation, as a percentage.

**Answer:** 7.5

**Solution:**
**Step:** Recall the coefficient of variation $\text{CV} = \dfrac{s}{\bar{x}} \times 100\%$. Here $\text{CV} = \dfrac{0.06}{0.8} \times 100\% = 0.075 \times 100\% = 7.5\%$. The amperes cancel.

---

## Example: comparing two processes
:: role=example kp=coefficient-of-variation id=coefficient-of-variation-sec2

Sensor A reads with $\bar{x} = 20$ mV and $s = 2$ mV. Sensor B reads with $\bar{x} = 200$ mV and $s = 10$ mV. Which is more consistent relative to the size of its readings?

**Compute each CV.**

$$\text{CV}_A = \frac{2}{20} \times 100\% = 10\%, \qquad \text{CV}_B = \frac{10}{200} \times 100\% = 5\%.$$

**Compare.** Sensor B has the larger standard deviation ($10$ against $2$), but a smaller CV. Its spread is only $5\%$ of its typical reading, whereas A's is $10\%$.

**Conclusion.** Relative to the size of the readings, **sensor B is more consistent.** Comparing the raw standard deviations would have given the opposite verdict.

---

:: role=check kp=coefficient-of-variation id=coefficient-of-variation-lesson-check-2
? Line A has $\bar{x} = 60$ and $s = 6$. Line B has $\bar{x} = 15$ and $s = 2$. Find the CV of each, as percentages, to one decimal place.

**Input:** $\text{CV}_A =$
**Answer:** 10
**Input:** $\text{CV}_B =$
**Answer:** 13.3
**Tolerance:** 0.05

**Solution:**
**Step:** Recall the coefficient of variation $\text{CV} = \dfrac{s}{\bar{x}} \times 100\%$, which compares spread with size. Here $\text{CV}_A = \dfrac{6}{60} \times 100\% = 10\%$ and $\text{CV}_B = \dfrac{2}{15} \times 100\% = 13.3\%$. Line A has the smaller CV, so it is the more consistent relative to its size, even though its standard deviation is bigger.

---

:: role=check kp=coefficient-of-variation id=coefficient-of-variation-lesson-check-2b
? Process A has variance $25$ and mean $50$. Process B has variance $9$ and mean $20$. Find the CV of each, as percentages.

**Input:** $\text{CV}_A =$
**Answer:** 10
**Input:** $\text{CV}_B =$
**Answer:** 15

**Solution:**
**Step:** Recall the coefficient of variation $\text{CV} = \dfrac{s}{\bar{x}} \times 100\%$, built from the standard deviation $s = \sqrt{s^2}$. The CV uses the standard deviation, not the variance, so take square roots first: $s_A = \sqrt{25} = 5$ and $s_B = \sqrt{9} = 3$. Then $\text{CV}_A = \dfrac{5}{50} \times 100\% = 10\%$ and $\text{CV}_B = \dfrac{3}{20} \times 100\% = 15\%$.

---

## Example: finding s from a CV
:: role=example kp=coefficient-of-variation id=coefficient-of-variation-sec3

A process has a mean of $85$ and a CV of $6\%$. Find the standard deviation.

**Rearrange.** From $\text{CV} = \dfrac{s}{\bar{x}} \times 100\%$ we get $s = \dfrac{\text{CV}}{100}\,\bar{x}$.

**Substitute.**

$$s = 0.06 \times 85 = 5.1.$$

**Check.** $\dfrac{5.1}{85} = 0.06$, which is $6\%$. ✓

---

:: role=check kp=coefficient-of-variation id=coefficient-of-variation-lesson-check-3
? A process has mean $140$ and CV $3\%$. Find the standard deviation.

**Answer:** 4.2

**Solution:**
**Step:** Recall $\text{CV} = \dfrac{s}{\bar{x}} \times 100\%$, rearranged for the standard deviation. So $s = \dfrac{\text{CV}}{100}\,\bar{x} = 0.03 \times 140 = 4.2$.

---

:: role=check kp=coefficient-of-variation id=coefficient-of-variation-lesson-check-3b
? A process has standard deviation $1.2$ and CV $4\%$. Find the mean.

**Answer:** 30

**Solution:**
**Step:** Recall the coefficient of variation $\text{CV} = \dfrac{s}{\bar{x}} \times 100\%$. Rearranging $\text{CV} = \dfrac{s}{\bar{x}} \times 100\%$ for the mean gives $\bar{x} = \dfrac{s}{\text{CV}/100} = \dfrac{1.2}{0.04} = 30$. Check: $\dfrac{1.2}{30} = 0.04 = 4\%$.

---

# Lesson: recap
:: id=grouped-data-summaries-recap minutes=7 title="Weighted, grouped and categorical summaries: recap"

## Weighted mean and frequency data
:: role=tutorial kp=weighted-mean

$$\bar{x} = \frac{\sum f_i x_i}{\sum f_i}, \qquad \bar{x} = \frac{\sum w_i x_i}{\sum w_i}.$$

Multiply each value by its frequency (or weight), add, and divide by the total frequency (or total weight). To combine group means, turn each mean back into a total (mean times size), add the totals, and divide by the combined size. Never average the means unweighted.

---

## Example: weighted mean
:: role=example kp=weighted-mean

Groups of $20$ and $30$ parts have means $10$ and $15$. The combined mean is $\dfrac{200 + 450}{50} = 13$.

---

## Mean and variance from grouped data
:: role=tutorial kp=grouped-mean-and-variance

$$\bar{x} \approx \frac{\sum f_i m_i}{n}, \qquad s^2 \approx \frac{\sum f_i (m_i - \bar{x})^2}{n - 1}.$$

Use class midpoints $m_i$ as the values, and $n = \sum f_i$. Find the mean first if it isn't given. These are estimates, because the exact values inside each class are lost.

---

## Example: grouped variance
:: role=example kp=grouped-mean-and-variance

Classes $0$–$10$, $10$–$20$, $20$–$30$ with frequencies $4, 9, 4$ ($n = 17$) have midpoints $5, 15, 25$ and mean $15$. Then $\sum f_i (m_i - 15)^2 = 400 + 0 + 400 = 800$, so $s^2 \approx \dfrac{800}{16} = 50$.

---

## Sample proportion and coefficient of variation
:: role=tutorial kp=sample-proportion

$$\hat{p} = \frac{x}{n}, \qquad \text{CV} = \frac{s}{\bar{x}} \times 100\%.$$

The proportion is the share of the sample with a property, and $x = \hat{p}\,n$. The CV compares spread with size and has no units, so it is the right way to compare the consistency of things on different scales. Smaller CV means more consistent.

---

## Example: sample proportion and CV
:: role=example kp=sample-proportion

$9$ defective out of $120$ gives $\hat{p} = \dfrac{9}{120} = 0.075$.

---

## Example: coefficient of variation
:: role=example kp=coefficient-of-variation

A mean of $40$ and standard deviation $2.8$ give $\text{CV} = \dfrac{2.8}{40} \times 100\% = 7\%$.
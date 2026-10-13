---
topic: weighted-mean
title: Weighted Means and Frequency Tables
order: 38
kps:
  - key: weighted-mean
    title: Weighted mean and frequency data
    prerequisites: [mean-and-variance/sample-mean]
---

# Lesson: full
:: id=weighted-mean-lesson minutes=20 title="Weighted Means and Frequency Tables"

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

# Lesson: recap
:: id=weighted-mean-recap minutes=3 title="Weighted means: recap"

## Weighted mean and frequency data
:: role=tutorial kp=weighted-mean

$$\bar{x} = \frac{\sum f_i x_i}{\sum f_i}, \qquad \bar{x} = \frac{\sum w_i x_i}{\sum w_i}.$$

Multiply each value by its frequency (or weight), add, and divide by the total frequency (or total weight). To combine group means, turn each mean back into a total (mean times size), add the totals, and divide by the combined size. Never average the means unweighted.

---

## Example: weighted mean
:: role=example kp=weighted-mean

Groups of $20$ and $30$ parts have means $10$ and $15$. The combined mean is $\dfrac{200 + 450}{50} = 13$.

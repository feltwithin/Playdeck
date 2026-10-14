:: id=sample-mean-01 kp=sample-mean d=1 section=sample-mean-sec1
? A sample of $n = 9$ observations has $\displaystyle\sum_{i=1}^{9} x_i = 72$. Find $\bar{x}$.

**Answer:** 8

**Solution:**
**Step:** We are given the number of observations and their sum, which is everything the sample mean formula $\bar{x} = \dfrac{1}{n}\sum x_i$ needs.
**Step:** Substitute $n = 9$ and $\sum x_i = 72$:
$$\bar{x} = \frac{72}{9} = 8.$$
**Step:** Check: nine observations that were all exactly $8$ would add up to $9 \times 8 = 72$, which matches the given sum.

---

:: id=sample-mean-02 kp=sample-mean d=1 section=sample-mean-sec1
? A sample of $n = 14$ welding times has a total of $\displaystyle\sum_{i=1}^{14} x_i = 238$ seconds. Find the sample mean $\bar{x}$, in seconds.

**Answer:** 17

**Solution:**
**Step:** The sample mean is the total divided by the number of observations, $\bar{x} = \dfrac{1}{n}\sum x_i$. Here $n = 14$ and the total is $238$ seconds.
**Step:** Divide:
$$\bar{x} = \frac{238}{14} = 17 \text{ seconds}.$$
**Step:** Check by multiplying back: $14 \times 17 = 238$. ✓ The mean has the same units as the data, seconds.

---

:: id=sample-mean-03 kp=sample-mean d=2 section=sample-mean-sec1
? A sample of $n = 13$ observations has $\displaystyle\sum_{i=1}^{13} x_i = 97$. Find $\bar{x}$, rounded to one decimal place.

**Answer:** 7.5
**Tolerance:** 0.05

**Solution:**
**Step:** Use $\bar{x} = \dfrac{1}{n}\sum x_i$ with $n = 13$ and $\sum x_i = 97$.
**Step:** Divide:
$$\bar{x} = \frac{97}{13} = 7.4615\ldots$$
**Step:** To round to one decimal place, look at the second decimal digit. It is $6$, which is $5$ or more, so the first decimal digit rounds up from $4$ to $5$: $\bar{x} \approx 7.5$.

---

:: id=sample-mean-04 kp=sample-mean d=2 section=sample-mean-sec1
? Seven batches of resin have a total cure time of $\displaystyle\sum_{i=1}^{7} x_i = 50$ minutes. Find the mean cure time, rounded to one decimal place.

**Answer:** 7.1
**Tolerance:** 0.05

**Solution:**
**Step:** The mean cure time is the total divided by the number of batches, $\bar{x} = \dfrac{1}{n}\sum x_i$, with $n = 7$ and a total of $50$ minutes.
**Step:** Divide:
$$\bar{x} = \frac{50}{7} = 7.142\ldots \text{ minutes}.$$
**Step:** The second decimal digit is $4$, which is less than $5$, so we round down: $\bar{x} \approx 7.1$ minutes.

---

:: id=sample-mean-05 kp=sample-mean d=1 section=sample-mean-sec2
? Find the mean of the data set:

$$14, \quad 9, \quad 12, \quad 17, \quad 8$$

**Answer:** 12

**Solution:**
**Step:** Recall the sample mean formula:
$$\bar{x} = \frac{1}{n}\sum_{i=1}^{n} x_i,$$
the sum of the $n$ observations divided by how many there are.
**Step:** Count first: there are $n = 5$ observations.
**Step:** Add them:
$$14 + 9 + 12 + 17 + 8 = 60.$$
**Step:** Divide by $n$: $\bar{x} = \dfrac{60}{5} = 12$. It lies between the smallest value, $8$, and the largest, $17$, as a mean must.

---

:: id=sample-mean-06 kp=sample-mean d=2 section=sample-mean-sec2
? Six temperature offsets of a sensor, in °C, are

$$-3, \quad 4, \quad 0, \quad 7, \quad -1, \quad 5$$

Find the sample mean.

**Answer:** 2

**Solution:**
**Step:** Recall the sample mean formula:
$$\bar{x} = \frac{1}{n}\sum_{i=1}^{n} x_i,$$
the sum of the $n$ observations divided by how many there are.
**Step:** There are $n = 6$ offsets. The zero counts as an observation too, so it stays in the count.
**Step:** Add them, keeping track of the signs. The positives give $4 + 7 + 5 = 16$ and the negatives give $-3 - 1 = -4$, so
$$\sum x_i = 16 - 4 = 12.$$
**Step:** Divide by $n$: $\bar{x} = \dfrac{12}{6} = 2$ °C. On average the sensor reads 2 °C high.

---

:: id=sample-mean-07 kp=sample-mean d=2 section=sample-mean-sec2
? The masses of six machined brackets, in kilograms, are

$$5.2, \quad 4.8, \quad 6.1, \quad 5.5, \quad 4.9, \quad 5.3$$

Find the sample mean.

**Answer:** 5.3
**Tolerance:** 0.0001

**Solution:**
**Step:** Recall the sample mean formula:
$$\bar{x} = \frac{1}{n}\sum_{i=1}^{n} x_i,$$
the sum of the $n$ observations divided by how many there are.
**Step:** There are $n = 6$ masses. Add them, grouping pairs that make easy totals: $5.2 + 4.8 = 10.0$ and $5.5 + 4.9 = 10.4$.
**Step:** The remaining two give $6.1 + 5.3 = 11.4$, so the total is
$$10.0 + 10.4 + 11.4 = 31.8 \text{ kg}.$$
**Step:** Divide by $n$: $\bar{x} = \dfrac{31.8}{6} = 5.3$ kg.

---

:: id=sample-mean-08 kp=sample-mean d=2 section=sample-mean-sec2
? A quality inspector scores seven finished panels out of 100:

$$88, \quad 92, \quad 79, \quad 85, \quad 91, \quad 90, \quad 84$$

What is the mean score?

**Answer:** 87

**Solution:**
**Step:** Recall the sample mean formula:
$$\bar{x} = \frac{1}{n}\sum_{i=1}^{n} x_i,$$
the sum of the $n$ observations divided by how many there are.
**Step:** The mean score is the total of the scores divided by the number of panels. There are $n = 7$ panels.
**Step:** Add the scores:
$$88 + 92 + 79 + 85 + 91 + 90 + 84 = 609.$$
**Step:** Divide by $n$: $\bar{x} = \dfrac{609}{7} = 87$. Check: $7 \times 87 = 609$. ✓

---

:: id=sample-mean-09 kp=sample-mean d=2 section=sample-mean-sec2
? An operator records the number of parts packed in each of eight shifts:

$$31, \quad 28, \quad 35, \quad 30, \quad 26, \quad 33, \quad 27, \quad 30$$

What is the mean number of parts per shift?

**Answer:** 30

**Solution:**
**Step:** Recall the sample mean formula:
$$\bar{x} = \frac{1}{n}\sum_{i=1}^{n} x_i,$$
the sum of the $n$ observations divided by how many there are.
**Step:** The mean is the total number of parts divided by the number of shifts, $n = 8$.
**Step:** Add the counts:
$$31 + 28 + 35 + 30 + 26 + 33 + 27 + 30 = 240.$$
**Step:** Divide by $n$: $\bar{x} = \dfrac{240}{8} = 30$ parts per shift. Two shifts packed exactly $30$, and the others sit above and below it, so the answer is sensible.

---

:: id=sample-mean-10 kp=sample-mean d=3 section=sample-mean-sec2
? A tester records the response times of eight relays, in milliseconds:

$$1.2, \quad 0.8, \quad 1.5, \quad 1.1, \quad 0.9, \quad 1.3, \quad 1.4, \quad 0.8$$

What is the mean response time? Give the exact value.

**Answer:** 1.125
**Tolerance:** 0.00001

**Solution:**
**Step:** Recall the sample mean formula:
$$\bar{x} = \frac{1}{n}\sum_{i=1}^{n} x_i,$$
the sum of the $n$ observations divided by how many there are.
**Step:** The mean is the total of the response times divided by the number of relays. There are $n = 8$ relays; $0.8$ appears twice and both count.
**Step:** Add them in pairs that make easy totals: $1.2 + 0.8 = 2.0$, $1.5 + 0.9 = 2.4$, $1.1 + 1.3 = 2.4$ and $1.4 + 0.8 = 2.2$.
**Step:** So the total is $2.0 + 2.4 + 2.4 + 2.2 = 9.0$ ms, and
$$\bar{x} = \frac{9.0}{8} = 1.125 \text{ ms}.$$
**Step:** The question asks for the exact value, so don't round. Sense check: $1.125$ lies between the smallest time ($0.8$) and the largest ($1.5$).

---

:: id=sample-mean-11 kp=sample-mean d=2 section=sample-mean-sec3
? The mean of the data set below is $9$. Find $a$.

$$12, \quad a, \quad 4, \quad a$$

**Answer:** 10

**Solution:**
**Step:** Recall the sample mean formula:
$$\bar{x} = \frac{1}{n}\sum_{i=1}^{n} x_i,$$
the sum of the $n$ observations divided by how many there are.
**Step:** We know the mean but not every value, so write the mean in terms of $a$. There are $n = 4$ values, with sum $12 + 4 + a + a = 16 + 2a$.
**Step:** Set the mean equal to $9$:
$$\frac{16 + 2a}{4} = 9.$$
**Step:** Multiply both sides by $4$: $16 + 2a = 36$. Subtract $16$: $2a = 20$, so $a = 10$.
**Step:** Check: the data $12, 10, 4, 10$ add up to $36$, and $\tfrac{36}{4} = 9$. ✓

---

:: id=sample-mean-12 kp=sample-mean d=2 section=sample-mean-sec3
? The mean of the data set below is $6$. Find $a$.

$$3, \quad a, \quad a, \quad a, \quad 12$$

**Answer:** 5

**Solution:**
**Step:** Recall the sample mean formula:
$$\bar{x} = \frac{1}{n}\sum_{i=1}^{n} x_i,$$
the sum of the $n$ observations divided by how many there are.
**Step:** There are $n = 5$ values. Add the known ones and collect the $a$'s: the sum is $3 + 12 + 3a = 15 + 3a$.
**Step:** The mean is $6$, so
$$\frac{15 + 3a}{5} = 6.$$
**Step:** Multiply by $5$: $15 + 3a = 30$. Subtract $15$: $3a = 15$, so $a = 5$.

---

:: id=sample-mean-13 kp=sample-mean d=3 section=sample-mean-sec3
? The mean of the data set below is $4$. Find $a$.

$$-2, \quad a, \quad 7, \quad a, \quad a, \quad 1$$

**Answer:** 6

**Solution:**
**Step:** Recall the sample mean formula:
$$\bar{x} = \frac{1}{n}\sum_{i=1}^{n} x_i,$$
the sum of the $n$ observations divided by how many there are.
**Step:** Count the values carefully: there are $n = 6$ of them, three of which are $a$.
**Step:** Add the known values, minding the sign: $-2 + 7 + 1 = 6$. So the sum is $6 + 3a$.
**Step:** Set the mean equal to $4$ and multiply both sides by $6$:
$$\frac{6 + 3a}{6} = 4 \quad\Longrightarrow\quad 6 + 3a = 24.$$
**Step:** Subtract $6$: $3a = 18$, so $a = 6$. Check: $-2 + 6 + 7 + 6 + 6 + 1 = 24$ and $\tfrac{24}{6} = 4$. ✓

---

:: id=sample-mean-14 kp=sample-mean d=4 section=sample-mean-sec3
? The mean of the data set below is $10$. Find $a$.

$$a, \quad 2a, \quad 7, \quad 13, \quad a + 4$$

**Answer:** \frac{13}{2}

**Solution:**
**Step:** Recall the sample mean formula:
$$\bar{x} = \frac{1}{n}\sum_{i=1}^{n} x_i,$$
the sum of the $n$ observations divided by how many there are.
**Step:** This time the unknown appears in different forms: $a$, $2a$ and $a + 4$. Each is still one observation, so there are $n = 5$ values.
**Step:** Add them and collect like terms. The $a$ terms give $a + 2a + a = 4a$, and the numbers give $7 + 13 + 4 = 24$, so the sum is $4a + 24$.
**Step:** Set the mean equal to $10$ and multiply by $5$:
$$\frac{4a + 24}{5} = 10 \quad\Longrightarrow\quad 4a + 24 = 50.$$
**Step:** Subtract $24$: $4a = 26$, so $a = \dfrac{26}{4} = \dfrac{13}{2}$.
**Step:** Check: the values are $6.5, 13, 7, 13, 10.5$, which add up to $50$, and $\tfrac{50}{5} = 10$. ✓

---

:: id=sample-mean-15 kp=sample-mean d=4 section=sample-mean-sec3
? The mean of the data set below is $3.5$. Find $a$.

$$2, \quad a, \quad a, \quad 5, \quad a, \quad 1, \quad a, \quad 6$$

**Answer:** 3.5
**Tolerance:** 0.0001

**Solution:**
**Step:** Recall the sample mean formula:
$$\bar{x} = \frac{1}{n}\sum_{i=1}^{n} x_i,$$
the sum of the $n$ observations divided by how many there are.
**Step:** There are $n = 8$ values, four of which are $a$.
**Step:** The known values add up to $2 + 5 + 1 + 6 = 14$, so the sum is $14 + 4a$.
**Step:** Set the mean equal to $3.5$ and multiply by $8$:
$$\frac{14 + 4a}{8} = 3.5 \quad\Longrightarrow\quad 14 + 4a = 28.$$
**Step:** Subtract $14$: $4a = 14$, so $a = 3.5$.
**Step:** It is no accident that $a$ equals the mean: the four known values also average $\tfrac{14}{4} = 3.5$, so the unknowns must average $3.5$ too.

---

:: id=sample-mean-16 kp=sample-mean d=4 section=sample-mean-sec3
? Six consecutive readings of a drifting gauge are $a$, $a + 2$ and $a + 4$, followed by $20$, $12$ and $10$. The mean of all six readings is $15$. Find $a$.

**Answer:** 14

**Solution:**
**Step:** Recall the sample mean formula:
$$\bar{x} = \frac{1}{n}\sum_{i=1}^{n} x_i,$$
the sum of the $n$ observations divided by how many there are.
**Step:** There are $n = 6$ readings: three written in terms of $a$ and three known.
**Step:** Add the $a$ readings: $a + (a + 2) + (a + 4) = 3a + 6$. Add the known ones: $20 + 12 + 10 = 42$. So the sum is $3a + 48$.
**Step:** Set the mean equal to $15$ and multiply by $6$:
$$\frac{3a + 48}{6} = 15 \quad\Longrightarrow\quad 3a + 48 = 90.$$
**Step:** Subtract $48$: $3a = 42$, so $a = 14$.
**Step:** Check: the readings are $14, 16, 18, 20, 12, 10$, which add up to $90$, and $\tfrac{90}{6} = 15$. ✓

---

:: id=sample-mean-17 kp=sample-mean d=1 section=sample-mean-sec1
? Five tensile tests give strengths of $48$, $52$, $50$, $47$ and $53$ MPa. Find the sample mean in MPa.

**Answer:** 50

**Solution:**
**Step:** Recall that the sample mean is the sum of the observations divided by how many there are: $\bar{x} = \dfrac{1}{n}\sum x_i$.
**Step:** There are $n = 5$ readings, and they add up to $48 + 52 + 50 + 47 + 53 = 250$.
**Step:** Divide the sum by the count: $\bar{x} = \dfrac{250}{5} = 50$ MPa, in the same units as the data.

---

:: id=sample-mean-18 kp=sample-mean d=2 section=sample-mean-sec1
? A sample of $8$ resistors has a mean resistance of $120\ \Omega$. What is the sum of the $8$ resistances, in ohms?

**Answer:** 960

**Solution:**
**Step:** Start from the definition $\bar{x} = \dfrac{\sum x_i}{n}$, which links the mean, the sum and the count.
**Step:** Rearrange it to get the sum: $\sum x_i = n\bar{x}$.
**Step:** Substitute $n = 8$ and $\bar{x} = 120$: $\sum x_i = 8 \times 120 = 960$.
**Step:** So the eight resistances add up to $960\ \Omega$, which is eight times the typical value of $120\ \Omega$.

---

:: id=sample-mean-19 kp=sample-mean d=2 section=sample-mean-sec2
? Daily pump flow rates (litres per minute) were $12.5$, $13.0$, $11.5$, $12.0$ and $13.5$. Find the sample mean.

**Answer:** 12.5
**Tolerance:** 0.0005

**Solution:**
**Step:** Recall that $\bar{x}$ is the sum of the values divided by the number of values.
**Step:** Add the five readings: $12.5 + 13.0 + 11.5 + 12.0 + 13.5 = 62.5$.
**Step:** Divide by $n = 5$: $\bar{x} = \dfrac{62.5}{5} = 12.5$ litres per minute.
**Step:** Check: the mean lies between the smallest value $11.5$ and the largest $13.5$, as a mean must.

---

:: id=sample-mean-20 kp=sample-mean d=3 section=sample-mean-sec2
? Four readings have a mean of $10$. A fifth reading of $20$ is added. What is the mean of all five readings?

**Answer:** 12

**Solution:**
**Step:** We don't know the four readings, but their sum follows from the mean: $\sum x_i = n\bar{x} = 4 \times 10 = 40$.
**Step:** Add the new reading: the sum of all five is $40 + 20 = 60$.
**Step:** Divide by the new count $n = 5$: $\bar{x} = \dfrac{60}{5} = 12$.
**Step:** The mean rose by $2$, which is reasonable since the new reading is well above the old mean.

---

:: id=sample-mean-21 kp=sample-mean d=4 section=sample-mean-sec3
? Five readings are $a$, $2a$, $9$, $11$ and $14$, and their mean is $14$. Find $a$.

**Answer:** 12

**Solution:**
**Step:** Recall $\bar{x} = \dfrac{1}{n}\sum x_i$, with $n = 5$ readings here.
**Step:** Add the readings: $a + 2a + 9 + 11 + 14 = 3a + 34$.
**Step:** Set the mean equal to $14$ and multiply by $5$: $\dfrac{3a + 34}{5} = 14$, so $3a + 34 = 70$.
**Step:** Subtract $34$ from both sides to isolate the term in $a$: $3a = 36$, so $a = 12$.
**Step:** Check: the readings are $12, 24, 9, 11, 14$, which add up to $70$, and $\tfrac{70}{5} = 14$. ✓

:: id=median-and-mode-01 kp=median-and-mode d=1 section=median-and-mode-sec1
? Find the median of the data set:

$$17, \quad 9, \quad 23, \quad 12, \quad 15$$

**Answer:** 15

**Solution:**
**Step:** Recall the median. Sort the $n$ values as $x_{(1)} \le x_{(2)} \le \dots \le x_{(n)}$. If $n$ is odd, the median is the single middle value; if $n$ is even, it is the mean of the two middle values:
$$\text{median} = \begin{cases} x_{((n+1)/2)} & n \text{ odd},\\[4pt] \dfrac{x_{(n/2)} + x_{(n/2+1)}}{2} & n \text{ even}.\end{cases}$$
**Step:** The median is the middle value of the sorted list, so sort first: $9, 12, 15, 17, 23$.
**Step:** There are $n = 5$ values, an odd number, so there is one middle value, in position $\dfrac{5+1}{2} = 3$.
**Step:** The third value is $15$. Two values lie below it and two above, which confirms it is in the middle.

---

:: id=median-and-mode-02 kp=median-and-mode d=1 section=median-and-mode-sec1
? Find the median of the data set:

$$25, \quad 31, \quad 22, \quad 28, \quad 35, \quad 19, \quad 30$$

**Answer:** 28

**Solution:**
**Step:** Recall the median. Sort the $n$ values as $x_{(1)} \le x_{(2)} \le \dots \le x_{(n)}$. If $n$ is odd, the median is the single middle value; if $n$ is even, it is the mean of the two middle values:
$$\text{median} = \begin{cases} x_{((n+1)/2)} & n \text{ odd},\\[4pt] \dfrac{x_{(n/2)} + x_{(n/2+1)}}{2} & n \text{ even}.\end{cases}$$
**Step:** The list isn't sorted, and the median is defined on the sorted list. Sorted: $19, 22, 25, 28, 30, 31, 35$.
**Step:** There are $n = 7$ values, so the middle is position $\dfrac{7+1}{2} = 4$.
**Step:** The fourth value is $28$. Three values are below it and three above.

---

:: id=median-and-mode-03 kp=median-and-mode d=2 section=median-and-mode-sec1
? A technician counts the defective dice on each of seven wafers:

$$6, \quad 2, \quad 6, \quad 4, \quad 9, \quad 2, \quad 5$$

Find the median number of defective dice per wafer.

**Answer:** 5

**Solution:**
**Step:** Recall the median. Sort the $n$ values as $x_{(1)} \le x_{(2)} \le \dots \le x_{(n)}$. If $n$ is odd, the median is the single middle value; if $n$ is even, it is the mean of the two middle values:
$$\text{median} = \begin{cases} x_{((n+1)/2)} & n \text{ odd},\\[4pt] \dfrac{x_{(n/2)} + x_{(n/2+1)}}{2} & n \text{ even}.\end{cases}$$
**Step:** We want the middle count once the wafers are ranked by number of defects, so sort the counts, keeping repeats: $2, 2, 4, 5, 6, 6, 9$.
**Step:** With $n = 7$ the middle is position $4$.
**Step:** The fourth count is $5$, so the median is $5$ defective dice. Notice that the repeated values ($2$ twice, $6$ twice) each take up two places in the list; dropping the repeats would have shifted the middle.

---

:: id=median-and-mode-04 kp=median-and-mode d=2 section=median-and-mode-sec1
? Seven VS-100 sensors have settling times, in milliseconds, of

$$12.4, \quad 11.8, \quad 13.1, \quad 12.9, \quad 11.5, \quad 12.2, \quad 13.0.$$

Find the median settling time.

**Answer:** 12.4

**Solution:**
**Step:** Recall the median. Sort the $n$ values as $x_{(1)} \le x_{(2)} \le \dots \le x_{(n)}$. If $n$ is odd, the median is the single middle value; if $n$ is even, it is the mean of the two middle values:
$$\text{median} = \begin{cases} x_{((n+1)/2)} & n \text{ odd},\\[4pt] \dfrac{x_{(n/2)} + x_{(n/2+1)}}{2} & n \text{ even}.\end{cases}$$
**Step:** Sort the times from smallest to largest: $11.5, 11.8, 12.2, 12.4, 12.9, 13.0, 13.1$. Compare decimals digit by digit from the left, so $12.2 < 12.4 < 12.9$.
**Step:** There are $n = 7$ times, so the median sits in position $4$.
**Step:** The fourth time is $12.4$ ms. It is the original first reading, which shows that the median doesn't need to be the "middle" of the list as given.

---

:: id=median-and-mode-05 kp=median-and-mode d=1 section=median-and-mode-sec2
? Find the median of the data set:

$$8, \quad 3, \quad 10, \quad 5, \quad 12, \quad 6$$

**Answer:** 7

**Solution:**
**Step:** Recall the median. Sort the $n$ values as $x_{(1)} \le x_{(2)} \le \dots \le x_{(n)}$. If $n$ is odd, the median is the single middle value; if $n$ is even, it is the mean of the two middle values:
$$\text{median} = \begin{cases} x_{((n+1)/2)} & n \text{ odd},\\[4pt] \dfrac{x_{(n/2)} + x_{(n/2+1)}}{2} & n \text{ even}.\end{cases}$$
**Step:** Sort the data: $3, 5, 6, 8, 10, 12$.
**Step:** There are $n = 6$ values, an even number, so no single value is in the middle. The two middle values are in positions $3$ and $4$: they are $6$ and $8$.
**Step:** The median is their mean: $\dfrac{6 + 8}{2} = 7$.

---

:: id=median-and-mode-06 kp=median-and-mode d=2 section=median-and-mode-sec2
? Eight batteries last the following number of hours:

$$41, \quad 37, \quad 44, \quad 39, \quad 45, \quad 38, \quad 43, \quad 40.$$

Find the median lifetime.

**Answer:** 40.5

**Solution:**
**Step:** Recall the median. Sort the $n$ values as $x_{(1)} \le x_{(2)} \le \dots \le x_{(n)}$. If $n$ is odd, the median is the single middle value; if $n$ is even, it is the mean of the two middle values:
$$\text{median} = \begin{cases} x_{((n+1)/2)} & n \text{ odd},\\[4pt] \dfrac{x_{(n/2)} + x_{(n/2+1)}}{2} & n \text{ even}.\end{cases}$$
**Step:** Sort the lifetimes: $37, 38, 39, 40, 41, 43, 44, 45$.
**Step:** With $n = 8$, an even number, the median is the mean of the two middle values, in positions $4$ and $5$. Those are $40$ and $41$.
**Step:** $\dfrac{40 + 41}{2} = 40.5$ hours. The median is not one of the batteries' lifetimes, which is normal when $n$ is even and the two middle values differ.

---

:: id=median-and-mode-07 kp=median-and-mode d=3 section=median-and-mode-sec2
? Ten tensile tests give breaking strengths, in kN, of

$$52, \quad 47, \quad 55, \quad 49, \quad 51, \quad 47, \quad 58, \quad 53, \quad 50, \quad 56.$$

Find the median strength.

**Answer:** 51.5

**Solution:**
**Step:** Recall the median. Sort the $n$ values as $x_{(1)} \le x_{(2)} \le \dots \le x_{(n)}$. If $n$ is odd, the median is the single middle value; if $n$ is even, it is the mean of the two middle values:
$$\text{median} = \begin{cases} x_{((n+1)/2)} & n \text{ odd},\\[4pt] \dfrac{x_{(n/2)} + x_{(n/2+1)}}{2} & n \text{ even}.\end{cases}$$
**Step:** The median comes from the sorted list, so sort all ten values, keeping both $47$'s: $47, 47, 49, 50, 51, 52, 53, 55, 56, 58$. Check that the count is still $10$.
**Step:** With $n = 10$ the list splits into two halves of five, and the median is the mean of the values in positions $5$ and $6$.
**Step:** Those values are $51$ and $52$, so the median is $\dfrac{51 + 52}{2} = 51.5$ kN.
**Step:** Sense check: five values are at or below $51$ and five are at or above $52$, so $51.5$ lies between the two halves.

---

:: id=median-and-mode-08 kp=median-and-mode d=4 section=median-and-mode-sec2
? A temperature sensor's drift from its nominal output, in $^\circ$C, is recorded thirteen times:

$$-0.4, \quad 1.2, \quad 0.3, \quad -1.1, \quad 0.8, \quad 0.3, \quad -0.6, \quad 1.5, \quad -0.2, \quad 0.9, \quad -0.9, \quad 0.1, \quad 0.6.$$

Find the median drift.

**Answer:** 0.3

**Solution:**
**Step:** Recall the median. Sort the $n$ values as $x_{(1)} \le x_{(2)} \le \dots \le x_{(n)}$. If $n$ is odd, the median is the single middle value; if $n$ is even, it is the mean of the two middle values:
$$\text{median} = \begin{cases} x_{((n+1)/2)} & n \text{ odd},\\[4pt] \dfrac{x_{(n/2)} + x_{(n/2+1)}}{2} & n \text{ even}.\end{cases}$$
**Step:** Negative numbers sort by size on the number line, so $-1.1$ is the smallest and $-0.2$ is the largest of the negatives. Sorted: $-1.1, -0.9, -0.6, -0.4, -0.2, 0.1, 0.3, 0.3, 0.6, 0.8, 0.9, 1.2, 1.5$.
**Step:** Count to make sure nothing was lost: there are $13$ values, and the list above has $13$.
**Step:** With $n = 13$ the median is in position $\dfrac{13+1}{2} = 7$.
**Step:** The seventh value is $0.3$ (the first of the two $0.3$'s). Six values are below it and six above, so the median drift is $0.3\ ^\circ$C.

---

:: id=median-and-mode-09 kp=median-and-mode d=5 section=median-and-mode-sec2
? Sixteen requests to a service take the following times, in milliseconds:

$$120, \quad 95, \quad 101, \quad 98, \quad 640, \quad 104, \quad 99, \quad 97, \quad 110, \quad 102, \quad 96, \quad 105, \quad 100, \quad 99, \quad 103, \quad 98.$$

Find the median response time.

**Answer:** 100.5

**Solution:**
**Step:** Recall the median. Sort the $n$ values as $x_{(1)} \le x_{(2)} \le \dots \le x_{(n)}$. If $n$ is odd, the median is the single middle value; if $n$ is even, it is the mean of the two middle values:
$$\text{median} = \begin{cases} x_{((n+1)/2)} & n \text{ odd},\\[4pt] \dfrac{x_{(n/2)} + x_{(n/2+1)}}{2} & n \text{ even}.\end{cases}$$
**Step:** Sort all sixteen times, keeping repeats ($98$ twice, $99$ twice): $95, 96, 97, 98, 98, 99, 99, 100, 101, 102, 103, 104, 105, 110, 120, 640$.
**Step:** There are $n = 16$ values, so the median is the mean of the values in positions $\dfrac{16}{2} = 8$ and $9$.
**Step:** Position $8$ holds $100$ and position $9$ holds $101$.
**Step:** The median is $\dfrac{100 + 101}{2} = 100.5$ ms.
**Step:** The slow request at $640$ ms does not affect the median at all: it would give the same answer if that request took $64\,000$ ms. The mean of these times is about $135$ ms, pulled up by that one request, so the median describes a typical request far better.

---

:: id=median-and-mode-21 kp=median-and-mode d=1 section=median-and-mode-sec1
? Find the median of the data set:

$$9, \quad 4, \quad 7, \quad 12, \quad 5$$

**Answer:** 7

**Solution:**
**Step:** Recall the median. Sort the $n$ values as $x_{(1)} \le x_{(2)} \le \dots \le x_{(n)}$. If $n$ is odd, the median is the single middle value; if $n$ is even, it is the mean of the two middle values:
$$\text{median} = \begin{cases} x_{((n+1)/2)} & n \text{ odd},\\[4pt] \dfrac{x_{(n/2)} + x_{(n/2+1)}}{2} & n \text{ even}.\end{cases}$$
**Step:** The median is the middle of the sorted list, so sort first: $4, 5, 7, 9, 12$.
**Step:** There are $n = 5$ values, an odd number, so the single middle value is in position $\dfrac{5+1}{2} = 3$.
**Step:** The third value is $7$, so the median is $7$. Two values lie below it and two above.

---

:: id=median-and-mode-22 kp=median-and-mode d=2 section=median-and-mode-sec1
? A weather station records the rainfall, in millimetres, on each of seven days:

$$3, \quad 0, \quad 5, \quad 0, \quad 2, \quad 8, \quad 0$$

Find the median daily rainfall.

**Answer:** 2

**Solution:**
**Step:** Recall the median. Sort the $n$ values as $x_{(1)} \le x_{(2)} \le \dots \le x_{(n)}$. If $n$ is odd, the median is the single middle value; if $n$ is even, it is the mean of the two middle values:
$$\text{median} = \begin{cases} x_{((n+1)/2)} & n \text{ odd},\\[4pt] \dfrac{x_{(n/2)} + x_{(n/2+1)}}{2} & n \text{ even}.\end{cases}$$
**Step:** Sort the seven readings, keeping all three dry days: $0, 0, 0, 2, 3, 5, 8$. A reading of $0$ is a real observation, so it stays in the list like any other value.
**Step:** With $n = 7$ the middle is position $\dfrac{7+1}{2} = 4$.
**Step:** The fourth value is $2$, so the median rainfall is $2$ mm. Three days had less rain or the same, and three had more or the same.

---

:: id=median-and-mode-23 kp=median-and-mode d=3 section=median-and-mode-sec1
? Eleven machined shafts are measured, and their deviations from the target length, in micrometres, are

$$14, \quad 9, \quad 17, \quad 9, \quad 12, \quad 20, \quad 15, \quad 11, \quad 9, \quad 18, \quad 13.$$

Find the median deviation.

**Answer:** 13

**Solution:**
**Step:** Recall the median. Sort the $n$ values as $x_{(1)} \le x_{(2)} \le \dots \le x_{(n)}$. If $n$ is odd, the median is the single middle value; if $n$ is even, it is the mean of the two middle values:
$$\text{median} = \begin{cases} x_{((n+1)/2)} & n \text{ odd},\\[4pt] \dfrac{x_{(n/2)} + x_{(n/2+1)}}{2} & n \text{ even}.\end{cases}$$
**Step:** Sort all eleven values, keeping the three $9$'s: $9, 9, 9, 11, 12, 13, 14, 15, 17, 18, 20$. Count them to be sure nothing was lost: there are still $11$.
**Step:** With $n = 11$, an odd number, the median is in position $\dfrac{11+1}{2} = 6$.
**Step:** Counting along, the three $9$'s fill positions $1$ to $3$, then $11$, $12$ and $13$ fill positions $4$, $5$ and $6$. The sixth value is $13$.
**Step:** So the median deviation is $13$ µm, with five values below it and five above. Had we written $9$ only once, the sixth value would have been $15$, which is wrong.

---

:: id=median-and-mode-24 kp=median-and-mode d=4 section=median-and-mode-sec1
? A pressure gauge's error, in kilopascals, is recorded on nine checks:

$$-2.5, \quad 1.8, \quad -0.7, \quad 3.2, \quad 0.4, \quad -1.6, \quad 2.1, \quad -0.3, \quad 0.9.$$

Find the median error.

**Answer:** 0.4

**Solution:**
**Step:** Recall the median. Sort the $n$ values as $x_{(1)} \le x_{(2)} \le \dots \le x_{(n)}$. If $n$ is odd, the median is the single middle value; if $n$ is even, it is the mean of the two middle values:
$$\text{median} = \begin{cases} x_{((n+1)/2)} & n \text{ odd},\\[4pt] \dfrac{x_{(n/2)} + x_{(n/2+1)}}{2} & n \text{ even}.\end{cases}$$
**Step:** Negative values sort by where they sit on the number line, so the most negative comes first: $-2.5$ is smaller than $-1.6$, which is smaller than $-0.7$, and so on.
**Step:** The sorted list is $-2.5, -1.6, -0.7, -0.3, 0.4, 0.9, 1.8, 2.1, 3.2$, which still has $9$ values.
**Step:** With $n = 9$ the median is in position $\dfrac{9+1}{2} = 5$.
**Step:** The fifth value is $0.4$, so the median error is $0.4$ kPa. Four errors are below it and four above.

---

:: id=median-and-mode-25 kp=median-and-mode d=3 section=median-and-mode-sec1
? A shop records what it paid for a replacement part on seven orders, in dollars:

$$15, \quad 12, \quad 15, \quad 18, \quad 15, \quad 20, \quad 13.$$

Find the median price paid.

**Answer:** 15

**Solution:**
**Step:** Recall the median. Sort the $n$ values as $x_{(1)} \le x_{(2)} \le \dots \le x_{(n)}$. If $n$ is odd, the median is the single middle value; if $n$ is even, it is the mean of the two middle values:
$$\text{median} = \begin{cases} x_{((n+1)/2)} & n \text{ odd},\\[4pt] \dfrac{x_{(n/2)} + x_{(n/2+1)}}{2} & n \text{ even}.\end{cases}$$
**Step:** Sort the seven prices, keeping all three orders at $\$15$: $12, 13, 15, 15, 15, 18, 20$.
**Step:** With $n = 7$ the middle is position $\dfrac{7+1}{2} = 4$.
**Step:** The fourth value is $15$, so the median price is $\$15$. It happens to be a repeated value, which is fine: the median is whatever value lands in the middle position.

---

:: id=median-and-mode-26 kp=median-and-mode d=1 section=median-and-mode-sec2
? Find the median of the data set:

$$3, \quad 8, \quad 5, \quad 10$$

**Answer:** 6.5

**Solution:**
**Step:** Recall the median. Sort the $n$ values as $x_{(1)} \le x_{(2)} \le \dots \le x_{(n)}$. If $n$ is odd, the median is the single middle value; if $n$ is even, it is the mean of the two middle values:
$$\text{median} = \begin{cases} x_{((n+1)/2)} & n \text{ odd},\\[4pt] \dfrac{x_{(n/2)} + x_{(n/2+1)}}{2} & n \text{ even}.\end{cases}$$
**Step:** Sort the data: $3, 5, 8, 10$.
**Step:** There are $n = 4$ values, an even number, so the two middle values are in positions $2$ and $3$: they are $5$ and $8$.
**Step:** The median is their mean: $\dfrac{5 + 8}{2} = 6.5$. It is not one of the data values, which is normal when $n$ is even.

---

:: id=median-and-mode-27 kp=median-and-mode d=2 section=median-and-mode-sec2
? Find the median of the data set:

$$2, \quad 7, \quad 7, \quad 4, \quad 9, \quad 4$$

**Answer:** 5.5

**Solution:**
**Step:** Recall the median. Sort the $n$ values as $x_{(1)} \le x_{(2)} \le \dots \le x_{(n)}$. If $n$ is odd, the median is the single middle value; if $n$ is even, it is the mean of the two middle values:
$$\text{median} = \begin{cases} x_{((n+1)/2)} & n \text{ odd},\\[4pt] \dfrac{x_{(n/2)} + x_{(n/2+1)}}{2} & n \text{ even}.\end{cases}$$
**Step:** Sort, keeping both $4$'s and both $7$'s: $2, 4, 4, 7, 7, 9$.
**Step:** With $n = 6$ the two middle values are in positions $3$ and $4$: they are $4$ and $7$.
**Step:** The median is $\dfrac{4 + 7}{2} = 5.5$. If we had dropped the repeats and used $2, 4, 7, 9$, we would still get $5.5$ here by luck, but in general repeats must stay in.

---

:: id=median-and-mode-28 kp=median-and-mode d=3 section=median-and-mode-sec2
? Twelve delivery vans are timed on the same route, in minutes:

$$23, \quad 19, \quad 27, \quad 19, \quad 31, \quad 25, \quad 22, \quad 28, \quad 19, \quad 24, \quad 30, \quad 26.$$

Find the median time.

**Answer:** 24.5

**Solution:**
**Step:** Recall the median. Sort the $n$ values as $x_{(1)} \le x_{(2)} \le \dots \le x_{(n)}$. If $n$ is odd, the median is the single middle value; if $n$ is even, it is the mean of the two middle values:
$$\text{median} = \begin{cases} x_{((n+1)/2)} & n \text{ odd},\\[4pt] \dfrac{x_{(n/2)} + x_{(n/2+1)}}{2} & n \text{ even}.\end{cases}$$
**Step:** Sort all twelve times, keeping the three $19$'s: $19, 19, 19, 22, 23, 24, 25, 26, 27, 28, 30, 31$. The list still has $12$ values.
**Step:** With $n = 12$ the list splits into two halves of six, so the median is the mean of the values in positions $6$ and $7$.
**Step:** Position $6$ holds $24$ and position $7$ holds $25$.
**Step:** The median is $\dfrac{24 + 25}{2} = 24.5$ minutes: half the vans took less time than this, and half took more.

---

:: id=median-and-mode-29 kp=median-and-mode d=4 section=median-and-mode-sec2
? Fourteen cables are tested, and the voltage drop along each, in volts, is

$$2.4, \quad 3.1, \quad 2.8, \quad 2.4, \quad 3.6, \quad 2.9, \quad 3.3, \quad 2.7, \quad 3.0, \quad 2.4, \quad 3.8, \quad 2.6, \quad 3.1, \quad 2.9.$$

Find the median voltage drop.

**Answer:** 2.9

**Solution:**
**Step:** Recall the median. Sort the $n$ values as $x_{(1)} \le x_{(2)} \le \dots \le x_{(n)}$. If $n$ is odd, the median is the single middle value; if $n$ is even, it is the mean of the two middle values:
$$\text{median} = \begin{cases} x_{((n+1)/2)} & n \text{ odd},\\[4pt] \dfrac{x_{(n/2)} + x_{(n/2+1)}}{2} & n \text{ even}.\end{cases}$$
**Step:** Sort all fourteen values, keeping every repeat ($2.4$ three times, $2.9$ twice, $3.1$ twice): $2.4, 2.4, 2.4, 2.6, 2.7, 2.8, 2.9, 2.9, 3.0, 3.1, 3.1, 3.3, 3.6, 3.8$.
**Step:** Count the sorted list: it has $14$ values, matching the data. With $n = 14$ the median is the mean of the values in positions $7$ and $8$.
**Step:** Both of those positions hold $2.9$, the two copies of that reading.
**Step:** So the median is $\dfrac{2.9 + 2.9}{2} = 2.9$ V. When the two middle values are equal, the median is simply that value.

---

:: id=median-and-mode-30 kp=median-and-mode d=5 section=median-and-mode-sec2
? Eighteen batteries are tested, and their run times, in hours, are

$$41, \quad 38, \quad 45, \quad 39, \quad 52, \quad 40, \quad 43, \quad 38, \quad 47, \quad 44, \quad 39, \quad 42, \quad 210, \quad 46, \quad 40, \quad 41, \quad 48, \quad 37.$$

One battery was mislabelled and is a much larger model. Find the median run time.

**Answer:** 41.5

**Solution:**
**Step:** Recall the median. Sort the $n$ values as $x_{(1)} \le x_{(2)} \le \dots \le x_{(n)}$. If $n$ is odd, the median is the single middle value; if $n$ is even, it is the mean of the two middle values:
$$\text{median} = \begin{cases} x_{((n+1)/2)} & n \text{ odd},\\[4pt] \dfrac{x_{(n/2)} + x_{(n/2+1)}}{2} & n \text{ even}.\end{cases}$$
**Step:** Sort all eighteen times, keeping the repeats ($38$, $39$, $40$ and $41$ each appear twice): $37, 38, 38, 39, 39, 40, 40, 41, 41, 42, 43, 44, 45, 46, 47, 48, 52, 210$.
**Step:** Count the sorted list against the data: it has $18$ values. The mislabelled battery stays in, because it is part of the data set we were given.
**Step:** With $n = 18$ the median is the mean of the values in positions $9$ and $10$. Position $9$ holds $41$ (the second $41$) and position $10$ holds $42$.
**Step:** The median is $\dfrac{41 + 42}{2} = 41.5$ hours.
**Step:** The $210$-hour battery only takes the last place in the list, so it has no effect on the middle. The mean of these times is about $52$ hours, pulled up by that one battery, while the median stays with the typical units.

---

:: id=median-and-mode-31 kp=median-and-mode d=2 section=median-and-mode-sec2
? Six parcels are weighed, in kilograms:

$$1.2, \quad 0.8, \quad 1.5, \quad 1.1, \quad 0.9, \quad 1.4$$

Find the median weight.

**Answer:** 1.15

**Solution:**
**Step:** Recall the median. Sort the $n$ values as $x_{(1)} \le x_{(2)} \le \dots \le x_{(n)}$. If $n$ is odd, the median is the single middle value; if $n$ is even, it is the mean of the two middle values:
$$\text{median} = \begin{cases} x_{((n+1)/2)} & n \text{ odd},\\[4pt] \dfrac{x_{(n/2)} + x_{(n/2+1)}}{2} & n \text{ even}.\end{cases}$$
**Step:** Sort the weights: $0.8, 0.9, 1.1, 1.2, 1.4, 1.5$.
**Step:** With $n = 6$ the two middle values are in positions $3$ and $4$: they are $1.1$ and $1.2$.
**Step:** The median is $\dfrac{1.1 + 1.2}{2} = \dfrac{2.3}{2} = 1.15$ kg, which lies between the two middle parcels.

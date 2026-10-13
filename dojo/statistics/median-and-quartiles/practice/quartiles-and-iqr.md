:: id=quartiles-and-iqr-01 kp=quartiles-and-iqr d=1 section=quartiles-and-iqr-sec1
? The data set $8, 3, 8, 5, 1, 6, 3$ is arranged from smallest to largest. What value is in the fourth position?

**Answer:** 5

**Solution:**
**Step:** Recall what "arranged in order" means: the $n$ values are written as $x_{(1)} \le x_{(2)} \le \dots \le x_{(n)}$, so $x_{(k)}$ is the $k$th smallest value, and a repeated value takes one position for every time it occurs.
**Step:** Arrange the data in order, keeping every repeat: $1, 3, 3, 5, 6, 8, 8$. Both $3$'s and both $8$'s stay, so the list still has $7$ values.
**Step:** Count along from the left: first $1$, second $3$, third $3$, fourth $5$.
**Step:** The value in the fourth position is $5$.

---

:: id=quartiles-and-iqr-02 kp=quartiles-and-iqr d=1 section=quartiles-and-iqr-sec1
? The data set $15, 22, 9, 22, 18, 9$ is arranged from smallest to largest. What value is in the fifth position?

**Answer:** 22

**Solution:**
**Step:** Recall what "arranged in order" means: the $n$ values are written as $x_{(1)} \le x_{(2)} \le \dots \le x_{(n)}$, so $x_{(k)}$ is the $k$th smallest value, and a repeated value takes one position for every time it occurs.
**Step:** Arrange in order, keeping repeats: $9, 9, 15, 18, 22, 22$. There are $6$ values, as in the original.
**Step:** Count along: first $9$, second $9$, third $15$, fourth $18$, fifth $22$.
**Step:** The fifth value is $22$. The sixth is also $22$, because repeated values take up separate places.

---

:: id=quartiles-and-iqr-03 kp=quartiles-and-iqr d=2 section=quartiles-and-iqr-sec1
? Seven bearing diameters, in millimetres, are $20, 13, 17, 13, 8, 20, 17$. Arrange them from smallest to largest. What values are in the third and sixth positions?

**Input:** Third position:
**Answer:** 13
**Input:** Sixth position:
**Answer:** 20

**Solution:**
**Step:** Recall what "arranged in order" means: the $n$ values are written as $x_{(1)} \le x_{(2)} \le \dots \le x_{(n)}$, so $x_{(k)}$ is the $k$th smallest value, and a repeated value takes one position for every time it occurs.
**Step:** Arrange the diameters in order. Repeats stay in as many times as they occur: $8, 13, 13, 17, 17, 20, 20$. The list has $7$ values, so nothing was lost.
**Step:** Counting from the left, the first value is $8$, the second is $13$ and the third is $13$ (the second copy of $13$).
**Step:** Continuing, the fourth and fifth are $17, 17$, the sixth is $20$ and the seventh is $20$. So the third value is $13$ and the sixth value is $20$.

---

:: id=quartiles-and-iqr-04 kp=quartiles-and-iqr d=1 section=quartiles-and-iqr-sec2
? What is the range of the data set?

$$21, \quad 8, \quad 30, \quad 12, \quad 17, \quad 5$$

**Answer:** 25

**Solution:**
**Step:** The range is the largest value minus the smallest: $\text{range} = \max - \min$.
**Step:** Scanning the list, the largest value is $30$ and the smallest is $5$. There is no need to sort the whole list for this.
**Step:** Subtract the smallest from the largest: $\text{range} = 30 - 5 = 25$.

---

:: id=quartiles-and-iqr-05 kp=quartiles-and-iqr d=2 section=quartiles-and-iqr-sec2
? The maximum temperature inside a cabinet, in $^\circ$C, over seven days was

$$31, \quad 28, \quad 35, \quad 26, \quad 33, \quad 29, \quad 30.$$

Find the range of these temperatures.

**Answer:** 9

**Solution:**
**Step:** Recall the range:
$$\text{range} = \max - \min,$$
the largest value minus the smallest.
**Step:** The range measures the total span of the data, so we need the two extremes: the hottest and the coldest day.
**Step:** The largest value is $35$ and the smallest is $26$.
**Step:** $\text{range} = 35 - 26 = 9$ $^\circ$C. Every day's maximum falls within a $9$-degree band.

---

:: id=quartiles-and-iqr-06 kp=quartiles-and-iqr d=2 section=quartiles-and-iqr-sec2
? Six ambient temperatures, in $^\circ$C, are

$$-7, \quad 3, \quad -2, \quad 8, \quad -5, \quad 0.$$

Find the range.

**Answer:** 15

**Solution:**
**Step:** The range is $\max - \min$. On the number line, $-7$ lies furthest left, so it is the smallest value, and $8$ is the largest.
**Step:** Substitute: $\text{range} = 8 - (-7)$.
**Step:** Subtracting a negative number adds its size: $8 + 7 = 15$ $^\circ$C. The span runs from $-7$ up through $0$ to $8$, which is $7 + 8 = 15$ units, confirming the answer.

---

:: id=quartiles-and-iqr-07 kp=quartiles-and-iqr d=1 section=quartiles-and-iqr-sec3
? Find the third quartile $Q_3$ of the ordered data set

$$2, \quad 6, \quad 9, \quad 14, \quad 18, \quad 23, \quad 27.$$

**Answer:** 23

**Solution:**
**Step:** Recall how the quartiles are found. The median $Q_2$ splits the ordered data into a lower half and an upper half. Then $Q_1$ is the median of the lower half and $Q_3$ is the median of the upper half. If $n$ is odd, the median itself belongs to neither half.
**Step:** There are $n = 7$ values, an odd number, so the median is the single middle value, the fourth: $14$. For an odd count we leave the median out of both halves.
**Step:** The upper half is what lies above the median: $18, 23, 27$.
**Step:** $Q_3$ is the median of the upper half. It has three values, so the middle one is $23$. Thus $Q_3 = 23$.

---

:: id=quartiles-and-iqr-08 kp=quartiles-and-iqr d=2 section=quartiles-and-iqr-sec4
? Find the first and third quartiles of the ordered data set

$$4, \quad 6, \quad 9, \quad 13, \quad 15, \quad 20, \quad 22, \quad 29.$$

**Input:** $Q_1 =$
**Answer:** 7.5
**Input:** $Q_3 =$
**Answer:** 21

**Solution:**
**Step:** Recall how the quartiles are found. The median $Q_2$ splits the ordered data into a lower half and an upper half. Then $Q_1$ is the median of the lower half and $Q_3$ is the median of the upper half. If $n$ is odd, the median itself belongs to neither half.
**Step:** With $n = 8$ the median falls between the fourth and fifth values, so the data split exactly in half and nothing is left out. The lower half is $4, 6, 9, 13$ and the upper half is $15, 20, 22, 29$.
**Step:** $Q_1$ is the median of the lower half. It has four values, so average the middle two: $Q_1 = \dfrac{6 + 9}{2} = 7.5$.
**Step:** $Q_3$ is the median of the upper half. Average its middle two: $Q_3 = \dfrac{20 + 22}{2} = 21$.

---

:: id=quartiles-and-iqr-09 kp=quartiles-and-iqr d=2 section=quartiles-and-iqr-sec4
? Find the first and third quartiles of the ordered data set

$$3, \quad 5, \quad 8, \quad 11, \quad 14, \quad 16, \quad 19, \quad 23, \quad 27.$$

**Input:** $Q_1 =$
**Answer:** 6.5
**Input:** $Q_3 =$
**Answer:** 21

**Solution:**
**Step:** Recall how the quartiles are found. The median $Q_2$ splits the ordered data into a lower half and an upper half. Then $Q_1$ is the median of the lower half and $Q_3$ is the median of the upper half. If $n$ is odd, the median itself belongs to neither half.
**Step:** There are $n = 9$ values, so the median is the fifth, $14$. Because $n$ is odd it belongs to neither half, and each half has $4$ values: $3, 5, 8, 11$ and $16, 19, 23, 27$.
**Step:** $Q_1$ is the median of the lower half, so we average its middle pair: $Q_1 = \dfrac{5 + 8}{2} = 6.5$.
**Step:** $Q_3$ is the median of the upper half: $Q_3 = \dfrac{19 + 23}{2} = 21$.

---

:: id=quartiles-and-iqr-10 kp=quartiles-and-iqr d=3 section=quartiles-and-iqr-sec4
? Nine fan speeds, in hundreds of rpm, are

$$17, \quad 29, \quad 9, \quad 22, \quad 13, \quad 35, \quad 25, \quad 19, \quad 31.$$

Find the first and third quartiles.

**Input:** $Q_1 =$
**Answer:** 15
**Input:** $Q_3 =$
**Answer:** 30

**Solution:**
**Step:** Recall how the quartiles are found. The median $Q_2$ splits the ordered data into a lower half and an upper half. Then $Q_1$ is the median of the lower half and $Q_3$ is the median of the upper half. If $n$ is odd, the median itself belongs to neither half.
**Step:** Quartiles need a sorted list, and these values are not sorted: $9, 13, 17, 19, 22, 25, 29, 31, 35$.
**Step:** With $n = 9$ the median is the fifth value, $22$. It is left out of both halves, so the halves are $9, 13, 17, 19$ and $25, 29, 31, 35$.
**Step:** $Q_1$ is the median of the lower half, the mean of its middle pair: $Q_1 = \dfrac{13 + 17}{2} = 15$.
**Step:** $Q_3$ is the median of the upper half: $Q_3 = \dfrac{29 + 31}{2} = 30$.

---

:: id=quartiles-and-iqr-11 kp=quartiles-and-iqr d=3 section=quartiles-and-iqr-sec4
? Ten leak-test pressures, in kPa, are

$$58, \quad 44, \quad 61, \quad 49, \quad 53, \quad 47, \quad 66, \quad 52, \quad 57, \quad 50.$$

Find the first and third quartiles.

**Input:** $Q_1 =$
**Answer:** 49
**Input:** $Q_3 =$
**Answer:** 58

**Solution:**
**Step:** Recall how the quartiles are found. The median $Q_2$ splits the ordered data into a lower half and an upper half. Then $Q_1$ is the median of the lower half and $Q_3$ is the median of the upper half. If $n$ is odd, the median itself belongs to neither half.
**Step:** Sort first: $44, 47, 49, 50, 52, 53, 57, 58, 61, 66$.
**Step:** With $n = 10$ the split falls between the fifth and sixth values ($52$ and $53$), so the median is $52.5$, but we do not need it beyond locating the split. The halves have five values each: $44, 47, 49, 50, 52$ and $53, 57, 58, 61, 66$.
**Step:** Five is odd, so each half's median is its middle (third) value. The lower half gives $Q_1 = 49$.
**Step:** The upper half gives $Q_3 = 58$.

---

:: id=quartiles-and-iqr-12 kp=quartiles-and-iqr d=1 section=quartiles-and-iqr-sec3
? Find the first quartile $Q_1$ of the ordered data set

$$4, \quad 6, \quad 9, \quad 12, \quad 15, \quad 19, \quad 24.$$

**Answer:** 6

**Solution:**
**Step:** Recall how the quartiles are found. The median $Q_2$ splits the ordered data into a lower half and an upper half. Then $Q_1$ is the median of the lower half and $Q_3$ is the median of the upper half. If $n$ is odd, the median itself belongs to neither half.
**Step:** There are $n = 7$ values, so the median is the fourth value, $12$. Since $n$ is odd, leave it out.
**Step:** The lower half is the three values below the median: $4, 6, 9$.
**Step:** $Q_1$ is the median of the lower half. With three values, that is the middle one, so $Q_1 = 6$.

---

:: id=quartiles-and-iqr-13 kp=quartiles-and-iqr d=3 section=quartiles-and-iqr-sec4
? Consider the ordered data set

$$1, \quad 3, \quad 6, \quad 8, \quad 11, \quad 13, \quad 16, \quad 20.$$

Find the first quartile $Q_1$ and the third quartile $Q_3$.

**Input:** $Q_1 =$
**Answer:** 4.5
**Input:** $Q_3 =$
**Answer:** 14.5

**Solution:**
**Step:** Recall how the quartiles are found. The median $Q_2$ splits the ordered data into a lower half and an upper half. Then $Q_1$ is the median of the lower half and $Q_3$ is the median of the upper half. If $n$ is odd, the median itself belongs to neither half.
**Step:** There are $n = 8$ values, so the data divide evenly into a lower half $1, 3, 6, 8$ and an upper half $11, 13, 16, 20$.
**Step:** $Q_1$ is the median of the lower half. Its middle pair is $3$ and $6$, so $Q_1 = \dfrac{3 + 6}{2} = 4.5$.
**Step:** $Q_3$ is the median of the upper half. Its middle pair is $13$ and $16$, so $Q_3 = \dfrac{13 + 16}{2} = 14.5$.
**Step:** Sense check: $4.5$ sits between $3$ and $6$ in the lower half, and $14.5$ between $13$ and $16$ in the upper half, and $Q_1 < \text{median} < Q_3$ with the median at $9.5$.

---

:: id=quartiles-and-iqr-14 kp=quartiles-and-iqr d=1 section=quartiles-and-iqr-sec5
? A data set has first quartile $Q_1 = 22$ and third quartile $Q_3 = 37$. What is the interquartile range?

**Answer:** 15

**Solution:**
**Step:** The interquartile range is the width of the middle half of the data: $\text{IQR} = Q_3 - Q_1$.
**Step:** The two quartiles are given, so there is no need to touch the data. Substitute them: $\text{IQR} = 37 - 22$.
**Step:** $\text{IQR} = 15$. The middle half of the observations spans $15$ units.

---

:: id=quartiles-and-iqr-15 kp=quartiles-and-iqr d=2 section=quartiles-and-iqr-sec5
? Find the interquartile range of the ordered data set

$$5, \quad 8, \quad 11, \quad 15, \quad 18, \quad 24, \quad 26, \quad 31.$$

**Answer:** 15.5

**Solution:**
**Step:** The IQR is $Q_3 - Q_1$, so we need both quartiles. With $n = 8$ the halves are $5, 8, 11, 15$ and $18, 24, 26, 31$.
**Step:** The lower half has four values, so $Q_1 = \dfrac{8 + 11}{2} = 9.5$.
**Step:** The upper half also has four values, so $Q_3 = \dfrac{24 + 26}{2} = 25$.
**Step:** $\text{IQR} = 25 - 9.5 = 15.5$.

---

:: id=quartiles-and-iqr-16 kp=quartiles-and-iqr d=4 section=quartiles-and-iqr-sec5
? Twelve film-thickness measurements, in micrometres, are

$$4.2, \quad 3.8, \quad 5.1, \quad 4.6, \quad 3.9, \quad 4.4, \quad 5.0, \quad 4.8, \quad 4.1, \quad 5.3, \quad 4.5, \quad 3.7.$$

Find the interquartile range.

**Answer:** 0.9
**Tolerance:** 0.0001

**Solution:**
**Step:** Recall the interquartile range, built from the quartiles ($Q_1$ is the median of the lower half, $Q_3$ the median of the upper half):
$$\text{IQR} = Q_3 - Q_1.$$
**Step:** The data are unsorted, so sort them first, comparing decimals digit by digit: $3.7, 3.8, 3.9, 4.1, 4.2, 4.4, 4.5, 4.6, 4.8, 5.0, 5.1, 5.3$.
**Step:** With $n = 12$ the data split evenly: the lower half is $3.7, 3.8, 3.9, 4.1, 4.2, 4.4$ and the upper half is $4.5, 4.6, 4.8, 5.0, 5.1, 5.3$.
**Step:** Each half has six values, so its median is the mean of its third and fourth values. For the lower half, $Q_1 = \dfrac{3.9 + 4.1}{2} = 4.0$.
**Step:** For the upper half, $Q_3 = \dfrac{4.8 + 5.0}{2} = 4.9$.
**Step:** $\text{IQR} = 4.9 - 4.0 = 0.9$ $\mu$m. The middle half of the measurements spans $0.9$ $\mu$m.

---

:: id=quartiles-and-iqr-17 kp=quartiles-and-iqr d=5 section=quartiles-and-iqr-sec5
? Fifteen delivery times, in minutes, are

$$72, \quad 65, \quad 80, \quad 68, \quad 71, \quad 95, \quad 66, \quad 74, \quad 69, \quad 77, \quad 70, \quad 67, \quad 73, \quad 64, \quad 75.$$

Find the interquartile range.

**Answer:** 8

**Solution:**
**Step:** Recall the interquartile range, built from the quartiles ($Q_1$ is the median of the lower half, $Q_3$ the median of the upper half):
$$\text{IQR} = Q_3 - Q_1.$$
**Step:** Sort the fifteen values: $64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 77, 80, 95$. Count them to confirm there are $15$.
**Step:** With $n = 15$ the median is the eighth value, $71$. It is left out of both halves, leaving seven values in each: the lower half $64, 65, 66, 67, 68, 69, 70$ and the upper half $72, 73, 74, 75, 77, 80, 95$.
**Step:** Seven is odd, so each half's median is its fourth value. The lower half gives $Q_1 = 67$.
**Step:** The upper half gives $Q_3 = 75$.
**Step:** $\text{IQR} = 75 - 67 = 8$ minutes.
**Step:** The late delivery at $95$ minutes does not affect the answer. The range is $95 - 64 = 31$, nearly four times the IQR, which is why the IQR is the better description of how much a typical delivery varies.

---

:: id=quartiles-and-iqr-18 kp=quartiles-and-iqr d=3 section=quartiles-and-iqr-sec6
? For the ordered data set $6, 9, 12, 15, 18, 22, 27, 35$, a value of $8$ is observed. Which statement best describes where it lies relative to the quartiles?

1. In the lowest quarter, below the first quartile $Q_1$.
2. Between the first quartile $Q_1$ and the median $Q_2$.
3. Between the median $Q_2$ and the third quartile $Q_3$.
4. In the highest quarter, above the third quartile $Q_3$.
5. Exactly at the median $Q_2$.

**Correct:** 1

**Solution:**
**Step:** Recall what the quartiles mean. $Q_1$, $Q_2$ and $Q_3$ cut the ordered data into four parts, each holding about a quarter of the values: below $Q_1$, between $Q_1$ and $Q_2$, between $Q_2$ and $Q_3$, and above $Q_3$.
**Step:** To place a value, find the quartiles first. With $n = 8$ the data split into the halves $6, 9, 12, 15$ and $18, 22, 27, 35$.
**Step:** The median is $Q_2 = \dfrac{15 + 18}{2} = 16.5$. The lower half gives $Q_1 = \dfrac{9 + 12}{2} = 10.5$, and the upper half gives $Q_3 = \dfrac{22 + 27}{2} = 24.5$.
**Step:** Compare the value with the cuts in order: $8 < 10.5 = Q_1$, so $8$ lies below the first quartile, in the lowest quarter of the distribution.
**Step:** Options 2, 3 and 4 would need $8$ to be larger than $Q_1$, which it is not, and $8$ is nowhere near the median of $16.5$, so option 5 fails too. The answer is option 1.

---

:: id=quartiles-and-iqr-19 kp=quartiles-and-iqr d=2 section=quartiles-and-iqr-sec6
? A data set has quartiles $Q_1 = 35$, $Q_2 = 48$ and $Q_3 = 60$. A value of $41$ is observed. Which statements are true?

I. The value lies below the median.

II. The value is greater than at least a quarter of the data.

III. The value lies above the third quartile.

1. I only
2. II only
3. I and II only
4. II and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** Recall what the quartiles mean. $Q_1$, $Q_2$ and $Q_3$ cut the ordered data into four parts, each holding about a quarter of the values: below $Q_1$, between $Q_1$ and $Q_2$, between $Q_2$ and $Q_3$, and above $Q_3$.
**Step:** Compare $41$ with the cuts: $35 < 41 < 48$, so it lies between $Q_1$ and the median $Q_2$.
**Step:** Statement I is true: $41 < 48 = Q_2$, so the value is below the median.
**Step:** Statement II is true: at least a quarter of the data is at or below $Q_1 = 35$, and $41$ is bigger than $Q_1$, so $41$ is greater than at least a quarter of the data.
**Step:** Statement III is false: $41$ is well below $Q_3 = 60$. Only I and II hold, so the answer is "I and II only".

---

:: id=quartiles-and-iqr-20 kp=quartiles-and-iqr d=1 section=quartiles-and-iqr-sec7
? Consider the ordered data set

$$2, \quad 4, \quad 4, \quad 7, \quad 9, \quad 11, \quad 13, \quad 13, \quad 16, \quad 20.$$

Find the percentile rank of the value $11$, as a whole-number percentage.

**Answer:** 60

**Solution:**
**Step:** Recall the percentile rank of a value:
$$\text{percentile rank} = \frac{\text{number of observations at or below the value}}{n} \times 100\%,$$
where $n$ is the number of observations.
**Step:** The percentile rank is the percentage of observations at or below the value: the count at or below, divided by $n$.
**Step:** The values at or below $11$ are $2, 4, 4, 7, 9, 11$, which is $6$ values. The data set has $n = 10$ values.
**Step:** $\dfrac{6}{10} = 0.60 = 60\%$.

---

:: id=quartiles-and-iqr-21 kp=quartiles-and-iqr d=1 section=quartiles-and-iqr-sec7
? In a lot of $32$ sensors, one sensor's offset is greater than or equal to that of $24$ sensors, counting itself. Find its percentile rank, as a whole-number percentage.

**Answer:** 75

**Solution:**
**Step:** Recall the percentile rank of a value:
$$\text{percentile rank} = \frac{\text{number of observations at or below the value}}{n} \times 100\%,$$
where $n$ is the number of observations.
**Step:** Percentile rank is the share of the group at or below the value. The sensor is at or above $24$ sensors, itself included, so the count at or below is $24$.
**Step:** The lot has $n = 32$ sensors, so the proportion is $\dfrac{24}{32} = \dfrac34$.
**Step:** As a percentage, that is $75\%$. The sensor is at the $75$th percentile of its lot.

---

:: id=quartiles-and-iqr-22 kp=quartiles-and-iqr d=3 section=quartiles-and-iqr-sec7
? Twelve boards have the following numbers of solder defects:

$$8, \quad 5, \quad 8, \quad 12, \quad 3, \quad 5, \quad 9, \quad 5, \quad 14, \quad 8, \quad 6, \quad 10.$$

Find the percentile rank of the value $9$, as a whole-number percentage.

**Answer:** 75

**Solution:**
**Step:** Recall the percentile rank of a value:
$$\text{percentile rank} = \frac{\text{number of observations at or below the value}}{n} \times 100\%,$$
where $n$ is the number of observations.
**Step:** Percentile rank counts every observation at or below the value, repeats included. Sorting makes the count easy: $3, 5, 5, 5, 6, 8, 8, 8, 9, 10, 12, 14$.
**Step:** Counting up to and including $9$: $3, 5, 5, 5, 6, 8, 8, 8, 9$ is $9$ values. The three $5$'s and three $8$'s each count separately.
**Step:** There are $n = 12$ values, so the percentile rank is $\dfrac{9}{12} = 0.75 = 75\%$.
**Step:** Only $10, 12, 14$ are above $9$, and $3$ out of $12$ is $25\%$, which agrees with $100\% - 75\%$.

---

:: id=quartiles-and-iqr-23 kp=quartiles-and-iqr d=1 section=quartiles-and-iqr-sec8
? A cable's tensile strength is at the $90$th percentile of its production batch. Which statement best interprets this?

1. The cable passed $90\%$ of its strength tests.
2. The cable's strength is $90$ units.
3. About $90\%$ of the cables in the batch are stronger than this one.
4. About $90\%$ of the cables in the batch have a strength at or below this cable's.
5. About $10\%$ of the cables in the batch have a strength at or below this cable's.

**Correct:** 4

**Solution:**
**Step:** Recall the meaning of a percentile: the $p$th percentile is the value with about $p\%$ of the data at or below it and about $(100 - p)\%$ above it. It describes position within a group, not a quantity.
**Step:** The $p$th percentile is the value with about $p\%$ of the data at or below it. For $p = 90$, about $90\%$ of the batch is no stronger than this cable.
**Step:** Option 4 says exactly that.
**Step:** The others fail for different reasons. Options 1 and 2 treat the percentile as a score rather than a position. Option 3 reverses the direction, and option 5 is the wrong share, $100\% - 90\%$ being the share *above* the cable, not at or below it.

---

:: id=quartiles-and-iqr-24 kp=quartiles-and-iqr d=2 section=quartiles-and-iqr-sec8
? A battery cell's capacity is at the $60$th percentile for its production batch. Which statements are true?

I. About $60\%$ of the cells in the batch have a capacity at or below this cell's.

II. About $40\%$ of the cells in the batch have a greater capacity than this cell.

III. This cell's capacity is $60\%$ of the rated capacity.

1. I only
2. II only
3. I and II only
4. III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** Recall the meaning of a percentile: the $p$th percentile is the value with about $p\%$ of the data at or below it and about $(100 - p)\%$ above it. It describes position within a group, not a quantity.
**Step:** The definition of the $60$th percentile: about $60\%$ of the data is at or below the value, and the remaining $100\% - 60\% = 40\%$ is above it.
**Step:** Statement I is the definition, so it is true. Statement II follows from it: the other $40\%$ of the batch has greater capacity, so it is true.
**Step:** Statement III confuses position with a score. A percentile says how the cell ranks within the batch; it says nothing about how much of the rated capacity the cell delivers. It is false.
**Step:** I and II are true, so the answer is "I and II only".

---

:: id=quartiles-and-iqr-25 kp=quartiles-and-iqr d=1 section=quartiles-and-iqr-sec9
? Production line A has a yield at the $55$th percentile of its plant's lines. Production line B, at a different plant, has a yield at the $80$th percentile of that plant's lines. Which statement best explains who stands higher relative to their own plant?

1. Line A, because a lower percentile means a better position.
2. Line B, because its percentile is higher: a larger share of its plant's lines have yields at or below it.
3. Line B, because its yield is $80\%$, which is more than A's $55\%$.
4. They are equal, because both are above the median.
5. Nobody can say, because the plants are different.

**Correct:** 2

**Solution:**
**Step:** Recall the meaning of a percentile: the $p$th percentile is the value with about $p\%$ of the data at or below it and about $(100 - p)\%$ above it. It describes position within a group, not a quantity.
**Step:** A percentile is measured against a line's own group. Line A is at or above about $55\%$ of its plant's lines, and line B is at or above about $80\%$ of its plant's lines.
**Step:** Since $80\% > 55\%$, line B beat a larger share of its group, so it stands higher relative to its plant. That is option 2.
**Step:** Option 3 treats the percentile as an actual yield, which it is not. Option 5 misses the point of percentiles: they make groups comparable by looking at position within each group. Option 1 has the direction backwards.

---

:: id=quartiles-and-iqr-26 kp=quartiles-and-iqr d=2 section=quartiles-and-iqr-sec9
? Cell X is at the $40$th percentile of its manufacturing batch for capacity. Cell Y is at the $65$th percentile of a different batch. Which statements are true?

I. Y stands higher relative to its own batch than X does relative to theirs.

II. Y must have a greater raw capacity than X.

III. The comparison is based on position within each batch.

1. I only
2. II and III only
3. I and III only
4. III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** Recall the meaning of a percentile: the $p$th percentile is the value with about $p\%$ of the data at or below it and about $(100 - p)\%$ above it. It describes position within a group, not a quantity.
**Step:** Statement I: Y is at or above about $65\%$ of its batch and X about $40\%$ of theirs. $65 > 40$, so Y stands higher within its batch. True.
**Step:** Statement II: the batches are different, so a higher position says nothing about which raw capacity is bigger. Batch X could be a higher-capacity product altogether. False.
**Step:** Statement III: this is exactly what a percentile compares, the rank within a group rather than the raw value. True.
**Step:** I and III hold, and II does not, so the answer is "I and III only".

---

:: id=quartiles-and-iqr-27 kp=quartiles-and-iqr d=4 section=quartiles-and-iqr-sec7
? Twenty bit-error counts from a link test, one per run, are

$$27, \quad 35, \quad 31, \quad 22, \quad 40, \quad 31, \quad 28, \quad 25, \quad 33, \quad 31, \quad 19, \quad 38, \quad 30, \quad 26, \quad 31, \quad 29, \quad 36, \quad 24, \quad 31, \quad 34.$$

Find the percentile rank of the value $31$, as a whole-number percentage.

**Answer:** 70

**Solution:**
**Step:** Recall the percentile rank of a value:
$$\text{percentile rank} = \frac{\text{number of observations at or below the value}}{n} \times 100\%,$$
where $n$ is the number of observations.
**Step:** The percentile rank is the share of runs at or below $31$, so we need to count those, including every run that equals $31$. Sorting helps: $19, 22, 24, 25, 26, 27, 28, 29, 30, 31, 31, 31, 31, 31, 33, 34, 35, 36, 38, 40$.
**Step:** Check the sorted list has $20$ values: it does.
**Step:** The values at or below $31$ are $19, 22, 24, 25, 26, 27, 28, 29, 30$ (that is $9$ values) plus the five runs equal to $31$. So $9 + 5 = 14$ values are at or below $31$.
**Step:** $\dfrac{14}{20} = 0.70 = 70\%$.
**Step:** If we had counted only the values strictly below $31$ we would have got $9$ and an answer of $45\%$. The "at or below" in the definition is what makes the five tied values count.

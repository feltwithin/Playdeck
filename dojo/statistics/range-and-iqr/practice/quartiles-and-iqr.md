:: id=quartiles-and-iqr-04 kp=quartiles-and-iqr d=1 section=quartiles-and-iqr-sec1
? What is the range of the data set?

$$21, \quad 8, \quad 30, \quad 12, \quad 17, \quad 5$$

**Answer:** 25

**Solution:**
**Step:** The range is the largest value minus the smallest: $\text{range} = \max - \min$.
**Step:** Scanning the list, the largest value is $30$ and the smallest is $5$. There is no need to sort the whole list for this.
**Step:** Subtract the smallest from the largest: $\text{range} = 30 - 5 = 25$.

---

:: id=quartiles-and-iqr-05 kp=quartiles-and-iqr d=2 section=quartiles-and-iqr-sec1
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

:: id=quartiles-and-iqr-06 kp=quartiles-and-iqr d=2 section=quartiles-and-iqr-sec1
? Six ambient temperatures, in $^\circ$C, are

$$-7, \quad 3, \quad -2, \quad 8, \quad -5, \quad 0.$$

Find the range.

**Answer:** 15

**Solution:**
**Step:** The range is $\max - \min$. On the number line, $-7$ lies furthest left, so it is the smallest value, and $8$ is the largest.
**Step:** Substitute: $\text{range} = 8 - (-7)$.
**Step:** Subtracting a negative number adds its size: $8 + 7 = 15$ $^\circ$C. The span runs from $-7$ up through $0$ to $8$, which is $7 + 8 = 15$ units, confirming the answer.

---

:: id=quartiles-and-iqr-07 kp=quartiles-and-iqr d=1 section=quartiles-and-iqr-sec2
? Find the third quartile $Q_3$ of the ordered data set

$$2, \quad 6, \quad 9, \quad 14, \quad 18, \quad 23, \quad 27.$$

**Answer:** 23

**Solution:**
**Step:** Recall how the quartiles are found. The median $Q_2$ splits the ordered data into a lower half and an upper half. Then $Q_1$ is the median of the lower half and $Q_3$ is the median of the upper half. If $n$ is odd, the median itself belongs to neither half.
**Step:** There are $n = 7$ values, an odd number, so the median is the single middle value, the fourth: $14$. For an odd count we leave the median out of both halves.
**Step:** The upper half is what lies above the median: $18, 23, 27$.
**Step:** $Q_3$ is the median of the upper half. It has three values, so the middle one is $23$. Thus $Q_3 = 23$.

---

:: id=quartiles-and-iqr-08 kp=quartiles-and-iqr d=2 section=quartiles-and-iqr-sec3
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

:: id=quartiles-and-iqr-09 kp=quartiles-and-iqr d=2 section=quartiles-and-iqr-sec3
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

:: id=quartiles-and-iqr-10 kp=quartiles-and-iqr d=3 section=quartiles-and-iqr-sec3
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

:: id=quartiles-and-iqr-11 kp=quartiles-and-iqr d=3 section=quartiles-and-iqr-sec3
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

:: id=quartiles-and-iqr-12 kp=quartiles-and-iqr d=1 section=quartiles-and-iqr-sec2
? Find the first quartile $Q_1$ of the ordered data set

$$4, \quad 6, \quad 9, \quad 12, \quad 15, \quad 19, \quad 24.$$

**Answer:** 6

**Solution:**
**Step:** Recall how the quartiles are found. The median $Q_2$ splits the ordered data into a lower half and an upper half. Then $Q_1$ is the median of the lower half and $Q_3$ is the median of the upper half. If $n$ is odd, the median itself belongs to neither half.
**Step:** There are $n = 7$ values, so the median is the fourth value, $12$. Since $n$ is odd, leave it out.
**Step:** The lower half is the three values below the median: $4, 6, 9$.
**Step:** $Q_1$ is the median of the lower half. With three values, that is the middle one, so $Q_1 = 6$.

---

:: id=quartiles-and-iqr-13 kp=quartiles-and-iqr d=3 section=quartiles-and-iqr-sec3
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

:: id=quartiles-and-iqr-14 kp=quartiles-and-iqr d=1 section=quartiles-and-iqr-sec4
? A data set has first quartile $Q_1 = 22$ and third quartile $Q_3 = 37$. What is the interquartile range?

**Answer:** 15

**Solution:**
**Step:** The interquartile range is the width of the middle half of the data: $\text{IQR} = Q_3 - Q_1$.
**Step:** The two quartiles are given, so there is no need to touch the data. Substitute them: $\text{IQR} = 37 - 22$.
**Step:** $\text{IQR} = 15$. The middle half of the observations spans $15$ units.

---

:: id=quartiles-and-iqr-15 kp=quartiles-and-iqr d=2 section=quartiles-and-iqr-sec4
? Find the interquartile range of the ordered data set

$$5, \quad 8, \quad 11, \quad 15, \quad 18, \quad 24, \quad 26, \quad 31.$$

**Answer:** 15.5

**Solution:**
**Step:** The IQR is $Q_3 - Q_1$, so we need both quartiles. With $n = 8$ the halves are $5, 8, 11, 15$ and $18, 24, 26, 31$.
**Step:** The lower half has four values, so $Q_1 = \dfrac{8 + 11}{2} = 9.5$.
**Step:** The upper half also has four values, so $Q_3 = \dfrac{24 + 26}{2} = 25$.
**Step:** $\text{IQR} = 25 - 9.5 = 15.5$.

---

:: id=quartiles-and-iqr-16 kp=quartiles-and-iqr d=4 section=quartiles-and-iqr-sec4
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

:: id=quartiles-and-iqr-17 kp=quartiles-and-iqr d=5 section=quartiles-and-iqr-sec4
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

:: id=range-and-iqr-01 kp=quartiles-and-iqr d=3 section=quartiles-and-iqr-sec1
? A balance is checked against a reference mass eight times, and its errors, in milligrams, are

$$-4.5, \quad 2.0, \quad -1.5, \quad 3.5, \quad 0.5, \quad -3.0, \quad 1.0, \quad 4.0.$$

Find the range of the errors.

**Answer:** 8.5

**Solution:**
**Step:** Recall the range:
$$\text{range} = \max - \min,$$
the largest value minus the smallest.
**Step:** We only need the two extremes. The largest error is $4.0$. The smallest is the most negative one, $-4.5$, because it lies furthest left on the number line.
**Step:** Subtract, taking care with the sign: $\text{range} = 4.0 - (-4.5) = 4.0 + 4.5 = 8.5$.
**Step:** So the errors span $8.5$ mg. A range can never be negative, and here it is larger than either extreme on its own because the data sit on both sides of $0$.

---

:: id=range-and-iqr-02 kp=quartiles-and-iqr d=2 section=quartiles-and-iqr-sec2
? Find the first quartile $Q_1$ of the ordered data set

$$3, \quad 7, \quad 10, \quad 12, \quad 15, \quad 19, \quad 22, \quad 26, \quad 30.$$

**Answer:** 8.5

**Solution:**
**Step:** Recall how the quartiles are found. The median $Q_2$ splits the ordered data into a lower half and an upper half. Then $Q_1$ is the median of the lower half and $Q_3$ is the median of the upper half. If $n$ is odd, the median itself belongs to neither half.
**Step:** There are $n = 9$ values, so the median is the fifth, $15$. Because $n$ is odd, it is left out of both halves.
**Step:** The lower half is what lies below the median: $3, 7, 10, 12$.
**Step:** That half has four values, an even number, so its median is the mean of its two middle values: $Q_1 = \dfrac{7 + 10}{2} = 8.5$.

---

:: id=range-and-iqr-03 kp=quartiles-and-iqr d=3 section=quartiles-and-iqr-sec2
? Eleven welds are tested, and their strengths, in kilonewtons, are

$$34, \quad 21, \quad 45, \quad 28, \quad 39, \quad 25, \quad 50, \quad 31, \quad 42, \quad 19, \quad 36.$$

Find $Q_1$ and $Q_3$.

**Input:** $Q_1 =$
**Answer:** 25
**Input:** $Q_3 =$
**Answer:** 42

**Solution:**
**Step:** Recall how the quartiles are found. The median $Q_2$ splits the ordered data into a lower half and an upper half. Then $Q_1$ is the median of the lower half and $Q_3$ is the median of the upper half. If $n$ is odd, the median itself belongs to neither half.
**Step:** The data are unsorted, so sort them first: $19, 21, 25, 28, 31, 34, 36, 39, 42, 45, 50$. The list still has $11$ values.
**Step:** With $n = 11$ the median is the sixth value, $34$. It is left out, so the lower half is $19, 21, 25, 28, 31$ and the upper half is $36, 39, 42, 45, 50$.
**Step:** Each half has five values, so each median is its third value: $Q_1 = 25$ and $Q_3 = 42$.
**Step:** Check: two values lie below $25$ in the lower half and two above, and the same holds for $42$ in the upper half.

---

:: id=range-and-iqr-04 kp=quartiles-and-iqr d=4 section=quartiles-and-iqr-sec2
? Thirteen samples of a coolant are tested, and their pH values are

$$6.4, \quad 5.8, \quad 7.1, \quad 6.0, \quad 5.5, \quad 6.9, \quad 7.4, \quad 6.2, \quad 5.9, \quad 6.6, \quad 7.0, \quad 6.1, \quad 6.8.$$

Find $Q_1$ and $Q_3$.

**Input:** $Q_1 =$
**Answer:** 5.95
**Input:** $Q_3 =$
**Answer:** 6.95

**Solution:**
**Step:** Recall how the quartiles are found. The median $Q_2$ splits the ordered data into a lower half and an upper half. Then $Q_1$ is the median of the lower half and $Q_3$ is the median of the upper half. If $n$ is odd, the median itself belongs to neither half.
**Step:** Sort the thirteen values, comparing decimals digit by digit: $5.5, 5.8, 5.9, 6.0, 6.1, 6.2, 6.4, 6.6, 6.8, 6.9, 7.0, 7.1, 7.4$. Count them: there are still $13$.
**Step:** With $n = 13$, an odd number, the median is in position $7$: it is $6.4$. Leave it out of both halves.
**Step:** The lower half is $5.5, 5.8, 5.9, 6.0, 6.1, 6.2$. It has six values, so its median is the mean of the third and fourth: $Q_1 = \dfrac{5.9 + 6.0}{2} = 5.95$.
**Step:** The upper half is $6.6, 6.8, 6.9, 7.0, 7.1, 7.4$, and in the same way $Q_3 = \dfrac{6.9 + 7.0}{2} = 6.95$.

---

:: id=range-and-iqr-05 kp=quartiles-and-iqr d=4 section=quartiles-and-iqr-sec3
? Fourteen students' reaction times, in hundredths of a second, are

$$52, \quad 47, \quad 61, \quad 55, \quad 49, \quad 58, \quad 63, \quad 50, \quad 47, \quad 66, \quad 54, \quad 59, \quad 51, \quad 57.$$

Find $Q_1$ and $Q_3$.

**Input:** $Q_1 =$
**Answer:** 50
**Input:** $Q_3 =$
**Answer:** 59

**Solution:**
**Step:** Recall how the quartiles are found. The median $Q_2$ splits the ordered data into a lower half and an upper half. Then $Q_1$ is the median of the lower half and $Q_3$ is the median of the upper half. If $n$ is odd, the median itself belongs to neither half.
**Step:** Sort first, keeping both $47$'s: $47, 47, 49, 50, 51, 52, 54, 55, 57, 58, 59, 61, 63, 66$. The sorted list has $14$ values, matching the data.
**Step:** With $n = 14$, an even number, the split falls between the seventh and eighth values, so nothing is left out. The lower half is $47, 47, 49, 50, 51, 52, 54$ and the upper half is $55, 57, 58, 59, 61, 63, 66$.
**Step:** Each half has seven values, an odd number, so each median is its fourth value. For the lower half that is $Q_1 = 50$.
**Step:** For the upper half it is $Q_3 = 59$. Note that the halves themselves have an odd count even though $n$ is even, so here the quartiles are data values, not averages.

---

:: id=range-and-iqr-06 kp=quartiles-and-iqr d=3 section=quartiles-and-iqr-sec4
? Calculate the interquartile range of the ordered data set

$$8, \quad 11, \quad 15, \quad 17, \quad 20, \quad 24, \quad 29, \quad 33, \quad 38.$$

**Answer:** 18

**Solution:**
**Step:** Recall the interquartile range, built from the quartiles ($Q_1$ is the median of the lower half, $Q_3$ the median of the upper half):
$$\text{IQR} = Q_3 - Q_1.$$
**Step:** With $n = 9$ the median is the fifth value, $20$. Because $n$ is odd, it is left out of both halves: the lower half is $8, 11, 15, 17$ and the upper half is $24, 29, 33, 38$.
**Step:** Each half has four values, so each quartile is the mean of a middle pair: $Q_1 = \dfrac{11 + 15}{2} = 13$ and $Q_3 = \dfrac{29 + 33}{2} = 31$.
**Step:** $\text{IQR} = 31 - 13 = 18$. The middle half of the data spans $18$ units, compared with a range of $38 - 8 = 30$ for the whole data set.

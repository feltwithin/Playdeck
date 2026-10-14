:: id=outlier-fences-01 kp=outlier-fence-rule d=1 section=outlier-fences-sec1
? Seven readings of a sensor output, in millivolts, are

$$8, \quad 11, \quad 9, \quad 10, \quad 12, \quad 95, \quad 7.$$

What is the outlier?

**Answer:** 95

**Solution:**
**Step:** Recall the outlier rule. With $\text{IQR} = Q_3 - Q_1$, the fences are
$$\text{lower fence} = Q_1 - 1.5\,\text{IQR}, \qquad \text{upper fence} = Q_3 + 1.5\,\text{IQR},$$
and a value beyond either fence is an outlier. Here we judge by eye first: an outlier is a value much larger or much smaller than the rest.
**Step:** An outlier is a value much larger or much smaller than the rest. Sort first so the extremes are easy to see: $7, 8, 9, 10, 11, 12, 95$.
**Step:** Six of the values lie within $5$ of each other, between $7$ and $12$, and $95$ is far above all of them.
**Step:** Confirm with the fences: $Q_1 = 8$, $Q_3 = 12$, $\text{IQR} = 4$, so the upper fence is $12 + 6 = 18$. The value $95$ is far above $18$, and nothing else is outside the fences, so the outlier is $95$.

---

:: id=outlier-fences-02 kp=outlier-fence-rule d=1 section=outlier-fences-sec1
? Seven pull strengths, in newtons, are

$$31, \quad 28, \quad 33, \quad 30, \quad 2, \quad 29, \quad 32.$$

What is the outlier?

**Answer:** 2

**Solution:**
**Step:** Recall the outlier rule. With $\text{IQR} = Q_3 - Q_1$, the fences are
$$\text{lower fence} = Q_1 - 1.5\,\text{IQR}, \qquad \text{upper fence} = Q_3 + 1.5\,\text{IQR},$$
and a value beyond either fence is an outlier. Here we judge by eye first: an outlier is separated from the rest by a large gap.
**Step:** Sorting gives $2, 28, 29, 30, 31, 32, 33$. The values from $28$ to $33$ are tightly grouped, and $2$ is separated from them by a large gap.
**Step:** An outlier can be unusually small as well as unusually large, so check both ends. The upper end, $33$, is close to its neighbours.
**Step:** The fences agree: $Q_1 = 28$, $Q_3 = 32$, $\text{IQR} = 4$, and the lower fence is $28 - 6 = 22$. Only $2$ is below it, so the outlier is $2$.

---

:: id=outlier-fences-03 kp=outlier-fence-rule d=3 section=outlier-fences-sec1
? A technician logged the length, in minutes, of eight support calls:

$$6, \quad 5, \quad 7, \quad 6, \quad 7, \quad 61, \quad 5, \quad 6.$$

What is the outlier?

**Answer:** 61

**Solution:**
**Step:** Recall the outlier rule. With $\text{IQR} = Q_3 - Q_1$, the fences are
$$\text{lower fence} = Q_1 - 1.5\,\text{IQR}, \qquad \text{upper fence} = Q_3 + 1.5\,\text{IQR},$$
and a value beyond either fence is an outlier. Here we judge by eye first: an outlier is separated from the rest by a large gap.
**Step:** Sort the calls: $5, 5, 6, 6, 6, 7, 7, 61$. Seven calls last between $5$ and $7$ minutes, and one lasts $61$.
**Step:** To confirm it, find the fences. With $n = 8$ the halves are $5, 5, 6, 6$ and $6, 7, 7, 61$, so $Q_1 = \dfrac{5 + 6}{2} = 5.5$ and $Q_3 = \dfrac{7 + 7}{2} = 7$.
**Step:** $\text{IQR} = 7 - 5.5 = 1.5$, so $1.5 \times \text{IQR} = 2.25$ and the fences are $5.5 - 2.25 = 3.25$ and $7 + 2.25 = 9.25$.
**Step:** Every call except $61$ is between the fences, and $61$ is far above $9.25$. The outlier is $61$ minutes. The fences are narrow because the typical calls are so alike, but $61$ would be an outlier by any measure.

---

:: id=outlier-fences-04 kp=outlier-fence-rule d=3 section=outlier-fences-sec1
? The thicknesses, in micrometres, of eight coatings are

$$47, \quad 52, \quad 49, \quad 50, \quad 48, \quad 51, \quad 15, \quad 49.$$

What is the outlier?

**Answer:** 15

**Solution:**
**Step:** Recall the outlier rule. With $\text{IQR} = Q_3 - Q_1$, the fences are
$$\text{lower fence} = Q_1 - 1.5\,\text{IQR}, \qquad \text{upper fence} = Q_3 + 1.5\,\text{IQR},$$
and a value beyond either fence is an outlier. Here we judge by eye first: an outlier is separated from the rest by a large gap.
**Step:** Sort: $15, 47, 48, 49, 49, 50, 51, 52$. Seven values lie between $47$ and $52$, and $15$ is much smaller than any of them.
**Step:** The halves are $15, 47, 48, 49$ and $49, 50, 51, 52$. So $Q_1 = \dfrac{47 + 48}{2} = 47.5$ and $Q_3 = \dfrac{50 + 51}{2} = 50.5$.
**Step:** $\text{IQR} = 3$ and $1.5 \times 3 = 4.5$, so the fences are $47.5 - 4.5 = 43$ and $50.5 + 4.5 = 55$.
**Step:** The value $15$ is below $43$, and every other value is inside the fences. The outlier is $15$, a low value that is easy to miss if you only look for large ones.

---

:: id=outlier-fences-05 kp=outlier-fence-rule d=1 section=outlier-fences-sec2
? Ten response times, in milliseconds, are

$$18, \quad 330, \quad 10, \quad 12, \quad 15, \quad 520, \quad 14, \quad 13, \quad 16, \quad 17.$$

What are the outliers?

1. $10$ only
2. $330$ only
3. $520$ only
4. $330$ and $520$ only
5. $18$ only

**Correct:** 4

**Solution:**
**Step:** Recall the outlier rule. With $\text{IQR} = Q_3 - Q_1$, the fences are
$$\text{lower fence} = Q_1 - 1.5\,\text{IQR}, \qquad \text{upper fence} = Q_3 + 1.5\,\text{IQR},$$
and a value beyond either fence is an outlier. Here we judge by eye first: an outlier is separated from the rest by a large gap.
**Step:** Sort the data: $10, 12, 13, 14, 15, 16, 17, 18, 330, 520$. Eight values lie between $10$ and $18$, and two are enormous.
**Step:** Confirm with the fences. The halves are $10, 12, 13, 14, 15$ and $16, 17, 18, 330, 520$, so $Q_1 = 13$ and $Q_3 = 18$. Then $\text{IQR} = 5$, and the fences are $13 - 7.5 = 5.5$ and $18 + 7.5 = 25.5$.
**Step:** The values $330$ and $520$ are above $25.5$, so both are outliers. The smallest value, $10$, is above $5.5$, so it is not. The answer is option 4.

---

:: id=outlier-fences-06 kp=outlier-fence-rule d=2 section=outlier-fences-sec2
? Twelve voltage readings, in volts, are

$$3, \quad 62, \quad 55, \quad 58, \quad 60, \quad 57, \quad 59, \quad 61, \quad 56, \quad 58, \quad 60, \quad 120.$$

What are the outliers?

1. $120$ only
2. $3$ only
3. $3$ and $120$ only
4. $55$ and $120$ only
5. $62$ only

**Correct:** 3

**Solution:**
**Step:** Recall the outlier rule. With $\text{IQR} = Q_3 - Q_1$, the fences are
$$\text{lower fence} = Q_1 - 1.5\,\text{IQR}, \qquad \text{upper fence} = Q_3 + 1.5\,\text{IQR},$$
and a value beyond either fence is an outlier. Here we judge by eye first: an outlier is separated from the rest by a large gap.
**Step:** Sort: $3, 55, 56, 57, 58, 58, 59, 60, 60, 61, 62, 120$. Most readings are between $55$ and $62$. One reading is far below that group, at $3$, and one is far above it, at $120$.
**Step:** The halves are $3, 55, 56, 57, 58, 58$ and $59, 60, 60, 61, 62, 120$. So $Q_1 = \dfrac{56 + 57}{2} = 56.5$ and $Q_3 = \dfrac{60 + 61}{2} = 60.5$.
**Step:** $\text{IQR} = 4$ and $1.5 \times 4 = 6$, so the fences are $56.5 - 6 = 50.5$ and $60.5 + 6 = 66.5$. Both $3$ and $120$ are outside, and $55$ is inside. The answer is option 3.

---

:: id=outlier-fences-07 kp=outlier-fence-rule d=2 section=outlier-fences-sec2
? Ten cycle times, in seconds, are

$$80, \quad 78, \quad 82, \quad 81, \quad 79, \quad 83, \quad 12, \quad 77, \quad 80, \quad 10.$$

What are the outliers?

1. $12$ only
2. $10$ only
3. $83$ only
4. $10$ and $12$ only
5. $77$ and $83$ only

**Correct:** 4

**Solution:**
**Step:** Recall the outlier rule. With $\text{IQR} = Q_3 - Q_1$, the fences are
$$\text{lower fence} = Q_1 - 1.5\,\text{IQR}, \qquad \text{upper fence} = Q_3 + 1.5\,\text{IQR},$$
and a value beyond either fence is an outlier. Here we judge by eye first: an outlier is separated from the rest by a large gap.
**Step:** Sort: $10, 12, 77, 78, 79, 80, 80, 81, 82, 83$. Eight values are between $77$ and $83$, and two values are far below them.
**Step:** The halves are $10, 12, 77, 78, 79$ and $80, 80, 81, 82, 83$, so $Q_1 = 77$ and $Q_3 = 81$. $\text{IQR} = 4$, and the fences are $77 - 6 = 71$ and $81 + 6 = 87$.
**Step:** Both $10$ and $12$ are below $71$, so both are outliers. Choosing only one of them would miss that the two small values belong to the same stray group. The answer is option 4.

---

:: id=outlier-fences-08 kp=outlier-fence-rule d=2 section=outlier-fences-sec2
? Eight lengths, in millimetres, are

$$20, \quad 22, \quad 25, \quad 27, \quad 30, \quad 33, \quad 35, \quad 40.$$

How many outliers does the data set have?

**Answer:** 0

**Solution:**
**Step:** Recall the outlier rule. With $\text{IQR} = Q_3 - Q_1$, the fences are
$$\text{lower fence} = Q_1 - 1.5\,\text{IQR}, \qquad \text{upper fence} = Q_3 + 1.5\,\text{IQR},$$
and a value beyond either fence is an outlier.
**Step:** The values are spread widely, from $20$ to $40$, but wide is not the same as an outlier. An outlier has to be separated from the rest, so we test with the fences.
**Step:** The halves are $20, 22, 25, 27$ and $30, 33, 35, 40$, so $Q_1 = \dfrac{22 + 25}{2} = 23.5$ and $Q_3 = \dfrac{33 + 35}{2} = 34$, and $\text{IQR} = 10.5$.
**Step:** $1.5 \times 10.5 = 15.75$, so the fences are $23.5 - 15.75 = 7.75$ and $34 + 15.75 = 49.75$.
**Step:** Every value lies between $7.75$ and $49.75$, so there are $0$ outliers.

---

:: id=outlier-fences-09 kp=outlier-fence-rule d=2 section=outlier-fences-sec3
? A data set has $Q_1 = 40$ and $Q_3 = 52$. Find the two fences.

**Input:** Lower fence:
**Answer:** 22
**Input:** Upper fence:
**Answer:** 70

**Solution:**
**Step:** Recall the outlier fences, which sit $1.5$ interquartile ranges outside the box:
$$\text{lower fence} = Q_1 - 1.5\,\text{IQR}, \qquad \text{upper fence} = Q_3 + 1.5\,\text{IQR}, \qquad \text{IQR} = Q_3 - Q_1.$$
A value beyond either fence is an outlier.
**Step:** First find the IQR, because both fences are measured outward from the quartiles in units of it.
**Step:** $\text{IQR} = 52 - 40 = 12$, and $1.5 \times 12 = 18$.
**Step:** The lower fence is $40 - 18 = 22$ and the upper fence is $52 + 18 = 70$. Any value below $22$ or above $70$ would be an outlier.

---

:: id=outlier-fences-10 kp=outlier-fence-rule d=2 section=outlier-fences-sec3
? A data set has $Q_1 = 3.2$ and $Q_3 = 4.6$. Find the two fences.

**Input:** Lower fence:
**Answer:** 1.1
**Input:** Upper fence:
**Answer:** 6.7

**Solution:**
**Step:** Recall the outlier fences, which sit $1.5$ interquartile ranges beyond each quartile:
$$\text{lower fence} = Q_1 - 1.5\,\text{IQR}, \qquad \text{upper fence} = Q_3 + 1.5\,\text{IQR}, \qquad \text{IQR} = Q_3 - Q_1.$$
A value beyond either fence is an outlier.
**Step:** We start with the IQR, because both fences are measured outward from the quartiles in units of it.
**Step:** $\text{IQR} = 4.6 - 3.2 = 1.4$, and $1.5 \times 1.4 = 2.1$.
**Step:** The lower fence is $3.2 - 2.1 = 1.1$ and the upper fence is $4.6 + 2.1 = 6.7$.

---

:: id=outlier-fences-11 kp=outlier-fence-rule d=3 section=outlier-fences-sec3
? Nine readings, in volts, are

$$14, \quad 18, \quad 15, \quad 17, \quad 16, \quad 19, \quad 13, \quad 40, \quad 15.$$

Find the lower and upper fences.

**Input:** Lower fence:
**Answer:** 8.5
**Input:** Upper fence:
**Answer:** 24.5

**Solution:**
**Step:** Recall the outlier fences, which sit $1.5$ interquartile ranges beyond each quartile:
$$\text{lower fence} = Q_1 - 1.5\,\text{IQR}, \qquad \text{upper fence} = Q_3 + 1.5\,\text{IQR}, \qquad \text{IQR} = Q_3 - Q_1.$$
A value beyond either fence is an outlier.
**Step:** The fences need the quartiles, so sort the data: $13, 14, 15, 15, 16, 17, 18, 19, 40$.
**Step:** With $n = 9$ the median is the fifth value, $16$, and it is left out of the halves. The lower half is $13, 14, 15, 15$, so $Q_1 = \dfrac{14 + 15}{2} = 14.5$. The upper half is $17, 18, 19, 40$, so $Q_3 = \dfrac{18 + 19}{2} = 18.5$.
**Step:** $\text{IQR} = 18.5 - 14.5 = 4$ and $1.5 \times 4 = 6$.
**Step:** The lower fence is $14.5 - 6 = 8.5$ and the upper fence is $18.5 + 6 = 24.5$. The value $40$ is above the upper fence, so it is an outlier.

---

:: id=outlier-fences-12 kp=outlier-fence-rule d=3 section=outlier-fences-sec3
? A data set has $Q_1 = 62$ and $Q_3 = 78$. Using the $1.5 \times \text{IQR}$ rule, is the value $108$ an outlier?

1. Yes, because $108$ is above the upper fence of $102$.
2. No, because $108$ is below the upper fence of $126$.
3. Yes, because $108$ is more than $1.5$ above $Q_3$.
4. No, because outliers must be more than $3 \times \text{IQR}$ away.
5. Yes, because $108$ is above the lower fence of $38$.

**Correct:** 1

**Solution:**
**Step:** Recall the outlier fences, which sit $1.5$ interquartile ranges beyond each quartile:
$$\text{lower fence} = Q_1 - 1.5\,\text{IQR}, \qquad \text{upper fence} = Q_3 + 1.5\,\text{IQR}, \qquad \text{IQR} = Q_3 - Q_1.$$
A value beyond either fence is an outlier.
**Step:** Work out the fences. $\text{IQR} = 78 - 62 = 16$, and $1.5 \times 16 = 24$.
**Step:** The upper fence is $78 + 24 = 102$ and the lower fence is $62 - 24 = 38$.
**Step:** An outlier lies above the upper fence or below the lower one. The value $108$ is above $102$, so it is an outlier, and option 1 is the one that gives the correct fence.
**Step:** The other options go wrong in different ways. Option 2 uses $3 \times \text{IQR}$ for the fence, option 3 uses $1.5$ units instead of $1.5$ IQRs, and option 4 describes extreme outliers, which is a stricter rule. Option 5 uses the wrong fence.

---

:: id=outlier-fences-13 kp=outlier-fence-rule d=3 section=outlier-fences-sec3
? A data set has $Q_1 = 20$ and $Q_3 = 30$. Its values include

$$4, \quad 5, \quad 45, \quad 46, \quad 22, \quad 30, \quad 12.$$

How many of these seven values are outliers?

**Answer:** 2

**Solution:**
**Step:** Recall the outlier fences, which sit $1.5$ interquartile ranges beyond each quartile:
$$\text{lower fence} = Q_1 - 1.5\,\text{IQR}, \qquad \text{upper fence} = Q_3 + 1.5\,\text{IQR}, \qquad \text{IQR} = Q_3 - Q_1.$$
A value beyond either fence is an outlier.
**Step:** Find the fences first. $\text{IQR} = 30 - 20 = 10$ and $1.5 \times 10 = 15$, so the lower fence is $20 - 15 = 5$ and the upper fence is $30 + 15 = 45$.
**Step:** A value is an outlier only if it is strictly outside the fences, below $5$ or above $45$. A value exactly on a fence is not an outlier.
**Step:** Check each value: $4$ is below $5$, so it is an outlier. $5$ is on the lower fence, so it is not. $45$ is on the upper fence, so it is not. $46$ is above $45$, so it is an outlier. The values $22$, $30$ and $12$ are inside.
**Step:** So there are $2$ outliers, $4$ and $46$.

---

:: id=outlier-fences-14 kp=outlier-fence-rule d=4 section=outlier-fences-sec3
? A data set has $Q_1 = 30$ and $Q_3 = 40$. It contains the values $62$ and $80$. Which statement is true? An extreme outlier is a value more than $3 \times \text{IQR}$ beyond a quartile.

1. Both are outliers, and neither is extreme.
2. $62$ is an outlier but not extreme, and $80$ is an extreme outlier.
3. Both are extreme outliers.
4. $62$ is an outlier, and $80$ is not an outlier.
5. Neither value is an outlier.

**Correct:** 2

**Solution:**
**Step:** Recall the outlier fences, which sit $1.5$ interquartile ranges beyond each quartile:
$$\text{lower fence} = Q_1 - 1.5\,\text{IQR}, \qquad \text{upper fence} = Q_3 + 1.5\,\text{IQR}, \qquad \text{IQR} = Q_3 - Q_1.$$
A value beyond either fence is an outlier. Some questions also use a stricter, extreme fence at $3\,\text{IQR}$ beyond the quartiles.
**Step:** $\text{IQR} = 40 - 30 = 10$. The ordinary fences are $1.5 \times 10 = 15$ beyond the quartiles: $30 - 15 = 15$ and $40 + 15 = 55$.
**Step:** The extreme fences are $3 \times 10 = 30$ beyond the quartiles: $30 - 30 = 0$ and $40 + 30 = 70$.
**Step:** The value $62$ is above $55$, so it is an outlier, but it is not above $70$, so it is not extreme. The value $80$ is above $70$, so it is an extreme outlier.
**Step:** That is option 2. Every extreme outlier is also an ordinary outlier, which is why option 4 is wrong.

---

:: id=outlier-fences-15 kp=outlier-fence-rule d=4 section=outlier-fences-sec4
? Eleven readings, in volts, are

$$8, \quad 31, \quad 33, \quad 34, \quad 35, \quad 36, \quad 37, \quad 38, \quad 40, \quad 41, \quad 42.$$

Build the box plot with the fences and any outliers marked. The whiskers stop at the most extreme values inside the fences.

**Boxplot:** 0 to 55 step 0.5 fences outliers
**Answer:** low=31 q1=33 median=36 q3=40 high=42 lowfence=22.5 highfence=50.5 outliers=8

**Solution:**
**Step:** Recall the outlier fences, which sit $1.5$ interquartile ranges beyond each quartile:
$$\text{lower fence} = Q_1 - 1.5\,\text{IQR}, \qquad \text{upper fence} = Q_3 + 1.5\,\text{IQR}, \qquad \text{IQR} = Q_3 - Q_1.$$
A value beyond either fence is an outlier. The quartiles are the medians of the lower and upper halves of the sorted data.
**Step:** The data are already sorted. The median is the sixth value, $36$. Leaving it out, the lower half is $8, 31, 33, 34, 35$ with median $Q_1 = 33$, and the upper half is $37, 38, 40, 41, 42$ with median $Q_3 = 40$.
**Step:** $\text{IQR} = 40 - 33 = 7$ and $1.5 \times 7 = 10.5$. The fences are $33 - 10.5 = 22.5$ and $40 + 10.5 = 50.5$.
**Step:** The value $8$ is below $22.5$, so it is an outlier and is drawn as a separate dot. Nothing is above $50.5$.
**Step:** The whiskers stop at the most extreme values inside the fences. The lower whisker goes to $31$, the smallest value above $22.5$, and the upper whisker goes to $42$, the largest value.
**Step:** Place the box from $33$ to $40$, the median at $36$, the whiskers at $31$ and $42$, the fences at $22.5$ and $50.5$, and one outlier at $8$.

---

:: id=outlier-fences-16 kp=outlier-fence-rule d=4 section=outlier-fences-sec3
? The upper fence of a data set is $70$ and its interquartile range is $12$. Find the upper quartile.

**Answer:** 52

**Solution:**
**Step:** Recall the upper outlier fence and the interquartile range:
$$\text{upper fence} = Q_3 + 1.5\,\text{IQR}, \qquad \text{IQR} = Q_3 - Q_1.$$
**Step:** The upper fence is built as $Q_3 + 1.5 \times \text{IQR}$. We know the fence and the IQR, so we can work backwards to $Q_3$.
**Step:** $1.5 \times 12 = 18$, so the equation is $Q_3 + 18 = 70$.
**Step:** Subtract: $Q_3 = 70 - 18 = 52$.
**Step:** Check: with $Q_3 = 52$ and $\text{IQR} = 12$ the upper fence is $52 + 18 = 70$, as given. The lower quartile would then be $52 - 12 = 40$.

---

:: id=outlier-fences-17 kp=outlier-fence-rule d=5 section=outlier-fences-sec2
? Ten readings, in milliseconds, are

$$4, \quad 21, \quad 23, \quad 24, \quad 25, \quad 26, \quad 27, \quad 29, \quad 30, \quad 62.$$

Find how many outliers there are. Then remove them and find the interquartile range of the remaining data.

**Input:** Number of outliers:
**Answer:** 2
**Input:** IQR after removing them:
**Answer:** 4.5

**Solution:**
**Step:** Recall the outlier fences, which sit $1.5$ interquartile ranges beyond each quartile:
$$\text{lower fence} = Q_1 - 1.5\,\text{IQR}, \qquad \text{upper fence} = Q_3 + 1.5\,\text{IQR}, \qquad \text{IQR} = Q_3 - Q_1.$$
A value beyond either fence is an outlier.
**Step:** With $n = 10$ the halves are $4, 21, 23, 24, 25$ and $26, 27, 29, 30, 62$. So $Q_1 = 23$ and $Q_3 = 29$, and $\text{IQR} = 6$.
**Step:** $1.5 \times 6 = 9$, so the fences are $23 - 9 = 14$ and $29 + 9 = 38$.
**Step:** The value $4$ is below $14$ and $62$ is above $38$, so there are $2$ outliers. Every other value is inside.
**Step:** Remove them. The remaining data are $21, 23, 24, 25, 26, 27, 29, 30$, which is $n = 8$ with halves $21, 23, 24, 25$ and $26, 27, 29, 30$.
**Step:** The new lower quartile is $\dfrac{23 + 24}{2} = 23.5$ and the new upper quartile is $\dfrac{27 + 29}{2} = 28$, so the new $\text{IQR} = 28 - 23.5 = 4.5$.
**Step:** The IQR dropped from $6$ to $4.5$. The outliers are only the extreme values, and they pulled the quartiles outward.

---

:: id=outlier-fences-18 kp=outlier-fence-rule d=3 section=outlier-fences-sec4
? The box plot marks outliers with open dots.

![Box plot with whiskers at 10 and 40, box from 20 to 30, median at 25, and open dots at 55 and 65](https://posh-nightingale-269.convex.site/dojo/figures/23deb1026c647450.svg)

Find the value at the end of the upper whisker and the largest value in the data set.

**Input:** End of the upper whisker:
**Answer:** 40
**Input:** Largest value in the data:
**Answer:** 65

**Solution:**
**Step:** Recall how a box plot marks outliers. The fences are
$$\text{lower fence} = Q_1 - 1.5\,\text{IQR}, \qquad \text{upper fence} = Q_3 + 1.5\,\text{IQR}, \qquad \text{IQR} = Q_3 - Q_1,$$
and any value beyond a fence is drawn as a separate dot.
**Step:** In a box plot that marks outliers, the whiskers stop at the most extreme values that are not outliers, and every outlier is drawn as its own dot beyond them.
**Step:** The upper whisker is the line leaving the right end of the box. It ends at the bar at $40$.
**Step:** The open dots at $55$ and $65$ are outliers, drawn apart from the whisker. The largest value in the data set is the farthest one to the right, which is $65$, not the end of the whisker.
**Step:** The whisker is the largest value inside the fences, while the maximum is the largest value overall. They differ whenever there is an outlier on the right.

---

:: id=outlier-fences-19 kp=outlier-fence-rule d=3 section=outlier-fences-sec4
? Eleven coating thicknesses, in micrometres, are

$$14, \quad 16, \quad 17, \quad 18, \quad 19, \quad 20, \quad 21, \quad 22, \quad 23, \quad 25, \quad 48.$$

Build the box plot with the fences and any outliers marked.

**Boxplot:** 6 to 50 step 1 fences outliers
**Answer:** low=14 q1=17 median=20 q3=23 high=25 lowfence=8 highfence=32 outliers=48

**Solution:**
**Step:** Recall the outlier fences, which sit $1.5$ interquartile ranges beyond each quartile:
$$\text{lower fence} = Q_1 - 1.5\,\text{IQR}, \qquad \text{upper fence} = Q_3 + 1.5\,\text{IQR}, \qquad \text{IQR} = Q_3 - Q_1.$$
A value beyond either fence is an outlier.
**Step:** The data are sorted. The median is the sixth value, $20$. The lower half is $14, 16, 17, 18, 19$, so $Q_1 = 17$, and the upper half is $21, 22, 23, 25, 48$, so $Q_3 = 23$.
**Step:** $\text{IQR} = 23 - 17 = 6$ and $1.5 \times 6 = 9$, so the fences are $17 - 9 = 8$ and $23 + 9 = 32$.
**Step:** Only $48$ is outside the fences, so it is the one outlier. It is drawn as a separate dot and is not joined to the plot by a whisker.
**Step:** The lower whisker goes to $14$ and the upper whisker goes to the largest value inside the fences, $25$. Place the box from $17$ to $23$, the median at $20$, the fences at $8$ and $32$, and the outlier at $48$.

---

:: id=outlier-fences-20 kp=outlier-fence-rule d=4 section=outlier-fences-sec2
? Nine pressure readings, in kilopascals, are

$$3, \quad 5, \quad 6, \quad 7, \quad 8, \quad 9, \quad 10, \quad 12, \quad 31.$$

Find the upper fence, and the number of readings outside the fences.

**Input:** Upper fence:
**Answer:** 19.25
**Input:** Number of outliers:
**Answer:** 1

**Solution:**
**Step:** Recall the outlier fences, which sit $1.5$ interquartile ranges beyond each quartile:
$$\text{lower fence} = Q_1 - 1.5\,\text{IQR}, \qquad \text{upper fence} = Q_3 + 1.5\,\text{IQR}, \qquad \text{IQR} = Q_3 - Q_1.$$
A value strictly outside the fences is an outlier.
**Step:** The data are sorted and there are nine values, so the median is the fifth value, $8$. It is left out of the halves. The lower half is $3, 5, 6, 7$, so $Q_1 = 5.5$, and the upper half is $9, 10, 12, 31$, so $Q_3 = 11$.
**Step:** $\text{IQR} = 11 - 5.5 = 5.5$ and $1.5 \times 5.5 = 8.25$. The upper fence is $11 + 8.25 = 19.25$, and the lower fence is $5.5 - 8.25 = -2.75$.
**Step:** The smallest reading, $3$, is above $-2.75$, and $31$ is above $19.25$. No other reading is near either fence, so only $31$ is outside them.
**Step:** So the upper fence is $19.25$ and there is $1$ outlier. The gap from $12$ to $31$ is far larger than the box, which agrees with the rule.

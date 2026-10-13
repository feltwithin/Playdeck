:: id=quartiles-and-iqr-01 kp=quartile-location d=1 section=quartile-location-sec1
? The data set $8, 3, 8, 5, 1, 6, 3$ is arranged from smallest to largest. What value is in the fourth position?

**Answer:** 5

**Solution:**
**Step:** Recall what "arranged in order" means: the $n$ values are written as $x_{(1)} \le x_{(2)} \le \dots \le x_{(n)}$, so $x_{(k)}$ is the $k$th smallest value, and a repeated value takes one position for every time it occurs.
**Step:** Arrange the data in order, keeping every repeat: $1, 3, 3, 5, 6, 8, 8$. Both $3$'s and both $8$'s stay, so the list still has $7$ values.
**Step:** Count along from the left: first $1$, second $3$, third $3$, fourth $5$.
**Step:** The value in the fourth position is $5$.

---

:: id=quartiles-and-iqr-02 kp=quartile-location d=1 section=quartile-location-sec1
? The data set $15, 22, 9, 22, 18, 9$ is arranged from smallest to largest. What value is in the fifth position?

**Answer:** 22

**Solution:**
**Step:** Recall what "arranged in order" means: the $n$ values are written as $x_{(1)} \le x_{(2)} \le \dots \le x_{(n)}$, so $x_{(k)}$ is the $k$th smallest value, and a repeated value takes one position for every time it occurs.
**Step:** Arrange in order, keeping repeats: $9, 9, 15, 18, 22, 22$. There are $6$ values, as in the original.
**Step:** Count along: first $9$, second $9$, third $15$, fourth $18$, fifth $22$.
**Step:** The fifth value is $22$. The sixth is also $22$, because repeated values take up separate places.

---

:: id=quartiles-and-iqr-03 kp=quartile-location d=2 section=quartile-location-sec1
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

:: id=quartiles-and-iqr-18 kp=quartile-location d=3 section=quartile-location-sec2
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

:: id=quartiles-and-iqr-19 kp=quartile-location d=2 section=quartile-location-sec2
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

:: id=quartile-location-01 kp=quartile-location d=1 section=quartile-location-sec1
? The data set $6, 2, 9, 2, 7$ is arranged from smallest to largest. What value is in the third position?

**Answer:** 6

**Solution:**
**Step:** Recall what "arranged in order" means: the $n$ values are written as $x_{(1)} \le x_{(2)} \le \dots \le x_{(n)}$, so $x_{(k)}$ is the $k$th smallest value, and a repeated value takes one position for every time it occurs.
**Step:** Arrange the data in order, keeping both $2$'s: $2, 2, 6, 7, 9$. The list still has $5$ values.
**Step:** Count along from the left: first $2$, second $2$, third $6$.
**Step:** The value in the third position is $6$. If the two $2$'s were merged into one, we would wrongly count $7$ as third.

---

:: id=quartile-location-02 kp=quartile-location d=2 section=quartile-location-sec1
? Eight packages are weighed, in kilograms: $14, 11, 14, 8, 17, 11, 20, 8$. Arrange the weights from smallest to largest. What values are in the fourth and seventh positions?

**Input:** Fourth position:
**Answer:** 11
**Input:** Seventh position:
**Answer:** 17

**Solution:**
**Step:** Recall what "arranged in order" means: the $n$ values are written as $x_{(1)} \le x_{(2)} \le \dots \le x_{(n)}$, so $x_{(k)}$ is the $k$th smallest value, and a repeated value takes one position for every time it occurs.
**Step:** Arrange in order, keeping every repeat: $8, 8, 11, 11, 14, 14, 17, 20$. Three values occur twice, and the list still has $8$ entries.
**Step:** Count along: the first two places hold $8$, the third and fourth hold $11$, so the fourth value is $11$.
**Step:** Continue: the fifth and sixth hold $14$, and the seventh holds $17$. So the fourth value is $11$ and the seventh is $17$.

---

:: id=quartile-location-03 kp=quartile-location d=2 section=quartile-location-sec1
? Six wire samples have diameters, in millimetres, of $3.4, 2.9, 3.4, 3.1, 2.7, 3.1$. When they are arranged from smallest to largest, what value is in the fourth position?

**Answer:** 3.1

**Solution:**
**Step:** Recall what "arranged in order" means: the $n$ values are written as $x_{(1)} \le x_{(2)} \le \dots \le x_{(n)}$, so $x_{(k)}$ is the $k$th smallest value, and a repeated value takes one position for every time it occurs.
**Step:** Compare the decimals digit by digit to sort them: $2.7, 2.9, 3.1, 3.1, 3.4, 3.4$. Both copies of $3.1$ and of $3.4$ stay in.
**Step:** Count along: first $2.7$, second $2.9$, third $3.1$, fourth $3.1$.
**Step:** The fourth value is $3.1$ mm, the second copy of that diameter.

---

:: id=quartile-location-04 kp=quartile-location d=3 section=quartile-location-sec1
? The data set $40, 36, 44, 36, 51, 40, 36, 47, 40$ is arranged from smallest to largest in the table below. Fill in the missing entries.

| Position | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|
| Value | 36 | 36 | ? | 40 | 40 | ? | 44 | ? | 51 |

**Input:** Position $3$:
**Answer:** 36
**Input:** Position $6$:
**Answer:** 40
**Input:** Position $8$:
**Answer:** 47

**Solution:**
**Step:** Recall what "arranged in order" means: the $n$ values are written as $x_{(1)} \le x_{(2)} \le \dots \le x_{(n)}$, so $x_{(k)}$ is the $k$th smallest value, and a repeated value takes one position for every time it occurs.
**Step:** Tally the data first, so no repeat is lost: $36$ appears three times, $40$ three times, and $44$, $47$ and $51$ once each. That is $3 + 3 + 1 + 1 + 1 = 9$ values.
**Step:** The ordered list is therefore $36, 36, 36, 40, 40, 40, 44, 47, 51$.
**Step:** Read off the missing places: position $3$ holds the third $36$, position $6$ holds the third $40$, and position $8$ holds $47$.
**Step:** Check against the table: the given entries $36, 36, 40, 40, 44, 51$ all sit where our list puts them.

---

:: id=quartile-location-05 kp=quartile-location d=4 section=quartile-location-sec1
? Ten temperature offsets from a set point, in degrees Celsius, are

$$-1.2, \quad 0.8, \quad -0.5, \quad -1.2, \quad 1.6, \quad 0.3, \quad -2.4, \quad 0.8, \quad -0.5, \quad 1.1.$$

They are arranged from smallest to largest. What values are in the third, fifth and eighth positions?

**Input:** Third position:
**Answer:** -1.2
**Input:** Fifth position:
**Answer:** -0.5
**Input:** Eighth position:
**Answer:** 0.8

**Solution:**
**Step:** Recall what "arranged in order" means: the $n$ values are written as $x_{(1)} \le x_{(2)} \le \dots \le x_{(n)}$, so $x_{(k)}$ is the $k$th smallest value, and a repeated value takes one position for every time it occurs.
**Step:** Negative values sort by where they sit on the number line, so the most negative comes first: $-2.4 < -1.2 < -0.5 < 0.3$.
**Step:** The ordered list, keeping the three repeated values twice each, is $-2.4, -1.2, -1.2, -0.5, -0.5, 0.3, 0.8, 0.8, 1.1, 1.6$. It has $10$ values, as it should.
**Step:** Count along: the third value is the second $-1.2$, and the fifth is the second $-0.5$.
**Step:** The sixth is $0.3$, and the seventh and eighth are both $0.8$, so the eighth value is $0.8$.

---

:: id=quartile-location-06 kp=quartile-location d=3 section=quartile-location-sec1
? Ten batches have curing times, in minutes, of $33, 27, 41, 27, 38, 30, 41, 27, 35, 30$. Arrange them from smallest to largest. What values are in the fifth and eighth positions?

**Input:** Fifth position:
**Answer:** 30
**Input:** Eighth position:
**Answer:** 38

**Solution:**
**Step:** Recall what "arranged in order" means: the $n$ values are written as $x_{(1)} \le x_{(2)} \le \dots \le x_{(n)}$, so $x_{(k)}$ is the $k$th smallest value, and a repeated value takes one position for every time it occurs.
**Step:** Tally to be sure every repeat is kept: $27$ three times, $30$ twice, $41$ twice, and $33$, $35$ and $38$ once each, which makes $10$ values.
**Step:** The ordered list is $27, 27, 27, 30, 30, 33, 35, 38, 41, 41$.
**Step:** Count along: positions $1$ to $3$ hold $27$, and positions $4$ and $5$ hold $30$, so the fifth value is $30$. Then $33$, $35$ and $38$ fill positions $6$, $7$ and $8$, so the eighth value is $38$.

---

:: id=quartile-location-07 kp=quartile-location d=1 section=quartile-location-sec2
? A data set has quartiles $Q_1 = 10$, $Q_2 = 16$ and $Q_3 = 24$. A value of $19$ is observed. Which statement best describes where it lies?

1. In the lowest quarter, below the first quartile $Q_1$.
2. Between the first quartile $Q_1$ and the median $Q_2$.
3. Between the median $Q_2$ and the third quartile $Q_3$.
4. In the highest quarter, above the third quartile $Q_3$.
5. Exactly at the median $Q_2$.

**Correct:** 3

**Solution:**
**Step:** Recall what the quartiles mean. $Q_1$, $Q_2$ and $Q_3$ cut the ordered data into four parts, each holding about a quarter of the values: below $Q_1$, between $Q_1$ and $Q_2$, between $Q_2$ and $Q_3$, and above $Q_3$.
**Step:** Compare the value with each cut in turn. It is above $Q_1 = 10$ and above $Q_2 = 16$, but below $Q_3 = 24$.
**Step:** So $16 < 19 < 24$, and the value lies between the median and the third quartile, which is option 3.

---

:: id=quartile-location-08 kp=quartile-location d=2 section=quartile-location-sec2
? A data set has quartiles $Q_1 = 20$, $Q_2 = 32$ and $Q_3 = 45$. A value of $50$ is observed. Which statements are true?

I. The value lies above the third quartile.

II. The value is greater than at least half of the data.

III. The value lies between the median and the third quartile.

1. I only
2. III only
3. I and II only
4. II and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** Recall what the quartiles mean. $Q_1$, $Q_2$ and $Q_3$ cut the ordered data into four parts, each holding about a quarter of the values: below $Q_1$, between $Q_1$ and $Q_2$, between $Q_2$ and $Q_3$, and above $Q_3$.
**Step:** Compare $50$ with the cuts: it is larger than all three, since $50 > 45 = Q_3$. So it lies in the highest quarter.
**Step:** Statement I is true, as we just found. Statement II is true: $50$ is above the median, and at least half of the data are at or below the median, so $50$ is greater than at least half of the data.
**Step:** Statement III is false: "between the median and $Q_3$" would need $50 < 45$. Only I and II are true, which is option 3.

---

:: id=quartile-location-09 kp=quartile-location d=2 section=quartile-location-sec2
? A data set has quartiles $Q_1 = 8$, $Q_2 = 14$ and $Q_3 = 21$. A value of $5$ is observed. Which statements are true?

I. The value lies below the first quartile.

II. The value is less than at least half of the data.

III. The value lies between the first quartile and the median.

1. I only
2. II only
3. I and II only
4. I and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** Recall what the quartiles mean. $Q_1$, $Q_2$ and $Q_3$ cut the ordered data into four parts, each holding about a quarter of the values: below $Q_1$, between $Q_1$ and $Q_2$, between $Q_2$ and $Q_3$, and above $Q_3$.
**Step:** Compare $5$ with the cuts: $5 < 8 = Q_1$, so the value is in the lowest quarter of the distribution.
**Step:** Statement I is true. Statement II is true too: $5$ is below the median of $14$, and at least half of the data are at or above the median, so $5$ is less than at least half of the data.
**Step:** Statement III is false, because lying between $Q_1$ and the median would need $5 > 8$. The answer is "I and II only", option 3.

---

:: id=quartile-location-10 kp=quartile-location d=3 section=quartile-location-sec2
? For the ordered data set $4, 7, 11, 13, 16, 20, 24, 29, 33$, a value of $12$ is observed. Which statement best describes where it lies relative to the quartiles?

1. In the lowest quarter, below the first quartile $Q_1$.
2. Between the first quartile $Q_1$ and the median $Q_2$.
3. Between the median $Q_2$ and the third quartile $Q_3$.
4. In the highest quarter, above the third quartile $Q_3$.
5. Exactly at the median $Q_2$.

**Correct:** 2

**Solution:**
**Step:** Recall what the quartiles mean. $Q_1$, $Q_2$ and $Q_3$ cut the ordered data into four parts, each holding about a quarter of the values: below $Q_1$, between $Q_1$ and $Q_2$, between $Q_2$ and $Q_3$, and above $Q_3$.
**Step:** The quartiles are not given, so find them. With $n = 9$ the median is the fifth value, $Q_2 = 16$, and it is left out of both halves.
**Step:** The lower half $4, 7, 11, 13$ gives $Q_1 = \dfrac{7 + 11}{2} = 9$, and the upper half $20, 24, 29, 33$ gives $Q_3 = \dfrac{24 + 29}{2} = 26.5$.
**Step:** Compare: $9 < 12 < 16$, so the value lies between $Q_1$ and the median, which is option 2. Note that $12$ is not itself in the data set; we can still place it among the quartiles.

---

:: id=quartile-location-11 kp=quartile-location d=3 section=quartile-location-sec2
? For the ordered data set $15, 18, 21, 24, 26, 30, 33, 37, 40, 46$, a value of $38$ is observed. Which statement best describes where it lies relative to the quartiles?

1. In the lowest quarter, below the first quartile $Q_1$.
2. Between the first quartile $Q_1$ and the median $Q_2$.
3. Between the median $Q_2$ and the third quartile $Q_3$.
4. In the highest quarter, above the third quartile $Q_3$.
5. Exactly at the median $Q_2$.

**Correct:** 4

**Solution:**
**Step:** Recall what the quartiles mean. $Q_1$, $Q_2$ and $Q_3$ cut the ordered data into four parts, each holding about a quarter of the values: below $Q_1$, between $Q_1$ and $Q_2$, between $Q_2$ and $Q_3$, and above $Q_3$.
**Step:** Find the quartiles. With $n = 10$ the median is $Q_2 = \dfrac{26 + 30}{2} = 28$, and the halves are $15, 18, 21, 24, 26$ and $30, 33, 37, 40, 46$.
**Step:** Each half has five values, so its middle value is the quartile: $Q_1 = 21$ and $Q_3 = 37$.
**Step:** Compare: $38 > 37 = Q_3$, so the value lies just above the third quartile, in the highest quarter. That is option 4.
**Step:** It is easy to stop at "above the median" and pick option 3. Always compare with $Q_3$ as well, as here the value clears it by only $1$.

---

:: id=quartile-location-12 kp=quartile-location d=3 section=quartile-location-sec2
? A data set has quartiles $Q_1 = 2.4$, $Q_2 = 3.1$ and $Q_3 = 3.9$. A value of $3.1$ is observed. Which statements are true?

I. The value lies exactly at the median.

II. At least half of the data are at or above the value.

III. The value lies above the first quartile.

1. I only
2. I and II only
3. I and III only
4. II and III only
5. I, II and III

**Correct:** 5

**Solution:**
**Step:** Recall what the quartiles mean. $Q_1$, $Q_2$ and $Q_3$ cut the ordered data into four parts, each holding about a quarter of the values, and the median $Q_2$ has at least half of the data at or below it and at least half at or above it.
**Step:** The value equals $Q_2 = 3.1$ exactly, so statement I is true.
**Step:** Statement II is true: by the definition of the median, at least half of the data are at or above $Q_2$, and the value is $Q_2$ itself.
**Step:** Statement III is true: $3.1 > 2.4 = Q_1$.
**Step:** All three statements hold, so the answer is "I, II and III", option 5.

---

:: id=quartile-location-13 kp=quartile-location d=4 section=quartile-location-sec2
? Eleven pumps have flow rates, in litres per minute, of

$$31, \quad 18, \quad 25, \quad 40, \quad 22, \quad 35, \quad 28, \quad 15, \quad 44, \quad 26, \quad 33.$$

A new pump has a flow rate of $27$ L/min. Which statements are true?

I. The value lies between the first quartile and the median.

II. The value is greater than at least half of the data.

III. The value is less than at least half of the data.

1. I only
2. II only
3. I and II only
4. I and III only
5. II and III only

**Correct:** 4

**Solution:**
**Step:** Recall what the quartiles mean. $Q_1$, $Q_2$ and $Q_3$ cut the ordered data into four parts, each holding about a quarter of the values, and the median $Q_2$ separates the lower half from the upper half.
**Step:** The data are unsorted, so sort them first: $15, 18, 22, 25, 26, 28, 31, 33, 35, 40, 44$. There are still $11$ values.
**Step:** With $n = 11$ the median is the sixth value, $Q_2 = 28$, left out of both halves. The lower half $15, 18, 22, 25, 26$ gives $Q_1 = 22$, and the upper half $31, 33, 35, 40, 44$ gives $Q_3 = 35$.
**Step:** Compare the new pump: $22 < 27 < 28$, so it lies between $Q_1$ and the median. Statement I is true.
**Step:** Since $27$ is below the median, at least half of the data are at or above $28$ and so above $27$: statement III is true, and statement II is false. The answer is "I and III only", option 4.

---

:: id=quartile-location-14 kp=quartile-location d=4 section=quartile-location-sec2
? Twelve cells have voltages, in volts, of

$$6.8, \quad 7.5, \quad 6.2, \quad 7.9, \quad 7.1, \quad 6.5, \quad 8.3, \quad 7.3, \quad 6.9, \quad 7.7, \quad 6.4, \quad 8.0.$$

A new cell measures $7.4$ V. Which statement best describes where it lies relative to the quartiles?

1. In the lowest quarter, below the first quartile $Q_1$.
2. Between the first quartile $Q_1$ and the median $Q_2$.
3. Between the median $Q_2$ and the third quartile $Q_3$.
4. In the highest quarter, above the third quartile $Q_3$.
5. Exactly at the median $Q_2$.

**Correct:** 3

**Solution:**
**Step:** Recall what the quartiles mean. $Q_1$, $Q_2$ and $Q_3$ cut the ordered data into four parts, each holding about a quarter of the values: below $Q_1$, between $Q_1$ and $Q_2$, between $Q_2$ and $Q_3$, and above $Q_3$.
**Step:** Sort the voltages, comparing decimals digit by digit: $6.2, 6.4, 6.5, 6.8, 6.9, 7.1, 7.3, 7.5, 7.7, 7.9, 8.0, 8.3$.
**Step:** With $n = 12$ the median is $Q_2 = \dfrac{7.1 + 7.3}{2} = 7.2$. The halves have six values each, so $Q_1 = \dfrac{6.5 + 6.8}{2} = 6.65$ and $Q_3 = \dfrac{7.7 + 7.9}{2} = 7.8$.
**Step:** Compare the new cell: $7.2 < 7.4 < 7.8$, so it lies between the median and the third quartile.
**Step:** The answer is option 3: the cell is in the upper half of the data, but not in the top quarter.

---

:: id=quartile-location-15 kp=quartile-location d=1 section=quartile-location-sec2
? A data set has quartiles $Q_1 = 55$, $Q_2 = 63$ and $Q_3 = 70$. A value of $72$ is observed. Which statement best describes where it lies?

1. In the lowest quarter, below the first quartile $Q_1$.
2. Between the first quartile $Q_1$ and the median $Q_2$.
3. Between the median $Q_2$ and the third quartile $Q_3$.
4. In the highest quarter, above the third quartile $Q_3$.
5. Exactly at the median $Q_2$.

**Correct:** 4

**Solution:**
**Step:** Recall what the quartiles mean. $Q_1$, $Q_2$ and $Q_3$ cut the ordered data into four parts, each holding about a quarter of the values: below $Q_1$, between $Q_1$ and $Q_2$, between $Q_2$ and $Q_3$, and above $Q_3$.
**Step:** Compare the value with each cut in turn: $72$ is above $55$, above $63$ and above $70$.
**Step:** Because $72 > 70 = Q_3$, the value lies in the highest quarter of the data, which is option 4.

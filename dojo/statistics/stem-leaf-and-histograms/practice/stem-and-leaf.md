:: id=stem-and-leaf-01 kp=stem-and-leaf d=1 section=stem-and-leaf-sec1
? Eleven VS-100 units were timed until their output was steady. The times in seconds were

$$43, \quad 38, \quad 51, \quad 47, \quad 36, \quad 41, \quad 55, \quad 42, \quad 39, \quad 46, \quad 44.$$

Use the tens digit as the stem. Write the leaves of stem $4$ in increasing order as one number with no spaces (leaves $2, 5, 9$ would be written $259$).

**Answer:** 123467

**Solution:**
**Step:** Recall how a stem-and-leaf diagram works. Each value is split into a **stem** (its leading digits) and a **leaf** (its last digit), so the value $23$ is written $2 \mid 3$. The leaves in each row are listed in increasing order, and every leaf is one observation.
**Step:** The stem is the tens digit and the leaf is the ones digit. We need the row for stem $4$, so we pick out every value in the $40$s.
**Step:** Scanning the list, the values from $40$ to $49$ are $43, 47, 41, 42, 46, 44$. Their leaves are $3, 7, 1, 2, 6, 4$, in the order they appear in the data.
**Step:** A stem-and-leaf row lists its leaves in increasing order, so we sort $3, 7, 1, 2, 6, 4$ into $1, 2, 3, 4, 6, 7$. Written as one number, the row is $123467$.

---

:: id=stem-and-leaf-02 kp=stem-and-leaf d=1 section=stem-and-leaf-sec2
? The ordered diagram shows the number of solder defects on each of several boards, with key $1 \mid 3$ meaning $13$.

$$\begin{array}{r|l} 1 & 3\ 5\ 8 \\ 2 & 0\ 1\ 4\ 4\ 6 \\ 3 & 2\ 9 \\ 4 & 1 \end{array}$$

How many boards are in the data?

**Answer:** 11

**Solution:**
**Step:** Recall how a stem-and-leaf diagram works. Each value is split into a **stem** (its leading digits) and a **leaf** (its last digit). Every leaf is one observation, so
$$n = \text{total number of leaves}.$$
**Step:** Every leaf in the diagram is one observation, so the number of boards is the total number of leaves, not the number of stems.
**Step:** Count the leaves row by row: stem $1$ has $3$ leaves, stem $2$ has $5$, stem $3$ has $2$ and stem $4$ has $1$.
**Step:** Add the rows: $3 + 5 + 2 + 1 = 11$. A repeated leaf such as the two $4$s on stem $2$ counts twice, because two boards had $24$ defects.

---

:: id=stem-and-leaf-03 kp=stem-and-leaf d=2 section=stem-and-leaf-sec1
? Eleven resistors have values in ohms of

$$104, \quad 112, \quad 109, \quad 121, \quad 117, \quad 125, \quad 118, \quad 113, \quad 129, \quad 106, \quad 122.$$

Use everything except the last digit as the stem, so the stems are $10, 11, 12$. Write the leaves of stem $11$ in increasing order as one number.

**Answer:** 2378

**Solution:**
**Step:** Recall how a stem-and-leaf diagram works. Each value is split into a **stem** (its leading digits) and a **leaf** (its last digit), so the stem can have more than one digit.
**Step:** With three-digit values the leaf is still the last digit, and the stem is the first two digits. So the value $117$ has stem $11$ and leaf $7$.
**Step:** The values with stem $11$ are $112, 117, 118, 113$. Their leaves, in data order, are $2, 7, 8, 3$.
**Step:** Sort the leaves into increasing order: $2, 3, 7, 8$. The row for stem $11$ is written $2378$.

---

:: id=stem-and-leaf-04 kp=stem-and-leaf d=1 section=stem-and-leaf-sec2
? The ordered diagram shows the breakdown voltages, in volts, of several diodes, with key $5 \mid 3$ meaning $53$.

$$\begin{array}{r|l} 5 & 3\ 7\ 9 \\ 6 & 0\ 2\ 2\ 8 \\ 7 & 1\ 4 \\ 8 & 6 \end{array}$$

Find the smallest and the largest value.

**Input:** Smallest:
**Answer:** 53
**Input:** Largest:
**Answer:** 86

**Solution:**
**Step:** Recall how a stem-and-leaf diagram works. Each value is split into a **stem** (its leading digits) and a **leaf** (its last digit), and the diagram lists the values in increasing order when read top to bottom and left to right.
**Step:** The diagram is read from top to bottom, and left to right within a row, so it lists the data in increasing order. The smallest value is therefore the first leaf of the first row.
**Step:** The first row is stem $5$ with leaf $3$ first, so the smallest value is $53$. Remember to put the stem back in front of the leaf.
**Step:** The largest value is the last leaf of the last row: stem $8$ with leaf $6$, which is $86$.

---

:: id=stem-and-leaf-05 kp=stem-and-leaf d=2 section=stem-and-leaf-sec2
? The ordered diagram shows the number of retries needed by nine file uploads, with key $2 \mid 4$ meaning $24$.

$$\begin{array}{r|l} 2 & 4\ 7 \\ 3 & 1\ 3\ 5\ 8 \\ 4 & 0\ 2\ 6 \end{array}$$

Find the median.

**Answer:** 35

**Solution:**
**Step:** Recall the median of $n$ ordered values:
$$\text{median} = \begin{cases} x_{((n+1)/2)} & n \text{ odd},\\[4pt] \dfrac{x_{(n/2)} + x_{(n/2+1)}}{2} & n \text{ even}.\end{cases}$$
In a stem-and-leaf diagram $n$ is the number of leaves, and the leaves are already in order.
**Step:** Count the leaves: $2 + 4 + 3 = 9$. With $n = 9$, which is odd, the median is the single middle value, in position $\dfrac{9 + 1}{2} = 5$.
**Step:** Count along the sorted diagram. Stem $2$ holds positions $1$ and $2$ ($24$ and $27$). Stem $3$ then holds positions $3$ to $6$: $31, 33, 35, 38$.
**Step:** Position $5$ is the third value on stem $3$, which is $35$. The median is $35$, with four values on each side of it.

---

:: id=stem-and-leaf-06 kp=stem-and-leaf d=2 section=stem-and-leaf-sec2
? The ordered diagram shows the lifetimes of ten bulbs in tens of hours, with key $7 \mid 2$ meaning $72$.

$$\begin{array}{r|l} 7 & 2\ 5\ 8 \\ 8 & 0\ 3\ 4\ 6\ 9 \\ 9 & 1\ 4 \end{array}$$

Find the median.

**Answer:** 83.5

**Solution:**
**Step:** Recall the median of $n$ ordered values:
$$\text{median} = \begin{cases} x_{((n+1)/2)} & n \text{ odd},\\[4pt] \dfrac{x_{(n/2)} + x_{(n/2+1)}}{2} & n \text{ even}.\end{cases}$$
In a stem-and-leaf diagram $n$ is the number of leaves, and the leaves are already in order.
**Step:** There are $3 + 5 + 2 = 10$ leaves, which is an even number. So there is no single middle value, and the median is the mean of the values in positions $5$ and $6$.
**Step:** Stem $7$ holds positions $1$ to $3$, and stem $8$ holds positions $4$ to $8$: $80, 83, 84, 86, 89$. So position $5$ is $83$ and position $6$ is $84$.
**Step:** Average the two middle values:

$$\text{median} = \frac{83 + 84}{2} = 83.5.$$

---

:: id=stem-and-leaf-07 kp=stem-and-leaf d=3 section=stem-and-leaf-sec2
? The ordered diagram shows the cycle times, in seconds, of fifteen operations, with key $1 \mid 2$ meaning $12$.

$$\begin{array}{r|l} 1 & 2\ 5\ 7\ 9 \\ 2 & 0\ 1\ 3\ 4\ 6\ 8 \\ 3 & 1\ 2\ 5 \\ 4 & 0\ 4 \end{array}$$

Find the lower quartile $Q_1$ and the upper quartile $Q_3$.

**Input:** $Q_1 =$
**Answer:** 19
**Input:** $Q_3 =$
**Answer:** 32

**Solution:**
**Step:** Recall the median of $n$ ordered values:
$$\text{median} = \begin{cases} x_{((n+1)/2)} & n \text{ odd},\\[4pt] \dfrac{x_{(n/2)} + x_{(n/2+1)}}{2} & n \text{ even}.\end{cases}$$
In a stem-and-leaf diagram $n$ is the number of leaves, and the leaves are already in order.
**Step:** The leaves count $4 + 6 + 3 + 2 = 15$. The median is in position $\dfrac{15 + 1}{2} = 8$. Counting along: stem $1$ gives positions $1$ to $4$, and stem $2$ gives positions $5$ to $10$, so position $8$ is the fourth leaf on stem $2$, which is $24$.
**Step:** Because $n$ is odd, the median is left out when we split the data. The lower half is positions $1$ to $7$, which are $12, 15, 17, 19, 20, 21, 23$. Its middle value, the fourth, is $19$, so $Q_1 = 19$.
**Step:** The upper half is positions $9$ to $15$: $26, 28, 31, 32, 35, 40, 44$. Its middle value, the fourth, is $32$, so $Q_3 = 32$.
**Step:** Check the order: $19 < 24 < 32$, and each of the two halves holds $7$ values.

---

:: id=stem-and-leaf-08 kp=stem-and-leaf d=3 section=stem-and-leaf-sec2
? The ordered diagram shows the thicknesses of twelve coatings in micrometres, with key $2 \mid 6$ meaning $2.6$.

$$\begin{array}{r|l} 1 & 8\ 9 \\ 2 & 0\ 2\ 3\ 5\ 7 \\ 3 & 1\ 1\ 4\ 6 \\ 4 & 2 \end{array}$$

Find the interquartile range.

**Answer:** 1.15

**Solution:**
**Step:** Recall the median of $n$ ordered values:
$$\text{median} = \begin{cases} x_{((n+1)/2)} & n \text{ odd},\\[4pt] \dfrac{x_{(n/2)} + x_{(n/2+1)}}{2} & n \text{ even}.\end{cases}$$
The key of the diagram says how stem and leaf combine into a value.
**Step:** Count the leaves: $2 + 5 + 4 + 1 = 12$. Read off the data using the key: $1.8, 1.9, 2.0, 2.2, 2.3, 2.5, 2.7, 3.1, 3.1, 3.4, 3.6, 4.2$.
**Step:** With $n = 12$, the median is the mean of positions $6$ and $7$, and it splits the data into two halves of $6$. The lower half is $1.8, 1.9, 2.0, 2.2, 2.3, 2.5$, whose median is the mean of its middle pair: $Q_1 = \dfrac{2.0 + 2.2}{2} = 2.1$.
**Step:** The upper half is $2.7, 3.1, 3.1, 3.4, 3.6, 4.2$, so $Q_3 = \dfrac{3.1 + 3.4}{2} = 3.25$.
**Step:** The interquartile range is the difference:

$$\text{IQR} = Q_3 - Q_1 = 3.25 - 2.1 = 1.15.$$

---

:: id=stem-and-leaf-09 kp=stem-and-leaf d=2 section=stem-and-leaf-sec2
? The ordered diagram shows the failure loads, in kN, of eleven brackets, with key $3 \mid 4$ meaning $34$.

$$\begin{array}{r|l} 3 & 4\ 8 \\ 4 & 1\ 3\ 6\ 9 \\ 5 & 0\ 2\ 2\ 7 \\ 6 & 5 \end{array}$$

How many brackets failed below $50$ kN?

**Answer:** 6

**Solution:**
**Step:** Recall how a stem-and-leaf diagram works. Each value is split into a **stem** (its leading digits) and a **leaf** (its last digit), so a row with stem $s$ holds the values from $10s$ up to $10s + 9$.
**Step:** A value is below $50$ if its stem is $3$ or $4$. A value on stem $5$ starts at $50$ and is not below it, so the row for stem $5$ is not counted.
**Step:** Stem $3$ has $2$ leaves ($34$ and $38$) and stem $4$ has $4$ leaves ($41, 43, 46, 49$).
**Step:** Add them: $2 + 4 = 6$ brackets failed below $50$ kN.

---

:: id=stem-and-leaf-10 kp=stem-and-leaf d=3 section=stem-and-leaf-sec3
? The split-stem diagram shows eleven current readings in mA, with key $4 \mid 7$ meaning $4.7$.

$$\begin{array}{rl|l} 3 & (5\text{–}9) & 5\ 8 \\ 4 & (0\text{–}4) & 1\ 3\ 3 \\ 4 & (5\text{–}9) & 5\ 6\ 8\ 9 \\ 5 & (0\text{–}4) & 0\ 2 \end{array}$$

Find the median.

**Answer:** 4.5

**Solution:**
**Step:** Recall how a split stem-and-leaf diagram works. Each stem appears twice: the lower row holds leaves $0$ to $4$ and the upper row holds leaves $5$ to $9$, so a row covers a width of $5$.
**Step:** Each stem is split into a lower row (leaves $0$ to $4$) and an upper row (leaves $5$ to $9$), and the rows are still in increasing order. Reading the whole diagram gives the sorted data.
**Step:** Count the leaves: $2 + 3 + 4 + 2 = 11$. The median of $11$ values is in position $\dfrac{11 + 1}{2} = 6$.
**Step:** List the data in order: $3.5, 3.8, 4.1, 4.3, 4.3, 4.5, 4.6, 4.8, 4.9, 5.0, 5.2$. Position $6$ is $4.5$.
**Step:** The median is $4.5$ mA, with five readings on each side. A split row does not change the counting, since only its leaves count as positions.

---

:: id=stem-and-leaf-11 kp=stem-and-leaf d=3 section=stem-and-leaf-sec2
? The ordered diagram shows the number of packets received per second in a test, with key $5 \mid 1$ meaning $51$.

$$\begin{array}{r|l} 5 & 1\ 3\ 3\ 6\ 6\ 6\ 9 \\ 6 & 0\ 2\ 4\ 4 \end{array}$$

Find the mode.

**Answer:** 56

**Solution:**
**Step:** Recall the definition: the **mode** is the value with the highest frequency, $\text{mode} = \arg\max_x f(x)$, where $f(x)$ is the number of times $x$ occurs.
**Step:** The mode is the value that occurs most often. In a stem-and-leaf diagram, a repeated value shows up as the same leaf repeated in one row, so we look for the longest run of one repeated leaf.
**Step:** Stem $5$ has the leaf $3$ twice and the leaf $6$ three times. Stem $6$ has the leaf $4$ twice and nothing repeats more than that.
**Step:** The leaf $6$ on stem $5$ occurs three times, which is more than any other value, so the mode is $56$. Give the whole value, not the leaf alone.
**Step:** Check that nothing ties it: the next most common values, $53$ and $64$, each occur only twice, so there is a single mode. If two values had tied for the most occurrences, both would be modes.

---

:: id=stem-and-leaf-12 kp=stem-and-leaf d=2 section=stem-and-leaf-sec1
? A technician records seven pull-test results in newtons:

$$23, \quad 31, \quad 27, \quad 35, \quad 31, \quad 42, \quad 29.$$

Which diagram, using tens as stems, shows the data correctly?

1. $\begin{array}{r|l} 2 & 3\ 7\ 9 \\ 3 & 1\ 1\ 5 \\ 4 & 2 \end{array}$
2. $\begin{array}{r|l} 2 & 3\ 7\ 9 \\ 3 & 1\ 5 \\ 4 & 2 \end{array}$
3. $\begin{array}{r|l} 2 & 3\ 7\ 9 \\ 3 & 1\ 1\ 5\ 2 \\ 4 & \end{array}$
4. $\begin{array}{r|l} 3 & 2\ 7\ 9 \\ 1 & 1\ 1\ 5 \\ 2 & 2 \end{array}$
5. $\begin{array}{r|l} 2 & 3\ 7 \\ 3 & 1\ 1\ 5\ 9 \\ 4 & 2 \end{array}$

**Correct:** 1

**Solution:**
**Step:** Recall how a stem-and-leaf diagram is built. Split each value into a **stem** (its leading digits) and a **leaf** (its last digit), list the stems in order, and write the leaves of each stem in increasing order.
**Step:** Split each value into a tens stem and a ones leaf: $23$ is $2 \mid 3$, $27$ is $2 \mid 7$, $29$ is $2 \mid 9$, the two $31$s are $3 \mid 1$ twice, $35$ is $3 \mid 5$ and $42$ is $4 \mid 2$.
**Step:** Option 1 matches: stem $2$ has leaves $3, 7, 9$, stem $3$ has $1, 1, 5$ and stem $4$ has $2$, with $7$ leaves for $7$ values.
**Step:** The others each break a rule. Option 2 drops one of the repeated $31$s, option 3 puts the $42$ on stem $3$, option 4 uses the ones digits as stems, and option 5 moves $29$ from stem $2$ to stem $3$.

---

:: id=stem-and-leaf-13 kp=stem-and-leaf d=3 section=stem-and-leaf-sec2
? The ordered diagram shows the number of requests handled in each of several minutes, with key $2 \mid 1$ meaning $21$.

$$\begin{array}{r|l} 2 & 1\ 4 \\ 3 & \\ 4 & 0\ 3\ 5\ 5\ 7 \\ 5 & 2\ 6\ 8\ 9 \end{array}$$

Which of the following statements are true?

I. There are $11$ observations.

II. The median is $45$.

III. The mode is $47$.

1. I only
2. I and II only
3. II and III only
4. I, II and III
5. III only

**Correct:** 2

**Solution:**
**Step:** Recall how a stem-and-leaf diagram works. Each value is split into a **stem** and a **leaf**, every leaf is one observation, and so $n$ equals the total number of leaves.
**Step:** Statement I: count the leaves, $2 + 0 + 5 + 4 = 11$. The empty row for stem $3$ contributes nothing, so there are $11$ observations and I is true.
**Step:** Statement II: with $n = 11$ the median is in position $6$. The first two values are on stem $2$ and the next five are on stem $4$: $40, 43, 45, 45, 47$. Position $6$ is the second $45$, so the median is $45$ and II is true.
**Step:** Statement III: the mode is the most frequent value, and the leaf $5$ appears twice on stem $4$, so $45$ occurs twice, while $47$ occurs only once. The mode is $45$, so III is false.
**Step:** I and II are true and III is false, which is option 2.

---

:: id=stem-and-leaf-14 kp=stem-and-leaf d=4 section=stem-and-leaf-sec2
? The ordered diagram shows the number of faults found in ten inspections, with key $5 \mid 2$ meaning $52$.

$$\begin{array}{r|l} 5 & 2\ 6 \\ 6 & 1\ 3\ 3\ 7\ 8 \\ 7 & 0\ 4\ 5 \end{array}$$

An eleventh inspection finds $72$ faults, and this value is added to the diagram. Find the new median.

**Answer:** 67

**Solution:**
**Step:** Recall how a stem-and-leaf diagram works. Each value is split into a **stem** (its leading digits) and a **leaf** (its last digit), and the leaves in a row stay in increasing order.
**Step:** Add the new value to the row for stem $7$, in its sorted place, between $70$ and $74$. The stem-$7$ row becomes $0\ 2\ 4\ 5$, and the diagram now has $2 + 5 + 4 = 11$ leaves.
**Step:** With $n = 11$, which is odd, the median is the single middle value, in position $\dfrac{11 + 1}{2} = 6$. The earlier data had an even count of $10$, so the method has changed from averaging two values to picking one.
**Step:** Count to position $6$: stem $5$ gives $52, 56$ (positions $1$ and $2$), then stem $6$ gives $61, 63, 63, 67, 68$ (positions $3$ to $7$). Position $6$ is $67$.
**Step:** The new median is $67$. For comparison, the old median was $\dfrac{63 + 67}{2} = 65$, so adding a value above the middle moved the median up, to a single data value.

---

:: id=stem-and-leaf-15 kp=stem-and-leaf d=3 section=stem-and-leaf-sec2
? The ordered diagram shows the lengths of eleven rods in millimetres. The stem is the first two digits and the leaf is the last digit, with key $11 \mid 6$ meaning $116$.

$$\begin{array}{r|l} 10 & 3\ 8 \\ 11 & 0\ 2\ 5\ 6\ 9 \\ 12 & 1\ 4\ 4 \\ 13 & 2 \end{array}$$

Find the interquartile range.

**Answer:** 14

**Solution:**
**Step:** Recall the median of $n$ ordered values:
$$\text{median} = \begin{cases} x_{((n+1)/2)} & n \text{ odd},\\[4pt] \dfrac{x_{(n/2)} + x_{(n/2+1)}}{2} & n \text{ even}.\end{cases}$$
The key of the diagram says how stem and leaf combine into a value.
**Step:** Count the leaves: $2 + 5 + 3 + 1 = 11$. Reading the key, the data are $103, 108, 110, 112, 115, 116, 119, 121, 124, 124, 132$.
**Step:** With $n = 11$ the median is the sixth value, $116$. It is left out, and the quartiles are the medians of the two halves of $5$ values each.
**Step:** The lower half is $103, 108, 110, 112, 115$, so $Q_1 = 110$. The upper half is $119, 121, 124, 124, 132$, so $Q_3 = 124$.
**Step:** The interquartile range is $\text{IQR} = 124 - 110 = 14$ mm.

---

:: id=stem-and-leaf-16 kp=stem-and-leaf d=4 section=stem-and-leaf-sec2
? The ordered diagram shows ten measurements, with key $5 \mid 2$ meaning $52$. One leaf, $x$, is unreadable.

$$\begin{array}{r|l} 4 & 1\ 8\ 9 \\ 5 & 0\ 2\ x\ 6 \\ 6 & 1\ 4\ 7 \end{array}$$

The median of the data is $54$. Find $x$.

**Answer:** 6

**Solution:**
**Step:** Recall the median of $n$ ordered values:
$$\text{median} = \begin{cases} x_{((n+1)/2)} & n \text{ odd},\\[4pt] \dfrac{x_{(n/2)} + x_{(n/2+1)}}{2} & n \text{ even}.\end{cases}$$
**Step:** There are $3 + 4 + 3 = 10$ leaves, so the median is the mean of positions $5$ and $6$. The diagram is ordered, so the leaves on stem $5$ increase from left to right.
**Step:** Counting from the top: stem $4$ gives positions $1$ to $3$, so position $4$ is $50$ and position $5$ is $52$. Position $6$ is the unknown leaf, which is the value $50 + x$.
**Step:** The median is the mean of positions $5$ and $6$:

$$\frac{52 + (50 + x)}{2} = 54.$$

**Step:** Multiply by $2$ and simplify: $102 + x = 108$, so $x = 6$. This fits the ordering, because $6$ is not smaller than the leaf before it, $2$, and the leaf after it is also $6$.

---

:: id=stem-and-leaf-17 kp=stem-and-leaf d=5 section=stem-and-leaf-sec2
? The ordered diagram shows the number of dropped packets in ten tests, with key $3 \mid 2$ meaning $32$.

$$\begin{array}{r|l} 3 & 2\ 5\ 8 \\ 4 & 0\ 3\ 3\ 6\ 9 \\ 5 & 1\ 4 \end{array}$$

An eleventh test is run and records $98$ dropped packets. By how much do the interquartile range and the range change when this value is added?

**Input:** Change in IQR:
**Answer:** 2
**Input:** Change in range:
**Answer:** 44

**Solution:**
**Step:** Recall the range and the median of $n$ ordered values:
$$\text{range} = \max - \min, \qquad \text{median} = \begin{cases} x_{((n+1)/2)} & n \text{ odd},\\[4pt] \dfrac{x_{(n/2)} + x_{(n/2+1)}}{2} & n \text{ even}.\end{cases}$$
**Step:** First find both statistics for the original ten values: $32, 35, 38, 40, 43, 43, 46, 49, 51, 54$. The range is $54 - 32 = 22$. The median is the mean of positions $5$ and $6$, which is $43$, and it splits the data into halves of $5$.
**Step:** The lower half $32, 35, 38, 40, 43$ has median $Q_1 = 38$, and the upper half $43, 46, 49, 51, 54$ has median $Q_3 = 49$. So the original $\text{IQR} = 49 - 38 = 11$.
**Step:** Now add $98$ at the end. There are $11$ values, the median is position $6$, which is $43$, and it is left out. The lower half is unchanged, so $Q_1 = 38$. The upper half is now $46, 49, 51, 54, 98$, and its middle value gives $Q_3 = 51$. The new $\text{IQR} = 51 - 38 = 13$.
**Step:** The new range is $98 - 32 = 66$.
**Step:** The IQR rose from $11$ to $13$, a change of $2$. The range rose from $22$ to $66$, a change of $44$. One extreme value moved the range twenty times as much as the IQR, which is why the IQR is called resistant.

---

:: id=stem-and-leaf-18 kp=stem-and-leaf d=2 section=stem-and-leaf-sec1
? Which statement about stem-and-leaf diagrams is correct?

1. Every original data value can be recovered from the diagram.
2. The leaf is the first digit of each value and the stem is the last.
3. A stem with no data is left out of the diagram.
4. A repeated value is written once, because the diagram shows distinct values.
5. The diagram cannot be used to find the median.

**Correct:** 1

**Solution:**
**Step:** Recall how a stem-and-leaf diagram works. Each value is split into a **stem** (its leading digits) and a **leaf** (its last digit), so the diagram keeps the individual values, while a histogram keeps only counts per class.
**Step:** A stem-and-leaf diagram keeps each value's digits: the stem gives the leading digits and the leaf gives the last digit, so putting the stem and leaf back together recovers the value. That makes option 1 correct, and it is the main advantage over a histogram.
**Step:** Options 2 to 5 each state a rule backwards. The leaf is the *last* digit. An empty stem *is* listed, so that gaps in the data stay visible. A repeated value is written once for *each* time it occurs, so the leaf count equals $n$. And because the leaves are ordered, the median can be found by counting leaves.
**Step:** So only option 1 is a true statement about the diagram.

---

:: id=stem-and-leaf-19 kp=stem-and-leaf d=1 section=stem-and-leaf-sec1
? Eight cable lengths in centimetres are

$$52, \quad 47, \quad 58, \quad 63, \quad 45, \quad 51, \quad 49, \quad 60.$$

Use the tens digit as the stem. How many leaves are on the row for stem $5$?

**Answer:** 3

**Solution:**
**Step:** Recall that in a stem-and-leaf diagram each value is split into a stem (its tens digit here) and a leaf (its ones digit), and every leaf is one observation.
**Step:** The row for stem $5$ holds the values from $50$ to $59$, so we scan the list for values in the $50$s.
**Step:** The values in the fifties are $52$, $58$ and $51$. The others are in the $40$s or $60$s.
**Step:** Their leaves are $2$, $8$ and $1$, which is $3$ leaves, so the row for stem $5$ is $1\ 2\ 8$ when sorted.

---

:: id=stem-and-leaf-20 kp=stem-and-leaf d=2 section=stem-and-leaf-sec2
? The ordered diagram shows the times in minutes of ten test runs, with key $2 \mid 1$ meaning $21$.

$$\begin{array}{r|l} 2 & 1\ 4\ 6 \\ 3 & 0\ 2\ 5\ 7\ 8 \\ 4 & 1\ 3 \end{array}$$

What is the median time?

**Answer:** 33.5

**Solution:**
**Step:** Recall that a stem-and-leaf diagram lists the data in order, so the median can be read by counting leaves from either end. There are $3 + 5 + 2 = 10$ leaves.
**Step:** With $n = 10$ values the median is the mean of the $5$th and $6$th values, which sit at positions $\dfrac{n}{2}$ and $\dfrac{n}{2} + 1$.
**Step:** Count along the diagram: the first row has $3$ values, so the $4$th and $5$th are the first two of stem $3$, namely $30$ and $32$. The $6$th is the next leaf in that row, $35$.
**Step:** The $5$th value is $32$ and the $6$th value is $35$, so the median is $\dfrac{32 + 35}{2} = 33.5$.

---

:: id=stem-and-leaf-21 kp=stem-and-leaf d=2 section=stem-and-leaf-sec3
? A split-stem diagram of voltages in volts uses the key $1 \mid 2$ meaning $1.2$. Each stem appears twice: leaves $0$ to $4$ in the first row and leaves $5$ to $9$ in the second.

$$\begin{array}{r|l} 1 & 2\ 4 \\ 1 & 5\ 7\ 8\ 9 \\ 2 & 0\ 1\ 3 \\ 2 & 6\ 8 \end{array}$$

How many readings are at least $1.5$ and less than $2.5$?

**Answer:** 7

**Solution:**
**Step:** Recall that in a split-stem diagram the lower row of each stem holds leaves $0$ to $4$ and the upper row holds leaves $5$ to $9$, so a stem such as $1$ covers $1.0$ to $1.9$ in two rows.
**Step:** The values from $1.5$ up to $1.9$ are in the second row, the upper row of stem $1$, which has $4$ leaves: $1.5, 1.7, 1.8, 1.9$.
**Step:** The values from $2.0$ to $2.4$ are in the lower row of stem $2$, which has $3$ leaves: $2.0, 2.1, 2.3$. The last row starts at $2.5$, so it is excluded.
**Step:** Add the counts: $4 + 3 = 7$ readings.

---

:: id=stem-and-leaf-22 kp=stem-and-leaf d=2 section=stem-and-leaf-sec2
? The ordered diagram shows the masses of several parts in grams, with key $6 \mid 4$ meaning $64$.

$$\begin{array}{r|l} 6 & 1\ 4\ 7 \\ 7 & 0\ 3\ 3\ 8 \\ 8 & 2\ 5\ 9 \end{array}$$

What is the range of the masses?

**Answer:** 28

**Solution:**
**Step:** Recall that the range is the largest value minus the smallest value, $\text{range} = \max - \min$, and the ordered diagram shows both ends directly.
**Step:** The smallest value is the first leaf of the first row, stem $6$ and leaf $1$, which reads $61$ with the key.
**Step:** The largest value is the last leaf of the last row, stem $8$ and leaf $9$, which reads $89$.
**Step:** The range is $89 - 61 = 28$ grams.

---

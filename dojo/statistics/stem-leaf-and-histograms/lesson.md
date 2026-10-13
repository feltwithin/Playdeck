---
topic: stem-leaf-and-histograms
title: Stem-and-Leaf Diagrams and Histograms
order: 50
kps:
  - key: stem-and-leaf
    title: Stem-and-leaf diagrams
    prerequisites: [range-and-iqr/quartiles-and-iqr]
  - key: frequency-histograms
    title: Frequency tables, histograms and frequency polygons
  - key: distribution-shape
    title: Shape, skew, clusters, gaps and outliers
    prerequisites: [frequency-histograms, median-and-quartiles/median-and-mode, mode/mode, mean-and-variance/sample-mean]
---

# Lesson: full
:: id=stem-leaf-and-histograms-lesson minutes=80 title="Stem-and-leaf diagrams and histograms"

## Seeing a data set
:: role=tutorial kp=stem-and-leaf

A table of fifty numbers is accurate and almost useless. You cannot see where the values pile up, where they thin out, or whether one reading sits far from the rest. This lesson is about three pictures that fix that: the **stem-and-leaf diagram**, the **histogram** and the **frequency polygon**.

Each one answers the same question, *what does the distribution of this data look like?*, with a different trade-off. The stem-and-leaf diagram keeps every original value. The histogram throws the individual values away but handles hundreds of observations. The polygon is the histogram redrawn as a line, which makes two data sets easy to compare.

Once the picture is drawn, we read it: where the centre is, how wide the spread is, and whether there are clusters, gaps or outliers.

---

## Stem-and-leaf diagrams
:: role=tutorial kp=stem-and-leaf

A stem-and-leaf diagram splits every number into two pieces: the **leaf** is the last digit, and the **stem** is everything in front of it. The number $47$ has stem $4$ and leaf $7$. The number $118$ has stem $11$ and leaf $8$.

To build one:

- Find the smallest and largest stems, and write every stem in between in a column, in order, **including stems with no data**.
- Go through the data and write each leaf in the row of its stem.
- Rewrite each row with its leaves in increasing order.
- Add a **key** that says how to read a leaf, such as "$4 \mid 7$ means $47$ s".

The finished diagram looks like a histogram turned on its side: the length of a row shows how many values fall in it. But unlike a histogram, every value can still be read off.

---

## Example: building a stem-and-leaf diagram
:: role=example kp=stem-and-leaf id=stem-and-leaf-sec1

Fifteen VS-100 units were timed from power-on until the output was steady. The times in seconds were

$$34, \quad 21, \quad 47, \quad 38, \quad 29, \quad 33, \quad 41, \quad 25, \quad 36, \quad 52, \quad 30, \quad 44, \quad 27, \quad 38, \quad 49.$$

Build a stem-and-leaf diagram.

**Choose the stems.** The values run from $21$ to $52$, so the tens digits $2, 3, 4, 5$ are the stems and each ones digit is a leaf.

**Fill in the leaves in the order the data comes.** Going down the list: $34$ puts a $4$ on stem $3$, $21$ puts a $1$ on stem $2$, $47$ puts a $7$ on stem $4$, and so on. The unsorted diagram is

$$\begin{array}{r|l} 2 & 1\ 9\ 5\ 7 \\ 3 & 4\ 8\ 3\ 6\ 0\ 8 \\ 4 & 7\ 1\ 4\ 9 \\ 5 & 2 \end{array}$$

**Order each row.** Sorting the leaves turns the diagram into a sorted list of the data, which is what makes it useful for the median and quartiles:

$$\begin{array}{r|l} 2 & 1\ 5\ 7\ 9 \\ 3 & 0\ 3\ 4\ 6\ 8\ 8 \\ 4 & 1\ 4\ 7\ 9 \\ 5 & 2 \end{array}$$

**Key:** $2 \mid 1$ means $21$ s.

**Check.** Count the leaves: $4 + 6 + 4 + 1 = 15$, the number of units. If the leaf count differs from $n$, a value was dropped or written twice. Repeated values such as the two $38$s are written twice.

---

:: role=check kp=stem-and-leaf id=stem-and-leaf-lesson-check-1
? Eight capacitors were tested and their leakage currents, in nA, were

$$62, \quad 55, \quad 71, \quad 58, \quad 66, \quad 74, \quad 59, \quad 63.$$

Use tens as stems. Write the leaves of stem $5$ in increasing order as one number with no spaces (leaves $2, 5, 9$ would be written $259$).

**Answer:** 589

**Solution:**
**Step:** Recall that a stem-and-leaf diagram splits each value into a stem (its leading digits) and a leaf (its last digit), with the leaves of each row in increasing order. The values with tens digit $5$ are $55$, $58$ and $59$, so their leaves are $5$, $8$ and $9$. In increasing order the row for stem $5$ reads $5\ 8\ 9$, which is written $589$.

---

:: role=check kp=stem-and-leaf id=stem-and-leaf-lesson-check-1b
? Seven resistors have values, in ohms,

$$118, \quad 125, \quad 131, \quad 122, \quad 109, \quad 127, \quad 114.$$

Use all digits except the last as the stem, so the stems are $10, 11, 12, 13$. Write the leaves of stem $12$ in increasing order as one number.

**Answer:** 257

**Solution:**
**Step:** Recall that a stem-and-leaf diagram splits each value into a stem (its leading digits) and a leaf (its last digit). The stem is everything except the last digit, so the values on stem $12$ are $125$, $122$ and $127$. Their leaves are $5$, $2$ and $7$, and in increasing order they are $2, 5, 7$, written $257$. Stems are allowed to have two digits.

---

## Reading medians and quartiles from the diagram
:: role=tutorial kp=stem-and-leaf

Because the leaves in each row are sorted, a stem-and-leaf diagram *is* the sorted data list, written compactly. Reading it from top to bottom and left to right gives the values from smallest to largest.

That means everything you know about position-based summaries applies directly:

- $n$ is the total number of leaves.
- The minimum is the first leaf, and the maximum is the last leaf.
- The median, $Q_1$ and $Q_3$ are found by counting along to the right position, with the same halves rule as before.

You never need to rewrite the data. Count leaves, and read off the stem for each position.

---

## Example: median and quartiles from a diagram
:: role=example kp=stem-and-leaf id=stem-and-leaf-sec2

Eighteen packets were timed crossing a network link. The ordered diagram is below, with key $1 \mid 2$ meaning $12$ ms.

$$\begin{array}{r|l} 1 & 2\ 4\ 4\ 7 \\ 2 & 0\ 3\ 5\ 5\ 8\ 9 \\ 3 & 1\ 2\ 2\ 6 \\ 4 & 0\ 3\ 7\ 8 \end{array}$$

Find the median, $Q_1$, $Q_3$ and the IQR.

**Count.** The rows hold $4 + 6 + 4 + 4 = 18$ leaves, so $n = 18$.

**Median.** With $n$ even, the median is the mean of positions $9$ and $10$. Counting leaves from the top: stem $1$ covers positions $1$ to $4$, and stem $2$ covers positions $5$ to $10$. Position $9$ is the fifth leaf on stem $2$, which is $28$, and position $10$ is the sixth, which is $29$.

$$\text{median} = \frac{28 + 29}{2} = 28.5.$$

**Quartiles.** The median splits the $18$ values into two halves of $9$. $Q_1$ is the median of the lower half, which is its fifth value: position $5$ overall, the first leaf on stem $2$, so $Q_1 = 20$. $Q_3$ is the median of the upper half, which is position $9 + 5 = 14$ overall. Stem $3$ covers positions $11$ to $14$, so position $14$ is its last leaf and $Q_3 = 36$.

**IQR.**

$$\text{IQR} = Q_3 - Q_1 = 36 - 20 = 16 \text{ ms}.$$

**Check.** The three values are in order, $20 < 28.5 < 36$, and each half of the data was split again into two groups of $4$ or $5$ values, which is what quartiles should do.

---

:: role=check kp=stem-and-leaf id=stem-and-leaf-lesson-check-2
? The ordered diagram shows bearing temperatures in $^\circ$C, with key $6 \mid 1$ meaning $61$.

$$\begin{array}{r|l} 6 & 1\ 4\ 8 \\ 7 & 0\ 2\ 5\ 7\ 9 \\ 8 & 3\ 6\ 8 \end{array}$$

Find the median.

**Answer:** 75

**Solution:**
**Step:** Recall that every leaf is one observation, so $n$ equals the number of leaves, and the median of $n$ ordered values is the middle value ($n$ odd) or the mean of the two middle values ($n$ even). Count the leaves: $3 + 5 + 3 = 11$, so $n = 11$ is odd and the median is in position $\dfrac{11+1}{2} = 6$. Stem $6$ covers positions $1$ to $3$, and the third leaf on stem $7$ is position $6$: it is $75$.

---

:: role=check kp=stem-and-leaf id=stem-and-leaf-lesson-check-2b
? The ordered diagram shows the lifetimes of twelve LEDs in hundreds of hours, with key $1 \mid 3$ meaning $13$.

$$\begin{array}{r|l} 1 & 3\ 5\ 9 \\ 2 & 1\ 2\ 4\ 6\ 8 \\ 3 & 0\ 5\ 7\ 7 \end{array}$$

Find the interquartile range.

**Answer:** 12.5

**Solution:**
**Step:** Recall that every leaf is one observation, so $n$ equals the number of leaves, and the median of $n$ ordered values is the middle value ($n$ odd) or the mean of the two middle values ($n$ even). There are $3 + 5 + 4 = 12$ values. The median is the mean of positions $6$ and $7$, which are $24$ and $26$, giving $25$. The lower half is $13, 15, 19, 21, 22, 24$, and its median is $\dfrac{19 + 21}{2} = 20 = Q_1$.
**Step:** The upper half is $26, 28, 30, 35, 37, 37$, and its median is $\dfrac{30 + 35}{2} = 32.5 = Q_3$. So $\text{IQR} = 32.5 - 20 = 12.5$.

---

## Split stems and decimals
:: role=tutorial kp=stem-and-leaf

Sometimes a stem collects too many leaves and the diagram is a few long rows that hide the shape. The fix is to **split each stem into two rows**: the first holds leaves $0$ to $4$ and the second holds leaves $5$ to $9$. Both rows carry the same stem.

Data with decimals work the same way. Choose the last digit shown as the leaf, and put the decimal point in the key. If the readings are $4.6$ and $5.2$, the stems are $4$ and $5$ and the key says "$4 \mid 6$ means $4.6$".

The diagram is still a sorted list. Reading order is stem by stem, and within a stem the lower row comes before the upper row.

---

## Example: a split-stem diagram with decimals
:: role=example kp=stem-and-leaf id=stem-and-leaf-sec3

Eighteen supply-voltage readings, in volts, are

$$5.6, \quad 4.3, \quad 5.2, \quad 6.1, \quad 4.9, \quad 5.5, \quad 4.1, \quad 5.6, \quad 6.8, \quad 5.0, \quad 4.6, \quad 5.9, \quad 4.4, \quad 5.7, \quad 5.3, \quad 6.4, \quad 4.8, \quad 6.3.$$

Draw a split-stem diagram and find the median.

**Stems and leaves.** The readings run from $4.1$ to $6.8$. The whole-number part is the stem and the tenths digit is the leaf. Each stem gets two rows, one for leaves $0$ to $4$ and one for leaves $5$ to $9$:

$$\begin{array}{rl|l} 4 & (0\text{–}4) & 1\ 3\ 4 \\ 4 & (5\text{–}9) & 6\ 8\ 9 \\ 5 & (0\text{–}4) & 0\ 2\ 3 \\ 5 & (5\text{–}9) & 5\ 6\ 6\ 7\ 9 \\ 6 & (0\text{–}4) & 1\ 3\ 4 \\ 6 & (5\text{–}9) & 8 \end{array}$$

**Key:** $4 \mid 6$ means $4.6$ V. Leaf count: $3 + 3 + 3 + 5 + 3 + 1 = 18$, as it should be.

**Median.** With $n = 18$ the median is the mean of positions $9$ and $10$. The first three rows hold $3 + 3 + 3 = 9$ leaves, so position $9$ is the last leaf of the row $5\,(0\text{–}4)$, which is $5.3$. Position $10$ is the first leaf of the next row, $5\,(5\text{–}9)$, which is $5.5$.

$$\text{median} = \frac{5.3 + 5.5}{2} = 5.4 \text{ V}.$$

**Why split?** Without splitting, stem $5$ would be one row of eight leaves and the bump around $5.5$ to $5.7$ would be hidden.

---

:: role=check kp=stem-and-leaf id=stem-and-leaf-lesson-check-3
? The split-stem diagram shows rod diameters in millimetres, with key $3 \mid 6$ meaning $3.6$.

$$\begin{array}{rl|l} 3 & (0\text{–}4) & 1\ 2\ 4 \\ 3 & (5\text{–}9) & 6\ 8 \\ 4 & (0\text{–}4) & 0\ 1\ 3\ 3 \\ 4 & (5\text{–}9) & 5\ 7\ 9 \\ 5 & (0\text{–}4) & 2 \end{array}$$

Find the median.

**Answer:** 4.1

**Solution:**
**Step:** Recall that in a split-stem diagram each stem appears twice, the lower row with leaves $0$ to $4$ and the upper row with leaves $5$ to $9$, and every leaf is one observation. The rows hold $3 + 2 + 4 + 3 + 1 = 13$ leaves, so the median is position $7$. Counting through the rows: $3.1, 3.2, 3.4, 3.6, 3.8, 4.0$ are positions $1$ to $6$, so position $7$ is the next leaf, $4.1$ mm.

---

:: role=check kp=stem-and-leaf id=stem-and-leaf-lesson-check-3b
? The split-stem diagram shows impedance readings in kΩ, with key $2 \mid 5$ meaning $2.5$.

$$\begin{array}{rl|l} 1 & (5\text{–}9) & 6\ 8\ 9 \\ 2 & (0\text{–}4) & 0\ 1\ 1\ 3 \\ 2 & (5\text{–}9) & 5\ 5\ 7 \\ 3 & (0\text{–}4) & 2 \end{array}$$

How many readings are at least $2.5$ kΩ?

**Answer:** 4

**Solution:**
**Step:** Recall that in a split-stem diagram each stem appears twice, the lower row with leaves $0$ to $4$ and the upper row with leaves $5$ to $9$. A reading is at least $2.5$ if it is in the upper row of stem $2$ or beyond. The row $2\,(5\text{–}9)$ holds $2.5, 2.5, 2.7$, and the row $3\,(0\text{–}4)$ holds $3.2$. That is $3 + 1 = 4$ readings. Note that the leaf $5$ counts, because the question says "at least".

---

## Frequency tables for continuous data
:: role=tutorial kp=frequency-histograms

A stem-and-leaf diagram handles a few dozen values. For hundreds, we group the data into **class intervals** and record how many observations fall in each. The result is a **frequency table**.

| settling time $x$ (ms) | frequency |
|---|---|
| $40 \le x < 50$ | 2 |
| $50 \le x < 60$ | 5 |
| $60 \le x < 70$ | 9 |

The notation $40 \le x < 50$ means "from $40$ up to, but not including, $50$". Each class includes its lower end and excludes its upper end, so a reading of exactly $50$ belongs to the *next* class. That rule gives every measurement exactly one class.

**Choosing the classes.** The classes must start at or below the smallest value, finish at or above the largest, have equal widths, and leave no gap between them. A sensible number of classes is about $4$ to $10$. Too many classes leave most of them nearly empty and the shape disappears into noise. Too few merge everything into a lump. A common rule of thumb for the count is $\sqrt{n}$, so $40$ observations suggest about $6$ classes.

---

## Example: choosing class intervals
:: role=example kp=frequency-histograms id=frequency-histograms-sec1

Forty wire-bond pull strengths range from $7.6$ N to $31.9$ N. Choose equal-width classes starting at a round number and say how many there are.

**The range.** $31.9 - 7.6 = 24.3$ N. We want about $\sqrt{40} \approx 6$ classes, so the width should be near $24.3 / 6 \approx 4$ N. A round width close to that is $5$ N.

**Test the candidate.** Start at $5$, the round number just below $7.6$. With width $5$ the classes are

$$5 \le x < 10, \quad 10 \le x < 15, \quad 15 \le x < 20, \quad 20 \le x < 25, \quad 25 \le x < 30, \quad 30 \le x < 35.$$

The first class starts below $7.6$, and the last class ends above $31.9$. The upper end of each class is the lower end of the next, so there are no gaps and no overlaps. That is $6$ classes.

**Why not other widths?** A width of $1$ N needs about $25$ classes, and with only $40$ readings most would hold one value or none. A width of $30$ N puts everything in one or two classes and reveals nothing. Width $5$ sits in the useful middle.

---

:: role=check kp=frequency-histograms id=frequency-histograms-lesson-check-1
? Shear strengths run from $22.4$ MPa to $41.3$ MPa. Using classes of width $5$ that start at $20$, how many classes are needed to cover the data?

**Answer:** 5

**Solution:**
**Step:** Recall what valid classes need: equal width, no overlap, the first class starting at or below the minimum and the last ending above the maximum, so each value falls in exactly one class $a \le x < b$. The classes are $20 \le x < 25$, $25 \le x < 30$, $30 \le x < 35$, $35 \le x < 40$ and $40 \le x < 45$. The last one is needed because $41.3$ lies in it, and it ends above the maximum. That is $5$ classes.

---

:: role=check kp=frequency-histograms id=frequency-histograms-lesson-check-1b
? Cycle times run from $12$ s to $38$ s. Using classes of width $5$ that start at $10$, how many classes are needed?

**Answer:** 6

**Solution:**
**Step:** Recall what valid classes need: equal width, no overlap, the first class starting at or below the minimum and the last ending above the maximum, so each value falls in exactly one class $a \le x < b$. The classes are $10$–$15$, $15$–$20$, $20$–$25$, $25$–$30$, $30$–$35$ and $35$–$40$. The maximum $38$ is in the last one, which ends at $40$, so $6$ classes cover the data.

---

## Tallying into classes
:: role=tutorial kp=frequency-histograms

Once the classes are set, go through the data once and place each value in exactly one class. Tally marks help, or cross each value off as it is counted.

The only place people slip is a value that sits exactly on a boundary. Remember the rule: **a boundary value goes in the class that starts there.** A reading of $50$ is counted in $50 \le x < 60$, never in $40 \le x < 50$.

---

## Example: tallying data into classes
:: role=example kp=frequency-histograms id=frequency-histograms-sec2

Twelve solder-joint heights, in micrometres, are

$$41, \quad 38, \quad 50, \quad 45, \quad 50, \quad 53, \quad 47, \quad 40, \quad 52, \quad 49, \quad 38, \quad 44.$$

Complete the frequency table for the classes $30 \le x < 40$, $40 \le x < 50$ and $50 \le x < 60$.

**Class $30 \le x < 40$.** Values below $40$: $38$ and $38$. That is $2$.

**Class $40 \le x < 50$.** Values from $40$ up to but not including $50$: $41, 45, 47, 40, 49, 44$. The value $40$ is on a boundary, and the rule puts it here, in the class that starts at $40$. That is $6$.

**Class $50 \le x < 60$.** Values from $50$ upward: $50, 50, 53, 52$. Both $50$s go here, for the same reason. That is $4$.

**Check.** $2 + 6 + 4 = 12$, the number of readings.

---

:: role=check kp=frequency-histograms id=frequency-histograms-lesson-check-2
? Ten fatigue lives, in thousands of cycles, are

$$9, \quad 10, \quad 19, \quad 20, \quad 5, \quad 12, \quad 29, \quad 30, \quad 18, \quad 21.$$

Using the classes $0 \le x < 10$, $10 \le x < 20$, $20 \le x < 30$ and $30 \le x < 40$, find the frequency of the class $10 \le x < 20$.

**Answer:** 4

**Solution:**
**Step:** Recall the class convention: each class $a \le x < b$ includes its lower boundary and excludes its upper boundary. Values from $10$ up to but not including $20$ are $10, 19, 12, 18$. The $10$ sits on the lower boundary and is included; the $20$ sits on the upper boundary and belongs to the next class. So the frequency is $4$.

---

:: role=check kp=frequency-histograms id=frequency-histograms-lesson-check-2b
? Ten readings of tensile strength, in MPa, are

$$60, \quad 75, \quad 62, \quad 70, \quad 80, \quad 74, \quad 68, \quad 70, \quad 85, \quad 79.$$

Using the classes $60 \le x < 70$, $70 \le x < 80$ and $80 \le x < 90$, find the frequency of $70 \le x < 80$.

**Answer:** 5

**Solution:**
**Step:** Recall the class convention: each class $a \le x < b$ includes its lower boundary and excludes its upper boundary. Values from $70$ up to but not including $80$ are $75, 70, 74, 70, 79$. Both $70$s are boundary values and count here. The $80$ belongs to the next class. So the frequency is $5$.

---

## Checking and completing a frequency table
:: role=tutorial kp=frequency-histograms

A finished frequency table must account for every observation exactly once, so the frequencies add to $n$. That gives two uses:

- **Check a table:** add the frequencies and compare with $n$.
- **Find a missing frequency:** subtract the known frequencies from $n$.

Two further columns appear often. The **relative frequency** of a class is its frequency divided by $n$, the fraction of the data in that class, and the relative frequencies add to $1$. The **cumulative frequency** of a class is the number of observations in that class and every class before it, so it ends at $n$.

---

## Example: finding a missing frequency
:: role=example kp=frequency-histograms id=frequency-histograms-sec3

Forty lengths are tallied below, but the frequency of the fourth class was smudged.

| length $x$ (mm) | frequency |
|---|---|
| $30 \le x < 35$ | 5 |
| $35 \le x < 40$ | 11 |
| $40 \le x < 45$ | 14 |
| $45 \le x < 50$ | ? |
| $50 \le x < 55$ | 4 |

**The rule.** Every observation lies in exactly one class, so the five frequencies must add to $40$.

**Add the known ones.** $5 + 11 + 14 + 4 = 34$.

**Subtract from the total.**

$$\text{missing} = 40 - 34 = 6.$$

**The class $45 \le x < 50$ has frequency $6$.**

**Check.** $5 + 11 + 14 + 6 + 4 = 40$. ✓

---

:: role=check kp=frequency-histograms id=frequency-histograms-lesson-check-3
? Thirty readings are tallied into five classes with frequencies $3, 8, ?, 9, 2$. Find the missing frequency.

**Answer:** 8

**Solution:**
**Step:** Recall that the frequencies of a frequency table add to the number of observations, $\sum f_i = n$. The known frequencies add to $3 + 8 + 9 + 2 = 22$, and all five must add to $30$, so the missing one is $30 - 22 = 8$.

---

:: role=check kp=frequency-histograms id=frequency-histograms-lesson-check-3b
? Thirty-five readings are tallied into four classes with frequencies $12, 7, 5, ?$. Find the missing frequency.

**Answer:** 11

**Solution:**
**Step:** Recall that the frequencies of a frequency table add to the number of observations, $\sum f_i = n$. The known frequencies add to $12 + 7 + 5 = 24$. The total is $35$, so the missing frequency is $35 - 24 = 11$.

---

## Example: relative and cumulative frequency
:: role=example kp=frequency-histograms id=frequency-histograms-sec4

Forty bit-rate measurements, in Mb/s, are tallied below. Add the relative and cumulative frequency, and find the fraction of the measurements below $40$.

| class | frequency | relative | cumulative |
|---|---|---|---|
| $10 \le x < 20$ | 6 | ? | ? |
| $20 \le x < 30$ | 10 | ? | ? |
| $30 \le x < 40$ | 14 | ? | ? |
| $40 \le x < 50$ | 7 | ? | ? |
| $50 \le x < 60$ | 3 | ? | ? |

**Relative frequency** is frequency divided by $n = 40$:

$$\frac{6}{40} = 0.15, \quad \frac{10}{40} = 0.25, \quad \frac{14}{40} = 0.35, \quad \frac{7}{40} = 0.175, \quad \frac{3}{40} = 0.075.$$

They add to $0.15 + 0.25 + 0.35 + 0.175 + 0.075 = 1$, as they must.

**Cumulative frequency** is a running total: $6$, then $6 + 10 = 16$, then $16 + 14 = 30$, then $30 + 7 = 37$, then $37 + 3 = 40$. The last entry is $n$, which is a free check.

**Below $40$.** The class $30 \le x < 40$ is the last one that ends at or before $40$, so its cumulative frequency, $30$, counts everything below $40$. As a fraction, $\dfrac{30}{40} = 0.75$.

---

:: role=check kp=frequency-histograms id=frequency-histograms-lesson-check-4
? Fifty readings are tallied into five classes with frequencies $5, 12, 18, 10, 5$. Find the relative frequency of the third class.

**Answer:** 0.36

**Solution:**
**Step:** Recall the relative frequency of a class, $\dfrac{f_i}{n}$, with $n = \sum f_i$. The third class has frequency $18$ out of $n = 50$, so its relative frequency is $\dfrac{18}{50} = 0.36$.

---

:: role=check kp=frequency-histograms id=frequency-histograms-lesson-check-4b
? Thirty readings are tallied into four classes with frequencies $3, 8, 14, 5$. Find the cumulative frequency of the third class.

**Answer:** 25

**Solution:**
**Step:** Recall that the cumulative frequency up to a class is the running total of the class frequencies, and the frequencies add to $n$. The cumulative frequency is the running total up to and including the third class: $3 + 8 + 14 = 25$. That means $25$ of the $30$ readings are at or below the upper end of that class.

---

## Histograms
:: role=tutorial kp=frequency-histograms

A **histogram** draws a frequency table. Put the measurement scale on the horizontal axis. Over each class interval, draw a bar whose **height is that class's frequency**.

Two features separate a histogram from an ordinary bar chart:

- **The bars touch.** Class intervals meet end to end on one continuous scale, and a gap would suggest two unrelated categories. An *empty* class is a bar of height zero, so a visible gap in a histogram always means that no data lies there.
- **The heights are single-class frequencies.** Do not plot cumulative frequencies unless a question asks for them. A cumulative bar for a later class includes everything before it, so cumulative bars only ever grow.

---

## Example: drawing a histogram from a frequency table
:: role=example kp=frequency-histograms id=frequency-histograms-sec5

Twenty-eight VS-100 settling times are tallied below. Describe the correct histogram.

| settling time $x$ (ms) | frequency |
|---|---|
| $40 \le x < 50$ | 2 |
| $50 \le x < 60$ | 5 |
| $60 \le x < 70$ | 9 |
| $70 \le x < 80$ | 7 |
| $80 \le x < 90$ | 4 |
| $90 \le x < 100$ | 1 |

**The axes.** The horizontal axis shows settling time, marked at the class boundaries $40, 50, \ldots, 100$. The vertical axis shows frequency, up to the tallest bar, $9$.

**The bars.** Each bar sits over its own class, as wide as the class and as tall as its frequency: $2$, $5$, $9$, $7$, $4$, $1$. Neighbouring bars touch.

![Histogram of settling times: touching bars over 40 to 100 ms with heights 2, 5, 9, 7, 4, 1](https://posh-nightingale-269.convex.site/dojo/figures/47326daa8951f800.svg)

**Spotting wrong drawings.** If you are asked to pick the correct histogram, test each candidate against three things: bars touching, heights equal to the frequencies, and heights in the table's order. A drawing with gaps treats the classes as categories. A drawing with the heights reversed has the peak in the wrong place. And a drawing whose bars only grow plots the cumulative frequencies $2, 7, 16, 23, 27, 28$, shown below, which is wrong for a frequency histogram.

![A wrong histogram that plots cumulative frequencies 2, 7, 16, 23, 27, 28 instead of the class frequencies](https://posh-nightingale-269.convex.site/dojo/figures/b7c14da41b1e1068.svg)

---

:: role=check kp=frequency-histograms id=frequency-histograms-lesson-check-5
? This histogram shows hole lengths in millimetres.

![Histogram of lengths: bars over 20 to 45 mm with heights 3, 7, 10, 6, 3](https://posh-nightingale-269.convex.site/dojo/figures/1a1ecb0641d89c4d.svg)

How many holes were measured in total?

**Answer:** 29

**Solution:**
**Step:** Recall how a histogram is read: one bar per class over its interval, with each bar's height equal to the class frequency $f_i$. Each bar's height is its class frequency, and every observation is in exactly one class, so the total is the sum of the heights: $3 + 7 + 10 + 6 + 3 = 29$ holes.

---

:: role=check kp=frequency-histograms id=frequency-histograms-lesson-check-5b
? This histogram shows supply voltages in volts.

![Histogram of voltages: bars over 100 to 160 V with heights 4, 9, 12, 8, 2, 1](https://posh-nightingale-269.convex.site/dojo/figures/e75958824af0796f.svg)

How many readings are at least $120$ V?

**Answer:** 23

**Solution:**
**Step:** Recall how a histogram is read: one bar per class over its interval, with each bar's height equal to the class frequency $f_i$. The bar that starts at $120$ is the third one, and a reading of exactly $120$ belongs to it. Add the heights of that bar and every bar to its right: $12 + 8 + 2 + 1 = 23$ readings.

---

## Frequency polygons
:: role=tutorial kp=frequency-histograms

A **frequency polygon** is a line version of a histogram. For each class, plot one point:

- its horizontal coordinate is the **class midpoint**, the mean of the two boundaries;
- its vertical coordinate is the class frequency.

Then join the points left to right with straight segments.

$$\text{midpoint} = \frac{\text{lower boundary} + \text{upper boundary}}{2}.$$

For the class $40 \le x < 50$ with frequency $7$ the midpoint is $\dfrac{40 + 50}{2} = 45$, so the point is $(45, 7)$. The polygon passes through the top of each bar's middle, so it tracks the histogram's outline.

---

## Example: plotting a class on a frequency polygon
:: role=example kp=frequency-histograms id=frequency-histograms-sec6

A frequency polygon is drawn for the class $120 \le x < 130$, which has frequency $9$. Find the coordinates of its point.

**The horizontal coordinate.** It is the midpoint of the class, the average of its ends:

$$\frac{120 + 130}{2} = \frac{250}{2} = 125.$$

**The vertical coordinate.** It is the frequency, $9$.

**The point is $(125, 9)$.**

**Check.** The midpoint must lie inside the class, between $120$ and $130$. It does, and it is exactly halfway.

---

:: role=check kp=frequency-histograms id=frequency-histograms-lesson-check-6
? For the class $15 \le x < 20$ with frequency $6$, find the coordinates of the point on a frequency polygon.

**Input:** $x$-coordinate:
**Answer:** 17.5
**Input:** $y$-coordinate:
**Answer:** 6

**Solution:**
**Step:** Recall that a frequency polygon plots one point per class at (midpoint, frequency), with $\text{midpoint} = \dfrac{\text{lower boundary} + \text{upper boundary}}{2}$. The $x$-coordinate is the class midpoint, $\dfrac{15 + 20}{2} = 17.5$, and the $y$-coordinate is the frequency, $6$. The point is $(17.5, 6)$.

---

:: role=check kp=frequency-histograms id=frequency-histograms-lesson-check-6b
? For the class $0.4 \le x < 0.8$ with frequency $11$, find the coordinates of the point on a frequency polygon.

**Input:** $x$-coordinate:
**Answer:** 0.6
**Input:** $y$-coordinate:
**Answer:** 11

**Solution:**
**Step:** Recall that a frequency polygon plots one point per class at (midpoint, frequency), with $\text{midpoint} = \dfrac{\text{lower boundary} + \text{upper boundary}}{2}$. The midpoint is $\dfrac{0.4 + 0.8}{2} = 0.6$ and the frequency is $11$, so the point is $(0.6, 11)$. The class width does not have to be a whole number.

---

## Reading a frequency polygon
:: role=tutorial kp=frequency-histograms

Read a polygon by looking at three features:

- **Peaks.** A peak is a local high point, the midpoint of a class that is more common than its neighbours. One peak means **unimodal**, and two clear peaks mean **bimodal**.
- **Spread.** How far apart the left and right ends are.
- **Tails.** A long stretch on one side with low frequencies. We say more about tails in the next section.

Peaks are located by *midpoint*, because the polygon plots midpoints. The tallest peak is the **modal class**.

---

## Example: reading a frequency polygon
:: role=example kp=frequency-histograms id=frequency-histograms-sec7

The polygon below shows the start-up times, in seconds, of a batch of VS-100 sensors. Describe its peaks.

![Frequency polygon of start-up times with peaks at 15 s (frequency 9) and 55 s (frequency 8)](https://posh-nightingale-269.convex.site/dojo/figures/e4c4f9aad89f1e51.svg)

**Find the peaks.** Following the line from the left, it climbs to a high point at $15$ s with frequency $9$, falls to a valley at $35$ s, then climbs again to a second high point at $55$ s with frequency $8$, and falls away. There are two separate peaks, at $15$ s and $55$ s.

**Compare them.** The first peak has frequency $9$ and the second has $8$, so the taller one is at $15$ s.

**Describe the shape.** With two clear peaks the distribution is **bimodal**. Two peaks often mean the data is a mixture of two groups, here possibly two production lines with different start-up behaviour. Spotting that is the practical value of reading a graph instead of only summarising it with one mean.

---

:: role=check kp=frequency-histograms id=frequency-histograms-lesson-check-7
? The frequency polygon shows the response times of a server, in minutes.

![Frequency polygon with a single peak at 35 min, frequency 12](https://posh-nightingale-269.convex.site/dojo/figures/7567d659c6522081.svg)

At what midpoint is the peak?

**Answer:** 35

**Solution:**
**Step:** Recall that the peaks of a frequency polygon show where values are most common: one peak is unimodal, two peaks are bimodal. The highest point on the polygon has frequency $12$, and it lies over the midpoint $35$ min. It is the only peak, so the distribution is unimodal with modal class centred at $35$.

---

:: role=check kp=frequency-histograms id=frequency-histograms-lesson-check-7b
? The polygon shows disk access times, in minutes.

![Frequency polygon with peaks at 15 (frequency 7) and 55 (frequency 10)](https://posh-nightingale-269.convex.site/dojo/figures/8396c442545dfe58.svg)

There are two peaks. At what midpoint is the taller one?

**Answer:** 55

**Solution:**
**Step:** Recall that the peaks of a frequency polygon show where values are most common: one peak is unimodal, two peaks are bimodal. The two peaks are at $15$ (frequency $7$) and $55$ (frequency $10$). The higher is the one with frequency $10$, so the taller peak is at $55$.

---

## Describing a distribution
:: role=tutorial kp=distribution-shape

A graph is useful only when you can say in words what it shows. Scan it with four questions.

- **Centre.** Where is a typical value? On a histogram, look at the tallest bar or bars.
- **Spread.** How far do the values range, from the lowest class that has data to the highest?
- **Clusters and gaps.** Where do the values bunch up, and are there empty stretches?
- **Unusual values.** Is any value far from the rest?

Then say what it means in context: "most settling times are between $60$ and $80$ ms" is a statement about the sensors, which is the point of drawing the graph.

---

## Clusters, gaps and outliers
:: role=tutorial kp=distribution-shape

A **cluster** is a region where the values are tightly concentrated. It shows up as a run of tall bars. A **gap** is a region where there are no values, which is a run of empty classes. An **outlier** is a value that sits unusually far from the main body of the data.

On a graph alone we call such a value a **potential outlier**: the picture is evidence that it is separated from the rest, but a formal rule is needed to confirm it. The next topic supplies one. For now, a value is a potential outlier if a gap separates it from the main group.

A clear sign of a potential outlier is a small bar on its own on the far side of a gap. An isolated bar that sits next to the cluster, with no gap, is just the tail of the distribution.

---

## Example: clusters, gaps and a potential outlier
:: role=example kp=distribution-shape id=distribution-shape-sec1

The histogram shows the daily downtime, in minutes, of a test server over $23$ days. Describe the clusters, the gap and any potential outlier.

![Histogram with tall bars over 0 to 30, no bars from 30 to 70, and one short bar over 70 to 80](https://posh-nightingale-269.convex.site/dojo/figures/bf0d96453ed4b462.svg)

**Cluster.** The tall bars are over $0$ to $30$ minutes, with frequencies $5$, $10$ and $7$. So most days, $22$ of $23$, have under $30$ minutes of downtime.

**Gap.** The classes from $30$ to $70$ are empty. That is four classes with no days at all, a stretch of $40$ minutes.

**Potential outlier.** One day lies in the class $70$ to $80$. It is separated from the main group by the gap, so it is a potential outlier.

**In context.** The server is usually down for under half an hour, but one day was far worse. That day is worth investigating, because a day this different usually has its own cause.

---

:: role=check kp=distribution-shape id=distribution-shape-lesson-check-1
? The histogram shows the number of retries per upload.

![Histogram with bars over 20 to 60 and one lone short bar over 90 to 100](https://posh-nightingale-269.convex.site/dojo/figures/a975e5e03710c23f.svg)

A single observation forms a potential outlier. Give the lower boundary of its class.

**Answer:** 90

**Solution:**
**Step:** Recall that an outlier is a value separated from the main body of the data by a gap. The main group occupies $20$ to $60$, then the classes from $60$ to $90$ are empty, and one short bar sits alone over $90$ to $100$. That separated bar is the potential outlier, and its class starts at $90$.

---

:: role=check kp=distribution-shape id=distribution-shape-lesson-check-1b
? The histogram shows the number of defects per wafer.

![Histogram with one short bar over 0 to 10, empty classes from 10 to 40, then bars over 40 to 80](https://posh-nightingale-269.convex.site/dojo/figures/c3230d64bedd3605.svg)

How many empty classes make up the gap?

**Answer:** 3

**Solution:**
**Step:** Recall that an outlier is a value separated from the main body of the data by a gap. The short bar is over $0$ to $10$ and the main group starts at $40$. The classes $10$ to $20$, $20$ to $30$ and $30$ to $40$ have no bars, so the gap is $3$ classes wide.

---

## Shape: symmetric, skewed, unimodal
:: role=tutorial kp=distribution-shape

The overall shape is named by what the tails do.

- A distribution is **symmetric** if the left and right sides are approximate mirror images.
- It is **right-skewed** (positively skewed) if the right tail is longer, so most values are low with a few large ones. Waiting times and repair times are typical examples.
- It is **left-skewed** (negatively skewed) if the left tail is longer, so most values are high with a few small ones. Battery lifetimes with an early-failure tail are an example.

![Symmetric histogram with a single central peak](https://posh-nightingale-269.convex.site/dojo/figures/c68006fcc17ebdfb.svg)

![Right-skewed histogram: tallest bar near the left, long tail to the right](https://posh-nightingale-269.convex.site/dojo/figures/1e68fcd247d062f9.svg)

![Left-skewed histogram: tallest bar near the right, long tail to the left](https://posh-nightingale-269.convex.site/dojo/figures/d53cf41bfdcb9d03.svg)

**Name the side of the tail, not the side of the hump.** Right-skewed means the *tail* points right. The peak is on the left.

We also count peaks: **unimodal** has one clear peak, **bimodal** has two, and a **uniform** distribution has bars of roughly equal height with no peak.

A good description has two parts: the shape you see, and what it says in context. "Right-skewed and unimodal" tells you that most wait times are short and a few are much longer.

---

## Example: shape in context
:: role=example kp=distribution-shape id=distribution-shape-sec2

A histogram of the offset voltage, in mV, of $60$ VS-100 sensors is roughly symmetric with one central peak. Complete the description and say what it means for the sensors.

![Symmetric histogram with a single central peak](https://posh-nightingale-269.convex.site/dojo/figures/c68006fcc17ebdfb.svg)

**Symmetric.** The two sides are approximately mirror images. For a symmetric distribution the mean and the median are approximately equal, and both sit at the centre.

**Unimodal.** There is a single central peak, so the data are unimodal.

**In context.** Because the data bunch around one central peak, most sensors have offsets near the centre, and the farther from the centre an offset is, the rarer it is. One typical offset describes the whole batch well, so the mean or median is a sensible summary. That would not be so for a bimodal distribution, where a single centre falls in the valley between the groups and describes almost no sensor.

---

:: role=check kp=distribution-shape id=distribution-shape-lesson-check-2
? A histogram of the repair times, in hours, of $80$ machines is unimodal with a long tail to the right. Which statement is correct?

1. The distribution is left-skewed, and most machines took a long time to repair.
2. The distribution is right-skewed, and most machines were repaired quickly while a few took much longer.
3. The distribution is symmetric, so the mean and median are about equal.
4. The distribution is bimodal, with two groups of machines.
5. The distribution is uniform, because every repair time is about equally common.

**Correct:** 2

**Solution:**
**Step:** Recall that skew is named by the side of the long tail: a long right tail is right-skewed, a long left tail is left-skewed. The skew is named by the longer tail, and this tail is on the right, so the distribution is right-skewed. The hump is on the left, which means most repair times are short, and the long right tail is the few machines that took much longer. One peak makes it unimodal, which rules out options 4 and 5.

---

:: role=check kp=distribution-shape id=distribution-shape-lesson-check-2b
? A histogram of battery lifetimes, in hours, is unimodal with a long tail to the left. Which statement is correct?

1. The distribution is right-skewed, and most batteries failed early.
2. The distribution is symmetric, with equal tails on both sides.
3. The distribution is left-skewed, and most batteries lasted a long time while a few failed early.
4. The distribution is uniform, with no single most common lifetime.
5. The distribution is bimodal, with batteries in two groups.

**Correct:** 3

**Solution:**
**Step:** Recall that skew is named by the side of the long tail: a long right tail is right-skewed, a long left tail is left-skewed. The tail points left, so the distribution is left-skewed. The tall bars are therefore on the right, which means most lifetimes are long, and the left tail is the few batteries that failed early. A single peak makes it unimodal.

---

## Outliers on a dot plot
:: role=tutorial kp=distribution-shape

A **dot plot** puts one dot for each observation above a number line, stacking dots when values repeat. It suits small data sets because every value stays visible.

An outlier on a dot plot is a dot far to the left or right of the main group, usually with an empty stretch between. The number of outliers is the number of such separated dots, and an outlier is *not* the end of an otherwise continuous run of dots, however long that run is.

---

## Example: finding outliers on a dot plot
:: role=example kp=distribution-shape id=distribution-shape-sec3

The dot plot shows the percentage yield of $14$ production lots. How many outliers does it have, and what is their value?

![Dot plot with a main group from 26 to 32 and one dot far to the right at 62](https://posh-nightingale-269.convex.site/dojo/figures/8d182eac37da54dd.svg)

**Find the main group.** Most dots are bunched between $26$ and $32$, with the tallest stacks around $28$ and $29$.

**Look for separated dots.** One dot sits at $62$, far to the right of the group with a long empty stretch in between. Nothing is separated on the left, where the dots continue smoothly down to $26$.

**Answer.** There is $1$ outlier, with value $62$.

**Check.** The remaining thirteen dots span only $6$ units, $26$ to $32$, so a dot $30$ units beyond that is clearly unusual.

---

:: role=check kp=distribution-shape id=distribution-shape-lesson-check-3
? The dot plot shows the leakage current of $14$ transistors, in nA.

![Dot plot with a main group from 8 to 14 and two dots at 31 and 33](https://posh-nightingale-269.convex.site/dojo/figures/e76b54cd0483e84a.svg)

How many outliers does it have?

**Answer:** 2

**Solution:**
**Step:** Recall that an outlier is a value separated from the main body of the data by a gap. The main group runs from $8$ to $14$. Two dots, at $31$ and $33$, are far to the right of it with an empty stretch between. Both are separated from the group, so there are $2$ outliers.

---

:: role=check kp=distribution-shape id=distribution-shape-lesson-check-3b
? The dot plot shows the voltage drop across $13$ connectors, in mV.

![Dot plot with a main group from 19 to 24 and one dot far to the left at 2](https://posh-nightingale-269.convex.site/dojo/figures/639ac1efaefe0db2.svg)

What is the value of the outlier?

**Answer:** 2

**Solution:**
**Step:** Recall that an outlier is a value separated from the main body of the data by a gap. The main group runs from $19$ to $24$. The only dot separated from it is the one far to the left, at $2$, so the outlier is $2$ mV.

---

## Skew on a dot plot
:: role=tutorial kp=distribution-shape

The same tail rule works on a dot plot. A **tail** is the part that stretches away from the main cluster.

- If the **left tail** is longer, the distribution is **left-skewed**.
- If the **right tail** is longer, it is **right-skewed**.
- If the two tails match, it is **symmetric**.

Compare the lengths of the two stretches beyond the tallest part of the plot. A short tail and a long tail on opposite sides is skew. Two equally long tails is symmetry.

---

## Example: identifying skew on a dot plot
:: role=example kp=distribution-shape id=distribution-shape-sec4

The dot plot shows the number of hours that each of $22$ engineers spent on a design review. Describe the shape.

![Dot plot with most dots at 8 to 10 and a tail stretching left toward 3](https://posh-nightingale-269.convex.site/dojo/figures/9b7981843d65a1c6.svg)

**Find the bulk.** The tallest stacks are at $8$, $9$ and $10$ hours, on the right.

**Compare the tails.** To the right of the bulk, the data stops at $10$. To the left, the dots thin out through $7$, $6$ and $5$ and end with a single dot at $3$.

**Conclusion.** The long tail is on the left, so the distribution is **left-skewed**. Most engineers spent a long time on the review, and a few spent much less.

---

:: role=check kp=distribution-shape id=distribution-shape-lesson-check-4
? The dot plot shows the number of repeat visits by $18$ customers.

![Dot plot with most dots at 1 and 2 and a tail stretching right toward 6](https://posh-nightingale-269.convex.site/dojo/figures/5681c8faa398c057.svg)

What is the shape of the distribution?

1. Left-skewed.
2. Right-skewed.
3. Symmetric.
4. Bimodal.
5. Uniform.

**Correct:** 2

**Solution:**
**Step:** Recall that the shape of a distribution is symmetric, left-skewed (long left tail) or right-skewed (long right tail). Most dots are at $1$ and $2$, and the dots thin out toward $6$ on the right. The longer tail is on the right, so the distribution is right-skewed. There is one clear peak, which rules out bimodal.

---

:: role=check kp=distribution-shape id=distribution-shape-lesson-check-4b
? The dot plot shows the number of faults per board for $19$ boards.

![Dot plot with a tallest stack at 5 and matching tails on both sides](https://posh-nightingale-269.convex.site/dojo/figures/b3cb801b686723b3.svg)

What is the shape of the distribution?

1. Left-skewed.
2. Right-skewed.
3. Symmetric.
4. Bimodal.
5. Uniform.

**Correct:** 3

**Solution:**
**Step:** Recall that the shape of a distribution is symmetric, left-skewed (long left tail) or right-skewed (long right tail). The tallest stack is at $5$, and the dots on the left, $4$, $3$ and $2$, mirror those on the right, $6$, $7$ and $8$. The two tails are the same length, so the distribution is symmetric and unimodal.

---

## The mean and median of a symmetric distribution
:: role=tutorial kp=distribution-shape

For a **symmetric** distribution, the mean and the median are equal, and both lie at the **midpoint** of the distribution, the number halfway between the smallest and largest values:

$$\text{midpoint} = \frac{\text{smallest} + \text{largest}}{2}.$$

Symmetry is what makes this work: every value to the left of the midpoint is matched by one the same distance to the right, so the data balances exactly at the midpoint, and half of the values lie on each side of it.

The shortcut needs a distribution that really is symmetric. If it is skewed, the midpoint is not the mean, as the next example shows.

---

## Example: mean and median of a symmetric dot plot
:: role=example kp=distribution-shape id=distribution-shape-sec5

The dot plot is perfectly symmetric. Find its mean and median.

![Symmetric dot plot from 6 to 18 with its tallest stack at 12](https://posh-nightingale-269.convex.site/dojo/figures/2274861d06cc8f45.svg)

**Use symmetry.** The plot is a mirror image, so the mean and median are equal and both lie at the midpoint.

**Find the midpoint.** The smallest value is $6$ and the largest is $18$:

$$\frac{6 + 18}{2} = \frac{24}{2} = 12.$$

**Mean $= 12$ and median $= 12$.**

**Check.** The tallest stack is at $12$ too, which fits a symmetric single-peak shape.

---

:: role=check kp=distribution-shape id=distribution-shape-lesson-check-5
? The dot plot is symmetric.

![Symmetric dot plot from 20 to 36 with its tallest stack at 28](https://posh-nightingale-269.convex.site/dojo/figures/4db274c9f965097d.svg)

Find the mean and the median.

**Input:** Mean:
**Answer:** 28
**Input:** Median:
**Answer:** 28

**Solution:**
**Step:** Recall that for a symmetric distribution $\text{mean} = \text{median} = \dfrac{\min + \max}{2}$. For a symmetric distribution both lie at the midpoint of the smallest and largest values: $\dfrac{20 + 36}{2} = 28$. So the mean and the median are both $28$.

---

:: role=check kp=distribution-shape id=distribution-shape-lesson-check-5b
? The dot plot is symmetric.

![Symmetric dot plot from 10 to 35 with dots at 10, 15, 20, 25, 30, 35](https://posh-nightingale-269.convex.site/dojo/figures/12276d836e301190.svg)

Find the mean and the median.

**Input:** Mean:
**Answer:** 22.5
**Input:** Median:
**Answer:** 22.5

**Solution:**
**Step:** Recall that for a symmetric distribution $\text{mean} = \text{median} = \dfrac{\min + \max}{2}$. The smallest value is $10$ and the largest is $35$, so the midpoint is $\dfrac{10 + 35}{2} = 22.5$. The distribution is symmetric, so the mean and the median are both $22.5$. The midpoint does not have to be a data value.

---

## How skew moves the mean
:: role=tutorial kp=distribution-shape

When the distribution is skewed, the long tail stretches the range, so the midpoint $\dfrac{\min + \max}{2}$ is pulled out toward the tail, while most of the data is bunched on the other side. The mean follows the bulk of the data, so it ends up on the bulk's side of the midpoint.

- **Right-skewed:** most values are on the left, so the mean falls **below** the midpoint.
- **Left-skewed:** most values are on the right, so the mean falls **above** the midpoint.

The mean also reacts to the extreme values in the tail, which the median ignores because it depends only on position. So the mean is pulled toward the tail, *past* the median. For a right-skewed distribution $\text{mean} > \text{median}$, and for a left-skewed one $\text{mean} < \text{median}$.

---

## Example: where does the mean fall?
:: role=example kp=distribution-shape id=distribution-shape-sec6

The dot plot shows how many minutes each of $22$ students spent on an exercise.

![Dot plot from 5 to 35 with most dots at 25 to 35 and a tail to the left](https://posh-nightingale-269.convex.site/dojo/figures/34c4f86361a7bf19.svg)

Decide whether each statement is true.

I. The distribution is approximately symmetric.

II. The mean equals $20$ minutes.

III. The mean is greater than $20$ minutes.

IV. The mean is less than $20$ minutes.

**Statement I.** The plot has a long tail on the left and the bulk at $25$ to $35$ on the right. It is left-skewed, so **I is false**.

**The midpoint.** The data run from $5$ to $35$, so the midpoint is $\dfrac{5 + 35}{2} = 20$. For a symmetric plot this would be the mean.

**Statements II, III, IV.** This plot is left-skewed, so most of the data sits to the right of the midpoint. The mean is therefore above $20$. **III is true**, and II and IV are false.

**Check by calculation.** The sum is $5 + 2(15) + 3(20) + 5(25) + 6(30) + 5(35) = 575$ over $22$ students, which is about $26.1$. That agrees with III.

---

:: role=check kp=distribution-shape id=distribution-shape-lesson-check-6
? The dot plot shows the number of faults on each of $18$ boards.

![Dot plot from 1 to 6 with most dots at 1 and 2 and a tail to the right](https://posh-nightingale-269.convex.site/dojo/figures/807c08a05187b7a8.svg)

The smallest value is $1$ and the largest is $6$, so the midpoint is $3.5$. Where does the mean lie?

1. Exactly at $3.5$.
2. Below $3.5$.
3. Above $3.5$.
4. At the tallest stack, $1$.
5. It cannot be estimated from the plot.

**Correct:** 2

**Solution:**
**Step:** Recall that a long right tail pulls the mean above the median ($\text{mean} > \text{median}$), and a long left tail pulls it below ($\text{mean} < \text{median}$). The plot has a long tail to the right, so it is right-skewed. The long tail stretches the range and pulls the midpoint $3.5$ out to the right, but most of the data lies to the left of it, so the mean is below $3.5$. A calculation gives $\dfrac{44}{18} \approx 2.4$.

---

:: role=check kp=distribution-shape id=distribution-shape-lesson-check-6b
? The dot plot shows the scores of $19$ units in a burn-in test.

![Dot plot from 10 to 60 with most dots at 40 to 60 and a tail to the left](https://posh-nightingale-269.convex.site/dojo/figures/f410b1e212b458e5.svg)

The smallest value is $10$ and the largest is $60$, so the midpoint is $35$. Where does the mean lie?

1. Exactly at $35$.
2. Below $35$.
3. Above $35$.
4. At the tallest stack, $60$.
5. It cannot be estimated from the plot.

**Correct:** 3

**Solution:**
**Step:** Recall that a long right tail pulls the mean above the median ($\text{mean} > \text{median}$), and a long left tail pulls it below ($\text{mean} < \text{median}$). The long tail is on the left, so the plot is left-skewed. Most of the data is to the right of the midpoint $35$, and so the mean is above $35$. A calculation gives $\dfrac{850}{19} \approx 44.7$.

---

# Lesson: recap
:: id=stem-leaf-and-histograms-recap minutes=7 title="Stem-and-leaf diagrams and histograms: recap"

## Stem-and-leaf diagrams
:: role=tutorial kp=stem-and-leaf

Split each value into a stem (all but the last digit) and a leaf (the last digit), list every stem in order including empty ones, write the leaves in order, and add a key. The diagram is the sorted data, so count leaves for $n$, the median and the quartiles. Split each stem into two rows (leaves $0$ to $4$ and $5$ to $9$) when rows get too long.

---

## Example: stem-and-leaf diagrams
:: role=example kp=stem-and-leaf

$$\begin{array}{r|l} 3 & 1\ 4\ 8 \\ 4 & 0\ 2\ 5\ 5\ 9 \\ 5 & 3\ 7 \end{array}$$

Key: $3 \mid 1$ means $31$. There are $3 + 5 + 2 = 10$ leaves, so the median is the mean of positions $5$ and $6$, which are $42$ and $45$: the median is $43.5$. The lower half is $31, 34, 38, 40, 42$, so $Q_1 = 38$. The upper half is $45, 45, 49, 53, 57$, so $Q_3 = 49$ and $\text{IQR} = 11$.

---

## Frequency tables, histograms and polygons
:: role=tutorial kp=frequency-histograms

Choose equal-width classes of the form $a \le x < b$ that start at or below the minimum, end at or above the maximum, leave no gaps, and number about $4$ to $10$ ($\sqrt{n}$ is a guide). A value on a boundary goes in the class that starts there. The frequencies add to $n$, so a missing one is $n$ minus the others. Relative frequency is $f / n$, and cumulative frequency is the running total.

A histogram draws touching bars whose heights are the class frequencies. A frequency polygon plots (midpoint, frequency) and joins the points.

---

## Example: frequency tables
:: role=example kp=frequency-histograms

Fifty readings are tallied into the classes $0 \le x < 4$, $4 \le x < 8$, $8 \le x < 12$ and $12 \le x < 16$ with frequencies $6$, $19$, $?$ and $7$. The missing frequency is $50 - (6 + 19 + 7) = 18$. The relative frequency of the third class is $\dfrac{18}{50} = 0.36$, and its cumulative frequency is $6 + 19 + 18 = 43$. On a polygon its point is $(10, 18)$, since the midpoint of $8 \le x < 12$ is $10$.

---

## Shape, skew and outliers
:: role=tutorial kp=distribution-shape

Read a graph for centre, spread, clusters, gaps and unusual values. A cluster is a run of tall bars, a gap is a run of empty classes, and a potential outlier is a value separated from the main group by a gap. Name the skew by the longer tail: right tail means right-skewed. A symmetric distribution has mean equal to median, both at the midpoint $\dfrac{\min + \max}{2}$. Skew pulls the mean away from the midpoint toward the bulk of the data: right skew puts the mean below the midpoint, left skew puts it above. Compared with the median, the mean is pulled toward the tail: mean above median for right skew, below for left skew.

---

## Example: shape and mean
:: role=example kp=distribution-shape

A dot plot has values from $2$ to $14$ and is symmetric about its centre. The midpoint is $\dfrac{2 + 14}{2} = 8$, so the mean and the median are both $8$. If the same range had a long tail on the right, the mean would be below $8$, and it would also be above the median, because the tail's large values pull the mean up and leave the median alone.


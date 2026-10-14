---
topic: stem-leaf-and-histograms
title: Stem-and-Leaf Diagrams
order: 50
kps:
  - key: stem-and-leaf
    title: Stem-and-leaf diagrams
    prerequisites: [range-and-iqr/quartiles-and-iqr]
---

# Lesson: full
:: id=stem-leaf-and-histograms-lesson minutes=30 title="Stem-and-leaf diagrams"

## Seeing a data set
:: role=tutorial kp=stem-and-leaf

A table of fifty numbers is accurate and almost useless. You cannot see where the values pile up, where they thin out, or whether one reading sits far from the rest. The **stem-and-leaf diagram** fixes that while keeping every original value, so you can still read off the median and quartiles.

Once the picture is drawn, we read it: where the centre is, how wide the spread is, and whether there are clusters or gaps.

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

# Lesson: recap
:: id=stem-leaf-and-histograms-recap minutes=5 title="Stem-and-leaf diagrams: recap"

## Stem-and-leaf diagrams
:: role=tutorial kp=stem-and-leaf

Split each value into a stem (all but the last digit) and a leaf (the last digit), list every stem in order including empty ones, write the leaves in order, and add a key. The diagram is the sorted data, so count leaves for $n$, the median and the quartiles. Split each stem into two rows (leaves $0$ to $4$ and $5$ to $9$) when rows get too long.

---

## Example: stem-and-leaf diagrams
:: role=example kp=stem-and-leaf

$$\begin{array}{r|l} 3 & 1\ 4\ 8 \\ 4 & 0\ 2\ 5\ 5\ 9 \\ 5 & 3\ 7 \end{array}$$

Key: $3 \mid 1$ means $31$. There are $3 + 5 + 2 = 10$ leaves, so the median is the mean of positions $5$ and $6$, which are $42$ and $45$: the median is $43.5$. The lower half is $31, 34, 38, 40, 42$, so $Q_1 = 38$. The upper half is $45, 45, 49, 53, 57$, so $Q_3 = 49$ and $\text{IQR} = 11$.

---


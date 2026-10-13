---
topic: quartile-location
title: Locating Data Values With Quartiles
order: 34
kps:
  - key: quartile-location
    title: Locating values with quartiles
    from: [quartiles-and-iqr]
    prerequisites: [range-and-iqr/quartiles-and-iqr]
---

# Lesson: full
:: id=quartile-location-lesson minutes=20 title="Locating Data Values With Quartiles"

## Position in a sorted list
:: role=tutorial kp=quartile-location

To say where a value sits in a data set, start from the sorted list. Sort the data from smallest to largest and keep every repeat: two $4$'s take two places, not one. A value's **position** is then how far along the sorted list it is. Position $1$ holds the smallest value and position $n$ the largest.

Count the sorted list against $n$ before you use it. A merged repeat or a dropped value shifts every position after it by one, and every answer that depends on position goes wrong with it.

---

## Example: reading a value by position
:: role=example kp=quartile-location id=quartile-location-sec1

The data set $18, 7, 12, 7, 20, 15$ is sorted from smallest to largest. Which value is in the fourth position?

**Sort, keeping repeats.** The two $7$'s both stay:

$$7, \quad 7, \quad 12, \quad 15, \quad 18, \quad 20.$$

**Count along.** First position $7$, second $7$, third $12$, fourth $15$.

**The fourth value is $15$.** If we had merged the two $7$'s into one, we would have counted $12$ as fourth and given the wrong answer.

---

:: role=check kp=quartile-location id=quartiles-and-iqr-lesson-check-1
? The data set $9, 4, 9, 6, 2, 6, 11$ is sorted from smallest to largest. What value is in the fifth position?

**Answer:** 9

**Solution:**
**Step:** Recall that in sorted data $x_{(1)} \le x_{(2)} \le \dots \le x_{(n)}$, the value in position $k$ is $x_{(k)}$, and repeats keep their own positions. Sorted, keeping repeats: $2, 4, 6, 6, 9, 9, 11$. Counting five places along gives $9$. The two $6$'s fill positions three and four, and the first $9$ is fifth.

---

:: role=check kp=quartile-location id=quartiles-and-iqr-lesson-check-1b
? The data set $31, 25, 25, 40, 28, 31$ is sorted from smallest to largest. What value is in the second position?

**Answer:** 25

**Solution:**
**Step:** Recall that in sorted data $x_{(1)} \le x_{(2)} \le \dots \le x_{(n)}$, the value in position $k$ is $x_{(k)}$, and repeats keep their own positions. Sorted: $25, 25, 28, 31, 31, 40$. The two $25$'s take the first two places, so the second value is $25$, not $28$.

---
## Locating a value with the quartiles
:: role=tutorial kp=quartile-location

Once you have $Q_1$, $Q_2$ and $Q_3$, you can say where any observation sits. The three quartiles cut the number line into four zones:

- below $Q_1$: roughly the lowest quarter of the data,
- between $Q_1$ and $Q_2$,
- between $Q_2$ and $Q_3$,
- above $Q_3$: roughly the highest quarter.

To place a value, compare it with the quartiles in order. Everything you can say follows from that comparison. A value below $Q_2$ is in the lower half, and since at least half the data are at or above the median, it is below at least half the data.

**Be careful:** being above the median doesn't put you above $Q_3$. Check each cut separately.

---

## Example: where a value sits among the quartiles
:: role=example kp=quartile-location id=quartile-location-sec2

The cycle times of an assembly step have quartiles $Q_1 = 24$ s, $Q_2 = 31$ s and $Q_3 = 45$ s. One cycle took $28$ s. Which statements are true?

I. The value lies between $Q_1$ and the median.

II. The value lies above $Q_3$.

III. The value is less than at least half of the data.

**Compare with the cuts.** $24 < 28 < 31$, so $28$ lies between $Q_1$ and $Q_2$.

**Statement I** is true: that is exactly the comparison we just made.

**Statement II** is false: $28$ is far below $Q_3 = 45$.

**Statement III** is true. The value is below the median, and at least half of the data are at or above the median, so it is less than at least half of the data.

**Answer: I and III only.**

---

:: role=check kp=quartile-location id=quartiles-and-iqr-lesson-check-6
? A data set has quartiles $Q_1 = 12$, $Q_2 = 20$ and $Q_3 = 28$. A value of $23$ is observed. Which statements are true?

I. The value lies between the median and $Q_3$.

II. The value is greater than at least half of the data.

III. The value lies below $Q_1$.

1. I only
2. II only
3. I and II only
4. II and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** Recall that $Q_1$, $Q_2$ and $Q_3$ cut the ordered data into four parts of about a quarter each. Compare with the cuts: $20 < 23 < 28$, so $23$ lies between $Q_2$ and $Q_3$.
**Step:** Statement I is true, as just shown. Statement II is true: $23$ is above the median, and at least half the data are at or below the median, so $23$ beats at least half. Statement III is false, since $23$ is well above $Q_1 = 12$.
**Step:** Only I and II are true, so the answer is "I and II only".

---

:: role=check kp=quartile-location id=quartiles-and-iqr-lesson-check-6b
? For the ordered data set $5, 8, 10, 14, 17, 21, 26, 33$, a value of $18$ is observed. Which statement best describes where it lies?

1. Below the first quartile.
2. Between the first quartile and the median.
3. Between the median and the third quartile.
4. Above the third quartile.
5. Exactly at the median.

**Correct:** 3

**Solution:**
**Step:** Recall that $Q_1$, $Q_2$ and $Q_3$ cut the ordered data into four parts of about a quarter each, with $Q_1$ and $Q_3$ the medians of the lower and upper halves. Find the quartiles. With $n = 8$ the halves are $5, 8, 10, 14$ and $17, 21, 26, 33$, giving $Q_1 = \dfrac{8 + 10}{2} = 9$ and $Q_3 = \dfrac{21 + 26}{2} = 23.5$. The median is $\dfrac{14 + 17}{2} = 15.5$.
**Step:** Compare: $15.5 < 18 < 23.5$, so $18$ lies between the median and $Q_3$.

---

# Lesson: recap
:: id=quartile-location-recap minutes=3 title="Locating values with quartiles: recap"

## Locating values with quartiles
:: role=tutorial kp=quartile-location

Sort first, keeping repeats, and count positions along the sorted list. The quartiles $Q_1$, $Q_2$ and $Q_3$ cut the data into four zones of about a quarter each. Place a value by comparing it with each cut in turn. A value below the median is below at least half the data, but a value above the median is not necessarily above $Q_3$.

---

## Example: placing a value
:: role=example kp=quartile-location

A data set has $Q_1 = 15$, $Q_2 = 22$ and $Q_3 = 30$. A value of $26$ satisfies $22 < 26 < 30$, so it lies between the median and $Q_3$: in the upper half of the data, but not in the top quarter.

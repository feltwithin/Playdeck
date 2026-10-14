---
topic: frequency-tables
title: Building Frequency Tables With Intervals
order: 51
kps:
  - key: frequency-table-building
    title: Building and completing frequency tables with class intervals
    from: [frequency-histograms]
---

# Lesson: full
:: id=frequency-tables-lesson minutes=30 title="Building frequency tables with intervals"

## Frequency tables for continuous data
:: role=tutorial kp=frequency-table-building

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
:: role=example kp=frequency-table-building id=frequency-tables-sec1

Forty wire-bond pull strengths range from $7.6$ N to $31.9$ N. Choose equal-width classes starting at a round number and say how many there are.

**The range.** $31.9 - 7.6 = 24.3$ N. We want about $\sqrt{40} \approx 6$ classes, so the width should be near $24.3 / 6 \approx 4$ N. A round width close to that is $5$ N.

**Test the candidate.** Start at $5$, the round number just below $7.6$. With width $5$ the classes are

$$5 \le x < 10, \quad 10 \le x < 15, \quad 15 \le x < 20, \quad 20 \le x < 25, \quad 25 \le x < 30, \quad 30 \le x < 35.$$

The first class starts below $7.6$, and the last class ends above $31.9$. The upper end of each class is the lower end of the next, so there are no gaps and no overlaps. That is $6$ classes.

**Why not other widths?** A width of $1$ N needs about $25$ classes, and with only $40$ readings most would hold one value or none. A width of $30$ N puts everything in one or two classes and reveals nothing. Width $5$ sits in the useful middle.

---

:: role=check kp=frequency-table-building id=frequency-tables-lesson-check-1
? Shear strengths run from $22.4$ MPa to $41.3$ MPa. Using classes of width $5$ that start at $20$, how many classes are needed to cover the data?

**Answer:** 5

**Solution:**
**Step:** Recall what valid classes need: equal width, no overlap, the first class starting at or below the minimum and the last ending above the maximum, so each value falls in exactly one class $a \le x < b$. The classes are $20 \le x < 25$, $25 \le x < 30$, $30 \le x < 35$, $35 \le x < 40$ and $40 \le x < 45$. The last one is needed because $41.3$ lies in it, and it ends above the maximum. That is $5$ classes.

---

:: role=check kp=frequency-table-building id=frequency-tables-lesson-check-1b
? Cycle times run from $12$ s to $38$ s. Using classes of width $5$ that start at $10$, how many classes are needed?

**Answer:** 6

**Solution:**
**Step:** Recall what valid classes need: equal width, no overlap, the first class starting at or below the minimum and the last ending above the maximum, so each value falls in exactly one class $a \le x < b$. The classes are $10$–$15$, $15$–$20$, $20$–$25$, $25$–$30$, $30$–$35$ and $35$–$40$. The maximum $38$ is in the last one, which ends at $40$, so $6$ classes cover the data.

---

## Tallying into classes
:: role=tutorial kp=frequency-table-building

Once the classes are set, go through the data once and place each value in exactly one class. Tally marks help, or cross each value off as it is counted.

The only place people slip is a value that sits exactly on a boundary. Remember the rule: **a boundary value goes in the class that starts there.** A reading of $50$ is counted in $50 \le x < 60$, never in $40 \le x < 50$.

---

## Example: tallying data into classes
:: role=example kp=frequency-table-building id=frequency-tables-sec2

Twelve solder-joint heights, in micrometres, are

$$41, \quad 38, \quad 50, \quad 45, \quad 50, \quad 53, \quad 47, \quad 40, \quad 52, \quad 49, \quad 38, \quad 44.$$

Complete the frequency table for the classes $30 \le x < 40$, $40 \le x < 50$ and $50 \le x < 60$.

**Class $30 \le x < 40$.** Values below $40$: $38$ and $38$. That is $2$.

**Class $40 \le x < 50$.** Values from $40$ up to but not including $50$: $41, 45, 47, 40, 49, 44$. The value $40$ is on a boundary, and the rule puts it here, in the class that starts at $40$. That is $6$.

**Class $50 \le x < 60$.** Values from $50$ upward: $50, 50, 53, 52$. Both $50$s go here, for the same reason. That is $4$.

**Check.** $2 + 6 + 4 = 12$, the number of readings.

---

:: role=check kp=frequency-table-building id=frequency-tables-lesson-check-2
? Ten fatigue lives, in thousands of cycles, are

$$9, \quad 10, \quad 19, \quad 20, \quad 5, \quad 12, \quad 29, \quad 30, \quad 18, \quad 21.$$

Using the classes $0 \le x < 10$, $10 \le x < 20$, $20 \le x < 30$ and $30 \le x < 40$, find the frequency of the class $10 \le x < 20$.

**Answer:** 4

**Solution:**
**Step:** Recall the class convention: each class $a \le x < b$ includes its lower boundary and excludes its upper boundary. Values from $10$ up to but not including $20$ are $10, 19, 12, 18$. The $10$ sits on the lower boundary and is included; the $20$ sits on the upper boundary and belongs to the next class. So the frequency is $4$.

---

:: role=check kp=frequency-table-building id=frequency-tables-lesson-check-2b
? Ten readings of tensile strength, in MPa, are

$$60, \quad 75, \quad 62, \quad 70, \quad 80, \quad 74, \quad 68, \quad 70, \quad 85, \quad 79.$$

Using the classes $60 \le x < 70$, $70 \le x < 80$ and $80 \le x < 90$, find the frequency of $70 \le x < 80$.

**Answer:** 5

**Solution:**
**Step:** Recall the class convention: each class $a \le x < b$ includes its lower boundary and excludes its upper boundary. Values from $70$ up to but not including $80$ are $75, 70, 74, 70, 79$. Both $70$s are boundary values and count here. The $80$ belongs to the next class. So the frequency is $5$.

---

## Checking and completing a frequency table
:: role=tutorial kp=frequency-table-building

A finished frequency table must account for every observation exactly once, so the frequencies add to $n$. That gives two uses:

- **Check a table:** add the frequencies and compare with $n$.
- **Find a missing frequency:** subtract the known frequencies from $n$.

Two further columns appear often. The **relative frequency** of a class is its frequency divided by $n$, the fraction of the data in that class, and the relative frequencies add to $1$. The **cumulative frequency** of a class is the number of observations in that class and every class before it, so it ends at $n$.

---

## Example: finding a missing frequency
:: role=example kp=frequency-table-building id=frequency-tables-sec3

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

:: role=check kp=frequency-table-building id=frequency-tables-lesson-check-3
? Thirty readings are tallied into five classes with frequencies $3, 8, ?, 9, 2$. Find the missing frequency.

**Answer:** 8

**Solution:**
**Step:** Recall that the frequencies of a frequency table add to the number of observations, $\sum f_i = n$. The known frequencies add to $3 + 8 + 9 + 2 = 22$, and all five must add to $30$, so the missing one is $30 - 22 = 8$.

---

:: role=check kp=frequency-table-building id=frequency-tables-lesson-check-3b
? Thirty-five readings are tallied into four classes with frequencies $12, 7, 5, ?$. Find the missing frequency.

**Answer:** 11

**Solution:**
**Step:** Recall that the frequencies of a frequency table add to the number of observations, $\sum f_i = n$. The known frequencies add to $12 + 7 + 5 = 24$. The total is $35$, so the missing frequency is $35 - 24 = 11$.

---

## Example: relative and cumulative frequency
:: role=example kp=frequency-table-building id=frequency-tables-sec4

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

:: role=check kp=frequency-table-building id=frequency-tables-lesson-check-4
? Fifty readings are tallied into five classes with frequencies $5, 12, 18, 10, 5$. Find the relative frequency of the third class.

**Answer:** 0.36

**Solution:**
**Step:** Recall the relative frequency of a class, $\dfrac{f_i}{n}$, with $n = \sum f_i$. The third class has frequency $18$ out of $n = 50$, so its relative frequency is $\dfrac{18}{50} = 0.36$.

---

:: role=check kp=frequency-table-building id=frequency-tables-lesson-check-4b
? Thirty readings are tallied into four classes with frequencies $3, 8, 14, 5$. Find the cumulative frequency of the third class.

**Answer:** 25

**Solution:**
**Step:** Recall that the cumulative frequency up to a class is the running total of the class frequencies, and the frequencies add to $n$. The cumulative frequency is the running total up to and including the third class: $3 + 8 + 14 = 25$. That means $25$ of the $30$ readings are at or below the upper end of that class.

---

# Lesson: recap
:: id=frequency-tables-recap minutes=5 title="Building frequency tables with intervals: recap"

## Frequency tables with intervals
:: role=tutorial kp=frequency-table-building

Choose equal-width classes of the form $a \le x < b$ that start at or below the minimum, end at or above the maximum, leave no gaps, and number about $4$ to $10$ ($\sqrt{n}$ is a guide). A value on a boundary goes in the class that starts there. The frequencies add to $n$, so a missing one is $n$ minus the others. Relative frequency is $f / n$, and cumulative frequency is the running total.

---

## Example: frequency tables
:: role=example kp=frequency-table-building

Fifty readings are tallied into the classes $0 \le x < 4$, $4 \le x < 8$, $8 \le x < 12$ and $12 \le x < 16$ with frequencies $6$, $19$, $?$ and $7$. The missing frequency is $50 - (6 + 19 + 7) = 18$. The relative frequency of the third class is $\dfrac{18}{50} = 0.36$, and its cumulative frequency is $6 + 19 + 18 = 43$. On a polygon its point is $(10, 18)$, since the midpoint of $8 \le x < 12$ is $10$.

---


:: id=frequency-histograms-01 kp=frequency-table-building d=2 section=frequency-tables-sec1
? Pull strengths of wire bonds range from $7.4$ N to $34.6$ N. Which set of class intervals covers the whole range with no gaps and no overlaps?

1. $10 \le x < 20$, $20 \le x < 30$, $30 \le x < 40$
2. $5 \le x < 15$, $15 \le x < 25$, $25 \le x < 30$
3. $5 \le x < 15$, $15 \le x < 25$, $25 \le x < 35$
4. $5 \le x < 20$, $15 \le x < 30$, $25 \le x < 40$
5. $5 \le x < 15$, $20 \le x < 30$, $35 \le x < 45$

**Correct:** 3

**Solution:**
**Step:** Recall what a valid set of classes needs: classes of equal width that do not overlap, with the first class starting at or below the smallest value and the last class ending above the largest, so every value falls in exactly one class. The number of classes is about
$$\text{number of classes} \approx \frac{\text{range}}{\text{class width}}, \qquad \text{range} = \max - \min.$$
**Step:** Three conditions must all hold: the first class starts at or below the smallest value $7.4$, the last class ends above the largest value $34.6$, and each class begins exactly where the previous one ends. Test each option against these.
**Step:** Option 1 starts at $10$, so the value $7.4$ falls in no class. Option 2 ends at $30$, so $34.6$ falls in no class.
**Step:** Option 4 has overlapping classes, because $15$ to $20$ belongs to both the first and second class. Option 5 has gaps, since nothing covers $15$ to $20$ or $30$ to $35$.
**Step:** Option 3 starts at $5 \le 7.4$, ends at $35 > 34.6$ and joins end to end, so it is the answer.

---

:: id=frequency-histograms-02 kp=frequency-table-building d=3 section=frequency-tables-sec1
? Response times of a sensor range from $0.82$ s to $3.47$ s. Which set of equal-width classes covers the whole range with no gaps and no overlaps?

1. $1.0 \le x < 1.5$, $1.5 \le x < 2.0$, $2.0 \le x < 2.5$, $2.5 \le x < 3.0$, $3.0 \le x < 3.5$
2. $0.5 \le x < 1.0$, $1.0 \le x < 1.5$, $1.5 \le x < 2.0$, $2.0 \le x < 2.5$, $2.5 \le x < 3.0$, $3.0 \le x < 3.5$
3. $0.5 \le x < 1.0$, $1.0 \le x < 1.5$, $1.5 \le x < 2.0$, $2.0 \le x < 2.5$, $2.5 \le x < 3.0$
4. $0.5 \le x < 1.0$, $1.0 \le x < 1.6$, $1.6 \le x < 2.2$, $2.2 \le x < 2.8$, $2.8 \le x < 3.4$
5. $0.5 \le x < 1.0$, $1.2 \le x < 1.7$, $1.7 \le x < 2.2$, $2.2 \le x < 2.7$, $2.7 \le x < 3.2$

**Correct:** 2

**Solution:**
**Step:** Recall what a valid set of classes needs: classes of equal width that do not overlap, with the first class starting at or below the smallest value and the last class ending above the largest, so every value falls in exactly one class.
**Step:** The data run from $0.82$ to $3.47$. A valid set of classes must start at or below $0.82$, end above $3.47$, have one common width and be joined end to end.
**Step:** Option 1 starts at $1.0$, so $0.82$ is not covered. Option 3 stops at $3.0$, so $3.47$ is not covered.
**Step:** Option 4 joins up correctly, but the first class has width $0.5$ and the others have width $0.6$, so the widths are not equal, and it also stops at $3.4 < 3.47$. Option 5 leaves a gap from $1.0$ to $1.2$.
**Step:** Option 2 starts at $0.5$, ends at $3.5$, and every class has width $0.5$, so it is the one. It has $6$ classes, which is a sensible number.

---

:: id=frequency-histograms-03 kp=frequency-table-building d=1 section=frequency-tables-sec1
? A test engineer has $12$ measured delays, ranging from $0$ s to $100$ s, and groups them into classes of width $2$ s. Which statement best explains why this is a poor choice?

1. Continuous data cannot be grouped into classes of equal width.
2. A width of $2$ s is too large, so all $12$ delays fall in one class.
3. Classes of width $2$ s overlap at their endpoints, so some delays are counted twice.
4. There would be $50$ classes for only $12$ delays, so nearly all would be empty and the shape could not be seen.
5. Classes of width $2$ s leave gaps, so some delays could not be placed in any class.

**Correct:** 4

**Solution:**
**Step:** Recall how class width and class count are linked:
$$\text{number of classes} \approx \frac{\text{range}}{\text{class width}}, \qquad \text{range} = \max - \min,$$
and a common rule of thumb is to use about $\sqrt{n}$ classes for $n$ observations.
**Step:** The number of classes is the range divided by the width: $\dfrac{100}{2} = 50$ classes. With a rule of thumb of about $4$ to $10$ classes, or $\sqrt{12} \approx 3.5$, that is far too many.
**Step:** With only $12$ delays spread over $50$ classes, at most $12$ classes could hold anything, and most would hold one delay or none. The bars would be a scatter of short spikes and the overall shape would not be visible. That is option 4.
**Step:** The other options describe problems that equal-width classes of the form $a \le x < b$ do not have: they can be used on continuous data, they are not too wide here, they do not overlap, and they leave no gaps.

---

:: id=frequency-histograms-04 kp=frequency-table-building d=3 section=frequency-tables-sec2
? Eleven cycle times, in seconds, are

$$7, \quad 10, \quad 14, \quad 20, \quad 5, \quad 22, \quad 10, \quad 29, \quad 19, \quad 20, \quad 3.$$

Tally them into the classes $0 \le x < 10$, $10 \le x < 20$ and $20 \le x < 30$. A value on a boundary goes in the class that starts there. Find the three frequencies.

**Input:** $0 \le x < 10$:
**Answer:** 3
**Input:** $10 \le x < 20$:
**Answer:** 4
**Input:** $20 \le x < 30$:
**Answer:** 4

**Solution:**
**Step:** Recall the class convention: each class $a \le x < b$ includes its lower boundary $a$ and excludes its upper boundary $b$, so a value equal to a boundary goes in the class that starts there.
**Step:** Go through the data once and decide a class for each value, using the rule that a boundary value belongs to the class that starts there.
**Step:** Class $0 \le x < 10$: the values below $10$ are $7, 5, 3$. That is $3$. The value $10$ is not in this class, because it starts the next one.
**Step:** Class $10 \le x < 20$: the values are $10, 14, 10, 19$. Both $10$s are boundary values and count here. That is $4$.
**Step:** Class $20 \le x < 30$: the values are $20, 22, 29, 20$, with both $20$s counted here. That is $4$.
**Step:** Check the total: $3 + 4 + 4 = 11$, the number of cycle times, so every value was placed exactly once.

---

:: id=frequency-histograms-05 kp=frequency-table-building d=3 section=frequency-tables-sec2
? Ten reaction times, in seconds, are

$$2.0, \quad 2.5, \quad 3.0, \quad 3.0, \quad 4.1, \quad 3.9, \quad 4.0, \quad 2.9, \quad 4.0, \quad 3.5.$$

Tally them into the classes $2 \le x < 3$, $3 \le x < 4$ and $4 \le x < 5$. Find the three frequencies.

**Input:** $2 \le x < 3$:
**Answer:** 3
**Input:** $3 \le x < 4$:
**Answer:** 4
**Input:** $4 \le x < 5$:
**Answer:** 3

**Solution:**
**Step:** Recall the class convention: each class $a \le x < b$ includes its lower boundary $a$ and excludes its upper boundary $b$.
**Step:** Each class includes its lower boundary and excludes its upper boundary, so a value of exactly $3.0$ or $4.0$ goes in the class that starts there.
**Step:** Class $2 \le x < 3$: the values $2.0, 2.5, 2.9$. The value $2.0$ sits on the lower boundary and is included. That is $3$.
**Step:** Class $3 \le x < 4$: the values $3.0, 3.0, 3.9, 3.5$. Both $3.0$s start this class. That is $4$.
**Step:** Class $4 \le x < 5$: the values $4.1, 4.0, 4.0$, so that is $3$. The two $4.0$s are boundary values and are counted here, not in $3 \le x < 4$.
**Step:** The frequencies add to $3 + 4 + 3 = 10$, matching the ten reaction times.

---

:: id=frequency-histograms-06 kp=frequency-table-building d=2 section=frequency-tables-sec2
? Classes of width $5$ start at $20$: $20 \le x < 25$, $25 \le x < 30$, $30 \le x < 35$, and so on. A value on a boundary belongs to the class that starts there. Give the lower boundary of the class that contains each value.

**Input:** The value $25$:
**Answer:** 25
**Input:** The value $24.9$:
**Answer:** 20
**Input:** The value $30$:
**Answer:** 30

**Solution:**
**Step:** Recall the class convention: each class $a \le x < b$ includes its lower boundary $a$ and excludes its upper boundary $b$.
**Step:** The classes begin at $20, 25, 30, 35, \ldots$, and each one includes its lower boundary but not its upper boundary.
**Step:** The value $25$ is exactly on the boundary between the first and second class. It belongs to the class that starts at $25$, so the answer is $25$.
**Step:** The value $24.9$ is just below $25$, so it is still in the first class, $20 \le x < 25$, and the answer is $20$.
**Step:** The value $30$ is on the boundary between the second and third class, so it goes in the class that starts there, $30 \le x < 35$. The answer is $30$.

---

:: id=frequency-histograms-07 kp=frequency-table-building d=2 section=frequency-tables-sec3
? A frequency table for $25$ measured lengths shows the frequencies $4, 7, 6, 5$ in its four classes. To check the table, find how many measurements the frequencies account for, and how many of the $25$ are missing from the table.

**Input:** Measurements accounted for:
**Answer:** 22
**Input:** Measurements missing:
**Answer:** 3

**Solution:**
**Step:** Recall that the frequencies of a frequency table add to the number of observations:
$$\sum_i f_i = n.$$
**Step:** In a correct frequency table every measurement falls in exactly one class, so the frequencies must add to the number of measurements, $n = 25$.
**Step:** Add the frequencies: $4 + 7 + 6 + 5 = 22$. The table accounts for $22$ measurements.
**Step:** Compare with $n$: $25 - 22 = 3$. So $3$ measurements are missing from the table, and the table is incorrect. A class has been under-counted or a whole class is absent, and the original data must be re-tallied.

---

:: id=frequency-histograms-08 kp=frequency-table-building d=2 section=frequency-tables-sec3
? A frequency table for $30$ temperatures has these classes. The frequency of the last class is missing.

| temperature $x$ ($^\circ$C) | frequency |
|---|---|
| $10 \le x < 15$ | 4 |
| $15 \le x < 20$ | 7 |
| $20 \le x < 25$ | 6 |
| $25 \le x < 30$ | 8 |
| $30 \le x < 35$ | ? |

Find the missing frequency.

**Answer:** 5

**Solution:**
**Step:** Recall that the frequencies of a frequency table add to the number of observations:
$$\sum_i f_i = n.$$
**Step:** Every observation lies in exactly one class, so the five frequencies must add to the total of $30$. The missing frequency is the total minus the known ones.
**Step:** The known frequencies add to $4 + 7 + 6 + 8 = 25$.
**Step:** The missing frequency is $30 - 25 = 5$.

---

:: id=frequency-histograms-09 kp=frequency-table-building d=2 section=frequency-tables-sec3
? A frequency table for $48$ readings has six classes with frequencies $2, 9, 15, ?, 6, 3$. Find the missing frequency.

**Answer:** 13

**Solution:**
**Step:** Recall that the frequencies of a frequency table add to the number of observations:
$$\sum_i f_i = n.$$
**Step:** The six frequencies must add to the total number of readings, $48$, because each reading is in exactly one class.
**Step:** Add the five known frequencies: $2 + 9 + 15 + 6 + 3 = 35$.
**Step:** Subtract from the total: $48 - 35 = 13$. The missing frequency is $13$, which would make the fourth class the second largest, which is plausible.

---

:: id=frequency-histograms-18 kp=frequency-table-building d=2 section=frequency-tables-sec4
? Forty readings are tallied into four classes with frequencies $8, 15, 12, 5$. Find the relative frequency of the second class.

**Answer:** 0.375

**Solution:**
**Step:** Recall the relative frequency of a class with frequency $f_i$, out of $n$ observations:
$$\text{relative frequency} = \frac{f_i}{n}, \qquad \sum_i \frac{f_i}{n} = 1.$$
**Step:** The relative frequency of a class is its share of all the observations: its frequency divided by $n$. Here $n = 8 + 15 + 12 + 5 = 40$, which agrees with the forty readings.
**Step:** The second class has frequency $15$, so

$$\frac{15}{40} = 0.375.$$

**Step:** Check by interpreting: $37.5\%$ of the readings are in the second class. As a further check, the four relative frequencies $0.2, 0.375, 0.3, 0.125$ add to $1$.

---

:: id=frequency-histograms-19 kp=frequency-table-building d=3 section=frequency-tables-sec4
? Thirty-five stress readings are tallied below.

| stress $x$ (MPa) | frequency |
|---|---|
| $20 \le x < 30$ | 4 |
| $30 \le x < 40$ | 9 |
| $40 \le x < 50$ | 13 |
| $50 \le x < 60$ | 7 |
| $60 \le x < 70$ | 2 |

How many readings are below $50$ MPa?

**Answer:** 26

**Solution:**
**Step:** Recall the relative frequency of a class with frequency $f_i$, out of $n$ observations, and that a proportion over several classes adds their frequencies:
$$\text{relative frequency} = \frac{f_i}{n}, \qquad \hat{p} = \frac{\sum f_i \text{ over the classes}}{n}.$$
**Step:** "Below $50$" means every reading in the classes that end at or before $50$. The class $40 \le x < 50$ ends at $50$ and excludes it, so it is included, while $50 \le x < 60$ and above are not.
**Step:** This is the cumulative frequency of the class $40 \le x < 50$: add the first three frequencies.

$$4 + 9 + 13 = 26.$$

**Step:** So $26$ of the $35$ readings are below $50$ MPa.
**Step:** Check from the other side: the classes at or above $50$ hold $7 + 2 = 9$ readings, and $26 + 9 = 35$, which is the total.

---

:: id=frequency-histograms-20 kp=frequency-table-building d=3 section=frequency-tables-sec4
? Forty readings of tensile strength are tallied below.

| strength $x$ (MPa) | frequency |
|---|---|
| $100 \le x < 120$ | 5 |
| $120 \le x < 140$ | 11 |
| $140 \le x < 160$ | 16 |
| $160 \le x < 180$ | 6 |
| $180 \le x < 200$ | 2 |

What fraction of the readings are at least $160$ MPa? Give a decimal.

**Answer:** 0.2

**Solution:**
**Step:** Recall the relative frequency of a class with frequency $f_i$, out of $n$ observations, and that a proportion over several classes adds their frequencies:
$$\text{relative frequency} = \frac{f_i}{n}, \qquad \hat{p} = \frac{\sum f_i \text{ over the classes}}{n}.$$
**Step:** "At least $160$" includes $160$, so it means the class that starts at $160$ and every class above it: $160 \le x < 180$ and $180 \le x < 200$.
**Step:** Add their frequencies: $6 + 2 = 8$ readings out of $40$.
**Step:** Divide to get the fraction, which is the sum of those two relative frequencies:

$$\frac{8}{40} = 0.2.$$

**Step:** Check with the complement: the readings below $160$ number $5 + 11 + 16 = 32$, so $\dfrac{32}{40} = 0.8$ are below, and $1 - 0.8 = 0.2$.

---

:: id=frequency-histograms-21 kp=frequency-table-building d=4 section=frequency-tables-sec4
? Some readings are tallied into five classes with frequencies $6, ?, 15, 9, 4$. The relative frequency of the third class, the one with frequency $15$, is $0.30$. Find the missing frequency.

**Answer:** 16

**Solution:**
**Step:** Recall the relative frequency of a class with frequency $f_i$, out of $n$ observations:
$$\text{relative frequency} = \frac{f_i}{n} \quad\Longrightarrow\quad n = \frac{f_i}{\text{relative frequency}}.$$
**Step:** The relative frequency is the frequency divided by the total number of readings $n$. We know it for the third class, $\dfrac{15}{n} = 0.30$, so we can find $n$ first.
**Step:** Solve for $n$:

$$n = \frac{15}{0.30} = 50.$$

**Step:** Now use the fact that the frequencies add to $n$. The known frequencies add to $6 + 15 + 9 + 4 = 34$.
**Step:** The missing frequency is $50 - 34 = 16$.
**Step:** Check: $6 + 16 + 15 + 9 + 4 = 50$, and $\dfrac{15}{50} = 0.30$, as given.

---

:: id=frequency-histograms-22 kp=frequency-table-building d=4 section=frequency-tables-sec4
? The histogram shows the diameters, in millimetres, of $36$ pins.

![Histogram over 20 to 50 with the tallest bar over 35 to 40](https://posh-nightingale-269.convex.site/dojo/figures/235c06f3768fce55.svg)

What fraction of the pins have a diameter below $35$ mm? Give your answer as a fraction in lowest terms.

**Answer:** \frac{5}{12}

**Solution:**
**Step:** Recall how a histogram is read: each bar's height is the class frequency $f_i$, the frequencies add to the total, and a class's share is
$$\text{relative frequency} = \frac{f_i}{n}, \qquad n = \sum_i f_i.$$
**Step:** Read the bar heights from the histogram. The classes are $20$–$25$, $25$–$30$, $30$–$35$, $35$–$40$, $40$–$45$ and $45$–$50$, with frequencies $2, 5, 8, 11, 7, 3$. They add to $36$, which confirms the total.
**Step:** Diameters below $35$ are in the first three classes, since the class $30 \le x < 35$ ends at $35$ and excludes it. Their frequencies add to $2 + 5 + 8 = 15$.
**Step:** The fraction is the count over the total:

$$\frac{15}{36} = \frac{5}{12}.$$

**Step:** Reduce by dividing the top and bottom by their common factor $3$. As a check, $\dfrac{5}{12} \approx 0.417$, so a bit less than half of the pins are below $35$ mm, which fits a histogram whose tallest bar is just above $35$.

---

:: id=frequency-histograms-23 kp=frequency-table-building d=5 section=frequency-tables-sec4
? Five classes have frequencies $8, 14, x, 9, 5$. The cumulative relative frequency at the end of the third class is $0.72$. That is, $72\%$ of all the readings are in the first three classes. Find $x$.

**Answer:** 14

**Solution:**
**Step:** Recall the relative frequency of a class with frequency $f_i$, out of $n = \sum f_i$ observations:
$$\text{relative frequency} = \frac{f_i}{n}.$$
**Step:** Let $x$ be the unknown frequency. The total number of readings is $n = 8 + 14 + x + 9 + 5 = 36 + x$, and the number in the first three classes is $8 + 14 + x = 22 + x$.
**Step:** The cumulative relative frequency is that count divided by $n$:

$$\frac{22 + x}{36 + x} = 0.72.$$

**Step:** Clear the fraction by multiplying both sides by $36 + x$: $22 + x = 0.72(36 + x) = 25.92 + 0.72x$.
**Step:** Collect the $x$ terms on the left and the numbers on the right: $x - 0.72x = 25.92 - 22$, so $0.28x = 3.92$ and $x = \dfrac{3.92}{0.28} = 14$.
**Step:** Check: $n = 50$ and $8 + 14 + 14 = 36$, so the cumulative relative frequency is $\dfrac{36}{50} = 0.72$, as given.

---

:: id=frequency-tables-24 kp=frequency-table-building d=1 section=frequency-tables-sec1
? Readings run from $12$ to $47$. Classes of width $5$ are used, starting at $10$ (so $10 \le x < 15$, $15 \le x < 20$, and so on). How many classes are needed to cover all the readings?

**Answer:** 8

**Solution:**
**Step:** Recall that the classes must start at or below the minimum, end at or above the maximum, leave no gaps and have equal width.
**Step:** The first class $10 \le x < 15$ contains the smallest reading $12$, so the start is fine.
**Step:** The class that contains the largest reading $47$ is $45 \le x < 50$, so the classes must run from $10$ up to $50$.
**Step:** The span is $50 - 10 = 40$, and $\dfrac{40}{5} = 8$ classes.

---

:: id=frequency-tables-25 kp=frequency-table-building d=2 section=frequency-tables-sec1
? Readings run from $3.1$ to $9.8$. Which set of classes is a valid choice for a frequency table?

1. $3 \le x < 5$, $5 \le x < 7$, $7 \le x < 9$
2. $3 \le x < 5$, $6 \le x < 8$, $8 \le x < 10$
3. $3 \le x < 5$, $5 \le x < 7$, $7 \le x < 9$, $9 \le x < 11$
4. $3 \le x \le 5$, $5 \le x \le 7$, $7 \le x \le 9$, $9 \le x \le 11$
5. $3 \le x < 4$, $4 \le x < 6$, $6 \le x < 8$, $8 \le x < 10$

**Correct:** 3

**Solution:**
**Step:** Recall the rules: classes of equal width, no gaps, no overlaps, starting at or below the minimum and ending above the maximum.
**Step:** Option 1 stops at $9$, so the reading $9.8$ is not covered. Option 2 skips the interval from $5$ to $6$, which leaves a gap.
**Step:** Option 4 uses $\le$ at both ends, so a reading of exactly $5$ would fit two classes. Option 5 has unequal widths ($1$ and $2$).
**Step:** Option 3 starts at $3$, ends at $11$, has width $2$ throughout, and each reading belongs to exactly one class, so it is the answer.

---

:: id=frequency-tables-26 kp=frequency-table-building d=1 section=frequency-tables-sec2
? A frequency table uses the classes $20 \le x < 30$ and $30 \le x < 40$. A reading of exactly $30$ is tallied. What is the upper boundary of the class it goes in?

**Answer:** 40

**Solution:**
**Step:** Recall that a class $a \le x < b$ includes its lower boundary $a$ but not its upper boundary $b$.
**Step:** The class $20 \le x < 30$ does not include $30$, because its upper boundary is excluded.
**Step:** The class $30 \le x < 40$ includes its lower boundary $30$, so the reading belongs there.
**Step:** The upper boundary of that class is $40$.

---

:: id=frequency-tables-27 kp=frequency-table-building d=2 section=frequency-tables-sec2
? Twelve readings are tallied into classes of width $10$:

$$14, \; 22, \; 27, \; 31, \; 20, \; 18, \; 29, \; 35, \; 22, \; 40, \; 26, \; 30.$$

What is the frequency of the class $20 \le x < 30$?

**Answer:** 6

**Solution:**
**Step:** Recall that the frequency of a class is the number of readings in it, and the lower boundary is included while the upper boundary is not.
**Step:** The class $20 \le x < 30$ takes readings from $20$ up to but not including $30$.
**Step:** Go through the list: $22, 27, 20, 29, 22, 26$ qualify. The reading $30$ is excluded, and $14$, $18$, $31$, $35$, $40$ are outside.
**Step:** That is $6$ readings, so the frequency is $6$.

---

:: id=frequency-tables-28 kp=frequency-table-building d=2 section=frequency-tables-sec3
? Sixty readings are tallied into five classes with frequencies $8$, $15$, $?$, $12$ and $9$. What is the missing frequency?

**Answer:** 16

**Solution:**
**Step:** Recall that the frequencies of all the classes add up to the total number of readings, $\sum f = n$.
**Step:** The known frequencies add to $8 + 15 + 12 + 9 = 44$.
**Step:** The missing frequency is whatever is left of the total, $60 - 44$.
**Step:** So the missing frequency is $16$, and a check gives $44 + 16 = 60$.

---

:: id=frequency-tables-29 kp=frequency-table-building d=2 section=frequency-tables-sec4
? In a table of $60$ readings, one class has frequency $18$. What is the relative frequency of that class? Give a decimal.

**Answer:** 0.3
**Tolerance:** 0.0005

**Solution:**
**Step:** Recall that the relative frequency of a class is its frequency divided by the total, $\dfrac{f}{n}$.
**Step:** The class frequency is $f = 18$ and the total is $n = 60$.
**Step:** Divide: $\dfrac{18}{60} = 0.3$.
**Step:** So $30\%$ of the readings are in that class, and the relative frequencies of all classes together add to $1$.

---

:: id=frequency-tables-30 kp=frequency-table-building d=3 section=frequency-tables-sec4
? Four classes have frequencies $5$, $8$, $11$ and $6$, in increasing order of reading. What is the cumulative frequency at the end of the third class?

**Answer:** 24

**Solution:**
**Step:** Recall that the cumulative frequency at the end of a class is the running total of the frequencies up to and including that class.
**Step:** The first class contributes $5$ and the second adds $8$, so the running total is $5 + 8 = 13$.
**Step:** The third class adds $11$, so the total becomes $13 + 11 = 24$.
**Step:** The fourth class is not counted yet, so the cumulative frequency is $24$, and the last class would bring it to $30$.

---

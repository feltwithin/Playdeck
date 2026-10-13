:: id=frequency-histograms-01 kp=frequency-histograms d=2 section=frequency-histograms-sec1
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

:: id=frequency-histograms-02 kp=frequency-histograms d=3 section=frequency-histograms-sec1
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

:: id=frequency-histograms-03 kp=frequency-histograms d=1 section=frequency-histograms-sec1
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

:: id=frequency-histograms-04 kp=frequency-histograms d=3 section=frequency-histograms-sec2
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

:: id=frequency-histograms-05 kp=frequency-histograms d=3 section=frequency-histograms-sec2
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

:: id=frequency-histograms-06 kp=frequency-histograms d=2 section=frequency-histograms-sec2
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

:: id=frequency-histograms-07 kp=frequency-histograms d=2 section=frequency-histograms-sec3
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

:: id=frequency-histograms-08 kp=frequency-histograms d=2 section=frequency-histograms-sec3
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

:: id=frequency-histograms-09 kp=frequency-histograms d=2 section=frequency-histograms-sec3
? A frequency table for $48$ readings has six classes with frequencies $2, 9, 15, ?, 6, 3$. Find the missing frequency.

**Answer:** 13

**Solution:**
**Step:** Recall that the frequencies of a frequency table add to the number of observations:
$$\sum_i f_i = n.$$
**Step:** The six frequencies must add to the total number of readings, $48$, because each reading is in exactly one class.
**Step:** Add the five known frequencies: $2 + 9 + 15 + 6 + 3 = 35$.
**Step:** Subtract from the total: $48 - 35 = 13$. The missing frequency is $13$, which would make the fourth class the second largest, which is plausible.

---

:: id=frequency-histograms-10 kp=frequency-histograms d=1 section=frequency-histograms-sec5
? Thirty settling times are tallied as follows.

| time $x$ (ms) | frequency |
|---|---|
| $0 \le x < 10$ | 2 |
| $10 \le x < 20$ | 6 |
| $20 \le x < 30$ | 10 |
| $30 \le x < 40$ | 7 |
| $40 \le x < 50$ | 5 |

Which description matches the histogram of this table?

1. Bars separated by gaps, with heights $2, 6, 10, 7, 5$ from left to right.
2. Touching bars with heights $5, 7, 10, 6, 2$ from left to right.
3. Touching bars with heights $2, 8, 18, 25, 30$ from left to right.
4. Touching bars with heights $2, 6, 10, 7, 5$ from left to right.
5. Touching bars with heights $6, 10, 7, 5, 2$ from left to right.

**Correct:** 4

**Solution:**
**Step:** Recall how a histogram is drawn: the measurement scale runs along the horizontal axis, there is one bar per class over its interval, the bars touch, and each bar's height is the class frequency $f_i$.
**Step:** A histogram of a frequency table has touching bars over the classes, in order, with each height equal to that class's own frequency. The heights should read $2, 6, 10, 7, 5$ from left to right.
**Step:** Option 1 has the right heights but gaps, which would make the classes look like separate categories. Option 2 reverses the order, so the tallest bar would be in the wrong place relative to the data.
**Step:** Option 3 plots the running totals $2, 2 + 6, 2 + 6 + 10, \ldots$, which are cumulative frequencies, not class frequencies. Option 5 shifts every bar one class to the left.
**Step:** Option 4 has touching bars with exactly the table's heights in order, so it is the answer.

---

:: id=frequency-histograms-11 kp=frequency-histograms d=1 section=frequency-histograms-sec5
? A histogram has been drawn from a frequency table of continuous measurements. Which of the following statements are true?

I. The class intervals are placed on the horizontal axis.

II. Neighbouring bars are separated by gaps so the classes are not confused.

III. The height of each bar equals the frequency of its class.

1. I only
2. I and III only
3. II and III only
4. I, II and III
5. III only

**Correct:** 2

**Solution:**
**Step:** Recall how a histogram is drawn: the measurement scale runs along the horizontal axis, there is one bar per class over its interval, the bars touch, and each bar's height is the class frequency $f_i$.
**Step:** Statement I: the measurement scale runs along the horizontal axis, and each class is an interval on it. So I is true.
**Step:** Statement II: classes of continuous data join end to end, so the bars touch. A gap would show that no data lies there, so II is false.
**Step:** Statement III: the height of each bar is its class frequency. So III is true.
**Step:** I and III are true and II is false, which is option 2.

---

:: id=frequency-histograms-12 kp=frequency-histograms d=1 section=frequency-histograms-sec6
? A frequency polygon is drawn for continuous data. What is the midpoint of the class $45 \le x < 55$, which is the $x$-coordinate of the point plotted for it?

**Answer:** 50

**Solution:**
**Step:** Recall how a frequency polygon is drawn: one point per class at (midpoint, frequency), joined by line segments, where
$$\text{midpoint} = \frac{\text{lower boundary} + \text{upper boundary}}{2}.$$
**Step:** A polygon plots one point per class at its midpoint, and the midpoint is the mean of the class's lower and upper boundaries.
**Step:** Here the boundaries are $45$ and $55$, so the midpoint is $\dfrac{45 + 55}{2} = \dfrac{100}{2} = 50$.
**Step:** The result must lie inside the class, and halfway between its ends. $50$ does, since $45 < 50 < 55$.

---

:: id=frequency-histograms-13 kp=frequency-histograms d=1 section=frequency-histograms-sec6
? To draw a frequency polygon, a student plots each class at its midpoint. What midpoint should be used for the class $0.6 \le x < 1.0$?

**Answer:** 0.8

**Solution:**
**Step:** Recall the midpoint of a class:
$$\text{midpoint} = \frac{\text{lower boundary} + \text{upper boundary}}{2}.$$
**Step:** The midpoint of a class is the average of its two boundaries, because it is the point halfway between them.
**Step:** The boundaries are $0.6$ and $1.0$, so the midpoint is $\dfrac{0.6 + 1.0}{2} = \dfrac{1.6}{2} = 0.8$.
**Step:** The class width is $0.4$, and $0.8$ is $0.2$ from each end, which confirms that it is halfway.

---

:: id=frequency-histograms-14 kp=frequency-histograms d=2 section=frequency-histograms-sec7
? The frequency polygon approximates the distribution of a set of measurements.

![Frequency polygon with its peak at 15 and a tail stretching right](https://posh-nightingale-269.convex.site/dojo/figures/98b8a2d36e5041fe.svg)

Which of the following statements are true?

I. The distribution has a single peak.

II. The peak is near the centre of the range of the data.

III. The distribution is roughly symmetric.

1. I only
2. I and II only
3. I and III only
4. II and III only
5. I, II and III

**Correct:** 1

**Solution:**
**Step:** Recall how to read the shape of a frequency polygon: its peaks mark where values are most common. One peak is **unimodal**, two peaks are **bimodal**, and a long tail on one side makes the distribution **skewed** toward that side.
**Step:** Statement I: the polygon rises to one high point, at midpoint $15$ with frequency $12$, and falls steadily on both sides. It has a single peak, so I is true.
**Step:** Statement II: the data run from about $0$ to $60$, so the centre of the range is about $30$. The peak at $15$ is well to the left of that, so II is false.
**Step:** Statement III: the left side drops from the peak to $3$ in one step, while the right side tails off gradually through $9$, $5$, $2$ and $1$. The two sides are not mirror images, so III is false.
**Step:** Only I is true, which is option 1.

---

:: id=frequency-histograms-15 kp=frequency-histograms d=2 section=frequency-histograms-sec7
? The frequency polygon approximates the distribution of a set of measurements.

![Frequency polygon, symmetric with a single peak at 35](https://posh-nightingale-269.convex.site/dojo/figures/f2001248b61468a9.svg)

Which of the following statements are true?

I. The distribution has a single peak near its centre.

II. The distribution is roughly symmetric.

III. The tallest point lies above $50$.

1. I only
2. I and II only
3. II and III only
4. I, II and III
5. III only

**Correct:** 2

**Solution:**
**Step:** Recall how to read the shape of a frequency polygon: its peaks mark where values are most common. One peak is **unimodal**, two peaks are **bimodal**, and a long tail on one side makes the distribution **skewed** toward that side.
**Step:** Statement I: the polygon has one high point, at midpoint $35$ with frequency $13$, and the data span about $0$ to $70$, whose centre is $35$. So I is true.
**Step:** Statement II: the heights on the left, $1, 4, 9$, mirror the heights on the right, $9, 4, 1$, so the two sides are matching mirror images. II is true.
**Step:** Statement III: the tallest point is at $35$, which is below $50$, so III is false.
**Step:** I and II are true and III is false, which is option 2.

---

:: id=frequency-histograms-16 kp=frequency-histograms d=1 section=frequency-histograms-sec7
? The frequency polygon represents a set of start-up times.

![Frequency polygon with peaks at 15 and 55](https://posh-nightingale-269.convex.site/dojo/figures/387a9b7477b2648f.svg)

Which statement best describes its shape?

1. Skewed to the left, with most values high and a long tail toward low values.
2. Skewed to the right, with most values low and a long tail toward high values.
3. Roughly symmetric, with values spread evenly around one central peak.
4. Approximately uniform, with about the same frequency in every class.
5. Bimodal, with two clearly separated peaks.

**Correct:** 5

**Solution:**
**Step:** Recall how to read the shape of a frequency polygon: its peaks mark where values are most common. One peak is **unimodal**, two peaks are **bimodal**, and a long tail on one side makes the distribution **skewed** toward that side.
**Step:** Look at the peaks. The polygon rises to a high point at $15$, falls to a low point near $35$, and rises again to a second high point at $55$.
**Step:** Two separated peaks mean the distribution is bimodal, which is option 5. The valley between them rules out a single central peak and a uniform shape.
**Step:** A single long tail would make it skewed, but here the heights fall away on both outer sides, so options 1 and 2 do not fit either.

---

:: id=frequency-histograms-17 kp=frequency-histograms d=2 section=frequency-histograms-sec7
? The frequency polygon represents a set of battery lifetimes.

![Frequency polygon with its peak at 45 and a tail stretching left](https://posh-nightingale-269.convex.site/dojo/figures/cb3d98126bdb236f.svg)

Which statement best describes its shape?

1. Skewed to the left, with most values high and a long tail toward low values.
2. Skewed to the right, with most values low and a long tail toward high values.
3. Roughly symmetric, with values spread evenly around one central peak.
4. Approximately uniform, with about the same frequency in every class.
5. Bimodal, with two clearly separated peaks.

**Correct:** 1

**Solution:**
**Step:** Recall how to read the shape of a frequency polygon: its peaks mark where values are most common. One peak is **unimodal**, two peaks are **bimodal**, and a long tail on one side makes the distribution **skewed** toward that side.
**Step:** Find the peak first. The highest point is at $45$ with frequency $12$, toward the right end of the data, and there is only one peak, which rules out option 5.
**Step:** Look at the tails. To the right of the peak the polygon drops steeply to $3$ and stops. To the left it descends gradually through $9$, $5$, $2$ and $1$, which is a long tail toward the low values.
**Step:** The skew is named by the longer tail, so the distribution is skewed to the left, which is option 1.

---

:: id=frequency-histograms-18 kp=frequency-histograms d=2 section=frequency-histograms-sec4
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

:: id=frequency-histograms-19 kp=frequency-histograms d=3 section=frequency-histograms-sec4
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

:: id=frequency-histograms-20 kp=frequency-histograms d=3 section=frequency-histograms-sec4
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

:: id=frequency-histograms-21 kp=frequency-histograms d=4 section=frequency-histograms-sec4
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

:: id=frequency-histograms-22 kp=frequency-histograms d=4 section=frequency-histograms-sec4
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

:: id=frequency-histograms-23 kp=frequency-histograms d=5 section=frequency-histograms-sec4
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

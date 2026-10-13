:: id=quartiles-and-iqr-20 kp=percentiles d=1 section=percentiles-sec1
? Consider the ordered data set

$$2, \quad 4, \quad 4, \quad 7, \quad 9, \quad 11, \quad 13, \quad 13, \quad 16, \quad 20.$$

Find the percentile rank of the value $11$, as a whole-number percentage.

**Answer:** 60

**Solution:**
**Step:** Recall the percentile rank of a value:
$$\text{percentile rank} = \frac{\text{number of observations at or below the value}}{n} \times 100\%,$$
where $n$ is the number of observations.
**Step:** The percentile rank is the percentage of observations at or below the value: the count at or below, divided by $n$.
**Step:** The values at or below $11$ are $2, 4, 4, 7, 9, 11$, which is $6$ values. The data set has $n = 10$ values.
**Step:** $\dfrac{6}{10} = 0.60 = 60\%$.

---

:: id=quartiles-and-iqr-21 kp=percentiles d=1 section=percentiles-sec1
? In a lot of $32$ sensors, one sensor's offset is greater than or equal to that of $24$ sensors, counting itself. Find its percentile rank, as a whole-number percentage.

**Answer:** 75

**Solution:**
**Step:** Recall the percentile rank of a value:
$$\text{percentile rank} = \frac{\text{number of observations at or below the value}}{n} \times 100\%,$$
where $n$ is the number of observations.
**Step:** Percentile rank is the share of the group at or below the value. The sensor is at or above $24$ sensors, itself included, so the count at or below is $24$.
**Step:** The lot has $n = 32$ sensors, so the proportion is $\dfrac{24}{32} = \dfrac34$.
**Step:** As a percentage, that is $75\%$. The sensor is at the $75$th percentile of its lot.

---

:: id=quartiles-and-iqr-22 kp=percentiles d=3 section=percentiles-sec1
? Twelve boards have the following numbers of solder defects:

$$8, \quad 5, \quad 8, \quad 12, \quad 3, \quad 5, \quad 9, \quad 5, \quad 14, \quad 8, \quad 6, \quad 10.$$

Find the percentile rank of the value $9$, as a whole-number percentage.

**Answer:** 75

**Solution:**
**Step:** Recall the percentile rank of a value:
$$\text{percentile rank} = \frac{\text{number of observations at or below the value}}{n} \times 100\%,$$
where $n$ is the number of observations.
**Step:** Percentile rank counts every observation at or below the value, repeats included. Sorting makes the count easy: $3, 5, 5, 5, 6, 8, 8, 8, 9, 10, 12, 14$.
**Step:** Counting up to and including $9$: $3, 5, 5, 5, 6, 8, 8, 8, 9$ is $9$ values. The three $5$'s and three $8$'s each count separately.
**Step:** There are $n = 12$ values, so the percentile rank is $\dfrac{9}{12} = 0.75 = 75\%$.
**Step:** Only $10, 12, 14$ are above $9$, and $3$ out of $12$ is $25\%$, which agrees with $100\% - 75\%$.

---

:: id=quartiles-and-iqr-23 kp=percentiles d=1 section=percentiles-sec2
? A cable's tensile strength is at the $90$th percentile of its production batch. Which statement best interprets this?

1. The cable passed $90\%$ of its strength tests.
2. The cable's strength is $90$ units.
3. About $90\%$ of the cables in the batch are stronger than this one.
4. About $90\%$ of the cables in the batch have a strength at or below this cable's.
5. About $10\%$ of the cables in the batch have a strength at or below this cable's.

**Correct:** 4

**Solution:**
**Step:** Recall the meaning of a percentile: the $p$th percentile is the value with about $p\%$ of the data at or below it and about $(100 - p)\%$ above it. It describes position within a group, not a quantity.
**Step:** The $p$th percentile is the value with about $p\%$ of the data at or below it. For $p = 90$, about $90\%$ of the batch is no stronger than this cable.
**Step:** Option 4 says exactly that.
**Step:** The others fail for different reasons. Options 1 and 2 treat the percentile as a score rather than a position. Option 3 reverses the direction, and option 5 is the wrong share, $100\% - 90\%$ being the share *above* the cable, not at or below it.

---

:: id=quartiles-and-iqr-24 kp=percentiles d=2 section=percentiles-sec2
? A battery cell's capacity is at the $60$th percentile for its production batch. Which statements are true?

I. About $60\%$ of the cells in the batch have a capacity at or below this cell's.

II. About $40\%$ of the cells in the batch have a greater capacity than this cell.

III. This cell's capacity is $60\%$ of the rated capacity.

1. I only
2. II only
3. I and II only
4. III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** Recall the meaning of a percentile: the $p$th percentile is the value with about $p\%$ of the data at or below it and about $(100 - p)\%$ above it. It describes position within a group, not a quantity.
**Step:** The definition of the $60$th percentile: about $60\%$ of the data is at or below the value, and the remaining $100\% - 60\% = 40\%$ is above it.
**Step:** Statement I is the definition, so it is true. Statement II follows from it: the other $40\%$ of the batch has greater capacity, so it is true.
**Step:** Statement III confuses position with a score. A percentile says how the cell ranks within the batch; it says nothing about how much of the rated capacity the cell delivers. It is false.
**Step:** I and II are true, so the answer is "I and II only".

---

:: id=quartiles-and-iqr-25 kp=percentiles d=1 section=percentiles-sec3
? Production line A has a yield at the $55$th percentile of its plant's lines. Production line B, at a different plant, has a yield at the $80$th percentile of that plant's lines. Which statement best explains who stands higher relative to their own plant?

1. Line A, because a lower percentile means a better position.
2. Line B, because its percentile is higher: a larger share of its plant's lines have yields at or below it.
3. Line B, because its yield is $80\%$, which is more than A's $55\%$.
4. They are equal, because both are above the median.
5. Nobody can say, because the plants are different.

**Correct:** 2

**Solution:**
**Step:** Recall the meaning of a percentile: the $p$th percentile is the value with about $p\%$ of the data at or below it and about $(100 - p)\%$ above it. It describes position within a group, not a quantity.
**Step:** A percentile is measured against a line's own group. Line A is at or above about $55\%$ of its plant's lines, and line B is at or above about $80\%$ of its plant's lines.
**Step:** Since $80\% > 55\%$, line B beat a larger share of its group, so it stands higher relative to its plant. That is option 2.
**Step:** Option 3 treats the percentile as an actual yield, which it is not. Option 5 misses the point of percentiles: they make groups comparable by looking at position within each group. Option 1 has the direction backwards.

---

:: id=quartiles-and-iqr-26 kp=percentiles d=2 section=percentiles-sec3
? Cell X is at the $40$th percentile of its manufacturing batch for capacity. Cell Y is at the $65$th percentile of a different batch. Which statements are true?

I. Y stands higher relative to its own batch than X does relative to theirs.

II. Y must have a greater raw capacity than X.

III. The comparison is based on position within each batch.

1. I only
2. II and III only
3. I and III only
4. III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** Recall the meaning of a percentile: the $p$th percentile is the value with about $p\%$ of the data at or below it and about $(100 - p)\%$ above it. It describes position within a group, not a quantity.
**Step:** Statement I: Y is at or above about $65\%$ of its batch and X about $40\%$ of theirs. $65 > 40$, so Y stands higher within its batch. True.
**Step:** Statement II: the batches are different, so a higher position says nothing about which raw capacity is bigger. Batch X could be a higher-capacity product altogether. False.
**Step:** Statement III: this is exactly what a percentile compares, the rank within a group rather than the raw value. True.
**Step:** I and III hold, and II does not, so the answer is "I and III only".

---

:: id=quartiles-and-iqr-27 kp=percentiles d=4 section=percentiles-sec1
? Twenty bit-error counts from a link test, one per run, are

$$27, \quad 35, \quad 31, \quad 22, \quad 40, \quad 31, \quad 28, \quad 25, \quad 33, \quad 31, \quad 19, \quad 38, \quad 30, \quad 26, \quad 31, \quad 29, \quad 36, \quad 24, \quad 31, \quad 34.$$

Find the percentile rank of the value $31$, as a whole-number percentage.

**Answer:** 70

**Solution:**
**Step:** Recall the percentile rank of a value:
$$\text{percentile rank} = \frac{\text{number of observations at or below the value}}{n} \times 100\%,$$
where $n$ is the number of observations.
**Step:** The percentile rank is the share of runs at or below $31$, so we need to count those, including every run that equals $31$. Sorting helps: $19, 22, 24, 25, 26, 27, 28, 29, 30, 31, 31, 31, 31, 31, 33, 34, 35, 36, 38, 40$.
**Step:** Check the sorted list has $20$ values: it does.
**Step:** The values at or below $31$ are $19, 22, 24, 25, 26, 27, 28, 29, 30$ (that is $9$ values) plus the five runs equal to $31$. So $9 + 5 = 14$ values are at or below $31$.
**Step:** $\dfrac{14}{20} = 0.70 = 70\%$.
**Step:** If we had counted only the values strictly below $31$ we would have got $9$ and an answer of $45\%$. The "at or below" in the definition is what makes the five tied values count.

---

:: id=percentiles-01 kp=percentiles d=1 section=percentiles-sec1
? Consider the ordered data set

$$2, \quad 5, \quad 7, \quad 7, \quad 9, \quad 12, \quad 14, \quad 16, \quad 18, \quad 21.$$

Find the percentile rank of the value $12$, as a whole-number percentage.

**Answer:** 60

**Solution:**
**Step:** Recall the percentile rank of a value:
$$\text{percentile rank} = \frac{\text{number of observations at or below the value}}{n} \times 100\%,$$
where $n$ is the number of observations.
**Step:** The data are already ordered, so count along up to and including $12$: $2, 5, 7, 7, 9, 12$ is $6$ values. Both $7$'s count.
**Step:** There are $n = 10$ values, so the percentile rank is $\dfrac{6}{10} = 60\%$.

---

:: id=percentiles-02 kp=percentiles d=2 section=percentiles-sec1
? In a lot of $40$ sensors, one sensor's response time is greater than or equal to that of $30$ sensors, itself included. Find its percentile rank, as a whole-number percentage.

**Answer:** 75

**Solution:**
**Step:** Recall the percentile rank of a value:
$$\text{percentile rank} = \frac{\text{number of observations at or below the value}}{n} \times 100\%,$$
where $n$ is the number of observations.
**Step:** "Greater than or equal to $30$ sensors, itself included" says exactly that $30$ observations are at or below this one. There are $n = 40$ sensors in the lot.
**Step:** So the percentile rank is $\dfrac{30}{40} = 0.75 = 75\%$. About a quarter of the lot, the other $10$ sensors, had longer response times.

---

:: id=percentiles-03 kp=percentiles d=3 section=percentiles-sec1
? Ten deliveries took the following numbers of days:

$$14, \quad 9, \quad 17, \quad 9, \quad 21, \quad 12, \quad 14, \quad 25, \quad 14, \quad 11.$$

Find the percentile rank of the value $14$, as a whole-number percentage.

**Answer:** 70

**Solution:**
**Step:** Recall the percentile rank of a value:
$$\text{percentile rank} = \frac{\text{number of observations at or below the value}}{n} \times 100\%,$$
where $n$ is the number of observations.
**Step:** The data are unsorted, so sort them to make the count reliable: $9, 9, 11, 12, 14, 14, 14, 17, 21, 25$.
**Step:** Count everything up to and including $14$: the two $9$'s, then $11$ and $12$, then all three $14$'s. That is $2 + 1 + 1 + 3 = 7$ values.
**Step:** With $n = 10$, the percentile rank is $\dfrac{7}{10} = 70\%$.
**Step:** Check from the other side: only $17, 21, 25$ are above $14$, which is $3$ out of $10$, or $30\%$, and $70\% + 30\% = 100\%$.

---

:: id=percentiles-04 kp=percentiles d=4 section=percentiles-sec1
? Twenty-five machines were inspected, and the number of minor faults on each was

$$4, \; 7, \; 6, \; 3, \; 8, \; 6, \; 5, \; 9, \; 6, \; 2, \; 7, \; 5, \; 6, \; 10, \; 4, \; 8, \; 6, \; 3, \; 7, \; 5, \; 9, \; 6, \; 4, \; 11, \; 8.$$

Find the percentile rank of the value $6$, as a whole-number percentage.

**Answer:** 60

**Solution:**
**Step:** Recall the percentile rank of a value:
$$\text{percentile rank} = \frac{\text{number of observations at or below the value}}{n} \times 100\%,$$
where $n$ is the number of observations.
**Step:** With $25$ unsorted values, a tally is safer than counting by eye. Go through the distinct values in order: $2$ once, $3$ twice, $4$ three times, $5$ three times and $6$ six times.
**Step:** The values at or below $6$ are all of these, so the count is $1 + 2 + 3 + 3 + 6 = 15$. Every one of the six machines with exactly $6$ faults counts, because the definition says "at or below".
**Step:** Check the rest of the tally adds up to the total: $7$ three times, $8$ three times, $9$ twice, and $10$ and $11$ once each make $10$ more, and $15 + 10 = 25$.
**Step:** The percentile rank is $\dfrac{15}{25} = 0.60 = 60\%$.

---

:: id=percentiles-05 kp=percentiles d=1 section=percentiles-sec2
? A sensor's accuracy score is at the $90$th percentile of its batch. Which statement best interprets this?

1. The sensor is accurate $90\%$ of the time.
2. The sensor's accuracy score is $90$.
3. About $90\%$ of the batch has a higher accuracy score than this sensor.
4. About $90\%$ of the batch has an accuracy score at or below this sensor's.
5. About $10\%$ of the batch has an accuracy score at or below this sensor's.

**Correct:** 4

**Solution:**
**Step:** Recall the meaning of a percentile: the $p$th percentile is the value with about $p\%$ of the data at or below it and about $(100 - p)\%$ above it. It describes position within a group, not a quantity.
**Step:** With $p = 90$, about $90\%$ of the batch is at or below this sensor, which is option 4.
**Step:** Options 1 and 2 treat the percentile as a score, option 3 reverses the direction, and option 5 uses the share above ($10\%$) as if it were the share below.

---

:: id=percentiles-06 kp=percentiles d=2 section=percentiles-sec2
? A package's weight is at the $75$th percentile of a day's shipments. Which statements are true?

I. About $75\%$ of the shipments weigh the same as this package or less.

II. About $25\%$ of the shipments are heavier than this package.

III. This package weighs $75\%$ more than the average shipment.

1. I only
2. II only
3. I and II only
4. III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** Recall the meaning of a percentile: the $p$th percentile is the value with about $p\%$ of the data at or below it and about $(100 - p)\%$ above it. It describes position within a group, not a quantity.
**Step:** Statement I is the definition of the $75$th percentile: about $75\%$ of the shipments are at or below this weight. True.
**Step:** Statement II follows: the remaining $100\% - 75\% = 25\%$ are heavier. True.
**Step:** Statement III is false. A percentile gives a rank within the group, not a comparison with the average, so it says nothing about how many kilograms heavier the package is. The answer is "I and II only".

---

:: id=percentiles-07 kp=percentiles d=3 section=percentiles-sec2
? A steel rod's tensile strength is at the $20$th percentile of its batch. Which statements are true?

I. About $20\%$ of the rods in the batch have a strength at or below this rod's.

II. About $80\%$ of the rods in the batch are stronger than this rod.

III. This rod is stronger than the average rod in the batch.

1. II only
2. I only
3. I, II and III
4. III only
5. I and II only

**Correct:** 5

**Solution:**
**Step:** Recall the meaning of a percentile: the $p$th percentile is the value with about $p\%$ of the data at or below it and about $(100 - p)\%$ above it. It describes position within a group, not a quantity.
**Step:** Statement I is the definition with $p = 20$: about $20\%$ of the rods are at or below this one. True.
**Step:** Statement II: the other $100\% - 20\% = 80\%$ of the rods are above it, so they are stronger. True.
**Step:** Statement III: with four in five rods stronger than this one, it sits in the weaker part of the batch. It is not stronger than the typical rod, so the statement is false.
**Step:** Only I and II are true, which is option 5. Notice that the options are not in the usual order, so read the option text rather than its number.

---

:: id=percentiles-08 kp=percentiles d=4 section=percentiles-sec2
? A chip's failure rate is at the $95$th percentile of its production batch. Which statements are true?

I. About $5\%$ of the chips in the batch have a higher failure rate than this chip.

II. This chip fails $95\%$ of the time.

III. This chip is among the least reliable in the batch.

1. I only
2. II only
3. I and II only
4. I and III only
5. I, II and III

**Correct:** 4

**Solution:**
**Step:** Recall the meaning of a percentile: the $p$th percentile is the value with about $p\%$ of the data at or below it and about $(100 - p)\%$ above it. It describes position within a group, not a quantity.
**Step:** With $p = 95$, about $95\%$ of the batch has a failure rate at or below this chip's, and only about $100\% - 95\% = 5\%$ has a higher one. Statement I is true.
**Step:** Statement II treats the percentile as the failure rate itself. The percentile is a position in the batch; the chip's actual failure rate could be a fraction of a percent. False.
**Step:** Statement III needs care with direction. A high failure rate is bad, so being near the top of the batch for failure rate means being near the bottom for reliability. Only about $5\%$ of chips fail more often, so this chip is among the least reliable. True.
**Step:** The answer is "I and III only", option 4. A high percentile is not automatically good: it depends on what is being measured.

---

:: id=percentiles-09 kp=percentiles d=1 section=percentiles-sec3
? Technician A's inspection score is at the $55$th percentile of their team. Technician B's score is at the $30$th percentile of a different team. Which statement best explains who stands higher relative to their own team?

1. B, because a lower percentile means a better position.
2. A, because a larger share of A's team scored at or below A than of B's team at or below B.
3. A, because A's raw score of $55$ is higher than B's raw score of $30$.
4. They stand equally, because both are below the $75$th percentile.
5. Nobody can say, because the teams are different.

**Correct:** 2

**Solution:**
**Step:** Recall the meaning of a percentile: the $p$th percentile has about $p\%$ of its group at or below it, so it measures position within the group.
**Step:** A is at or above about $55\%$ of their team, and B is at or above about $30\%$ of theirs. Since $55 > 30$, A stands higher relative to their own team, which is option 2.
**Step:** Option 3 reads the percentiles as raw scores, which they are not. Option 5 is wrong because comparing position within each group is exactly what percentiles allow, even when the groups differ.

---

:: id=percentiles-10 kp=percentiles d=2 section=percentiles-sec3
? Operator P's output is at the $80$th percentile of one shift. Operator Q's output is at the $72$nd percentile of a different shift. Which statements are true?

I. P stands higher relative to their own shift than Q does relative to theirs.

II. P's raw output must be greater than Q's.

III. The comparison is based on position within each shift.

1. I only
2. II only
3. I and III only
4. II and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** Recall the meaning of a percentile: the $p$th percentile has about $p\%$ of its group at or below it, so it measures position within the group.
**Step:** Statement I: P is at or above about $80\%$ of their shift and Q about $72\%$ of theirs. $80 > 72$, so P stands higher within their own group. True.
**Step:** Statement II: the shifts are different groups, perhaps on different machines, so positions say nothing about which raw output is bigger. False.
**Step:** Statement III is what a percentile compares. True. The answer is "I and III only".

---

:: id=percentiles-11 kp=percentiles d=3 section=percentiles-sec3
? Inspector R's accuracy is at the $64$th percentile of Plant 1. Inspector S's accuracy is at the $64$th percentile of Plant 2. Which statements are true?

I. R and S stand equally high relative to their own plants.

II. R and S have the same raw accuracy.

III. Each is at or above about $64\%$ of the inspectors in their own plant.

1. I only
2. II only
3. I and III only
4. II and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** Recall the meaning of a percentile: the $p$th percentile has about $p\%$ of its group at or below it, so it measures position within the group.
**Step:** Statement III is the definition applied to each inspector: each is at or above about $64\%$ of their own plant. True.
**Step:** Statement I follows: the same percentile means the same relative position, so they stand equally high within their groups. True.
**Step:** Statement II is false. The two plants are different groups, so equal positions do not mean equal raw accuracy. Plant 2's inspectors might all be more accurate than Plant 1's, for example.
**Step:** The answer is "I and III only", option 3.

---

:: id=percentiles-12 kp=percentiles d=4 section=percentiles-sec3
? Two students in the same class sat the same exam. U's score is at the $45$th percentile of the class, and V's score is at the $70$th percentile of the class. Which statements are true?

I. V's raw score is at least as high as U's raw score.

II. U scored at or above about $45\%$ of the class.

III. V answered $70\%$ of the questions correctly.

1. I only
2. II only
3. I and II only
4. II and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** Recall the meaning of a percentile: the $p$th percentile has about $p\%$ of its group at or below it, so it measures position within the group.
**Step:** Statement I: this time both students are in the same group, so their positions can be compared as raw scores. A higher position in the same ordered list cannot belong to a lower score. So V's score is at least as high as U's. True.
**Step:** Statement II is the definition of the $45$th percentile applied to U. True.
**Step:** Statement III treats a percentile as a score. The $70$th percentile says about $70\%$ of the class scored at or below V, not how many questions V got right. False.
**Step:** The answer is "I and II only", option 3. The warning about raw values applies to different groups; within one group, a higher percentile does mean a higher value.

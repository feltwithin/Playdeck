---
topic: percentiles
title: Locating Data Values With Percentiles
order: 36
kps:
  - key: percentiles
    title: Percentiles and percentile rank
    from: [quartiles-and-iqr]
    prerequisites: [range-and-iqr/quartiles-and-iqr]
---

# Lesson: full
:: id=percentiles-lesson minutes=25 title="Locating Data Values With Percentiles"

## Percentiles and percentile rank
:: role=tutorial kp=percentiles

Quartiles mark the $25\%$, $50\%$ and $75\%$ points of the data. A **percentile** is the same idea for any percentage. The $p$th percentile is a value with about $p\%$ of the data at or below it and the other $(100 - p)\%$ above it. The quartiles are roughly the $25$th, $50$th and $75$th percentiles.

Going the other way, the **percentile rank** of a value tells you what percentage of the data is at or below it:

$$\text{percentile rank} = \frac{\text{number of observations at or below the value}}{n} \times 100\%.$$

For the ordered data $2, 4, 4, 5, 7, 9, 9, 13, 15, 18$, take the value $9$. Seven observations ($2, 4, 4, 5, 7, 9, 9$) are at or below it, both $9$'s included, so its percentile rank is $\dfrac{7}{10} = 70\%$.

**A percentile is a position, not a score.** A student at the $80$th percentile did not get $80\%$ of the questions right. They scored at or above about $80\%$ of the group, whatever the marks were.

Because a percentile is measured against a value's own group, it lets you compare standing across groups, even when the raw numbers can't be compared. It tells you *who is higher within their own group*, and nothing about whose raw value is bigger.

---

## Example: percentile rank
:: role=example kp=percentiles id=percentiles-sec1

A batch contains $50$ chips. One chip's leakage current is greater than or equal to that of $35$ chips, counting itself. What is its percentile rank?

**Count.** The number at or below the chip is $35$ (itself included), out of $n = 50$.

**Divide.**

$$\frac{35}{50} = 0.70 = 70\%.$$

**The percentile rank is $70\%$.** The chip is at the $70$th percentile: about $70\%$ of the batch leaks the same or less, and about $30\%$ leaks more.

---

:: role=check kp=percentiles id=quartiles-and-iqr-lesson-check-7
? Consider the ordered data set

$$3, \quad 5, \quad 5, \quad 8, \quad 10, \quad 12, \quad 12, \quad 15, \quad 18, \quad 20.$$

Find the percentile rank of the value $15$, as a whole-number percentage.

**Answer:** 80

**Solution:**
**Step:** Recall $\text{percentile rank} = \dfrac{\text{number at or below the value}}{n} \times 100\%$. Count the values at or below $15$. Everything up to and including $15$ counts, and repeated values count every time: $3, 5, 5, 8, 10, 12, 12, 15$ is $8$ values.
**Step:** The data set has $n = 10$ values, so the percentile rank is $\dfrac{8}{10} = 80\%$.

---

:: role=check kp=percentiles id=quartiles-and-iqr-lesson-check-7b
? In a lot of $40$ sensors, one sensor's drift is greater than or equal to that of $26$ sensors, itself included. Find its percentile rank, as a whole-number percentage.

**Answer:** 65

**Solution:**
**Step:** Recall $\text{percentile rank} = \dfrac{\text{number at or below the value}}{n} \times 100\%$. The count at or below the sensor is $26$ out of $n = 40$. Then $\dfrac{26}{40} = 0.65$, so the percentile rank is $65\%$.

---

## Example: what a percentile means
:: role=example kp=percentiles id=percentiles-sec2

An engineer reports that one unit's output noise is at the $85$th percentile for its batch. Which statements are true?

I. About $85\%$ of the units in the batch have noise at or below this unit's.

II. About $15\%$ of the units in the batch are noisier than this unit.

III. This unit is quieter than the average unit in the batch.

**Use the definition.** The $85$th percentile means about $85\%$ of the batch is at or below this unit, so about $100\% - 85\% = 15\%$ is above it.

**Statement I** is true: it is the definition word for word.

**Statement II** is true: the remaining $15\%$ have more noise.

**Statement III** is false. A unit noisier than most of the batch is not quieter than the typical one.

**Answer: I and II only.**

---

:: role=check kp=percentiles id=quartiles-and-iqr-lesson-check-8
? A wafer's yield is at the $30$th percentile of its lot. Which statement best interprets this?

1. The wafer's yield is $30\%$.
2. About $30\%$ of the lot has a yield at or below this wafer's.
3. About $30\%$ of the lot has a yield above this wafer's.
4. About $70\%$ of the lot has a yield at or below this wafer's.
5. The wafer passed $30\%$ of its tests.

**Correct:** 2

**Solution:**
**Step:** Recall that the $p$th percentile has about $p\%$ of the data at or below it and about $(100 - p)\%$ above it. The $p$th percentile means about $p\%$ of the data is at or below the value. Here $p = 30$, so about $30\%$ of the lot has a yield no higher than this wafer's. Option 2 says that. Options 1 and 5 confuse the percentile with a score, option 3 reverses the direction, and option 4 uses the wrong percentage.

---

:: role=check kp=percentiles id=quartiles-and-iqr-lesson-check-8b
? A sensor's response time is at the $10$th percentile of its lot. Which statements are true?

I. About $10\%$ of the lot responded in the same time or faster.

II. About $90\%$ of the lot responded more slowly.

III. This sensor responded more slowly than most of the lot.

1. I only
2. I and II only
3. II and III only
4. I and III only
5. I, II and III

**Correct:** 2

**Solution:**
**Step:** Recall that the $p$th percentile has about $p\%$ of the data at or below it and about $(100 - p)\%$ above it. Statement I is the definition of the $10$th percentile: about $10\%$ of the data is at or below this value. Shorter response times are faster, so those are the same or faster.
**Step:** Statement II follows: if $10\%$ are at or below, the other $100\% - 10\% = 90\%$ are above, so they responded more slowly.
**Step:** Statement III is false. Nine in ten sensors were slower than this one, so it is among the fastest. The correct choice is "I and II only".

---

## Example: comparing standing across groups
:: role=example kp=percentiles id=percentiles-sec3

Dana's solder-joint strength is at the $72$nd percentile of her batch. Raj's, on a different product, is at the $88$th percentile of his batch. Who stands higher relative to their own group?

**What the numbers say.** Dana's joint is as strong as or stronger than about $72\%$ of her batch. Raj's is as strong as or stronger than about $88\%$ of his.

**Compare.** $88\% > 72\%$, so Raj beat a larger share of his group.

**Raj stands higher relative to his group.** What we cannot say is that Raj's joint is stronger in newtons. The two batches may be different products, so the raw strengths aren't comparable. The percentiles compare *positions within each group*, not values.

---

:: role=check kp=percentiles id=quartiles-and-iqr-lesson-check-9
? Wafer A has a yield at the $35$th percentile of its lot. Wafer B has a yield at the $60$th percentile of a different lot. Which statement best explains who stands higher relative to their own lot?

1. A, because $35$ is lower and a lower percentile is better.
2. B, because its percentile is higher: a larger share of its lot has a yield at or below it.
3. B, because its raw yield is $60\%$, higher than A's $35\%$.
4. They are equal, because both are below the $75$th percentile.
5. Nobody can say, because the lots are different.

**Correct:** 2

**Solution:**
**Step:** Recall that the $p$th percentile has about $p\%$ of the data at or below it, measured within a group. Percentiles are measured within each wafer's own lot, so they are directly comparable. B is at the $60$th percentile, so about $60\%$ of its lot is at or below it, against only about $35\%$ for A. B stands higher.
**Step:** Option 3 treats a percentile as a raw score, which it is not. Option 5 is wrong because comparing position within the group is exactly what percentiles are for.

---

:: role=check kp=percentiles id=quartiles-and-iqr-lesson-check-9b
? Engineer P's certification score is at the $45$th percentile of one training cohort. Engineer Q's score is at the $25$th percentile of a different cohort. Which statements are true?

I. P stands higher relative to their own cohort than Q does to theirs.

II. Q's raw score must be lower than P's raw score.

III. The comparison is based on position within each group.

1. I only
2. I and III only
3. II and III only
4. I, II and III
5. III only

**Correct:** 2

**Solution:**
**Step:** Recall that the $p$th percentile has about $p\%$ of the data at or below it, measured within a group. Statement I: P's percentile ($45$) is higher than Q's ($25$), so P scored at or above a larger share of their own cohort than Q did. In position terms P is higher in their group. True.
**Step:** Statement II is false: the cohorts are different, so percentiles say nothing about which raw score is bigger. Q's raw score could even be the higher one.
**Step:** Statement III is true: that is what a percentile compares. The answer is "I and III only".

---

# Lesson: recap
:: id=percentiles-recap minutes=3 title="Percentiles: recap"

## Percentiles
:: role=tutorial kp=percentiles

The $p$th percentile has about $p\%$ of the data at or below it and about $(100 - p)\%$ above it. A value's percentile rank is $\dfrac{\text{number at or below it}}{n}\times 100\%$, counting the value itself and every repeat. A percentile is a position within a group, not a score, so it compares standing across groups but says nothing about whose raw value is bigger.

---

## Example: percentile rank
:: role=example kp=percentiles

Out of $25$ parts, one part's length is greater than or equal to that of $20$ parts, itself included. Its percentile rank is $\tfrac{20}{25} = 80\%$: about $80\%$ of the parts are the same length or shorter, and about $20\%$ are longer.

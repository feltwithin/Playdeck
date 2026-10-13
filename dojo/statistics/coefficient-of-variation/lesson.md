---
topic: coefficient-of-variation
title: The Coefficient of Variation
order: 44
kps:
  - key: coefficient-of-variation
    title: The coefficient of variation
    prerequisites: [mean-and-variance/sample-variance]
---

# Lesson: full
:: id=coefficient-of-variation-lesson minutes=15 title="The Coefficient of Variation"

## The coefficient of variation
:: role=tutorial kp=coefficient-of-variation

A standard deviation of $2$ mV is large for a signal whose mean is $20$ mV and tiny for one whose mean is $2000$ mV. The standard deviation alone doesn't tell you whether the spread is large; you have to compare it with the size of the measurements.

The **coefficient of variation** does that. It is the standard deviation as a fraction of the mean, usually written as a percentage:

$$\text{CV} = \frac{s}{\bar{x}} \times 100\%.$$

Because $s$ and $\bar{x}$ are in the same units, the units cancel, so the CV is a pure number. That makes it the right tool for comparing the variability of two things measured on different scales or in different units.

It makes sense only when the mean is positive and the data are measured from a true zero (lengths, voltages, times), not temperatures in degrees Celsius, where zero is arbitrary. Where it applies, a **smaller CV means more consistent measurements relative to their size.**

---

## Example: computing the CV
:: role=example kp=coefficient-of-variation id=coefficient-of-variation-sec1

A batch of resistors has $\bar{x} = 48\ \Omega$ and $s = 3.6\ \Omega$. Find the coefficient of variation.

**Set up.** $\text{CV} = \dfrac{s}{\bar{x}} \times 100\%$.

**Substitute.**

$$\text{CV} = \frac{3.6}{48} \times 100\% = 0.075 \times 100\% = 7.5\%.$$

**Interpret.** The standard deviation is $7.5\%$ of the mean. The ohms cancel, so the answer has no unit.

---

:: role=check kp=coefficient-of-variation id=coefficient-of-variation-lesson-check-1
? A sample has mean $250$ and standard deviation $20$. Find the coefficient of variation, as a percentage.

**Answer:** 8

**Solution:**
**Step:** Recall the coefficient of variation $\text{CV} = \dfrac{s}{\bar{x}} \times 100\%$. Here $\text{CV} = \dfrac{20}{250} \times 100\% = 0.08 \times 100\% = 8\%$.

---

:: role=check kp=coefficient-of-variation id=coefficient-of-variation-lesson-check-1b
? A sample has mean $0.8$ A and standard deviation $0.06$ A. Find the coefficient of variation, as a percentage.

**Answer:** 7.5

**Solution:**
**Step:** Recall the coefficient of variation $\text{CV} = \dfrac{s}{\bar{x}} \times 100\%$. Here $\text{CV} = \dfrac{0.06}{0.8} \times 100\% = 0.075 \times 100\% = 7.5\%$. The amperes cancel.

---

## Example: comparing two processes
:: role=example kp=coefficient-of-variation id=coefficient-of-variation-sec2

Sensor A reads with $\bar{x} = 20$ mV and $s = 2$ mV. Sensor B reads with $\bar{x} = 200$ mV and $s = 10$ mV. Which is more consistent relative to the size of its readings?

**Compute each CV.**

$$\text{CV}_A = \frac{2}{20} \times 100\% = 10\%, \qquad \text{CV}_B = \frac{10}{200} \times 100\% = 5\%.$$

**Compare.** Sensor B has the larger standard deviation ($10$ against $2$), but a smaller CV. Its spread is only $5\%$ of its typical reading, whereas A's is $10\%$.

**Conclusion.** Relative to the size of the readings, **sensor B is more consistent.** Comparing the raw standard deviations would have given the opposite verdict.

---

:: role=check kp=coefficient-of-variation id=coefficient-of-variation-lesson-check-2
? Line A has $\bar{x} = 60$ and $s = 6$. Line B has $\bar{x} = 15$ and $s = 2$. Find the CV of each, as percentages, to one decimal place.

**Input:** $\text{CV}_A =$
**Answer:** 10
**Input:** $\text{CV}_B =$
**Answer:** 13.3
**Tolerance:** 0.05

**Solution:**
**Step:** Recall the coefficient of variation $\text{CV} = \dfrac{s}{\bar{x}} \times 100\%$, which compares spread with size. Here $\text{CV}_A = \dfrac{6}{60} \times 100\% = 10\%$ and $\text{CV}_B = \dfrac{2}{15} \times 100\% = 13.3\%$. Line A has the smaller CV, so it is the more consistent relative to its size, even though its standard deviation is bigger.

---

:: role=check kp=coefficient-of-variation id=coefficient-of-variation-lesson-check-2b
? Process A has variance $25$ and mean $50$. Process B has variance $9$ and mean $20$. Find the CV of each, as percentages.

**Input:** $\text{CV}_A =$
**Answer:** 10
**Input:** $\text{CV}_B =$
**Answer:** 15

**Solution:**
**Step:** Recall the coefficient of variation $\text{CV} = \dfrac{s}{\bar{x}} \times 100\%$, built from the standard deviation $s = \sqrt{s^2}$. The CV uses the standard deviation, not the variance, so take square roots first: $s_A = \sqrt{25} = 5$ and $s_B = \sqrt{9} = 3$. Then $\text{CV}_A = \dfrac{5}{50} \times 100\% = 10\%$ and $\text{CV}_B = \dfrac{3}{20} \times 100\% = 15\%$.

---

## Example: finding s from a CV
:: role=example kp=coefficient-of-variation id=coefficient-of-variation-sec3

A process has a mean of $85$ and a CV of $6\%$. Find the standard deviation.

**Rearrange.** From $\text{CV} = \dfrac{s}{\bar{x}} \times 100\%$ we get $s = \dfrac{\text{CV}}{100}\,\bar{x}$.

**Substitute.**

$$s = 0.06 \times 85 = 5.1.$$

**Check.** $\dfrac{5.1}{85} = 0.06$, which is $6\%$. ✓

---

:: role=check kp=coefficient-of-variation id=coefficient-of-variation-lesson-check-3
? A process has mean $140$ and CV $3\%$. Find the standard deviation.

**Answer:** 4.2

**Solution:**
**Step:** Recall $\text{CV} = \dfrac{s}{\bar{x}} \times 100\%$, rearranged for the standard deviation. So $s = \dfrac{\text{CV}}{100}\,\bar{x} = 0.03 \times 140 = 4.2$.

---

:: role=check kp=coefficient-of-variation id=coefficient-of-variation-lesson-check-3b
? A process has standard deviation $1.2$ and CV $4\%$. Find the mean.

**Answer:** 30

**Solution:**
**Step:** Recall the coefficient of variation $\text{CV} = \dfrac{s}{\bar{x}} \times 100\%$. Rearranging $\text{CV} = \dfrac{s}{\bar{x}} \times 100\%$ for the mean gives $\bar{x} = \dfrac{s}{\text{CV}/100} = \dfrac{1.2}{0.04} = 30$. Check: $\dfrac{1.2}{30} = 0.04 = 4\%$.

---

# Lesson: recap
:: id=coefficient-of-variation-recap minutes=3 title="The coefficient of variation: recap"

## The coefficient of variation
:: role=tutorial kp=coefficient-of-variation

$$\text{CV} = \frac{s}{\bar{x}} \times 100\%$$

The CV compares spread with size and has no units, so it is the right way to compare the consistency of things on different scales. Smaller CV means more consistent.

---

## Example: coefficient of variation
:: role=example kp=coefficient-of-variation

A mean of $40$ and standard deviation $2.8$ give $\text{CV} = \dfrac{2.8}{40} \times 100\% = 7\%$.
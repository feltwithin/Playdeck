:: id=coefficient-of-variation-01 kp=coefficient-of-variation d=1 section=coefficient-of-variation-sec1
? A sample has mean $\bar{x} = 50$ and standard deviation $s = 4$. Find the coefficient of variation, as a percentage.

**Answer:** 8

**Solution:**
**Step:** The coefficient of variation is the standard deviation as a fraction of the mean: $\text{CV} = \dfrac{s}{\bar{x}} \times 100\%$.
**Step:** Substitute: $\text{CV} = \dfrac{4}{50} \times 100\%$.
**Step:** $\dfrac{4}{50} = 0.08$, so $\text{CV} = 8\%$.

---

:: id=coefficient-of-variation-02 kp=coefficient-of-variation d=1 section=coefficient-of-variation-sec1
? A sensor's output has mean $200$ mV and standard deviation $15$ mV. Find the coefficient of variation, as a percentage.

**Answer:** 7.5

**Solution:**
**Step:** Use $\text{CV} = \dfrac{s}{\bar{x}} \times 100\%$ with $s = 15$ mV and $\bar{x} = 200$ mV.
**Step:** The millivolts cancel in the ratio: $\dfrac{15}{200} = 0.075$.
**Step:** $\text{CV} = 0.075 \times 100\% = 7.5\%$. The answer is a pure percentage, with no unit.

---

:: id=coefficient-of-variation-03 kp=coefficient-of-variation d=2 section=coefficient-of-variation-sec1
? A batch of shafts has a mean diameter of $12.5$ mm and a standard deviation of $0.5$ mm. Find the coefficient of variation, as a percentage.

**Answer:** 4

**Solution:**
**Step:** The coefficient of variation compares spread with size: $\text{CV} = \dfrac{s}{\bar{x}} \times 100\%$. Both numbers are in millimetres, so the units cancel in the ratio.
**Step:** Substitute $s = 0.5$ and $\bar{x} = 12.5$: $\text{CV} = \dfrac{0.5}{12.5} \times 100\%$.
**Step:** $\dfrac{0.5}{12.5} = 0.04$, so $\text{CV} = 4\%$: the typical shaft differs from the mean by about 4% of its diameter.

---

:: id=coefficient-of-variation-04 kp=coefficient-of-variation d=2 section=coefficient-of-variation-sec1
? A sample has mean $80$ and variance $36$. Find the coefficient of variation, as a percentage.

**Answer:** 7.5

**Solution:**
**Step:** Recall the coefficient of variation:
$$\text{CV} = \frac{s}{\bar{x}} \times 100\%,$$
where $s$ is the sample standard deviation and $\bar{x}$ the sample mean.
**Step:** The CV is defined with the standard deviation, not the variance, so convert first: $s = \sqrt{36} = 6$.
**Step:** $\text{CV} = \dfrac{s}{\bar{x}} \times 100\% = \dfrac{6}{80} \times 100\%$.
**Step:** $\dfrac{6}{80} = 0.075$, so $\text{CV} = 7.5\%$. Using the variance directly would have given the wrong answer, $\tfrac{36}{80} = 45\%$.

---

:: id=coefficient-of-variation-05 kp=coefficient-of-variation d=2 section=coefficient-of-variation-sec2
? Machine A produces parts with mean length $40$ mm and standard deviation $3$ mm. Machine B produces longer parts with mean $120$ mm and standard deviation $6$ mm. Find the coefficient of variation of each, as a percentage.

**Input:** $\text{CV}_A =$
**Answer:** 7.5
**Input:** $\text{CV}_B =$
**Answer:** 5

**Solution:**
**Step:** Compute each CV as $\dfrac{s}{\bar{x}} \times 100\%$. For machine A: $\dfrac{3}{40} \times 100\% = 7.5\%$.
**Step:** For machine B: $\dfrac{6}{120} \times 100\% = 5\%$.
**Step:** Machine B has the larger standard deviation but the smaller CV, so relative to the length of its parts it is the more consistent machine.

---

:: id=coefficient-of-variation-06 kp=coefficient-of-variation d=2 section=coefficient-of-variation-sec3
? A process has mean $160$ and coefficient of variation $2.5\%$. Find the standard deviation.

**Answer:** 4

**Solution:**
**Step:** Start from $\text{CV} = \dfrac{s}{\bar{x}} \times 100\%$ and solve for $s$: $s = \dfrac{\text{CV}}{100}\,\bar{x}$.
**Step:** Convert the percentage to a decimal before multiplying: $2.5\% = 0.025$.
**Step:** $s = 0.025 \times 160 = 4$. Check: $\dfrac{4}{160} = 0.025$, which is $2.5\%$. ✓

---

:: id=coefficient-of-variation-07 kp=coefficient-of-variation d=3 section=coefficient-of-variation-sec1
? Five thickness readings are

$$20, \quad 22, \quad 24, \quad 26, \quad 28.$$

Find the coefficient of variation, as a percentage to one decimal place.

**Answer:** 13.2
**Tolerance:** 0.05

**Solution:**
**Step:** Recall the coefficient of variation and the sample standard deviation:
$$\text{CV} = \frac{s}{\bar{x}} \times 100\%, \qquad s = \sqrt{\frac{\sum (x_i - \bar{x})^2}{n - 1}}.$$
**Step:** The CV needs the mean and the sample standard deviation, so compute those first. The mean is $\bar{x} = \dfrac{120}{5} = 24$.
**Step:** The deviations from $24$ are $-4, -2, 0, 2, 4$, with squares $16, 4, 0, 4, 16$, which add to $40$.
**Step:** Divide by $n - 1 = 4$: $s^2 = 10$, so $s = \sqrt{10} = 3.162$.
**Step:** $\text{CV} = \dfrac{3.162}{24} \times 100\% = 13.18\% \approx 13.2\%$.

---

:: id=coefficient-of-variation-08 kp=coefficient-of-variation d=3 section=coefficient-of-variation-sec3
? A process has standard deviation $0.8$ and coefficient of variation $5\%$. Find the mean.

**Answer:** 16

**Solution:**
**Step:** Start from $\text{CV} = \dfrac{s}{\bar{x}} \times 100\%$. The mean is the unknown, in the denominator, so solve for it: $\bar{x} = \dfrac{s}{\text{CV}/100}$.
**Step:** Convert the percentage to a decimal: $5\% = 0.05$.
**Step:** Substitute: $\bar{x} = \dfrac{0.8}{0.05} = 16$.
**Step:** Check by going forward: $\dfrac{0.8}{16} = 0.05 = 5\%$, which matches the given CV. ✓

---

:: id=coefficient-of-variation-09 kp=coefficient-of-variation d=3 section=coefficient-of-variation-sec2
? A set of lengths has mean $2.5$ cm and standard deviation $0.1$ cm. Converting to millimetres, the same lengths have mean $25$ mm and standard deviation $1$ mm. Find the coefficient of variation in each unit, as a percentage.

**Input:** In centimetres:
**Answer:** 4
**Input:** In millimetres:
**Answer:** 4

**Solution:**
**Step:** The CV is $\dfrac{s}{\bar{x}} \times 100\%$ in either unit, as long as the mean and standard deviation use the same unit.
**Step:** In centimetres, $\text{CV} = \dfrac{0.1}{2.5} \times 100\% = 4\%$.
**Step:** In millimetres, $\text{CV} = \dfrac{1}{25} \times 100\% = 4\%$.
**Step:** The two answers agree. Changing units multiplies both the mean and the standard deviation by the same factor ($10$ here), so the factor cancels in the ratio. This is why the CV can compare quantities measured in different units.

---

:: id=coefficient-of-variation-10 kp=coefficient-of-variation d=3 section=coefficient-of-variation-sec2
? Process A has variance $9$ and mean $30$. Process B has variance $4$ and mean $10$. Find the coefficient of variation of each, as a percentage.

**Input:** $\text{CV}_A =$
**Answer:** 10
**Input:** $\text{CV}_B =$
**Answer:** 20

**Solution:**
**Step:** Recall the coefficient of variation:
$$\text{CV} = \frac{s}{\bar{x}} \times 100\%,$$
where $s$ is the standard deviation and $\bar{x}$ the mean. A smaller CV means less spread relative to the size of the data.
**Step:** The CV uses the standard deviation, so take square roots of the variances: $s_A = \sqrt{9} = 3$ and $s_B = \sqrt{4} = 2$.
**Step:** $\text{CV}_A = \dfrac{3}{30} \times 100\% = 10\%$.
**Step:** $\text{CV}_B = \dfrac{2}{10} \times 100\% = 20\%$.
**Step:** Process A has both the larger variance and the larger mean, but the smaller CV, so it is the more consistent of the two relative to its size.

---

:: id=coefficient-of-variation-11 kp=coefficient-of-variation d=4 section=coefficient-of-variation-sec1
? A sample of $n = 10$ observations has $\sum x_i = 250$ and $\sum x_i^2 = 6400$. Find the coefficient of variation, as a percentage to one decimal place.

**Answer:** 16.3
**Tolerance:** 0.05

**Solution:**
**Step:** Recall the coefficient of variation:
$$\text{CV} = \frac{s}{\bar{x}} \times 100\%,$$
where $s$ is the sample standard deviation and $\bar{x}$ the sample mean.
**Step:** We only have the summary sums, so compute the mean directly and the variance with the shortcut formula. The mean is $\bar{x} = \dfrac{250}{10} = 25$.
**Step:** The shortcut formula is $s^2 = \dfrac{\sum x_i^2 - (\sum x_i)^2/n}{n - 1}$. The correction term is $\dfrac{250^2}{10} = 6250$.
**Step:** The numerator is $6400 - 6250 = 150$, and dividing by $n - 1 = 9$ gives $s^2 = 16.67$, so $s = 4.082$.
**Step:** $\text{CV} = \dfrac{4.082}{25} \times 100\% = 16.33\% \approx 16.3\%$.

---

:: id=coefficient-of-variation-12 kp=coefficient-of-variation d=4 section=coefficient-of-variation-sec1
? Twenty-one parts are grouped by length deviation:

| class | $0 \le x < 20$ | $20 \le x < 40$ | $40 \le x < 60$ |
|---|---|---|---|
| frequency | 5 | 11 | 5 |

Using the class midpoints, estimate the coefficient of variation, as a percentage to one decimal place.

**Answer:** 47.1
**Tolerance:** 0.05

**Solution:**
**Step:** Recall the coefficient of variation, and the grouped-data estimates of the mean and variance, using class midpoints $m_i$ and frequencies $f_i$:
$$\text{CV} = \frac{s}{\bar{x}} \times 100\%, \qquad \bar{x} = \frac{\sum f_i m_i}{n}, \qquad s^2 = \frac{\sum f_i (m_i - \bar{x})^2}{n - 1}.$$
**Step:** The CV needs $\bar{x}$ and $s$, and both can be estimated from the grouped table using class midpoints $10, 30, 50$.
**Step:** The estimated mean is $\dfrac{5 \cdot 10 + 11 \cdot 30 + 5 \cdot 50}{21} = \dfrac{630}{21} = 30$.
**Step:** The deviations from $30$ are $-20, 0, 20$, so $\sum f_i (m_i - \bar{x})^2 = 5 \cdot 400 + 0 + 5 \cdot 400 = 4000$. Then $s^2 \approx \dfrac{4000}{20} = 200$ and $s \approx 14.14$.
**Step:** $\text{CV} \approx \dfrac{14.14}{30} \times 100\% = 47.1\%$.

---

:: id=coefficient-of-variation-13 kp=coefficient-of-variation d=4 section=coefficient-of-variation-sec2
? Gauge A reads with mean $500$ and standard deviation $20$. Gauge B reads with mean $5$ and standard deviation $0.3$. Find the coefficient of variation of each, as a percentage.

**Input:** $\text{CV}_A =$
**Answer:** 4
**Input:** $\text{CV}_B =$
**Answer:** 6

**Solution:**
**Step:** Recall the coefficient of variation:
$$\text{CV} = \frac{s}{\bar{x}} \times 100\%,$$
where $s$ is the standard deviation and $\bar{x}$ the mean.
**Step:** Each gauge's CV is its standard deviation divided by its own mean, times $100\%$.
**Step:** For gauge A: $\text{CV}_A = \dfrac{20}{500} \times 100\% = 4\%$.
**Step:** For gauge B: $\text{CV}_B = \dfrac{0.3}{5} \times 100\% = 6\%$.
**Step:** Gauge A has a standard deviation more than sixty times larger, which looks alarming, but its CV is the smaller one. Relative to the size of its readings, gauge A is the more consistent.

---

:: id=coefficient-of-variation-14 kp=coefficient-of-variation d=5 section=coefficient-of-variation-sec1
? A data set has mean $40$ and coefficient of variation $15\%$. Every value $x$ is converted by the rule $y = 2.5x + 10$. Find the coefficient of variation of the new values $y$, as a percentage to one decimal place.

**Answer:** 13.6
**Tolerance:** 0.05

**Solution:**
**Step:** Recall the coefficient of variation, and how a linear change $y = ax + b$ acts on the mean and standard deviation:
$$\text{CV} = \frac{s}{\bar{x}} \times 100\%, \qquad \bar{y} = a\bar{x} + b, \qquad s_y = |a|\, s_x.$$
**Step:** Find the original standard deviation: $s_x = 0.15 \times 40 = 6$.
**Step:** The mean transforms like the values: $\bar{y} = 2.5 \cdot 40 + 10 = 110$.
**Step:** The standard deviation is stretched by the factor $2.5$ but not changed by adding $10$, because shifting every value leaves the distances between them alone. So $s_y = 2.5 \cdot 6 = 15$.
**Step:** $\text{CV}_y = \dfrac{15}{110} \times 100\% = 13.6\%$.
**Step:** Compare with $15\%$. Multiplying alone would have kept the CV at $15\%$, but adding $10$ moved the mean without moving the spread, which lowered the CV. The CV is only unaffected by changes of scale, not by shifts.

---

:: id=coefficient-of-variation-15 kp=coefficient-of-variation d=4 section=coefficient-of-variation-sec3
? Process 1 has mean $80$ and coefficient of variation $5\%$. Process 2 has mean $20$. What standard deviation must process 2 have to match the coefficient of variation of process 1?

**Answer:** 1

**Solution:**
**Step:** Recall the coefficient of variation:
$$\text{CV} = \frac{s}{\bar{x}} \times 100\%,$$
where $s$ is the standard deviation and $\bar{x}$ the mean.
**Step:** Matching the CV means $\dfrac{s_2}{20} = \dfrac{s_1}{80} = 0.05$. We don't actually need $s_1$.
**Step:** Write process 2's condition: $\text{CV}_2 = \dfrac{s_2}{20} \times 100\% = 5\%$, so $\dfrac{s_2}{20} = 0.05$.
**Step:** Multiply both sides by the mean of $20$: $s_2 = 0.05 \times 20 = 1$.
**Step:** Check: $\dfrac{1}{20} = 0.05 = 5\%$. ✓ Process 1's standard deviation is $4$, four times larger, in line with its mean being four times larger.

---

:: id=coefficient-of-variation-16 kp=coefficient-of-variation d=5 section=coefficient-of-variation-sec1
? A sample of $n = 12$ observations has mean $60$ and $\sum (x_i - \bar{x})^2 = 1320$. Find the coefficient of variation, as a percentage to one decimal place.

**Answer:** 18.3
**Tolerance:** 0.05

**Solution:**
**Step:** Recall the sample variance and the coefficient of variation:
$$s^2 = \frac{\sum (x_i - \bar{x})^2}{n - 1}, \qquad \text{CV} = \frac{s}{\bar{x}} \times 100\%.$$
**Step:** The sum of squared deviations is the numerator of the sample variance, so we can go straight to $s^2$ without needing the individual values.
**Step:** Divide by $n - 1 = 11$: $s^2 = \dfrac{1320}{11} = 120$. Using $n = 12$ instead would be a mistake: this is a sample.
**Step:** $s = \sqrt{120} = 10.954$.
**Step:** $\text{CV} = \dfrac{10.954}{60} \times 100\% = 18.26\% \approx 18.3\%$.
**Step:** Sense check: $s$ is about $11$ and the mean is $60$, and $\tfrac{11}{60}$ is a little under $\tfrac{1}{5}$, so a CV in the high teens is right.

---

:: id=coefficient-of-variation-17 kp=coefficient-of-variation d=1 section=coefficient-of-variation-sec1
? A sample has mean $\bar{x} = 25$ and standard deviation $s = 2$. Find the coefficient of variation, as a percentage.

**Answer:** 8

**Solution:**
**Step:** The coefficient of variation compares the spread with the size of the values: $\text{CV} = \dfrac{s}{\bar{x}} \times 100\%$.
**Step:** Here $s = 2$ and $\bar{x} = 25$, so $\dfrac{s}{\bar{x}} = \dfrac{2}{25} = 0.08$.
**Step:** As a percentage, $\text{CV} = 0.08 \times 100\% = 8\%$: the standard deviation is $8\%$ of the mean.

---

:: id=coefficient-of-variation-18 kp=coefficient-of-variation d=2 section=coefficient-of-variation-sec3
? A filling machine has a mean fill of $45$ g and a coefficient of variation of $4\%$. Find the standard deviation of the fill, in grams.

**Answer:** 1.8

**Solution:**
**Step:** Rearrange $\text{CV} = \dfrac{s}{\bar{x}} \times 100\%$ to find $s$. As a decimal the CV is $0.04$, so $\dfrac{s}{\bar{x}} = 0.04$.
**Step:** Multiply both sides by the mean: $s = 0.04 \times \bar{x} = 0.04 \times 45$.
**Step:** So $s = 1.8$ g. Check: $\dfrac{1.8}{45} = 0.04$, which is $4\%$.

---

:: id=coefficient-of-variation-19 kp=coefficient-of-variation d=2 section=coefficient-of-variation-sec1
? A sample of bolt diameters has mean $0.5$ cm and variance $0.0004$ cm$^2$. Find the coefficient of variation, as a percentage.

**Answer:** 4

**Solution:**
**Step:** The CV uses the standard deviation, not the variance, so take the square root first: $s = \sqrt{0.0004} = 0.02$ cm.
**Step:** Then $\dfrac{s}{\bar{x}} = \dfrac{0.02}{0.5} = 0.04$. The units cancel, which is why the CV has no units.
**Step:** As a percentage, $\text{CV} = 0.04 \times 100\% = 4\%$. Using the variance by mistake would give $0.08\%$, far too small.

---

:: id=coefficient-of-variation-20 kp=coefficient-of-variation d=3 section=coefficient-of-variation-sec2
? Scale A weighs lorries with mean reading $250$ kg and standard deviation $10$ kg. Scale B weighs letters with mean reading $8$ g and standard deviation $0.4$ g. Find the coefficient of variation of each, as a percentage.

**Input:** $\text{CV}_A =$
**Answer:** 4
**Input:** $\text{CV}_B =$
**Answer:** 5

**Solution:**
**Step:** The scales measure very different sizes in different units, so the standard deviations cannot be compared directly. The CV puts both on the same footing.
**Step:** Scale A: $\text{CV}_A = \dfrac{10}{250} \times 100\% = 4\%$.
**Step:** Scale B: $\text{CV}_B = \dfrac{0.4}{8} \times 100\% = 5\%$.
**Step:** So scale A is relatively more consistent, even though its standard deviation of $10$ kg looks far larger than $0.4$ g.

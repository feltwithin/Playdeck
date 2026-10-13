:: id=sample-correlation-13 kp=sample-correlation d=1 section=sample-correlation-sec4
? The covariance of $x$ and $y$ is $\operatorname{Cov}(x, y) = -12$, and the standard deviations are $\sigma_x = 3$ and $\sigma_y = 8$. Find the correlation coefficient $r$.

**Answer:** -0.5

**Solution:**
**Step:** The covariance and both standard deviations are given, so use $r = \dfrac{\operatorname{Cov}(x, y)}{\sigma_x\,\sigma_y}$.
**Step:** Multiply the standard deviations in the denominator: $3 \cdot 8 = 24$.
**Step:** Divide: $r = \dfrac{-12}{24} = -0.5$.
**Step:** Check: the value is between $-1$ and $1$, and the negative sign tells us $y$ tends to fall as $x$ rises. Since $0.3 \le 0.5 \le 0.7$, the correlation is weak.

---

:: id=sample-correlation-14 kp=sample-correlation d=2 section=sample-correlation-sec4
? For a sample of metal plates, the covariance of thickness $x$ (in mm) and cracking load $y$ (in kN) is $\operatorname{Cov}(x, y) = -18.4$. The standard deviations are $\sigma_x = 4.6$ and $\sigma_y = 5$. Find $r$.

**Answer:** -0.8

**Solution:**
**Step:** Use the formula $r = \dfrac{\operatorname{Cov}(x, y)}{\sigma_x\,\sigma_y}$. The units (mm, kN) do not matter, because they cancel in the ratio and $r$ has no unit.
**Step:** The product of the standard deviations is $4.6 \cdot 5 = 23$.
**Step:** So $r = \dfrac{-18.4}{23} = -0.8$.
**Step:** Check: $|r| = 0.8 > 0.7$ and the sign is negative, so thicker plates go with a smaller cracking load, a strong negative correlation.

---

:: id=sample-correlation-15 kp=sample-correlation d=2 section=sample-correlation-sec5
? Four pairs of values have

| $x$ | 13 | 18 | 25 | 28 |
|---|---|---|---|---|
| $y$ | 20 | 13 | 15 | 52 |

with $\bar{x} = 21$, $\bar{y} = 25$, $\sigma_x \approx 5.874$ and $\sigma_y \approx 15.796$. Find $r$ to $2$ decimal places.

**Answer:** 0.61
**Tolerance:** 0.005

**Solution:**
**Step:** Recall the sample correlation coefficient, built from the covariance and the two standard deviations:
$$r = \frac{\operatorname{Cov}(x, y)}{\sigma_x\,\sigma_y}, \qquad \operatorname{Cov}(x, y) = \text{the average of } (x_i - \bar{x})(y_i - \bar{y}).$$
**Step:** We have the standard deviations, but not the covariance, so find that first. The covariance is the average product of the deviations from the means, $\operatorname{Cov}(x, y) = \dfrac{1}{n}\sum (x - \bar{x})(y - \bar{y})$, with $n = 4$.
**Step:** The deviations of $x$ are $-8, -3, 4, 7$ and the deviations of $y$ are $-5, -12, -10, 27$. The products are $40, 36, -40, 189$.
**Step:** Their sum is $40 + 36 - 40 + 189 = 225$, so $\operatorname{Cov}(x, y) = \dfrac{225}{4} = 56.25$.
**Step:** Divide by the standard deviations: $r = \dfrac{56.25}{5.874 \cdot 15.796} = \dfrac{56.25}{92.78} \approx 0.61$.
**Step:** The value is between $0.3$ and $0.7$, so the correlation is weak and positive. The single large value $52$ pulls the relationship, which is why the correlation is not stronger.

---

:: id=sample-correlation-16 kp=sample-correlation d=3 section=sample-correlation-sec5
? Five pairs of values have

| $x$ | 12 | 18 | 20 | 22 | 23 |
|---|---|---|---|---|---|
| $y$ | 39 | 46 | 52 | 45 | 43 |

with $\bar{x} = 19$, $\bar{y} = 45$, $\sigma_x \approx 3.899$ and $\sigma_y \approx 4.243$. Find $r$ to $2$ decimal places.

**Answer:** 0.48
**Tolerance:** 0.005

**Solution:**
**Step:** Recall the sample correlation coefficient, built from the covariance and the two standard deviations:
$$r = \frac{\operatorname{Cov}(x, y)}{\sigma_x\,\sigma_y}, \qquad \operatorname{Cov}(x, y) = \text{the average of } (x_i - \bar{x})(y_i - \bar{y}).$$
**Step:** The standard deviations are given, so what is missing is the covariance. It is the mean of the products of the deviations, $\operatorname{Cov}(x, y) = \dfrac{1}{n}\sum (x - \bar{x})(y - \bar{y})$ with $n = 5$.
**Step:** The deviations of $x$ are $-7, -1, 1, 3, 4$ and of $y$ are $-6, 1, 7, 0, -2$. The products are $42, -1, 7, 0, -8$.
**Step:** The sum is $42 - 1 + 7 + 0 - 8 = 40$, so $\operatorname{Cov}(x, y) = \dfrac{40}{5} = 8$.
**Step:** Now $r = \dfrac{8}{3.899 \cdot 4.243} = \dfrac{8}{16.54} \approx 0.48$.
**Step:** Since $0.3 \le 0.48 \le 0.7$, the correlation is weak and positive. A sanity check on the sign: the largest $y$ ($52$) is not at the largest $x$ ($23$), so the dots do not follow a tight line.

---

:: id=sample-correlation-17 kp=sample-correlation d=3 section=sample-correlation-sec5
? Five test runs gave

| $x$ | 10 | 12 | 15 | 17 | 21 |
|---|---|---|---|---|---|
| $y$ | 40 | 34 | 33 | 25 | 18 |

with $\bar{x} = 15$, $\bar{y} = 30$, $\sigma_x \approx 3.847$ and $\sigma_y \approx 7.668$. Find $r$ to $2$ decimal places.

**Answer:** -0.98
**Tolerance:** 0.005

**Solution:**
**Step:** Recall the sample correlation coefficient, built from the covariance and the two standard deviations:
$$r = \frac{\operatorname{Cov}(x, y)}{\sigma_x\,\sigma_y}, \qquad \operatorname{Cov}(x, y) = \text{the average of } (x_i - \bar{x})(y_i - \bar{y}).$$
**Step:** The covariance is the average product of deviations from the means. With $n = 5$, first write the deviations: $x - 15 = -5, -3, 0, 2, 6$ and $y - 30 = 10, 4, 3, -5, -12$.
**Step:** The products are $-50, -12, 0, -10, -72$, and their sum is $-144$. So $\operatorname{Cov}(x, y) = \dfrac{-144}{5} = -28.8$.
**Step:** Divide by the standard deviations: $r = \dfrac{-28.8}{3.847 \cdot 7.668} = \dfrac{-28.8}{29.50} \approx -0.98$.
**Step:** The sign is negative because $y$ falls as $x$ rises, and the size is close to $1$, so the correlation is strong and negative. Check the sign from the table: the largest $x$ ($21$) has the smallest $y$ ($18$).

---

:: id=sample-correlation-18 kp=sample-correlation d=1 section=sample-correlation-sec5
? For two data sets, $S_{xx} = 20$, $S_{xy} = -18$ and $S_{yy} = 36$. Find $r$ to $2$ decimal places.

**Answer:** -0.67
**Tolerance:** 0.005

**Solution:**
**Step:** The sums of squares are given, so use $r = \dfrac{S_{xy}}{\sqrt{S_{xx}\,S_{yy}}}$.
**Step:** The two sums in the root are multiplied together first: $S_{xx}\,S_{yy} = 20 \cdot 36 = 720$. Then the square root is $\sqrt{720} \approx 26.83$.
**Step:** Divide: $r = \dfrac{-18}{26.83} \approx -0.67$.
**Step:** The value is between $0.3$ and $0.7$ in size and negative, so the correlation is weak and negative.

---

:: id=sample-correlation-19 kp=sample-correlation d=2 section=sample-correlation-sec5
? For two data sets, $S_{xx} = 45$, $S_{xy} = 36$ and $S_{yy} = 40$. Find $r$ to $2$ decimal places.

**Answer:** 0.85
**Tolerance:** 0.005

**Solution:**
**Step:** Use $r = \dfrac{S_{xy}}{\sqrt{S_{xx}\,S_{yy}}}$. Take care that the square root covers the product of *both* sums in the denominator, not just one of them.
**Step:** The product is $45 \cdot 40 = 1800$, and $\sqrt{1800} \approx 42.43$.
**Step:** So $r = \dfrac{36}{42.43} \approx 0.85$.
**Step:** The value is above $0.7$ and positive, so the correlation is strong and positive. Check: $r$ must not exceed $1$, and since $S_{xy} = 36$ is smaller than the larger of the two sums, it fits.

---

:: id=sample-correlation-20 kp=sample-correlation d=3 section=sample-correlation-sec5
? For two data sets, $S_{xx} = 18.5$, $S_{xy} = -12.5$ and $S_{yy} = 24$. Find $r$ to $2$ decimal places.

**Answer:** -0.59
**Tolerance:** 0.005

**Solution:**
**Step:** The formula is $r = \dfrac{S_{xy}}{\sqrt{S_{xx}\,S_{yy}}}$, and all three sums are given. The numerator carries the sign, because the two sums of squares are never negative.
**Step:** Multiply the sums of squares: $18.5 \cdot 24 = 444$. The square root is $\sqrt{444} \approx 21.07$.
**Step:** Divide, keeping the minus sign: $r = \dfrac{-12.5}{21.07} \approx -0.59$.
**Step:** The size $0.59$ lies between $0.3$ and $0.7$, so the correlation is weak and negative.

---

:: id=sample-correlation-21 kp=sample-correlation d=2 section=sample-correlation-sec5
? Four pairs of readings have

| $x$ | 5 | 9 | 11 | 15 |
|---|---|---|---|---|
| $y$ | 17 | 25 | 19 | 27 |

with $\bar{x} = 10$ and $\bar{y} = 22$. Find $r$ to $2$ decimal places.

**Answer:** 0.74
**Tolerance:** 0.005

**Solution:**
**Step:** Use $r = \dfrac{S_{xy}}{\sqrt{S_{xx}\,S_{yy}}}$. First write the deviations from the means: $x - 10 = -5, -1, 1, 5$ and $y - 22 = -5, 3, -3, 5$.
**Step:** The cross-products are $25, -3, -3, 25$, so $S_{xy} = 44$.
**Step:** The squared deviations give $S_{xx} = 25 + 1 + 1 + 25 = 52$ and $S_{yy} = 25 + 9 + 9 + 25 = 68$.
**Step:** Now divide: $r = \dfrac{44}{\sqrt{52 \cdot 68}} = \dfrac{44}{\sqrt{3536}} \approx \dfrac{44}{59.46} \approx 0.74$.
**Step:** The value is just above $0.7$, so the correlation is strong and positive.

---

:: id=sample-correlation-22 kp=sample-correlation d=3 section=sample-correlation-sec5
? Five pairs of readings have

| $x$ | 11 | 19 | 22 | 23 | 25 |
|---|---|---|---|---|---|
| $y$ | 13 | 46 | 20 | 24 | 37 |

with $\bar{x} = 20$ and $\bar{y} = 28$. Find $r$ to $2$ decimal places.

**Answer:** 0.46
**Tolerance:** 0.005

**Solution:**
**Step:** Recall the sample correlation coefficient in terms of the sums of squares and products of deviations:
$$r = \frac{S_{xy}}{\sqrt{S_{xx}\,S_{yy}}}, \qquad S_{xy} = \sum (x_i - \bar{x})(y_i - \bar{y}), \quad S_{xx} = \sum (x_i - \bar{x})^2, \quad S_{yy} = \sum (y_i - \bar{y})^2.$$
**Step:** Start with the deviations from the means. For $x$ they are $-9, -1, 2, 3, 5$, and for $y$ they are $-15, 18, -8, -4, 9$.
**Step:** The cross-products are $135, -18, -16, -12, 45$, and their sum is $S_{xy} = 134$.
**Step:** The squares of the $x$ deviations are $81, 1, 4, 9, 25$, so $S_{xx} = 120$. The squares of the $y$ deviations are $225, 324, 64, 16, 81$, so $S_{yy} = 710$.
**Step:** Then $r = \dfrac{134}{\sqrt{120 \cdot 710}} = \dfrac{134}{\sqrt{85\,200}} \approx \dfrac{134}{291.9} \approx 0.46$.
**Step:** This is between $0.3$ and $0.7$, so the correlation is weak and positive. The dot at $(19, 46)$ is far above the others, which weakens the pattern.

---

:: id=sample-correlation-23 kp=sample-correlation d=4 section=sample-correlation-sec5
? Six pairs of readings have

| $x$ | 9 | 10 | 2 | 5 | 3 | 13 |
|---|---|---|---|---|---|---|
| $y$ | 27 | 18 | 30 | 36 | 32 | 19 |

with $\bar{x} = 7$ and $\bar{y} = 27$. Find $r$ to $2$ decimal places.

**Answer:** -0.82
**Tolerance:** 0.005

**Solution:**
**Step:** Recall the sample correlation coefficient in terms of the sums of squares and products of deviations:
$$r = \frac{S_{xy}}{\sqrt{S_{xx}\,S_{yy}}}, \qquad S_{xy} = \sum (x_i - \bar{x})(y_i - \bar{y}), \quad S_{xx} = \sum (x_i - \bar{x})^2, \quad S_{yy} = \sum (y_i - \bar{y})^2.$$
**Step:** There are six pairs, so take care to keep the pairs together as you work down the table. The deviations of $x$ are $2, 3, -5, -2, -4, 6$ and the deviations of $y$ are $0, -9, 3, 9, 5, -8$.
**Step:** The cross-products are $0, -27, -15, -18, -20, -48$, so $S_{xy} = -128$. Notice that the first pair contributes $0$ because its $y$ equals the mean.
**Step:** The sums of squares are $S_{xx} = 4 + 9 + 25 + 4 + 16 + 36 = 94$ and $S_{yy} = 0 + 81 + 9 + 81 + 25 + 64 = 260$.
**Step:** So $r = \dfrac{-128}{\sqrt{94 \cdot 260}} = \dfrac{-128}{\sqrt{24\,440}} \approx \dfrac{-128}{156.3} \approx -0.82$.
**Step:** The sign is negative (the largest $x$, $13$, has a small $y$, $19$) and $|r| > 0.7$, so the correlation is strong and negative.

---

:: id=sample-correlation-24 kp=sample-correlation d=3 section=sample-correlation-sec6
? Five pairs have $n = 5$ and

$$\sum x = 55, \quad \sum y = 75, \quad \sum x^2 = 655, \quad \sum y^2 = 1189, \quad \sum xy = 853.$$

Find $r$ to $2$ decimal places.

**Answer:** 0.49
**Tolerance:** 0.005

**Solution:**
**Step:** Recall the sample correlation coefficient and the shortcut forms of its sums:
$$r = \frac{S_{xy}}{\sqrt{S_{xx}\,S_{yy}}}, \qquad S_{xx} = \sum x^2 - \frac{(\sum x)^2}{n}, \quad S_{yy} = \sum y^2 - \frac{(\sum y)^2}{n}, \quad S_{xy} = \sum xy - \frac{(\sum x)(\sum y)}{n}.$$
**Step:** Only the raw sums are given, so use the shortcut forms $S_{xx} = \sum x^2 - \dfrac{(\sum x)^2}{n}$, $S_{yy} = \sum y^2 - \dfrac{(\sum y)^2}{n}$ and $S_{xy} = \sum xy - \dfrac{\sum x \sum y}{n}$.
**Step:** $S_{xx} = 655 - \dfrac{55^2}{5} = 655 - 605 = 50$ and $S_{yy} = 1189 - \dfrac{75^2}{5} = 1189 - 1125 = 64$.
**Step:** $S_{xy} = 853 - \dfrac{55 \cdot 75}{5} = 853 - 825 = 28$.
**Step:** Then $r = \dfrac{28}{\sqrt{50 \cdot 64}} = \dfrac{28}{\sqrt{3200}} \approx \dfrac{28}{56.57} \approx 0.49$, a weak positive correlation.
**Step:** A check on the $S$ values: they must never be negative for $S_{xx}$ and $S_{yy}$, since they are sums of squares. Both came out positive.

---

:: id=sample-correlation-25 kp=sample-correlation d=4 section=sample-correlation-sec6
? Six pairs have $n = 6$ and

$$\sum x = 28, \quad \sum y = 90, \quad \sum x^2 = 176, \quad \sum y^2 = 1496, \quad \sum xy = 340.$$

Find $r$ to $2$ decimal places.

**Answer:** -0.98
**Tolerance:** 0.005

**Solution:**
**Step:** Recall the sample correlation coefficient and the shortcut forms of its sums:
$$r = \frac{S_{xy}}{\sqrt{S_{xx}\,S_{yy}}}, \qquad S_{xx} = \sum x^2 - \frac{(\sum x)^2}{n}, \quad S_{yy} = \sum y^2 - \frac{(\sum y)^2}{n}, \quad S_{xy} = \sum xy - \frac{(\sum x)(\sum y)}{n}.$$
**Step:** The data are summarised by raw sums, so use the shortcut forms. Keep full precision until the end, because $\dfrac{28^2}{6}$ is not a whole number.
**Step:** $S_{xx} = 176 - \dfrac{28^2}{6} = 176 - \dfrac{784}{6} \approx 176 - 130.667 = 45.333$.
**Step:** $S_{yy} = 1496 - \dfrac{90^2}{6} = 1496 - 1350 = 146$.
**Step:** $S_{xy} = 340 - \dfrac{28 \cdot 90}{6} = 340 - 420 = -80$.
**Step:** So $r = \dfrac{-80}{\sqrt{45.333 \cdot 146}} = \dfrac{-80}{\sqrt{6618.7}} \approx \dfrac{-80}{81.36} \approx -0.98$, a strong negative correlation.
**Step:** The sign agrees with the negative $S_{xy}$, and $|r| < 1$ as it must be.

---

:: id=sample-correlation-26 kp=sample-correlation d=2 section=sample-correlation-sec7
? A teacher compares $x$, a student's coursework mark, with $y$, the same student's exam mark. The covariance is $\operatorname{Cov}(x, y) = 36$, and the standard deviations are $\sigma_x = 4$ and $\sigma_y = 10$.

Which statements are true?

I. $r \approx 0.9$.

II. There is a strong positive correlation between $x$ and $y$.

III. There is a weak positive correlation between $x$ and $y$.

*Hint: $|r| > 0.7$ is strong and $0.3 \le |r| \le 0.7$ is weak.*

1. I only
2. II only
3. III only
4. I and III only
5. I and II only

**Correct:** 5

**Solution:**
**Step:** We have the covariance and both standard deviations, so first compute $r$ with $r = \dfrac{\operatorname{Cov}(x, y)}{\sigma_x\,\sigma_y} = \dfrac{36}{4 \cdot 10} = \dfrac{36}{40} = 0.9$.
**Step:** Statement I says $r \approx 0.9$. This matches our value. True.
**Step:** Statement II: $r = 0.9 > 0.7$ and it is positive, so the correlation is strong and positive. True.
**Step:** Statement III: weak would need $r$ between $0.3$ and $0.7$, but $0.9$ is outside that range. False.
**Step:** The true statements are I and II, option 5.

---

:: id=sample-correlation-27 kp=sample-correlation d=3 section=sample-correlation-sec7
? A factory records the testing time $x$ (in hours) and the number of faults found $y$ for four boards:

| $x$ | 6 | 10 | 14 | 18 |
|---|---|---|---|---|
| $y$ | 30 | 11 | 37 | 46 |

The means are $\bar{x} = 12$ and $\bar{y} = 31$. Which statements are true?

I. $r \approx 0.46$.

II. There is a strong positive correlation between $x$ and $y$.

III. There is a weak positive correlation between $x$ and $y$.

*Hint: $|r| > 0.7$ is strong and $0.3 \le |r| \le 0.7$ is weak.*

1. I and II only
2. II only
3. III only
4. I and III only
5. None of the statements are true

**Correct:** 3

**Solution:**
**Step:** Recall the sample correlation coefficient, and how to read its value:
$$r = \frac{S_{xy}}{\sqrt{S_{xx}\,S_{yy}}}, \qquad -1 \le r \le 1,$$
where $r$ near $1$ is a strong positive linear trend, near $-1$ a strong negative one, and near $0$ no linear trend.
**Step:** To judge any of the statements we need $r$. Write the deviations: $x - 12 = -6, -2, 2, 6$ and $y - 31 = -1, -20, 6, 15$.
**Step:** The cross-products are $6, 40, 12, 90$, so $S_{xy} = 148$. The sums of squares are $S_{xx} = 36 + 4 + 4 + 36 = 80$ and $S_{yy} = 1 + 400 + 36 + 225 = 662$.
**Step:** Then $r = \dfrac{148}{\sqrt{80 \cdot 662}} = \dfrac{148}{\sqrt{52\,960}} \approx \dfrac{148}{230.1} \approx 0.64$.
**Step:** Statement I says $r \approx 0.46$, which does not match $0.64$. False. Statement II says strong, but $0.64$ is not above $0.7$. False. Statement III says weak and positive, which fits $0.3 \le 0.64 \le 0.7$. True.
**Step:** Only III is true, which is option 3.

---

:: id=sample-correlation-28 kp=sample-correlation d=4 section=sample-correlation-sec7
? For a set of capacitors, the covariance of the test temperature $x$ and the capacitance error $y$ is $\operatorname{Cov}(x, y) = -16$. The standard deviations are $\sigma_x = 4$ and $\sigma_y = 5$.

Which statements are true?

I. $r \approx -0.08$.

II. There is a strong negative correlation between $x$ and $y$.

III. There is a weak negative correlation between $x$ and $y$.

*Hint: $|r| > 0.7$ is strong and $0.3 \le |r| \le 0.7$ is weak.*

1. I only
2. III only
3. I and II only
4. II and III only
5. II only

**Correct:** 5

**Solution:**
**Step:** First find $r$ using $r = \dfrac{\operatorname{Cov}(x, y)}{\sigma_x\,\sigma_y}$. The product of the standard deviations is $4 \cdot 5 = 20$, so $r = \dfrac{-16}{20} = -0.8$.
**Step:** Statement I claims $r \approx -0.08$. That looks like the correct digits with the decimal point in the wrong place. The actual value is $-0.8$, so the statement is false.
**Step:** Statement II: $|r| = 0.8 > 0.7$ and the sign is negative, so the correlation is strong and negative. True.
**Step:** Statement III: $0.8$ is not between $0.3$ and $0.7$, so the correlation is not weak. False.
**Step:** Only II is true, which is option 5.

---

:: id=sample-correlation-29 kp=sample-correlation d=2 section=sample-correlation-sec4
? For a sample of pumps, the covariance of motor speed $x$ and flow rate $y$ is $\operatorname{Cov}(x, y) = 7.2$. The standard deviations are $\sigma_x = 2$ and $\sigma_y = 6$. Find $r$.

**Answer:** 0.6

**Solution:**
**Step:** The covariance and both standard deviations are given, so use $r = \dfrac{\operatorname{Cov}(x, y)}{\sigma_x\,\sigma_y}$.
**Step:** Multiply the standard deviations for the denominator: $2 \cdot 6 = 12$.
**Step:** Divide: $r = \dfrac{7.2}{12} = 0.6$.
**Step:** Check: $0.6$ lies between $-1$ and $1$. It is positive, so faster motors go with a higher flow, and since $0.3 \le 0.6 \le 0.7$ the correlation is weak.

---

:: id=sample-correlation-30 kp=sample-correlation d=3 section=sample-correlation-sec5
? Five test runs gave these pairs:

| $x$ | 2 | 4 | 6 | 8 | 10 |
|---|---|---|---|---|---|
| $y$ | 5 | 9 | 8 | 14 | 14 |

The means are $\bar{x} = 6$ and $\bar{y} = 10$. Find $r$ to $2$ decimal places.

**Answer:** 0.92
**Tolerance:** 0.005

**Solution:**
**Step:** Recall the sample correlation coefficient from the sums of squares: $r = \dfrac{S_{xy}}{\sqrt{S_{xx}\,S_{yy}}}$, with $S_{xx} = \sum (x_i - \bar{x})^2$, $S_{yy} = \sum (y_i - \bar{y})^2$ and $S_{xy} = \sum (x_i - \bar{x})(y_i - \bar{y})$.
**Step:** Write the deviations from the means. For $x$: $2 - 6 = -4$, then $-2, 0, 2, 4$. For $y$: $5 - 10 = -5$, then $-1, -2, 4, 4$.
**Step:** Multiply the deviations pair by pair: $(-4)(-5) = 20$, $(-2)(-1) = 2$, $0 \cdot (-2) = 0$, $2 \cdot 4 = 8$ and $4 \cdot 4 = 16$. They add to $S_{xy} = 46$.
**Step:** Square and add each set of deviations: $S_{xx} = 16 + 4 + 0 + 4 + 16 = 40$ and $S_{yy} = 25 + 1 + 4 + 16 + 16 = 62$.
**Step:** Then $r = \dfrac{46}{\sqrt{40 \cdot 62}} = \dfrac{46}{\sqrt{2480}} \approx \dfrac{46}{49.80} \approx 0.92$, a strong positive correlation, which fits the table: $y$ climbs as $x$ climbs, with one small dip.

---

:: id=sample-correlation-31 kp=sample-correlation d=4 section=sample-correlation-sec6
? Six pairs have $n = 6$ and

$$\sum x = 21, \quad \sum y = 50, \quad \sum x^2 = 91, \quad \sum y^2 = 480, \quad \sum xy = 200.$$

Find $r$ to $2$ decimal places.

**Answer:** 0.75
**Tolerance:** 0.005

**Solution:**
**Step:** Recall the sample correlation coefficient and the shortcut forms of its sums:
$$r = \frac{S_{xy}}{\sqrt{S_{xx}\,S_{yy}}}, \qquad S_{xx} = \sum x^2 - \frac{(\sum x)^2}{n}, \quad S_{yy} = \sum y^2 - \frac{(\sum y)^2}{n}, \quad S_{xy} = \sum xy - \frac{(\sum x)(\sum y)}{n}.$$
**Step:** Only raw sums are given, so use the shortcut forms. The means $\dfrac{21}{6} = 3.5$ and $\dfrac{50}{6} \approx 8.33$ are untidy, which is exactly when the shortcut saves work. Keep full precision until the last step.
**Step:** $S_{xx} = 91 - \dfrac{21^2}{6} = 91 - \dfrac{441}{6} = 91 - 73.5 = 17.5$.
**Step:** $S_{yy} = 480 - \dfrac{50^2}{6} = 480 - \dfrac{2500}{6} \approx 480 - 416.667 = 63.333$.
**Step:** $S_{xy} = 200 - \dfrac{21 \cdot 50}{6} = 200 - \dfrac{1050}{6} = 200 - 175 = 25$.
**Step:** So $r = \dfrac{25}{\sqrt{17.5 \cdot 63.333}} = \dfrac{25}{\sqrt{1108.33}} \approx \dfrac{25}{33.29} \approx 0.75$. That is just above $0.7$, so it is a strong positive correlation.

---

:: id=sample-correlation-32 kp=sample-correlation d=4 section=sample-correlation-sec7
? A lab records the age $x$ (in years) of four batteries and their remaining charge $y$ (in amp-hours):

| $x$ | 1 | 3 | 5 | 7 |
|---|---|---|---|---|
| $y$ | 20 | 18 | 10 | 8 |

The means are $\bar{x} = 4$ and $\bar{y} = 14$. Which statements are true?

I. $r \approx -0.96$.

II. There is a strong negative correlation between $x$ and $y$.

III. There is a weak negative correlation between $x$ and $y$.

*Hint: $|r| > 0.7$ is strong and $0.3 \le |r| \le 0.7$ is weak.*

1. I only
2. II only
3. III only
4. I and III only
5. I and II only

**Correct:** 5

**Solution:**
**Step:** Recall the sample correlation coefficient, $r = \dfrac{S_{xy}}{\sqrt{S_{xx}\,S_{yy}}}$, and that its sign gives the direction while $|r|$ gives the strength.
**Step:** Every statement depends on $r$, so compute it first. The deviations are $x - 4 = -3, -1, 1, 3$ and $y - 14 = 6, 4, -4, -6$.
**Step:** The cross-products are $-18, -4, -4, -18$, so $S_{xy} = -44$. The sums of squares are $S_{xx} = 9 + 1 + 1 + 9 = 20$ and $S_{yy} = 36 + 16 + 16 + 36 = 104$.
**Step:** Then $r = \dfrac{-44}{\sqrt{20 \cdot 104}} = \dfrac{-44}{\sqrt{2080}} \approx \dfrac{-44}{45.61} \approx -0.96$.
**Step:** Statement I matches, so it is true. Statement II: $|r| = 0.96 > 0.7$ and the sign is negative, so the correlation is strong and negative. True. Statement III: $0.96$ is not between $0.3$ and $0.7$. False.
**Step:** The true statements are I and II, which is option 5.

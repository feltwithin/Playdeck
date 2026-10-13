:: id=variance-of-rv-01 kp=variance-of-rv d=1 section=variance-of-rv-sec3
? A selector shows one of the nine values $1, 2, \dots, 9$, each equally likely. Let $X$ be the value shown. Find $\operatorname{Var}[X]$. Give an exact fraction.

**Answer:** \frac{20}{3}

**Solution:**
**Step:** Recall the variance of a discrete random variable with PMF $f(x)$ and mean $\mu = E[X] = \sum x f(x)$:
$$\operatorname{Var}[X] = \sum_x (x - \mu)^2 f(x) = E[X^2] - (E[X])^2, \qquad \sigma = \sqrt{\operatorname{Var}[X]}.$$
**Step:** The variance is the average squared distance from the mean, so we need $\mu$ first. The nine values are equally likely, so $\mu$ is their plain average: $\dfrac{45}{9} = 5$.
**Step:** The squared distances from $5$ for $x = 1, \dots, 9$ are $16, 9, 4, 1, 0, 1, 4, 9, 16$.
**Step:** They add to $60$, and each has probability $\tfrac19$, so

$$\operatorname{Var}[X] = \frac{60}{9} = \frac{20}{3}.$$

**Step:** As a decimal this is about $6.67$, a sensible spread for values that run $4$ units either side of the mean.

---

:: id=variance-of-rv-02 kp=variance-of-rv d=1 section=variance-of-rv-sec1
? The number $X$ of retries before a sensor connects has this PMF.

| $x$ | 0 | 1 | 2 |
|---|---|---|---|
| $f(x)$ | 0.25 | 0.5 | 0.25 |

Find $\operatorname{Var}[X]$.

**Answer:** 0.5

**Solution:**
**Step:** Recall the definition of the variance of a discrete random variable with PMF $f(x)$ and mean $\mu = E[X] = \sum x f(x)$:
$$\operatorname{Var}[X] = \sum_x (x - \mu)^2 f(x).$$
**Step:** The definition measures spread around the mean, so it needs the mean first.
**Step:** The mean is $\mu = 0(0.25) + 1(0.5) + 2(0.25) = 1$.
**Step:** The squared distances from $1$ are $1$, $0$ and $1$. Weight them by the probabilities:

$$\operatorname{Var}[X] = 1(0.25) + 0(0.5) + 1(0.25) = 0.5.$$

**Step:** The middle value sits right on the mean and is the likeliest, so the spread is small.

---

:: id=variance-of-rv-03 kp=variance-of-rv d=1 section=variance-of-rv-sec2
? $E[X] = 6$ and $E[X^2] = 40$. Find $\operatorname{Var}[X]$.

**Answer:** 4

**Solution:**
**Step:** Recall the shortcut formula for the variance, where $E[X] = \sum x f(x)$ and $E[X^2] = \sum x^2 f(x)$:
$$\operatorname{Var}[X] = E[X^2] - (E[X])^2.$$
**Step:** Both pieces of the shortcut formula are given, so we only substitute.
**Step:** The mean squared is $(E[X])^2 = 6^2 = 36$. Do not confuse it with $E[X^2] = 40$, which is the mean of the squared values.
**Step:** Subtract the square of the mean from $E[X^2]$: $\operatorname{Var}[X] = 40 - 36 = 4$.
**Step:** The result is positive, as every variance must be, so the given numbers are consistent.

---

:: id=variance-of-rv-04 kp=variance-of-rv d=1 section=variance-of-rv-sec2
? $E[X] = \tfrac14$ and $E[X^2] = \tfrac12$. Find $\operatorname{Var}[X]$. Give an exact fraction.

**Answer:** \frac{7}{16}

**Solution:**
**Step:** Recall the shortcut formula for the variance, where $E[X] = \sum x f(x)$ and $E[X^2] = \sum x^2 f(x)$:
$$\operatorname{Var}[X] = E[X^2] - (E[X])^2.$$
**Step:** Both parts of the shortcut formula are given, so we only substitute.
**Step:** Square the mean: $\left(\tfrac14\right)^2 = \tfrac1{16}$.
**Step:** Put $E[X^2] = \tfrac12$ over the same denominator, $\tfrac{8}{16}$, and subtract:

$$\operatorname{Var}[X] = \frac{8}{16} - \frac{1}{16} = \frac{7}{16}.$$

**Step:** It is positive and smaller than $E[X^2]$, as it should be.

---

:: id=variance-of-rv-05 kp=variance-of-rv d=1 section=variance-of-rv-sec3
? A selector shows one of the values $1, 2, 3$, each equally likely. Find $\operatorname{Var}[X]$. Give an exact fraction.

**Answer:** \frac{2}{3}

**Solution:**
**Step:** Recall the shortcut formula for the variance, where $E[X] = \sum x f(x)$ and $E[X^2] = \sum x^2 f(x)$:
$$\operatorname{Var}[X] = E[X^2] - (E[X])^2.$$
**Step:** The three values are equally likely, so each has probability $\tfrac13$. We use $\operatorname{Var}[X] = E[X^2] - (E[X])^2$.
**Step:** The mean is $E[X] = \dfrac{1 + 2 + 3}{3} = 2$.
**Step:** The mean of the squares is $E[X^2] = \dfrac{1 + 4 + 9}{3} = \dfrac{14}{3}$.
**Step:** Subtract:

$$\operatorname{Var}[X] = \frac{14}{3} - 2^2 = \frac{14}{3} - \frac{12}{3} = \frac23.$$

---

:: id=variance-of-rv-06 kp=variance-of-rv d=1 section=variance-of-rv-sec3
? $X$ equals $1$ with probability $0.4$ and $2$ with probability $0.6$. Find $\operatorname{Var}[X]$.

**Answer:** 0.24

**Solution:**
**Step:** Recall the shortcut formula for the variance, where $E[X] = \sum x f(x)$ and $E[X^2] = \sum x^2 f(x)$:
$$\operatorname{Var}[X] = E[X^2] - (E[X])^2.$$
**Step:** We need $E[X]$ and $E[X^2]$ from the PMF.
**Step:** The mean is $E[X] = 1(0.4) + 2(0.6) = 1.6$.
**Step:** The mean of the squares keeps the probabilities and squares the values: $E[X^2] = 1(0.4) + 4(0.6) = 2.8$.
**Step:** Then $\operatorname{Var}[X] = 2.8 - 1.6^2 = 2.8 - 2.56 = 0.24$.

---

:: id=variance-of-rv-07 kp=variance-of-rv d=2 section=variance-of-rv-sec3
? A fair four-sided die has faces $1, 2, 3, 4$. Let $X$ be the face rolled. Find $\operatorname{Var}[X]$.

**Answer:** 1.25

**Solution:**
**Step:** Recall the definition of the variance of a discrete random variable with PMF $f(x)$ and mean $\mu = E[X]$:
$$\operatorname{Var}[X] = \sum_x (x - \mu)^2 f(x).$$
**Step:** Each face has probability $\tfrac14$, and the mean is $\mu = \dfrac{1 + 2 + 3 + 4}{4} = 2.5$.
**Step:** The squared distances from $2.5$ are $(-1.5)^2 = 2.25$, $(-0.5)^2 = 0.25$, $0.25$ and $2.25$.
**Step:** They add to $5$, so

$$\operatorname{Var}[X] = \frac{5}{4} = 1.25.$$

**Step:** The faces are at most $1.5$ from the mean, so a variance a little over $1$ is reasonable.

---

:: id=variance-of-rv-08 kp=variance-of-rv d=2 section=variance-of-rv-sec1
? The PMF of $X$ is shown below.

| $x$ | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| $f(x)$ | 0.1 | 0.4 | 0.4 | 0.1 |

Find $\operatorname{Var}[X]$.

**Answer:** 0.65

**Solution:**
**Step:** Recall the definition of the variance of a discrete random variable with PMF $f(x)$ and mean $\mu = E[X] = \sum x f(x)$:
$$\operatorname{Var}[X] = \sum_x (x - \mu)^2 f(x).$$
**Step:** The definition needs the mean first: $\mu = 0.1 + 0.8 + 1.2 + 0.4 = 2.5$.
**Step:** The squared distances from $2.5$ are $2.25$, $0.25$, $0.25$ and $2.25$ for $x = 1, 2, 3, 4$.
**Step:** Weight them:

$$\operatorname{Var}[X] = 2.25(0.1) + 0.25(0.4) + 0.25(0.4) + 2.25(0.1).$$

**Step:** The terms are $0.225 + 0.1 + 0.1 + 0.225 = 0.65$. The extreme values are unlikely, so the variance is modest.

---

:: id=variance-of-rv-09 kp=variance-of-rv d=2 section=variance-of-rv-sec2
? $E[X] = 3.5$ and $E[X^2] = 14$. Find $\operatorname{Var}[X]$.

**Answer:** 1.75

**Solution:**
**Step:** Recall the shortcut formula for the variance, where $E[X] = \sum x f(x)$ and $E[X^2] = \sum x^2 f(x)$:
$$\operatorname{Var}[X] = E[X^2] - (E[X])^2.$$
**Step:** Both pieces are given, so we only substitute.
**Step:** The mean squared is $(E[X])^2 = 3.5^2 = 12.25$, which is a different number from $E[X^2]$.
**Step:** Subtract it from $E[X^2]$: $\operatorname{Var}[X] = 14 - 12.25 = 1.75$.
**Step:** The variance is positive and smaller than $E[X^2]$, so the numbers are consistent with each other.

---

:: id=variance-of-rv-10 kp=variance-of-rv d=2 section=variance-of-rv-sec2
? $E[X] = -1$ and $E[X^2] = 5$. Find $\operatorname{Var}[X]$.

**Answer:** 4

**Solution:**
**Step:** Recall the shortcut formula for the variance, where $E[X] = \sum x f(x)$ and $E[X^2] = \sum x^2 f(x)$:
$$\operatorname{Var}[X] = E[X^2] - (E[X])^2.$$
**Step:** The mean is negative, but its square is positive: $(E[X])^2 = (-1)^2 = 1$. A common slip is to write $-1$ here.
**Step:** Subtract the square of the mean: $\operatorname{Var}[X] = 5 - 1 = 4$, which is positive as required.

---

:: id=variance-of-rv-11 kp=variance-of-rv d=2 section=variance-of-rv-sec3
? A selector shows one of the five values $0, 1, 2, 3, 4$, each equally likely. Find $\operatorname{Var}[X]$.

**Answer:** 2

**Solution:**
**Step:** Recall the shortcut formula for the variance, where $E[X] = \sum x f(x)$ and $E[X^2] = \sum x^2 f(x)$:
$$\operatorname{Var}[X] = E[X^2] - (E[X])^2.$$
**Step:** The five values are equally likely, with probability $\tfrac15$ each. We use $\operatorname{Var}[X] = E[X^2] - (E[X])^2$.
**Step:** The mean is $\dfrac{0 + 1 + 2 + 3 + 4}{5} = 2$.
**Step:** The mean of the squares is $\dfrac{0 + 1 + 4 + 9 + 16}{5} = \dfrac{30}{5} = 6$.
**Step:** So $\operatorname{Var}[X] = 6 - 2^2 = 2$.

---

:: id=variance-of-rv-12 kp=variance-of-rv d=2 section=variance-of-rv-sec3
? The number $X$ of faulty pixels in a display has this PMF.

| $x$ | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| $f(x)$ | 0.4 | 0.3 | 0.2 | 0.1 |

Find $\operatorname{Var}[X]$.

**Answer:** 1

**Solution:**
**Step:** Recall the shortcut formula for the variance, where $E[X] = \sum x f(x)$ and $E[X^2] = \sum x^2 f(x)$:
$$\operatorname{Var}[X] = E[X^2] - (E[X])^2.$$
**Step:** We compute each part from the PMF.
**Step:** The mean is $E[X] = 0 + 0.3 + 0.4 + 0.3 = 1$.
**Step:** The mean of the squares is $E[X^2] = 0(0.4) + 1(0.3) + 4(0.2) + 9(0.1) = 0 + 0.3 + 0.8 + 0.9 = 2$.
**Step:** Subtract the square of the mean: $\operatorname{Var}[X] = 2 - 1^2 = 1$, a positive number as required.

---

:: id=variance-of-rv-13 kp=variance-of-rv d=2 section=variance-of-rv-sec4
? A selector shows one of the values $1, 2, 3$, each equally likely. Find $\operatorname{SD}[X]$. Give an exact value.

**Answer:** \frac{\sqrt{6}}{3}

**Solution:**
**Step:** Recall the standard deviation and the shortcut formula for the variance of a discrete random variable:
$$\sigma = \sqrt{\operatorname{Var}[X]}, \qquad \operatorname{Var}[X] = E[X^2] - (E[X])^2.$$
**Step:** The standard deviation is the square root of the variance, so we find the variance first.
**Step:** The mean is $2$ and $E[X^2] = \dfrac{1 + 4 + 9}{3} = \dfrac{14}{3}$, so $\operatorname{Var}[X] = \dfrac{14}{3} - 4 = \dfrac23$.
**Step:** Take the square root only now:

$$\operatorname{SD}[X] = \sqrt{\tfrac23} = \frac{\sqrt2}{\sqrt3} = \frac{\sqrt6}{3}.$$

**Step:** As a decimal this is about $0.82$, which is the typical distance from the mean $2$ to a value of $X$.

---

:: id=variance-of-rv-14 kp=variance-of-rv d=3 section=variance-of-rv-sec4
? Six VS-100 sensors were tested and the number of failed joints on each was recorded: two sensors had $1$, three had $3$ and one had $5$. Let $X$ be the count on a randomly chosen sensor. Find $\operatorname{SD}[X]$. Give an exact value.

**Answer:** \frac{\sqrt{17}}{3}

**Solution:**
**Step:** Recall the shortcut formula for the variance, where $E[X] = \sum x f(x)$ and $E[X^2] = \sum x^2 f(x)$:
$$\operatorname{Var}[X] = E[X^2] - (E[X])^2.$$
**Step:** The probabilities are the shares of the six sensors: $P(1) = \tfrac26$, $P(3) = \tfrac36$ and $P(5) = \tfrac16$. The SD is the square root of the variance.
**Step:** The mean is $E[X] = \dfrac{2(1) + 3(3) + 1(5)}{6} = \dfrac{16}{6} = \dfrac83$.
**Step:** The mean of the squares is $E[X^2] = \dfrac{2(1) + 3(9) + 1(25)}{6} = \dfrac{54}{6} = 9$.
**Step:** The variance is

$$\operatorname{Var}[X] = 9 - \left(\frac83\right)^2 = 9 - \frac{64}{9} = \frac{17}{9}.$$

**Step:** The standard deviation is $\sqrt{\tfrac{17}{9}} = \dfrac{\sqrt{17}}{3} \approx 1.37$.

---

:: id=variance-of-rv-15 kp=variance-of-rv d=3 section=variance-of-rv-sec4
? A selector shows one of the five values $1, 2, 3, 4, 5$, each equally likely. Find $\operatorname{SD}[X]$. Give an exact value.

**Answer:** \sqrt{2}

**Solution:**
**Step:** Recall the standard deviation and the shortcut formula for the variance of a discrete random variable:
$$\sigma = \sqrt{\operatorname{Var}[X]}, \qquad \operatorname{Var}[X] = E[X^2] - (E[X])^2.$$
**Step:** Find the variance first with the shortcut, then take the root. Each value has probability $\tfrac15$.
**Step:** The mean is $\dfrac{15}{5} = 3$ and the mean of the squares is $\dfrac{1 + 4 + 9 + 16 + 25}{5} = \dfrac{55}{5} = 11$.
**Step:** The variance is $11 - 3^2 = 2$.
**Step:** The standard deviation is $\sqrt{2} \approx 1.41$. Check: the farthest values are $2$ from the mean and the nearest is $0$ away, so a typical distance of about $1.4$ is sensible.

---

:: id=variance-of-rv-16 kp=variance-of-rv d=3 section=variance-of-rv-sec1
? Some of the probabilities of $X$ are shown below. The last one is missing.

| $x$ | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| $f(x)$ | 0.1 | 0.4 | 0.3 | ? |

Find $\operatorname{Var}[X]$.

**Answer:** 0.84

**Solution:**
**Step:** Recall that a PMF adds to $1$, and the shortcut formula for the variance:
$$\sum_x f(x) = 1, \qquad \operatorname{Var}[X] = E[X^2] - (E[X])^2.$$
**Step:** A PMF adds to $1$, so $f(3) = 1 - (0.1 + 0.4 + 0.3) = 0.2$.
**Step:** The mean is $E[X] = 0(0.1) + 1(0.4) + 2(0.3) + 3(0.2) = 0.4 + 0.6 + 0.6 = 1.6$.
**Step:** The mean of the squares is $E[X^2] = 0 + 1(0.4) + 4(0.3) + 9(0.2) = 0.4 + 1.2 + 1.8 = 3.4$.
**Step:** The variance is

$$\operatorname{Var}[X] = 3.4 - 1.6^2 = 3.4 - 2.56 = 0.84.$$

---

:: id=variance-of-rv-17 kp=variance-of-rv d=3 section=variance-of-rv-sec3
? The PMF of $X$ is shown below.

| $x$ | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| $f(x)$ | $\tfrac16$ | $\tfrac13$ | $\tfrac13$ | $\tfrac16$ |

Find $\operatorname{Var}[X]$. Give an exact fraction.

**Answer:** \frac{11}{12}

**Solution:**
**Step:** Recall the shortcut formula for the variance, where $E[X] = \sum x f(x)$ and $E[X^2] = \sum x^2 f(x)$:
$$\operatorname{Var}[X] = E[X^2] - (E[X])^2.$$
**Step:** Keep all probabilities over $6$: $\tfrac16, \tfrac26, \tfrac26, \tfrac16$.
**Step:** The mean is $E[X] = \dfrac{1 + 4 + 6 + 4}{6} = \dfrac{15}{6} = \dfrac52$.
**Step:** The mean of the squares is $E[X^2] = \dfrac{1(1) + 4(2) + 9(2) + 16(1)}{6} = \dfrac{43}{6}$.
**Step:** Subtract the square of the mean:

$$\operatorname{Var}[X] = \frac{43}{6} - \frac{25}{4} = \frac{86}{12} - \frac{75}{12} = \frac{11}{12}.$$

---

:: id=variance-of-rv-18 kp=variance-of-rv d=3 section=variance-of-rv-sec2
? $E[X] = 2.4$ and $E[X^2] = 6.5$. Find $\operatorname{Var}[X]$.

**Answer:** 0.74

**Solution:**
**Step:** Recall the shortcut formula for the variance, where $E[X] = \sum x f(x)$ and $E[X^2] = \sum x^2 f(x)$:
$$\operatorname{Var}[X] = E[X^2] - (E[X])^2.$$
**Step:** Square the mean carefully: $2.4^2 = 5.76$.
**Step:** Subtract: $6.5 - 5.76 = 0.74$.
**Step:** The value is positive and less than $E[X^2]$, so it passes the sanity check. Note that $E[X^2]$ is not $E[X]$ squared: if it were, the variance would be $0$.

---

:: id=variance-of-rv-19 kp=variance-of-rv d=3 section=variance-of-rv-sec3
? Of the capacitors in a lot, $20\%$ measure $10$ units, $50\%$ measure $20$ units and $30\%$ measure $30$ units. Let $X$ be the measurement of a randomly chosen capacitor. Find $\operatorname{Var}[X]$.

**Answer:** 49

**Solution:**
**Step:** Recall the shortcut formula for the variance, where $E[X] = \sum x f(x)$ and $E[X^2] = \sum x^2 f(x)$:
$$\operatorname{Var}[X] = E[X^2] - (E[X])^2.$$
**Step:** The percentages are the probabilities: $0.2$, $0.5$ and $0.3$.
**Step:** The mean is $E[X] = 10(0.2) + 20(0.5) + 30(0.3) = 2 + 10 + 9 = 21$.
**Step:** The mean of the squares is $E[X^2] = 100(0.2) + 400(0.5) + 900(0.3) = 20 + 200 + 270 = 490$.
**Step:** Subtract the square of the mean: $\operatorname{Var}[X] = 490 - 21^2 = 490 - 441 = 49$. The standard deviation is $7$, which is a sensible spread for values between $10$ and $30$.

---

:: id=variance-of-rv-20 kp=variance-of-rv d=3 section=variance-of-rv-sec4
? The number $X$ of failed units in a lot has PMF $f(x) = \dfrac{x}{10}$ for $x = 1, 2, 3, 4$. Find $\operatorname{SD}[X]$.

**Answer:** 1

**Solution:**
**Step:** Recall the shortcut formula for the variance, where $E[X] = \sum x f(x)$ and $E[X^2] = \sum x^2 f(x)$:
$$\operatorname{Var}[X] = E[X^2] - (E[X])^2.$$
**Step:** The PMF is $0.1, 0.2, 0.3, 0.4$ for $x = 1, 2, 3, 4$. It adds to $1$.
**Step:** The mean multiplies each value by its probability: $E[X] = 0.1 + 0.4 + 0.9 + 1.6 = 3$.
**Step:** The mean of the squares is $E[X^2] = 1(0.1) + 4(0.2) + 9(0.3) + 16(0.4) = 0.1 + 0.8 + 2.7 + 6.4 = 10$.
**Step:** The variance by the shortcut is $10 - 3^2 = 1$.
**Step:** The standard deviation is the square root of the variance, so $\operatorname{SD}[X] = \sqrt1 = 1$.

---

:: id=variance-of-rv-21 kp=variance-of-rv d=3 section=variance-of-rv-sec4
? A reading is $0$ or $10$, each with probability $0.5$. Find $\operatorname{SD}[X]$.

**Answer:** 5

**Solution:**
**Step:** Recall the standard deviation and the shortcut formula for the variance of a discrete random variable:
$$\sigma = \sqrt{\operatorname{Var}[X]}, \qquad \operatorname{Var}[X] = E[X^2] - (E[X])^2.$$
**Step:** There are two values with equal probability, and the standard deviation is the square root of the variance.
**Step:** The mean is $E[X] = 0(0.5) + 10(0.5) = 5$, and $E[X^2] = 0 + 100(0.5) = 50$.
**Step:** The variance is $50 - 5^2 = 25$.
**Step:** The standard deviation is $\sqrt{25} = 5$. Check: both values are exactly $5$ from the mean, so the typical distance is $5$.

---

:: id=variance-of-rv-22 kp=variance-of-rv d=3 section=variance-of-rv-sec3
? A selector shows one of the four values $10, 20, 30, 40$, each equally likely. Find $\operatorname{Var}[X]$.

**Answer:** 125

**Solution:**
**Step:** Recall the shortcut formula for the variance, where $E[X] = \sum x f(x)$ and $E[X^2] = \sum x^2 f(x)$:
$$\operatorname{Var}[X] = E[X^2] - (E[X])^2.$$
**Step:** Each value has probability $\tfrac14$.
**Step:** The mean is $\dfrac{10 + 20 + 30 + 40}{4} = 25$.
**Step:** The mean of the squares is $\dfrac{100 + 400 + 900 + 1600}{4} = \dfrac{3000}{4} = 750$.
**Step:** The variance is $750 - 25^2 = 750 - 625 = 125$, and the standard deviation is about $11.2$, which fits values $10$ apart.

---

:: id=variance-of-rv-23 kp=variance-of-rv d=3 section=variance-of-rv-sec4
? Ten connectors were checked for bent pins: $5$ had $0$, $3$ had $1$ and $2$ had $2$. Let $X$ be the number of bent pins on a randomly chosen connector. Find $\operatorname{Var}[X]$.

**Answer:** 0.61

**Solution:**
**Step:** Recall the shortcut formula for the variance, where $E[X] = \sum x f(x)$ and $E[X^2] = \sum x^2 f(x)$:
$$\operatorname{Var}[X] = E[X^2] - (E[X])^2.$$
**Step:** The counts total $10$, so each count over $10$ is a probability: $0.5$, $0.3$ and $0.2$.
**Step:** The mean multiplies each value by its probability: $E[X] = 0(0.5) + 1(0.3) + 2(0.2) = 0.7$.
**Step:** The mean of the squares squares the values and keeps the probabilities: $E[X^2] = 0 + 1(0.3) + 4(0.2) = 1.1$.
**Step:** Apply the shortcut: $\operatorname{Var}[X] = 1.1 - 0.7^2 = 1.1 - 0.49 = 0.61$.

---

:: id=variance-of-rv-24 kp=variance-of-rv d=4 section=variance-of-rv-sec1
? The PMF of $X$ is shown below.

| $x$ | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| $f(x)$ | 0.1 | 0.2 | 0.3 | 0.1 | 0.2 | 0.1 |

Find $\operatorname{Var}[X]$.

**Answer:** 2.24

**Solution:**
**Step:** Recall the shortcut formula for the variance, where $E[X] = \sum x f(x)$ and $E[X^2] = \sum x^2 f(x)$:
$$\operatorname{Var}[X] = E[X^2] - (E[X])^2.$$
**Step:** There are six values, so work in an organized way: one row for $x f(x)$ and one for $x^2 f(x)$.
**Step:** The mean uses $x f(x) = 0.1, 0.4, 0.9, 0.4, 1.0, 0.6$, which add to $E[X] = 3.4$.
**Step:** The mean of the squares uses $x^2 f(x) = 0.1, 0.8, 2.7, 1.6, 5.0, 3.6$, which add to $E[X^2] = 13.8$.
**Step:** Apply the shortcut:

$$\operatorname{Var}[X] = 13.8 - 3.4^2 = 13.8 - 11.56 = 2.24.$$

**Step:** Check: the values lie within about $2.5$ of the mean $3.4$, so a variance near $2$ is plausible.

---

:: id=variance-of-rv-25 kp=variance-of-rv d=4 section=variance-of-rv-sec3
? The PMF of $X$ is shown below.

| $x$ | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| $f(x)$ | $\tfrac1{10}$ | $\tfrac15$ | $\tfrac15$ | $\tfrac1{10}$ | $\tfrac3{10}$ | $\tfrac1{10}$ |

Find $\operatorname{Var}[X]$.

**Answer:** 2.44

**Solution:**
**Step:** Recall the shortcut formula for the variance, where $E[X] = \sum x f(x)$ and $E[X^2] = \sum x^2 f(x)$:
$$\operatorname{Var}[X] = E[X^2] - (E[X])^2.$$
**Step:** Write every probability over $10$: $1, 2, 2, 1, 3, 1$ tenths. The mean uses $x f(x)$ and the second moment uses $x^2 f(x)$.
**Step:** The mean is $E[X] = \dfrac{0 + 2 + 4 + 3 + 12 + 5}{10} = 2.6$.
**Step:** The mean of the squares is $E[X^2] = \dfrac{0 + 2 + 8 + 9 + 48 + 25}{10} = 9.2$.
**Step:** Apply the shortcut:

$$\operatorname{Var}[X] = 9.2 - 2.6^2 = 9.2 - 6.76 = 2.44.$$

**Step:** Check: the value $4$ carries the most weight and is $1.4$ from the mean, and $0$ is $2.6$ away, so a variance around $2.4$ is plausible.

---

:: id=variance-of-rv-26 kp=variance-of-rv d=4 section=variance-of-rv-sec4
? The number $X$ of failed units in a pack has PMF $f(x) = \dfrac{6 - x}{15}$ for $x = 1, 2, 3, 4, 5$. Find $\operatorname{SD}[X]$. Give an exact value.

**Answer:** \frac{\sqrt{14}}{3}

**Solution:**
**Step:** Recall the shortcut formula for the variance, where $E[X] = \sum x f(x)$ and $E[X^2] = \sum x^2 f(x)$:
$$\operatorname{Var}[X] = E[X^2] - (E[X])^2.$$
**Step:** The PMF values are $\tfrac5{15}, \tfrac4{15}, \tfrac3{15}, \tfrac2{15}, \tfrac1{15}$. We find the variance with the shortcut and take the root at the end.
**Step:** The mean is $E[X] = \dfrac{5 + 8 + 9 + 8 + 5}{15} = \dfrac{35}{15} = \dfrac73$.
**Step:** The mean of the squares is $E[X^2] = \dfrac{1\cdot5 + 4\cdot4 + 9\cdot3 + 16\cdot2 + 25\cdot1}{15} = \dfrac{105}{15} = 7$.
**Step:** The variance is

$$\operatorname{Var}[X] = 7 - \frac{49}{9} = \frac{63 - 49}{9} = \frac{14}{9}.$$

**Step:** So $\operatorname{SD}[X] = \sqrt{\tfrac{14}{9}} = \dfrac{\sqrt{14}}{3} \approx 1.25$.

---

:: id=variance-of-rv-27 kp=variance-of-rv d=4 section=variance-of-rv-sec4
? The number of bent pins was counted on $14$ connectors.

| Bent pins | 1 | 3 | 5 | 7 | 9 |
|---|---|---|---|---|---|
| Connectors | 1 | 3 | 6 | 3 | 1 |

Let $X$ be the count on a randomly chosen connector. Find $\operatorname{SD}[X]$.

**Answer:** 2

**Solution:**
**Step:** Recall the shortcut formula for the variance, where $E[X] = \sum x f(x)$ and $E[X^2] = \sum x^2 f(x)$:
$$\operatorname{Var}[X] = E[X^2] - (E[X])^2.$$
**Step:** The counts total $1 + 3 + 6 + 3 + 1 = 14$, so each count over $14$ is a probability. We keep the counts as weights.
**Step:** The mean is $E[X] = \dfrac{1 + 9 + 30 + 21 + 9}{14} = \dfrac{70}{14} = 5$.
**Step:** The mean of the squares is $E[X^2] = \dfrac{1 + 27 + 150 + 147 + 81}{14} = \dfrac{406}{14} = 29$.
**Step:** The variance is $29 - 5^2 = 4$.
**Step:** The standard deviation is $\sqrt4 = 2$. Check: the counts are symmetric around $5$, and most of the connectors are within $2$ of it.

---

:: id=variance-of-rv-28 kp=variance-of-rv d=5 section=variance-of-rv-sec4
? The number $X$ of defective chips in a tray has PMF $f(x) = \dfrac{x}{21}$ for $x = 1, 2, \dots, 6$. Find $\operatorname{SD}[X]$. Give an exact value.

**Answer:** \frac{2\sqrt{5}}{3}

**Solution:**
**Step:** Recall the shortcut formula for the variance, where $E[X] = \sum x f(x)$ and $E[X^2] = \sum x^2 f(x)$:
$$\operatorname{Var}[X] = E[X^2] - (E[X])^2.$$
**Step:** The numerators $1 + 2 + \dots + 6 = 21$, so the PMF is valid. Because $f(x) = \tfrac{x}{21}$, we have $x f(x) = \tfrac{x^2}{21}$ and $x^2 f(x) = \tfrac{x^3}{21}$.
**Step:** The squares $1, 4, 9, 16, 25, 36$ add to $91$, so $E[X] = \dfrac{91}{21} = \dfrac{13}{3}$.
**Step:** The cubes $1, 8, 27, 64, 125, 216$ add to $441$, so $E[X^2] = \dfrac{441}{21} = 21$.
**Step:** The variance is

$$\operatorname{Var}[X] = 21 - \left(\frac{13}{3}\right)^2 = \frac{189 - 169}{9} = \frac{20}{9}.$$

**Step:** The standard deviation is $\sqrt{\tfrac{20}{9}} = \dfrac{2\sqrt5}{3} \approx 1.49$.

---

:: id=variance-of-rv-29 kp=variance-of-rv d=5 section=variance-of-rv-sec1
? The number $X$ of failed units in a pack has $f(0) = 0.2$, $f(1) = p$, $f(2) = 2p$ and $f(3) = 0.2$, and $f(x) = 0$ otherwise. Find $\operatorname{Var}[X]$.

**Answer:** 1.04

**Solution:**
**Step:** Recall that a PMF adds to $1$, and the shortcut formula for the variance:
$$\sum_x f(x) = 1, \qquad \operatorname{Var}[X] = E[X^2] - (E[X])^2.$$
**Step:** The unknown $p$ comes from the rule that a PMF adds to $1$: $0.2 + p + 2p + 0.2 = 1$, so $3p = 0.6$ and $p = 0.2$.
**Step:** The PMF is $0.2, 0.2, 0.4, 0.2$ for $x = 0, 1, 2, 3$.
**Step:** The mean is $E[X] = 0 + 0.2 + 0.8 + 0.6 = 1.6$.
**Step:** The mean of the squares is $E[X^2] = 0 + 0.2 + 1.6 + 1.8 = 3.6$.
**Step:** The variance is

$$\operatorname{Var}[X] = 3.6 - 1.6^2 = 3.6 - 2.56 = 1.04.$$

---

:: id=variance-of-rv-30 kp=variance-of-rv d=4 section=variance-of-rv-sec3
? A selector shows one of the twelve values $1, 2, \dots, 12$, each equally likely. Find $\operatorname{Var}[X]$. Give an exact fraction.

**Answer:** \frac{143}{12}

**Solution:**
**Step:** Recall the shortcut formula for the variance, where $E[X] = \sum x f(x)$ and $E[X^2] = \sum x^2 f(x)$:
$$\operatorname{Var}[X] = E[X^2] - (E[X])^2.$$
**Step:** Each value has probability $\tfrac1{12}$. We use the shortcut and need the sum of the values and the sum of the squares.
**Step:** The values add to $78$, so $E[X] = \dfrac{78}{12} = \dfrac{13}{2}$. The squares add to $650$, so $E[X^2] = \dfrac{650}{12} = \dfrac{325}{6}$.
**Step:** The variance is

$$\operatorname{Var}[X] = \frac{325}{6} - \frac{169}{4} = \frac{650}{12} - \frac{507}{12} = \frac{143}{12}.$$

**Step:** As a decimal this is about $11.9$. Check: the values run $5.5$ either side of the mean $6.5$, so the standard deviation of about $3.5$ is believable.

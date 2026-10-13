:: id=linear-functions-of-rv-02 kp=linear-functions-of-rv d=1 section=linear-functions-of-rv-sec2
? Compute $\operatorname{Var}[12]$.

**Answer:** 0

**Solution:**
**Step:** Recall the rules for a constant $c$ and for a linear function $aX + b$ of a random variable $X$:
$$E[c] = c, \quad \operatorname{Var}[c] = 0, \qquad E[aX + b] = a\,E[X] + b, \quad \operatorname{Var}[aX + b] = a^2 \operatorname{Var}[X].$$
**Step:** The number $12$ is a constant, so every observation of it is $12$, and it never moves away from its own mean.
**Step:** The rule for a constant $a$ is $\operatorname{Var}[a] = 0$, because the variance measures the spread around the mean and a constant has none.
**Step:** So $\operatorname{Var}[12] = 0$.

---

:: id=linear-functions-of-rv-04 kp=linear-functions-of-rv d=1 section=linear-functions-of-rv-sec5
? $\operatorname{Var}[X] = 6$. Compute $\operatorname{Var}[3X]$.

**Answer:** 54

**Solution:**
**Step:** The scaling rule for the variance is $\operatorname{Var}[aX] = a^2 \operatorname{Var}[X]$. The factor comes out squared, because the variance is built from squared distances.
**Step:** Here $a = 3$, so $a^2 = 9$.
**Step:** $\operatorname{Var}[3X] = 9 \cdot 6 = 54$.

---

:: id=linear-functions-of-rv-06 kp=linear-functions-of-rv d=1 section=linear-functions-of-rv-sec6
? $\operatorname{Var}[X] = 3$. Compute $\operatorname{Var}[5X + 2]$.

**Answer:** 75

**Solution:**
**Step:** The expression is $aX + b$ with $a = 5$ and $b = 2$. The variance rule is $\operatorname{Var}[aX + b] = a^2 \operatorname{Var}[X]$: the shift $b$ slides every value equally, so it does not change the spread.
**Step:** The $+2$ therefore drops out, and the factor $5$ enters squared, as $25$.
**Step:** $\operatorname{Var}[5X + 2] = 25 \cdot 3 = 75$.

---

:: id=linear-functions-of-rv-08 kp=linear-functions-of-rv d=2 section=linear-functions-of-rv-sec2
? Let $k = 2$ be a constant. Compute $\operatorname{Var}[k^3 - 1]$.

**Answer:** 0

**Solution:**
**Step:** Recall the rules for a constant $c$: it never varies, so
$$E[c] = c, \qquad \operatorname{Var}[c] = 0.$$
**Step:** Because $k$ is a constant, the expression $k^3 - 1$ is a constant. Here it is $8 - 1 = 7$.
**Step:** A constant has no spread around its mean, so its variance is zero.
**Step:** Therefore $\operatorname{Var}[k^3 - 1] = \operatorname{Var}[7] = 0$.

---

:: id=linear-functions-of-rv-10 kp=linear-functions-of-rv d=2 section=linear-functions-of-rv-sec5
? $X$ has this PMF and $E[X] = 1.75$.

| $x$ | 1 | 2 | 3 |
|---|---|---|---|
| $f(x)$ | 0.5 | 0.25 | 0.25 |

Compute $\operatorname{Var}[4X]$.

**Answer:** 11

**Solution:**
**Step:** Recall the scaling rule for the variance, which squares the factor:
$$\operatorname{Var}[aX] = a^2 \operatorname{Var}[X].$$
**Step:** Here $\operatorname{Var}[4X] = 4^2 \operatorname{Var}[X] = 16 \operatorname{Var}[X]$, so we need $\operatorname{Var}[X]$ first.
**Step:** The mean of the squares is $E[X^2] = 1(0.5) + 4(0.25) + 9(0.25) = 0.5 + 1 + 2.25 = 3.75$.
**Step:** The variance of $X$ is $3.75 - 1.75^2 = 3.75 - 3.0625 = 0.6875$.
**Step:** Scale it: $16 \times 0.6875 = 11$.

---

:: id=linear-functions-of-rv-12 kp=linear-functions-of-rv d=2 section=linear-functions-of-rv-sec6
? $\operatorname{Var}[X] = 4$. Compute $\operatorname{Var}[7 - 3X]$.

**Answer:** 36

**Solution:**
**Step:** Recall the rules for a linear function $aX + b$ of a random variable $X$:
$$E[aX + b] = a\,E[X] + b, \qquad \operatorname{Var}[aX + b] = a^2 \operatorname{Var}[X].$$
**Step:** Write $7 - 3X = (-3)X + 7$, so $a = -3$ and $b = 7$. Only $a$ matters for the variance.
**Step:** The factor comes out squared, and $(-3)^2 = 9$. The squaring removes the minus sign, so a negative factor never gives a negative variance.
**Step:** $\operatorname{Var}[7 - 3X] = 9 \cdot 4 = 36$.

---

:: id=linear-functions-of-rv-14 kp=linear-functions-of-rv d=3 section=linear-functions-of-rv-sec6
? $X$ equals $2$ or $4$ with probability $0.5$ each, and $E[X] = 3$. Compute $\operatorname{Var}[2 - 5X]$.

**Answer:** 25

**Solution:**
**Step:** Recall the variance rule for a linear function, where the shift $b$ drops out and the factor $a$ is squared:
$$\operatorname{Var}[aX + b] = a^2 \operatorname{Var}[X].$$
**Step:** The variance rule gives $\operatorname{Var}[2 - 5X] = (-5)^2 \operatorname{Var}[X] = 25 \operatorname{Var}[X]$, so we need $\operatorname{Var}[X]$.
**Step:** The mean of the squares is $E[X^2] = 4(0.5) + 16(0.5) = 10$.
**Step:** The variance is $\operatorname{Var}[X] = 10 - 3^2 = 1$.
**Step:** Apply the rule: $25 \cdot 1 = 25$. The shift $+2$ played no part in the answer.

---

:: id=linear-functions-of-rv-17 kp=linear-functions-of-rv d=3 section=linear-functions-of-rv-sec5
? The number $X$ of failed units has this PMF.

| $x$ | 0 | 1 | 2 |
|---|---|---|---|
| $f(x)$ | 0.5 | 0.3 | 0.2 |

Each failed unit costs $\$8$, so the cost is $8X$. Find $\operatorname{Var}[8X]$.

**Answer:** 39.04

**Solution:**
**Step:** Recall the scaling rule for the variance, which squares the factor:
$$\operatorname{Var}[aX] = a^2 \operatorname{Var}[X].$$
**Step:** Here $\operatorname{Var}[8X] = 8^2 \operatorname{Var}[X] = 64 \operatorname{Var}[X]$.
**Step:** The mean is $E[X] = 0.3 + 0.4 = 0.7$ and the mean of the squares is $E[X^2] = 0 + 1(0.3) + 4(0.2) = 1.1$.
**Step:** The variance is $\operatorname{Var}[X] = 1.1 - 0.7^2 = 1.1 - 0.49 = 0.61$.
**Step:** Scale it: $64 \times 0.61 = 39.04$.

---

:: id=linear-functions-of-rv-18 kp=linear-functions-of-rv d=3 section=linear-functions-of-rv-sec6
? $X$ takes the values $0$, $1$ and $2$ with probabilities $0.25$, $0.5$ and $0.25$, and $E[X] = 1$. Compute $\operatorname{Var}[3 - 4X]$.

**Answer:** 8

**Solution:**
**Step:** Recall the variance rule for a linear function, where the shift $b$ drops out and the factor $a$ is squared:
$$\operatorname{Var}[aX + b] = a^2 \operatorname{Var}[X].$$
**Step:** Here $\operatorname{Var}[3 - 4X] = (-4)^2 \operatorname{Var}[X] = 16 \operatorname{Var}[X]$.
**Step:** The mean of the squares squares the values and keeps the probabilities: $E[X^2] = 0 + 1(0.5) + 4(0.25) = 1.5$.
**Step:** The variance by the shortcut is $\operatorname{Var}[X] = 1.5 - 1^2 = 0.5$.
**Step:** Scale it: $16 \times 0.5 = 8$. The shift $3$ played no part in the answer.

---

:: id=linear-functions-of-rv-20 kp=linear-functions-of-rv d=3 section=linear-functions-of-rv-sec6
? A furnace temperature $C$ in degrees Celsius has $\operatorname{Var}[C] = 25$. The same temperature in Fahrenheit is $F = 1.8\,C + 32$. Find $\operatorname{Var}[F]$.

**Answer:** 81

**Solution:**
**Step:** Recall the variance rule for a linear function, where the shift $b$ drops out and the factor $a$ is squared:
$$\operatorname{Var}[aC + b] = a^2 \operatorname{Var}[C].$$
**Step:** The conversion has the form $aC + b$ with $a = 1.8$ and $b = 32$. For the variance, only $a$ matters, and it is squared.
**Step:** The square of the factor is $1.8^2 = 3.24$. The $+32$ moves every temperature up by the same amount, so the spread is unchanged.
**Step:** $\operatorname{Var}[F] = 3.24 \times 25 = 81$.
**Step:** In terms of standard deviations, $\operatorname{SD}[C] = 5$ becomes $\operatorname{SD}[F] = 9$, which is $1.8 \times 5$. That agrees.

---

:: id=linear-functions-of-rv-22 kp=linear-functions-of-rv d=3 section=linear-functions-of-rv-sec5
? $X$ has this PMF and $E[X] = 3$.

| $x$ | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| $f(x)$ | 0.1 | 0.2 | 0.3 | 0.4 |

Compute $\operatorname{Var}[-2X]$.

**Answer:** 4

**Solution:**
**Step:** Recall the scaling rule for the variance, which squares the factor, so a minus sign disappears:
$$\operatorname{Var}[aX] = a^2 \operatorname{Var}[X].$$
**Step:** The scaling rule gives $\operatorname{Var}[-2X] = (-2)^2 \operatorname{Var}[X] = 4 \operatorname{Var}[X]$. A negative factor still gives a positive multiplier.
**Step:** The mean of the squares is $E[X^2] = 1(0.1) + 4(0.2) + 9(0.3) + 16(0.4) = 0.1 + 0.8 + 2.7 + 6.4 = 10$.
**Step:** The variance is $\operatorname{Var}[X] = 10 - 3^2 = 1$.
**Step:** So $\operatorname{Var}[-2X] = 4 \cdot 1 = 4$.

---

:: id=linear-functions-of-rv-23 kp=linear-functions-of-rv d=3 section=linear-functions-of-rv-sec2
? Let $k = 3$ be a constant. Compute $\operatorname{Var}[2k^2 - 5k]$.

**Answer:** 0

**Solution:**
**Step:** Recall the rules for a constant $c$: it never varies, so
$$E[c] = c, \qquad \operatorname{Var}[c] = 0.$$
**Step:** Every term is built from the constant $k$, so the whole expression is a constant: $2(9) - 5(3) = 18 - 15 = 3$.
**Step:** Nothing about it is random, so it has no spread around its mean.
**Step:** The variance of a constant is zero, so $\operatorname{Var}[2k^2 - 5k] = \operatorname{Var}[3] = 0$.
**Step:** Do not apply the scaling rule $a^2 \operatorname{Var}[\,\cdot\,]$ to $k$. It is not a random variable, so there is no variance to scale, and the answer is $0$ either way.

---

:: id=linear-functions-of-rv-24 kp=linear-functions-of-rv d=4 section=linear-functions-of-rv-sec6
? The number $X$ of failed units in a pack has this PMF.

| $x$ | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| $f(x)$ | 0.1 | 0.4 | 0.3 | 0.2 |

Compute $\operatorname{Var}[5 - 2X]$.

**Answer:** 3.36

**Solution:**
**Step:** Recall the variance rule for a linear function, where the shift $b$ drops out and the factor $a$ is squared:
$$\operatorname{Var}[aX + b] = a^2 \operatorname{Var}[X].$$
**Step:** The variance rule gives $\operatorname{Var}[5 - 2X] = (-2)^2 \operatorname{Var}[X] = 4 \operatorname{Var}[X]$, so we need $\operatorname{Var}[X]$ from the PMF.
**Step:** The mean is $E[X] = 0 + 0.4 + 0.6 + 0.6 = 1.6$.
**Step:** The mean of the squares is $E[X^2] = 0 + 0.4 + 1.2 + 1.8 = 3.4$.
**Step:** The variance is $\operatorname{Var}[X] = 3.4 - 1.6^2 = 3.4 - 2.56 = 0.84$.
**Step:** Apply the rule: $4 \times 0.84 = 3.36$. Check: the shift $5$ never entered the calculation.

---

:: id=linear-functions-of-rv-26 kp=linear-functions-of-rv d=4 section=linear-functions-of-rv-sec6
? The number $X$ of failed units has PMF $f(x) = \dfrac{x}{10}$ for $x = 1, 2, 3, 4$. Compute $\operatorname{Var}[7 - 2X]$.

**Answer:** 4

**Solution:**
**Step:** Recall the variance rule for a linear function, where the shift $b$ drops out and the factor $a$ is squared:
$$\operatorname{Var}[aX + b] = a^2 \operatorname{Var}[X].$$
**Step:** Here $\operatorname{Var}[7 - 2X] = (-2)^2 \operatorname{Var}[X] = 4\operatorname{Var}[X]$.
**Step:** The PMF is $0.1, 0.2, 0.3, 0.4$. The mean is $E[X] = 3$ and the mean of the squares is $E[X^2] = 0.1 + 0.8 + 2.7 + 6.4 = 10$.
**Step:** The variance is $\operatorname{Var}[X] = 10 - 3^2 = 1$.
**Step:** Apply the rule: $4 \cdot 1 = 4$. The shift $7$ does not change the spread.

---

:: id=linear-functions-of-rv-28 kp=linear-functions-of-rv d=4 section=linear-functions-of-rv-sec6
? A sensor's raw reading $X$ has $\operatorname{Var}[X] = 36$. The calibrated reading is $Y = \dfrac{X - 5}{2}$. Find $\operatorname{Var}[Y]$.

**Answer:** 9

**Solution:**
**Step:** Recall the variance rule for a linear function, where the shift $b$ drops out and the factor $a$ is squared:
$$\operatorname{Var}[aX + b] = a^2 \operatorname{Var}[X].$$
**Step:** Write $Y$ in the form $aX + b$: $Y = \tfrac12 X - \tfrac52$, so $a = \tfrac12$. The shift $b = -\tfrac52$ does not affect the variance.
**Step:** The variance rule gives $\operatorname{Var}[Y] = a^2 \operatorname{Var}[X] = \tfrac14 \cdot 36$.
**Step:** So $\operatorname{Var}[Y] = 9$.
**Step:** Check with standard deviations: $\operatorname{SD}[X] = 6$ is halved to $3$, and $3^2 = 9$.

---

:: id=linear-functions-of-rv-29 kp=linear-functions-of-rv d=5 section=linear-functions-of-rv-sec5
? The number $X$ of defective chips in a tray has PMF $f(x) = \dfrac{x}{21}$ for $x = 1, 2, \dots, 6$. Compute $\operatorname{Var}[3X + 1]$.

**Answer:** 20

**Solution:**
**Step:** Recall the variance rule for a linear function, where the shift $b$ drops out and the factor $a$ is squared:
$$\operatorname{Var}[aX + b] = a^2 \operatorname{Var}[X].$$
**Step:** Here $\operatorname{Var}[3X + 1] = 3^2 \operatorname{Var}[X] = 9\operatorname{Var}[X]$. The shift $1$ will not matter.
**Step:** The mean uses $x f(x) = \tfrac{x^2}{21}$. The squares $1, 4, 9, 16, 25, 36$ add to $91$, so $E[X] = \tfrac{91}{21} = \tfrac{13}{3}$.
**Step:** The mean of the squares uses $x^2 f(x) = \tfrac{x^3}{21}$. The cubes $1, 8, 27, 64, 125, 216$ add to $441$, so $E[X^2] = \tfrac{441}{21} = 21$.
**Step:** The variance is

$$\operatorname{Var}[X] = 21 - \frac{169}{9} = \frac{189 - 169}{9} = \frac{20}{9}.$$

**Step:** Apply the rule: $9 \cdot \tfrac{20}{9} = 20$.

---

:: id=linear-functions-of-rv-31 kp=linear-functions-of-rv d=1 section=linear-functions-of-rv-sec2
? Compute $\operatorname{Var}[-9]$.

**Answer:** 0

**Solution:**
**Step:** The number $-9$ is a constant, so it takes the same value every time and its mean is $-9$.
**Step:** Every value sits exactly at the mean, so every squared distance $(x - \mu)^2$ is $0$. The average of zeros is $0$.
**Step:** So $\operatorname{Var}[-9] = 0$. A negative constant has no spread either.

---

:: id=linear-functions-of-rv-32 kp=linear-functions-of-rv d=2 section=linear-functions-of-rv-sec5
? $\operatorname{Var}[X] = 2.5$. Compute $\operatorname{Var}[-4X]$.

**Answer:** 40

**Solution:**
**Step:** Scaling by $a$ stretches every distance from the mean by $|a|$, and variance averages squared distances. So $\operatorname{Var}[aX] = a^2 \operatorname{Var}[X]$.
**Step:** Here $a = -4$, so $a^2 = 16$. The sign disappears when we square, because flipping the values does not change how spread out they are.
**Step:** $\operatorname{Var}[-4X] = 16 \times 2.5 = 40$.

---

:: id=linear-functions-of-rv-33 kp=linear-functions-of-rv d=2 section=linear-functions-of-rv-sec6
? $\operatorname{Var}[X] = 0.8$. Compute $\operatorname{Var}[10X - 7]$.

**Answer:** 80

**Solution:**
**Step:** For constants $a$ and $b$, $\operatorname{Var}[aX + b] = a^2 \operatorname{Var}[X]$. The shift $b$ moves every value by the same amount, so it does not change the spread.
**Step:** Here $a = 10$ and $b = -7$. The $-7$ drops out, and $a^2 = 100$.
**Step:** $\operatorname{Var}[10X - 7] = 100 \times 0.8 = 80$.

---

:: id=linear-functions-of-rv-34 kp=linear-functions-of-rv d=3 section=linear-functions-of-rv-sec6
? $X$ takes the values $0$, $1$, $2$ and $3$ with probabilities $0.1$, $0.3$, $0.4$ and $0.2$, and $E[X] = 1.7$. Compute $\operatorname{Var}[5 - 2X]$.

**Answer:** 3.24

**Solution:**
**Step:** By the rule $\operatorname{Var}[aX + b] = a^2 \operatorname{Var}[X]$ with $a = -2$ and $b = 5$, we need $\operatorname{Var}[X]$ and then multiply by $(-2)^2 = 4$.
**Step:** Use the shortcut $\operatorname{Var}[X] = E[X^2] - (E[X])^2$. First $E[X^2] = 0^2(0.1) + 1^2(0.3) + 2^2(0.4) + 3^2(0.2) = 0 + 0.3 + 1.6 + 1.8 = 3.7$.
**Step:** Then $\operatorname{Var}[X] = 3.7 - 1.7^2 = 3.7 - 2.89 = 0.81$.
**Step:** $\operatorname{Var}[5 - 2X] = 4 \times 0.81 = 3.24$. The shift $5$ and the minus sign both drop out.

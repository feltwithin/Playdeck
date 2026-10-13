:: id=linear-functions-of-rv-01 kp=linear-functions-of-rv d=1 section=linear-functions-of-rv-sec1
? Compute $E[7]$.

**Answer:** 7

**Solution:**
**Step:** Recall the rules for a constant $c$ and for a linear function $aX + b$ of a random variable $X$:
$$E[c] = c, \quad \operatorname{Var}[c] = 0, \qquad E[aX + b] = a\,E[X] + b, \quad \operatorname{Var}[aX + b] = a^2 \operatorname{Var}[X].$$
**Step:** The number $7$ is a constant: it never changes from one observation to the next, so there is nothing random in it.
**Step:** The rule for a constant $a$ is $E[a] = a$. The long-run average of a number that never changes is that number.
**Step:** Applying the rule with $a = 7$ gives $E[7] = 7$.

---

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

:: id=linear-functions-of-rv-03 kp=linear-functions-of-rv d=1 section=linear-functions-of-rv-sec3
? $E[X] = -2$. Compute $E[4X]$.

**Answer:** -8

**Solution:**
**Step:** The scaling rule says a constant factor comes out of the expected value: $E[aX] = a\,E[X]$. Here $a = 4$.
**Step:** Substitute the given mean: $E[4X] = 4(-2)$.
**Step:** So $E[4X] = -8$. Keep the sign of $E[X]$, since the factor $4$ is positive and does not flip it.

---

:: id=linear-functions-of-rv-04 kp=linear-functions-of-rv d=1 section=linear-functions-of-rv-sec5
? $\operatorname{Var}[X] = 6$. Compute $\operatorname{Var}[3X]$.

**Answer:** 54

**Solution:**
**Step:** The scaling rule for the variance is $\operatorname{Var}[aX] = a^2 \operatorname{Var}[X]$. The factor comes out squared, because the variance is built from squared distances.
**Step:** Here $a = 3$, so $a^2 = 9$.
**Step:** $\operatorname{Var}[3X] = 9 \cdot 6 = 54$.

---

:: id=linear-functions-of-rv-05 kp=linear-functions-of-rv d=1 section=linear-functions-of-rv-sec4
? $E[X] = 5$. Compute $E[2X + 3]$.

**Answer:** 13

**Solution:**
**Step:** Recall the rules for a linear function $aX + b$ of a random variable $X$:
$$E[aX + b] = a\,E[X] + b, \qquad \operatorname{Var}[aX + b] = a^2 \operatorname{Var}[X].$$
**Step:** The expression has the form $aX + b$, with $a = 2$ and $b = 3$. For the mean, both the scale and the shift matter: $E[aX + b] = a\,E[X] + b$.
**Step:** Substitute the given mean $E[X] = 5$: $E[2X + 3] = 2(5) + 3$.
**Step:** Multiply first, then add: $10 + 3 = 13$. The scale $2$ stretches the mean, and the shift $3$ moves it up.

---

:: id=linear-functions-of-rv-06 kp=linear-functions-of-rv d=1 section=linear-functions-of-rv-sec6
? $\operatorname{Var}[X] = 3$. Compute $\operatorname{Var}[5X + 2]$.

**Answer:** 75

**Solution:**
**Step:** The expression is $aX + b$ with $a = 5$ and $b = 2$. The variance rule is $\operatorname{Var}[aX + b] = a^2 \operatorname{Var}[X]$: the shift $b$ slides every value equally, so it does not change the spread.
**Step:** The $+2$ therefore drops out, and the factor $5$ enters squared, as $25$.
**Step:** $\operatorname{Var}[5X + 2] = 25 \cdot 3 = 75$.

---

:: id=linear-functions-of-rv-07 kp=linear-functions-of-rv d=2 section=linear-functions-of-rv-sec1
? Let $k = 6$ be a constant. Compute $E[k^2 + 4]$.

**Answer:** 40

**Solution:**
**Step:** Recall the rules for a constant $c$: it never varies, so
$$E[c] = c, \qquad \operatorname{Var}[c] = 0.$$
**Step:** Since $k$ is a fixed number, $k^2 + 4$ is a fixed number too, and there is nothing random in it. Its expected value is just itself.
**Step:** Compute the number: $k^2 + 4 = 36 + 4 = 40$.
**Step:** The expected value of a constant is that constant, so $E[k^2 + 4] = 40$.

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

:: id=linear-functions-of-rv-09 kp=linear-functions-of-rv d=2 section=linear-functions-of-rv-sec3
? The number $X$ of failed units in a pack has this PMF.

| $x$ | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| $f(x)$ | 0.2 | 0.3 | 0.4 | 0.1 |

Compute $E[5X]$.

**Answer:** 7

**Solution:**
**Step:** Recall the scaling rule for the mean, and the mean of a PMF:
$$E[aX] = a\,E[X], \qquad E[X] = \sum_x x\,f(x).$$
**Step:** The scaling rule gives $E[5X] = 5\,E[X]$, so we find $E[X]$ from the PMF first.
**Step:** The mean is $E[X] = 0(0.2) + 1(0.3) + 2(0.4) + 3(0.1) = 0 + 0.3 + 0.8 + 0.3 = 1.4$.
**Step:** Scale it by the constant factor: $E[5X] = 5(1.4) = 7$, which is $5$ times the average number of failures.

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

:: id=linear-functions-of-rv-11 kp=linear-functions-of-rv d=2 section=linear-functions-of-rv-sec4
? $E[X] = -3$. Compute $E[1 - 4X]$.

**Answer:** 13

**Solution:**
**Step:** Recall the rules for a linear function $aX + b$ of a random variable $X$:
$$E[aX + b] = a\,E[X] + b, \qquad \operatorname{Var}[aX + b] = a^2 \operatorname{Var}[X].$$
**Step:** Write the expression as $aX + b$. Since $1 - 4X = (-4)X + 1$, we have $a = -4$ and $b = 1$. The minus sign belongs to $a$.
**Step:** Apply $E[aX + b] = a\,E[X] + b$: $E[1 - 4X] = -4(-3) + 1$.
**Step:** The product of two negatives is positive, so this is $12 + 1 = 13$.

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

:: id=linear-functions-of-rv-13 kp=linear-functions-of-rv d=2 section=linear-functions-of-rv-sec4
? The repair time $X$, in days, has this PMF.

| $x$ | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| $f(x)$ | 0.1 | 0.3 | 0.4 | 0.2 |

Compute $E[3X + 4]$.

**Answer:** 12.1

**Solution:**
**Step:** Recall the rule for the mean of a linear function, and the mean of a PMF:
$$E[aX + b] = a\,E[X] + b, \qquad E[X] = \sum_x x\,f(x).$$
**Step:** Here $E[3X + 4] = 3\,E[X] + 4$, so we need $E[X]$ from the PMF.
**Step:** The mean multiplies each day count by its probability: $E[X] = 0.1 + 0.6 + 1.2 + 0.8 = 2.7$.
**Step:** Apply the rule, scaling first and then shifting: $3(2.7) + 4 = 8.1 + 4 = 12.1$.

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

:: id=linear-functions-of-rv-15 kp=linear-functions-of-rv d=3 section=linear-functions-of-rv-sec3
? The number $X$ of failed units has this PMF.

| $x$ | 0 | 1 | 2 |
|---|---|---|---|
| $f(x)$ | 0.5 | 0.3 | 0.2 |

Each failed unit costs $\$8$ to replace, so the cost is $8X$. Find the expected cost, in dollars.

**Answer:** 5.6

**Solution:**
**Step:** Recall the scaling rule for the mean, which says a constant factor comes straight out of the expected value:
$$E[aX] = a\,E[X].$$
**Step:** The cost is the random variable $8X$. By the scaling rule, $E[8X] = 8\,E[X]$.
**Step:** The mean is $E[X] = 0(0.5) + 1(0.3) + 2(0.2) = 0.7$.
**Step:** So $E[8X] = 8(0.7) = 5.6$.
**Step:** The expected replacement cost is $\$5.60$ per pack. Check: it is the cost per unit times the average number of failures per pack.

---

:: id=linear-functions-of-rv-16 kp=linear-functions-of-rv d=3 section=linear-functions-of-rv-sec4
? The number $X$ of failed units has this PMF.

| $x$ | 0 | 1 | 2 |
|---|---|---|---|
| $f(x)$ | 0.5 | 0.3 | 0.2 |

A pack costs $\$50$ to prepare, and each failed unit costs another $\$8$, so the total cost is $50 + 8X$. Find the expected total cost, in dollars.

**Answer:** 55.6

**Solution:**
**Step:** Recall the rule for the mean of a linear function:
$$E[aX + b] = a\,E[X] + b.$$
**Step:** The total cost has the form $aX + b$ with $a = 8$ and $b = 50$, so $E[50 + 8X] = 8\,E[X] + 50$.
**Step:** The mean is $E[X] = 0(0.5) + 1(0.3) + 2(0.2) = 0.7$.
**Step:** Apply the rule: $8(0.7) + 50 = 5.6 + 50 = 55.6$.
**Step:** The fixed cost is added in full, because a constant is never scaled: the expected total is $\$55.60$.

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

:: id=linear-functions-of-rv-19 kp=linear-functions-of-rv d=3 section=linear-functions-of-rv-sec4
? A furnace temperature $C$ in degrees Celsius has $E[C] = 20$. The same temperature in Fahrenheit is $F = 1.8\,C + 32$. Find $E[F]$.

**Answer:** 68

**Solution:**
**Step:** Recall the rule for the mean of a linear function:
$$E[aC + b] = a\,E[C] + b.$$
**Step:** The conversion has the form $aC + b$ with $a = 1.8$ and $b = 32$, so the rule applies.
**Step:** Substitute: $E[F] = 1.8(20) + 32$.
**Step:** The product is $36$, and $36 + 32 = 68$.
**Step:** The average is $68^\circ$F. Check: converting the average temperature directly with the same formula gives the same result, which is what the rule says.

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

:: id=linear-functions-of-rv-21 kp=linear-functions-of-rv d=3 section=linear-functions-of-rv-sec4
? $X$ has this PMF.

| $x$ | 1 | 2 | 3 |
|---|---|---|---|
| $f(x)$ | 0.3 | 0.4 | 0.3 |

Compute $E[10 - 3X]$.

**Answer:** 4

**Solution:**
**Step:** Recall the rule for the mean of a linear function:
$$E[aX + b] = a\,E[X] + b.$$
**Step:** The expression is $(-3)X + 10$, so $a = -3$ and $b = 10$, and $E[10 - 3X] = -3\,E[X] + 10$.
**Step:** The mean is $E[X] = 0.3 + 0.8 + 0.9 = 2$. The PMF is symmetric about $2$, which agrees.
**Step:** Substitute: $-3(2) + 10 = -6 + 10 = 4$.
**Step:** The mean decreased because the negative factor flips the direction of the values.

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

:: id=linear-functions-of-rv-25 kp=linear-functions-of-rv d=4 section=linear-functions-of-rv-sec4
? The number $X$ of failed units has PMF $f(x) = \dfrac{x}{10}$ for $x = 1, 2, 3, 4$. Compute $E[7 - 2X]$.

**Answer:** 1

**Solution:**
**Step:** Recall the rule for the mean of a linear function, and the mean of a PMF:
$$E[aX + b] = a\,E[X] + b, \qquad E[X] = \sum_x x\,f(x).$$
**Step:** Here $E[7 - 2X] = -2\,E[X] + 7$, so we first need $E[X]$.
**Step:** The PMF is $0.1, 0.2, 0.3, 0.4$ at $x = 1, 2, 3, 4$. The mean is $E[X] = 0.1 + 0.4 + 0.9 + 1.6 = 3$.
**Step:** Substitute the mean into the rule: $E[7 - 2X] = -2(3) + 7$. The factor $-2$ keeps its sign.
**Step:** Multiply first and then add: $-6 + 7 = 1$. Check that the mean dropped from $3$ because the negative factor flips the values.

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

:: id=linear-functions-of-rv-27 kp=linear-functions-of-rv d=4 section=linear-functions-of-rv-sec4
? A sensor's raw reading $X$ has $E[X] = 12.5$. The calibrated reading is $Y = \dfrac{X - 5}{2}$. Find $E[Y]$.

**Answer:** 3.75

**Solution:**
**Step:** Recall the rules for a linear function $aX + b$ of a random variable $X$:
$$E[aX + b] = a\,E[X] + b, \qquad \operatorname{Var}[aX + b] = a^2 \operatorname{Var}[X].$$
**Step:** The rules need the form $aX + b$, so split the fraction: $Y = \dfrac{X - 5}{2} = \tfrac12 X - \tfrac52$. Thus $a = \tfrac12$ and $b = -\tfrac52$.
**Step:** Apply $E[aX + b] = a\,E[X] + b$:

$$E[Y] = \tfrac12(12.5) - \tfrac52 = 6.25 - 2.5.$$

**Step:** Evaluate: $6.25 - 2.5 = 3.75$, so $E[Y] = 3.75$.
**Step:** Check by another route: subtracting $5$ from the average gives $7.5$, and halving that gives $3.75$.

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

:: id=linear-functions-of-rv-30 kp=linear-functions-of-rv d=5 section=linear-functions-of-rv-sec4
? The number $X$ of defective chips in a tray has PMF $f(x) = \dfrac{x}{21}$ for $x = 1, 2, \dots, 6$. Compute $E[3X + 1]$. Give an exact fraction or integer.

**Answer:** 14

**Solution:**
**Step:** Recall the rule for the mean of a linear function, and the mean of a PMF:
$$E[aX + b] = a\,E[X] + b, \qquad E[X] = \sum_x x\,f(x).$$
**Step:** Here $E[3X + 1] = 3\,E[X] + 1$, so the whole problem is finding $E[X]$.
**Step:** Check the PMF first: $1 + 2 + \dots + 6 = 21$, so the probabilities $\tfrac{x}{21}$ add to $1$.
**Step:** The mean is $E[X] = \sum x \cdot \dfrac{x}{21} = \dfrac{1 + 4 + 9 + 16 + 25 + 36}{21} = \dfrac{91}{21} = \dfrac{13}{3}$.
**Step:** Apply the rule: $3\left(\tfrac{13}{3}\right) + 1 = 13 + 1$.
**Step:** So $E[3X + 1] = 14$. The $3$ cancels the denominator, which is a good sign that the arithmetic is right.

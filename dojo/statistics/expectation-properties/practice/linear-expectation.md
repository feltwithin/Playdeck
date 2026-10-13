:: id=linear-functions-of-rv-01 kp=linear-expectation d=1 section=linear-expectation-sec1
? Compute $E[7]$.

**Answer:** 7

**Solution:**
**Step:** Recall the rules for a constant $c$ and for a linear function $aX + b$ of a random variable $X$:
$$E[c] = c, \quad \operatorname{Var}[c] = 0, \qquad E[aX + b] = a\,E[X] + b, \quad \operatorname{Var}[aX + b] = a^2 \operatorname{Var}[X].$$
**Step:** The number $7$ is a constant: it never changes from one observation to the next, so there is nothing random in it.
**Step:** The rule for a constant $a$ is $E[a] = a$. The long-run average of a number that never changes is that number.
**Step:** Applying the rule with $a = 7$ gives $E[7] = 7$.

---

:: id=linear-functions-of-rv-03 kp=linear-expectation d=1 section=linear-expectation-sec2
? $E[X] = -2$. Compute $E[4X]$.

**Answer:** -8

**Solution:**
**Step:** The scaling rule says a constant factor comes out of the expected value: $E[aX] = a\,E[X]$. Here $a = 4$.
**Step:** Substitute the given mean: $E[4X] = 4(-2)$.
**Step:** So $E[4X] = -8$. Keep the sign of $E[X]$, since the factor $4$ is positive and does not flip it.

---

:: id=linear-functions-of-rv-05 kp=linear-expectation d=1 section=linear-expectation-sec3
? $E[X] = 5$. Compute $E[2X + 3]$.

**Answer:** 13

**Solution:**
**Step:** Recall the rules for a linear function $aX + b$ of a random variable $X$:
$$E[aX + b] = a\,E[X] + b, \qquad \operatorname{Var}[aX + b] = a^2 \operatorname{Var}[X].$$
**Step:** The expression has the form $aX + b$, with $a = 2$ and $b = 3$. For the mean, both the scale and the shift matter: $E[aX + b] = a\,E[X] + b$.
**Step:** Substitute the given mean $E[X] = 5$: $E[2X + 3] = 2(5) + 3$.
**Step:** Multiply first, then add: $10 + 3 = 13$. The scale $2$ stretches the mean, and the shift $3$ moves it up.

---

:: id=linear-functions-of-rv-07 kp=linear-expectation d=2 section=linear-expectation-sec1
? Let $k = 6$ be a constant. Compute $E[k^2 + 4]$.

**Answer:** 40

**Solution:**
**Step:** Recall the rules for a constant $c$: it never varies, so
$$E[c] = c, \qquad \operatorname{Var}[c] = 0.$$
**Step:** Since $k$ is a fixed number, $k^2 + 4$ is a fixed number too, and there is nothing random in it. Its expected value is just itself.
**Step:** Compute the number: $k^2 + 4 = 36 + 4 = 40$.
**Step:** The expected value of a constant is that constant, so $E[k^2 + 4] = 40$.

---

:: id=linear-functions-of-rv-09 kp=linear-expectation d=2 section=linear-expectation-sec2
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

:: id=linear-functions-of-rv-11 kp=linear-expectation d=2 section=linear-expectation-sec3
? $E[X] = -3$. Compute $E[1 - 4X]$.

**Answer:** 13

**Solution:**
**Step:** Recall the rules for a linear function $aX + b$ of a random variable $X$:
$$E[aX + b] = a\,E[X] + b, \qquad \operatorname{Var}[aX + b] = a^2 \operatorname{Var}[X].$$
**Step:** Write the expression as $aX + b$. Since $1 - 4X = (-4)X + 1$, we have $a = -4$ and $b = 1$. The minus sign belongs to $a$.
**Step:** Apply $E[aX + b] = a\,E[X] + b$: $E[1 - 4X] = -4(-3) + 1$.
**Step:** The product of two negatives is positive, so this is $12 + 1 = 13$.

---

:: id=linear-functions-of-rv-13 kp=linear-expectation d=2 section=linear-expectation-sec3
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

:: id=linear-functions-of-rv-15 kp=linear-expectation d=3 section=linear-expectation-sec2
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

:: id=linear-functions-of-rv-16 kp=linear-expectation d=3 section=linear-expectation-sec3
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

:: id=linear-functions-of-rv-19 kp=linear-expectation d=3 section=linear-expectation-sec3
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

:: id=linear-functions-of-rv-21 kp=linear-expectation d=3 section=linear-expectation-sec3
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

:: id=linear-functions-of-rv-25 kp=linear-expectation d=4 section=linear-expectation-sec3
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

:: id=linear-functions-of-rv-27 kp=linear-expectation d=4 section=linear-expectation-sec3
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

:: id=linear-functions-of-rv-30 kp=linear-expectation d=5 section=linear-expectation-sec3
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

---

:: id=linear-expectation-01 kp=linear-expectation d=1 section=linear-expectation-sec1
? Compute $E[-4.5]$.

**Answer:** -4.5

**Solution:**
**Step:** The number $-4.5$ is a constant: it takes the same value every time, with probability $1$.
**Step:** The average of a value that never changes is that value, so $E[a] = a$ for any constant. A negative constant is no different.
**Step:** So $E[-4.5] = -4.5$: the expected value of a constant is the constant itself.

---

:: id=linear-expectation-02 kp=linear-expectation d=2 section=linear-expectation-sec2
? $E[X] = 2.4$. Compute $E[-5X]$.

**Answer:** -12

**Solution:**
**Step:** Multiplying every value of $X$ by a constant multiplies the average by the same constant: $E[aX] = a\,E[X]$.
**Step:** Here $a = -5$, and the sign comes along with it. A negative factor flips every value, so it flips the mean too.
**Step:** $E[-5X] = -5 \times 2.4 = -12$.

---

:: id=linear-expectation-03 kp=linear-expectation d=2 section=linear-expectation-sec2
? $X$ takes the values $1$, $2$ and $3$ with probabilities $0.2$, $0.5$ and $0.3$. Compute $E[10X]$.

**Answer:** 21

**Solution:**
**Step:** We need $E[X]$ first, then the scaling rule $E[aX] = a\,E[X]$. Finding $E[X]$ once is quicker than working out $E[10X]$ from scratch.
**Step:** $E[X] = \sum x f(x) = 1(0.2) + 2(0.5) + 3(0.3) = 0.2 + 1 + 0.9 = 2.1$.
**Step:** $E[10X] = 10 \times 2.1 = 21$. Check: the values of $10X$ are $10$, $20$ and $30$, and $10(0.2) + 20(0.5) + 30(0.3) = 21$ agrees.

---

:: id=linear-expectation-04 kp=linear-expectation d=2 section=linear-expectation-sec3
? $E[X] = -1.5$. Compute $E[6X + 10]$.

**Answer:** 1

**Solution:**
**Step:** For constants $a$ and $b$, $E[aX + b] = a\,E[X] + b$: scale the mean by $a$, then shift it by $b$.
**Step:** Scale first: $6 \times (-1.5) = -9$. Keep the minus sign, because the mean of $X$ is negative.
**Step:** Then shift: $-9 + 10 = 1$. So $E[6X + 10] = 1$.

---

:: id=linear-expectation-05 kp=linear-expectation d=3 section=linear-expectation-sec3
? A market stall sells $X$ units a day, with $E[X] = 40$. Each unit earns $\$2.50$, and the stall costs $\$30$ a day to run, so the daily profit is $P = 2.5X - 30$ dollars. Find the expected daily profit, in dollars.

**Answer:** 70

**Solution:**
**Step:** The profit is a linear function of $X$: $P = aX + b$ with $a = 2.5$ (the earnings per unit) and $b = -30$ (the fixed cost).
**Step:** By linearity, $E[P] = a\,E[X] + b = 2.5\,E[X] - 30$. We do not need the PMF of $X$, only its mean.
**Step:** The expected earnings are $2.5 \times 40 = 100$ dollars a day.
**Step:** Subtract the cost: $E[P] = 100 - 30 = 70$. The stall expects to make $\$70$ a day.

---

:: id=linear-expectation-06 kp=linear-expectation d=3 section=linear-expectation-sec3
? $X$ takes the values $0$, $1$, $2$ and $3$ with probabilities $0.1$, $0.3$, $0.4$ and $0.2$. Compute $E[5 - 2X]$.

**Answer:** 1.6

**Solution:**
**Step:** Write $5 - 2X$ as $aX + b$ with $a = -2$ and $b = 5$. Then $E[5 - 2X] = -2\,E[X] + 5$, so we need $E[X]$.
**Step:** $E[X] = 0(0.1) + 1(0.3) + 2(0.4) + 3(0.2) = 0 + 0.3 + 0.8 + 0.6 = 1.7$.
**Step:** Scale: $-2 \times 1.7 = -3.4$. Then shift: $-3.4 + 5 = 1.6$.
**Step:** So $E[5 - 2X] = 1.6$. Check: the values of $5 - 2X$ are $5, 3, 1, -1$, and $5(0.1) + 3(0.3) + 1(0.4) - 1(0.2) = 1.6$ agrees.

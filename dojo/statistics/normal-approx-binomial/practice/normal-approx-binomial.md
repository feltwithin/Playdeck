:: id=normal-approx-binomial-01 kp=normal-approx-binomial d=1 section=normal-approx-binomial-sec1
? Which of these could be approximated with the normal approximation to the binomial?

I. The probability of getting exactly $40$ heads when a fair coin is flipped $100$ times.
II. The probability of getting exactly $10$ ones in $20$ rolls of a fair six-sided die.
III. The probability that a student gets $3$ of $5$ true/false questions right when guessing every answer.

1. I only
2. II only
3. III only
4. I and II only
5. I, II and III

**Correct:** 1

**Solution:**
**Step:** For $X \sim B(n, p)$ the normal approximation is allowed only when both $np > 5$ and $n(1 - p) > 5$. The idea is that the binomial must have room to spread on both sides, away from $0$ and $n$.
**Step:** I: $n = 100$, $p = 0.5$, so $np = 50$ and $n(1 - p) = 50$. Both exceed $5$, so I is allowed.
**Step:** II: $n = 20$, $p = \tfrac16$, so $np = \tfrac{20}{6} \approx 3.33$, which is not above $5$. II is not allowed.
**Step:** III: $n = 5$, $p = 0.5$, so $np = 2.5$, not above $5$. III is not allowed. The answer is "I only".

---

:: id=normal-approx-binomial-02 kp=normal-approx-binomial d=1 section=normal-approx-binomial-sec1
? Which of these could be approximated with the normal approximation to the binomial?

I. The probability that exactly $16$ of $40$ customers buy a drink, when each buys one with probability $0.4$.
II. The probability that $4$ of $25$ bolts are cracked, when each is cracked with probability $0.1$.
III. The probability that $130$ of $200$ voters back a measure, when each backs it with probability $0.65$.

1. I only
2. III only
3. I and II only
4. I and III only
5. II and III only

**Correct:** 4

**Solution:**
**Step:** The test is $np > 5$ and $n(1 - p) > 5$; both must hold.
**Step:** I: $np = 40 \cdot 0.4 = 16$ and $n(1 - p) = 40 \cdot 0.6 = 24$. Both exceed $5$, so I is allowed.
**Step:** II: $np = 25 \cdot 0.1 = 2.5$, which is not above $5$. II is not allowed.
**Step:** III: $np = 200 \cdot 0.65 = 130$ and $n(1 - p) = 200 \cdot 0.35 = 70$. Both exceed $5$, so III is allowed. The answer is "I and III only".

---

:: id=normal-approx-binomial-03 kp=normal-approx-binomial d=2 section=normal-approx-binomial-sec1
? Which of these could be approximated with the normal approximation to the binomial?

I. The probability that at most $4$ of $50$ lamps fail within a year, when each fails with probability $0.1$.
II. The probability that at least $20$ of $48$ coin flips are tails, using a fair coin.
III. The probability that at least $290$ of $300$ parcels arrive on time, when each arrives on time with probability $0.98$.

1. I only
2. II only
3. I and II only
4. II and III only
5. I, II and III

**Correct:** 4

**Solution:**
**Step:** The test is $np > 5$ **and** $n(1 - p) > 5$, with strict inequalities.
**Step:** I: $np = 50 \cdot 0.1 = 5$. This equals $5$ but is not greater than $5$, so I is not allowed.
**Step:** II: $np = 48 \cdot 0.5 = 24$ and $n(1 - p) = 24$. Both exceed $5$, so II is allowed.
**Step:** III: $np = 300 \cdot 0.98 = 294$ is large, and $n(1 - p) = 300 \cdot 0.02 = 6 > 5$. Both hold, so III is allowed even though $p$ is close to $1$. The answer is "II and III only".

---

:: id=normal-approx-binomial-04 kp=normal-approx-binomial d=2 section=normal-approx-binomial-sec2
? $X \sim B(75, 0.2)$. The conditions for the normal approximation hold, so $X$ is approximated by $Y \sim N(\mu, \sigma^2)$. Find $\mu$ and $\sigma^2$.

**Input:** $\mu$:
**Answer:** 15
**Input:** $\sigma^2$:
**Answer:** 12

**Solution:**
**Step:** The normal approximation matches the mean and variance of the binomial: $\mu = np$ and $\sigma^2 = np(1 - p)$.
**Step:** With $n = 75$ and $p = 0.2$: $\mu = 75 \cdot 0.2 = 15$.
**Step:** The variance is $\sigma^2 = 75 \cdot 0.2 \cdot 0.8 = 12$, so $Y \sim N(15, 12)$.
**Step:** Check: $np = 15 > 5$ and $n(1 - p) = 60 > 5$, so the approximation is allowed. Note that the second number in $N(\mu, \sigma^2)$ is the variance, not the standard deviation $\sqrt{12} \approx 3.46$.

---

:: id=normal-approx-binomial-05 kp=normal-approx-binomial d=3 section=normal-approx-binomial-sec2
? $X \sim B(150, 0.44)$ is approximated by a normal variable $Y$. Find the standard deviation $\sigma$ of $Y$. Give the answer to $2$ decimal places.

**Answer:** 6.08
**Tolerance:** 0.005

**Solution:**
**Step:** The conditions hold: $np = 150 \cdot 0.44 = 66 > 5$ and $n(1 - p) = 150 \cdot 0.56 = 84 > 5$. So the approximation applies.
**Step:** The normal variable has the binomial's mean and variance: $\mu = np$ and $\sigma^2 = np(1 - p)$.
**Step:** Compute the variance: $\sigma^2 = 150 \cdot 0.44 \cdot 0.56 = 36.96$.
**Step:** The standard deviation is the square root: $\sigma = \sqrt{36.96} \approx 6.08$.
**Step:** Check: $6.08^2 \approx 36.97$, and $\sigma$ must be much smaller than $\mu = 66$ for a sensible bell curve around it. It is.

---

:: id=normal-approx-binomial-06 kp=normal-approx-binomial d=1 section=normal-approx-binomial-sec2
? Given that $X \sim B(80, 0.5)$, use the normal approximation to the binomial to estimate $P(X = 44)$. Give the answer to $3$ decimal places.

| $z$ | 0.07 | 0.08 | 0.09 |
|---|---|---|---|
| $0.6$ | 0.7486 | 0.7517 | 0.7549 |
| $0.7$ | 0.7794 | 0.7823 | 0.7852 |
| $0.8$ | 0.8078 | 0.8106 | 0.8133 |

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $0.9$ | 0.8159 | 0.8186 | 0.8212 |
| $1.0$ | 0.8413 | 0.8438 | 0.8461 |
| $1.1$ | 0.8643 | 0.8665 | 0.8686 |

**Answer:** 0.062
**Tolerance:** 0.001

**Solution:**
**Step:** The conditions hold: $np = 40 > 5$ and $n(1 - p) = 40 > 5$. So $X \approx Y \sim N(np, np(1 - p))$ with $\mu = 40$ and $\sigma^2 = 80 \cdot 0.5 \cdot 0.5 = 20$, so $\sigma \approx 4.472$.
**Step:** The continuity correction for a single value gives $P(X = 44) \approx P(43.5 \le Y \le 44.5)$.
**Step:** Standardize each end: $z_1 = \dfrac{43.5 - 40}{4.472} \approx 0.78$ and $z_2 = \dfrac{44.5 - 40}{4.472} \approx 1.01$.
**Step:** From the tables, $\Phi(0.78) = 0.7823$ (row $0.7$, column $0.08$) and $\Phi(1.01) = 0.8438$ (row $1.0$, column $0.01$).
**Step:** Subtract: $0.8438 - 0.7823 = 0.0615$, so $P(X = 44) \approx 0.062$. Check: $44$ is about one standard deviation above the mean, so a few percent is reasonable.

---

:: id=normal-approx-binomial-07 kp=normal-approx-binomial d=1 section=normal-approx-binomial-sec2
? Given that $X \sim B(100, 0.3)$, use the normal approximation to the binomial to estimate $P(X = 33)$. Give the answer to $3$ decimal places.

| $z$ | 0.04 | 0.05 | 0.06 |
|---|---|---|---|
| $0.4$ | 0.6700 | 0.6736 | 0.6772 |
| $0.5$ | 0.7054 | 0.7088 | 0.7123 |
| $0.6$ | 0.7389 | 0.7422 | 0.7454 |

| $z$ | 0.05 | 0.06 | 0.07 |
|---|---|---|---|
| $0.6$ | 0.7422 | 0.7454 | 0.7486 |
| $0.7$ | 0.7734 | 0.7764 | 0.7794 |
| $0.8$ | 0.8023 | 0.8051 | 0.8078 |

**Answer:** 0.068
**Tolerance:** 0.001

**Solution:**
**Step:** The conditions hold: $np = 30 > 5$ and $n(1 - p) = 70 > 5$. So $X \approx Y \sim N(30, 21)$, since $\sigma^2 = 100 \cdot 0.3 \cdot 0.7 = 21$ and $\sigma = \sqrt{21} \approx 4.583$.
**Step:** The continuity correction gives $P(X = 33) \approx P(32.5 \le Y \le 33.5)$.
**Step:** Standardize: $z_1 = \dfrac{32.5 - 30}{4.583} \approx 0.55$ and $z_2 = \dfrac{33.5 - 30}{4.583} \approx 0.76$.
**Step:** From the tables, $\Phi(0.55) = 0.7088$ and $\Phi(0.76) = 0.7764$.
**Step:** Subtract: $0.7764 - 0.7088 = 0.0676$, so $P(X = 33) \approx 0.068$. Check: $33$ is just over half a standard deviation above the mean, near the peak, so about $7\%$ is plausible.

---

:: id=normal-approx-binomial-08 kp=normal-approx-binomial d=2 section=normal-approx-binomial-sec2
? Given that $X \sim B(60, 0.25)$, use the normal approximation to the binomial to estimate $P(X = 18)$. Give the answer to $3$ decimal places.

| $z$ | 0.04 | 0.05 | 0.06 |
|---|---|---|---|
| $0.6$ | 0.7389 | 0.7422 | 0.7454 |
| $0.7$ | 0.7704 | 0.7734 | 0.7764 |
| $0.8$ | 0.7995 | 0.8023 | 0.8051 |

| $z$ | 0.03 | 0.04 | 0.05 |
|---|---|---|---|
| $0.9$ | 0.8238 | 0.8264 | 0.8289 |
| $1.0$ | 0.8485 | 0.8508 | 0.8531 |
| $1.1$ | 0.8708 | 0.8729 | 0.8749 |

**Answer:** 0.077
**Tolerance:** 0.001

**Solution:**
**Step:** The conditions hold: $np = 15 > 5$ and $n(1 - p) = 45 > 5$. So $X \approx Y \sim N(15, 11.25)$, since $\sigma^2 = 60 \cdot 0.25 \cdot 0.75 = 11.25$ and $\sigma = \sqrt{11.25} \approx 3.354$.
**Step:** The continuity correction gives $P(X = 18) \approx P(17.5 \le Y \le 18.5)$.
**Step:** Standardize: $z_1 = \dfrac{17.5 - 15}{3.354} \approx 0.75$ and $z_2 = \dfrac{18.5 - 15}{3.354} \approx 1.04$.
**Step:** From the tables, $\Phi(0.75) = 0.7734$ and $\Phi(1.04) = 0.8508$.
**Step:** Subtract: $0.8508 - 0.7734 = 0.0774$, so $P(X = 18) \approx 0.077$. Check: $18$ is about one standard deviation above the mean $15$.

---

:: id=normal-approx-binomial-09 kp=normal-approx-binomial d=2 section=normal-approx-binomial-sec2
? A fair coin is flipped $200$ times. Use the normal approximation to the binomial to estimate the probability of exactly $105$ heads. Give the answer to $3$ decimal places.

| $z$ | 0.03 | 0.04 | 0.05 |
|---|---|---|---|
| $0.5$ | 0.7019 | 0.7054 | 0.7088 |
| $0.6$ | 0.7357 | 0.7389 | 0.7422 |
| $0.7$ | 0.7673 | 0.7704 | 0.7734 |

| $z$ | 0.07 | 0.08 | 0.09 |
|---|---|---|---|
| $0.6$ | 0.7486 | 0.7517 | 0.7549 |
| $0.7$ | 0.7794 | 0.7823 | 0.7852 |
| $0.8$ | 0.8078 | 0.8106 | 0.8133 |

**Answer:** 0.043
**Tolerance:** 0.001

**Solution:**
**Step:** The number of heads is $X \sim B(200, 0.5)$. Then $np = 100 > 5$ and $n(1 - p) = 100 > 5$, so $X \approx Y \sim N(100, 50)$ with $\sigma = \sqrt{50} \approx 7.071$.
**Step:** The continuity correction gives $P(X = 105) \approx P(104.5 \le Y \le 105.5)$.
**Step:** Standardize: $z_1 = \dfrac{104.5 - 100}{7.071} \approx 0.64$ and $z_2 = \dfrac{105.5 - 100}{7.071} \approx 0.78$.
**Step:** From the tables, $\Phi(0.64) = 0.7389$ and $\Phi(0.78) = 0.7823$.
**Step:** Subtract: $0.7823 - 0.7389 = 0.0434$, so the probability is about $0.043$. Check: $105$ is less than one standard deviation from the mean $100$, so a few percent is reasonable.

---

:: id=normal-approx-binomial-10 kp=normal-approx-binomial d=2 section=normal-approx-binomial-sec2
? In a town, $35\%$ of households have a pet. A random sample of $120$ households is taken. Use the normal approximation to the binomial to estimate the probability that exactly $50$ of them have a pet. Give the answer to $3$ decimal places.

| $z$ | 0.03 | 0.04 | 0.05 |
|---|---|---|---|
| $1.3$ | 0.9082 | 0.9099 | 0.9115 |
| $1.4$ | 0.9236 | 0.9251 | 0.9265 |
| $1.5$ | 0.9370 | 0.9382 | 0.9394 |

| $z$ | 0.02 | 0.03 | 0.04 |
|---|---|---|---|
| $1.5$ | 0.9357 | 0.9370 | 0.9382 |
| $1.6$ | 0.9474 | 0.9484 | 0.9495 |
| $1.7$ | 0.9573 | 0.9582 | 0.9591 |

**Answer:** 0.023
**Tolerance:** 0.001

**Solution:**
**Step:** The number with a pet is $X \sim B(120, 0.35)$. Then $np = 42 > 5$ and $n(1 - p) = 78 > 5$, so $X \approx Y \sim N(42, 27.3)$ with $\sigma = \sqrt{27.3} \approx 5.225$.
**Step:** The continuity correction gives $P(X = 50) \approx P(49.5 \le Y \le 50.5)$.
**Step:** Standardize: $z_1 = \dfrac{49.5 - 42}{5.225} \approx 1.44$ and $z_2 = \dfrac{50.5 - 42}{5.225} \approx 1.63$.
**Step:** From the tables, $\Phi(1.44) = 0.9251$ and $\Phi(1.63) = 0.9484$.
**Step:** Subtract: $0.9484 - 0.9251 = 0.0233$, so the probability is about $0.023$. Check: $50$ is about $1.5$ standard deviations above the mean, out on the shoulder of the bell, so a small probability is right.

---

:: id=normal-approx-binomial-11 kp=normal-approx-binomial d=3 section=normal-approx-binomial-sec2
? A student guesses every answer on a true/false quiz with $40$ questions. Use the normal approximation to the binomial to estimate the probability that exactly $24$ answers are correct. Give the answer to $3$ decimal places.

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $1.0$ | 0.8413 | 0.8438 | 0.8461 |
| $1.1$ | 0.8643 | 0.8665 | 0.8686 |
| $1.2$ | 0.8849 | 0.8869 | 0.8888 |

| $z$ | 0.01 | 0.02 | 0.03 |
|---|---|---|---|
| $1.3$ | 0.9049 | 0.9066 | 0.9082 |
| $1.4$ | 0.9207 | 0.9222 | 0.9236 |
| $1.5$ | 0.9345 | 0.9357 | 0.9370 |

**Answer:** 0.056
**Tolerance:** 0.001

**Solution:**
**Step:** The number correct is $X \sim B(40, 0.5)$, because each guess is right with probability $\tfrac12$. Then $np = 20 > 5$ and $n(1 - p) = 20 > 5$, so $X \approx Y \sim N(20, 10)$ with $\sigma = \sqrt{10} \approx 3.162$.
**Step:** The continuity correction gives $P(X = 24) \approx P(23.5 \le Y \le 24.5)$.
**Step:** Standardize: $z_1 = \dfrac{23.5 - 20}{3.162} \approx 1.11$ and $z_2 = \dfrac{24.5 - 20}{3.162} \approx 1.42$.
**Step:** From the tables, $\Phi(1.11) = 0.8665$ (row $1.1$, column $0.01$) and $\Phi(1.42) = 0.9222$ (row $1.4$, column $0.02$).
**Step:** Subtract: $0.9222 - 0.8665 = 0.0557$, so the probability is about $0.056$. Check: $24$ is more than a standard deviation above the mean, so well under the peak value of about $0.12$.

---

:: id=normal-approx-binomial-12 kp=normal-approx-binomial d=2 section=normal-approx-binomial-sec3
? Given that $X \sim B(150, 0.6)$, use the normal approximation to the binomial to estimate $P(X \le 85)$. Give the answer to $3$ decimal places.

| $z$ | 0.04 | 0.05 | 0.06 |
|---|---|---|---|
| $-0.8$ | 0.2005 | 0.1977 | 0.1949 |
| $-0.7$ | 0.2296 | 0.2266 | 0.2236 |
| $-0.6$ | 0.2611 | 0.2578 | 0.2546 |

**Answer:** 0.227
**Tolerance:** 0.001

**Solution:**
**Step:** The conditions hold: $np = 90 > 5$ and $n(1 - p) = 60 > 5$. So $X \approx Y \sim N(90, 36)$, since $\sigma^2 = 150 \cdot 0.6 \cdot 0.4 = 36$ and $\sigma = 6$.
**Step:** For a lower tail the boundary moves up by $0.5$: $P(X \le 85) \approx P(Y \le 85.5)$.
**Step:** Standardize: $z = \dfrac{85.5 - 90}{6} = -0.75$.
**Step:** A lower tail is read straight from the table: $P(Y \le 85.5) = \Phi(-0.75) = 0.2266$ (row $-0.7$, column $0.05$), so $P(X \le 85) \approx 0.227$.
**Step:** Check: $85$ is below the mean $90$, so the answer must be under $0.5$. It is.

---

:: id=normal-approx-binomial-13 kp=normal-approx-binomial d=2 section=normal-approx-binomial-sec3
? Given that $X \sim B(90, 0.5)$, use the normal approximation to the binomial to estimate $P(X \ge 50)$. Give the answer to $3$ decimal places.

| $z$ | 0.04 | 0.05 | 0.06 |
|---|---|---|---|
| $0.8$ | 0.7995 | 0.8023 | 0.8051 |
| $0.9$ | 0.8264 | 0.8289 | 0.8315 |
| $1.0$ | 0.8508 | 0.8531 | 0.8554 |

**Answer:** 0.171
**Tolerance:** 0.001

**Solution:**
**Step:** The conditions hold: $np = 45 > 5$ and $n(1 - p) = 45 > 5$. So $X \approx Y \sim N(45, 22.5)$, with $\sigma = \sqrt{22.5} \approx 4.743$.
**Step:** For an upper tail $X \ge 50$ the lowest value kept is $50$, so the boundary moves down by $0.5$: $P(X \ge 50) \approx P(Y \ge 49.5)$.
**Step:** Standardize: $z = \dfrac{49.5 - 45}{4.743} \approx 0.95$.
**Step:** The table gives the area to the left, so an upper tail is $1 - \Phi(0.95) = 1 - 0.8289 = 0.1711$, and $P(X \ge 50) \approx 0.171$.
**Step:** Check: $50$ is about one standard deviation above the mean, and about $16\%$ of a normal lies above one standard deviation. $0.171$ fits.

---

:: id=normal-approx-binomial-14 kp=normal-approx-binomial d=3 section=normal-approx-binomial-sec3
? Given that $X \sim B(120, 0.35)$, use the normal approximation to the binomial to estimate $P(X < 36)$. Give the answer to $3$ decimal places.

| $z$ | 0.03 | 0.04 | 0.05 |
|---|---|---|---|
| $-1.3$ | 0.0918 | 0.0901 | 0.0885 |
| $-1.2$ | 0.1093 | 0.1075 | 0.1056 |
| $-1.1$ | 0.1292 | 0.1271 | 0.1251 |

**Answer:** 0.108
**Tolerance:** 0.001

**Solution:**
**Step:** The conditions hold: $np = 42 > 5$ and $n(1 - p) = 78 > 5$. So $X \approx Y \sim N(42, 27.3)$, with $\sigma = \sqrt{27.3} \approx 5.225$.
**Step:** The sign is strict, so first rewrite: $X < 36$ means $X \le 35$. Then the continuity correction moves the boundary up by $0.5$: $P(X \le 35) \approx P(Y \le 35.5)$.
**Step:** Standardize: $z = \dfrac{35.5 - 42}{5.225} \approx -1.24$.
**Step:** A lower tail is $\Phi(-1.24) = 0.1075$ (row $-1.2$, column $0.04$), so $P(X < 36) \approx 0.108$.
**Step:** Check: $36$ lies more than one standard deviation below the mean $42$, so a probability near $10\%$ is right. (Using $36.5$ or $35$ as the boundary would be the slip.)

---

:: id=normal-approx-binomial-15 kp=normal-approx-binomial d=3 section=normal-approx-binomial-sec3
? Given that $X \sim B(200, 0.2)$, use the normal approximation to the binomial to estimate $P(X > 48)$. Give the answer to $3$ decimal places.

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $1.4$ | 0.9192 | 0.9207 | 0.9222 |
| $1.5$ | 0.9332 | 0.9345 | 0.9357 |
| $1.6$ | 0.9452 | 0.9463 | 0.9474 |

**Answer:** 0.067
**Tolerance:** 0.001

**Solution:**
**Step:** The conditions hold: $np = 40 > 5$ and $n(1 - p) = 160 > 5$. So $X \approx Y \sim N(40, 32)$, with $\sigma = \sqrt{32} \approx 5.657$.
**Step:** The sign is strict: $X > 48$ means $X \ge 49$. The lowest value kept is $49$, so the boundary is $49 - 0.5 = 48.5$ and $P(X > 48) \approx P(Y \ge 48.5)$.
**Step:** Standardize: $z = \dfrac{48.5 - 40}{5.657} \approx 1.50$.
**Step:** An upper tail is $1 - \Phi(1.50) = 1 - 0.9332 = 0.0668$, so $P(X > 48) \approx 0.067$.
**Step:** Check: $48$ is about $1.5$ standard deviations above the mean, and roughly $7\%$ of a normal lies above that.

---

:: id=normal-approx-binomial-16 kp=normal-approx-binomial d=3 section=normal-approx-binomial-sec3
? Given that $X \sim B(100, 0.5)$, use the normal approximation to the binomial to estimate $P(45 \le X \le 55)$. Give the answer to $3$ decimal places.

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $-1.2$ | 0.1151 | 0.1131 | 0.1112 |
| $-1.1$ | 0.1357 | 0.1335 | 0.1314 |
| $-1.0$ | 0.1587 | 0.1562 | 0.1539 |

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $1.0$ | 0.8413 | 0.8438 | 0.8461 |
| $1.1$ | 0.8643 | 0.8665 | 0.8686 |
| $1.2$ | 0.8849 | 0.8869 | 0.8888 |

**Answer:** 0.729
**Tolerance:** 0.001

**Solution:**
**Step:** The conditions hold: $np = 50 > 5$ and $n(1 - p) = 50 > 5$. So $X \approx Y \sim N(50, 25)$, with $\sigma = 5$.
**Step:** Both ends are included, so each end moves out by $0.5$: $P(45 \le X \le 55) \approx P(44.5 \le Y \le 55.5)$.
**Step:** Standardize: $z_1 = \dfrac{44.5 - 50}{5} = -1.10$ and $z_2 = \dfrac{55.5 - 50}{5} = 1.10$.
**Step:** From the tables, $\Phi(-1.10) = 0.1357$ and $\Phi(1.10) = 0.8643$.
**Step:** Subtract: $0.8643 - 0.1357 = 0.7286$, so the probability is about $0.729$. Check: the interval is symmetric about the mean, and $\pm 1.1$ standard deviations holds about $73\%$ of a normal.

---

:: id=normal-approx-binomial-17 kp=normal-approx-binomial d=3 section=normal-approx-binomial-sec3
? Given that $X \sim B(80, 0.4)$, use the normal approximation to the binomial to estimate $P(28 < X < 36)$. Give the answer to $3$ decimal places.

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $-0.9$ | 0.1841 | 0.1814 | 0.1788 |
| $-0.8$ | 0.2119 | 0.2090 | 0.2061 |
| $-0.7$ | 0.2420 | 0.2389 | 0.2358 |

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $0.7$ | 0.7580 | 0.7611 | 0.7642 |
| $0.8$ | 0.7881 | 0.7910 | 0.7939 |
| $0.9$ | 0.8159 | 0.8186 | 0.8212 |

**Answer:** 0.576
**Tolerance:** 0.001

**Solution:**
**Step:** The conditions hold: $np = 32 > 5$ and $n(1 - p) = 48 > 5$. So $X \approx Y \sim N(32, 19.2)$, with $\sigma = \sqrt{19.2} \approx 4.382$.
**Step:** Remove the strict signs: the whole numbers strictly between $28$ and $36$ are $29, \dots, 35$, so $P(28 < X < 36) = P(29 \le X \le 35)$.
**Step:** Correct for continuity: $P(29 \le X \le 35) \approx P(28.5 \le Y \le 35.5)$.
**Step:** Standardize: $z_1 = \dfrac{28.5 - 32}{4.382} \approx -0.80$ and $z_2 = \dfrac{35.5 - 32}{4.382} \approx 0.80$. From the tables, $\Phi(-0.80) = 0.2119$ and $\Phi(0.80) = 0.7881$.
**Step:** Subtract: $0.7881 - 0.2119 = 0.5762$, so the probability is about $0.576$. Check: $\pm 0.8$ standard deviations around the mean holds a bit more than half of a normal.

---

:: id=normal-approx-binomial-18 kp=normal-approx-binomial d=3 section=normal-approx-binomial-sec3
? An archer fires $60$ arrows, and each hits the bull's eye with probability $0.55$. Use the normal approximation to the binomial to estimate the probability that the archer hits the bull's eye more than $30$ but at most $38$ times. Give the answer to $3$ decimal places.

| $z$ | 0.04 | 0.05 | 0.06 |
|---|---|---|---|
| $-0.7$ | 0.2296 | 0.2266 | 0.2236 |
| $-0.6$ | 0.2611 | 0.2578 | 0.2546 |
| $-0.5$ | 0.2946 | 0.2912 | 0.2877 |

| $z$ | 0.02 | 0.03 | 0.04 |
|---|---|---|---|
| $1.3$ | 0.9066 | 0.9082 | 0.9099 |
| $1.4$ | 0.9222 | 0.9236 | 0.9251 |
| $1.5$ | 0.9357 | 0.9370 | 0.9382 |

**Answer:** 0.666
**Tolerance:** 0.001

**Solution:**
**Step:** The conditions hold: $np = 33 > 5$ and $n(1 - p) = 27 > 5$. So $X \approx Y \sim N(33, 14.85)$, with $\sigma = \sqrt{14.85} \approx 3.854$.
**Step:** "More than $30$" means $X \ge 31$ and "at most $38$" means $X \le 38$, so the event is $31 \le X \le 38$. The continuity correction gives $P(30.5 \le Y \le 38.5)$.
**Step:** Standardize: $z_1 = \dfrac{30.5 - 33}{3.854} \approx -0.65$ and $z_2 = \dfrac{38.5 - 33}{3.854} \approx 1.43$.
**Step:** From the tables, $\Phi(-0.65) = 0.2578$ and $\Phi(1.43) = 0.9236$.
**Step:** Subtract: $0.9236 - 0.2578 = 0.6658$, so the probability is about $0.666$. Check: the interval stretches from $0.65$ standard deviations below the mean to $1.43$ above, so roughly two thirds is plausible.

---

:: id=normal-approx-binomial-19 kp=normal-approx-binomial d=4 section=normal-approx-binomial-sec3
? Of the users of a news site, $30\%$ buy a subscription. In a random sample of $250$ users, use the normal approximation to the binomial to estimate the probability that at least $65$ but fewer than $85$ of them buy a subscription. Give the answer to $3$ decimal places.

| $z$ | 0.04 | 0.05 | 0.06 |
|---|---|---|---|
| $-1.5$ | 0.0618 | 0.0606 | 0.0594 |
| $-1.4$ | 0.0749 | 0.0735 | 0.0721 |
| $-1.3$ | 0.0901 | 0.0885 | 0.0869 |

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $1.2$ | 0.8849 | 0.8869 | 0.8888 |
| $1.3$ | 0.9032 | 0.9049 | 0.9066 |
| $1.4$ | 0.9192 | 0.9207 | 0.9222 |

**Answer:** 0.831
**Tolerance:** 0.001

**Solution:**
**Step:** The number of subscribers is $X \sim B(250, 0.3)$. Then $np = 75 > 5$ and $n(1 - p) = 175 > 5$, so $X \approx Y \sim N(75, 52.5)$ with $\sigma = \sqrt{52.5} \approx 7.246$.
**Step:** "At least $65$" is $X \ge 65$ and "fewer than $85$" is $X \le 84$, so the event is $65 \le X \le 84$.
**Step:** Correct for continuity: $P(65 \le X \le 84) \approx P(64.5 \le Y \le 84.5)$.
**Step:** Standardize: $z_1 = \dfrac{64.5 - 75}{7.246} \approx -1.45$ and $z_2 = \dfrac{84.5 - 75}{7.246} \approx 1.31$.
**Step:** From the tables, $\Phi(-1.45) = 0.0735$ and $\Phi(1.31) = 0.9049$. Subtract: $0.9049 - 0.0735 = 0.8314$.
**Step:** So the probability is about $0.831$. Check: from $1.45$ standard deviations below the mean to $1.31$ above holds a large majority of the probability.

---

:: id=normal-approx-binomial-20 kp=normal-approx-binomial d=4 section=normal-approx-binomial-sec3
? Given that $X \sim B(300, 0.1)$, use the normal approximation to the binomial to estimate $P(X \ge 36)$. Give the answer to $3$ decimal places.

| $z$ | 0.05 | 0.06 | 0.07 |
|---|---|---|---|
| $0.9$ | 0.8289 | 0.8315 | 0.8340 |
| $1.0$ | 0.8531 | 0.8554 | 0.8577 |
| $1.1$ | 0.8749 | 0.8770 | 0.8790 |

**Answer:** 0.145
**Tolerance:** 0.001

**Solution:**
**Step:** First test the conditions. $np = 300 \cdot 0.1 = 30 > 5$ and $n(1 - p) = 270 > 5$, so the approximation is allowed even though $p$ is small: the sample is large enough.
**Step:** The normal has $\mu = 30$ and $\sigma^2 = 300 \cdot 0.1 \cdot 0.9 = 27$, so $\sigma = \sqrt{27} \approx 5.196$.
**Step:** For an upper tail the boundary moves down: $P(X \ge 36) \approx P(Y \ge 35.5)$.
**Step:** Standardize: $z = \dfrac{35.5 - 30}{5.196} \approx 1.06$.
**Step:** The table gives areas to the left, so $P(Y \ge 35.5) = 1 - \Phi(1.06) = 1 - 0.8554 = 0.1446$.
**Step:** So $P(X \ge 36) \approx 0.145$. Check: $36$ is a bit over one standard deviation above the mean $30$, and about $15\%$ of a normal lies above that.

---

:: id=normal-approx-binomial-21 kp=normal-approx-binomial d=4 section=normal-approx-binomial-sec3
? Each of $100$ seeds germinates with probability $0.2$. Use the normal approximation to the binomial to estimate the probability that at least $12$ seeds germinate. Give the answer to $3$ decimal places.

| $z$ | 0.02 | 0.03 | 0.04 |
|---|---|---|---|
| $-2.2$ | 0.0132 | 0.0129 | 0.0125 |
| $-2.1$ | 0.0170 | 0.0166 | 0.0162 |
| $-2.0$ | 0.0217 | 0.0212 | 0.0207 |

**Answer:** 0.983
**Tolerance:** 0.001

**Solution:**
**Step:** The number germinating is $X \sim B(100, 0.2)$. Then $np = 20 > 5$ and $n(1 - p) = 80 > 5$, so $X \approx Y \sim N(20, 16)$ with $\sigma = 4$.
**Step:** "At least $12$" is $X \ge 12$, and the boundary moves down by $0.5$: $P(X \ge 12) \approx P(Y \ge 11.5)$.
**Step:** Standardize: $z = \dfrac{11.5 - 20}{4} = -2.125$, which rounds to $-2.13$.
**Step:** An upper tail is $1 - \Phi(z)$, so $P(Y \ge 11.5) = 1 - \Phi(-2.13)$. The table gives $\Phi(-2.13) = 0.0166$ (row $-2.1$, column $0.03$).
**Step:** So $P(X \ge 12) \approx 1 - 0.0166 = 0.9834$, about $0.983$. Check: $12$ is more than two standard deviations below the mean, so almost all the probability lies above it.

---

:: id=normal-approx-binomial-22 kp=normal-approx-binomial d=5 section=normal-approx-binomial-sec3
? A fair coin is flipped $200$ times. Use the normal approximation to the binomial to estimate the probability that the number of heads is within $10$ of the expected number, that is, that the number of heads is between $90$ and $110$ inclusive. Give the answer to $3$ decimal places.

| $z$ | 0.07 | 0.08 | 0.09 |
|---|---|---|---|
| $-1.5$ | 0.0582 | 0.0571 | 0.0559 |
| $-1.4$ | 0.0708 | 0.0694 | 0.0681 |
| $-1.3$ | 0.0853 | 0.0838 | 0.0823 |

| $z$ | 0.07 | 0.08 | 0.09 |
|---|---|---|---|
| $1.3$ | 0.9147 | 0.9162 | 0.9177 |
| $1.4$ | 0.9292 | 0.9306 | 0.9319 |
| $1.5$ | 0.9418 | 0.9429 | 0.9441 |

**Answer:** 0.861
**Tolerance:** 0.001

**Solution:**
**Step:** The number of heads is $X \sim B(200, 0.5)$. The expected number is $np = 100$, and $n(1 - p) = 100$, so both conditions hold and $X \approx Y \sim N(100, 50)$ with $\sigma = \sqrt{50} \approx 7.071$.
**Step:** The event is $90 \le X \le 110$, with both ends included, so each end moves out by $0.5$: $P(89.5 \le Y \le 110.5)$.
**Step:** Standardize: $z_1 = \dfrac{89.5 - 100}{7.071} \approx -1.48$ and $z_2 = \dfrac{110.5 - 100}{7.071} \approx 1.48$.
**Step:** From the tables, $\Phi(-1.48) = 0.0694$ and $\Phi(1.48) = 0.9306$.
**Step:** Subtract: $0.9306 - 0.0694 = 0.8612$, so the probability is about $0.861$.
**Step:** Check: the answer is symmetric about the mean, so it equals $1 - 2 \cdot 0.0694 = 0.8612$, and $\pm 1.5$ standard deviations holds about $87\%$ of a normal. Good.

---

:: id=normal-approx-binomial-23 kp=normal-approx-binomial d=4 section=normal-approx-binomial-sec3
? Given that $X \sim B(25, 0.5)$, use the normal approximation to the binomial to estimate $P(X \ge 15)$. Give the answer to $3$ decimal places.

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $0.7$ | 0.7580 | 0.7611 | 0.7642 |
| $0.8$ | 0.7881 | 0.7910 | 0.7939 |
| $0.9$ | 0.8159 | 0.8186 | 0.8212 |

**Answer:** 0.212
**Tolerance:** 0.001

**Solution:**
**Step:** First test the conditions: $np = 12.5 > 5$ and $n(1 - p) = 12.5 > 5$. Both hold, even with a modest $n = 25$, because $p = 0.5$ makes the binomial symmetric.
**Step:** The normal has $\mu = 12.5$ and $\sigma^2 = 25 \cdot 0.5 \cdot 0.5 = 6.25$, so $\sigma = 2.5$.
**Step:** For an upper tail the boundary moves down by $0.5$: $P(X \ge 15) \approx P(Y \ge 14.5)$.
**Step:** Standardize: $z = \dfrac{14.5 - 12.5}{2.5} = 0.80$.
**Step:** The upper tail is $1 - \Phi(0.80) = 1 - 0.7881 = 0.2119$, so $P(X \ge 15) \approx 0.212$.
**Step:** Check: $15$ is a bit under one standard deviation above the mean $12.5$, so around a fifth of the probability lies above it.

---

:: id=normal-approx-binomial-24 kp=normal-approx-binomial d=5 section=normal-approx-binomial-sec3
? Given that $X \sim B(100, 0.5)$, use the normal approximation to the binomial to estimate $P(X \le 40 \text{ or } X \ge 60)$. Give the answer to $3$ decimal places.

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $-2.0$ | 0.0228 | 0.0222 | 0.0217 |
| $-1.9$ | 0.0287 | 0.0281 | 0.0274 |
| $-1.8$ | 0.0359 | 0.0351 | 0.0344 |

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $1.8$ | 0.9641 | 0.9649 | 0.9656 |
| $1.9$ | 0.9713 | 0.9719 | 0.9726 |
| $2.0$ | 0.9772 | 0.9778 | 0.9783 |

**Answer:** 0.057
**Tolerance:** 0.001

**Solution:**
**Step:** The conditions hold: $np = 50 > 5$ and $n(1 - p) = 50 > 5$. So $X \approx Y \sim N(50, 25)$, with $\sigma = 5$.
**Step:** The two events cannot happen together, so add their probabilities, correcting each piece separately: $P(X \le 40) \approx P(Y \le 40.5)$ and $P(X \ge 60) \approx P(Y \ge 59.5)$.
**Step:** Standardize: $z = \dfrac{40.5 - 50}{5} = -1.90$ for the lower tail and $z = \dfrac{59.5 - 50}{5} = 1.90$ for the upper tail.
**Step:** The lower tail is $\Phi(-1.90) = 0.0287$. The upper tail is $1 - \Phi(1.90) = 1 - 0.9713 = 0.0287$.
**Step:** Add: $0.0287 + 0.0287 = 0.0574$, so the probability is about $0.057$.
**Step:** Check: the two tails are equal by symmetry, and being $1.9$ standard deviations or more from the mean is rare, a few percent at most. Plausible.

---

:: id=normal-approx-binomial-25 kp=normal-approx-binomial d=4 section=normal-approx-binomial-sec3
? $X \sim B(50, 0.4)$ is approximated by a normal variable $Y$. Which expression is the correct approximation of $P(X \le 24)$?

1. $\Phi\!\left(\dfrac{24 - 20}{\sqrt{12}}\right)$
2. $\Phi\!\left(\dfrac{24.5 - 20}{\sqrt{12}}\right)$
3. $\Phi\!\left(\dfrac{23.5 - 20}{\sqrt{12}}\right)$
4. $\Phi\!\left(\dfrac{24.5 - 20}{12}\right)$
5. $\Phi\!\left(\dfrac{24.5 - 40}{\sqrt{12}}\right)$

**Correct:** 2

**Solution:**
**Step:** The normal approximation uses the binomial's mean $\mu = np = 50 \cdot 0.4 = 20$ and variance $\sigma^2 = np(1 - p) = 50 \cdot 0.4 \cdot 0.6 = 12$, so the standardizing denominator is $\sigma = \sqrt{12}$.
**Step:** For a lower tail $X \le 24$ the continuity correction moves the boundary up by $0.5$, because the bar of $24$ extends to $24.5$. So $P(X \le 24) \approx P(Y \le 24.5)$.
**Step:** Standardizing gives $\Phi\!\left(\dfrac{24.5 - 20}{\sqrt{12}}\right)$, which is option 2.
**Step:** The other options each slip once. Option 1 skips the continuity correction. Option 3 moves the boundary the wrong way, to $23.5$. Option 4 divides by the variance $12$ instead of the standard deviation $\sqrt{12}$. Option 5 uses the wrong mean $40$ (that is $np$ for $p = 0.8$) instead of $np = 20$.

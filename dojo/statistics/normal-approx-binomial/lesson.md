---
topic: normal-approx-binomial
title: Normal approximation to the binomial
order: 281
kps:
  - key: normal-approx-binomial
    title: "Normal approximation to the binomial: check np > 5 and n(1 − p) > 5, then use Y ~ N(np, np(1 − p)) with a continuity correction and Φ"
    prerequisites: [continuity-correction/continuity-correction, normal-distribution/standardizing, binomial-mean-variance/binomial-mean-variance]
---

# Lesson: full
:: id=normal-approx-binomial-lesson minutes=18 title="Normal approximation to the binomial"

## When a binomial looks normal
:: role=tutorial kp=normal-approx-binomial

Take $X \sim B(n, p)$. When $n$ is large, exact binomial probabilities become painful: $P(X = 70)$ for $n = 150$ needs $\binom{150}{70}$, a number with more than $40$ digits, and a sum such as $P(X \le 60)$ needs sixty or so of those. A normal curve is much easier to work with, and for many binomials it is a very good fit.

The reason is the shape. A binomial with $p$ near $0.5$ is a symmetric hill, and as $n$ grows even a lopsided one smooths out into the same bell shape. We approximate $X$ by a normal variable $Y$ with the **same mean and variance** as $X$:

$$Y \sim N(\mu, \sigma^2), \qquad \mu = np, \qquad \sigma^2 = np(1 - p).$$

The approximation is only trustworthy when the binomial has room to spread out on **both** sides, away from $0$ and from $n$. The rule of thumb is

$$np > 5 \qquad\text{and}\qquad n(1 - p) > 5.$$

Here $np$ is the expected number of successes and $n(1 - p)$ the expected number of failures. If either is small, the distribution is squashed against $0$ or $n$ and is far from symmetric. For example $B(40, 0.1)$ has $np = 4$, and its bars pile up at $0, 1, 2, \dots$ with a long tail to the right, which a bell curve cannot imitate.

---

## Example: is the approximation allowed?
:: role=example kp=normal-approx-binomial id=normal-approx-binomial-sec1

Which of these could be approximated with the normal approximation to the binomial?

I. The probability that a bakery has exactly $2$ burnt loaves in a batch of $100$, when each loaf is burnt with probability $0.03$.
II. The probability of rolling at most $20$ sixes with a fair die in $90$ rolls.
III. The probability that at least $10$ of $30$ customers buy dessert, when each buys one with probability $0.4$.

**Step 1: recall the test.** For $X \sim B(n, p)$ the approximation is allowed when $np > 5$ **and** $n(1 - p) > 5$. Both must hold.

**Step 2: test situation I.** $n = 100$, $p = 0.03$.

$$np = 100 \cdot 0.03 = 3 \not> 5.$$

It fails the first condition, so I is not allowed.

**Step 3: test situation II.** $n = 90$, $p = \tfrac16$.

$$np = 90 \cdot \tfrac16 = 15 > 5, \qquad n(1 - p) = 90 \cdot \tfrac56 = 75 > 5.$$

Both hold, so II is allowed.

**Step 4: test situation III.** $n = 30$, $p = 0.4$.

$$np = 30 \cdot 0.4 = 12 > 5, \qquad n(1 - p) = 30 \cdot 0.6 = 18 > 5.$$

Both hold, so III is allowed.

**Step 5: answer.** Situations II and III only.

---

:: role=check kp=normal-approx-binomial id=normal-approx-binomial-lesson-check-1a
? Which of these could be approximated with the normal approximation to the binomial?

I. The probability of getting at least $95$ heads when a fair coin is flipped $200$ times.
II. The probability of guessing at least $10$ of $15$ five-option multiple-choice questions correctly, guessing every answer at random.
III. The probability that at least $9$ of $150$ items from a machine are defective, when each is defective with probability $0.04$.

1. I only
2. II only
3. III only
4. I and II only
5. I and III only

**Correct:** 5

**Solution:**
**Step:** Both $np > 5$ and $n(1 - p) > 5$ must hold, so test each situation.
**Step:** I: $n = 200$, $p = 0.5$, so $np = 100$ and $n(1 - p) = 100$. Both exceed $5$, so I is allowed.
**Step:** II: $n = 15$, $p = 0.2$, so $np = 3$, which is not above $5$. II is not allowed.
**Step:** III: $n = 150$, $p = 0.04$, so $np = 6 > 5$ and $n(1 - p) = 144 > 5$. III is allowed. So the answer is "I and III only".

---

:: role=check kp=normal-approx-binomial id=normal-approx-binomial-lesson-check-1b
? Which of these could be approximated with the normal approximation to the binomial?

I. The probability that exactly $5$ of $20$ coins land heads, when each lands heads with probability $0.25$.
II. The probability that $495$ or more of $500$ seeds sprout, when each sprouts with probability $0.99$.
III. The probability that at least $20$ of $60$ voters support a measure, when each supports it with probability $0.3$.

1. I only
2. II only
3. III only
4. I and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** The test needs $np > 5$ and $n(1 - p) > 5$, and the inequalities are strict.
**Step:** I: $np = 20 \cdot 0.25 = 5$. This equals $5$ but is not greater than $5$, so I fails.
**Step:** II: $n(1 - p) = 500 \cdot 0.01 = 5$, again not greater than $5$. II fails, even though $np = 495$ is huge. The failures are the rare outcome, and there are only $5$ expected of them.
**Step:** III: $np = 60 \cdot 0.3 = 18 > 5$ and $n(1 - p) = 42 > 5$. III is allowed. The answer is "III only".

---

## Computing an approximate probability
:: role=tutorial kp=normal-approx-binomial

Once the test passes, the work has four stages:

1. **Find the normal.** $\mu = np$, $\sigma^2 = np(1 - p)$, and $\sigma = \sqrt{\sigma^2}$.
2. **Correct for continuity.** Rewrite the event with $\le$ on whole numbers and move each end by $0.5$ outward, as in the previous lesson. For example $P(X = k) \approx P(k - 0.5 \le Y \le k + 0.5)$.
3. **Standardize.** Turn each boundary $y$ into $z = \dfrac{y - \mu}{\sigma}$, rounded to $2$ decimal places.
4. **Read $\Phi$.** An interval is $\Phi(z_2) - \Phi(z_1)$.

A word about rounding. Because $z$ is rounded to $2$ decimals before the table is read, a table answer can differ from a calculator's by a few thousandths. The approximation itself is not exact either, so quoting $3$ decimals is plenty.

---

## Example: a single value
:: role=example kp=normal-approx-binomial id=normal-approx-binomial-sec2

A factory makes $80$ phone cases an hour, and each is faulty with probability $0.3$. Use the normal approximation to estimate the probability that exactly $28$ cases in an hour are faulty. Give the answer to $3$ decimal places.

| $z$ | 0.04 | 0.05 | 0.06 |
|---|---|---|---|
| $0.7$ | 0.7704 | 0.7734 | 0.7764 |
| $0.8$ | 0.7995 | 0.8023 | 0.8051 |
| $0.9$ | 0.8264 | 0.8289 | 0.8315 |

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $1.0$ | 0.8413 | 0.8438 | 0.8461 |
| $1.1$ | 0.8643 | 0.8665 | 0.8686 |
| $1.2$ | 0.8849 | 0.8869 | 0.8888 |

**Step 1: model and test.** The number of faulty cases is $X \sim B(80, 0.3)$. Then $np = 24 > 5$ and $n(1 - p) = 56 > 5$, so the approximation is allowed.

**Step 2: find the normal.**

$$\mu = np = 80 \cdot 0.3 = 24, \qquad \sigma^2 = np(1 - p) = 80 \cdot 0.3 \cdot 0.7 = 16.8, \qquad \sigma = \sqrt{16.8} \approx 4.099.$$

So $X \approx Y \sim N(24, 16.8)$.

**Step 3: continuity correction.**

$$P(X = 28) \approx P(27.5 \le Y \le 28.5).$$

**Step 4: standardize each end.**

$$z_1 = \frac{27.5 - 24}{4.099} \approx 0.85, \qquad z_2 = \frac{28.5 - 24}{4.099} \approx 1.10.$$

**Step 5: read $\Phi$.** Row $0.8$, column $0.05$ gives $\Phi(0.85) = 0.8023$. Row $1.1$, column $0.00$ gives $\Phi(1.10) = 0.8643$.

**Step 6: subtract.**

$$P(27.5 \le Y \le 28.5) = \Phi(1.10) - \Phi(0.85) = 0.8643 - 0.8023 = 0.0620.$$

So $P(X = 28) \approx 0.062$.

**Step 7: check.** $28$ is a little above the mean $24$ (less than one standard deviation), and a single value near the middle of a bell with $\sigma \approx 4$ should have a probability of a few percent. $0.062$ fits.

---

:: role=check kp=normal-approx-binomial id=normal-approx-binomial-lesson-check-2a
? Each of $90$ seedlings survives a frost with probability $0.4$. Use the normal approximation to the binomial to estimate the probability that exactly $31$ survive. Give the answer to $3$ decimal places.

| $z$ | 0.07 | 0.08 | 0.09 |
|---|---|---|---|
| $-1.2$ | 0.1020 | 0.1003 | 0.0985 |
| $-1.1$ | 0.1210 | 0.1190 | 0.1170 |
| $-1.0$ | 0.1423 | 0.1401 | 0.1379 |

| $z$ | 0.06 | 0.07 | 0.08 |
|---|---|---|---|
| $-1.0$ | 0.1446 | 0.1423 | 0.1401 |
| $-0.9$ | 0.1685 | 0.1660 | 0.1635 |
| $-0.8$ | 0.1949 | 0.1922 | 0.1894 |

**Answer:** 0.047
**Tolerance:** 0.001

**Solution:**
**Step:** $X \sim B(90, 0.4)$ has $np = 36 > 5$ and $n(1 - p) = 54 > 5$, so $X \approx Y \sim N(np, np(1 - p))$ with $\mu = 36$ and $\sigma^2 = 90 \cdot 0.4 \cdot 0.6 = 21.6$, so $\sigma \approx 4.648$.
**Step:** The continuity correction gives $P(X = 31) \approx P(30.5 \le Y \le 31.5)$.
**Step:** Standardize: $z_1 = \dfrac{30.5 - 36}{4.648} \approx -1.18$ and $z_2 = \dfrac{31.5 - 36}{4.648} \approx -0.97$.
**Step:** From the tables, $\Phi(-1.18) = 0.1190$ (row $-1.1$, column $0.08$) and $\Phi(-0.97) = 0.1660$ (row $-0.9$, column $0.07$).
**Step:** Subtract: $0.1660 - 0.1190 = 0.0470$, so $P(X = 31) \approx 0.047$. Check: $31$ is about one standard deviation below the mean $36$, so a few percent is reasonable.

---

:: role=check kp=normal-approx-binomial id=normal-approx-binomial-lesson-check-2b
? A call centre answers a call in under a minute with probability $0.2$. Of $150$ calls, use the normal approximation to the binomial to estimate the probability that exactly $35$ are answered in under a minute. Give the answer to $3$ decimal places.

| $z$ | 0.01 | 0.02 | 0.03 |
|---|---|---|---|
| $0.8$ | 0.7910 | 0.7939 | 0.7967 |
| $0.9$ | 0.8186 | 0.8212 | 0.8238 |
| $1.0$ | 0.8438 | 0.8461 | 0.8485 |

| $z$ | 0.01 | 0.02 | 0.03 |
|---|---|---|---|
| $1.0$ | 0.8438 | 0.8461 | 0.8485 |
| $1.1$ | 0.8665 | 0.8686 | 0.8708 |
| $1.2$ | 0.8869 | 0.8888 | 0.8907 |

**Answer:** 0.047
**Tolerance:** 0.001

**Solution:**
**Step:** $X \sim B(150, 0.2)$ has $np = 30 > 5$ and $n(1 - p) = 120 > 5$, so $X \approx Y \sim N(np, np(1 - p))$ with $\mu = 30$ and $\sigma^2 = 150 \cdot 0.2 \cdot 0.8 = 24$, so $\sigma \approx 4.899$.
**Step:** The continuity correction gives $P(X = 35) \approx P(34.5 \le Y \le 35.5)$.
**Step:** Standardize: $z_1 = \dfrac{34.5 - 30}{4.899} \approx 0.92$ and $z_2 = \dfrac{35.5 - 30}{4.899} \approx 1.12$.
**Step:** From the tables, $\Phi(0.92) = 0.8212$ and $\Phi(1.12) = 0.8686$.
**Step:** Subtract: $0.8686 - 0.8212 = 0.0474$, so $P(X = 35) \approx 0.047$. Check: $35$ is a little over one standard deviation above the mean, so a small probability is right.

---

## Ranges and tails
:: role=tutorial kp=normal-approx-binomial

The same four stages handle a range. Three situations come up:

- **An interval**, such as $P(a \le X \le b)$: correct both ends, standardize both, and subtract, $\Phi(z_2) - \Phi(z_1)$.
- **A lower tail**, such as $P(X \le b)$: only the right end matters, so the answer is $\Phi(z)$ for the corrected boundary $b + 0.5$.
- **An upper tail**, such as $P(X \ge a)$: the answer is $1 - \Phi(z)$ for the corrected boundary $a - 0.5$, because the table gives the area to the *left*.

Strict signs are handled before anything else: $X > m$ means $X \ge m + 1$ and $X < n$ means $X \le n - 1$. Counting words matter too. "At least $20$" is $X \ge 20$, "more than $20$" is $X \ge 21$, "at most $20$" is $X \le 20$ and "fewer than $20$" is $X \le 19$.

---

## Example: an interval
:: role=example kp=normal-approx-binomial id=normal-approx-binomial-sec3

In a survey, each of $120$ people owns an electric bike with probability $0.35$. Use the normal approximation to estimate the probability that more than $35$ but fewer than $48$ of them own one. Give the answer to $3$ decimal places.

| $z$ | 0.03 | 0.04 | 0.05 |
|---|---|---|---|
| $-1.3$ | 0.0918 | 0.0901 | 0.0885 |
| $-1.2$ | 0.1093 | 0.1075 | 0.1056 |
| $-1.1$ | 0.1292 | 0.1271 | 0.1251 |

| $z$ | 0.04 | 0.05 | 0.06 |
|---|---|---|---|
| $0.9$ | 0.8264 | 0.8289 | 0.8315 |
| $1.0$ | 0.8508 | 0.8531 | 0.8554 |
| $1.1$ | 0.8729 | 0.8749 | 0.8770 |

**Step 1: model and test.** $X \sim B(120, 0.35)$. Then $np = 42 > 5$ and $n(1 - p) = 78 > 5$, so the approximation is allowed.

**Step 2: find the normal.**

$$\mu = 120 \cdot 0.35 = 42, \qquad \sigma^2 = 120 \cdot 0.35 \cdot 0.65 = 27.3, \qquad \sigma = \sqrt{27.3} \approx 5.225.$$

**Step 3: remove the strict signs.** The whole numbers strictly between $35$ and $48$ are $36, \dots, 47$, so $P(35 < X < 48) = P(36 \le X \le 47)$.

**Step 4: continuity correction.** Move each end outward by $0.5$:

$$P(36 \le X \le 47) \approx P(35.5 \le Y \le 47.5).$$

**Step 5: standardize.**

$$z_1 = \frac{35.5 - 42}{5.225} \approx -1.24, \qquad z_2 = \frac{47.5 - 42}{5.225} \approx 1.05.$$

**Step 6: read $\Phi$ and subtract.** $\Phi(-1.24) = 0.1075$ and $\Phi(1.05) = 0.8531$, so

$$P(-1.24 \le Z \le 1.05) = 0.8531 - 0.1075 = 0.7456.$$

So the probability is about $0.746$.

**Step 7: check.** The interval runs from about $1.2$ standard deviations below the mean to about $1$ above, so it should hold most of the probability, roughly three quarters. $0.746$ fits.

---

:: role=check kp=normal-approx-binomial id=normal-approx-binomial-lesson-check-3a
? A fair coin is flipped $60$ times. Use the normal approximation to the binomial to estimate the probability of more than $24$ but at most $33$ heads. Give the answer to $3$ decimal places.

| $z$ | 0.01 | 0.02 | 0.03 |
|---|---|---|---|
| $-1.5$ | 0.0655 | 0.0643 | 0.0630 |
| $-1.4$ | 0.0793 | 0.0778 | 0.0764 |
| $-1.3$ | 0.0951 | 0.0934 | 0.0918 |

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $0.8$ | 0.7881 | 0.7910 | 0.7939 |
| $0.9$ | 0.8159 | 0.8186 | 0.8212 |
| $1.0$ | 0.8413 | 0.8438 | 0.8461 |

**Answer:** 0.738
**Tolerance:** 0.001

**Solution:**
**Step:** $X \sim B(60, 0.5)$ has $np = 30 > 5$ and $n(1 - p) = 30 > 5$, so $X \approx Y \sim N(30, 15)$ with $\sigma = \sqrt{15} \approx 3.873$.
**Step:** "More than $24$" is $X \ge 25$ and "at most $33$" is $X \le 33$, so the event is $25 \le X \le 33$. The continuity correction gives $P(24.5 \le Y \le 33.5)$.
**Step:** Standardize: $z_1 = \dfrac{24.5 - 30}{3.873} \approx -1.42$ and $z_2 = \dfrac{33.5 - 30}{3.873} \approx 0.90$.
**Step:** From the tables, $\Phi(-1.42) = 0.0778$ and $\Phi(0.90) = 0.8159$.
**Step:** Subtract: $0.8159 - 0.0778 = 0.7381$, so the probability is about $0.738$. Check: from $1.4$ standard deviations below the mean to $0.9$ above holds most of the probability.

---

:: role=check kp=normal-approx-binomial id=normal-approx-binomial-lesson-check-3b
? Each of $200$ pupils walks to school with probability $0.45$. Use the normal approximation to the binomial to estimate the probability that at least $81$ but fewer than $99$ pupils walk. Give the answer to $3$ decimal places.

| $z$ | 0.04 | 0.05 | 0.06 |
|---|---|---|---|
| $-1.4$ | 0.0749 | 0.0735 | 0.0721 |
| $-1.3$ | 0.0901 | 0.0885 | 0.0869 |
| $-1.2$ | 0.1075 | 0.1056 | 0.1038 |

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $1.1$ | 0.8643 | 0.8665 | 0.8686 |
| $1.2$ | 0.8849 | 0.8869 | 0.8888 |
| $1.3$ | 0.9032 | 0.9049 | 0.9066 |

**Answer:** 0.798
**Tolerance:** 0.001

**Solution:**
**Step:** $X \sim B(200, 0.45)$ has $np = 90 > 5$ and $n(1 - p) = 110 > 5$, so $X \approx Y \sim N(90, 49.5)$ with $\sigma = \sqrt{49.5} \approx 7.036$.
**Step:** "At least $81$" is $X \ge 81$ and "fewer than $99$" is $X \le 98$, so the event is $81 \le X \le 98$. The continuity correction gives $P(80.5 \le Y \le 98.5)$.
**Step:** Standardize: $z_1 = \dfrac{80.5 - 90}{7.036} \approx -1.35$ and $z_2 = \dfrac{98.5 - 90}{7.036} \approx 1.21$.
**Step:** From the tables, $\Phi(-1.35) = 0.0885$ and $\Phi(1.21) = 0.8869$.
**Step:** Subtract: $0.8869 - 0.0885 = 0.7984$, so the probability is about $0.798$. Check: the interval spans about $1.35$ standard deviations below the mean to $1.21$ above, so roughly $80\%$ is right.

# Lesson: recap
:: id=normal-approx-binomial-recap minutes=3 title="Recap: normal approximation to the binomial"

## Normal approximation to the binomial
:: role=tutorial kp=normal-approx-binomial

For $X \sim B(n, p)$ the approximation is allowed when $np > 5$ and $n(1 - p) > 5$. Then

$$X \approx Y \sim N\big(np,\; np(1 - p)\big).$$

1. **Test** both conditions.
2. **Find** $\mu = np$ and $\sigma = \sqrt{np(1 - p)}$.
3. **Correct for continuity**: rewrite on whole numbers with $\le$, then move each end $0.5$ outward.
4. **Standardize** with $z = \dfrac{y - \mu}{\sigma}$ to $2$ decimals, and read $\Phi$. An interval is $\Phi(z_2) - \Phi(z_1)$, a lower tail is $\Phi(z)$ and an upper tail is $1 - \Phi(z)$.

Fresh example: $X \sim B(100, 0.5)$, $P(X \le 45)$: $\mu = 50$, $\sigma = 5$, boundary $45.5$, $z = -0.9$, so $P \approx \Phi(-0.90) = 0.1841$.

---
topic: multinomial
title: The multinomial distribution
order: 351
kps:
  - key: multinomial
    title: "P(X1 = x1, …, Xk = xk) = n!/(x1! ⋯ xk!) p1^x1 ⋯ pk^xk for k categories, at a point, over an interval and in context, with binomial marginals"
    prerequisites: [trinomial/trinomial]
---

# Lesson: full
:: id=multinomial-lesson minutes=18 title="The multinomial distribution"

## From three outcomes to $k$
:: role=tutorial kp=multinomial

The trinomial distribution counts trials with three outcomes. Nothing in its argument depends on the number three. A trial may have $k$ outcomes: a customer picks one of four flavours, a die lands on one of six faces, a survey answer is one of five ratings. We repeat the trial $n$ times, independently, and count how often each outcome occurs.

Let outcome $i$ have probability $p_i$, with $p_1 + p_2 + \dots + p_k = 1$, and let $X_i$ be the number of trials that give outcome $i$. Then $X_1 + X_2 + \dots + X_k = n$, and we write

$$X = (X_1, \dots, X_k) \sim \mathrm{Multinomial}\big(n, (p_1, \dots, p_k)\big).$$

The reasoning is the same as before. One particular order of outcomes with counts $x_1, \dots, x_k$ has probability $p_1^{x_1}\cdots p_k^{x_k}$, because the trials are independent. The number of different orders is the number of ways to arrange $x_1$ copies of outcome $1$, $x_2$ copies of outcome $2$ and so on, which is a permutation of similar objects:

$$P(X_1 = x_1, \dots, X_k = x_k) = \frac{n!}{x_1!\,x_2!\cdots x_k!}\;p_1^{x_1}p_2^{x_2}\cdots p_k^{x_k}.$$

The counts $x_i$ are non-negative integers that add to $n$. With $k = 2$ this is the binomial pmf and with $k = 3$ it is the trinomial pmf.

---

## Example: one point, with a missing probability and a missing count
:: role=example kp=multinomial id=multinomial-sec1

$X \sim \mathrm{Multinomial}\big(8, (p_1, 0.15, 0.25, 0.4)\big)$. Find $P(X_2 = 2, X_3 = 3, X_4 = 2)$.

**Step 1: recall the pmf.** $P(X_1 = x_1, \dots, X_4 = x_4) = \dfrac{n!}{x_1!\,x_2!\,x_3!\,x_4!}p_1^{x_1}p_2^{x_2}p_3^{x_3}p_4^{x_4}$. It needs every count and every probability, and we are missing $x_1$ and $p_1$.

**Step 2: the missing probability.** The four probabilities add to $1$, so $p_1 = 1 - 0.15 - 0.25 - 0.4 = 0.2$.

**Step 3: the missing count.** The four counts add to $n = 8$, so $x_1 = 8 - 2 - 3 - 2 = 1$. So the event is $\{X_1 = 1, X_2 = 2, X_3 = 3, X_4 = 2\}$.

**Step 4: the coefficient.** $\dfrac{8!}{1!\,2!\,3!\,2!} = \dfrac{40320}{24} = 1680$.

**Step 5: the product of powers.** $(0.2)^1(0.15)^2(0.25)^3(0.4)^2$ is small, so multiply in pieces: $0.2 \times 0.0225 = 0.0045$, then $0.0045 \times 0.015625 = 0.0000703125$, then $0.0000703125 \times 0.16 = 0.00001125$.

**Step 6: multiply.** $1680 \times 0.00001125 = 0.0189$.

---

:: role=check kp=multinomial id=multinomial-lesson-check-1a
? $X \sim \mathrm{Multinomial}\big(5, (0.2, 0.2, 0.3, 0.3)\big)$. Find $P(X_1 = 1, X_2 = 1, X_3 = 2, X_4 = 1)$.

**Answer:** 0.0648

**Solution:**
**Step:** The pmf is $\frac{n!}{x_1!\cdots x_k!}p_1^{x_1}\cdots p_k^{x_k}$. The counts $1 + 1 + 2 + 1 = 5$ add to $n$, so it applies directly. The coefficient is $\frac{5!}{1!\,1!\,2!\,1!} = 60$.

**Step:** One order has probability $(0.2)(0.2)(0.3)^2(0.3) = 0.04 \times 0.09 \times 0.3 = 0.00108$, so the answer is $60 \times 0.00108 = 0.0648$.

---

:: role=check kp=multinomial id=multinomial-lesson-check-1b
? $X \sim \mathrm{Multinomial}\big(7, (0.1, 0.3, p_3, 0.4)\big)$. Find $P(X_1 = 1, X_2 = 2, X_3 = 2)$.

**Answer:** 0.036288

**Solution:**
**Step:** One probability and one count are missing. The probabilities add to $1$, so $p_3 = 1 - 0.1 - 0.3 - 0.4 = 0.2$. The counts add to $7$, so $x_4 = 7 - 1 - 2 - 2 = 2$.

**Step:** The coefficient is $\frac{7!}{1!\,2!\,2!\,2!} = 630$ and one order has probability $(0.1)(0.3)^2(0.2)^2(0.4)^2 = 0.1 \times 0.09 \times 0.04 \times 0.16 = 0.0000576$. So the answer is $630 \times 0.0000576 = 0.036288$.

---

## Probabilities over a range
:: role=tutorial kp=multinomial

A range condition such as $X_2 \ge 1$ or $1 < X_2 \le 3$ allows several outcomes. List every tuple of counts that fits, use the sum rule $x_k = n - x_1 - \dots - x_{k-1}$ to fill in the count nobody mentioned, compute the pmf for each tuple, and add. Different tuples cannot occur together, so their probabilities add.

Two cautions. First, no count can be negative, so the upper end of a range is often cut short by the total $n$. Second, a count of $0$ is allowed: $0! = 1$ and $p^0 = 1$, so a zero count simply drops out of the formula.

---

## Example: an interval
:: role=example kp=multinomial id=multinomial-sec2

$X \sim \mathrm{Multinomial}\big(6, (0.3, 0.1, 0.2, 0.4)\big)$. Find $P(X_1 = 2, 1 < X_2 \le 3, X_3 = 1)$.

**Step 1: list the tuples.** $X_2$ is $2$ or $3$. The unmentioned count is $x_4 = 6 - 2 - x_2 - 1 = 3 - x_2$, which must be at least $0$. Both values work: $(2, 2, 1, 1)$ and $(2, 3, 1, 0)$.

**Step 2: first tuple.** $\dfrac{6!}{2!\,2!\,1!\,1!}(0.3)^2(0.1)^2(0.2)(0.4) = 180 \times 0.09 \times 0.01 \times 0.08 = 0.01296$.

**Step 3: second tuple.** $\dfrac{6!}{2!\,3!\,1!\,0!}(0.3)^2(0.1)^3(0.2)(0.4)^0 = 60 \times 0.09 \times 0.001 \times 0.2 = 0.00108$.

**Step 4: add.** $P = 0.01296 + 0.00108 = 0.01404$.

---

:: role=check kp=multinomial id=multinomial-lesson-check-2a
? $X \sim \mathrm{Multinomial}\big(6, (0.2, 0.3, 0.4, 0.1)\big)$. Find $P(X_1 = 1, 1 \le X_2 \le 2, X_3 = 2)$.

**Answer:** 0.06912

**Solution:**
**Step:** The unmentioned count is $x_4 = 6 - 1 - x_2 - 2 = 3 - x_2$, so $x_2 = 1$ gives $(1, 1, 2, 2)$ and $x_2 = 2$ gives $(1, 2, 2, 1)$. Both are allowed.

**Step:** The first is $\frac{6!}{1!\,1!\,2!\,2!}(0.2)(0.3)(0.4)^2(0.1)^2 = 180 \times 0.0000960 = 0.01728$ and the second is $\frac{6!}{1!\,2!\,2!\,1!}(0.2)(0.3)^2(0.4)^2(0.1) = 180 \times 0.000288 = 0.05184$. Adding gives $0.06912$.

---

:: role=check kp=multinomial id=multinomial-lesson-check-2b
? $X \sim \mathrm{Multinomial}\big(5, (0.25, 0.25, 0.25, 0.25)\big)$. Find $P(X_1 \ge 2, X_2 = 1, X_3 = 1)$.

**Answer:** 0.078125

**Solution:**
**Step:** The unmentioned count is $x_4 = 5 - x_1 - 1 - 1 = 3 - x_1$, which must be at least $0$. With $x_1 \ge 2$ the allowed values are $x_1 = 2$ and $x_1 = 3$, giving the tuples $(2, 1, 1, 1)$ and $(3, 1, 1, 0)$.

**Step:** Every tuple has the same probability of one order, $(0.25)^5 = 0.0009765625$. The coefficients are $\frac{5!}{2!\,1!\,1!\,1!} = 60$ and $\frac{5!}{3!\,1!\,1!\,0!} = 20$, which total $80$.

**Step:** So the probability is $80 \times 0.0009765625 = 0.078125$.

---

## Multinomial problems in words
:: role=tutorial kp=multinomial

In a word problem the $k$ categories must cover every possible result of one trial and exclude each other, so their probabilities add to $1$. If the problem gives only some categories, the rest are one more category called "other" with whatever probability is left. Say what a trial is, what $n$ is, what the categories are and which counts the question fixes, then use the pmf. Any category the question does not mention takes the leftover count.

---

## Example: a word problem
:: role=example kp=multinomial id=multinomial-sec3

At a café, each customer independently orders coffee with probability $0.4$, tea with probability $0.3$, juice with probability $0.2$ and nothing from the bar with probability $0.1$. Among $8$ customers, find the probability that $3$ order coffee, $2$ order tea and $2$ order juice.

**Step 1: model it.** A trial is one customer, and there are $n = 8$ of them. The four categories are exclusive and add to $1$, so $X = (X_1, X_2, X_3, X_4) \sim \mathrm{Multinomial}\big(8, (0.4, 0.3, 0.2, 0.1)\big)$.

**Step 2: the missing count.** The question fixes $x_1 = 3$, $x_2 = 2$, $x_3 = 2$. The remaining customers order nothing, so $x_4 = 8 - 3 - 2 - 2 = 1$.

**Step 3: substitute.**

$$\frac{8!}{3!\,2!\,2!\,1!}(0.4)^3(0.3)^2(0.2)^2(0.1) = 1680 \times 0.064 \times 0.09 \times 0.04 \times 0.1 = 0.038707.$$

**Step 4: interpret.** About a $3.9\%$ chance of exactly this mix.

---

:: role=check kp=multinomial id=multinomial-lesson-check-3a
? A school bus is early with probability $0.5$, on time with probability $0.2$, up to five minutes late with probability $0.2$ and more than five minutes late with probability $0.1$, independently each morning. Over $6$ mornings, find the probability that it is early on $3$ mornings, on time on $2$ and up to five minutes late on $1$.

**Answer:** 0.06

**Solution:**
**Step:** Each morning is a trial, so $n = 6$ and $X \sim \mathrm{Multinomial}\big(6, (0.5, 0.2, 0.2, 0.1)\big)$. The counts given are $(3, 2, 1)$, so the last count is $x_4 = 6 - 3 - 2 - 1 = 0$.

**Step:** The coefficient is $\frac{6!}{3!\,2!\,1!\,0!} = 60$ and the probability of one order is $(0.5)^3(0.2)^2(0.2) = 0.125 \times 0.04 \times 0.2 = 0.001$, using $(0.1)^0 = 1$. So the answer is $60 \times 0.001 = 0.06$.

---

:: role=check kp=multinomial id=multinomial-lesson-check-3b
? In a game, a spinner lands on red with probability $0.4$, blue with $0.3$, green with $0.2$ and yellow with $0.1$. In $9$ independent spins, find the probability of $4$ red, $3$ blue, $1$ green and $1$ yellow. Round to $4$ decimal places.

**Answer:** 0.0348
**Tolerance:** 0.0001

**Solution:**
**Step:** Each spin is a trial, so $n = 9$ and $X \sim \mathrm{Multinomial}\big(9, (0.4, 0.3, 0.2, 0.1)\big)$. All four counts $4 + 3 + 1 + 1 = 9$ are given.

**Step:** The coefficient is $\frac{9!}{4!\,3!\,1!\,1!} = 2520$, and one order has probability $(0.4)^4(0.3)^3(0.2)(0.1) = 0.0256 \times 0.027 \times 0.02 = 0.000013824$. The answer is $2520 \times 0.000013824 = 0.034836 \approx 0.0348$.

---

## Each count alone is binomial
:: role=tutorial kp=multinomial

Pick one outcome, say outcome $i$, and call every other result "not $i$". Each trial either gives outcome $i$, with probability $p_i$, or not, independently of the others. So

$$X_i \sim B(n, p_i).$$

A question about a single count therefore needs only the binomial pmf, however many categories there are. This includes "at least" questions, which use the complement.

The counts together are **not independent**. They must add to $n$, so a large $X_1$ leaves fewer trials for the rest.

---

## Example: a single count
:: role=example kp=multinomial id=multinomial-sec4

$X \sim \mathrm{Multinomial}\big(12, (0.1, 0.2, 0.3, 0.4)\big)$. Find $P(X_3 = 3)$.

**Step 1: choose the model.** Only $X_3$ appears in the question, so use its marginal distribution. Outcome $3$ has probability $0.3$ on each of $12$ trials, so $X_3 \sim B(12, 0.3)$.

**Step 2: binomial pmf.** $P(X_3 = k) = \dbinom{12}{k}(0.3)^k(0.7)^{12-k}$.

**Step 3: substitute.** $P(X_3 = 3) = \dbinom{12}{3}(0.3)^3(0.7)^9 = 220 \times 0.027 \times 0.040353607 \approx 0.2397$.

**Step 4: why not the multinomial pmf?** The other three counts are not fixed, so we would have to sum the multinomial pmf over every split of the remaining $9$ trials. The binomial answer is the same total, found at once.

---

:: role=check kp=multinomial id=multinomial-lesson-check-4a
? $X \sim \mathrm{Multinomial}\big(8, (0.2, 0.3, 0.4, 0.1)\big)$. Find $P(X_1 = 2)$. Round to $4$ decimal places.

**Answer:** 0.2936
**Tolerance:** 0.0001

**Solution:**
**Step:** The count $X_1$ is binomial, $X_1 \sim B(8, 0.2)$, since each of the $8$ trials gives outcome $1$ with probability $0.2$.

**Step:** $P(X_1 = 2) = \binom82(0.2)^2(0.8)^6 = 28 \times 0.04 \times 0.262144 \approx 0.2936$.

---

:: role=check kp=multinomial id=multinomial-lesson-check-4b
? $X \sim \mathrm{Multinomial}\big(3, (0.25, 0.25, 0.25, 0.25)\big)$. Which statement is true?

1. $X_1$ and $X_2$ are independent, because $p_1 = p_2$
2. $X_1$ and $X_2$ are independent, because each is binomial
3. $X_1$ and $X_2$ are dependent, because $P(X_1 = 3, X_2 = 3) = 0$ but $P(X_1 = 3)P(X_2 = 3) > 0$
4. $X_1$ and $X_2$ are dependent, because $X_1$ is not binomial
5. $X_1$ and $X_2$ are independent, because the $3$ trials are independent

**Correct:** 3

**Solution:**
**Step:** Independence would need $P(X_1 = x_1, X_2 = x_2) = P(X_1 = x_1)P(X_2 = x_2)$ for every pair. We test $(3, 3)$.

**Step:** Both counts cannot be $3$ when there are only $3$ trials, so $P(X_1 = 3, X_2 = 3) = 0$. But $P(X_1 = 3) = (0.25)^3 > 0$ and $P(X_2 = 3) = (0.25)^3 > 0$, so their product is positive. The counts are dependent.

**Step:** The wrong options fail for these reasons. Equal probabilities or being binomial does not make two variables independent (options 1 and 2), and $X_1$ is binomial (option 4). Independent trials do not make the counts independent, because the counts must add to $n$ (option 5).

---

# Lesson: recap
:: id=multinomial-recap minutes=3 title="Recap: the multinomial distribution"

## The multinomial distribution
:: role=tutorial kp=multinomial

For $n$ independent trials with $k$ outcomes of probabilities $p_1 + \dots + p_k = 1$, the counts add to $n$ and

$$P(X_1 = x_1, \dots, X_k = x_k) = \frac{n!}{x_1!\cdots x_k!}\,p_1^{x_1}\cdots p_k^{x_k}.$$

- A missing $p$ is $1$ minus the others. A missing count is $n$ minus the others.
- For a range, list every allowed tuple, compute each term and add.
- Each count alone is binomial, $X_i \sim B(n, p_i)$, but the counts are dependent.

For example, $n = 4$ and $p = (0.25, 0.25, 0.25, 0.25)$ give $P(X = (1, 1, 1, 1)) = 24 \times (0.25)^4 = 0.09375$.

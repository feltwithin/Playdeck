---
topic: trinomial
title: The trinomial distribution
order: 350
kps:
  - key: trinomial
    title: "P(X1 = x1, X2 = x2, X3 = x3) = n!/(x1! x2! x3!) p1^x1 p2^x2 p3^x3, at a point, over an interval and in context, with binomial marginals"
    prerequisites: [permutations-with-repetition/permutations-of-similar-objects, binomial-modeling/binomial-modeling, independence-discrete/independence-discrete]
---

# Lesson: full
:: id=trinomial-lesson minutes=20 title="The trinomial distribution"

## Three outcomes instead of two
:: role=tutorial kp=trinomial

The binomial distribution counts successes when each trial has two outcomes. Often a trial has **three**: a part is accepted, reworked or scrapped; a voter picks party A, B or C. We now count how many trials give each outcome.

Suppose each trial gives outcome $1$, $2$ or $3$ with probabilities $p_1$, $p_2$, $p_3$ (these add to $1$), and we repeat the trial $n$ times, independently. Let $X_1$, $X_2$, $X_3$ be the number of trials that give each outcome. Then $X_1 + X_2 + X_3 = n$.

Take $n = 4$, with $p_1 = 0.5$, $p_2 = 0.3$, $p_3 = 0.2$, and ask for $P(X_1 = 2, X_2 = 1, X_3 = 1)$. One particular order, say $1, 1, 2, 3$, has probability $(0.5)(0.5)(0.3)(0.2) = (0.5)^2(0.3)^1(0.2)^1$, because the trials are independent. But the same counts can occur in many orders. The number of orders is the number of ways to arrange two $1$s, one $2$ and one $3$ (permutations of similar objects):

$$\frac{4!}{2!\,1!\,1!} = 12.$$

So the probability is $12 \times (0.5)^2(0.3)(0.2) = 0.18$.

---

## The trinomial pmf
:: role=tutorial kp=trinomial

In general, if $X = (X_1, X_2, X_3)$ counts the outcomes of $n$ independent trials with probabilities $(p_1, p_2, p_3)$, we write $X \sim \mathrm{Trinomial}(n, (p_1, p_2, p_3))$, and

$$P(X_1 = x_1, X_2 = x_2, X_3 = x_3) = \frac{n!}{x_1!\,x_2!\,x_3!}\,p_1^{x_1}\,p_2^{x_2}\,p_3^{x_3},$$

where $x_1 + x_2 + x_3 = n$ and $p_1 + p_2 + p_3 = 1$. The fraction counts the orders and the product of powers is the probability of one order.

Two shortcuts you will use all the time:

- **A probability may be missing.** Since the three add to $1$, $p_3 = 1 - p_1 - p_2$.
- **A count may be missing.** Since the three counts add to $n$, $x_3 = n - x_1 - x_2$. So $P(X_1 = x_1, X_2 = x_2)$ is the same as $P(X_1 = x_1, X_2 = x_2, X_3 = n - x_1 - x_2)$.

---

## Example: one point, with a missing probability
:: role=example kp=trinomial id=trinomial-sec1

$X \sim \mathrm{Trinomial}\big(7, (p_1, 0.3, 0.5)\big)$. Find $P(X_1 = 2, X_3 = 3)$.

**Step 1: recall the pmf.** $P(X_1 = x_1, X_2 = x_2, X_3 = x_3) = \dfrac{n!}{x_1!\,x_2!\,x_3!}p_1^{x_1}p_2^{x_2}p_3^{x_3}$, with all three counts and all three probabilities. We are missing one of each.

**Step 2: the missing probability.** The probabilities add to $1$, so $p_1 = 1 - 0.3 - 0.5 = 0.2$.

**Step 3: the missing count.** The counts add to $n = 7$, so $x_2 = 7 - 2 - 3 = 2$. So we want $P(X_1 = 2, X_2 = 2, X_3 = 3)$.

**Step 4: substitute.**

$$\frac{7!}{2!\,2!\,3!}(0.2)^2(0.3)^2(0.5)^3 = 210 \times 0.04 \times 0.09 \times 0.125 = 0.0945.$$

**Step 5: check.** The coefficient $\frac{7!}{2!2!3!} = \frac{5040}{24} = 210$ is a whole number, as it must be, and the answer is a probability between $0$ and $1$.

---

:: role=check kp=trinomial id=trinomial-lesson-check-1a
? $X \sim \mathrm{Trinomial}\big(4, (0.5, 0.25, 0.25)\big)$. Find $P(X_1 = 2, X_2 = 1, X_3 = 1)$.

**Answer:** 0.1875

**Solution:**
**Step:** The pmf is $\frac{n!}{x_1!x_2!x_3!}p_1^{x_1}p_2^{x_2}p_3^{x_3}$. The coefficient is $\frac{4!}{2!\,1!\,1!} = 12$.

**Step:** The probability of one order is $(0.5)^2(0.25)(0.25) = 0.015625$, so the answer is $12 \times 0.015625 = 0.1875$.

---

:: role=check kp=trinomial id=trinomial-lesson-check-1b
? $X \sim \mathrm{Trinomial}\big(6, (0.2, 0.3, p_3)\big)$. Find $P(X_1 = 1, X_2 = 2)$.

**Answer:** 0.135

**Solution:**
**Step:** Both $p_3$ and $x_3$ are missing. The probabilities add to $1$, so $p_3 = 1 - 0.2 - 0.3 = 0.5$. The counts add to $6$, so $x_3 = 6 - 1 - 2 = 3$.

**Step:** The coefficient is $\frac{6!}{1!\,2!\,3!} = 60$ and the answer is $60 \times (0.2)(0.3)^2(0.5)^3 = 60 \times 0.00225 = 0.135$.

---

## Probabilities over a range
:: role=tutorial kp=trinomial

When a condition such as $X_1 \ge 2$ or $1 \le X_1 < 3$ appears, list every outcome $(x_1, x_2, x_3)$ that satisfies it, using $x_3 = n - x_1 - x_2$, compute each term with the pmf, and add them. The events for different outcomes cannot happen together, so their probabilities add.

Keep an eye on the limits. $x_3$ cannot be negative, so some combinations are impossible: $x_1$ and $x_2$ together cannot exceed $n$.

---

## Example: an interval
:: role=example kp=trinomial id=trinomial-sec2

$X \sim \mathrm{Trinomial}\big(4, (0.5, 0.3, 0.2)\big)$. Find $P(X_1 \ge 2, X_2 = 1)$.

**Step 1: list the outcomes.** $X_2 = 1$ is fixed and $X_1 \ge 2$. With $n = 4$ and $x_3 = 4 - x_1 - 1 = 3 - x_1 \ge 0$, we need $x_1 \le 3$. So $x_1 \in \{2, 3\}$, giving the outcomes $(2, 1, 1)$ and $(3, 1, 0)$.

**Step 2: first outcome.** $\dfrac{4!}{2!\,1!\,1!}(0.5)^2(0.3)(0.2) = 12 \times 0.015 = 0.18$.

**Step 3: second outcome.** $\dfrac{4!}{3!\,1!\,0!}(0.5)^3(0.3)(0.2)^0 = 4 \times 0.0375 = 0.15$. Remember $0! = 1$ and $(0.2)^0 = 1$.

**Step 4: add.** $P(X_1 \ge 2, X_2 = 1) = 0.18 + 0.15 = 0.33$.

---

:: role=check kp=trinomial id=trinomial-lesson-check-2a
? $X \sim \mathrm{Trinomial}\big(4, (0.25, 0.25, 0.5)\big)$. Find $P(X_1 = 1, 1 \le X_2 \le 2)$.

**Answer:** 0.28125

**Solution:**
**Step:** With $X_1 = 1$ and $X_2 \in \{1, 2\}$, the outcomes are $(1, 1, 2)$ and $(1, 2, 1)$, using $x_3 = 4 - x_1 - x_2$.

**Step:** The first is $\frac{4!}{1!1!2!}(0.25)(0.25)(0.5)^2 = 12 \times 0.015625 = 0.1875$ and the second is $\frac{4!}{1!2!1!}(0.25)(0.25)^2(0.5) = 12 \times 0.0078125 = 0.09375$. Their sum is $0.28125$.

---

:: role=check kp=trinomial id=trinomial-lesson-check-2b
? $X \sim \mathrm{Trinomial}\big(3, (0.2, 0.3, 0.5)\big)$. Find $P(X_1 \ge 1, X_2 = 1)$.

**Answer:** 0.216

**Solution:**
**Step:** With $X_2 = 1$ and $n = 3$, we need $x_1 + x_3 = 2$, so $x_1 \ge 1$ gives $x_1 \in \{1, 2\}$ and the outcomes are $(1, 1, 1)$ and $(2, 1, 0)$.

**Step:** The first is $6 \times (0.2)(0.3)(0.5) = 0.18$ and the second is $3 \times (0.2)^2(0.3) = 0.036$. Their sum is $0.216$.

---

## Trinomial problems in words
:: role=tutorial kp=trinomial

In a word problem the three outcomes are three categories that cover every trial (so they must add to $1$), such as "buys nothing / one item / two or more". Before using the pmf, say what $n$ is (the number of independent trials), what the three categories are and their probabilities, and which counts the question gives.

Often the question names only two counts. The third is whatever is left, so $x_3 = n - x_1 - x_2$.

---

## Example: a word problem
:: role=example kp=trinomial id=trinomial-sec3

A factory checks parts. Each part independently passes with probability $0.7$, needs rework with probability $0.2$ and is scrapped with probability $0.1$. Among $5$ parts, find the probability that $3$ pass, $1$ needs rework and $1$ is scrapped.

**Step 1: model it.** Each of the $n = 5$ parts has three exclusive, exhaustive outcomes, so $X = (X_1, X_2, X_3)$ counts passes, reworks and scraps, with $X \sim \mathrm{Trinomial}\big(5, (0.7, 0.2, 0.1)\big)$.

**Step 2: what we want.** $P(X_1 = 3, X_2 = 1, X_3 = 1)$. The counts $3 + 1 + 1 = 5$ add to $n$, as they should.

**Step 3: substitute.**

$$\frac{5!}{3!\,1!\,1!}(0.7)^3(0.2)(0.1) = 20 \times 0.343 \times 0.02 = 0.1372.$$

**Step 4: interpret.** There is about a $13.7\%$ chance of exactly this mix.

---

:: role=check kp=trinomial id=trinomial-lesson-check-3a
? On a day trip, the weather is sunny with probability $0.5$, cloudy with $0.3$ and rainy with $0.2$, independently each day. Over $4$ days, find the probability of $2$ sunny, $1$ cloudy and $1$ rainy day.

**Answer:** 0.18

**Solution:**
**Step:** With $n = 4$ and probabilities $(0.5, 0.3, 0.2)$, the model is $\mathrm{Trinomial}(4, (0.5, 0.3, 0.2))$ and we want $P(X_1 = 2, X_2 = 1, X_3 = 1)$.

**Step:** The coefficient is $\frac{4!}{2!1!1!} = 12$, and $12 \times (0.5)^2(0.3)(0.2) = 12 \times 0.015 = 0.18$.

---

:: role=check kp=trinomial id=trinomial-lesson-check-3b
? A flight books passengers in economy with probability $0.6$, business with $0.3$ and first class with $0.1$, independently. Among $6$ passengers, find the probability that exactly $4$ are in economy and exactly $2$ are in business class. Round to $3$ decimal places.

**Answer:** 0.175
**Tolerance:** 0.0005

**Solution:**
**Step:** The model is $\mathrm{Trinomial}(6, (0.6, 0.3, 0.1))$ and we want $P(X_1 = 4, X_2 = 2)$. The count for first class is the rest: $x_3 = 6 - 4 - 2 = 0$.

**Step:** The coefficient is $\frac{6!}{4!\,2!\,0!} = 15$, and $(0.1)^0 = 1$. So the probability is $15 \times (0.6)^4(0.3)^2 = 15 \times 0.1296 \times 0.09 = 0.17496 \approx 0.175$.

---

## The three counts are binomial, but dependent
:: role=tutorial kp=trinomial

Look at just one outcome, say outcome $1$, and call everything else "not $1$". Each trial either gives outcome $1$ (probability $p_1$) or not, independently, so $X_1$ is binomial:

$$X_1 \sim B(n, p_1), \qquad X_2 \sim B(n, p_2), \qquad X_3 \sim B(n, p_3).$$

So a probability about a single count uses the binomial pmf, with no need to sum trinomial terms.

However, $X_1$, $X_2$ and $X_3$ are **not independent**. If we know $X_1$ is large, there are fewer trials left for the others, because the counts must add to $n$. The product of the marginal pmfs does not equal the trinomial pmf.

---

## Example: a single count
:: role=example kp=trinomial id=trinomial-sec4

$X \sim \mathrm{Trinomial}\big(10, (0.2, 0.5, 0.3)\big)$. Find $P(X_2 = 4)$.

**Step 1: choose the model.** Only $X_2$ is mentioned, so we use its marginal distribution: $X_2 \sim B(10, 0.5)$, the number of trials that give outcome $2$.

**Step 2: binomial pmf.** $P(X_2 = k) = \binom{10}{k}(0.5)^k(0.5)^{10-k}$.

**Step 3: substitute.** $P(X_2 = 4) = \binom{10}{4}(0.5)^{10} = \dfrac{210}{1024} \approx 0.2051$.

**Step 4: check.** Summing the trinomial terms over every $(x_1, x_3)$ with $x_1 + x_3 = 6$ would give the same value, but far more slowly.

---

:: role=check kp=trinomial id=trinomial-lesson-check-4a
? $X \sim \mathrm{Trinomial}\big(6, (0.25, 0.5, 0.25)\big)$. Find $P(X_1 = 1)$. Round to $4$ decimal places.

**Answer:** 0.3560
**Tolerance:** 0.0001

**Solution:**
**Step:** The count $X_1$ is binomial: $X_1 \sim B(6, 0.25)$, since each of $6$ trials gives outcome $1$ with probability $0.25$.

**Step:** $P(X_1 = 1) = \binom61(0.25)(0.75)^5 = 6 \times 0.25 \times 0.2373 \approx 0.3560$.

---

:: role=check kp=trinomial id=trinomial-lesson-check-4b
? $X \sim \mathrm{Trinomial}\big(2, (0.5, 0.3, 0.2)\big)$. Which statement is true?

1. $X_1$ and $X_2$ are independent, because each is binomial
2. $X_1$ and $X_2$ are dependent, because $P(X_1 = 2, X_2 = 2) = 0$ but $P(X_1 = 2)P(X_2 = 2) > 0$
3. $X_1$ and $X_2$ are independent, because $p_1 + p_2 + p_3 = 1$
4. $X_1$ and $X_2$ are dependent, because $X_1$ is not binomial
5. $X_1$ and $X_2$ are independent, because the trials are independent

**Correct:** 2

**Solution:**
**Step:** Independence would need $P(X_1 = x_1, X_2 = x_2) = P(X_1 = x_1)P(X_2 = x_2)$ for every pair. We test the pair $(2, 2)$.

**Step:** The two counts cannot both equal $2$ when $n = 2$, since $X_1 + X_2 \le 2$. So $P(X_1 = 2, X_2 = 2) = 0$. But $P(X_1 = 2) = 0.25$ and $P(X_2 = 2) = 0.09$ are both positive, with product $0.0225 \ne 0$. So the counts are dependent.

**Step:** The other options give wrong reasons. Being binomial does not make two variables independent (option 1), and $X_1$ is binomial (option 4). The probabilities adding to $1$ (option 3) and the independence of the trials (option 5) do not make the *counts* independent, because the counts must add to $n$.

---

# Lesson: recap
:: id=trinomial-recap minutes=3 title="Recap: the trinomial distribution"

## The trinomial distribution
:: role=tutorial kp=trinomial

For $n$ independent trials with three outcomes of probabilities $p_1 + p_2 + p_3 = 1$, the counts satisfy $x_1 + x_2 + x_3 = n$ and

$$P(X_1 = x_1, X_2 = x_2, X_3 = x_3) = \frac{n!}{x_1!\,x_2!\,x_3!}\,p_1^{x_1}p_2^{x_2}p_3^{x_3}.$$

- A missing $p$ is $1$ minus the others. A missing count is $n$ minus the others.
- For a range, list every allowed outcome, compute each term and add.
- Each count alone is binomial, $X_i \sim B(n, p_i)$, but the three counts are dependent.

For example, $n = 3$ and $p = (0.5, 0.25, 0.25)$ give $P(X_1 = 1, X_2 = 1, X_3 = 1) = 6 \times 0.5 \times 0.25 \times 0.25 = 0.1875$.

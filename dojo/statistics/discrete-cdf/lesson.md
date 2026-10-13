---
topic: discrete-cdf
title: Cumulative Distribution Functions for Discrete Random Variables
order: 172
kps:
  - key: cdf
    title: Cumulative distribution functions
    prerequisites: [discrete-random-variables/pmf]
---

# Lesson: full
:: id=discrete-cdf-lesson minutes=30 title="Cumulative Distribution Functions for Discrete Random Variables"

## A running total: the CDF
:: role=tutorial kp=cdf

Often the question is "what is the chance of **at most** $x$ failures?" The **cumulative distribution function** (CDF) answers it directly:

$$F(x) = P(X \le x).$$

For the PMF $0.1, 0.3, 0.4, 0.2$ at $x = 0, 1, 2, 3$ the CDF is the running total of the PMF:

| $x$ | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| $f(x)$ | 0.1 | 0.3 | 0.4 | 0.2 |
| $F(x)$ | 0.1 | 0.4 | 0.8 | 1 |

For example, $F(2) = P(X \le 2) = f(0) + f(1) + f(2) = 0.8$.

The CDF has a useful rule. For $a < b$,

$$P(a < X \le b) = F(b) - F(a).$$

The reason is that $F(b)$ counts everything up to $b$, and subtracting $F(a)$ removes everything up to $a$, leaving the values above $a$ and up to $b$. Notice that the left end is excluded and the right end is included.

---

:: role=check kp=cdf id=cdf-lesson-check-0
? The number $X$ of rejected parts in a batch has PMF $f(0) = 0.2$, $f(1) = 0.5$, $f(2) = 0.2$ and $f(3) = 0.1$. Find $F(2)$.

**Answer:** 0.9

**Solution:**
**Step:** Recall the CDF, the running total of the PMF: $F(x) = P(X \le x) = \sum_{t \le x} f(t)$. $F(2) = P(X \le 2)$ is the running total of the PMF up to and including $x = 2$, so $F(2) = f(0) + f(1) + f(2) = 0.2 + 0.5 + 0.2 = 0.9$. A quick check: the only value left out is $x = 3$, and $1 - f(3) = 1 - 0.1 = 0.9$.

---

## What the CDF looks like
:: role=tutorial kp=cdf

Plot $F(x)$ for every real $x$, not only the values in the support. For a discrete variable the graph is a **staircase**:

![Step graph of the CDF F(x): 0 below x = 0, then flat steps of height 0.1, 0.4, 0.8 and 1 starting at x = 0, 1, 2 and 3](https://posh-nightingale-269.convex.site/dojo/figures/2dfc971f9fd18ee4.svg)

- Below the smallest value, nothing has happened yet, so $F(x) = 0$.
- At each value of $x$ in the support, $F$ jumps up by exactly $f(x)$. The jump at $x = 2$ goes from $0.4$ up to $0.8$, a rise of $0.4 = f(2)$.
- Between two values, $F$ stays flat, because no new probability is added.
- At the top it reaches $1$ and stays there.

The closed dot on each step shows that $F(x)$ **includes** the value at $x$ itself, because $F(x) = P(X \le x)$. The open dot at the end of the step marks the jump to the next level.

---

## Example: building a CDF from a PMF
:: role=example kp=cdf id=cdf-sec1

The PMF of $Y$ is

| $y$ | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| $f(y)$ | 0.3 | 0.2 | 0.4 | 0.1 |

Find $F(3)$.

**Use the definition.** $F(3) = P(Y \le 3)$, the probability that $Y$ is $3$ or less.

**List the values.** The values in the support that are at most $3$ are $1$, $2$ and $3$.

**Add their probabilities.**

$$F(3) = f(1) + f(2) + f(3) = 0.3 + 0.2 + 0.4 = 0.9.$$

**Check.** Only the value $4$ is above $3$, and $f(4) = 0.1$. So $F(3) = 1 - 0.1 = 0.9$, which agrees.

---

:: role=check kp=cdf id=cdf-lesson-check-1
? The PMF of $Y$ is

| $y$ | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| $f(y)$ | 0.15 | 0.35 | 0.3 | 0.2 |

Find $F(2)$.

**Answer:** 0.8

**Solution:**
**Step:** Recall the CDF, the running total of the PMF: $F(y) = P(Y \le y) = \sum_{t \le y} f(t)$. $F(2) = P(Y \le 2)$, so we add the probabilities of all the values that are $2$ or less: $0$, $1$ and $2$.
**Step:** $F(2) = 0.15 + 0.35 + 0.3 = 0.8$. Check: the only value above $2$ is $3$, and $1 - f(3) = 1 - 0.2 = 0.8$.

---

:: role=check kp=cdf id=cdf-lesson-check-1b
? The number $X$ of failed units in a pair has this PMF:

| $x$ | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| $f(x)$ | 0.2 | 0.3 | 0.4 | 0.1 |

Build the graph of $F(x)$. The step at $x = 0$ is drawn. Add the points for $x = 1, 2, 3$.

**Plot:** x 0 to 4 step 1 "x"; y 0 to 1 step 0.1 "F(x)"; steps; given (0,0.2)
**Answer:** (1,0.5) (2,0.9) (3,1)

**Solution:**
**Step:** Recall the CDF, the running total of the PMF: $F(x) = P(X \le x) = \sum_{t \le x} f(t)$. $F$ is the running total of the PMF. At $x = 0$ it is $f(0) = 0.2$, which is the step already drawn.
**Step:** Keep adding: $F(1) = 0.2 + 0.3 = 0.5$, $F(2) = 0.5 + 0.4 = 0.9$ and $F(3) = 0.9 + 0.1 = 1$. Put a point at each of these heights above its $x$.
**Step:** Each rise equals the probability at that value, and the last step reaches $1$, as every CDF must.

---

## Example: recovering a probability from a CDF
:: role=example kp=cdf id=cdf-sec2

The CDF of $X$ is

| $x$ | 1 | 3 | 5 | 7 |
|---|---|---|---|---|
| $F(x)$ | 0.2 | 0.5 | 0.65 | 1 |

Find $P(X = 5)$.

**Find the idea.** $F(5)$ is the chance of $X \le 5$. That covers the values $1$, $3$ and $5$. The value just before $5$ is $3$, and $F(3)$ covers $1$ and $3$. So the difference leaves only the value $5$.

**Subtract.**

$$P(X = 5) = F(5) - F(3) = 0.65 - 0.5 = 0.15.$$

**Check.** On the staircase this is the height of the jump at $x = 5$, from $0.5$ up to $0.65$.

---

:: role=check kp=cdf id=cdf-lesson-check-2
? The CDF of $X$ is

| $x$ | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| $F(x)$ | 0.1 | 0.3 | 0.45 | 0.8 | 1 |

Find $P(X = 3)$.

**Answer:** 0.35

**Solution:**
**Step:** Recall that a single probability is the jump of the CDF, $P(X = x) = F(x) - F(x^-)$, where $x^-$ is the value just before $x$. $P(X = 3)$ is the size of the jump of $F$ at $x = 3$. The value just before $3$ in the table is $2$.
**Step:** $P(X = 3) = F(3) - F(2) = 0.8 - 0.45 = 0.35$.

---

:: role=check kp=cdf id=cdf-lesson-check-2b
? The CDF of $X$ is

| $x$ | 2 | 4 | 6 | 8 |
|---|---|---|---|---|
| $F(x)$ | $\frac15$ | $\frac25$ | $\frac{7}{10}$ | $1$ |

Find $P(X = 6)$ as a fraction.

**Answer:** \frac{3}{10}

**Solution:**
**Step:** Recall that a single probability is the jump of the CDF, $P(X = x) = F(x) - F(x^-)$. The jump at $x = 6$ is $F(6) - F(4)$, because $4$ is the previous value in the table.
**Step:** $P(X = 6) = \tfrac{7}{10} - \tfrac25 = \tfrac{7}{10} - \tfrac{4}{10} = \tfrac{3}{10}$.

---

## Example: an interval whose ends are included
:: role=example kp=cdf id=cdf-sec3

The CDF of $Y$ is

| $y$ | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| $F(y)$ | 0.1 | 0.3 | 0.45 | 0.6 | 0.85 | 1 |

Find $P(2 \le Y < 5)$.

**The problem.** The rule $P(a < Y \le b) = F(b) - F(a)$ needs the left end excluded and the right end included. Our interval is the other way round.

**Rewrite using the list of possible values.** $Y$ takes only the values $1, 2, \dots, 6$. For such a variable, "$2 \le Y$" means the same as "$1 < Y$", and "$Y < 5$" means the same as "$Y \le 4$". So

$$P(2 \le Y < 5) = P(1 < Y \le 4).$$

**Apply the rule.**

$$P(1 < Y \le 4) = F(4) - F(1) = 0.6 - 0.1 = 0.5.$$

**Check.** Directly, the values are $2, 3, 4$. Their jumps are $0.2$, $0.15$ and $0.15$, which add to $0.5$.

---

:: role=check kp=cdf id=cdf-lesson-check-3
? The CDF of $X$ is

| $x$ | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|
| $F(x)$ | 0.2 | 0.35 | 0.5 | 0.8 | 1 |

Find $P(4 \le X \le 6)$.

**Answer:** 0.6

**Solution:**
**Step:** Recall that $P(a < X \le b) = F(b) - F(a)$, so a left end that is included must be moved to the value just before it. The interval includes $4$ on its left. Since the previous value is $3$, "$4 \le X$" is the same as "$3 < X$". The right end $6$ is already included, so $P(4 \le X \le 6) = P(3 < X \le 6)$.
**Step:** $P(3 < X \le 6) = F(6) - F(3) = 0.8 - 0.2 = 0.6$.

---

:: role=check kp=cdf id=cdf-lesson-check-3b
? The CDF of $Y$ is

| $y$ | 0 | $\frac12$ | $1$ | $\frac32$ | $2$ |
|---|---|---|---|---|---|
| $F(y)$ | 0.15 | 0.3 | 0.55 | 0.85 | 1 |

Find $P\left(\tfrac12 \le Y \le \tfrac32\right)$.

**Answer:** 0.7

**Solution:**
**Step:** Recall that $P(a < Y \le b) = F(b) - F(a)$, so a left end that is included must be moved to the value just before it. The left end $\tfrac12$ is included. The value just before $\tfrac12$ is $0$, so "$\tfrac12 \le Y$" is the same as "$0 < Y$". The right end $\tfrac32$ is included already.
**Step:** $P\left(\tfrac12 \le Y \le \tfrac32\right) = P(0 < Y \le \tfrac32) = F\left(\tfrac32\right) - F(0) = 0.85 - 0.15 = 0.7$.

---

## Probabilities of "greater than"
:: role=tutorial kp=cdf

The CDF only counts from the bottom, so it gives "at most" probabilities. To get "more than", use the complement rule from the earlier topics:

$$P(X > a) = 1 - P(X \le a) = 1 - F(a).$$

If the inequality is $\ge$, first move the end point down to the previous value. For a variable with values $6, 9, 12, \dots$, the event $X \ge 9$ is the same as $X > 6$, so $P(X \ge 9) = 1 - F(6)$.

---

## Example: a probability with a "greater than" sign
:: role=example kp=cdf id=cdf-sec4

The CDF of $X$ is

| $x$ | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| $F(x)$ | 0.25 | 0.5 | 0.7 | 0.9 | 1 |

Find $P(X > 3)$.

**Choose the tool.** The event points upward, and the CDF counts upward from the bottom. So take the complement: everything that is not "at most $3$".

**Apply the rule.**

$$P(X > 3) = 1 - F(3) = 1 - 0.7 = 0.3.$$

**Check.** The values above $3$ are $4$ and $5$, with jumps $0.9 - 0.7 = 0.2$ and $1 - 0.9 = 0.1$. They add to $0.3$.

---

:: role=check kp=cdf id=cdf-lesson-check-4
? The CDF of $T$ is

| $t$ | 6 | 9 | 12 | 15 | 18 |
|---|---|---|---|---|---|
| $F(t)$ | 0.15 | 0.3 | 0.6 | 0.85 | 1 |

Find $P(T \ge 12)$.

**Answer:** 0.7

**Solution:**
**Step:** Recall the complement rule for a CDF, $P(T \ge c) = 1 - P(T < c) = 1 - F(c^-)$, where $c^-$ is the value just before $c$. The event $T \ge 12$ includes $12$. The value just below $12$ is $9$, so $T \ge 12$ is the same as $T > 9$.
**Step:** $P(T > 9) = 1 - F(9) = 1 - 0.3 = 0.7$.

---

:: role=check kp=cdf id=cdf-lesson-check-4b
? The CDF of $X$ is

| $x$ | 2 | 4 | 6 | 8 | 10 |
|---|---|---|---|---|---|
| $F(x)$ | 0.1 | 0.35 | 0.6 | 0.9 | 1 |

Find $P(X > 4)$.

**Answer:** 0.65

**Solution:**
**Step:** Recall the complement rule for a CDF, $P(X > a) = 1 - F(a)$. "More than $4$" is the complement of "at most $4$", so $P(X > 4) = 1 - F(4)$.
**Step:** $1 - F(4) = 1 - 0.35 = 0.65$. As a check, the jumps above $4$ are $0.25$, $0.3$ and $0.1$, which add to $0.65$.

---

# Lesson: recap
:: id=discrete-cdf-recap minutes=3 title="Discrete CDFs: recap"

## The rules
:: role=tutorial kp=cdf

**CDF.** $F(x) = P(X \le x)$ is the running total of the PMF, a staircase that rises by $f(x)$ at each value and ends at $1$. Then

$$P(a < X \le b) = F(b) - F(a), \qquad P(X > a) = 1 - F(a), \qquad P(X = x) = F(x) - F(\text{previous value}).$$

Turn $\ge$ and $<$ into $>$ and $\le$ by moving the end point to the neighbouring value in the support.

---

## Example: a CDF
:: role=example kp=cdf

The PMF of $X$ is $0.2, 0.5, 0.3$ at $x = 1, 2, 3$, so $F(1) = 0.2$, $F(2) = 0.7$ and $F(3) = 1$. Then $P(X > 1) = 1 - F(1) = 0.8$ and $P(X = 2) = F(2) - F(1) = 0.5$.
---
topic: discrete-random-variables
title: PMFs and CDFs
order: 170
kps:
  - key: pmf
    title: Probability mass functions
    prerequisites: [probability-axioms/axioms-and-complements]
  - key: cdf
    title: Cumulative distribution functions
    prerequisites: [pmf]
---

# Lesson: full
:: id=discrete-random-variables-lesson minutes=80 title="PMFs and CDFs"

## Turning outcomes into numbers
:: role=tutorial kp=pmf

So far we have described outcomes in words: "the sensor passes", "the packet is lost". To do arithmetic with them, we attach a number to each outcome. A **random variable** is a variable whose value is set by the outcome of an experiment.

Test three VS-100 sensors and let

$$X = \text{the number of sensors that fail.}$$

The sample space has eight outcomes, such as $FPF$ or $PPP$. The outcome $FPF$ gives $X = 2$, and $PPP$ gives $X = 0$. Going through all eight outcomes, the only values $X$ can take are

$$S = \{0, 1, 2, 3\}.$$

The set $S$ is the **support** (or range) of $X$. It lists every value the variable can possibly take, and nothing else.

---

## Which random variables are discrete?
:: role=tutorial kp=pmf

A random variable is **discrete** when its possible values can be counted off in a list. Either there are finitely many of them, or they form an endless sequence $x_1, x_2, x_3, \dots$.

- The number of defective chips in a box is discrete: $0, 1, 2, \dots$ up to the box size.
- The number of wafers checked until the first defect appears is discrete: $1, 2, 3, \dots$ has no end, but it can be listed.
- The temperature of a furnace is not discrete. It can be any real number in an interval, and a whole interval cannot be listed in a sequence.

One more condition matters: the value has to come from the outcome of an experiment. "The number of days in a week" is always $7$, so nothing random is going on.

---

## Example: spotting discrete random variables
:: role=example kp=pmf id=pmf-sec1

Which of these are discrete random variables?

I. The number of VS-100 sensors that fail burn-in in a batch of $50$.

II. The number of wafers inspected until the first defect is found.

III. The operating temperature of a sensor during burn-in, in $^\circ$C.

**What we are checking.** For each statement we ask two questions: is the value decided by an experiment, and can its possible values be listed?

**Statement I.** The count comes from testing the batch. The possible values are $0, 1, 2, \dots, 50$, a finite list. Discrete.

**Statement II.** The count comes from inspecting wafers one by one. The possible values are $1, 2, 3, \dots$. That list never ends, but it can be written as a sequence. Discrete.

**Statement III.** A temperature can be any number in an interval, such as $20.0$, $20.01$, $20.013$, and so on. Those values cannot be listed one after another. Not discrete.

So the answer is **I and II only**.

---

:: role=check kp=pmf id=pmf-lesson-check-1
? Which of these are discrete random variables?

I. The number of packets lost in a transmission of $1000$ packets.

II. The time, in milliseconds, for a packet to arrive.

III. The number of cracks found on a wafer.

1. I and II only
2. I only
3. I and III only
4. II and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** Recall that a random variable is discrete when its possible values can be listed, finitely or endlessly, like $0, 1, 2, \dots$. Statement I counts lost packets. The possible values are $0, 1, \dots, 1000$, a finite list, so it is discrete.
**Step:** Statement II is a time. It can be any positive real number, so its values form an interval and cannot be listed. It is not discrete.
**Step:** Statement III counts cracks. The values $0, 1, 2, \dots$ can be listed, so it is discrete. The discrete ones are I and III, which is option 3.

---

:: role=check kp=pmf id=pmf-lesson-check-1b
? Which of these are discrete random variables?

I. The voltage reading of a sensor.

II. The number of times a technician presses a button in an hour.

III. The mass of a chip, in grams.

1. II only
2. I and II only
3. I and III only
4. II and III only
5. I, II and III

**Correct:** 1

**Solution:**
**Step:** Recall that a random variable is discrete when its possible values can be listed, finitely or endlessly, like $0, 1, 2, \dots$. Statement I is a voltage. It can take any value in a range of real numbers, so its values cannot be listed. Not discrete.
**Step:** Statement II counts presses. The values $0, 1, 2, \dots$ form a list, so it is discrete.
**Step:** Statement III is a mass, which again can be any real number in a range. Not discrete. Only II is discrete, which is option 1.

---

## The probability mass function
:: role=tutorial kp=pmf

Once we know what values $X$ can take, we want to know how likely each one is. The **probability mass function** (PMF) of a discrete random variable $X$ is the function

$$f(x) = P(X = x),$$

read as "the probability that $X$ equals $x$". It gives each value in the support its probability, and every other number gets probability $0$.

For the number $X$ of failed solder joints on a board, a PMF can be written as a table:

| $x$ | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| $f(x)$ | 0.1 | 0.3 | 0.4 | 0.2 |

or drawn, with one dot at each value of $x$ and the height of the dot equal to $f(x)$:

![Stem plot of the PMF f(x): 0.1 at x = 0, 0.3 at x = 1, 0.4 at x = 2 and 0.2 at x = 3](https://posh-nightingale-269.convex.site/dojo/figures/af39566aa0793f90.svg)

A PMF can also be a formula. For one roll of a fair die,

$$f(x) = \begin{cases} \dfrac16, & x = 1, 2, 3, 4, 5, 6 \\[4pt] 0, & \text{otherwise.} \end{cases}$$

---

:: role=check kp=pmf id=pmf-lesson-check-0
? The number $X$ of defects on a panel has the PMF $f(x) = \dfrac{x}{10}$ for $x = 1, 2, 3, 4$, and $f(x) = 0$ otherwise. Find $P(X = 3)$.

**Answer:** 0.3

**Solution:**
**Step:** Recall that the PMF gives the probability of each value, $f(x) = P(X = x)$. $P(X = 3)$ is the PMF evaluated at $3$, and $3$ is in the support $\{1, 2, 3, 4\}$, so we use the formula: $f(3) = \dfrac{3}{10} = 0.3$. As a sanity check, the four values $0.1, 0.2, 0.3, 0.4$ add to $1$, as a PMF's must.

---

## When is a function a valid PMF?
:: role=tutorial kp=pmf

Not every table of numbers describes a random variable. A function $f$ is a valid PMF on the support $S$ when it passes two tests:

1. $0 \le f(x) \le 1$ for every $x$ in $S$. A probability can never be negative or above $1$.
2. $\displaystyle\sum_{x \in S} f(x) = 1$. The values in the support are all the possibilities, so their probabilities must add to $1$ (this is the second axiom, $P(S) = 1$).

Check both tests every time. A table can add to exactly $1$ and still be invalid because one entry is negative, and a table of legal probabilities can fail because its total is not $1$.

---

## Example: checking whether a function is a PMF
:: role=example kp=pmf id=pmf-sec2

Which of these are valid PMFs?

$$f(x) = \begin{cases} 0.4, & x = 1 \\ 0.35, & x = 2 \\ 0.25, & x = 3 \end{cases} \qquad g(x) = \begin{cases} 0.7, & x = 1 \\ 0.5, & x = 2 \\ -0.2, & x = 3 \end{cases} \qquad h(x) = \begin{cases} 0.3, & x = 1 \\ 0.3, & x = 2 \\ 0.3, & x = 3 \end{cases}$$

**Plan.** For each function, test that every value lies between $0$ and $1$, then test that the values add to $1$.

**The function $f$.** The values $0.4$, $0.35$ and $0.25$ are all between $0$ and $1$. Their sum is $0.4 + 0.35 + 0.25 = 1$. Both tests pass, so $f$ is valid.

**The function $g$.** The sum is $0.7 + 0.5 - 0.2 = 1$, so the second test passes. But $g(3) = -0.2$ is negative, which fails the first test. So $g$ is not valid. This is why we run both tests.

**The function $h$.** Every value is a legal probability, but the sum is $0.3 + 0.3 + 0.3 = 0.9 \ne 1$. So $h$ is not valid.

Only $f$ is valid, so the answer is **$f$ only**.

---

:: role=check kp=pmf id=pmf-lesson-check-2
? Which of these are valid PMFs?

$$f(x) = \begin{cases} \tfrac13, & x = 0 \\ \tfrac13, & x = 1 \\ \tfrac13, & x = 2 \end{cases} \qquad g(x) = \begin{cases} \tfrac12, & x = 0 \\ \tfrac34, & x = 1 \end{cases} \qquad h(x) = \begin{cases} \tfrac12, & x = 0 \\ \tfrac14, & x = 1 \end{cases}$$

1. $f$ only
2. $g$ only
3. $f$ and $g$ only
4. $f$ and $h$ only
5. $f$, $g$ and $h$

**Correct:** 1

**Solution:**
**Step:** Recall the two conditions for a valid PMF: $0 \le f(x) \le 1$ for every $x$, and $\sum_x f(x) = 1$. For $f$, each value $\tfrac13$ is between $0$ and $1$, and $\tfrac13 + \tfrac13 + \tfrac13 = 1$. It is valid.
**Step:** For $g$, the values add to $\tfrac12 + \tfrac34 = \tfrac54$, which is more than $1$. It is not valid.
**Step:** For $h$, the values add to $\tfrac12 + \tfrac14 = \tfrac34$, which is less than $1$. It is not valid. Only $f$ passes, which is option 1.

---

:: role=check kp=pmf id=pmf-lesson-check-2b
? Which of these are valid PMFs?

$$f(x) = \begin{cases} 1.2, & x = 5 \\ -0.2, & x = 6 \end{cases} \qquad g(x) = \begin{cases} 0.1, & x = 5 \\ 0.6, & x = 6 \\ 0.3, & x = 7 \end{cases} \qquad h(x) = \begin{cases} 0.5, & x = 5 \\ 0.4, & x = 6 \end{cases}$$

1. $g$ only
2. $f$ and $g$ only
3. $f$ only
4. $f$ and $h$ only
5. $g$ and $h$ only

**Correct:** 1

**Solution:**
**Step:** Recall the two conditions for a valid PMF: $0 \le f(x) \le 1$ for every $x$, and $\sum_x f(x) = 1$. For $f$, the values add to $1.2 - 0.2 = 1$, but $1.2$ is above $1$ and $-0.2$ is below $0$. It fails the first test, so it is not valid.
**Step:** For $g$, the values $0.1$, $0.6$ and $0.3$ are all legal probabilities, and they add to $1$. It is valid.
**Step:** For $h$, the values add to $0.9$, not $1$. It is not valid. Only $g$ is valid, which is option 1.

---

## Probabilities of sets of values
:: role=tutorial kp=pmf

Because the values of $X$ are separate outcomes, they cannot happen together. To find the probability that $X$ lands in a set of values, add the probability of each value in the set:

$$P(X \in A) = \sum_{x \in A} f(x).$$

For example, $P(X \in \{1, 3\}) = f(1) + f(3)$.

---

## Example: the probability of a set of values
:: role=example kp=pmf id=pmf-sec3

The number $X$ of defective boards in a small lot has this PMF:

| $x$ | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| $f(x)$ | 0.15 | 0.25 | 0.2 | 0.1 | 0.3 |

Find $P(X \in \{1, 3, 5\})$.

**Read the question.** The event is "$X$ is $1$, or $3$, or $5$". The three values cannot occur together, so the probabilities add.

**Look up each value** in the table: $f(1) = 0.15$, $f(3) = 0.2$ and $f(5) = 0.3$.

**Add them.**

$$P(X \in \{1, 3, 5\}) = 0.15 + 0.2 + 0.3 = 0.65.$$

**Check.** The values $2$ and $4$ are left out, with $0.25 + 0.1 = 0.35$. Then $0.65 + 0.35 = 1$, so the table and the answer agree.

---

:: role=check kp=pmf id=pmf-lesson-check-3
? A random variable $Y$ has the PMF below.

| $y$ | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| $f(y)$ | 0.4 | 0.3 | 0.2 | 0.1 |

Find $P(Y \in \{0, 2, 3\})$.

**Answer:** 0.7

**Solution:**
**Step:** Recall that the probability of a set $A$ of values is $P(Y \in A) = \sum_{y \in A} f(y)$. The event is "$Y$ is $0$, $2$ or $3$". These are separate values, so we add their probabilities.
**Step:** $P(Y \in \{0, 2, 3\}) = f(0) + f(2) + f(3) = 0.4 + 0.2 + 0.1 = 0.7$. As a check, the left-out value $1$ has probability $0.3$, and $0.7 + 0.3 = 1$.

---

:: role=check kp=pmf id=pmf-lesson-check-3b
? A random variable $X$ has the PMF below.

| $x$ | 2 | 4 | 6 | 8 |
|---|---|---|---|---|
| $f(x)$ | $\frac16$ | $\frac13$ | $\frac14$ | $\frac14$ |

Find $P(X \in \{4, 8\})$ as a fraction.

**Answer:** \frac{7}{12}

**Solution:**
**Step:** Recall that the probability of a set $A$ of values is $P(X \in A) = \sum_{x \in A} f(x)$. The event is "$X$ is $4$ or $8$". Add the two probabilities read from the table: $f(4) + f(8) = \tfrac13 + \tfrac14$.
**Step:** Use the common denominator $12$: $\tfrac{4}{12} + \tfrac{3}{12} = \tfrac{7}{12}$. As a check, the left-out values have $\tfrac16 + \tfrac14 = \tfrac{5}{12}$, and $\tfrac{7}{12} + \tfrac{5}{12} = 1$.

---

## Example: the probability over an interval
:: role=example kp=pmf id=pmf-sec4

The number $X$ of faulty relays in a pack has this PMF:

| $x$ | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| $f(x)$ | 0.1 | 0.15 | 0.3 | 0.25 | 0.2 |

Find $P(X \ge 3)$.

**Turn the inequality into a set.** The support is $\{0, 1, 2, 3, 4\}$, so "$X \ge 3$" means $X \in \{3, 4\}$. Be careful with the end point: $\ge$ includes $3$, but $>$ would not.

**Add.**

$$P(X \ge 3) = f(3) + f(4) = 0.25 + 0.2 = 0.45.$$

**Check with the complement.** The other values are $0, 1, 2$, with total probability $0.1 + 0.15 + 0.3 = 0.55$. Then $1 - 0.55 = 0.45$, the same answer. This route is quicker when the event contains most of the values.

---

:: role=check kp=pmf id=pmf-lesson-check-4
? A random variable $Y$ has the PMF below.

| $y$ | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| $f(y)$ | 0.15 | 0.2 | 0.3 | 0.25 | 0.1 |

Find $P(2 \le Y < 4)$.

**Answer:** 0.55

**Solution:**
**Step:** Recall that the probability of a set $A$ of values is $P(Y \in A) = \sum_{y \in A} f(y)$, and that $\le$ and $\ge$ include the end point while $<$ and $>$ do not. Read the interval as a set of values. $2 \le Y$ includes $2$, and $Y < 4$ leaves out $4$, so the possible values are $\{2, 3\}$.
**Step:** $P(2 \le Y < 4) = f(2) + f(3) = 0.3 + 0.25 = 0.55$. The strict end $4$ is not included, so $f(4) = 0.1$ is not added.

---

:: role=check kp=pmf id=pmf-lesson-check-4b
? A random variable $X$ has the PMF below.

| $x$ | $\frac12$ | $1$ | $\frac32$ | $2$ |
|---|---|---|---|---|
| $f(x)$ | $\frac18$ | $\frac38$ | $\frac14$ | $\frac14$ |

Find $P\left(X \le \tfrac32\right)$ as a fraction.

**Answer:** \frac{3}{4}

**Solution:**
**Step:** Recall that the probability of a set $A$ of values is $P(X \in A) = \sum_{x \in A} f(x)$. The values of $X$ that are at most $\tfrac32$ are $\tfrac12$, $1$ and $\tfrac32$. The value $2$ is too large.
**Step:** Add their probabilities: $\tfrac18 + \tfrac38 + \tfrac14 = \tfrac18 + \tfrac38 + \tfrac28 = \tfrac68 = \tfrac34$. As a check, $1 - f(2) = 1 - \tfrac14 = \tfrac34$.

---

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
:: id=discrete-random-variables-recap minutes=6 title="PMFs and CDFs: recap"

## The rules
:: role=tutorial kp=pmf

**PMF.** $f(x) = P(X = x)$. It is valid when every value is between $0$ and $1$ and the values add to $1$. For a set or an interval of values, add the $f(x)$ of every value inside it, and watch which end points are included.

**CDF.** $F(x) = P(X \le x)$ is the running total of the PMF, a staircase that rises by $f(x)$ at each value and ends at $1$. Then

$$P(a < X \le b) = F(b) - F(a), \qquad P(X > a) = 1 - F(a), \qquad P(X = x) = F(x) - F(\text{previous value}).$$

Turn $\ge$ and $<$ into $>$ and $\le$ by moving the end point to the neighbouring value in the support.

---

## Example: a PMF
:: role=example kp=pmf

The PMF of $X$ is $0.2, 0.5, 0.3$ at $x = 1, 2, 3$. It is valid, since $0.2 + 0.5 + 0.3 = 1$. Then $P(X \ge 2) = 0.5 + 0.3 = 0.8$.

---

## Example: a CDF
:: role=example kp=cdf

With the same PMF, $F(1) = 0.2$, $F(2) = 0.7$ and $F(3) = 1$. Then $P(X > 1) = 1 - F(1) = 0.8$ and $P(X = 2) = F(2) - F(1) = 0.5$.
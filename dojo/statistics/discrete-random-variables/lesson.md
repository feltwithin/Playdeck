---
topic: discrete-random-variables
title: Probability Mass Functions
order: 170
kps:
  - key: pmf
    title: Probability mass functions
    prerequisites: [probability-axioms/equally-likely-outcomes]
---

# Lesson: full
:: id=discrete-random-variables-lesson minutes=35 title="Probability Mass Functions"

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

# Lesson: recap
:: id=discrete-random-variables-recap minutes=3 title="Probability mass functions: recap"

## The rules
:: role=tutorial kp=pmf

**PMF.** $f(x) = P(X = x)$. It is valid when every value is between $0$ and $1$ and the values add to $1$. For a set or an interval of values, add the $f(x)$ of every value inside it, and watch which end points are included.

---

## Example: a PMF
:: role=example kp=pmf

The PMF of $X$ is $0.2, 0.5, 0.3$ at $x = 1, 2, 3$. It is valid, since $0.2 + 0.5 + 0.3 = 1$. Then $P(X \ge 2) = 0.5 + 0.3 = 0.8$.

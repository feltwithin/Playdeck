---
topic: probability-axioms
title: Single Events in Probability
order: 110
kps:
  - key: equally-likely-outcomes
    title: Probability of a single event
    prerequisites: [sample-spaces-and-events/sample-spaces]
---

# Lesson: full
:: id=probability-axioms-lesson minutes=40 title="Single events in probability"

## From counting to probability
:: role=tutorial kp=equally-likely-outcomes

A technician pulls one board at random from a tray. Before looking, how likely is it that the board is a particular model? The last two lessons gave us the tools: a **sample space** $S$ lists every outcome, an **event** is a collection of outcomes, and **counting** tells us how many there are.

When every outcome in $S$ has the same chance of happening, we call the outcomes **equally likely**. Then the probability of an event $A$ is just a ratio of counts:

$$P(A) = \frac{n}{N} = \frac{\text{number of outcomes in } A}{\text{number of outcomes in } S}.$$

Here $N$ is the **total** number of outcomes and $n$ is the number of **favourable** ones, the outcomes where $A$ happens. Two quick consequences:

- $n$ can never exceed $N$, so a probability is always between $0$ and $1$.
- If $A$ cannot happen then $n = 0$ and $P(A) = 0$. If $A$ always happens then $n = N$ and $P(A) = 1$.

Always say the sample space first. The whole method is "count $N$, count $n$, divide".

---

## Example: reading the counts from a table
:: role=example kp=equally-likely-outcomes id=equally-likely-outcomes-sec1

A batch of $40$ returned boards was sorted by fault type: solder $11$, connector $8$, firmware $14$, cosmetic $7$. One board is picked at random. What is the probability that its fault is a firmware fault?

**Find the total.** Each board is equally likely to be picked, so the outcomes are the boards themselves. The table adds up to

$$N = 11 + 8 + 14 + 7 = 40.$$

**Count the favourable outcomes.** The boards with a firmware fault number $n = 14$.

**Divide.**

$$P(\text{firmware}) = \frac{14}{40} = \frac{7}{20}.$$

**Conclusion.** The probability is $\dfrac{7}{20} = 0.35$.

---

:: role=check kp=equally-likely-outcomes id=equally-likely-outcomes-lesson-check-1
? A bin holds $9$ fuses rated $5$ A, $12$ rated $10$ A and $4$ rated $20$ A. One fuse is picked at random. What is the probability it is rated $10$ A? Give a fraction.

**Answer:** \frac{12}{25}

**Solution:**
**Step:** Recall the equally-likely rule $P(A) = \dfrac{n}{N}$, with $N$ outcomes in all and $n$ in the event. The outcomes are the fuses, all equally likely, so $N = 9 + 12 + 4 = 25$. There are $n = 12$ fuses rated $10$ A, so $P = \dfrac{12}{25}$.

---

:: role=check kp=equally-likely-outcomes id=equally-likely-outcomes-lesson-check-1b
? A survey of $50$ engineers asked which language they use most: $22$ said Python, $15$ said C, $8$ said MATLAB and $5$ said other. One engineer is picked at random. What is the probability that they use C most? Give a fraction.

**Answer:** \frac{3}{10}

**Solution:**
**Step:** Recall the equally-likely rule $P(A) = \dfrac{n}{N}$, with $N$ outcomes in all and $n$ in the event. The $50$ engineers are the equally likely outcomes, so $N = 50$ and the table confirms it: $22 + 15 + 8 + 5 = 50$. The favourable count is $n = 15$, so $P = \dfrac{15}{50} = \dfrac{3}{10}$.

---

## Equally likely: a condition you must check
:: role=tutorial kp=equally-likely-outcomes

The formula $n/N$ is only valid when the outcomes in $S$ are equally likely. A fair die, a well-shuffled deck and "pick one at random" all give that. A loaded die does not.

Be careful with what you call an outcome. Two fair coins have the outcomes $HH, HT, TH, TT$, each with chance $\tfrac14$. The list "no heads, one head, two heads" is **not** equally likely, because "one head" can happen two ways. List outcomes so that each is equally likely, then count.

Events are also described with words, and the words tell you what to count:

- **not** $A$: all the outcomes outside $A$.
- $A$ **or** $B$: the outcomes in either event. If the events share no outcome, just add their counts.

---

## Example: a "not" event
:: role=example kp=equally-likely-outcomes id=equally-likely-outcomes-sec2

A fair $10$-sided die is numbered $1$ to $10$. It is rolled once. What is the probability of **not** landing on a prime number?

**List the sample space.** $S = \{1, 2, \dots, 10\}$, so $N = 10$ and every face is equally likely.

**Count the favourable outcomes.** The primes up to $10$ are $2, 3, 5, 7$. The outcomes that are *not* prime are the other six:

$$\{1, 4, 6, 8, 9, 10\}, \qquad n = 6.$$

**Divide.**

$$P = \frac{6}{10} = \frac{3}{5}.$$

**Conclusion.** The probability is $\dfrac35 = 0.6$.

---

:: role=check kp=equally-likely-outcomes id=equally-likely-outcomes-lesson-check-2
? A fair $12$-sided die is numbered $1$ to $12$. What is the probability of **not** rolling a multiple of $4$? Give a fraction.

**Answer:** \frac{3}{4}

**Solution:**
**Step:** Recall the equally-likely rule $P(A) = \dfrac{n}{N}$, with $N$ outcomes in all and $n$ in the event. $N = 12$. The multiples of $4$ are $4, 8, 12$, so $3$ faces are excluded and $n = 12 - 3 = 9$ faces remain. $P = \dfrac{9}{12} = \dfrac{3}{4}$.

---

:: role=check kp=equally-likely-outcomes id=equally-likely-outcomes-lesson-check-2b
? A fair spinner has $8$ equal sections numbered $1$ to $8$. What is the probability it does **not** stop on an even number? Give a fraction.

**Answer:** \frac{1}{2}

**Solution:**
**Step:** Recall the equally-likely rule $P(A) = \dfrac{n}{N}$, with $N$ outcomes in all and $n$ in the event. $N = 8$ and the sections are equal, so each is equally likely. The evens are $2, 4, 6, 8$, so the numbers that are *not* even are $1, 3, 5, 7$ and $n = 4$. $P = \dfrac{4}{8} = \dfrac{1}{2}$.

---

## Example: an "or" event with no overlap
:: role=example kp=equally-likely-outcomes id=equally-likely-outcomes-sec3

A raffle drum holds tickets numbered $1$ to $15$. One ticket is drawn at random. What is the probability that its number is divisible by $4$ **or** divisible by $7$?

**Find the total.** There are $N = 15$ equally likely tickets.

**Count each condition.** The tickets divisible by $4$ are $\{4, 8, 12\}$, three of them. The tickets divisible by $7$ are $\{7, 14\}$, two of them.

**Combine with "or".** No ticket is in both lists, so nothing is counted twice and we simply add:

$$n = 3 + 2 = 5.$$

**Divide.**

$$P = \frac{5}{15} = \frac{1}{3}.$$

**Conclusion.** The probability is $\dfrac13$.

---

:: role=check kp=equally-likely-outcomes id=equally-likely-outcomes-lesson-check-3
? Cards numbered $1$ to $20$ are in a box and one is drawn at random. What is the probability that the number is divisible by $6$ or divisible by $7$? Give a fraction.

**Answer:** \frac{1}{4}

**Solution:**
**Step:** Recall the equally-likely rule $P(A) = \dfrac{n}{N}$, with $N$ outcomes in all and $n$ in the event. $N = 20$. The multiples of $6$ are $6, 12, 18$ and the multiples of $7$ are $7, 14$. No number is in both lists, so $n = 3 + 2 = 5$ and $P = \dfrac{5}{20} = \dfrac{1}{4}$.

---

:: role=check kp=equally-likely-outcomes id=equally-likely-outcomes-lesson-check-3b
? A drawer holds $6$ black pens, $5$ blue pens and $9$ red pens. One pen is picked at random. What is the probability that it is black or blue? Give a fraction.

**Answer:** \frac{11}{20}

**Solution:**
**Step:** Recall the equally-likely rule $P(A) = \dfrac{n}{N}$, with $N$ outcomes in all and $n$ in the event. The total is $N = 6 + 5 + 9 = 20$ pens. A pen has one colour, so the black and blue groups do not overlap and $n = 6 + 5 = 11$. $P = \dfrac{11}{20}$.

---

## Playing cards
:: role=tutorial kp=equally-likely-outcomes

Many exercises use a standard deck of $52$ cards. It has $4$ **suits**: hearts and diamonds are red, clubs and spades are black. Each suit has $13$ cards: ace, $2$ to $10$, jack, queen and king. The jack, queen and king are the **face cards**, so there are $3 \times 4 = 12$ of them.

| Group | How many |
|---|---|
| All cards | $52$ |
| Each suit | $13$ |
| Red cards, black cards | $26$ each |
| Face cards | $12$ |
| Each rank (all aces, all kings, ...) | $4$ |

A card drawn from a shuffled deck is equally likely to be any of the $52$.

---

## Example: one card from a deck
:: role=example kp=equally-likely-outcomes id=equally-likely-outcomes-sec4

One card is drawn from a well-shuffled deck of $52$. What is the probability that it is a king or a queen?

**Find the total.** $N = 52$ equally likely cards.

**Count the favourable outcomes.** There are $4$ kings and $4$ queens. A card cannot be both, so the groups do not overlap:

$$n = 4 + 4 = 8.$$

**Divide and simplify.**

$$P = \frac{8}{52} = \frac{2}{13}.$$

**Conclusion.** The probability is $\dfrac{2}{13}$.

---

:: role=check kp=equally-likely-outcomes id=equally-likely-outcomes-lesson-check-4
? One card is drawn from a standard $52$-card deck. What is the probability that it is a black face card? Give a fraction.

**Answer:** \frac{3}{26}

**Solution:**
**Step:** Recall the equally-likely rule $P(A) = \dfrac{n}{N}$, with $N$ outcomes in all and $n$ in the event. $N = 52$. The black suits are clubs and spades, each with $3$ face cards, so $n = 3 + 3 = 6$. $P = \dfrac{6}{52} = \dfrac{3}{26}$.

---

:: role=check kp=equally-likely-outcomes id=equally-likely-outcomes-lesson-check-4b
? One card is drawn from a standard $52$-card deck. What is the probability that it is an ace or a ten? Give a fraction.

**Answer:** \frac{2}{13}

**Solution:**
**Step:** Recall the equally-likely rule $P(A) = \dfrac{n}{N}$, with $N$ outcomes in all and $n$ in the event. $N = 52$. There are $4$ aces and $4$ tens, and no card is both, so $n = 4 + 4 = 8$. $P = \dfrac{8}{52} = \dfrac{2}{13}$.

---

## Not every outcome is equally likely
:: role=tutorial kp=equally-likely-outcomes

A real sensor may report "ok" most of the time and "fault" rarely. The outcomes are then not equally likely and we cannot count. Instead each outcome $o$ is given a probability $P(o)$ directly (from a model or from long-run data). These numbers follow two rules, called the **axioms** of probability:

1. Every probability is between $0$ and $1$: $0 \le P(A) \le 1$.
2. The probabilities of all the outcomes in the sample space add up to $1$: $P(S) = 1$.

The probability of an event is then the sum of the probabilities of the outcomes inside it. Rule 2 lets you find a missing probability: it is whatever is left over from $1$.

---

## Example: a missing outcome probability
:: role=example kp=equally-likely-outcomes id=equally-likely-outcomes-sec5

A monitor reports one of four status codes. The probabilities of three of them are known:

| Status | ok | warning | fault | offline |
|---|---|---|---|---|
| Probability | $0.62$ | $0.21$ | $0.08$ | $p$ |

Find $p$, and then the probability that the status is *not* ok.

**Use the second axiom.** The four outcomes cover the whole sample space, so their probabilities sum to $1$:

$$0.62 + 0.21 + 0.08 + p = 1.$$

**Solve for $p$.** The three known values add to $0.91$, so

$$p = 1 - 0.91 = 0.09.$$

**Add outcomes for the event.** "Not ok" is warning, fault or offline:

$$0.21 + 0.08 + 0.09 = 0.38.$$

**Conclusion.** $p = 0.09$ and $P(\text{not ok}) = 0.38$.

---

:: role=check kp=equally-likely-outcomes id=equally-likely-outcomes-lesson-check-5
? A die is loaded so that faces $1$ to $5$ have probabilities $0.10$, $0.15$, $0.20$, $0.25$ and $0.05$. Find the probability of rolling a $6$.

**Answer:** 0.25

**Solution:**
**Step:** Recall the second axiom, $P(S) = 1$: the probabilities of mutually exclusive outcomes that make up the whole sample space add to $1$. The six outcomes make up the whole sample space, so their probabilities sum to $1$. The five known values add to $0.75$, so $P(6) = 1 - 0.75 = 0.25$.

---

:: role=check kp=equally-likely-outcomes id=equally-likely-outcomes-lesson-check-5b
? A router logs a packet as delivered, delayed, or dropped, with $P(\text{delivered}) = 0.88$ and $P(\text{delayed}) = 0.07$. What is $P(\text{dropped})$?

**Answer:** 0.05

**Solution:**
**Step:** Recall the second axiom, $P(S) = 1$: the probabilities of mutually exclusive outcomes that make up the whole sample space add to $1$. The three outcomes cover the sample space, so $0.88 + 0.07 + P(\text{dropped}) = 1$. The known part is $0.95$, so $P(\text{dropped}) = 1 - 0.95 = 0.05$.

---

# Lesson: recap
:: id=probability-axioms-recap minutes=5 title="Single events in probability: recap"

## Probability of a single event
:: role=tutorial kp=equally-likely-outcomes

When the outcomes are **equally likely**, $P(A) = \dfrac{n}{N}$, the number of favourable outcomes over the number of outcomes in $S$. Read $n$ and $N$ from a table or a list, and check that no outcome is favoured. "Not" counts everything outside $A$, and "or" adds counts only when the events share no outcome. When outcomes are not equally likely, each has its own probability between $0$ and $1$ and all of them add to $1$, so a missing one is $1$ minus the rest.

---

## Example: a probability from a table
:: role=example kp=equally-likely-outcomes

A box holds $6$ red, $9$ blue and $5$ green markers. One is picked at random, so $P(\text{blue}) = \dfrac{9}{20}$ and $P(\text{red or green}) = \dfrac{11}{20}$.

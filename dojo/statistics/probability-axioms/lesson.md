---
topic: probability-axioms
title: Probability and Its Axioms
order: 110
kps:
  - key: equally-likely-outcomes
    title: Probability by counting equally likely outcomes
    prerequisites: [sample-spaces-and-events/sample-spaces, combinations/combinations]
  - key: axioms-and-complements
    title: The axioms and the complement rule
    prerequisites: [equally-likely-outcomes, complements-and-exclusive-events/complement-and-exclusive]
---

# Lesson: full
:: id=probability-axioms-lesson minutes=70 title="Probability and its axioms"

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

## When the outcomes are arrangements
:: role=tutorial kp=equally-likely-outcomes

Often the experiment is "make a code" or "pick several items", and the outcomes are too many to list. We still count $N$ and $n$, now with the tools from the counting lesson.

- **Order matters** (codes, passwords, ranked lists): count with the product rule or with $P(n, r) = \dfrac{n!}{(n-r)!}$. If repeats are allowed, each of the $r$ slots has all $n$ options: $n^r$.
- **Order does not matter** (a committee, a hand of cards, a sample from a lot): count with combinations $\dbinom{n}{r}$.

The key is to use the **same kind of count** for $N$ and for $n$. If you count the whole sample space as ordered, count the favourable outcomes as ordered too.

---

## Example: a code with no repeated letters
:: role=example kp=equally-likely-outcomes id=equally-likely-outcomes-sec5

A device is protected by a $3$-letter code made from the letters A to F. Letters may repeat, and every code is equally likely. What is the probability that the code has no repeated letter?

**Count the whole sample space.** Order matters and each slot can be any of $6$ letters:

$$N = 6 \cdot 6 \cdot 6 = 6^3 = 216.$$

**Count the favourable codes.** With no repeats, the first slot has $6$ choices, the second $5$, the third $4$. This is a permutation:

$$n = P(6, 3) = 6 \cdot 5 \cdot 4 = 120.$$

**Divide.**

$$P = \frac{120}{216} = \frac{5}{9}.$$

**Conclusion.** The probability is $\dfrac{5}{9}$.

---

:: role=check kp=equally-likely-outcomes id=equally-likely-outcomes-lesson-check-5
? A $3$-digit code uses digits $1$ to $8$, and digits may repeat. What is the probability that the code has no repeated digit? Give a fraction.

**Answer:** \frac{21}{32}

**Solution:**
**Step:** Recall the equally-likely rule $P(A) = \dfrac{n}{N}$, with the counts found by the rule of product (one factor per slot). With repeats, $N = 8^3 = 512$. With no repeats, $n = 8 \cdot 7 \cdot 6 = 336$. $P = \dfrac{336}{512} = \dfrac{21}{32}$.

---

:: role=check kp=equally-likely-outcomes id=equally-likely-outcomes-lesson-check-5b
? A $4$-letter code is made from the letters A to E, and letters may repeat. What is the probability that all four letters are different? Give a fraction.

**Answer:** \frac{24}{125}

**Solution:**
**Step:** Recall the equally-likely rule $P(A) = \dfrac{n}{N}$, with the counts found by the rule of product (one factor per slot). Allowing repeats, $N = 5^4 = 625$. All different means $n = 5 \cdot 4 \cdot 3 \cdot 2 = 120$. $P = \dfrac{120}{625} = \dfrac{24}{125}$.

---

## Example: choosing a group (order does not matter)
:: role=example kp=equally-likely-outcomes id=equally-likely-outcomes-sec6

A design review team has $5$ junior and $7$ senior engineers. Two of the $12$ are chosen at random to present. What is the probability that both are junior?

**Count the whole sample space.** The two presenters are a group, and the order of choosing does not matter, so we use combinations:

$$N = \binom{12}{2} = \frac{12 \cdot 11}{2} = 66.$$

**Count the favourable groups.** Both must come from the $5$ juniors:

$$n = \binom{5}{2} = \frac{5 \cdot 4}{2} = 10.$$

**Divide.**

$$P = \frac{10}{66} = \frac{5}{33}.$$

**Conclusion.** The probability is $\dfrac{5}{33}$.

---

:: role=check kp=equally-likely-outcomes id=equally-likely-outcomes-lesson-check-6
? A box holds $9$ capacitors, $4$ of which are faulty. Three are taken at random. What is the probability that all three are faulty? Give a fraction.

**Answer:** \frac{1}{21}

**Solution:**
**Step:** Recall the equally-likely rule $P(A) = \dfrac{n}{N}$ and the number of combinations $\dbinom{a}{b} = \dfrac{a!}{(a-b)!\,b!}$. The order of the three does not matter, so $N = \dbinom{9}{3} = 84$. All three faulty means choosing $3$ of the $4$ faulty ones, so $n = \dbinom{4}{3} = 4$. $P = \dfrac{4}{84} = \dfrac{1}{21}$.

---

:: role=check kp=equally-likely-outcomes id=equally-likely-outcomes-lesson-check-6b
? A lot has $14$ sensors, $6$ of which are out of calibration. Two sensors are tested at random. What is the probability that both are out of calibration? Give a fraction.

**Answer:** \frac{15}{91}

**Solution:**
**Step:** Recall the equally-likely rule $P(A) = \dfrac{n}{N}$ and the number of combinations $\dbinom{a}{b} = \dfrac{a!}{(a-b)!\,b!}$. $N = \dbinom{14}{2} = 91$ pairs, and the favourable pairs come from the $6$ bad sensors, $n = \dbinom{6}{2} = 15$. $P = \dfrac{15}{91}$.

---

## Choosing from two or more groups
:: role=tutorial kp=equally-likely-outcomes

What if the group we draw must contain a mix, such as "exactly $2$ red and $2$ blue"? Choose from each group separately, then **multiply** (the rule of product):

$$n = \binom{\text{reds}}{\text{red chosen}} \cdot \binom{\text{blues}}{\text{blue chosen}}.$$

The denominator is still the number of ways to choose the whole sample from the whole lot, ignoring colours. Check that the numbers chosen add up to the sample size.

---

## Example: exactly so many of each kind
:: role=example kp=equally-likely-outcomes id=equally-likely-outcomes-sec7

A drawer holds $6$ red, $5$ blue and $4$ green cables. Four cables are taken at random. What is the probability of getting exactly $2$ red and $2$ blue cables?

**Count the whole sample space.** There are $6 + 5 + 4 = 15$ cables and we take $4$, order irrelevant:

$$N = \binom{15}{4} = 1365.$$

**Count the favourable samples.** Choose $2$ of the $6$ reds *and* $2$ of the $5$ blues. That makes $4$ cables and no green, so we multiply:

$$n = \binom{6}{2}\binom{5}{2} = 15 \cdot 10 = 150.$$

**Divide.**

$$P = \frac{150}{1365} = \frac{10}{91}.$$

**Conclusion.** The probability is $\dfrac{10}{91} \approx 0.110$.

---

:: role=check kp=equally-likely-outcomes id=equally-likely-outcomes-lesson-check-7
? A bag holds $5$ red and $6$ green beads. Four beads are drawn at random. What is the probability of exactly $3$ red and $1$ green? Give a fraction.

**Answer:** \frac{2}{11}

**Solution:**
**Step:** Recall the equally-likely rule $P(A) = \dfrac{n}{N}$ and the number of combinations $\dbinom{a}{b} = \dfrac{a!}{(a-b)!\,b!}$. $N = \dbinom{11}{4} = 330$. Choose $3$ of $5$ reds and $1$ of $6$ greens, so $n = \dbinom{5}{3}\dbinom{6}{1} = 10 \cdot 6 = 60$. $P = \dfrac{60}{330} = \dfrac{2}{11}$.

---

:: role=check kp=equally-likely-outcomes id=equally-likely-outcomes-lesson-check-7b
? A tray holds $8$ chips, of which $3$ are defective and $5$ are good. Three chips are taken at random. What is the probability that exactly one is defective? Give a fraction.

**Answer:** \frac{15}{28}

**Solution:**
**Step:** Recall the equally-likely rule $P(A) = \dfrac{n}{N}$ and the number of combinations $\dbinom{a}{b} = \dfrac{a!}{(a-b)!\,b!}$. $N = \dbinom{8}{3} = 56$. Exactly one defective means one of the $3$ defective and the other two from the $5$ good, so $n = \dbinom{3}{1}\dbinom{5}{2} = 3 \cdot 10 = 30$. $P = \dfrac{30}{56} = \dfrac{15}{28}$.

---

## Not every outcome is equally likely
:: role=tutorial kp=axioms-and-complements

A real sensor may report "ok" most of the time and "fault" rarely. The outcomes are then not equally likely and we cannot count. Instead each outcome $o$ is given a probability $P(o)$ directly (from a model or from long-run data). These numbers follow two rules, called the **axioms** of probability:

1. Every probability is between $0$ and $1$: $0 \le P(A) \le 1$.
2. The probabilities of all the outcomes in the sample space add up to $1$: $P(S) = 1$.

The probability of an event is then the sum of the probabilities of the outcomes inside it. Rule 2 lets you find a missing probability: it is whatever is left over from $1$.

---

## Example: a missing outcome probability
:: role=example kp=axioms-and-complements id=axioms-and-complements-sec1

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

:: role=check kp=axioms-and-complements id=axioms-and-complements-lesson-check-1
? A die is loaded so that faces $1$ to $5$ have probabilities $0.10$, $0.15$, $0.20$, $0.25$ and $0.05$. Find the probability of rolling a $6$.

**Answer:** 0.25

**Solution:**
**Step:** Recall the second axiom, $P(S) = 1$: the probabilities of mutually exclusive outcomes that make up the whole sample space add to $1$. The six outcomes make up the whole sample space, so their probabilities sum to $1$. The five known values add to $0.75$, so $P(6) = 1 - 0.75 = 0.25$.

---

:: role=check kp=axioms-and-complements id=axioms-and-complements-lesson-check-1b
? A router logs a packet as delivered, delayed, or dropped, with $P(\text{delivered}) = 0.88$ and $P(\text{delayed}) = 0.07$. What is $P(\text{dropped})$?

**Answer:** 0.05

**Solution:**
**Step:** Recall the second axiom, $P(S) = 1$: the probabilities of mutually exclusive outcomes that make up the whole sample space add to $1$. The three outcomes cover the sample space, so $0.88 + 0.07 + P(\text{dropped}) = 1$. The known part is $0.95$, so $P(\text{dropped}) = 1 - 0.95 = 0.05$.

---

## The complement of an event
:: role=tutorial kp=axioms-and-complements

The **complement** of an event $A$, written $A'$, is the opposite event: it contains every outcome of $S$ that is **not** in $A$. If $A$ is "the part passes", then $A'$ is "the part fails".

Every outcome is either in $A$ or in $A'$, never both, so their probabilities fill up the whole sample space:

$$P(A) + P(A') = 1 \qquad\Longleftrightarrow\qquad P(A') = 1 - P(A).$$

This is the **complement rule**. It is most useful for the phrase **"at least one"**. Counting "at least one defective" directly means counting one, two, three, ... defectives. Its complement is just "none defective", a single case. So find the probability of the complement and subtract it from $1$.

---

## Example: the complement in words and symbols
:: role=example kp=axioms-and-complements id=axioms-and-complements-sec2

Three fair coins are tossed. Let $A$ be the event "all three land the same". Describe $A'$ in words and find $P(A')$.

**List the sample space.** There are $2^3 = 8$ equally likely outcomes:

$$\{HHH, HHT, HTH, HTT, THH, THT, TTH, TTT\}.$$

**Find $A$.** All three the same means $HHH$ or $TTT$, so $P(A) = \dfrac{2}{8} = \dfrac14$.

**Describe $A'$.** It is the opposite of "all three the same": the three coins are **not** all the same, which means at least one head and at least one tail.

**Apply the complement rule.**

$$P(A') = 1 - P(A) = 1 - \frac14 = \frac34.$$

**Conclusion.** $A'$ is "not all three the same", and $P(A') = \dfrac34$. Counting agrees: $6$ of the $8$ outcomes are in $A'$.

---

:: role=check kp=axioms-and-complements id=axioms-and-complements-lesson-check-2
? Two fair dice are rolled. Let $A$ be the event "the sum is $7$", for which $P(A) = \dfrac{1}{6}$. Find $P(A')$ as a fraction.

**Answer:** \frac{5}{6}

**Solution:**
**Step:** Recall the complement rule $P(A') = 1 - P(A)$. $A'$ is the event "the sum is not $7$". By the complement rule, $P(A') = 1 - P(A) = 1 - \dfrac16 = \dfrac56$.

---

:: role=check kp=axioms-and-complements id=axioms-and-complements-lesson-check-2b
? A fair coin is tossed twice. Let $A$ be the event "at least one head". Which description of $A'$ and value of $P(A')$ is correct?

1. $A'$ is "at least one tail", $P(A') = \dfrac14$
2. $A'$ is "no heads", $P(A') = \dfrac14$
3. $A'$ is "no heads", $P(A') = \dfrac34$
4. $A'$ is "exactly one head", $P(A') = \dfrac12$
5. $A'$ is "two tails or two heads", $P(A') = \dfrac12$

**Correct:** 2

**Solution:**
**Step:** Recall the complement rule $P(A) = 1 - P(A')$. The opposite of "at least one head" is "no heads", which means $TT$. Only $1$ of the $4$ equally likely outcomes is $TT$, so $P(A') = \dfrac14$, option 2. Check with the rule: $P(A) = \dfrac34$ and $1 - \dfrac34 = \dfrac14$.

---

## Example: a probability given for the opposite event
:: role=example kp=axioms-and-complements id=axioms-and-complements-sec3

Five cables are drawn from a lot. Let $A$ be the event "none of the five is faulty", and suppose $P(A) = 0.58$. What is the probability that **at least one** of the five is faulty?

**Spot the complement.** The opposite of "none is faulty" is "at least one is faulty". So the event we want is exactly $A'$.

**Apply the rule.**

$$P(A') = 1 - P(A) = 1 - 0.58 = 0.42.$$

**Conclusion.** The probability that at least one cable is faulty is $0.42$.

---

:: role=check kp=axioms-and-complements id=axioms-and-complements-lesson-check-3
? Three cards are drawn from a deck. Let $A$ be the event "no heart is drawn", and suppose $P(A) = 0.41$. What is the probability that at least one heart is drawn?

**Answer:** 0.59

**Solution:**
**Step:** Recall the complement rule $P(A') = 1 - P(A)$. "At least one heart" is the opposite of "no heart", so it is $A'$. $P(A') = 1 - 0.41 = 0.59$.

---

:: role=check kp=axioms-and-complements id=axioms-and-complements-lesson-check-3b
? In a production run, the probability that every unit in a sample of $6$ passes inspection is $0.37$. What is the probability that at least one unit in the sample fails?

**Answer:** 0.63

**Solution:**
**Step:** Recall the complement rule $P(A') = 1 - P(A)$. "At least one fails" is the opposite of "all pass". The complement rule gives $1 - 0.37 = 0.63$.

---

## Example: checking statements about an event and its complement
:: role=example kp=axioms-and-complements id=axioms-and-complements-sec4

A box holds $20$ bulbs, of which $4$ are dim. One bulb is picked at random. Let $A$ be the event "the bulb is not dim". Which statements are true?

I. $P(A) = 0.8$

II. $A'$ is the event "the bulb is dim"

III. $P(A') = 0.8$

**Statement I.** There are $16$ bulbs that are not dim, so $P(A) = \dfrac{16}{20} = 0.8$. True.

**Statement II.** $A'$ is the opposite of "not dim", which is "dim". True.

**Statement III.** $P(A') = 1 - 0.8 = 0.2$, not $0.8$. False. (Check: $4$ dim bulbs out of $20$ is $0.2$.)

**Conclusion.** Statements I and II are true, and III is false.

---

:: role=check kp=axioms-and-complements id=axioms-and-complements-lesson-check-4
? A fair coin is tossed twice. Let $A$ be the event "two heads". Which statements are true?

I. $P(A) = 0.5$

II. $A'$ is the event "two tails"

III. $P(A') = 0.75$

1. I only
2. II only
3. III only
4. I and III only
5. II and III only

**Correct:** 3

**Solution:**
**Step:** Recall the equally-likely rule $P(A) = \dfrac{n}{N}$ and the complement rule $P(A') = 1 - P(A)$. I: only $HH$ of the four outcomes is in $A$, so $P(A) = 0.25$, not $0.5$. False.
**Step:** II: the opposite of "two heads" is "at least one tail", which also includes $HT$ and $TH$. False. III: $P(A') = 1 - 0.25 = 0.75$. True. Only III is true, option 3.

---

:: role=check kp=axioms-and-complements id=axioms-and-complements-lesson-check-4b
? A fair die is rolled. Let $A$ be the event "the result is more than $4$". Which statements are true?

I. $P(A) = \dfrac13$

II. $A'$ is the event "the result is less than $4$"

III. $P(A') = \dfrac23$

1. I only
2. I and III only
3. II and III only
4. III only
5. I, II and III

**Correct:** 2

**Solution:**
**Step:** Recall the equally-likely rule $P(A) = \dfrac{n}{N}$ and the complement rule $P(A') = 1 - P(A)$. I: the faces $5$ and $6$ are in $A$, so $P(A) = \dfrac26 = \dfrac13$. True.
**Step:** II: the opposite of "more than $4$" is "at most $4$", which includes the face $4$. "Less than $4$" leaves it out, so II is false. III: $P(A') = 1 - \dfrac13 = \dfrac23$, true. I and III only, option 2.

---

## Counting the complement: "at least two the same"
:: role=tutorial kp=axioms-and-complements

The complement rule combines with counting for the classic "at least two share" problems. The event "at least two items match" is hard to count directly, but its opposite "all items are different" is a single permutation count. So:

1. Count $N$, all the ways to assign values (repeats allowed): $N = n^r$.
2. Count $n_{\text{all different}} = P(n, r)$.
3. Compute $P(A') = \dfrac{P(n, r)}{n^r}$, then $P(A) = 1 - P(A')$.

---

## Example: at least two sensors on the same channel
:: role=example kp=axioms-and-complements id=axioms-and-complements-sec5

Four sensors are each assigned at random to one of $6$ radio channels, and several sensors may share a channel. What is the probability that at least two sensors share a channel? Round to three decimal places.

**Name the events.** Let $A$ be "at least two sensors share a channel". Its complement $A'$ is "all four sensors are on different channels", which is easier to count.

**Count all assignments.** Each of the $4$ sensors independently has $6$ options:

$$N = 6^4 = 1296.$$

**Count the assignments with no sharing.** The first sensor has $6$ channels, the second $5$, the third $4$ and the fourth $3$:

$$n = P(6, 4) = 6 \cdot 5 \cdot 4 \cdot 3 = 360.$$

**Find the complement, then subtract.**

$$P(A') = \frac{360}{1296} \approx 0.278, \qquad P(A) = 1 - 0.278 = 0.722.$$

**Conclusion.** The probability is about $0.722$.

---

:: role=check kp=axioms-and-complements id=axioms-and-complements-lesson-check-5
? Three technicians each pick a time slot at random from $10$ slots. Slots may be shared. What is the probability that at least two pick the same slot?

**Answer:** 0.28

**Solution:**
**Step:** Recall the complement rule $P(A) = 1 - P(A')$ and the equally-likely rule $P(A') = \dfrac{n}{N}$. Let $A'$ be "all three slots differ". $N = 10^3 = 1000$ and $n = 10 \cdot 9 \cdot 8 = 720$, so $P(A') = 0.72$. Then $P(A) = 1 - 0.72 = 0.28$.

---

:: role=check kp=axioms-and-complements id=axioms-and-complements-lesson-check-5b
? Five chips are each placed at random in one of $8$ bins, and bins may hold several chips. What is the probability that at least two chips share a bin? Round to three decimal places.

**Answer:** 0.795

**Tolerance:** 0.0005

**Solution:**
**Step:** Recall the complement rule $P(A) = 1 - P(A')$ and the equally-likely rule $P(A') = \dfrac{n}{N}$. The complement is "all five chips in different bins": $N = 8^5 = 32768$ and $n = 8 \cdot 7 \cdot 6 \cdot 5 \cdot 4 = 6720$, so $P(A') = \dfrac{6720}{32768} \approx 0.205$. Then $P(A) = 1 - 0.205 = 0.795$.

---

# Lesson: recap
:: id=probability-axioms-recap minutes=8 title="Probability and its axioms: recap"

## Probability by counting
:: role=tutorial kp=equally-likely-outcomes

When the outcomes are **equally likely**, $P(A) = \dfrac{n}{N}$, the number of favourable outcomes over the number of outcomes in $S$. Count $N$ and $n$ in the same way: with the product rule or permutations when order matters (and $n^r$ if repeats are allowed), and with combinations when it does not. For a mix such as "exactly $2$ red and $2$ blue", multiply the combinations from each group. "Or" adds counts only when the events share no outcome.

---

## Example: counting a probability
:: role=example kp=equally-likely-outcomes

A bag has $5$ red and $6$ green beads and $4$ are drawn. For exactly $3$ red and $1$ green, $N = \dbinom{11}{4} = 330$ and $n = \dbinom{5}{3}\dbinom{6}{1} = 60$, so $P = \dfrac{60}{330} = \dfrac{2}{11}$.

---

## The axioms and the complement
:: role=tutorial kp=axioms-and-complements

Probabilities lie between $0$ and $1$, and the probabilities of all the outcomes in $S$ add up to $1$. So a missing outcome probability is $1$ minus the rest. The complement rule is $P(A') = 1 - P(A)$. Use it for "at least one": find the probability of "none" and subtract from $1$. For "at least two share", count the all-different case with a permutation, divide by $n^r$, and subtract.

---

## Example: the complement rule
:: role=example kp=axioms-and-complements

If the probability that no unit in a sample fails is $0.37$, then the probability that at least one fails is $1 - 0.37 = 0.63$.

---
topic: probability-with-counting
title: Computing Probabilities Using Combinatorics
order: 111
kps:
  - key: counting-probability
    title: Probability by counting arrangements and groups
    prerequisites: [probability-axioms/equally-likely-outcomes, combinations/combinations]
    from: [equally-likely-outcomes]
---

# Lesson: full
:: id=probability-with-counting-lesson minutes=35 title="Computing probabilities using combinatorics"

## When the outcomes are arrangements
:: role=tutorial kp=counting-probability

Often the experiment is "make a code" or "pick several items", and the outcomes are too many to list. We still count $N$ and $n$, now with the tools from the counting lesson.

- **Order matters** (codes, passwords, ranked lists): count with the product rule or with $P(n, r) = \dfrac{n!}{(n-r)!}$. If repeats are allowed, each of the $r$ slots has all $n$ options: $n^r$.
- **Order does not matter** (a committee, a hand of cards, a sample from a lot): count with combinations $\dbinom{n}{r}$.

The key is to use the **same kind of count** for $N$ and for $n$. If you count the whole sample space as ordered, count the favourable outcomes as ordered too.

---

## Example: a code with no repeated letters
:: role=example kp=counting-probability id=probability-with-counting-sec1

A device is protected by a $3$-letter code made from the letters A to F. Letters may repeat, and every code is equally likely. What is the probability that the code has no repeated letter?

**Count the whole sample space.** Order matters and each slot can be any of $6$ letters:

$$N = 6 \cdot 6 \cdot 6 = 6^3 = 216.$$

**Count the favourable codes.** With no repeats, the first slot has $6$ choices, the second $5$, the third $4$. This is a permutation:

$$n = P(6, 3) = 6 \cdot 5 \cdot 4 = 120.$$

**Divide.**

$$P = \frac{120}{216} = \frac{5}{9}.$$

**Conclusion.** The probability is $\dfrac{5}{9}$.

---

:: role=check kp=counting-probability id=probability-with-counting-lesson-check-1
? A $3$-digit code uses digits $1$ to $8$, and digits may repeat. What is the probability that the code has no repeated digit? Give a fraction.

**Answer:** \frac{21}{32}

**Solution:**
**Step:** Recall the equally-likely rule $P(A) = \dfrac{n}{N}$, with the counts found by the rule of product (one factor per slot). With repeats, $N = 8^3 = 512$. With no repeats, $n = 8 \cdot 7 \cdot 6 = 336$. $P = \dfrac{336}{512} = \dfrac{21}{32}$.

---

:: role=check kp=counting-probability id=probability-with-counting-lesson-check-1b
? A $4$-letter code is made from the letters A to E, and letters may repeat. What is the probability that all four letters are different? Give a fraction.

**Answer:** \frac{24}{125}

**Solution:**
**Step:** Recall the equally-likely rule $P(A) = \dfrac{n}{N}$, with the counts found by the rule of product (one factor per slot). Allowing repeats, $N = 5^4 = 625$. All different means $n = 5 \cdot 4 \cdot 3 \cdot 2 = 120$. $P = \dfrac{120}{625} = \dfrac{24}{125}$.

---

## Example: choosing a group (order does not matter)
:: role=example kp=counting-probability id=probability-with-counting-sec2

A design review team has $5$ junior and $7$ senior engineers. Two of the $12$ are chosen at random to present. What is the probability that both are junior?

**Count the whole sample space.** The two presenters are a group, and the order of choosing does not matter, so we use combinations:

$$N = \binom{12}{2} = \frac{12 \cdot 11}{2} = 66.$$

**Count the favourable groups.** Both must come from the $5$ juniors:

$$n = \binom{5}{2} = \frac{5 \cdot 4}{2} = 10.$$

**Divide.**

$$P = \frac{10}{66} = \frac{5}{33}.$$

**Conclusion.** The probability is $\dfrac{5}{33}$.

---

:: role=check kp=counting-probability id=probability-with-counting-lesson-check-2
? A box holds $9$ capacitors, $4$ of which are faulty. Three are taken at random. What is the probability that all three are faulty? Give a fraction.

**Answer:** \frac{1}{21}

**Solution:**
**Step:** Recall the equally-likely rule $P(A) = \dfrac{n}{N}$ and the number of combinations $\dbinom{a}{b} = \dfrac{a!}{(a-b)!\,b!}$. The order of the three does not matter, so $N = \dbinom{9}{3} = 84$. All three faulty means choosing $3$ of the $4$ faulty ones, so $n = \dbinom{4}{3} = 4$. $P = \dfrac{4}{84} = \dfrac{1}{21}$.

---

:: role=check kp=counting-probability id=probability-with-counting-lesson-check-2b
? A lot has $14$ sensors, $6$ of which are out of calibration. Two sensors are tested at random. What is the probability that both are out of calibration? Give a fraction.

**Answer:** \frac{15}{91}

**Solution:**
**Step:** Recall the equally-likely rule $P(A) = \dfrac{n}{N}$ and the number of combinations $\dbinom{a}{b} = \dfrac{a!}{(a-b)!\,b!}$. $N = \dbinom{14}{2} = 91$ pairs, and the favourable pairs come from the $6$ bad sensors, $n = \dbinom{6}{2} = 15$. $P = \dfrac{15}{91}$.

---

## Choosing from two or more groups
:: role=tutorial kp=counting-probability

What if the group we draw must contain a mix, such as "exactly $2$ red and $2$ blue"? Choose from each group separately, then **multiply** (the rule of product):

$$n = \binom{\text{reds}}{\text{red chosen}} \cdot \binom{\text{blues}}{\text{blue chosen}}.$$

The denominator is still the number of ways to choose the whole sample from the whole lot, ignoring colours. Check that the numbers chosen add up to the sample size.

---

## Example: exactly so many of each kind
:: role=example kp=counting-probability id=probability-with-counting-sec3

A drawer holds $6$ red, $5$ blue and $4$ green cables. Four cables are taken at random. What is the probability of getting exactly $2$ red and $2$ blue cables?

**Count the whole sample space.** There are $6 + 5 + 4 = 15$ cables and we take $4$, order irrelevant:

$$N = \binom{15}{4} = 1365.$$

**Count the favourable samples.** Choose $2$ of the $6$ reds *and* $2$ of the $5$ blues. That makes $4$ cables and no green, so we multiply:

$$n = \binom{6}{2}\binom{5}{2} = 15 \cdot 10 = 150.$$

**Divide.**

$$P = \frac{150}{1365} = \frac{10}{91}.$$

**Conclusion.** The probability is $\dfrac{10}{91} \approx 0.110$.

---

:: role=check kp=counting-probability id=probability-with-counting-lesson-check-3
? A bag holds $5$ red and $6$ green beads. Four beads are drawn at random. What is the probability of exactly $3$ red and $1$ green? Give a fraction.

**Answer:** \frac{2}{11}

**Solution:**
**Step:** Recall the equally-likely rule $P(A) = \dfrac{n}{N}$ and the number of combinations $\dbinom{a}{b} = \dfrac{a!}{(a-b)!\,b!}$. $N = \dbinom{11}{4} = 330$. Choose $3$ of $5$ reds and $1$ of $6$ greens, so $n = \dbinom{5}{3}\dbinom{6}{1} = 10 \cdot 6 = 60$. $P = \dfrac{60}{330} = \dfrac{2}{11}$.

---

:: role=check kp=counting-probability id=probability-with-counting-lesson-check-3b
? A tray holds $8$ chips, of which $3$ are defective and $5$ are good. Three chips are taken at random. What is the probability that exactly one is defective? Give a fraction.

**Answer:** \frac{15}{28}

**Solution:**
**Step:** Recall the equally-likely rule $P(A) = \dfrac{n}{N}$ and the number of combinations $\dbinom{a}{b} = \dfrac{a!}{(a-b)!\,b!}$. $N = \dbinom{8}{3} = 56$. Exactly one defective means one of the $3$ defective and the other two from the $5$ good, so $n = \dbinom{3}{1}\dbinom{5}{2} = 3 \cdot 10 = 30$. $P = \dfrac{30}{56} = \dfrac{15}{28}$.

---
# Lesson: recap
:: id=probability-with-counting-recap minutes=5 title="Computing probabilities using combinatorics: recap"

## Probability by counting
:: role=tutorial kp=counting-probability

When the outcomes are **equally likely**, $P(A) = \dfrac{n}{N}$, the number of favourable outcomes over the number of outcomes in $S$. Count $N$ and $n$ in the same way: with the product rule or permutations when order matters (and $n^r$ if repeats are allowed), and with combinations when it does not. For a mix such as "exactly $2$ red and $2$ blue", multiply the combinations from each group. "Or" adds counts only when the events share no outcome.

---

## Example: counting a probability
:: role=example kp=counting-probability

A bag has $5$ red and $6$ green beads and $4$ are drawn. For exactly $3$ red and $1$ green, $N = \dbinom{11}{4} = 330$ and $n = \dbinom{5}{3}\dbinom{6}{1} = 60$, so $P = \dfrac{60}{330} = \dfrac{2}{11}$.

---

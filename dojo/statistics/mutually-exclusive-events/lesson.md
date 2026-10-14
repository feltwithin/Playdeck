---
topic: mutually-exclusive-events
title: Mutually Exclusive Events
order: 121
kps:
  - key: mutually-exclusive-test
    title: Mutually exclusive events
    prerequisites: [addition-rules/addition-rule-two-events]
    from: [mutually-exclusive-events]
---

# Lesson: full
:: id=mutually-exclusive-events-lesson minutes=20 title="Mutually Exclusive Events"

## Events that cannot happen together
:: role=tutorial kp=mutually-exclusive-test

Some events can never occur on the same trial. A fair die cannot land on $5$ and on $6$ at once. Two events like this are **mutually exclusive**. They share no outcome, so their intersection is empty and

$$P(A \cap B) = 0.$$

In a Venn diagram, mutually exclusive events are drawn as two circles that do not touch. Because the overlap term is zero, the addition rule shrinks to a plain sum:

$$P(A \cup B) = P(A) + P(B).$$

You can also use the addition rule to **test** whether two events are mutually exclusive. If you know $P(A)$, $P(B)$ and $P(A \cup B)$, find $P(A \cap B) = P(A) + P(B) - P(A \cup B)$. The events are mutually exclusive exactly when this comes out as $0$.

Be careful with the picture in words: "mutually exclusive" is about outcomes that cannot occur together, not about one event being unlikely. Two exclusive events can each have a large probability, but then they cannot add past $1$.

---

## Example: testing for mutually exclusive events
:: role=example kp=mutually-exclusive-test id=mutually-exclusive-events-sec1

Events $A$ and $B$ have $P(A) = \dfrac25$, $P(B) = \dfrac13$ and $P(A \cup B) = \dfrac{11}{15}$. Are $A$ and $B$ mutually exclusive?

**Decide what to check.** The events are mutually exclusive when $P(A \cap B) = 0$. We are not given the overlap, so we find it from the addition rule.

**Solve the addition rule for the overlap.**

$$P(A \cap B) = P(A) + P(B) - P(A \cup B).$$

**Substitute with a common denominator of $15$.**

$$P(A \cap B) = \frac{6}{15} + \frac{5}{15} - \frac{11}{15} = 0.$$

**Conclusion.** The overlap has probability $0$, so $A$ and $B$ are mutually exclusive. Here $P(A \cup B) = P(A) + P(B)$ exactly.

---

:: role=check kp=mutually-exclusive-test id=mutually-exclusive-events-lesson-check-1
? Events $A$ and $B$ have $P(A) = \dfrac14$, $P(B) = \dfrac16$ and $P(A \cup B) = \dfrac13$. Which statement is correct?

1. $A$ and $B$ are mutually exclusive, because $P(A \cap B) = 0$
2. $A$ and $B$ are not mutually exclusive, because $P(A \cap B) = \dfrac1{12}$
3. $A$ and $B$ are not mutually exclusive, because $P(A) \ne P(B)$
4. $A$ and $B$ are mutually exclusive, because $P(A \cup B) < 1$
5. $A$ and $B$ are not mutually exclusive, because $P(A \cap B) = \dfrac{5}{12}$

**Correct:** 2

**Solution:**
**Step:** Recall that events are mutually exclusive exactly when $P(A \cap B) = 0$, and the addition rule solved for the overlap is $P(A \cap B) = P(A) + P(B) - P(A \cup B)$. Find the overlap with the addition rule over the common denominator $12$: $P(A \cap B) = \dfrac{3}{12} + \dfrac{2}{12} - \dfrac{4}{12} = \dfrac{1}{12}$.
**Step:** The overlap is not $0$, so the events are not mutually exclusive. That is option 2. Whether the two probabilities differ, or whether the union is below $1$, says nothing about the overlap.

---

:: role=check kp=mutually-exclusive-test id=mutually-exclusive-events-lesson-check-1b
? Events $A$ and $B$ have $P(A) = 0.3$, $P(B) = 0.45$ and $P(A \cup B) = 0.75$. Which statement is correct?

1. $A$ and $B$ are not mutually exclusive, because $P(A \cap B) = 0.3$
2. $A$ and $B$ are not mutually exclusive, because $P(A) \ne P(B)$
3. $A$ and $B$ are mutually exclusive, because $P(A \cap B) = 0$
4. $A$ and $B$ are mutually exclusive, because $P(A) < P(B)$
5. $A$ and $B$ are not mutually exclusive, because $P(A \cap B) = 0.75$

**Correct:** 3

**Solution:**
**Step:** Recall that events are mutually exclusive exactly when $P(A \cap B) = 0$, and $P(A \cap B) = P(A) + P(B) - P(A \cup B)$. Find the overlap: $P(A \cap B) = 0.3 + 0.45 - 0.75 = 0$.
**Step:** The overlap is $0$, so the events cannot occur together, which is option 3. The union equals the plain sum $P(A) + P(B)$, which is the signature of mutually exclusive events.

---

## Example: finding a probability when events are exclusive
:: role=example kp=mutually-exclusive-test id=mutually-exclusive-events-sec2

Events $A$ and $B$ are mutually exclusive. Given $P(A) = 0.28$ and $P(A \cup B) = 0.5$, find $P(B)$.

**Use the exclusivity.** The events cannot occur together, so $P(A \cap B) = 0$ and the addition rule is just a sum:

$$P(A \cup B) = P(A) + P(B).$$

**Solve for the unknown.**

$$0.5 = 0.28 + P(B) \quad\Rightarrow\quad P(B) = 0.5 - 0.28 = 0.22.$$

**Check.** $0.28 + 0.22 = 0.5$, which matches the union.

**Conclusion.** $P(B) = 0.22$.

---

:: role=check kp=mutually-exclusive-test id=mutually-exclusive-events-lesson-check-2
? Events $A$ and $B$ are mutually exclusive, with $P(A) = \dfrac16$ and $P(A \cup B) = \dfrac5{12}$. Find $P(B)$. Give a fraction.

**Answer:** \frac{1}{4}

**Solution:**
**Step:** Recall that for mutually exclusive events $P(A \cap B) = 0$, so $P(A \cup B) = P(A) + P(B)$. Mutually exclusive means $P(A \cap B) = 0$, so $P(A \cup B) = P(A) + P(B)$ and $P(B) = P(A \cup B) - P(A)$.
**Step:** Over a common denominator of $12$: $P(B) = \dfrac{5}{12} - \dfrac{2}{12} = \dfrac{3}{12} = \dfrac14$.

---

:: role=check kp=mutually-exclusive-test id=mutually-exclusive-events-lesson-check-2b
? Events $A$ and $B$ are mutually exclusive, with $P(A) = 0.41$ and $P(A \cup B) = 0.66$. Find $P(B)$.

**Answer:** 0.25

**Solution:**
**Step:** Recall that for mutually exclusive events $P(A \cap B) = 0$, so $P(A \cup B) = P(A) + P(B)$. The events cannot occur together, so the overlap term is $0$ and $P(A \cup B) = P(A) + P(B)$.
**Step:** Solve for the unknown: $P(B) = 0.66 - 0.41 = 0.25$. Adding back, $0.41 + 0.25 = 0.66$.

---

## Example: spotting that two events cannot overlap
:: role=example kp=mutually-exclusive-test id=mutually-exclusive-events-sec3

One tag is drawn at random from $30$ tags numbered $1$ to $30$. What is the probability that its number is a multiple of $6$ **or** a multiple of $7$?

**Check for overlap first.** A number that is a multiple of both $6$ and $7$ must be a multiple of $42$. The tags only go up to $30$, so no tag is in both groups. The two events are mutually exclusive, and the overlap term is $0$.

**Count each event out of $30$.** The multiples of $6$ are $6, 12, 18, 24, 30$, which is $5$ tags. The multiples of $7$ are $7, 14, 21, 28$, which is $4$ tags.

**Add.**

$$P = \frac{5}{30} + \frac{4}{30} - 0 = \frac{9}{30} = \frac{3}{10}.$$

**Conclusion.** The probability is $\dfrac{3}{10}$.

---

:: role=check kp=mutually-exclusive-test id=mutually-exclusive-events-lesson-check-3
? A bag holds $24$ marbles: $7$ red, $9$ green and $8$ blue. One marble is drawn at random. What is the probability that it is red or blue? Give a fraction.

**Answer:** \frac{5}{8}

**Solution:**
**Step:** Recall that for mutually exclusive events $P(A \cap B) = 0$, so $P(A \cup B) = P(A) + P(B)$. A marble has exactly one colour, so "red" and "blue" cannot both happen. The events are mutually exclusive and the overlap is $0$.
**Step:** Add the probabilities: $\dfrac{7}{24} + \dfrac{8}{24} = \dfrac{15}{24} = \dfrac{5}{8}$.

---

:: role=check kp=mutually-exclusive-test id=mutually-exclusive-events-lesson-check-3b
? The ace of spades falls out of a standard deck, and one card is drawn from the remaining $51$. What is the probability that it is an ace or a spade? Give a fraction.

**Answer:** \frac{5}{17}

**Solution:**
**Step:** Recall that events are mutually exclusive when they share no outcome, $P(A \cap B) = 0$; otherwise $P(A \cup B) = P(A) + P(B) - P(A \cap B)$. The only card that was both an ace and a spade has been removed, so no remaining card is in both groups. The events are mutually exclusive.
**Step:** The deck now has $3$ aces and $12$ spades out of $51$ cards, so $P = \dfrac{3}{51} + \dfrac{12}{51} = \dfrac{15}{51} = \dfrac{5}{17}$.

---

# Lesson: recap
:: id=mutually-exclusive-events-recap minutes=3 title="Mutually Exclusive Events: recap"

## Events that cannot happen together
:: role=tutorial kp=mutually-exclusive-test

Events that cannot happen together have $P(A \cap B) = 0$, and the addition rule becomes $P(A \cup B) = P(A) + P(B)$. To test whether two events are mutually exclusive, compute $P(A) + P(B) - P(A \cup B)$ and see whether it is $0$.

---

## Example: mutually exclusive events
:: role=example kp=mutually-exclusive-test

Given $P(A) = 0.2$, $P(B) = 0.35$ and $P(A \cup B) = 0.5$, the overlap is $0.2 + 0.35 - 0.5 = 0.05 \ne 0$. The events are not mutually exclusive.

---
topic: addition-rules
title: Addition Rules
order: 120
kps:
  - key: addition-rule-two-events
    title: The addition rule for two events
    prerequisites: [probability-axioms/axioms-and-complements]
  - key: mutually-exclusive-events
    title: Mutually exclusive events
    prerequisites: [addition-rule-two-events]
  - key: venn-probabilities
    title: Probabilities from a Venn diagram
    prerequisites: [addition-rule-two-events]
  - key: addition-rule-three-events
    title: The addition rule for three events
    prerequisites: [addition-rule-two-events, permutations/permutations]
---

# Lesson: full
:: id=addition-rules-lesson minutes=90 title="Addition rules"

## Why we subtract the overlap
:: role=tutorial kp=addition-rule-two-events

A test engineer wants the chance that a sensor fails the heat test **or** the vibration test. Call these events $A$ and $B$. The word "or" means the sensor is in $A$, in $B$, or in both, so we are after $P(A \cup B)$.

The obvious move is to add $P(A)$ and $P(B)$. That goes wrong when some sensors fail **both** tests. A sensor in the overlap $A \cap B$ is counted once inside $P(A)$ and again inside $P(B)$, so the sum counts it **twice**. To fix this, take one copy of the overlap away:

$$P(A \cup B) = P(A) + P(B) - P(A \cap B).$$

This is the **addition rule**. In words: add the two events, then subtract what you counted twice.

The rule has four quantities in it. Give any three and you can find the fourth, because it is one equation with one unknown. So the rule also answers questions such as "what is $P(A \cap B)$ if I know $P(A)$, $P(B)$ and $P(A \cup B)$?"

When the outcomes are equally likely, the same idea works on counts: the number of outcomes in $A$ or $B$ is the number in $A$, plus the number in $B$, minus the number in both.

---

## Example: finding the probability of a union
:: role=example kp=addition-rule-two-events id=addition-rule-two-events-sec1

A VS-100 sensor is tested. Let $F$ be the event that it fails the heat test and $V$ the event that it fails the vibration test. We know

$$P(F) = 0.35, \qquad P(V) = 0.42, \qquad P(F \cap V) = 0.18.$$

What is the probability that a sensor fails at least one of the two tests?

**Name the target.** "At least one" means heat **or** vibration, so we need $P(F \cup V)$.

**Pick the rule.** We know both single probabilities and the overlap, which is exactly what the addition rule uses:

$$P(F \cup V) = P(F) + P(V) - P(F \cap V).$$

**Substitute and compute.** Adding gives $0.35 + 0.42 = 0.77$. That total counts the sensors that fail both tests twice, so we take the overlap away once:

$$P(F \cup V) = 0.35 + 0.42 - 0.18 = 0.59.$$

**Check.** The answer is at least as big as each single probability ($0.35$ and $0.42$) and at most $1$, as a union must be.

**Conclusion.** About $59\%$ of sensors fail at least one test.

---

:: role=check kp=addition-rule-two-events id=addition-rule-two-events-lesson-check-1
? Events $A$ and $B$ have $P(A) = 0.28$, $P(B) = 0.4$ and $P(A \cap B) = 0.12$. Find $P(A \cup B)$.

**Answer:** 0.56

**Solution:**
**Step:** Recall the addition rule $P(A \cup B) = P(A) + P(B) - P(A \cap B)$. We want "$A$ or $B$", so we use the addition rule: $P(A \cup B) = P(A) + P(B) - P(A \cap B)$.
**Step:** Substitute the three known values: $0.28 + 0.4 - 0.12 = 0.68 - 0.12 = 0.56$. The overlap was counted twice in $0.68$, so we remove it once.

---

:: role=check kp=addition-rule-two-events id=addition-rule-two-events-lesson-check-1b
? Events $A$ and $B$ have $P(A) = \dfrac13$, $P(B) = \dfrac15$ and $P(A \cap B) = \dfrac1{15}$. Find $P(A \cup B)$. Give a fraction.

**Answer:** \frac{7}{15}

**Solution:**
**Step:** Recall the addition rule $P(A \cup B) = P(A) + P(B) - P(A \cap B)$. Use the addition rule, $P(A \cup B) = P(A) + P(B) - P(A \cap B)$, and write every fraction over the common denominator $15$: $\dfrac{5}{15} + \dfrac{3}{15} - \dfrac{1}{15}$.
**Step:** Combine the numerators: $5 + 3 - 1 = 7$, so $P(A \cup B) = \dfrac{7}{15}$.

---

## Example: finding the overlap
:: role=example kp=addition-rule-two-events id=addition-rule-two-events-sec2

A lot of wafers is inspected for two defects. Let $A$ be "has a scratch" and $B$ be "has a void". We are told

$$P(A) = 0.64, \qquad P(B) = 0.5, \qquad P(A \cup B) = 0.82.$$

What is the probability that a wafer has **both** defects?

**Name the target.** "Both" means $A$ and $B$, so we want $P(A \cap B)$.

**Write the rule and put in what we know.** The unknown is the overlap, and the rule is one equation in it:

$$0.82 = 0.64 + 0.5 - P(A \cap B).$$

**Solve for the unknown.** The two single probabilities add to $0.64 + 0.5 = 1.14$, which is bigger than the union $0.82$. The extra $0.32$ is exactly the overlap that was counted twice, so

$$P(A \cap B) = 0.64 + 0.5 - 0.82 = 0.32.$$

**Check.** The overlap cannot be bigger than either event, and $0.32 \le 0.5$ and $0.32 \le 0.64$. Adding it back, $0.64 + 0.5 - 0.32 = 0.82$ matches the given union.

**Conclusion.** $32\%$ of wafers have both a scratch and a void.

---

:: role=check kp=addition-rule-two-events id=addition-rule-two-events-lesson-check-2
? Events $A$ and $B$ have $P(A) = 0.45$, $P(B) = 0.38$ and $P(A \cup B) = 0.6$. Find $P(A \cap B)$.

**Answer:** 0.23

**Solution:**
**Step:** Recall the addition rule $P(A \cup B) = P(A) + P(B) - P(A \cap B)$. Write the addition rule with the unknown overlap: $0.6 = 0.45 + 0.38 - P(A \cap B)$.
**Step:** Rearrange: $P(A \cap B) = 0.45 + 0.38 - 0.6 = 0.83 - 0.6 = 0.23$. The two events add to more than the union, and the difference is the overlap.

---

:: role=check kp=addition-rule-two-events id=addition-rule-two-events-lesson-check-2b
? Events $A$ and $B$ have $P(A) = 0.52$, $P(A \cup B) = 0.8$ and $P(A \cap B) = 0.2$. Find $P(B)$.

**Answer:** 0.48

**Solution:**
**Step:** Recall the addition rule $P(A \cup B) = P(A) + P(B) - P(A \cap B)$. The unknown this time is $P(B)$. Write the addition rule: $0.8 = 0.52 + P(B) - 0.2$.
**Step:** Move the known numbers across: $P(B) = 0.8 + 0.2 - 0.52 = 1 - 0.52 = 0.48$. Substituting back, $0.52 + 0.48 - 0.2 = 0.8$, which is the given union.

---

## Example: the rule on a die
:: role=example kp=addition-rule-two-events id=addition-rule-two-events-sec3

A fair $16$-sided die is numbered $1$ to $16$. What is the probability of rolling a prime number **or** an odd number?

**Define the events.** Let $R$ be "the number is prime" and $D$ be "the number is odd". We want $P(R \cup D)$, so we use the addition rule and need $P(R)$, $P(D)$ and $P(R \cap D)$.

**Count each event.** All $16$ faces are equally likely, so each probability is a count over $16$.

- The primes up to $16$ are $2, 3, 5, 7, 11, 13$, which is $6$ faces, so $P(R) = \dfrac{6}{16}$.
- The odd numbers are $1, 3, 5, 7, 9, 11, 13, 15$, which is $8$ faces, so $P(D) = \dfrac{8}{16}$.
- The numbers in both lists are the odd primes $3, 5, 7, 11, 13$, which is $5$ faces, so $P(R \cap D) = \dfrac{5}{16}$.

**Apply the rule.**

$$P(R \cup D) = \frac{6}{16} + \frac{8}{16} - \frac{5}{16} = \frac{9}{16}.$$

**Check.** The faces in $R \cup D$ are $1, 2, 3, 5, 7, 9, 11, 13, 15$. That is $9$ faces, so $\dfrac{9}{16}$ is right.

**Conclusion.** The probability is $\dfrac{9}{16}$.

---

:: role=check kp=addition-rule-two-events id=addition-rule-two-events-lesson-check-3
? A fair $20$-sided die is numbered $1$ to $20$. What is the probability of rolling a multiple of $3$ or an even number? Give a fraction.

**Answer:** \frac{13}{20}

**Solution:**
**Step:** Recall the addition rule $P(A \cup B) = P(A) + P(B) - P(A \cap B)$. Let $M$ be "multiple of $3$" and $E$ be "even". The multiples of $3$ are $3, 6, 9, 12, 15, 18$, so $6$ faces. The even numbers number $10$ faces. The numbers that are both are the multiples of $6$: $6, 12, 18$, so $3$ faces.
**Step:** Apply the addition rule to the counts: $\dfrac{6}{20} + \dfrac{10}{20} - \dfrac{3}{20} = \dfrac{13}{20}$.

---

:: role=check kp=addition-rule-two-events id=addition-rule-two-events-lesson-check-3b
? A box holds $25$ tags numbered $1$ to $25$. One tag is drawn at random. What is the probability that its number is a multiple of $5$ or an odd number? Give a fraction.

**Answer:** \frac{3}{5}

**Solution:**
**Step:** Recall the addition rule $P(A \cup B) = P(A) + P(B) - P(A \cap B)$. Let $F$ be "multiple of $5$" and $D$ be "odd". The multiples of $5$ are $5, 10, 15, 20, 25$, so $5$ tags. The odd numbers from $1$ to $25$ number $13$ tags. The tags that are both, the odd multiples of $5$, are $5, 15, 25$, so $3$ tags.
**Step:** Apply the addition rule: $\dfrac{5}{25} + \dfrac{13}{25} - \dfrac{3}{25} = \dfrac{15}{25} = \dfrac{3}{5}$.

---

## Example: drawing a card
:: role=example kp=addition-rule-two-events id=addition-rule-two-events-sec4

A card is drawn at random from a standard $52$-card deck. What is the probability that it is an even-numbered card (a $2, 4, 6, 8$ or $10$) **or** a red card?

*Hint: an ace is not an even-numbered card, and neither is a jack, queen or king.*

**Define the events.** Let $E$ be "an even-numbered card" and $R$ be "a red card". We want $P(E \cup R)$, which needs the three probabilities in the addition rule.

**Count each event out of $52$.**

- Each suit has five even-numbered cards, and there are four suits, so $P(E) = \dfrac{20}{52}$.
- Half of the deck is red, so $P(R) = \dfrac{26}{52}$.
- A card that is both is an even-numbered card in hearts or diamonds: five per red suit, two red suits, so $P(E \cap R) = \dfrac{10}{52}$.

**Apply the rule.**

$$P(E \cup R) = \frac{20}{52} + \frac{26}{52} - \frac{10}{52} = \frac{36}{52} = \frac{9}{13}.$$

**Conclusion.** The probability is $\dfrac{9}{13} \approx 0.692$.

---

:: role=check kp=addition-rule-two-events id=addition-rule-two-events-lesson-check-4
? A card is drawn at random from a standard $52$-card deck. What is the probability that it is a card numbered $2$ to $6$ or a club? Give a fraction.

**Answer:** \frac{7}{13}

**Solution:**
**Step:** Recall the addition rule $P(A \cup B) = P(A) + P(B) - P(A \cap B)$. The cards numbered $2$ to $6$ are five values in each of four suits, so $20$ cards. There are $13$ clubs. The cards that are both are the $2$ to $6$ of clubs, so $5$ cards.
**Step:** Apply the addition rule: $\dfrac{20}{52} + \dfrac{13}{52} - \dfrac{5}{52} = \dfrac{28}{52} = \dfrac{7}{13}$.

---

:: role=check kp=addition-rule-two-events id=addition-rule-two-events-lesson-check-4b
? A card is drawn at random from a standard $52$-card deck. What is the probability that it is a spade or a jack? Give a fraction.

**Answer:** \frac{4}{13}

**Solution:**
**Step:** Recall the addition rule $P(A \cup B) = P(A) + P(B) - P(A \cap B)$. There are $13$ spades and $4$ jacks. The jack of spades is in both groups, so it is the one card that is counted twice.
**Step:** Apply the addition rule: $\dfrac{13}{52} + \dfrac{4}{52} - \dfrac{1}{52} = \dfrac{16}{52} = \dfrac{4}{13}$.

---

## Example: "or" by counting directly
:: role=example kp=addition-rule-two-events id=addition-rule-two-events-sec5

A box holds $15$ tags numbered $1$ to $15$. One tag is drawn at random. What is the probability that its number is odd **or** greater than $10$?

**List each event.** The odd tags are $1, 3, 5, 7, 9, 11, 13, 15$, which is $8$ tags. The tags above $10$ are $11, 12, 13, 14, 15$, which is $5$ tags.

**Avoid counting twice.** Start with the $8$ odd tags. The tags above $10$ that are **not** already on that list are $12$ and $14$, so they add only $2$ new tags. In total

$$n = 8 + 2 = 10.$$

**Divide.** There are $15$ equally likely tags, so

$$P = \frac{10}{15} = \frac{2}{3}.$$

**Check with the addition rule.** The tags in both lists are $11, 13, 15$, so $8 + 5 - 3 = 10$ tags again. Both ways of counting agree.

---

:: role=check kp=addition-rule-two-events id=addition-rule-two-events-lesson-check-5
? A box holds $20$ cards numbered $1$ to $20$. One card is drawn at random. What is the probability that its number is a multiple of $3$ or greater than $15$? Give a fraction.

**Answer:** \frac{1}{2}

**Solution:**
**Step:** Recall the addition rule $P(A \cup B) = P(A) + P(B) - P(A \cap B)$. The multiples of $3$ are $3, 6, 9, 12, 15, 18$, so $6$ cards. The cards above $15$ are $16, 17, 18, 19, 20$. Of those, $18$ is already counted, so only $16, 17, 19, 20$ are new, which is $4$ cards.
**Step:** The favourable total is $6 + 4 = 10$ out of $20$ cards, so $P = \dfrac{10}{20} = \dfrac{1}{2}$.

---

:: role=check kp=addition-rule-two-events id=addition-rule-two-events-lesson-check-5b
? A spinner has $12$ equal sections numbered $1$ to $12$. What is the probability that it stops on an even number or a number below $5$? Give a fraction.

**Answer:** \frac{2}{3}

**Solution:**
**Step:** Recall the addition rule $P(A \cup B) = P(A) + P(B) - P(A \cap B)$. The even sections are $2, 4, 6, 8, 10, 12$, so $6$ sections. The sections below $5$ are $1, 2, 3, 4$. Of those, $2$ and $4$ are already counted, so $1$ and $3$ are the new ones.
**Step:** The favourable total is $6 + 2 = 8$ out of $12$ sections, so $P = \dfrac{8}{12} = \dfrac{2}{3}$.

---

## Events that cannot happen together
:: role=tutorial kp=mutually-exclusive-events

Some events can never occur on the same trial. A fair die cannot land on $5$ and on $6$ at once. Two events like this are **mutually exclusive**. They share no outcome, so their intersection is empty and

$$P(A \cap B) = 0.$$

In a Venn diagram, mutually exclusive events are drawn as two circles that do not touch. Because the overlap term is zero, the addition rule shrinks to a plain sum:

$$P(A \cup B) = P(A) + P(B).$$

You can also use the addition rule to **test** whether two events are mutually exclusive. If you know $P(A)$, $P(B)$ and $P(A \cup B)$, find $P(A \cap B) = P(A) + P(B) - P(A \cup B)$. The events are mutually exclusive exactly when this comes out as $0$.

Be careful with the picture in words: "mutually exclusive" is about outcomes that cannot occur together, not about one event being unlikely. Two exclusive events can each have a large probability, but then they cannot add past $1$.

---

## Example: testing for mutually exclusive events
:: role=example kp=mutually-exclusive-events id=mutually-exclusive-events-sec1

Events $A$ and $B$ have $P(A) = \dfrac25$, $P(B) = \dfrac13$ and $P(A \cup B) = \dfrac{11}{15}$. Are $A$ and $B$ mutually exclusive?

**Decide what to check.** The events are mutually exclusive when $P(A \cap B) = 0$. We are not given the overlap, so we find it from the addition rule.

**Solve the addition rule for the overlap.**

$$P(A \cap B) = P(A) + P(B) - P(A \cup B).$$

**Substitute with a common denominator of $15$.**

$$P(A \cap B) = \frac{6}{15} + \frac{5}{15} - \frac{11}{15} = 0.$$

**Conclusion.** The overlap has probability $0$, so $A$ and $B$ are mutually exclusive. Here $P(A \cup B) = P(A) + P(B)$ exactly.

---

:: role=check kp=mutually-exclusive-events id=mutually-exclusive-events-lesson-check-1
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

:: role=check kp=mutually-exclusive-events id=mutually-exclusive-events-lesson-check-1b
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
:: role=example kp=mutually-exclusive-events id=mutually-exclusive-events-sec2

Events $A$ and $B$ are mutually exclusive. Given $P(A) = 0.28$ and $P(A \cup B) = 0.5$, find $P(B)$.

**Use the exclusivity.** The events cannot occur together, so $P(A \cap B) = 0$ and the addition rule is just a sum:

$$P(A \cup B) = P(A) + P(B).$$

**Solve for the unknown.**

$$0.5 = 0.28 + P(B) \quad\Rightarrow\quad P(B) = 0.5 - 0.28 = 0.22.$$

**Check.** $0.28 + 0.22 = 0.5$, which matches the union.

**Conclusion.** $P(B) = 0.22$.

---

:: role=check kp=mutually-exclusive-events id=mutually-exclusive-events-lesson-check-2
? Events $A$ and $B$ are mutually exclusive, with $P(A) = \dfrac16$ and $P(A \cup B) = \dfrac5{12}$. Find $P(B)$. Give a fraction.

**Answer:** \frac{1}{4}

**Solution:**
**Step:** Recall that for mutually exclusive events $P(A \cap B) = 0$, so $P(A \cup B) = P(A) + P(B)$. Mutually exclusive means $P(A \cap B) = 0$, so $P(A \cup B) = P(A) + P(B)$ and $P(B) = P(A \cup B) - P(A)$.
**Step:** Over a common denominator of $12$: $P(B) = \dfrac{5}{12} - \dfrac{2}{12} = \dfrac{3}{12} = \dfrac14$.

---

:: role=check kp=mutually-exclusive-events id=mutually-exclusive-events-lesson-check-2b
? Events $A$ and $B$ are mutually exclusive, with $P(A) = 0.41$ and $P(A \cup B) = 0.66$. Find $P(B)$.

**Answer:** 0.25

**Solution:**
**Step:** Recall that for mutually exclusive events $P(A \cap B) = 0$, so $P(A \cup B) = P(A) + P(B)$. The events cannot occur together, so the overlap term is $0$ and $P(A \cup B) = P(A) + P(B)$.
**Step:** Solve for the unknown: $P(B) = 0.66 - 0.41 = 0.25$. Adding back, $0.41 + 0.25 = 0.66$.

---

## Example: spotting that two events cannot overlap
:: role=example kp=mutually-exclusive-events id=mutually-exclusive-events-sec3

One tag is drawn at random from $30$ tags numbered $1$ to $30$. What is the probability that its number is a multiple of $6$ **or** a multiple of $7$?

**Check for overlap first.** A number that is a multiple of both $6$ and $7$ must be a multiple of $42$. The tags only go up to $30$, so no tag is in both groups. The two events are mutually exclusive, and the overlap term is $0$.

**Count each event out of $30$.** The multiples of $6$ are $6, 12, 18, 24, 30$, which is $5$ tags. The multiples of $7$ are $7, 14, 21, 28$, which is $4$ tags.

**Add.**

$$P = \frac{5}{30} + \frac{4}{30} - 0 = \frac{9}{30} = \frac{3}{10}.$$

**Conclusion.** The probability is $\dfrac{3}{10}$.

---

:: role=check kp=mutually-exclusive-events id=mutually-exclusive-events-lesson-check-3
? A bag holds $24$ marbles: $7$ red, $9$ green and $8$ blue. One marble is drawn at random. What is the probability that it is red or blue? Give a fraction.

**Answer:** \frac{5}{8}

**Solution:**
**Step:** Recall that for mutually exclusive events $P(A \cap B) = 0$, so $P(A \cup B) = P(A) + P(B)$. A marble has exactly one colour, so "red" and "blue" cannot both happen. The events are mutually exclusive and the overlap is $0$.
**Step:** Add the probabilities: $\dfrac{7}{24} + \dfrac{8}{24} = \dfrac{15}{24} = \dfrac{5}{8}$.

---

:: role=check kp=mutually-exclusive-events id=mutually-exclusive-events-lesson-check-3b
? The ace of spades falls out of a standard deck, and one card is drawn from the remaining $51$. What is the probability that it is an ace or a spade? Give a fraction.

**Answer:** \frac{5}{17}

**Solution:**
**Step:** Recall that events are mutually exclusive when they share no outcome, $P(A \cap B) = 0$; otherwise $P(A \cup B) = P(A) + P(B) - P(A \cap B)$. The only card that was both an ace and a spade has been removed, so no remaining card is in both groups. The events are mutually exclusive.
**Step:** The deck now has $3$ aces and $12$ spades out of $51$ cards, so $P = \dfrac{3}{51} + \dfrac{12}{51} = \dfrac{15}{51} = \dfrac{5}{17}$.

---

## Venn diagrams with numbers in them
:: role=tutorial kp=venn-probabilities

A Venn diagram is a picture of the addition rule. Draw a rectangle for the whole sample space and two overlapping circles for $A$ and $B$. The circles cut the rectangle into **four regions**:

- only $A$, the part of $A$ outside $B$,
- both $A$ and $B$, the overlap,
- only $B$, the part of $B$ outside $A$,
- neither, the part of the rectangle outside both circles.

When outcomes are equally likely, write the **number** of outcomes in each region, and a probability is that region's count divided by the total in the rectangle. When you know probabilities, write them in the regions instead and the four numbers add to $1$.

To fill a diagram from a description, work from the middle outwards:

1. Put the overlap in the middle.
2. Subtract the overlap from each circle's total, to get "only $A$" and "only $B$".
3. Subtract everything inside the circles from the total, to get "neither".

Once the regions are filled, any event is a sum of regions. For example "$A$ but not $B$" is the region "only $A$", and $A' \cap B'$ ("neither") is the region outside both circles. This is how you handle complements: find the regions the event covers and add them.

---

## Example: building a Venn diagram from a description
:: role=example kp=venn-probabilities id=venn-probabilities-sec1

A lot has $60$ chips. Of these, $24$ fail the heat test, $18$ fail the vibration test and $7$ fail both. Fill in the Venn diagram: how many chips fail only the heat test, only the vibration test, and neither test?

**Start with the overlap.** Seven chips fail both tests, so $7$ goes in the middle region.

**Work out the two "only" regions.** The heat circle holds $24$ chips in total, and $7$ of them are in the overlap, so only heat is $24 - 7 = 17$. The vibration circle holds $18$, so only vibration is $18 - 7 = 11$.

**Work out "neither".** The chips inside the circles number $17 + 7 + 11 = 35$, and the lot has $60$, so neither is $60 - 35 = 25$.

![Venn diagram of heat failures A and vibration failures B: 17 only in the first circle, 7 in the overlap, 11 only in the second circle, 25 outside both](https://posh-nightingale-269.convex.site/dojo/figures/b4aa978da5634d60.svg)

**Check.** The four regions add to $17 + 7 + 11 + 25 = 60$, the whole lot.

---

:: role=check kp=venn-probabilities id=venn-probabilities-lesson-check-1
? A class has $50$ students. Of these, $30$ take Mathematics, $22$ take Physics and $9$ take both. How many students take **only** Physics?

**Answer:** 13

**Solution:**
**Step:** Recall that in a two-circle Venn diagram $n(A \text{ only}) = n(A) - n(A \cap B)$, $n(B \text{ only}) = n(B) - n(A \cap B)$, and the four regions add to $n(S)$. The $9$ students who take both subjects are inside the Physics circle, but they are not "only Physics".
**Step:** Subtract the overlap from the Physics total: $22 - 9 = 13$ students take only Physics.

---

:: role=check kp=venn-probabilities id=venn-probabilities-lesson-check-1b
? Of $70$ drivers surveyed, $40$ own a car, $25$ own a bike and $10$ own both. How many own neither?

**Answer:** 15

**Solution:**
**Step:** Recall that in a two-circle Venn diagram $n(A \text{ only}) = n(A) - n(A \cap B)$, $n(B \text{ only}) = n(B) - n(A \cap B)$, and the four regions add to $n(S)$. Fill the regions from the middle outwards. Only car is $40 - 10 = 30$, only bike is $25 - 10 = 15$, and both is $10$, so the circles hold $30 + 10 + 15 = 55$ drivers.
**Step:** The remaining drivers are in neither circle: $70 - 55 = 15$.

---

## Example: reading a probability from a Venn diagram
:: role=example kp=venn-probabilities id=venn-probabilities-sec2

The diagram shows two events $A$ and $B$ and the number of equally likely outcomes in each region. Find $P(A \cup B)$.

![Venn diagram of A and B: 18 only in the first circle, 12 in the overlap, 25 only in the second circle, 45 outside both](https://posh-nightingale-269.convex.site/dojo/figures/3dd27efddf2dbe09.svg)

**Find the total.** Add all four regions: $18 + 12 + 25 + 45 = 100$ outcomes in the sample space.

**Find the favourable count.** $A \cup B$ is everything inside either circle, which means the three regions that are **not** "neither":

![The same Venn diagram with both circles shaded](https://posh-nightingale-269.convex.site/dojo/figures/6e38e7a1a515a2c2.svg)

$$n = 18 + 12 + 25 = 55.$$

**Divide.**

$$P(A \cup B) = \frac{55}{100} = 0.55.$$

**Check.** The addition rule agrees: $A$ has $18 + 12 = 30$, $B$ has $12 + 25 = 37$, and $30 + 37 - 12 = 55$.

---

:: role=check kp=venn-probabilities id=venn-probabilities-lesson-check-2
? The diagram shows two events $A$ and $B$ and the number of equally likely outcomes in each region. Find $P(A \cap B)$.

![Venn diagram of A and B: 14 only in the first circle, 6 in the overlap, 20 only in the second circle, 60 outside both](https://posh-nightingale-269.convex.site/dojo/figures/e611aaebc23d4e17.svg)

**Answer:** 0.06

**Solution:**
**Step:** Recall that for equally likely outcomes $P(E) = \dfrac{n(E)}{n(S)}$, with $n(S)$ the sum of all four regions. The total is $14 + 6 + 20 + 60 = 100$ outcomes.
**Step:** $A \cap B$ is the overlap, which holds $6$ outcomes, so $P(A \cap B) = \dfrac{6}{100} = 0.06$.

---

:: role=check kp=venn-probabilities id=venn-probabilities-lesson-check-2b
? The diagram shows two events $A$ and $B$ and the number of equally likely outcomes in each region. Find $P(A)$.

![Venn diagram of A and B: 9 only in the first circle, 16 in the overlap, 5 only in the second circle, 70 outside both](https://posh-nightingale-269.convex.site/dojo/figures/00808e26a1d3d15c.svg)

**Answer:** 0.25

**Solution:**
**Step:** Recall that for equally likely outcomes $P(E) = \dfrac{n(E)}{n(S)}$, with $n(S)$ the sum of all four regions. The total is $9 + 16 + 5 + 70 = 100$. The event $A$ is the whole of its circle, which is the "only $A$" region and the overlap together.
**Step:** That is $9 + 16 = 25$ outcomes, so $P(A) = \dfrac{25}{100} = 0.25$.

---

## Example: from a survey to a probability
:: role=example kp=venn-probabilities id=venn-probabilities-sec3

A survey of $120$ programmers found that $70$ use Python, $55$ use C and $30$ use both. One programmer is chosen at random. What is the probability that they use at least one of the two languages?

**Fill the Venn diagram.** Let $P$ be "uses Python" and $C$ be "uses C". Thirty use both, so the overlap is $30$. Only Python is $70 - 30 = 40$ and only C is $55 - 30 = 25$.

**Count the programmers who use neither.** The circles hold $40 + 30 + 25 = 95$, so neither is $120 - 95 = 25$.

![Venn diagram of Python users P and C users C: 40 only in the first circle, 30 in the overlap, 25 only in the second circle, 25 outside both](https://posh-nightingale-269.convex.site/dojo/figures/ce1fd9fe27ff677c.svg)

**Read the probability.** "At least one" means inside either circle, which is $40 + 30 + 25 = 95$ programmers out of $120$:

$$P(P \cup C) = \frac{95}{120} = \frac{19}{24}.$$

**Check.** The probability of the opposite, using neither, is $\dfrac{25}{120}$, and $\dfrac{95}{120} + \dfrac{25}{120} = 1$.

---

:: role=check kp=venn-probabilities id=venn-probabilities-lesson-check-3
? A survey of $80$ homes found that $45$ have fibre internet, $30$ have cable and $12$ have both. One home is chosen at random. What is the probability that it has at least one of the two? Give a decimal.

**Answer:** 0.7875

**Solution:**
**Step:** Recall the counting form of the addition rule, $n(A \cup B) = n(A) + n(B) - n(A \cap B)$, and $n(\text{neither}) = n(S) - n(A \cup B)$. The homes with at least one connection number $45 + 30 - 12 = 63$, because the $12$ homes with both are in each total and must be counted once.
**Step:** The probability is $\dfrac{63}{80} = 0.7875$.

---

:: role=check kp=venn-probabilities id=venn-probabilities-lesson-check-3b
? Of $100$ boards, $36$ fail the visual check, $28$ fail the electrical check and $14$ fail both. One board is chosen at random. What is the probability that it fails neither check?

**Answer:** 0.5

**Solution:**
**Step:** Recall the counting form of the addition rule, $n(A \cup B) = n(A) + n(B) - n(A \cap B)$, and $n(\text{neither}) = n(S) - n(A \cup B)$. The boards that fail at least one check number $36 + 28 - 14 = 50$, so $50$ boards fail neither.
**Step:** The probability is $\dfrac{50}{100} = 0.5$.

---

## Example: a region with a complement
:: role=example kp=venn-probabilities id=venn-probabilities-sec4

Events $A$ and $B$ have $P(A) = 0.6$, $P(B) = 0.35$ and $P(A \cup B) = 0.75$. Find $P(A \cap B')$, the probability of $A$ but **not** $B$.

**Find the overlap first.** The addition rule gives

$$P(A \cap B) = P(A) + P(B) - P(A \cup B) = 0.6 + 0.35 - 0.75 = 0.2.$$

**Fill the Venn diagram.** Only $A$ is $0.6 - 0.2 = 0.4$, and only $B$ is $0.35 - 0.2 = 0.15$. Neither is $1 - 0.75 = 0.25$.

![Venn diagram with region probabilities: 0.4 only in A, 0.2 in the overlap, 0.15 only in B, 0.25 outside](https://posh-nightingale-269.convex.site/dojo/figures/106522f1b6d78d5f.svg)

**Pick the region.** $A \cap B'$ means in $A$ and outside $B$, which is the "only $A$" region.

$$P(A \cap B') = 0.4.$$

**Check.** The four regions add to $0.4 + 0.2 + 0.15 + 0.25 = 1$.

---

:: role=check kp=venn-probabilities id=venn-probabilities-lesson-check-4
? Given $P(A) = 0.5$, $P(A \cap B) = 0.15$ and $P(A \cup B) = 0.8$, find $P(A' \cap B)$.

**Answer:** 0.3

**Solution:**
**Step:** Recall that $P(A' \cap B) = P(B) - P(A \cap B)$ and $P(B) = P(A \cup B) - P(A) + P(A \cap B)$. $A' \cap B$ is the "only $B$" region. Everything in $A \cup B$ is either in $A$ or only in $B$, so $P(A' \cap B) = P(A \cup B) - P(A)$.
**Step:** Substitute: $0.8 - 0.5 = 0.3$. Check with $P(B) = 0.8 + 0.15 - 0.5 = 0.45$, then only $B$ is $0.45 - 0.15 = 0.3$ as well.

---

:: role=check kp=venn-probabilities id=venn-probabilities-lesson-check-4b
? Given $P(A) = 0.45$, $P(B) = 0.3$ and $P(A \cup B) = 0.6$, find $P(A \cap B')$.

**Answer:** 0.3

**Solution:**
**Step:** Recall the addition rule solved for the overlap, $P(A \cap B) = P(A) + P(B) - P(A \cup B)$. The overlap is $P(A \cap B) = 0.45 + 0.3 - 0.6 = 0.15$.
**Step:** The region "$A$ but not $B$" is the part of $A$ outside the overlap: $0.45 - 0.15 = 0.3$.

---

## Example: a union that includes a complement
:: role=example kp=venn-probabilities id=venn-probabilities-sec5

Events $A$ and $B$ have $P(A) = 0.3$, $P(B) = 0.55$ and $P(A \cap B) = 0.2$. Find $P(A \cup B')$.

**Fill the Venn diagram.** Only $A$ is $0.3 - 0.2 = 0.1$, and only $B$ is $0.55 - 0.2 = 0.35$. The union is $0.1 + 0.2 + 0.35 = 0.65$, so neither is $1 - 0.65 = 0.35$.

![Venn diagram with region probabilities: 0.1 only in A, 0.2 in the overlap, 0.35 only in B, 0.35 outside](https://posh-nightingale-269.convex.site/dojo/figures/1c7b05fce5d8143c.svg)

**Find the regions the event covers.** $A \cup B'$ is everything in $A$ together with everything outside $B$. That covers the "only $A$" region, the overlap (which is in $A$) and the "neither" region (which is outside $B$). The only region it leaves out is "only $B$".

**Add the regions.**

$$P(A \cup B') = 0.1 + 0.2 + 0.35 = 0.65.$$

**Check.** Because the single missing region is "only $B$", also $P(A \cup B') = 1 - 0.35 = 0.65$.

---

:: role=check kp=venn-probabilities id=venn-probabilities-lesson-check-5
? Given $P(A) = 0.4$, $P(B) = 0.5$ and $P(A \cap B) = 0.2$, find $P(A' \cup B)$.

**Answer:** 0.8

**Solution:**
**Step:** Recall the complement rule $P(E) = 1 - P(E')$, and that $(A' \cup B)' = A \cap B'$. $A' \cup B$ covers everything except the one region that is in $A$ and not in $B$, namely "only $A$". Only $A$ has probability $0.4 - 0.2 = 0.2$.
**Step:** Take that region away from the whole sample space: $P(A' \cup B) = 1 - 0.2 = 0.8$.

---

:: role=check kp=venn-probabilities id=venn-probabilities-lesson-check-5b
? Given $P(A) = \dfrac13$, $P(B) = \dfrac14$ and $P(A \cap B) = \dfrac1{12}$, find $P(A \cup B')$. Give a fraction.

**Answer:** \frac{5}{6}

**Solution:**
**Step:** Recall the complement rule $P(E) = 1 - P(E')$, and that $(A \cup B')' = A' \cap B$. $A \cup B'$ covers everything except the region "only $B$", which has probability $P(B) - P(A \cap B) = \dfrac{3}{12} - \dfrac{1}{12} = \dfrac{2}{12}$.
**Step:** Take that region away from the whole sample space: $P(A \cup B') = 1 - \dfrac{2}{12} = \dfrac{10}{12} = \dfrac56$.

---

## Example: finding the probability of a complement
:: role=example kp=venn-probabilities id=venn-probabilities-sec6

Events $A$ and $B$ have $P(B) = 0.5$, $P(A \cap B) = 0.3$ and $P(A \cup B) = 0.85$. Find $P(A')$.

**Find $P(A)$ first.** The complement rule needs $P(A)$, and the addition rule gives it:

$$0.85 = P(A) + 0.5 - 0.3 \quad\Rightarrow\quad P(A) = 0.85 + 0.3 - 0.5 = 0.65.$$

**Apply the complement rule.**

$$P(A') = 1 - P(A) = 1 - 0.65 = 0.35.$$

**Check on the diagram.** Only $A$ is $0.65 - 0.3 = 0.35$, only $B$ is $0.5 - 0.3 = 0.2$, and neither is $1 - 0.85 = 0.15$. The outside of circle $A$ is "only $B$" plus "neither", which is $0.2 + 0.15 = 0.35$.

![Venn diagram with region probabilities: 0.35 only in A, 0.3 in the overlap, 0.2 only in B, 0.15 outside](https://posh-nightingale-269.convex.site/dojo/figures/cea105d04945c103.svg)

---

:: role=check kp=venn-probabilities id=venn-probabilities-lesson-check-6
? Given $P(A) = 0.35$, $P(A \cap B) = 0.1$ and $P(A \cup B) = 0.6$, find $P(B')$.

**Answer:** 0.65

**Solution:**
**Step:** Recall the addition rule $P(A \cup B) = P(A) + P(B) - P(A \cap B)$. Use the addition rule to find $P(B)$: $0.6 = 0.35 + P(B) - 0.1$, so $P(B) = 0.6 + 0.1 - 0.35 = 0.35$.
**Step:** Apply the complement rule: $P(B') = 1 - 0.35 = 0.65$.

---

:: role=check kp=venn-probabilities id=venn-probabilities-lesson-check-6b
? Given $P(B) = \dfrac12$, $P(A \cap B) = \dfrac15$ and $P(A \cup B) = \dfrac7{10}$, find $P(A')$. Give a fraction.

**Answer:** \frac{3}{5}

**Solution:**
**Step:** Recall the addition rule $P(A \cup B) = P(A) + P(B) - P(A \cap B)$. Use the addition rule over a common denominator of $10$: $\dfrac{7}{10} = P(A) + \dfrac{5}{10} - \dfrac{2}{10}$, so $P(A) = \dfrac{7}{10} + \dfrac{2}{10} - \dfrac{5}{10} = \dfrac{4}{10}$.
**Step:** Apply the complement rule: $P(A') = 1 - \dfrac{4}{10} = \dfrac{6}{10} = \dfrac35$.

---

## Adding a third event
:: role=tutorial kp=addition-rule-three-events

Now let a unit be tested three ways, with events $A$, $B$ and $C$. To find $P(A \cup B \cup C)$, follow the same "add, then fix the double counts" idea:

1. Add the three single probabilities. Every outcome in two circles is now counted twice, and an outcome in all three is counted three times.
2. Subtract the three pairwise overlaps $P(A \cap B)$, $P(A \cap C)$ and $P(B \cap C)$. An outcome in exactly two circles is now correct. But an outcome in all three has been added three times and subtracted three times, so it is counted **zero** times.
3. Add back the triple overlap $P(A \cap B \cap C)$ once, so those outcomes count exactly once.

$$P(A \cup B \cup C) = P(A) + P(B) + P(C) - P(A \cap B) - P(A \cap C) - P(B \cap C) + P(A \cap B \cap C).$$

The signs go **plus, minus, plus** as you move from singles to pairs to the triple. If the three events are mutually exclusive, every overlap is $0$ and the rule is just the sum.

The same pattern works for counting. The size of $A \cup B \cup C$ is the sum of the three sizes, minus the three pairwise overlaps, plus the triple overlap. This is the **inclusion-exclusion principle**. A handy tool: the numbers up to $N$ that are multiples of $k$ number $\lfloor N / k \rfloor$, and the numbers that are multiples of both $a$ and $b$ are the multiples of their **least common multiple**.

---

## Example: counting with two sets
:: role=example kp=addition-rule-three-events id=addition-rule-three-events-sec1

How many integers from $1$ to $120$ are divisible by $4$ or by $6$?

**Define the sets.** Let $A$ be the integers that are multiples of $4$ and $B$ the multiples of $6$. We want $|A \cup B| = |A| + |B| - |A \cap B|$.

**Count each set.** The multiples of $4$ up to $120$ number $\lfloor 120/4 \rfloor = 30$, and the multiples of $6$ number $\lfloor 120/6 \rfloor = 20$.

**Count the overlap.** A number divisible by both $4$ and $6$ must be divisible by their least common multiple. The numbers $4$ and $6$ share a factor $2$, so the least common multiple is $12$, not $24$. The multiples of $12$ up to $120$ number $\lfloor 120/12 \rfloor = 10$.

**Combine.**

$$|A \cup B| = 30 + 20 - 10 = 40.$$

**Conclusion.** There are $40$ integers from $1$ to $120$ that are divisible by $4$ or $6$.

---

:: role=check kp=addition-rule-three-events id=addition-rule-three-events-lesson-check-1
? How many integers from $1$ to $200$ are divisible by $6$ or by $15$?

**Answer:** 40

**Solution:**
**Step:** Recall $|A \cup B| = |A| + |B| - |A \cap B|$, with multiples of $k$ up to $N$ numbering $\lfloor N/k \rfloor$ and common multiples counted using the least common multiple. The multiples of $6$ number $\lfloor 200/6 \rfloor = 33$ and the multiples of $15$ number $\lfloor 200/15 \rfloor = 13$. The least common multiple of $6$ and $15$ is $30$, so the overlap is $\lfloor 200/30 \rfloor = 6$.
**Step:** Apply inclusion-exclusion: $33 + 13 - 6 = 40$.

---

:: role=check kp=addition-rule-three-events id=addition-rule-three-events-lesson-check-1b
? How many integers from $1$ to $90$ are divisible by $4$ or by $9$?

**Answer:** 30

**Solution:**
**Step:** Recall $|A \cup B| = |A| + |B| - |A \cap B|$, with multiples of $k$ up to $N$ numbering $\lfloor N/k \rfloor$ and common multiples counted using the least common multiple. The multiples of $4$ number $\lfloor 90/4 \rfloor = 22$ and the multiples of $9$ number $\lfloor 90/9 \rfloor = 10$. The numbers $4$ and $9$ share no factor, so the least common multiple is $36$ and the overlap is $\lfloor 90/36 \rfloor = 2$.
**Step:** Apply inclusion-exclusion: $22 + 10 - 2 = 30$.

---

## Example: counting arrangements with a condition
:: role=example kp=addition-rule-three-events id=addition-rule-three-events-sec2

All the arrangements of the five different letters in the word ROBIN are listed. How many of them have a vowel (an O or an I) in the first or the second position?

**Define the sets.** Let $A$ be the arrangements with the O in position $1$ or $2$, and $B$ the arrangements with the I in position $1$ or $2$. A vowel in the first two places means $A \cup B$, so we use $|A \cup B| = |A| + |B| - |A \cap B|$.

**Count $A$.** The O can sit in position $1$ or in position $2$, which is $2$ choices. The other four letters then fill the remaining four positions in $4! = 24$ ways, so

$$|A| = 2 \times 24 = 48.$$

By the same reasoning, $|B| = 48$.

**Count $A \cap B$.** Both vowels must sit in the first two positions, in either order: O then I, or I then O, which is $2$ ways. The three consonants fill the last three positions in $3! = 6$ ways, so

$$|A \cap B| = 2 \times 6 = 12.$$

**Combine.**

$$|A \cup B| = 48 + 48 - 12 = 84.$$

**Check.** The opposite event is "no vowel in the first two positions". Those positions take two of the three consonants in $3 \times 2 = 6$ ways, and the other three letters go in $3! = 6$ ways, so $36$ arrangements. All arrangements number $5! = 120$, and $120 - 36 = 84$.

---

:: role=check kp=addition-rule-three-events id=addition-rule-three-events-lesson-check-2
? All arrangements of the digits $1, 2, 3, 4, 5, 6$ (each used once) are listed as six-digit numbers. How many have a $1$ or a $2$ as the first or the last digit?

**Answer:** 432

**Solution:**
**Step:** Recall $|A \cup B| = |A| + |B| - |A \cap B|$. Let $A$ be "the $1$ is first or last" and $B$ be "the $2$ is first or last". The $1$ has $2$ possible places and the other five digits fill the rest in $5! = 120$ ways, so $|A| = 240$, and likewise $|B| = 240$.
**Step:** For $A \cap B$, the digits $1$ and $2$ take the two end places in $2$ orders, and the other four digits fill the middle in $4! = 24$ ways, so $|A \cap B| = 48$. Then $|A \cup B| = 240 + 240 - 48 = 432$.

---

:: role=check kp=addition-rule-three-events id=addition-rule-three-events-lesson-check-2b
? All arrangements of the four letters $M, A, T, H$ (each used once) are listed. How many have an $A$ or a $T$ in the first or the second position?

**Answer:** 20

**Solution:**
**Step:** Recall $|X \cup Y| = |X| + |Y| - |X \cap Y|$. Let $X$ be "the A is in position $1$ or $2$" and $Y$ be "the T is in position $1$ or $2$". The A has $2$ places and the other three letters fill the rest in $3! = 6$ ways, so $|X| = 12$, and likewise $|Y| = 12$.
**Step:** For $X \cap Y$, the letters A and T fill the first two places in $2$ orders and M and H fill the last two in $2! = 2$ ways, so $|X \cap Y| = 4$. Then $|X \cup Y| = 12 + 12 - 4 = 20$.

---

## Example: three events with probabilities
:: role=example kp=addition-rule-three-events id=addition-rule-three-events-sec3

A VS-100 sensor is tested for heat $(A)$, vibration $(B)$ and humidity $(C)$ failures, with

$$P(A) = 0.30, \qquad P(B) = 0.25, \qquad P(C) = 0.20,$$

$$P(A \cap B) = 0.08, \qquad P(A \cap C) = 0.06, \qquad P(B \cap C) = 0.05,$$

$$P(A \cap B \cap C) = 0.02.$$

What is the probability that a sensor fails at least one of the three tests?

**Name the target.** "At least one" means $A$ or $B$ or $C$, which is $P(A \cup B \cup C)$.

**Add the singles.** $0.30 + 0.25 + 0.20 = 0.75$.

**Subtract the pairs.** The three pairwise overlaps add to $0.08 + 0.06 + 0.05 = 0.19$, so after subtracting we have $0.75 - 0.19 = 0.56$.

**Add back the triple.** Sensors that fail all three tests were taken out once too often, so we add $0.02$:

$$P(A \cup B \cup C) = 0.75 - 0.19 + 0.02 = 0.58.$$

**Conclusion.** About $58\%$ of sensors fail at least one test. Equivalently, $42\%$ pass all three.

---

:: role=check kp=addition-rule-three-events id=addition-rule-three-events-lesson-check-3
? Events $A$, $B$, $C$ have $P(A) = 0.5$, $P(B) = 0.4$, $P(C) = 0.3$, $P(A \cap B) = 0.2$, $P(A \cap C) = 0.15$, $P(B \cap C) = 0.1$ and $P(A \cap B \cap C) = 0.05$. Find $P(A \cup B \cup C)$.

**Answer:** 0.8

**Solution:**
**Step:** Recall the addition rule for three events: $P(A \cup B \cup C) = P(A) + P(B) + P(C) - P(A \cap B) - P(A \cap C) - P(B \cap C) + P(A \cap B \cap C)$. The singles add to $0.5 + 0.4 + 0.3 = 1.2$, and the pairs add to $0.2 + 0.15 + 0.1 = 0.45$.
**Step:** Apply the three-event rule: $1.2 - 0.45 + 0.05 = 0.8$.

---

:: role=check kp=addition-rule-three-events id=addition-rule-three-events-lesson-check-3b
? Events $A$, $B$, $C$ have $P(A) = 0.5$, $P(B) = 0.45$, $P(C) = 0.4$, $P(A \cap B) = 0.2$, $P(A \cap C) = 0.18$, $P(B \cap C) = 0.15$ and $P(A \cup B \cup C) = 0.9$. Find $P(A \cap B \cap C)$.

**Answer:** 0.08

**Solution:**
**Step:** Recall the addition rule for three events: $P(A \cup B \cup C) = P(A) + P(B) + P(C) - P(A \cap B) - P(A \cap C) - P(B \cap C) + P(A \cap B \cap C)$. Write the rule with the triple overlap unknown: $0.9 = (0.5 + 0.45 + 0.4) - (0.2 + 0.18 + 0.15) + P(A \cap B \cap C)$, which is $0.9 = 1.35 - 0.53 + P(A \cap B \cap C)$.
**Step:** The first two parts give $0.82$, so $P(A \cap B \cap C) = 0.9 - 0.82 = 0.08$.

---

## Example: counting with three sets
:: role=example kp=addition-rule-three-events id=addition-rule-three-events-sec4

How many integers from $1$ to $60$ are divisible by $2$, by $3$ or by $5$?

**Define the sets.** Let $A$, $B$, $C$ be the multiples of $2$, $3$ and $5$. We want $|A \cup B \cup C|$, so we use the three-set version of inclusion-exclusion.

**Count the singles.** $|A| = 30$, $|B| = 20$ and $|C| = 12$, which add to $62$.

**Count the pairs.** A multiple of two of the numbers is a multiple of their product, because $2$, $3$ and $5$ share no factors. So $|A \cap B| = \lfloor 60/6 \rfloor = 10$, $|A \cap C| = \lfloor 60/10 \rfloor = 6$ and $|B \cap C| = \lfloor 60/15 \rfloor = 4$, which add to $20$.

**Count the triple.** $|A \cap B \cap C| = \lfloor 60/30 \rfloor = 2$.

**Combine.**

$$|A \cup B \cup C| = 62 - 20 + 2 = 44.$$

**Check.** The integers in $1$ to $60$ that are divisible by none of $2, 3, 5$ are those coprime to $30$, which are $1, 7, 11, 13, 17, 19, 23, 29$ and then the same pattern again from $31$ to $59$. That is $16$ numbers, and $60 - 16 = 44$.

---

:: role=check kp=addition-rule-three-events id=addition-rule-three-events-lesson-check-4
? How many integers from $1$ to $42$ are divisible by $2$, by $3$ or by $7$?

**Answer:** 30

**Solution:**
**Step:** Recall the three-set counting rule $|A \cup B \cup C| = \sum |\text{singles}| - \sum |\text{pairs}| + |\text{triple}|$, with multiples of $k$ up to $N$ numbering $\lfloor N/k \rfloor$. The singles are $\lfloor 42/2 \rfloor = 21$, $\lfloor 42/3 \rfloor = 14$ and $\lfloor 42/7 \rfloor = 6$, which add to $41$. The pairs are $\lfloor 42/6 \rfloor = 7$, $\lfloor 42/14 \rfloor = 3$ and $\lfloor 42/21 \rfloor = 2$, which add to $12$.
**Step:** The triple is $\lfloor 42/42 \rfloor = 1$. Combine: $41 - 12 + 1 = 30$.

---

:: role=check kp=addition-rule-three-events id=addition-rule-three-events-lesson-check-4b
? How many integers from $1$ to $100$ are divisible by $2$, by $5$ or by $7$?

**Answer:** 66

**Solution:**
**Step:** Recall the three-set counting rule $|A \cup B \cup C| = \sum |\text{singles}| - \sum |\text{pairs}| + |\text{triple}|$, with multiples of $k$ up to $N$ numbering $\lfloor N/k \rfloor$. The singles are $\lfloor 100/2 \rfloor = 50$, $\lfloor 100/5 \rfloor = 20$ and $\lfloor 100/7 \rfloor = 14$, which add to $84$. The pairs are $\lfloor 100/10 \rfloor = 10$, $\lfloor 100/14 \rfloor = 7$ and $\lfloor 100/35 \rfloor = 2$, which add to $19$.
**Step:** The triple is $\lfloor 100/70 \rfloor = 1$. Combine: $84 - 19 + 1 = 66$.

---

# Lesson: recap
:: id=addition-rules-recap minutes=10 title="Addition rules: recap"

## The four rules
:: role=tutorial kp=addition-rule-two-events

**Two events.** To find "$A$ or $B$", add the two probabilities and subtract the overlap, because the overlap was counted twice: $P(A \cup B) = P(A) + P(B) - P(A \cap B)$. It is one equation in four quantities, so any three give the fourth. With equally likely outcomes it works on counts too.

**Mutually exclusive events.** Events that cannot happen together have $P(A \cap B) = 0$, and the rule becomes $P(A \cup B) = P(A) + P(B)$. To test whether two events are mutually exclusive, compute $P(A) + P(B) - P(A \cup B)$ and see whether it is $0$.

**Venn diagrams.** A two-event diagram has four regions: only $A$, both, only $B$, neither. Fill them from the middle outwards (overlap, then each circle minus the overlap, then total minus the circles). Any event, including complements such as $A \cap B'$ or $A' \cup B$, is the sum of the regions it covers.

**Three events.** Add the singles, subtract the three pairs, add back the triple: $P(A \cup B \cup C) = \Sigma_1 - \Sigma_2 + \Sigma_3$. Counting works the same way, with $\lfloor N/k \rfloor$ for the size of each set.

---

## Example: two events
:: role=example kp=addition-rule-two-events

A fair $18$-sided die is rolled. What is the probability of a multiple of $3$ or an odd number? The multiples of $3$ are $3, 6, 9, 12, 15, 18$ ($6$ faces), the odd numbers number $9$, and the odd multiples of $3$ are $3, 9, 15$ ($3$ faces). So $P = \dfrac{6}{18} + \dfrac{9}{18} - \dfrac{3}{18} = \dfrac{12}{18} = \dfrac23$.

---

## Example: mutually exclusive events
:: role=example kp=mutually-exclusive-events

Given $P(A) = 0.2$, $P(B) = 0.35$ and $P(A \cup B) = 0.5$, the overlap is $0.2 + 0.35 - 0.5 = 0.05 \ne 0$. The events are not mutually exclusive.

---

## Example: a Venn diagram
:: role=example kp=venn-probabilities

If $P(A) = 0.4$, $P(B) = 0.3$ and $P(A \cap B) = 0.1$, then only $A$ is $0.3$, only $B$ is $0.2$ and neither is $1 - 0.6 = 0.4$. So $P(A' \cap B') = 0.4$.

---

## Example: three events
:: role=example kp=addition-rule-three-events

Integers from $1$ to $30$ divisible by $2$, $3$ or $5$: singles $15 + 10 + 6 = 31$, pairs $5 + 3 + 2 = 10$, triple $1$. So $31 - 10 + 1 = 22$.
---
topic: addition-rules
title: The Addition Rule for Two Events
order: 120
kps:
  - key: addition-rule-two-events
    title: The addition rule for two events
    prerequisites: [probability-axioms/axioms-and-complements]
---

# Lesson: full
:: id=addition-rules-lesson minutes=40 title="The Addition Rule for Two Events"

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

# Lesson: recap
:: id=addition-rules-recap minutes=4 title="The Addition Rule for Two Events: recap"

## The addition rule
:: role=tutorial kp=addition-rule-two-events

To find "$A$ or $B$", add the two probabilities and subtract the overlap, because the overlap was counted twice: $P(A \cup B) = P(A) + P(B) - P(A \cap B)$. It is one equation in four quantities, so any three give the fourth. With equally likely outcomes it works on counts too.

---

## Example: two events
:: role=example kp=addition-rule-two-events

A fair $18$-sided die is rolled. What is the probability of a multiple of $3$ or an odd number? The multiples of $3$ are $3, 6, 9, 12, 15, 18$ ($6$ faces), the odd numbers number $9$, and the odd multiples of $3$ are $3, 9, 15$ ($3$ faces). So $P = \dfrac{6}{18} + \dfrac{9}{18} - \dfrac{3}{18} = \dfrac{12}{18} = \dfrac23$.

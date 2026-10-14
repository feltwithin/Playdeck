---
topic: addition-rule-three-events
title: The Addition Rule for Three Events
order: 123
kps:
  - key: three-event-union
    title: The addition rule for three events
    prerequisites: [addition-rules/addition-rule-two-events, permutations/permutations]
    from: [addition-rule-three-events]
---

# Lesson: full
:: id=addition-rule-three-events-lesson minutes=30 title="The Addition Rule for Three Events"

## Adding a third event
:: role=tutorial kp=three-event-union

Now let a unit be tested three ways, with events $A$, $B$ and $C$. To find $P(A \cup B \cup C)$, follow the same "add, then fix the double counts" idea:

1. Add the three single probabilities. Every outcome in two circles is now counted twice, and an outcome in all three is counted three times.
2. Subtract the three pairwise overlaps $P(A \cap B)$, $P(A \cap C)$ and $P(B \cap C)$. An outcome in exactly two circles is now correct. But an outcome in all three has been added three times and subtracted three times, so it is counted **zero** times.
3. Add back the triple overlap $P(A \cap B \cap C)$ once, so those outcomes count exactly once.

$$P(A \cup B \cup C) = P(A) + P(B) + P(C) - P(A \cap B) - P(A \cap C) - P(B \cap C) + P(A \cap B \cap C).$$

The signs go **plus, minus, plus** as you move from singles to pairs to the triple. If the three events are mutually exclusive, every overlap is $0$ and the rule is just the sum.

The same pattern works for counting. The size of $A \cup B \cup C$ is the sum of the three sizes, minus the three pairwise overlaps, plus the triple overlap. This is the **inclusion-exclusion principle**. A handy tool: the numbers up to $N$ that are multiples of $k$ number $\lfloor N / k \rfloor$, and the numbers that are multiples of both $a$ and $b$ are the multiples of their **least common multiple**.

---

## Example: counting with two sets
:: role=example kp=three-event-union id=addition-rule-three-events-sec1

How many integers from $1$ to $120$ are divisible by $4$ or by $6$?

**Define the sets.** Let $A$ be the integers that are multiples of $4$ and $B$ the multiples of $6$. We want $|A \cup B| = |A| + |B| - |A \cap B|$.

**Count each set.** The multiples of $4$ up to $120$ number $\lfloor 120/4 \rfloor = 30$, and the multiples of $6$ number $\lfloor 120/6 \rfloor = 20$.

**Count the overlap.** A number divisible by both $4$ and $6$ must be divisible by their least common multiple. The numbers $4$ and $6$ share a factor $2$, so the least common multiple is $12$, not $24$. The multiples of $12$ up to $120$ number $\lfloor 120/12 \rfloor = 10$.

**Combine.**

$$|A \cup B| = 30 + 20 - 10 = 40.$$

**Conclusion.** There are $40$ integers from $1$ to $120$ that are divisible by $4$ or $6$.

---

:: role=check kp=three-event-union id=addition-rule-three-events-lesson-check-1
? How many integers from $1$ to $200$ are divisible by $6$ or by $15$?

**Answer:** 40

**Solution:**
**Step:** Recall $|A \cup B| = |A| + |B| - |A \cap B|$, with multiples of $k$ up to $N$ numbering $\lfloor N/k \rfloor$ and common multiples counted using the least common multiple. The multiples of $6$ number $\lfloor 200/6 \rfloor = 33$ and the multiples of $15$ number $\lfloor 200/15 \rfloor = 13$. The least common multiple of $6$ and $15$ is $30$, so the overlap is $\lfloor 200/30 \rfloor = 6$.
**Step:** Apply inclusion-exclusion: $33 + 13 - 6 = 40$.

---

:: role=check kp=three-event-union id=addition-rule-three-events-lesson-check-1b
? How many integers from $1$ to $90$ are divisible by $4$ or by $9$?

**Answer:** 30

**Solution:**
**Step:** Recall $|A \cup B| = |A| + |B| - |A \cap B|$, with multiples of $k$ up to $N$ numbering $\lfloor N/k \rfloor$ and common multiples counted using the least common multiple. The multiples of $4$ number $\lfloor 90/4 \rfloor = 22$ and the multiples of $9$ number $\lfloor 90/9 \rfloor = 10$. The numbers $4$ and $9$ share no factor, so the least common multiple is $36$ and the overlap is $\lfloor 90/36 \rfloor = 2$.
**Step:** Apply inclusion-exclusion: $22 + 10 - 2 = 30$.

---

## Example: counting arrangements with a condition
:: role=example kp=three-event-union id=addition-rule-three-events-sec2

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

:: role=check kp=three-event-union id=addition-rule-three-events-lesson-check-2
? All arrangements of the digits $1, 2, 3, 4, 5, 6$ (each used once) are listed as six-digit numbers. How many have a $1$ or a $2$ as the first or the last digit?

**Answer:** 432

**Solution:**
**Step:** Recall $|A \cup B| = |A| + |B| - |A \cap B|$. Let $A$ be "the $1$ is first or last" and $B$ be "the $2$ is first or last". The $1$ has $2$ possible places and the other five digits fill the rest in $5! = 120$ ways, so $|A| = 240$, and likewise $|B| = 240$.
**Step:** For $A \cap B$, the digits $1$ and $2$ take the two end places in $2$ orders, and the other four digits fill the middle in $4! = 24$ ways, so $|A \cap B| = 48$. Then $|A \cup B| = 240 + 240 - 48 = 432$.

---

:: role=check kp=three-event-union id=addition-rule-three-events-lesson-check-2b
? All arrangements of the four letters $M, A, T, H$ (each used once) are listed. How many have an $A$ or a $T$ in the first or the second position?

**Answer:** 20

**Solution:**
**Step:** Recall $|X \cup Y| = |X| + |Y| - |X \cap Y|$. Let $X$ be "the A is in position $1$ or $2$" and $Y$ be "the T is in position $1$ or $2$". The A has $2$ places and the other three letters fill the rest in $3! = 6$ ways, so $|X| = 12$, and likewise $|Y| = 12$.
**Step:** For $X \cap Y$, the letters A and T fill the first two places in $2$ orders and M and H fill the last two in $2! = 2$ ways, so $|X \cap Y| = 4$. Then $|X \cup Y| = 12 + 12 - 4 = 20$.

---

## Example: three events with probabilities
:: role=example kp=three-event-union id=addition-rule-three-events-sec3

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

:: role=check kp=three-event-union id=addition-rule-three-events-lesson-check-3
? Events $A$, $B$, $C$ have $P(A) = 0.5$, $P(B) = 0.4$, $P(C) = 0.3$, $P(A \cap B) = 0.2$, $P(A \cap C) = 0.15$, $P(B \cap C) = 0.1$ and $P(A \cap B \cap C) = 0.05$. Find $P(A \cup B \cup C)$.

**Answer:** 0.8

**Solution:**
**Step:** Recall the addition rule for three events: $P(A \cup B \cup C) = P(A) + P(B) + P(C) - P(A \cap B) - P(A \cap C) - P(B \cap C) + P(A \cap B \cap C)$. The singles add to $0.5 + 0.4 + 0.3 = 1.2$, and the pairs add to $0.2 + 0.15 + 0.1 = 0.45$.
**Step:** Apply the three-event rule: $1.2 - 0.45 + 0.05 = 0.8$.

---

:: role=check kp=three-event-union id=addition-rule-three-events-lesson-check-3b
? Events $A$, $B$, $C$ have $P(A) = 0.5$, $P(B) = 0.45$, $P(C) = 0.4$, $P(A \cap B) = 0.2$, $P(A \cap C) = 0.18$, $P(B \cap C) = 0.15$ and $P(A \cup B \cup C) = 0.9$. Find $P(A \cap B \cap C)$.

**Answer:** 0.08

**Solution:**
**Step:** Recall the addition rule for three events: $P(A \cup B \cup C) = P(A) + P(B) + P(C) - P(A \cap B) - P(A \cap C) - P(B \cap C) + P(A \cap B \cap C)$. Write the rule with the triple overlap unknown: $0.9 = (0.5 + 0.45 + 0.4) - (0.2 + 0.18 + 0.15) + P(A \cap B \cap C)$, which is $0.9 = 1.35 - 0.53 + P(A \cap B \cap C)$.
**Step:** The first two parts give $0.82$, so $P(A \cap B \cap C) = 0.9 - 0.82 = 0.08$.

---

## Example: counting with three sets
:: role=example kp=three-event-union id=addition-rule-three-events-sec4

How many integers from $1$ to $60$ are divisible by $2$, by $3$ or by $5$?

**Define the sets.** Let $A$, $B$, $C$ be the multiples of $2$, $3$ and $5$. We want $|A \cup B \cup C|$, so we use the three-set version of inclusion-exclusion.

**Count the singles.** $|A| = 30$, $|B| = 20$ and $|C| = 12$, which add to $62$.

**Count the pairs.** A multiple of two of the numbers is a multiple of their product, because $2$, $3$ and $5$ share no factors. So $|A \cap B| = \lfloor 60/6 \rfloor = 10$, $|A \cap C| = \lfloor 60/10 \rfloor = 6$ and $|B \cap C| = \lfloor 60/15 \rfloor = 4$, which add to $20$.

**Count the triple.** $|A \cap B \cap C| = \lfloor 60/30 \rfloor = 2$.

**Combine.**

$$|A \cup B \cup C| = 62 - 20 + 2 = 44.$$

**Check.** The integers in $1$ to $60$ that are divisible by none of $2, 3, 5$ are those coprime to $30$, which are $1, 7, 11, 13, 17, 19, 23, 29$ and then the same pattern again from $31$ to $59$. That is $16$ numbers, and $60 - 16 = 44$.

---

:: role=check kp=three-event-union id=addition-rule-three-events-lesson-check-4
? How many integers from $1$ to $42$ are divisible by $2$, by $3$ or by $7$?

**Answer:** 30

**Solution:**
**Step:** Recall the three-set counting rule $|A \cup B \cup C| = \sum |\text{singles}| - \sum |\text{pairs}| + |\text{triple}|$, with multiples of $k$ up to $N$ numbering $\lfloor N/k \rfloor$. The singles are $\lfloor 42/2 \rfloor = 21$, $\lfloor 42/3 \rfloor = 14$ and $\lfloor 42/7 \rfloor = 6$, which add to $41$. The pairs are $\lfloor 42/6 \rfloor = 7$, $\lfloor 42/14 \rfloor = 3$ and $\lfloor 42/21 \rfloor = 2$, which add to $12$.
**Step:** The triple is $\lfloor 42/42 \rfloor = 1$. Combine: $41 - 12 + 1 = 30$.

---

:: role=check kp=three-event-union id=addition-rule-three-events-lesson-check-4b
? How many integers from $1$ to $100$ are divisible by $2$, by $5$ or by $7$?

**Answer:** 66

**Solution:**
**Step:** Recall the three-set counting rule $|A \cup B \cup C| = \sum |\text{singles}| - \sum |\text{pairs}| + |\text{triple}|$, with multiples of $k$ up to $N$ numbering $\lfloor N/k \rfloor$. The singles are $\lfloor 100/2 \rfloor = 50$, $\lfloor 100/5 \rfloor = 20$ and $\lfloor 100/7 \rfloor = 14$, which add to $84$. The pairs are $\lfloor 100/10 \rfloor = 10$, $\lfloor 100/14 \rfloor = 7$ and $\lfloor 100/35 \rfloor = 2$, which add to $19$.
**Step:** The triple is $\lfloor 100/70 \rfloor = 1$. Combine: $84 - 19 + 1 = 66$.

---

# Lesson: recap
:: id=addition-rule-three-events-recap minutes=3 title="The Addition Rule for Three Events: recap"

## Adding a third event
:: role=tutorial kp=three-event-union

Add the singles, subtract the three pairs, add back the triple: $P(A \cup B \cup C) = \Sigma_1 - \Sigma_2 + \Sigma_3$. Counting works the same way, with $\lfloor N/k \rfloor$ for the size of each set.

---

## Example: three events
:: role=example kp=three-event-union

Integers from $1$ to $30$ divisible by $2$, $3$ or $5$: singles $15 + 10 + 6 = 31$, pairs $5 + 3 + 2 = 10$, triple $1$. So $31 - 10 + 1 = 22$.

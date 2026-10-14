---
topic: multiplication-and-total-probability
title: The Multiplication Rule for Probabilities
order: 140
kps:
  - key: multiplication-rule-probability
    title: The multiplication rule for probabilities
    prerequisites: [conditional-probability/conditional-probability]
---

# Lesson: full
:: id=multiplication-and-total-probability-lesson minutes=30 title="The multiplication rule for probabilities"

## From the conditional formula to the multiplication rule
:: role=tutorial kp=multiplication-rule-probability

In the last topic we found how likely $A$ is once we know $B$ has happened:

$$P(A \mid B) = \frac{P(A \cap B)}{P(B)}.$$

Often the information comes the other way round. A technician knows how likely a unit is to pass the first test, $P(B)$, and how likely it is to pass the second test **given** it passed the first, $P(A \mid B)$. What we want is the chance of passing **both**, $P(A \cap B)$.

Multiply both sides of the formula by $P(B)$ and the denominator disappears. This gives the **multiplication rule**:

$$P(A \cap B) = P(B)\,P(A \mid B).$$

In words: *to get both, first get $B$, then get $A$ once $B$ has happened.*

The overlap $A \cap B$ is the same set as $B \cap A$, so the roles can be swapped:

$$P(A \cap B) = P(A)\,P(B \mid A).$$

Both versions give the same number. Pick the one whose pieces you are given.

A very common use is **drawing without replacement**. Take two items out of a box one after the other. The first draw changes what is left in the box, so the second probability must be worked out **after** removing the first item. If $R_1$ and $R_2$ are "the first is red" and "the second is red", then

$$P(R_1 \cap R_2) = P(R_1)\,P(R_2 \mid R_1).$$

---

## Example: from a joint probability to a conditional one
:: role=example kp=multiplication-rule-probability id=multiplication-rule-probability-sec1

Events $A$ and $B$ have $P(B) = \dfrac{3}{5}$ and $P(A \cap B) = \dfrac{3}{10}$. Find $P(A \mid B)$.

**Read the question.** We know $B$ has happened and want the chance of $A$. That is $P(A \mid B)$, and the condition $B$ goes in the denominator.

**Use the formula.**

$$P(A \mid B) = \frac{P(A \cap B)}{P(B)} = \frac{3/10}{3/5}.$$

**Divide the fractions.** Dividing by $\frac35$ is the same as multiplying by $\frac53$:

$$\frac{3}{10} \cdot \frac{5}{3} = \frac{15}{30} = \frac{1}{2}.$$

**Check.** The answer is a share of $B$, so it must lie between $0$ and $1$. Also $P(A \cap B)$ cannot exceed $P(B)$, and here $0.3 < 0.6$.

---

:: role=check kp=multiplication-rule-probability id=multiplication-rule-probability-lesson-check-1
? Events $A$ and $B$ have $P(B) = \dfrac{5}{6}$ and $P(A \cap B) = \dfrac{1}{3}$. Find $P(A \mid B)$. Give a fraction.

**Answer:** \frac{2}{5}

**Solution:**
**Step:** Recall the definition $P(A \mid B) = \dfrac{P(A \cap B)}{P(B)}$. We know $B$ and want $A$, so $P(A \mid B) = \dfrac{P(A \cap B)}{P(B)}$ with $P(B) = \dfrac56$ in the denominator.
**Step:** Substitute and flip the bottom fraction to multiply: $\dfrac{1/3}{5/6} = \dfrac13 \cdot \dfrac65 = \dfrac{6}{15} = \dfrac25$.

---

:: role=check kp=multiplication-rule-probability id=multiplication-rule-probability-lesson-check-1b
? Events $A$ and $B$ have $P(A) = 0.5$ and $P(A \cap B) = 0.35$. Find $P(B \mid A)$.

**Answer:** 0.7

**Solution:**
**Step:** Recall the definition $P(B \mid A) = \dfrac{P(A \cap B)}{P(A)}$. Now the condition is $A$, so the denominator is $P(A) = 0.5$. The numerator is still the overlap, $0.35$.
**Step:** $P(B \mid A) = \dfrac{0.35}{0.5} = 0.7$. The overlap is smaller than $P(A)$, as it must be.

---

## Example: a conditional probability in a word problem
:: role=example kp=multiplication-rule-probability id=multiplication-rule-probability-sec2

A number is chosen at random from the integers $1$ to $12$. Given that it is even, what is the probability that it is greater than $8$?

**Name the events.** Let $E$ be "the number is even" and $G$ be "the number is greater than $8$". We want $P(G \mid E)$, which is $\dfrac{P(G \cap E)}{P(E)}$.

**Find $P(E)$.** The even numbers are $2, 4, 6, 8, 10, 12$, which is $6$ of the $12$ numbers:

$$P(E) = \frac{6}{12} = \frac{1}{2}.$$

**Find $P(G \cap E)$.** The numbers that are even **and** greater than $8$ are $10$ and $12$, which is $2$ of the $12$:

$$P(G \cap E) = \frac{2}{12} = \frac{1}{6}.$$

**Divide.**

$$P(G \mid E) = \frac{1/6}{1/2} = \frac{1}{6} \cdot 2 = \frac{1}{3}.$$

**Check.** Counting directly inside the even numbers gives $2$ out of $6$, which is also $\frac13$.

---

:: role=check kp=multiplication-rule-probability id=multiplication-rule-probability-lesson-check-2
? A number is chosen at random from the integers $1$ to $15$. Given that it is a multiple of $3$, what is the probability that it is odd? Give a fraction.

**Answer:** \frac{3}{5}

**Solution:**
**Step:** Recall the definition $P(A \mid B) = \dfrac{P(A \cap B)}{P(B)}$. Let $M$ be "multiple of $3$" and $O$ be "odd". The multiples of $3$ are $3, 6, 9, 12, 15$, so $P(M) = \dfrac{5}{15}$.
**Step:** The odd multiples of $3$ are $3, 9, 15$, so $P(O \cap M) = \dfrac{3}{15}$. Then $P(O \mid M) = \dfrac{3/15}{5/15} = \dfrac{3}{5}$.

---

:: role=check kp=multiplication-rule-probability id=multiplication-rule-probability-lesson-check-2b
? A number is chosen at random from the integers $1$ to $20$. Given that it is a multiple of $4$, what is the probability that it is at most $10$? Give a fraction.

**Answer:** \frac{2}{5}

**Solution:**
**Step:** Recall the definition $P(A \mid B) = \dfrac{P(A \cap B)}{P(B)}$. Let $F$ be "multiple of $4$" and $S$ be "at most $10$". The multiples of $4$ are $4, 8, 12, 16, 20$, so $P(F) = \dfrac{5}{20}$.
**Step:** Those at most $10$ are $4$ and $8$, so $P(S \cap F) = \dfrac{2}{20}$. Then $P(S \mid F) = \dfrac{2/20}{5/20} = \dfrac{2}{5}$.

---

## Example: using the multiplication rule to switch the condition
:: role=example kp=multiplication-rule-probability id=multiplication-rule-probability-sec3

Events $A$ and $B$ have $P(A \mid B) = 0.4$, $P(A) = 0.5$ and $P(B) = 0.3$. Find $P(B \mid A)$.

**Plan.** The target $P(B \mid A)$ needs $P(A \cap B)$ on top and $P(A)$ below. We are not given the overlap, but we can build it from the pieces we do have.

**Get the overlap with the multiplication rule.** We know $P(A \mid B)$ and $P(B)$, so use $P(A \cap B) = P(B)\,P(A \mid B)$:

$$P(A \cap B) = 0.3 \times 0.4 = 0.12.$$

**Use the overlap in the target.** The condition is now $A$, so divide by $P(A)$:

$$P(B \mid A) = \frac{P(A \cap B)}{P(A)} = \frac{0.12}{0.5} = 0.24.$$

**Check.** $P(A \mid B)$ and $P(B \mid A)$ are different (here $0.4$ and $0.24$) because they divide by different things. The overlap, $0.12$, is the one number both share.

---

:: role=check kp=multiplication-rule-probability id=multiplication-rule-probability-lesson-check-3
? Events $A$ and $B$ have $P(A \mid B) = 0.5$, $P(A) = 0.4$ and $P(B) = 0.2$. Find $P(B \mid A)$.

**Answer:** 0.25

**Solution:**
**Step:** Recall the multiplication rule $P(A \cap B) = P(B)\,P(A \mid B) = P(A)\,P(B \mid A)$. Build the overlap from the pieces given: $P(A \cap B) = P(B)\,P(A \mid B) = 0.2 \times 0.5 = 0.1$.
**Step:** The target has condition $A$, so $P(B \mid A) = \dfrac{0.1}{0.4} = 0.25$.

---

:: role=check kp=multiplication-rule-probability id=multiplication-rule-probability-lesson-check-3b
? Events $A$ and $B$ have $P(A \mid B) = 0.9$, $P(A) = 0.6$ and $P(B) = 0.4$. Find $P(B \mid A)$.

**Answer:** 0.6

**Solution:**
**Step:** Recall the multiplication rule $P(A \cap B) = P(B)\,P(A \mid B) = P(A)\,P(B \mid A)$. The overlap is $P(A \cap B) = P(B)\,P(A \mid B) = 0.4 \times 0.9 = 0.36$.
**Step:** Divide by the new condition: $P(B \mid A) = \dfrac{0.36}{0.6} = 0.6$.

---

## Example: drawing without replacement
:: role=example kp=multiplication-rule-probability id=multiplication-rule-probability-sec4

A box holds $4$ red, $2$ blue and $3$ green marbles. Two marbles are drawn one after the other, without putting the first back. What is the probability that both are red?

**Name the events.** Let $R_1$ be "the first marble is red" and $R_2$ be "the second marble is red". We want $P(R_1 \cap R_2)$, and the multiplication rule says

$$P(R_1 \cap R_2) = P(R_1)\,P(R_2 \mid R_1).$$

**First draw.** There are $4 + 2 + 3 = 9$ marbles and $4$ are red:

$$P(R_1) = \frac{4}{9}.$$

**Second draw, given the first was red.** One red marble is gone, so $8$ marbles are left and only $3$ of them are red:

$$P(R_2 \mid R_1) = \frac{3}{8}.$$

**Multiply.**

$$P(R_1 \cap R_2) = \frac{4}{9} \cdot \frac{3}{8} = \frac{12}{72} = \frac{1}{6}.$$

**Check.** The second fraction has $8$ and $3$, not $9$ and $4$. If you put the marble back you would use $\frac49$ both times; without replacement the box has changed.

---

:: role=check kp=multiplication-rule-probability id=multiplication-rule-probability-lesson-check-4
? A box holds $5$ red and $3$ blue marbles. Two are drawn one after the other without replacement. What is the probability that both are red? Give a fraction.

**Answer:** \frac{5}{14}

**Solution:**
**Step:** Recall the multiplication rule for two draws, $P(R_1 \cap R_2) = P(R_1)\,P(R_2 \mid R_1)$. The first marble is red with probability $\dfrac58$. After removing one red, $7$ marbles remain and $4$ are red, so $P(R_2 \mid R_1) = \dfrac47$.
**Step:** Multiply: $\dfrac58 \cdot \dfrac47 = \dfrac{20}{56} = \dfrac{5}{14}$.

---

:: role=check kp=multiplication-rule-probability id=multiplication-rule-probability-lesson-check-4b
? Two cards are dealt from a standard $52$-card deck, one after the other, without replacement. What is the probability that both are queens? Give a fraction.

**Answer:** \frac{1}{221}

**Solution:**
**Step:** Recall the multiplication rule for two draws, $P(A_1 \cap A_2) = P(A_1)\,P(A_2 \mid A_1)$. The first card is a queen with probability $\dfrac{4}{52}$. After removing one queen, $51$ cards remain and $3$ are queens, so $P(Q_2 \mid Q_1) = \dfrac{3}{51}$.
**Step:** Multiply: $\dfrac{4}{52} \cdot \dfrac{3}{51} = \dfrac{12}{2652} = \dfrac{1}{221}$.

---

# Lesson: recap
:: id=multiplication-and-total-probability-recap minutes=3 title="The multiplication rule: recap"

## The multiplication rule
:: role=tutorial kp=multiplication-rule-probability

**Multiplication rule.** $P(A \cap B) = P(B)\,P(A \mid B) = P(A)\,P(B \mid A)$. Use it to build an overlap from a conditional probability, and to chain draws without replacement: the second probability is worked out after the first item is gone.

---

## Example: multiplication
:: role=example kp=multiplication-rule-probability

A box holds $6$ good and $4$ faulty fuses. Two are drawn without replacement. The chance both are faulty is $\dfrac{4}{10}\cdot\dfrac{3}{9} = \dfrac{2}{15}$.

---

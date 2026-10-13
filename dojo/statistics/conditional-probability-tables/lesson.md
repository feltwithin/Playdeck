---
topic: conditional-probability-tables
title: Conditional Probabilities From Tables
order: 132
kps:
  - key: shrunken-sample-space
    title: Conditional probability by shrinking the sample space
    prerequisites: [conditional-probability/conditional-probability, sample-spaces-and-events/sample-spaces]
---

# Lesson: full
:: id=conditional-probability-tables-lesson minutes=30 title="Conditional Probabilities From Tables"

## Listing the outcomes you are given
:: role=tutorial kp=shrunken-sample-space

When the outcomes are equally likely, you can find a conditional probability **without any formula**, by listing. This is the **shrunken sample space** method:

1. Write down all outcomes in the sample space. For two dice, a table with $6 \times 6 = 36$ cells does this well.
2. Keep only the outcomes that satisfy the **condition**. This is your new, smaller sample space. Count them.
3. Among those, count the outcomes that also satisfy the **event** you are asked about.
4. Divide the second count by the first.

A table makes both counts easy to see. The most common mistake is to divide by the size of the original sample space, such as $36$, instead of the size of the shrunken one.

Sometimes a table is given, with the sum, product or largest number of the two dice written in each cell. Sometimes it is not, and you build the list yourself. Either way, always **start from the condition**.

---

## Example: a table is given
:: role=example kp=shrunken-sample-space id=shrunken-sample-space-sec1

Two fair tetrahedral dice (four faces numbered $1$ to $4$) are rolled. The table shows the sum of the two faces. Given that the sum is even, what is the probability that at least one die shows a $2$?

| + | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| 1 | 2 | 3 | 4 | 5 |
| 2 | 3 | 4 | 5 | 6 |
| 3 | 4 | 5 | 6 | 7 |
| 4 | 5 | 6 | 7 | 8 |

**Name the events.** Let $F$ be "the sum is even" and $T$ be "at least one die shows a $2$". We want $P(T \mid F)$.

**Start from the condition.** Look for the cells of the table with an even sum, and write each as a pair of faces (first die, second die). The outcomes of $F$ are

$$F = \{(1,1), (1,3), (2,2), (2,4), (3,1), (3,3), (4,2), (4,4)\},$$

which is $8$ outcomes.

**Count the favourable ones.** Among these $8$, the outcomes with a $2$ on at least one die are $(2,2)$, $(2,4)$ and $(4,2)$, which is $3$ outcomes.

**Divide.** The dice are fair, so every outcome is equally likely:

$$P(T \mid F) = \frac{3}{8}.$$

**Check.** The answer is not $\dfrac{3}{16}$, which would divide by all $16$ outcomes. The condition removed the odd sums first.

---

:: role=check kp=shrunken-sample-space id=shrunken-sample-space-lesson-check-1
? Two fair tetrahedral dice are rolled. The table shows the larger of the two faces. Given that the larger face is $4$, what is the probability that the sum of the two faces is $5$? Give a fraction.

| max | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| 1 | 1 | 2 | 3 | 4 |
| 2 | 2 | 2 | 3 | 4 |
| 3 | 3 | 3 | 3 | 4 |
| 4 | 4 | 4 | 4 | 4 |

**Answer:** \frac{2}{7}

**Solution:**
**Step:** Recall conditional probability for equally likely outcomes, $P(A \mid B) = \dfrac{n(A \cap B)}{n(B)}$, where the condition $B$ is the new sample space. The condition "the larger face is $4$" picks out the cells showing $4$: $(4,1), (4,2), (4,3), (4,4), (1,4), (2,4), (3,4)$. That is $7$ outcomes.
**Step:** Among these, the sum is $5$ for $(4,1)$ and $(1,4)$, which is $2$ outcomes. So the probability is $\dfrac{2}{7}$.

---

:: role=check kp=shrunken-sample-space id=shrunken-sample-space-lesson-check-1b
? Two fair tetrahedral dice are rolled. The table shows the sum of the two faces. Given that the sum is at most $4$, what is the probability that at least one die shows a $1$? Give a fraction.

| + | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| 1 | 2 | 3 | 4 | 5 |
| 2 | 3 | 4 | 5 | 6 |
| 3 | 4 | 5 | 6 | 7 |
| 4 | 5 | 6 | 7 | 8 |

**Answer:** \frac{5}{6}

**Solution:**
**Step:** Recall conditional probability for equally likely outcomes, $P(A \mid B) = \dfrac{n(A \cap B)}{n(B)}$, where the condition $B$ is the new sample space. The condition "the sum is at most $4$" picks out the outcomes $(1,1), (1,2), (1,3), (2,1), (2,2), (3,1)$. That is $6$ outcomes.
**Step:** Among these, every outcome except $(2,2)$ has a $1$, which is $5$ outcomes. So the probability is $\dfrac{5}{6}$.

---

## Example: no table is given
:: role=example kp=shrunken-sample-space id=shrunken-sample-space-sec2

Two fair six-sided dice are rolled. Given that the larger number shown is $4$, what is the probability that the sum is at least $7$?

**Name the events.** Let $L$ be "the larger number is $4$" and $S$ be "the sum is at least $7$". We want $P(S \mid L)$.

**Build the shrunken sample space.** Start from the condition. The larger number is $4$ when one die shows $4$ and the other shows $4$ or less:

$$L = \{(4,1), (4,2), (4,3), (4,4), (1,4), (2,4), (3,4)\}.$$

That is $7$ outcomes.

**Count the favourable ones.** Among them, the sums are $5, 6, 7, 8, 5, 6, 7$. The sums that are at least $7$ come from $(4,3)$, $(4,4)$ and $(3,4)$, which is $3$ outcomes.

**Divide.**

$$P(S \mid L) = \frac{3}{7}.$$

**Check.** Every outcome in the list has a $4$ and nothing larger, so the condition holds. The list has no repeats, because $(4,4)$ is written only once.

---

:: role=check kp=shrunken-sample-space id=shrunken-sample-space-lesson-check-2
? Two fair six-sided dice are rolled. Given that the larger number shown is $3$, what is the probability that the sum is $5$? Give a fraction.

**Answer:** \frac{2}{5}

**Solution:**
**Step:** Recall conditional probability for equally likely outcomes, $P(A \mid B) = \dfrac{n(A \cap B)}{n(B)}$, where the condition $B$ is the new sample space. The larger number is $3$ for the outcomes $(3,1), (3,2), (3,3), (1,3), (2,3)$. That is $5$ outcomes, the new sample space.
**Step:** Among these, the sum is $5$ for $(3,2)$ and $(2,3)$, which is $2$ outcomes. So the probability is $\dfrac{2}{5}$.

---

:: role=check kp=shrunken-sample-space id=shrunken-sample-space-lesson-check-2b
? Two fair tetrahedral dice are rolled. Given that the product of the two faces is at most $4$, what is the probability that the sum is $5$? Give a fraction.

**Answer:** \frac{1}{4}

**Solution:**
**Step:** Recall conditional probability for equally likely outcomes, $P(A \mid B) = \dfrac{n(A \cap B)}{n(B)}$, where the condition $B$ is the new sample space. The products at most $4$ come from $(1,1), (1,2), (2,1), (1,3), (3,1), (1,4), (4,1), (2,2)$. That is $8$ outcomes, the new sample space.
**Step:** Among these, the sum is $5$ for $(1,4)$ and $(4,1)$, which is $2$ outcomes. So the probability is $\dfrac{2}{8} = \dfrac{1}{4}$.

---

## Example: shrinking a deck
:: role=example kp=shrunken-sample-space id=shrunken-sample-space-sec3

A card is drawn at random from a standard $52$-card deck. Given that the card is a heart, what is the probability that it is a face card (jack, queen or king)?

**Start from the condition.** The new sample space is the hearts: $13$ cards, all equally likely.

**Count the favourable ones.** Among the hearts, the face cards are the jack, queen and king of hearts, which is $3$ cards.

**Divide.**

$$P(\text{face} \mid \text{heart}) = \frac{3}{13}.$$

**Check.** The $52$ in the original deck is not used at all, because knowing the card is a heart removed the other $39$ cards.

---

:: role=check kp=shrunken-sample-space id=shrunken-sample-space-lesson-check-3
? A card is drawn at random from a standard $52$-card deck. Given that the card is a spade, what is the probability that it is numbered $2$ to $10$? Give a fraction.

**Answer:** \frac{9}{13}

**Solution:**
**Step:** Recall conditional probability for equally likely outcomes, $P(A \mid B) = \dfrac{n(A \cap B)}{n(B)}$, where the condition $B$ is the new sample space. The new sample space is the spades, which is $13$ cards.
**Step:** The spades numbered $2$ to $10$ are $9$ cards, so the probability is $\dfrac{9}{13}$.

---

:: role=check kp=shrunken-sample-space id=shrunken-sample-space-lesson-check-3b
? A card is drawn at random from a standard $52$-card deck. Given that the card is black, what is the probability that it is an ace? Give a fraction.

**Answer:** \frac{1}{13}

**Solution:**
**Step:** Recall conditional probability for equally likely outcomes, $P(A \mid B) = \dfrac{n(A \cap B)}{n(B)}$, where the condition $B$ is the new sample space. The new sample space is the black cards, which is $26$ cards.
**Step:** The black aces are the ace of spades and the ace of clubs, which is $2$ cards, so the probability is $\dfrac{2}{26} = \dfrac{1}{13}$.

---

# Lesson: recap
:: id=conditional-probability-tables-recap minutes=3 title="Conditional probabilities from tables: recap"

## Shrinking the sample space
:: role=tutorial kp=shrunken-sample-space

**Shrinking the sample space.** With equally likely outcomes, list the outcomes that satisfy the condition, count how many of them also satisfy the event, and divide. Never divide by the size of the original sample space.

---

## Example: shrinking the sample space
:: role=example kp=shrunken-sample-space

Two fair dice are rolled. Given that the sum is $6$, the outcomes are $(1,5), (2,4), (3,3), (4,2), (5,1)$. Two of the five have an even number on at least one die, namely $(2,4)$ and $(4,2)$, so $P = \dfrac25$.
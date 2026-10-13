---
topic: conditional-probability
title: Conditional Probability
order: 130
kps:
  - key: conditional-probability
    title: Conditional probability from Venn diagrams, tables and the formula
    prerequisites: [addition-rules/venn-probabilities]
  - key: shrunken-sample-space
    title: Conditional probability by shrinking the sample space
    prerequisites: [conditional-probability, sample-spaces-and-events/sample-spaces]
---

# Lesson: full
:: id=conditional-probability-lesson minutes=60 title="Conditional probability"

## Probability once you know something
:: role=tutorial kp=conditional-probability

A technician tests a VS-100 sensor and sees that it **drifts**. Does that change the chance that it is also **noisy**? Often it does, because drift and noise tend to come together. Information about what has already happened changes the probabilities of the other events.

The probability of $A$ **given that** $B$ has happened is written $P(A \mid B)$. Read the bar as "given".

Once we know $B$ has happened, the outcomes outside $B$ are gone. Only the outcomes **inside $B$** are still possible, so $B$ becomes our new, smaller sample space. The outcomes of $A$ that are still possible are the ones in both $A$ and $B$. So

$$P(A \mid B) = \frac{P(A \cap B)}{P(B)}.$$

In words: **the share of $B$ that is also in $A$**. The denominator is $P(B)$ and not $1$, because we divide by the size of the new sample space. For this to make sense, $P(B)$ must not be $0$.

When the outcomes are equally likely and a Venn diagram shows **counts**, the same formula is a ratio of counts:

$$P(A \mid B) = \frac{\text{number of outcomes in both } A \text{ and } B}{\text{number of outcomes in } B}.$$

Two cautions. First, the order matters: $P(A \mid B)$ and $P(B \mid A)$ are usually different, because they divide by different things. Second, "given $B'$" works the same way. The new sample space is everything outside $B$, so you divide by the size of $B'$.

---

## Example: from a Venn diagram of probabilities
:: role=example kp=conditional-probability id=conditional-probability-sec1

The Venn diagram shows the probabilities of the four regions of two events $A$ and $B$. Find $P(B \mid A)$.

![Venn diagram of A and B: 0.24 only in the first circle, 0.16 in the overlap, 0.3 only in the second circle, 0.3 outside both](https://posh-nightingale-269.convex.site/dojo/figures/905ceeae5a45de49.svg)

**Read the question.** "$B$ given $A$" means we know $A$ has happened, so only circle $A$ is left. We want the share of circle $A$ that is also in $B$.

**Find the size of the new sample space.** Circle $A$ is the "only $A$" region plus the overlap:

$$P(A) = 0.24 + 0.16 = 0.4.$$

**Find the part that is also in $B$.** That is the overlap, $P(A \cap B) = 0.16$.

**Divide.**

$$P(B \mid A) = \frac{0.16}{0.4} = 0.4.$$

**Check.** The answer is a share of circle $A$, so it must be between $0$ and $1$. It is $0.4$, so $40\%$ of the outcomes in $A$ are also in $B$.

---

:: role=check kp=conditional-probability id=conditional-probability-lesson-check-1
? The diagram shows the probabilities of the four regions of events $A$ and $B$. Find $P(A \mid B)$.

![Venn diagram of A and B: 0.2 only in the first circle, 0.15 in the overlap, 0.25 only in the second circle, 0.4 outside both](https://posh-nightingale-269.convex.site/dojo/figures/ccbfe984d7cbf21c.svg)

**Answer:** 0.375

**Solution:**
**Step:** Recall the definition $P(A \mid B) = \dfrac{P(A \cap B)}{P(B)}$: given $B$, the new sample space is $B$. We are given $B$, so the new sample space is circle $B$, which has probability $P(B) = 0.15 + 0.25 = 0.4$ (the overlap plus "only $B$").
**Step:** The part of it that is also in $A$ is the overlap, $0.15$. So $P(A \mid B) = \dfrac{0.15}{0.4} = 0.375$.

---

:: role=check kp=conditional-probability id=conditional-probability-lesson-check-1b
? The diagram shows the probabilities of the four regions of events $A$ and $B$. Find $P(B \mid A)$.

![Venn diagram of A and B: 0.3 only in the first circle, 0.3 in the overlap, 0.1 only in the second circle, 0.3 outside both](https://posh-nightingale-269.convex.site/dojo/figures/e42a180b246ee20a.svg)

**Answer:** 0.5

**Solution:**
**Step:** Recall the definition $P(B \mid A) = \dfrac{P(A \cap B)}{P(A)}$: given $A$, the new sample space is $A$. We are given $A$, so the new sample space is circle $A$, which has probability $P(A) = 0.3 + 0.3 = 0.6$ (the "only $A$" region plus the overlap).
**Step:** The part of it that is also in $B$ is the overlap, $0.3$. So $P(B \mid A) = \dfrac{0.3}{0.6} = 0.5$.

---

## Example: from counts
:: role=example kp=conditional-probability id=conditional-probability-sec2

The diagram shows how many of $100$ sensors have a drift fault $(D)$ and a noise fault $(N)$. One of the sensors that has a noise fault is chosen at random. What is the probability that it also has a drift fault?

![Venn diagram of D and N: 36 only in the first circle, 12 in the overlap, 20 only in the second circle, 32 outside both](https://posh-nightingale-269.convex.site/dojo/figures/9f01319fef5ef755.svg)

**Name the target.** We are told the sensor has a noise fault, and we want the chance of a drift fault. That is $P(D \mid N)$.

**Shrink the sample space.** Only the sensors with a noise fault are possible now, which is circle $N$. It holds $12 + 20 = 32$ sensors.

**Count the favourable outcomes.** Of those $32$, the ones that also have a drift fault are in the overlap, which is $12$ sensors.

**Divide.**

$$P(D \mid N) = \frac{12}{32} = \frac{3}{8}.$$

**Check.** The $36$ sensors with only a drift fault and the $32$ sensors with no fault at all are ignored, because they are not in circle $N$.

---

:: role=check kp=conditional-probability id=conditional-probability-lesson-check-2
? The diagram shows how many of $100$ boards fail test $A$ and test $B$. One of the boards that fail $B$ is chosen at random. What is the probability that it also fails $A$? Give a fraction.

![Venn diagram of A and B: 18 only in the first circle, 6 in the overlap, 12 only in the second circle, 64 outside both](https://posh-nightingale-269.convex.site/dojo/figures/a5b517f89320b472.svg)

**Answer:** \frac{1}{3}

**Solution:**
**Step:** Recall conditional probability for counts of equally likely outcomes, $P(A \mid B) = \dfrac{n(A \cap B)}{n(B)}$. We want $P(A \mid B)$. The boards that fail $B$ are the overlap and "only $B$", which is $6 + 12 = 18$ boards.
**Step:** Of these $18$ boards, the $6$ in the overlap also fail $A$, so $P(A \mid B) = \dfrac{6}{18} = \dfrac{1}{3}$.

---

:: role=check kp=conditional-probability id=conditional-probability-lesson-check-2b
? The diagram shows how many of $100$ chips fail test $A$ and test $B$. One of the chips that fail $A$ is chosen at random. What is the probability that it also fails $B$? Give a fraction.

![Venn diagram of A and B: 30 only in the first circle, 20 in the overlap, 25 only in the second circle, 25 outside both](https://posh-nightingale-269.convex.site/dojo/figures/d4083bc33da4f799.svg)

**Answer:** \frac{2}{5}

**Solution:**
**Step:** Recall conditional probability for counts of equally likely outcomes, $P(B \mid A) = \dfrac{n(A \cap B)}{n(A)}$. We want $P(B \mid A)$. The chips that fail $A$ are "only $A$" plus the overlap, which is $30 + 20 = 50$ chips.
**Step:** Of these $50$ chips, the $20$ in the overlap also fail $B$, so $P(B \mid A) = \dfrac{20}{50} = \dfrac{2}{5}$.

---

## Example: given the complement
:: role=example kp=conditional-probability id=conditional-probability-sec3

The diagram shows how many of $100$ boards have a solder fault $(S)$ and a connector fault $(K)$. A board **without** a connector fault is chosen at random. What is the probability that it has a solder fault?

![Venn diagram of S and K: 45 only in the first circle, 15 in the overlap, 10 only in the second circle, 30 outside both](https://posh-nightingale-269.convex.site/dojo/figures/7f4f24da62debb67.svg)

**Name the target.** We are told "no connector fault", which is $K'$, and want the chance of a solder fault. That is $P(S \mid K')$.

**Shrink the sample space.** Only boards outside circle $K$ are possible. They are the "only $S$" region and the "neither" region, which is $45 + 30 = 75$ boards.

**Count the favourable outcomes.** Of those $75$ boards, the ones with a solder fault are the "only $S$" region, which is $45$ boards.

**Divide.**

$$P(S \mid K') = \frac{45}{75} = \frac{3}{5}.$$

**Check.** The overlap is not part of the new sample space, because those boards have a connector fault.

---

:: role=check kp=conditional-probability id=conditional-probability-lesson-check-3
? The diagram shows how many of $80$ units fail test $A$ and test $B$. A unit that passes $B$ is chosen at random. What is the probability that it fails $A$? Give a fraction.

![Venn diagram of A and B: 30 only in the first circle, 20 in the overlap, 10 only in the second circle, 20 outside both](https://posh-nightingale-269.convex.site/dojo/figures/08d82c5e5a21afc5.svg)

**Answer:** \frac{3}{5}

**Solution:**
**Step:** Recall conditional probability for counts of equally likely outcomes, $P(A \mid B') = \dfrac{n(A \cap B')}{n(B')}$, where $B'$ means "not $B$". We want $P(A \mid B')$. The units that pass $B$ are outside circle $B$: "only $A$" and "neither", which is $30 + 20 = 50$ units.
**Step:** Of these $50$ units, the ones that fail $A$ are the "only $A$" region, which is $30$. So $P(A \mid B') = \dfrac{30}{50} = \dfrac{3}{5}$.

---

:: role=check kp=conditional-probability id=conditional-probability-lesson-check-3b
? The diagram shows how many of $80$ units fail test $A$ and test $B$. A unit that passes $A$ is chosen at random. What is the probability that it fails $B$? Give a fraction.

![Venn diagram of A and B: 15 only in the first circle, 25 in the overlap, 10 only in the second circle, 30 outside both](https://posh-nightingale-269.convex.site/dojo/figures/25e05e096a74f3e2.svg)

**Answer:** \frac{1}{4}

**Solution:**
**Step:** Recall conditional probability for counts of equally likely outcomes, $P(B \mid A') = \dfrac{n(A' \cap B)}{n(A')}$, where $A'$ means "not $A$". We want $P(B \mid A')$. The units that pass $A$ are outside circle $A$: "only $B$" and "neither", which is $10 + 30 = 40$ units.
**Step:** Of these $40$ units, the ones that fail $B$ are the "only $B$" region, which is $10$. So $P(B \mid A') = \dfrac{10}{40} = \dfrac{1}{4}$.

---

## Example: using the formula without a diagram
:: role=example kp=conditional-probability id=conditional-probability-sec4

Events $A$ and $B$ have $P(A) = 0.4$ and $P(A \cap B) = 0.12$. Find $P(B \mid A)$.

**Match the formula.** The condition is $A$, so the denominator is $P(A)$ and the numerator is the part of $B$ that lies in $A$:

$$P(B \mid A) = \frac{P(A \cap B)}{P(A)}.$$

**Substitute.**

$$P(B \mid A) = \frac{0.12}{0.4} = 0.3.$$

**Check.** The overlap $0.12$ cannot be bigger than $P(A) = 0.4$, and it is not. About $30\%$ of the outcomes in $A$ are also in $B$.

---

:: role=check kp=conditional-probability id=conditional-probability-lesson-check-4
? Events $A$ and $B$ have $P(B) = 0.5$ and $P(A \cap B) = 0.2$. Find $P(A \mid B)$.

**Answer:** 0.4

**Solution:**
**Step:** Recall the definition $P(A \mid B) = \dfrac{P(A \cap B)}{P(B)}$. The condition is $B$, so the denominator is $P(B) = 0.5$, and the numerator is the overlap $P(A \cap B) = 0.2$.
**Step:** Divide: $P(A \mid B) = \dfrac{0.2}{0.5} = 0.4$.

---

:: role=check kp=conditional-probability id=conditional-probability-lesson-check-4b
? Events $A$ and $B$ have $P(A) = 0.6$, $P(B) = 0.5$ and $P(A \cup B) = 0.8$. Find $P(B \mid A)$.

**Answer:** 0.5

**Solution:**
**Step:** Recall $P(A \mid B) = \dfrac{P(A \cap B)}{P(B)}$ and the addition rule solved for the overlap, $P(A \cap B) = P(A) + P(B) - P(A \cup B)$. The formula needs the overlap, which the addition rule gives: $P(A \cap B) = 0.6 + 0.5 - 0.8 = 0.3$.
**Step:** The condition is $A$, so $P(B \mid A) = \dfrac{P(A \cap B)}{P(A)} = \dfrac{0.3}{0.6} = 0.5$.

---

## Example: from a two-way table
:: role=example kp=conditional-probability id=conditional-probability-sec5

A factory has two lines. Each unit is classed as defective or not, and the counts are in the table. A unit is chosen at random and turns out to be defective. What is the probability that it came from line $2$?

| | defective | not defective | total |
|---|---|---|---|
| line 1 | 12 | 388 | 400 |
| line 2 | 21 | 579 | 600 |
| total | 33 | 967 | 1000 |

**Name the target.** We know the unit is defective, and want the chance that it came from line $2$. That is $P(\text{line } 2 \mid \text{defective})$.

**Shrink the sample space.** Only the defective units are possible. The "defective" column holds $33$ units.

**Count the favourable outcomes.** Of the $33$ defective units, $21$ came from line $2$.

**Divide.**

$$P(\text{line } 2 \mid \text{defective}) = \frac{21}{33} = \frac{7}{11}.$$

**Check the order.** The probability that a line-2 unit is defective is a different question: it divides by the $600$ line-2 units and gives $\dfrac{21}{600} = 0.035$. The condition decides the denominator.

---

:: role=check kp=conditional-probability id=conditional-probability-lesson-check-5
? The table shows the counts of boards that pass or fail a test, by supplier. A board is chosen at random and it came from supplier $\text{Y}$. What is the probability that it failed? Give a decimal.

| | passed | failed | total |
|---|---|---|---|
| supplier X | 270 | 30 | 300 |
| supplier Y | 180 | 20 | 200 |
| total | 450 | 50 | 500 |

**Answer:** 0.1

**Solution:**
**Step:** Recall conditional probability for counts of equally likely outcomes, $P(A \mid B) = \dfrac{n(A \cap B)}{n(B)}$. The condition is "supplier $\text{Y}$", so the new sample space is the supplier $\text{Y}$ row, which holds $200$ boards.
**Step:** Of those, $20$ failed, so $P(\text{failed} \mid \text{Y}) = \dfrac{20}{200} = 0.1$.

---

:: role=check kp=conditional-probability id=conditional-probability-lesson-check-5b
? Use the same table. A board is chosen at random and it failed the test. What is the probability that it came from supplier $\text{X}$? Give a decimal.

| | passed | failed | total |
|---|---|---|---|
| supplier X | 270 | 30 | 300 |
| supplier Y | 180 | 20 | 200 |
| total | 450 | 50 | 500 |

**Answer:** 0.6

**Solution:**
**Step:** Recall conditional probability for counts of equally likely outcomes, $P(A \mid B) = \dfrac{n(A \cap B)}{n(B)}$. The condition is "failed", so the new sample space is the failed column, which holds $50$ boards.
**Step:** Of those, $30$ came from supplier $\text{X}$, so $P(\text{X} \mid \text{failed}) = \dfrac{30}{50} = 0.6$. This is not the same as $P(\text{failed} \mid \text{X}) = \dfrac{30}{300}$.

---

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
:: id=conditional-probability-recap minutes=8 title="Conditional probability: recap"

## The two ways to find it
:: role=tutorial kp=conditional-probability

**The formula.** $P(A \mid B) = \dfrac{P(A \cap B)}{P(B)}$: the share of $B$ that is also in $A$. The condition decides the denominator, so $P(A \mid B)$ and $P(B \mid A)$ are usually different. On a Venn diagram or a two-way table, divide the count in "both" by the count in the condition. For "given $B'$", the condition is everything outside $B$.

**Shrinking the sample space.** With equally likely outcomes, list the outcomes that satisfy the condition, count how many of them also satisfy the event, and divide. Never divide by the size of the original sample space.

---

## Example: the formula
:: role=example kp=conditional-probability

Given $P(A) = 0.5$ and $P(A \cap B) = 0.2$, $P(B \mid A) = \dfrac{0.2}{0.5} = 0.4$. A Venn diagram with $A$ only $= 0.3$, both $= 0.2$, $B$ only $= 0.1$ gives $P(A \mid B) = \dfrac{0.2}{0.3} = \dfrac23$.

---

## Example: shrinking the sample space
:: role=example kp=shrunken-sample-space

Two fair dice are rolled. Given that the sum is $6$, the outcomes are $(1,5), (2,4), (3,3), (4,2), (5,1)$. Two of the five have an even number on at least one die, namely $(2,4)$ and $(4,2)$, so $P = \dfrac25$.
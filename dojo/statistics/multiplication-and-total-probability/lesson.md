---
topic: multiplication-and-total-probability
title: Multiplication and Total Probability Rules
order: 140
kps:
  - key: multiplication-rule-probability
    title: The multiplication rule for probabilities
    prerequisites: [conditional-probability/conditional-probability]
  - key: total-probability-two-events
    title: Total probability over two cases
    prerequisites: [multiplication-rule-probability]
  - key: total-probability-partition
    title: Total probability over a partition
    prerequisites: [total-probability-two-events]
---

# Lesson: full
:: id=multiplication-and-total-probability-lesson minutes=75 title="Multiplication and total probability"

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

## Adding up the cases: the law of total probability
:: role=tutorial kp=total-probability-two-events

A factory has two lines. We know what share of the units each line makes, and what share of each line's units are defective. How likely is a unit picked at random to be defective?

Every unit comes from line 1 or from line 2, never both. So a defective unit is **either** a defective unit from line 1 **or** a defective unit from line 2. These two cases do not overlap, so we can add their probabilities.

For any event $A$ and any event $B$, the units in $A$ split into those also in $B$ and those not in $B$:

$$P(A) = P(A \cap B) + P(A \cap B').$$

This is the **law of total probability**, in terms of intersections. It is the one to use when you are given counts, or the probability of each case together with $A$.

Each piece is a "both" probability, so the multiplication rule rewrites it. Using $P(A \cap B) = P(A \mid B)\,P(B)$ and the same for $B'$:

$$P(A) = P(A \mid B)\,P(B) + P(A \mid B')\,P(B').$$

This is the form you will use most. Read it as a **weighted average**: take the chance of $A$ in each case, and weight it by how likely that case is. The weights $P(B)$ and $P(B')$ always add to $1$.

To use it, name the event you want ($A$), name the two cases ($B$ and $B'$), and translate every sentence of the problem into one of $P(B)$, $P(B')$, $P(A \mid B)$ or $P(A \mid B')$.

---

## Example: adding the two cases from counts
:: role=example kp=total-probability-two-events id=total-probability-two-events-sec1

Bin $X$ has $12$ chips, of which $5$ are faulty. Bin $Y$ has $18$ chips, of which $4$ are faulty. The chips are mixed and one is chosen at random. What is the probability that it is faulty?

**Name the events.** Let $F$ be "the chip is faulty" and $X$ be "the chip came from bin $X$", so $X'$ means it came from bin $Y$. The law says $P(F) = P(F \cap X) + P(F \cap X')$.

**Count the total.** After mixing there are $12 + 18 = 30$ chips, all equally likely to be chosen.

**First case.** The faulty chips from bin $X$ number $5$:

$$P(F \cap X) = \frac{5}{30}.$$

**Second case.** The faulty chips from bin $Y$ number $4$:

$$P(F \cap X') = \frac{4}{30}.$$

**Add.**

$$P(F) = \frac{5}{30} + \frac{4}{30} = \frac{9}{30} = \frac{3}{10}.$$

**Check.** This is the same as total faulty chips over total chips, $\frac{9}{30}$, as it should be. The law earns its keep once only rates are given.

---

:: role=check kp=total-probability-two-events id=total-probability-two-events-lesson-check-1
? Box $A$ has $14$ bolts, of which $6$ are rusty. Box $B$ has $26$ bolts, of which $9$ are rusty. The bolts are mixed and one is chosen at random. What is the probability that it is rusty? Give a fraction.

**Answer:** \frac{3}{8}

**Solution:**
**Step:** Recall the law of total probability for two cases, $P(A) = P(A \mid B)\,P(B) + P(A \mid B')\,P(B')$. After mixing there are $14 + 26 = 40$ bolts. The rusty ones from box $A$ give $\dfrac{6}{40}$ and the rusty ones from box $B$ give $\dfrac{9}{40}$.
**Step:** Add the cases: $\dfrac{6}{40} + \dfrac{9}{40} = \dfrac{15}{40} = \dfrac{3}{8}$.

---

:: role=check kp=total-probability-two-events id=total-probability-two-events-lesson-check-1b
? Shift $1$ made $22$ boards, of which $7$ failed. Shift $2$ made $28$ boards, of which $3$ failed. One of the $50$ boards is chosen at random. What is the probability that it failed? Give a fraction.

**Answer:** \frac{1}{5}

**Solution:**
**Step:** Recall the law of total probability for two cases, $P(A) = P(A \mid B)\,P(B) + P(A \mid B')\,P(B')$. A failed board comes from shift $1$ or from shift $2$. The two cases give $\dfrac{7}{50}$ and $\dfrac{3}{50}$.
**Step:** Add: $\dfrac{7}{50} + \dfrac{3}{50} = \dfrac{10}{50} = \dfrac{1}{5}$.

---

## Example: the law with conditional probabilities
:: role=example kp=total-probability-two-events id=total-probability-two-events-sec2

A quarter of the boards come from line $1$ and the other three quarters from line $2$. One tenth of line $1$'s boards are defective, and one twentieth of line $2$'s boards are defective. What is the probability that a randomly chosen board is defective?

**Name the events.** Let $D$ be "defective" and $L$ be "from line $1$", so $L'$ is "from line $2$". The law says

$$P(D) = P(D \mid L)\,P(L) + P(D \mid L')\,P(L').$$

**Translate the sentences.** "A quarter come from line $1$" gives the weights:

$$P(L) = \frac{1}{4}, \qquad P(L') = \frac{3}{4}.$$

"One tenth of line $1$'s boards are defective" is a rate **inside** the case, so it is conditional:

$$P(D \mid L) = \frac{1}{10}, \qquad P(D \mid L') = \frac{1}{20}.$$

**Substitute.** Each case is a rate times a weight:

$$P(D) = \frac{1}{10} \cdot \frac{1}{4} + \frac{1}{20} \cdot \frac{3}{4} = \frac{1}{40} + \frac{3}{80}.$$

**Add.** With a common denominator of $80$:

$$P(D) = \frac{2}{80} + \frac{3}{80} = \frac{5}{80} = \frac{1}{16}.$$

**Check.** The answer lies between the two rates, $\frac1{20}$ and $\frac1{10}$, because it is an average of them. It sits closer to $\frac1{20}$ since line $2$ makes more boards.

---

:: role=check kp=total-probability-two-events id=total-probability-two-events-lesson-check-2
? Thirty percent of a company's sensors are type $S$ and the rest are type $T$. Ten percent of type $S$ sensors fail within a year, and two percent of type $T$ sensors fail within a year. What is the probability that a randomly chosen sensor fails within a year?

**Answer:** 0.044

**Solution:**
**Step:** Recall the law of total probability for two cases, $P(A) = P(A \mid B)\,P(B) + P(A \mid B')\,P(B')$. Weights: $P(S) = 0.3$ and $P(T) = 0.7$. Failure rates inside each case: $P(\text{fail} \mid S) = 0.1$ and $P(\text{fail} \mid T) = 0.02$.
**Step:** Add the cases: $P(\text{fail}) = 0.1 \times 0.3 + 0.02 \times 0.7 = 0.03 + 0.014 = 0.044$.

---

:: role=check kp=total-probability-two-events id=total-probability-two-events-lesson-check-2b
? In a population, $5\%$ of the units have a fault. A test is positive for $90\%$ of the units that have the fault and for $10\%$ of the units that do not. What is the probability that a randomly chosen unit tests positive?

**Answer:** 0.14

**Solution:**
**Step:** Recall the law of total probability for two cases, $P(A) = P(A \mid B)\,P(B) + P(A \mid B')\,P(B')$. Let $D$ be "has the fault". Then $P(D) = 0.05$ and $P(D') = 0.95$, with $P(+ \mid D) = 0.9$ and $P(+ \mid D') = 0.1$.
**Step:** $P(+) = 0.9 \times 0.05 + 0.1 \times 0.95 = 0.045 + 0.095 = 0.14$. The weight of $D'$ is $0.95$, not $0.05$.

---

## Example: solving for a missing rate
:: role=example kp=total-probability-two-events id=total-probability-two-events-sec3

Line $A$ makes $40\%$ of the components and line $B$ makes the other $60\%$. Of the components from line $A$, $5\%$ are defective. Overall, $8\%$ of all components are defective. What is the probability that a component from line $B$ is defective?

**Name the events.** Let $D$ be "defective" and $A$ be "from line $A$", so $A'$ is "from line $B$". We are asked for $P(D \mid A')$.

**Write the law once, with a gap.** The overall rate is known, so the law becomes an equation in the one number we do not know:

$$P(D) = P(D \mid A)\,P(A) + P(D \mid A')\,P(A').$$

**Substitute what is given.**

$$0.08 = 0.05 \times 0.4 + P(D \mid A') \times 0.6.$$

**Solve for the unknown.** The first term is $0.02$. Subtract it from both sides, then divide by $0.6$:

$$0.6\,P(D \mid A') = 0.06, \qquad P(D \mid A') = 0.1.$$

**Check.** The overall rate $8\%$ must lie between the two line rates, $5\%$ and $10\%$. It does. Line $B$ makes the larger share, so the overall rate should sit closer to $B$'s rate of $10\%$ than to $5\%$, and it does.

---

:: role=check kp=total-probability-two-events id=total-probability-two-events-lesson-check-3
? Seventy percent of the units come from plant $P$ and the rest from plant $Q$. Two percent of plant $P$'s units are defective, and $5\%$ of all units are defective. What is the probability that a unit from plant $Q$ is defective?

**Answer:** 0.12

**Solution:**
**Step:** Recall the law of total probability for two cases, $P(A) = P(A \mid B)\,P(B) + P(A \mid B')\,P(B')$. The law gives $0.05 = 0.02 \times 0.7 + P(D \mid Q) \times 0.3$, and the first term is $0.014$.
**Step:** Then $0.3\,P(D \mid Q) = 0.036$, so $P(D \mid Q) = 0.12$. The overall $5\%$ lies between $2\%$ and $12\%$, as it should.

---

:: role=check kp=total-probability-two-events id=total-probability-two-events-lesson-check-3b
? Two thirds of the users are on plan $P$ and one third are on plan $Q$. One tenth of the plan $P$ users cancel, and one sixth of all users cancel. What fraction of plan $Q$ users cancel? Give a fraction.

**Answer:** \frac{3}{10}

**Solution:**
**Step:** Recall the law of total probability for two cases, $P(A) = P(A \mid B)\,P(B) + P(A \mid B')\,P(B')$. The law gives $\dfrac16 = \dfrac{1}{10} \cdot \dfrac23 + x \cdot \dfrac13$, where $x$ is the fraction of plan $Q$ users who cancel. The first term is $\dfrac{1}{15}$.
**Step:** Then $\dfrac13 x = \dfrac16 - \dfrac1{15} = \dfrac{5}{30} - \dfrac{2}{30} = \dfrac{1}{10}$, so $x = \dfrac{3}{10}$.

---

## More than two cases: a partition
:: role=tutorial kp=total-probability-partition

Sometimes there are three or more cases: three factories, three shifts, three departments. The idea is the same, provided the cases form a **partition** of the sample space. That means two things:

- the cases $B_1, B_2, B_3$ are **mutually exclusive** (no outcome is in two of them), and
- together they **cover everything** (every outcome is in one of them).

Then the event $A$ is cut into three pieces, one for each case, and the pieces add up to $A$:

$$P(A) = P(A \cap B_1) + P(A \cap B_2) + P(A \cap B_3).$$

Writing each piece with the multiplication rule gives the form with conditional probabilities:

$$P(A) = P(A \mid B_1)\,P(B_1) + P(A \mid B_2)\,P(B_2) + P(A \mid B_3)\,P(B_3).$$

The weights $P(B_1) + P(B_2) + P(B_3)$ must equal $1$. If they don't, either the cases overlap or something is missing.

Here is a small count example. A garden has three beds with $8$, $10$ and $12$ plants, of which $2$, $5$ and $3$ are in flower. A plant is picked at random. There are $30$ plants in all, so $P(\text{flower}) = \dfrac{2}{30} + \dfrac{5}{30} + \dfrac{3}{30} = \dfrac{10}{30} = \dfrac13$. With counts you could also just add up the flowers and divide, but the partition form is what lets you handle rates, as in the examples below.

---

## Example: finding a missing piece of a partition
:: role=example kp=total-probability-partition id=total-probability-partition-sec1

A lab has $50$ boards in three trays $A$, $B$ and $C$. In all, $18$ boards are faulty. Tray $A$ holds $6$ faulty boards and tray $C$ holds $5$. What is the probability that a randomly chosen board is faulty **and** from tray $B$?

**Name the events.** Let $F$ be "faulty" and $A$, $B$, $C$ be "from tray $A$", "from tray $B$", "from tray $C$". Every board is in exactly one tray, so the trays form a partition.

**Write the law.**

$$P(F) = P(F \cap A) + P(F \cap B) + P(F \cap C).$$

**Put in the known pieces.** Each probability is a count over the $50$ boards:

$$\frac{18}{50} = \frac{6}{50} + P(F \cap B) + \frac{5}{50}.$$

**Solve for the missing piece.**

$$P(F \cap B) = \frac{18 - 6 - 5}{50} = \frac{7}{50}.$$

**Check.** That is $7$ faulty boards in tray $B$, and $6 + 7 + 5 = 18$ matches the total.

---

:: role=check kp=total-probability-partition id=total-probability-partition-lesson-check-1
? A shop sells $80$ items from three suppliers $A$, $B$ and $C$. In all, $30$ items are returned. Supplier $A$ has $9$ returns and supplier $B$ has $11$. What is the probability that a randomly chosen item is returned **and** from supplier $C$? Give a fraction.

**Answer:** \frac{1}{8}

**Solution:**
**Step:** Recall the law of total probability for a partition $B_1, \dots, B_k$, $P(A) = \sum_i P(A \mid B_i)\,P(B_i)$. The law gives $\dfrac{30}{80} = \dfrac{9}{80} + \dfrac{11}{80} + P(R \cap C)$, with all three pieces measured out of the $80$ items.
**Step:** So $P(R \cap C) = \dfrac{30 - 9 - 11}{80} = \dfrac{10}{80} = \dfrac18$.

---

:: role=check kp=total-probability-partition id=total-probability-partition-lesson-check-1b
? A warehouse holds $120$ parcels in three zones $A$, $B$ and $C$. In all, $45$ parcels are fragile. Zone $A$ has $20$ fragile parcels and zone $C$ has $15$. What is the probability that a randomly chosen parcel is fragile **and** in zone $B$? Give a fraction.

**Answer:** \frac{1}{12}

**Solution:**
**Step:** Recall the law of total probability for a partition $B_1, \dots, B_k$, $P(A) = \sum_i P(A \mid B_i)\,P(B_i)$. The law gives $\dfrac{45}{120} = \dfrac{20}{120} + P(F \cap B) + \dfrac{15}{120}$.
**Step:** So $P(F \cap B) = \dfrac{45 - 20 - 15}{120} = \dfrac{10}{120} = \dfrac{1}{12}$.

---

## Example: three cases with conditional probabilities
:: role=example kp=total-probability-partition id=total-probability-partition-sec2

Three factories $X$, $Y$ and $Z$ make the same part. Factory $X$ makes $50\%$ of the parts and $2\%$ of its parts are defective. Factory $Y$ makes $30\%$ and $4\%$ of its parts are defective. Factory $Z$ makes $20\%$ and $5\%$ of its parts are defective. What is the probability that a randomly chosen part is defective?

**Name the events.** Let $D$ be "defective". Every part comes from exactly one factory, so $X$, $Y$, $Z$ form a partition. The law is

$$P(D) = P(D \mid X)P(X) + P(D \mid Y)P(Y) + P(D \mid Z)P(Z).$$

**Translate the sentences.** The shares of production are the weights, and they add to $1$:

$$P(X) = 0.5, \quad P(Y) = 0.3, \quad P(Z) = 0.2.$$

The defect rates are conditional probabilities:

$$P(D \mid X) = 0.02, \quad P(D \mid Y) = 0.04, \quad P(D \mid Z) = 0.05.$$

**Substitute.**

$$P(D) = 0.02 \times 0.5 + 0.04 \times 0.3 + 0.05 \times 0.2 = 0.01 + 0.012 + 0.01.$$

**Add.**

$$P(D) = 0.032.$$

**Check.** The answer lies between the smallest rate $0.02$ and the largest rate $0.05$, because it is a weighted average.

---

:: role=check kp=total-probability-partition id=total-probability-partition-lesson-check-2
? A company has three machines. Machine $1$ makes $45\%$ of the parts and $2\%$ of them are defective. Machine $2$ makes $35\%$ and $3\%$ of them are defective. Machine $3$ makes the rest and $10\%$ of them are defective. What is the probability that a randomly chosen part is defective?

**Answer:** 0.0395

**Solution:**
**Step:** Recall that the weights of a partition add to $1$, and the law of total probability $P(A) = \sum_i P(A \mid B_i)\,P(B_i)$. Machine $3$ makes the rest, so its weight is $1 - 0.45 - 0.35 = 0.2$.
**Step:** $P(D) = 0.02 \times 0.45 + 0.03 \times 0.35 + 0.1 \times 0.2 = 0.009 + 0.0105 + 0.02 = 0.0395$.

---

:: role=check kp=total-probability-partition id=total-probability-partition-lesson-check-2b
? A basket is chosen at random from three baskets, then an apple is picked at random from it. The chance the apple is rotten is $\dfrac1{10}$ for basket $A$, $\dfrac15$ for basket $B$ and $\dfrac16$ for basket $C$. What is the probability that the apple is rotten? Give a fraction.

**Answer:** \frac{7}{45}

**Solution:**
**Step:** Recall the law of total probability for a partition $B_1, \dots, B_k$, $P(A) = \sum_i P(A \mid B_i)\,P(B_i)$. The basket is chosen at random from three, so each weight is $\dfrac13$. The law gives $\dfrac13\left(\dfrac1{10} + \dfrac15 + \dfrac16\right)$.
**Step:** With denominator $30$ the bracket is $\dfrac{3 + 6 + 5}{30} = \dfrac{14}{30}$, so $P = \dfrac13 \cdot \dfrac{14}{30} = \dfrac{14}{90} = \dfrac{7}{45}$.

---

## Example: finding the rate in the last case
:: role=example kp=total-probability-partition id=total-probability-partition-sec3

A call centre routes $50\%$ of calls to team $A$, $30\%$ to team $B$ and $20\%$ to team $C$. Six percent of calls to team $A$ and ten percent of calls to team $B$ are escalated. Overall, $8\%$ of all calls are escalated. What proportion of calls to team $C$ are escalated?

**Name the events.** Let $E$ be "escalated". We want $P(E \mid C)$. The three teams form a partition, so

$$P(E) = P(E \mid A)P(A) + P(E \mid B)P(B) + P(E \mid C)P(C).$$

**Substitute everything that is known.**

$$0.08 = 0.06 \times 0.5 + 0.10 \times 0.3 + P(E \mid C) \times 0.2.$$

**Simplify the known terms.** They are $0.03$ and $0.03$, so

$$0.08 = 0.06 + 0.2\,P(E \mid C).$$

**Solve.** Subtract $0.06$, then divide by $0.2$:

$$0.2\,P(E \mid C) = 0.02, \qquad P(E \mid C) = 0.1.$$

**Check.** Put it back: $0.03 + 0.03 + 0.1 \times 0.2 = 0.08$.

---

:: role=check kp=total-probability-partition id=total-probability-partition-lesson-check-3
? At a depot, $50\%$ of the vehicles are cars, $30\%$ are vans and $20\%$ are trucks. Forty percent of the cars and $70\%$ of the vans are diesel. Overall, $50\%$ of the vehicles are diesel. What percentage of the trucks are diesel?

**Answer:** 45

**Solution:**
**Step:** Recall the law of total probability for a partition $B_1, \dots, B_k$, $P(A) = \sum_i P(A \mid B_i)\,P(B_i)$. The law gives $0.5 = 0.4 \times 0.5 + 0.7 \times 0.3 + x \times 0.2$, where $x$ is the truck rate. The known terms are $0.2$ and $0.21$.
**Step:** Then $0.2x = 0.5 - 0.41 = 0.09$, so $x = 0.45$, which is $45\%$.

---

:: role=check kp=total-probability-partition id=total-probability-partition-lesson-check-3b
? A bin is chosen with probabilities $\dfrac12$, $\dfrac13$ and $\dfrac16$ for bins $A$, $B$ and $C$. A part from bin $A$ is bad with probability $\dfrac14$, from bin $B$ with probability $\dfrac15$. Overall a chosen part is bad with probability $\dfrac15$. What is the probability that a part from bin $C$ is bad? Give a fraction.

**Answer:** \frac{1}{20}

**Solution:**
**Step:** Recall the law of total probability for a partition $B_1, \dots, B_k$, $P(A) = \sum_i P(A \mid B_i)\,P(B_i)$. The law gives $\dfrac15 = \dfrac14\cdot\dfrac12 + \dfrac15\cdot\dfrac13 + x\cdot\dfrac16$. The known terms are $\dfrac18$ and $\dfrac1{15}$, which add to $\dfrac{23}{120}$.
**Step:** Then $\dfrac16 x = \dfrac{24}{120} - \dfrac{23}{120} = \dfrac{1}{120}$, so $x = \dfrac{6}{120} = \dfrac{1}{20}$.

---

# Lesson: recap
:: id=multiplication-and-total-probability-recap minutes=8 title="Multiplication and total probability: recap"

## The three rules
:: role=tutorial kp=multiplication-rule-probability

**Multiplication rule.** $P(A \cap B) = P(B)\,P(A \mid B) = P(A)\,P(B \mid A)$. Use it to build an overlap from a conditional probability, and to chain draws without replacement: the second probability is worked out after the first item is gone.

**Total probability, two cases.** $P(A) = P(A \mid B)P(B) + P(A \mid B')P(B')$. A weighted average of the case rates, with weights that add to $1$. If $P(A)$ is given, the same equation can be solved for one missing rate.

**Total probability, a partition.** With cases $B_1, B_2, B_3$ that do not overlap and cover everything, $P(A) = \sum P(A \mid B_i)P(B_i)$. The weights must add to $1$.

---

## Example: multiplication
:: role=example kp=multiplication-rule-probability

A box holds $6$ good and $4$ faulty fuses. Two are drawn without replacement. The chance both are faulty is $\dfrac{4}{10}\cdot\dfrac{3}{9} = \dfrac{2}{15}$.

---

## Example: two cases
:: role=example kp=total-probability-two-events

Sixty percent of units come from line $1$ with a $2\%$ defect rate, and $40\%$ from line $2$ with a $5\%$ defect rate. Then $P(D) = 0.02 \times 0.6 + 0.05 \times 0.4 = 0.032$.

---

## Example: a partition
:: role=example kp=total-probability-partition

Three shifts make $40\%$, $35\%$ and $25\%$ of the output, with scrap rates $1\%$, $2\%$ and $4\%$. Then $P(\text{scrap}) = 0.004 + 0.007 + 0.01 = 0.021$.

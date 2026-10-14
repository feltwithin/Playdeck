---
topic: law-of-total-probability
title: The Law of Total Probability
order: 141
kps:
  - key: total-probability-cases
    title: Total probability over two cases
    from: [total-probability-two-events]
    prerequisites: [multiplication-and-total-probability/multiplication-rule-probability]
---

# Lesson: full
:: id=law-of-total-probability-lesson minutes=30 title="The law of total probability"

## Adding up the cases: the law of total probability
:: role=tutorial kp=total-probability-cases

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
:: role=example kp=total-probability-cases id=total-probability-two-events-sec1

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

:: role=check kp=total-probability-cases id=total-probability-two-events-lesson-check-1
? Box $A$ has $14$ bolts, of which $6$ are rusty. Box $B$ has $26$ bolts, of which $9$ are rusty. The bolts are mixed and one is chosen at random. What is the probability that it is rusty? Give a fraction.

**Answer:** \frac{3}{8}

**Solution:**
**Step:** Recall the law of total probability for two cases, $P(A) = P(A \mid B)\,P(B) + P(A \mid B')\,P(B')$. After mixing there are $14 + 26 = 40$ bolts. The rusty ones from box $A$ give $\dfrac{6}{40}$ and the rusty ones from box $B$ give $\dfrac{9}{40}$.
**Step:** Add the cases: $\dfrac{6}{40} + \dfrac{9}{40} = \dfrac{15}{40} = \dfrac{3}{8}$.

---

:: role=check kp=total-probability-cases id=total-probability-two-events-lesson-check-1b
? Shift $1$ made $22$ boards, of which $7$ failed. Shift $2$ made $28$ boards, of which $3$ failed. One of the $50$ boards is chosen at random. What is the probability that it failed? Give a fraction.

**Answer:** \frac{1}{5}

**Solution:**
**Step:** Recall the law of total probability for two cases, $P(A) = P(A \mid B)\,P(B) + P(A \mid B')\,P(B')$. A failed board comes from shift $1$ or from shift $2$. The two cases give $\dfrac{7}{50}$ and $\dfrac{3}{50}$.
**Step:** Add: $\dfrac{7}{50} + \dfrac{3}{50} = \dfrac{10}{50} = \dfrac{1}{5}$.

---

## Example: the law with conditional probabilities
:: role=example kp=total-probability-cases id=total-probability-two-events-sec2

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

:: role=check kp=total-probability-cases id=total-probability-two-events-lesson-check-2
? Thirty percent of a company's sensors are type $S$ and the rest are type $T$. Ten percent of type $S$ sensors fail within a year, and two percent of type $T$ sensors fail within a year. What is the probability that a randomly chosen sensor fails within a year?

**Answer:** 0.044

**Solution:**
**Step:** Recall the law of total probability for two cases, $P(A) = P(A \mid B)\,P(B) + P(A \mid B')\,P(B')$. Weights: $P(S) = 0.3$ and $P(T) = 0.7$. Failure rates inside each case: $P(\text{fail} \mid S) = 0.1$ and $P(\text{fail} \mid T) = 0.02$.
**Step:** Add the cases: $P(\text{fail}) = 0.1 \times 0.3 + 0.02 \times 0.7 = 0.03 + 0.014 = 0.044$.

---

:: role=check kp=total-probability-cases id=total-probability-two-events-lesson-check-2b
? In a population, $5\%$ of the units have a fault. A test is positive for $90\%$ of the units that have the fault and for $10\%$ of the units that do not. What is the probability that a randomly chosen unit tests positive?

**Answer:** 0.14

**Solution:**
**Step:** Recall the law of total probability for two cases, $P(A) = P(A \mid B)\,P(B) + P(A \mid B')\,P(B')$. Let $D$ be "has the fault". Then $P(D) = 0.05$ and $P(D') = 0.95$, with $P(+ \mid D) = 0.9$ and $P(+ \mid D') = 0.1$.
**Step:** $P(+) = 0.9 \times 0.05 + 0.1 \times 0.95 = 0.045 + 0.095 = 0.14$. The weight of $D'$ is $0.95$, not $0.05$.

---

## Example: solving for a missing rate
:: role=example kp=total-probability-cases id=total-probability-two-events-sec3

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

:: role=check kp=total-probability-cases id=total-probability-two-events-lesson-check-3
? Seventy percent of the units come from plant $P$ and the rest from plant $Q$. Two percent of plant $P$'s units are defective, and $5\%$ of all units are defective. What is the probability that a unit from plant $Q$ is defective?

**Answer:** 0.12

**Solution:**
**Step:** Recall the law of total probability for two cases, $P(A) = P(A \mid B)\,P(B) + P(A \mid B')\,P(B')$. The law gives $0.05 = 0.02 \times 0.7 + P(D \mid Q) \times 0.3$, and the first term is $0.014$.
**Step:** Then $0.3\,P(D \mid Q) = 0.036$, so $P(D \mid Q) = 0.12$. The overall $5\%$ lies between $2\%$ and $12\%$, as it should.

---

:: role=check kp=total-probability-cases id=total-probability-two-events-lesson-check-3b
? Two thirds of the users are on plan $P$ and one third are on plan $Q$. One tenth of the plan $P$ users cancel, and one sixth of all users cancel. What fraction of plan $Q$ users cancel? Give a fraction.

**Answer:** \frac{3}{10}

**Solution:**
**Step:** Recall the law of total probability for two cases, $P(A) = P(A \mid B)\,P(B) + P(A \mid B')\,P(B')$. The law gives $\dfrac16 = \dfrac{1}{10} \cdot \dfrac23 + x \cdot \dfrac13$, where $x$ is the fraction of plan $Q$ users who cancel. The first term is $\dfrac{1}{15}$.
**Step:** Then $\dfrac13 x = \dfrac16 - \dfrac1{15} = \dfrac{5}{30} - \dfrac{2}{30} = \dfrac{1}{10}$, so $x = \dfrac{3}{10}$.

---

# Lesson: recap
:: id=law-of-total-probability-recap minutes=3 title="The law of total probability: recap"

## Total probability, two cases
:: role=tutorial kp=total-probability-cases

**Total probability, two cases.** $P(A) = P(A \mid B)P(B) + P(A \mid B')P(B')$. A weighted average of the case rates, with weights that add to $1$. If $P(A)$ is given, the same equation can be solved for one missing rate.

---

## Example: two cases
:: role=example kp=total-probability-cases

Sixty percent of units come from line $1$ with a $2\%$ defect rate, and $40\%$ from line $2$ with a $5\%$ defect rate. Then $P(D) = 0.02 \times 0.6 + 0.05 \times 0.4 = 0.032$.

---

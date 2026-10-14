---
topic: extending-total-probability
title: Extending the Law of Total Probability
order: 142
kps:
  - key: partition-total-probability
    title: Total probability over a partition
    from: [total-probability-partition]
    prerequisites: [law-of-total-probability/total-probability-cases]
---

# Lesson: full
:: id=extending-total-probability-lesson minutes=30 title="Extending the law of total probability"

## More than two cases: a partition
:: role=tutorial kp=partition-total-probability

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
:: role=example kp=partition-total-probability id=total-probability-partition-sec1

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

:: role=check kp=partition-total-probability id=total-probability-partition-lesson-check-1
? A shop sells $80$ items from three suppliers $A$, $B$ and $C$. In all, $30$ items are returned. Supplier $A$ has $9$ returns and supplier $B$ has $11$. What is the probability that a randomly chosen item is returned **and** from supplier $C$? Give a fraction.

**Answer:** \frac{1}{8}

**Solution:**
**Step:** Recall the law of total probability for a partition $B_1, \dots, B_k$, $P(A) = \sum_i P(A \mid B_i)\,P(B_i)$. The law gives $\dfrac{30}{80} = \dfrac{9}{80} + \dfrac{11}{80} + P(R \cap C)$, with all three pieces measured out of the $80$ items.
**Step:** So $P(R \cap C) = \dfrac{30 - 9 - 11}{80} = \dfrac{10}{80} = \dfrac18$.

---

:: role=check kp=partition-total-probability id=total-probability-partition-lesson-check-1b
? A warehouse holds $120$ parcels in three zones $A$, $B$ and $C$. In all, $45$ parcels are fragile. Zone $A$ has $20$ fragile parcels and zone $C$ has $15$. What is the probability that a randomly chosen parcel is fragile **and** in zone $B$? Give a fraction.

**Answer:** \frac{1}{12}

**Solution:**
**Step:** Recall the law of total probability for a partition $B_1, \dots, B_k$, $P(A) = \sum_i P(A \mid B_i)\,P(B_i)$. The law gives $\dfrac{45}{120} = \dfrac{20}{120} + P(F \cap B) + \dfrac{15}{120}$.
**Step:** So $P(F \cap B) = \dfrac{45 - 20 - 15}{120} = \dfrac{10}{120} = \dfrac{1}{12}$.

---

## Example: three cases with conditional probabilities
:: role=example kp=partition-total-probability id=total-probability-partition-sec2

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

:: role=check kp=partition-total-probability id=total-probability-partition-lesson-check-2
? A company has three machines. Machine $1$ makes $45\%$ of the parts and $2\%$ of them are defective. Machine $2$ makes $35\%$ and $3\%$ of them are defective. Machine $3$ makes the rest and $10\%$ of them are defective. What is the probability that a randomly chosen part is defective?

**Answer:** 0.0395

**Solution:**
**Step:** Recall that the weights of a partition add to $1$, and the law of total probability $P(A) = \sum_i P(A \mid B_i)\,P(B_i)$. Machine $3$ makes the rest, so its weight is $1 - 0.45 - 0.35 = 0.2$.
**Step:** $P(D) = 0.02 \times 0.45 + 0.03 \times 0.35 + 0.1 \times 0.2 = 0.009 + 0.0105 + 0.02 = 0.0395$.

---

:: role=check kp=partition-total-probability id=total-probability-partition-lesson-check-2b
? A basket is chosen at random from three baskets, then an apple is picked at random from it. The chance the apple is rotten is $\dfrac1{10}$ for basket $A$, $\dfrac15$ for basket $B$ and $\dfrac16$ for basket $C$. What is the probability that the apple is rotten? Give a fraction.

**Answer:** \frac{7}{45}

**Solution:**
**Step:** Recall the law of total probability for a partition $B_1, \dots, B_k$, $P(A) = \sum_i P(A \mid B_i)\,P(B_i)$. The basket is chosen at random from three, so each weight is $\dfrac13$. The law gives $\dfrac13\left(\dfrac1{10} + \dfrac15 + \dfrac16\right)$.
**Step:** With denominator $30$ the bracket is $\dfrac{3 + 6 + 5}{30} = \dfrac{14}{30}$, so $P = \dfrac13 \cdot \dfrac{14}{30} = \dfrac{14}{90} = \dfrac{7}{45}$.

---

## Example: finding the rate in the last case
:: role=example kp=partition-total-probability id=total-probability-partition-sec3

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

:: role=check kp=partition-total-probability id=total-probability-partition-lesson-check-3
? At a depot, $50\%$ of the vehicles are cars, $30\%$ are vans and $20\%$ are trucks. Forty percent of the cars and $70\%$ of the vans are diesel. Overall, $50\%$ of the vehicles are diesel. What percentage of the trucks are diesel?

**Answer:** 45

**Solution:**
**Step:** Recall the law of total probability for a partition $B_1, \dots, B_k$, $P(A) = \sum_i P(A \mid B_i)\,P(B_i)$. The law gives $0.5 = 0.4 \times 0.5 + 0.7 \times 0.3 + x \times 0.2$, where $x$ is the truck rate. The known terms are $0.2$ and $0.21$.
**Step:** Then $0.2x = 0.5 - 0.41 = 0.09$, so $x = 0.45$, which is $45\%$.

---

:: role=check kp=partition-total-probability id=total-probability-partition-lesson-check-3b
? A bin is chosen with probabilities $\dfrac12$, $\dfrac13$ and $\dfrac16$ for bins $A$, $B$ and $C$. A part from bin $A$ is bad with probability $\dfrac14$, from bin $B$ with probability $\dfrac15$. Overall a chosen part is bad with probability $\dfrac15$. What is the probability that a part from bin $C$ is bad? Give a fraction.

**Answer:** \frac{1}{20}

**Solution:**
**Step:** Recall the law of total probability for a partition $B_1, \dots, B_k$, $P(A) = \sum_i P(A \mid B_i)\,P(B_i)$. The law gives $\dfrac15 = \dfrac14\cdot\dfrac12 + \dfrac15\cdot\dfrac13 + x\cdot\dfrac16$. The known terms are $\dfrac18$ and $\dfrac1{15}$, which add to $\dfrac{23}{120}$.
**Step:** Then $\dfrac16 x = \dfrac{24}{120} - \dfrac{23}{120} = \dfrac{1}{120}$, so $x = \dfrac{6}{120} = \dfrac{1}{20}$.

---

# Lesson: recap
:: id=extending-total-probability-recap minutes=3 title="Extending the law of total probability: recap"

## Total probability, a partition
:: role=tutorial kp=partition-total-probability

**Total probability, a partition.** With cases $B_1, B_2, B_3$ that do not overlap and cover everything, $P(A) = \sum P(A \mid B_i)P(B_i)$. The weights must add to $1$.

---

## Example: a partition
:: role=example kp=partition-total-probability

Three shifts make $40\%$, $35\%$ and $25\%$ of the output, with scrap rates $1\%$, $2\%$ and $4\%$. Then $P(\text{scrap}) = 0.004 + 0.007 + 0.01 = 0.021$.

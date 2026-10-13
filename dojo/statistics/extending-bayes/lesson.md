---
topic: extending-bayes
title: Extending Bayes' Theorem
order: 162
kps:
  - key: bayes-partition
    title: Bayes' theorem over a partition
    prerequisites: [bayes-theorem/bayes-two-events, multiplication-and-total-probability/total-probability-partition]
---

# Lesson: full
:: id=extending-bayes-lesson minutes=30 title="Extending Bayes' Theorem"

## More than two cases
:: role=tutorial kp=bayes-partition

Often the hypothesis is not one of two but one of several: a part came from plant 1, plant 2 or plant 3. If the cases $A_1, A_2, \dots, A_n$ do not overlap and together cover every outcome (a **partition**), the law of total probability gives

$$P(B) = P(B \mid A_1)P(A_1) + \dots + P(B \mid A_n)P(A_n).$$

Substituting this into Bayes' theorem gives the general form, for any case $A_k$:

$$P(A_k \mid B) = \frac{P(B \mid A_k)\,P(A_k)}{\displaystyle\sum_{i=1}^{n} P(B \mid A_i)\,P(A_i)}.$$

The numerator is the path through case $k$. The denominator is the sum of the paths through *every* case. Put another way, each case's posterior is its share of the total. The posteriors of all the cases add to $1$.

In practice: multiply each prior by its likelihood to get one product per case, add the products to get $P(B)$, then divide the case you want by the total.

---

## Example: three cases, one missing prior
:: role=example kp=bayes-partition id=bayes-partition-sec1

Events $A_1, A_2, A_3$ form a partition. We know $P(A_2) = 0.3$, $P(A_3) = 0.4$ and the likelihoods $P(B \mid A_1) = 0.2$, $P(B \mid A_2) = 0.5$, $P(B \mid A_3) = 0.1$. Find $P(A_1 \mid B)$.

**Fill in the missing prior.** The three events cover everything without overlap, so their probabilities add to $1$:

$$P(A_1) = 1 - 0.3 - 0.4 = 0.3.$$

**Multiply each prior by its likelihood.** The products are

$$0.3 \times 0.2 = 0.06, \qquad 0.3 \times 0.5 = 0.15, \qquad 0.4 \times 0.1 = 0.04.$$

**Add them for $P(B)$.** $0.06 + 0.15 + 0.04 = 0.25$.

**Divide.**

$$P(A_1 \mid B) = \frac{0.06}{0.25} = 0.24.$$

**Check.** The other two posteriors are $\tfrac{0.15}{0.25} = 0.6$ and $\tfrac{0.04}{0.25} = 0.16$. The three add to $0.24 + 0.6 + 0.16 = 1$.

---

:: role=check kp=bayes-partition id=bayes-partition-lesson-check-1
? Events $A_1, A_2, A_3$ form a partition with $P(A_1) = 0.5$, $P(A_2) = 0.3$. The likelihoods are $P(B \mid A_1) = 0.4$, $P(B \mid A_2) = 0.1$, $P(B \mid A_3) = 0.5$. Find $P(A_3 \mid B)$.

**Answer:** 0.3030
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that the priors of a partition add to $1$, $\sum_i P(A_i) = 1$. The missing prior is $P(A_3) = 1 - 0.5 - 0.3 = 0.2$. The products are $0.5 \times 0.4 = 0.2$, $0.3 \times 0.1 = 0.03$ and $0.2 \times 0.5 = 0.1$, which add to $0.33$.
**Step:** $P(A_3 \mid B) = \dfrac{0.1}{0.33} \approx 0.3030$.

---

:: role=check kp=bayes-partition id=bayes-partition-lesson-check-1b
? Events $A_1, A_2, A_3$ form a partition with $P(A_1) = 0.2$, $P(A_3) = 0.5$. The likelihoods are $P(B \mid A_1) = 0.6$, $P(B \mid A_2) = 0.3$, $P(B \mid A_3) = 0.2$. Find $P(A_2 \mid B)$. Give your answer to 4 decimal places.

**Answer:** 0.2903
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that the priors of a partition add to $1$, $\sum_i P(A_i) = 1$. The missing prior is $P(A_2) = 1 - 0.2 - 0.5 = 0.3$. The products are $0.2 \times 0.6 = 0.12$, $0.3 \times 0.3 = 0.09$ and $0.5 \times 0.2 = 0.1$, with total $0.31$.
**Step:** $P(A_2 \mid B) = \dfrac{0.09}{0.31} \approx 0.2903$.

---

## Example: a partition with an extra condition
:: role=example kp=bayes-partition id=bayes-partition-sec2

Three shifts produce $50\%$, $30\%$ and $20\%$ of the output. The scrap rates are $2\%$, $3\%$ and $5\%$. Separately, $10\%$ of all units are rework units, and $20\%$ of rework units are scrapped. A scrapped unit is chosen at random. What is the probability it is a rework unit?

**Name the events.** Let $S_1, S_2, S_3$ be the shifts, $X$ be "scrapped" and $W$ be "rework". We want $P(W \mid X)$.

**Build the probability of the evidence.** The rework information gives the likelihood $P(X \mid W) = 0.2$ and the prior $P(W) = 0.1$. For the denominator $P(X)$ we need all the ways a unit gets scrapped, and the three shifts are the partition:

$$P(X) = 0.02 \times 0.5 + 0.03 \times 0.3 + 0.05 \times 0.2 = 0.01 + 0.009 + 0.01 = 0.029.$$

Notice the rework information is *not* part of this sum. The partition alone gives the total.

**Apply Bayes' theorem.**

$$P(W \mid X) = \frac{P(X \mid W)P(W)}{P(X)} = \frac{0.2 \times 0.1}{0.029} = \frac{0.02}{0.029} \approx 0.690.$$

**Check.** The numerator $0.02$ is the part of the scrap that is rework, so it must be smaller than the total scrap $0.029$. It is. About $69\%$ of scrapped units are rework units, even though rework is only $10\%$ of the output.

---

:: role=check kp=bayes-partition id=bayes-partition-lesson-check-2
? Three plants make $40\%$, $35\%$ and $25\%$ of the parts, with defect rates $2\%$, $4\%$ and $6\%$. Also, $30\%$ of parts are express orders, and $10\%$ of express orders are defective. A defective part is chosen at random. What is the probability it is an express order? Give your answer to 4 decimal places.

**Answer:** 0.8108
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall Bayes' theorem for a partition, $P(A_j \mid B) = \dfrac{P(B \mid A_j)\,P(A_j)}{\sum_i P(B \mid A_i)\,P(A_i)}$. The denominator uses the plants: $P(\text{defective}) = 0.02(0.4) + 0.04(0.35) + 0.06(0.25) = 0.008 + 0.014 + 0.015 = 0.037$.
**Step:** The numerator is $P(\text{defective} \mid \text{express})P(\text{express}) = 0.1 \times 0.3 = 0.03$, so the posterior is $\dfrac{0.03}{0.037} \approx 0.8108$.

---

:: role=check kp=bayes-partition id=bayes-partition-lesson-check-2b
? Three suppliers deliver $50\%$, $30\%$ and $20\%$ of the batches. The late rates are $10\%$, $20\%$ and $30\%$. Also, $25\%$ of batches are rush orders, and $60\%$ of rush batches arrive late. A late batch is chosen. What is the probability it is a rush order? Give your answer to 4 decimal places.

**Answer:** 0.8824
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall Bayes' theorem for a partition, $P(A_j \mid B) = \dfrac{P(B \mid A_j)\,P(A_j)}{\sum_i P(B \mid A_i)\,P(A_i)}$. The suppliers form the partition: $P(\text{late}) = 0.1(0.5) + 0.2(0.3) + 0.3(0.2) = 0.05 + 0.06 + 0.06 = 0.17$.
**Step:** The numerator is $0.6 \times 0.25 = 0.15$, so the posterior is $\dfrac{0.15}{0.17} \approx 0.8824$.

---

## Solving for an unknown likelihood
:: role=tutorial kp=bayes-partition

Bayes' theorem links four quantities: the prior, the likelihood, the posterior and the probability of the evidence. If three are known, we can solve for the fourth.

The usual setup: we are told the posterior $P(R \mid W)$ for a side group $R$, together with $P(R)$ and $P(W \mid R)$. Bayes' theorem then pins down $P(W)$:

$$P(W) = \frac{P(W \mid R)\,P(R)}{P(R \mid W)}.$$

If the partition also gives $P(W)$ as a sum with one unknown likelihood, we set the two expressions for $P(W)$ equal and solve for that one unknown.

---

## Example: finding a missing likelihood
:: role=example kp=bayes-partition id=bayes-partition-sec3

Parts come from three tools. Tool 1 makes $30\%$ of the parts and $10\%$ of them are oversize. Tool 2 makes $20\%$ and $25\%$ of them are oversize. Tool 3 makes the other $50\%$, with an unknown oversize rate. Separately, $10\%$ of all parts are sampled for inspection, $40\%$ of sampled parts are oversize, and $20\%$ of oversize parts are sampled. Find the oversize rate of tool 3.

**Name the events.** Let $V$ be "oversize", $R$ be "sampled" and $T_1, T_2, T_3$ be the tools. We want $P(V \mid T_3)$.

**Find $P(V)$ from the sampling data.** We know $P(R) = 0.1$, $P(V \mid R) = 0.4$ and the posterior $P(R \mid V) = 0.2$. Bayes' theorem for $R$ given $V$ rearranges to

$$P(V) = \frac{P(V \mid R)P(R)}{P(R \mid V)} = \frac{0.4 \times 0.1}{0.2} = 0.2.$$

**Write $P(V)$ from the tools.** Using the partition,

$$P(V) = 0.1(0.3) + 0.25(0.2) + P(V \mid T_3)(0.5) = 0.08 + 0.5\,P(V \mid T_3).$$

**Equate and solve.**

$$0.08 + 0.5\,P(V \mid T_3) = 0.2 \quad\Rightarrow\quad P(V \mid T_3) = \frac{0.12}{0.5} = 0.24.$$

**Check.** Tool 3's rate $0.24$ is a probability, and the weighted average $0.03 + 0.05 + 0.12 = 0.2$ matches $P(V)$.

---

:: role=check kp=bayes-partition id=bayes-partition-lesson-check-3
? Three lines make $40\%$, $35\%$ and $25\%$ of the units. Line 1 has a $5\%$ defect rate and line 2 has $10\%$. Of all units, $35\%$ are retested; $15\%$ of retested units are defective, and $50\%$ of defective units are retested. Find the defect rate of line 3.

**Answer:** 0.2

**Solution:**
**Step:** Recall Bayes' theorem, $P(A \mid B) = \dfrac{P(B \mid A)\,P(A)}{P(B)}$, with $P(B) = \sum_i P(B \mid A_i)\,P(A_i)$ from the law of total probability. The retest data give $P(\text{defective}) = \dfrac{0.15 \times 0.35}{0.5} = 0.105$, by Bayes' theorem rearranged for the evidence.
**Step:** By the partition, $0.05(0.4) + 0.10(0.35) + 0.25\,x = 0.105$, so $0.055 + 0.25x = 0.105$ and $x = \dfrac{0.05}{0.25} = 0.2$.

---

:: role=check kp=bayes-partition id=bayes-partition-lesson-check-3b
? Three machines make $50\%$, $30\%$ and $20\%$ of the parts. Machine 1 has a $2\%$ reject rate and machine 2 has $4\%$. Of all parts, $10\%$ are audited; $12\%$ of audited parts are rejects, and $25\%$ of rejects are audited. Find the reject rate of machine 3.

**Answer:** 0.13

**Solution:**
**Step:** Recall Bayes' theorem, $P(A \mid B) = \dfrac{P(B \mid A)\,P(A)}{P(B)}$, with $P(B) = \sum_i P(B \mid A_i)\,P(A_i)$ from the law of total probability. The audit data give $P(\text{reject}) = \dfrac{0.12 \times 0.1}{0.25} = 0.048$.
**Step:** By the partition, $0.02(0.5) + 0.04(0.3) + 0.2\,x = 0.048$, so $0.022 + 0.2x = 0.048$ and $x = 0.13$.

---

# Lesson: recap
:: id=extending-bayes-recap minutes=3 title="Extending Bayes' theorem: recap"

## The rule
:: role=tutorial kp=bayes-partition

**Over a partition**, $P(A_k \mid B) = \dfrac{P(B \mid A_k)P(A_k)}{\sum_i P(B \mid A_i)P(A_i)}$. Multiply each prior by its likelihood, add the products, then divide the case you want by the total.

---

## Example: a partition
:: role=example kp=bayes-partition

Three plants make $50\%$, $30\%$ and $20\%$ of the parts, with defect rates $2\%$, $3\%$ and $5\%$. The products are $0.010$, $0.009$ and $0.010$, which add to $0.029$. A defective part came from plant 2 with probability $\dfrac{0.009}{0.029} \approx 0.31$.
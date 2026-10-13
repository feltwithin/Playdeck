---
topic: independence
title: Independence
order: 150
kps:
  - key: test-independence
    title: Testing and using independence
    prerequisites: [multiplication-and-total-probability/multiplication-rule-probability]
---

# Lesson: full
:: id=independence-lesson minutes=40 title="Independence"

## When one event tells us nothing about another
:: role=tutorial kp=test-independence

Sometimes learning that $B$ happened changes how likely $A$ is. If a sensor fails the heat test, it is more likely to fail the vibration test too, because a weak solder joint hurts both. Other times it changes nothing. The result of a coin toss says nothing about the next toss.

We call $A$ and $B$ **independent** when knowing $B$ has happened leaves the chance of $A$ unchanged:

$$P(A \mid B) = P(A).$$

Put this into the multiplication rule $P(A \cap B) = P(B)\,P(A \mid B)$ and the conditional probability becomes $P(A)$. This gives the working form of the definition:

$$P(A \cap B) = P(A)\,P(B).$$

The two statements are equivalent, so we can use whichever is easier. If the equality fails, the events are **dependent**.

Independence is a fact about the numbers, not about how the events look. The test is always to compare $P(A \cap B)$ with $P(A)P(B)$, or $P(A \mid B)$ with $P(A)$.

When events are independent, the rule extends to as many events as we like. For independent $E_1, E_2, \dots, E_n$,

$$P(E_1 \cap E_2 \cap \dots \cap E_n) = P(E_1)\,P(E_2)\cdots P(E_n).$$

---

## Example: testing independence with the product
:: role=example kp=test-independence id=test-independence-sec1

For a VS-100 sensor, let $C$ be "passes calibration" and $T$ be "passes the thermal test". We know $P(C) = 0.8$, $P(T) = 0.75$ and $P(C \cap T) = 0.6$. Are $C$ and $T$ independent?

**State the test.** The events are independent exactly when $P(C \cap T) = P(C)\,P(T)$.

**Compute the product.**

$$P(C)\,P(T) = 0.8 \times 0.75 = 0.6.$$

**Compare.** The product equals $P(C \cap T) = 0.6$, so the events **are independent**.

**Check.** If the product had come out different, say $0.5$, the events would be dependent. Equal numbers are the whole test.

---

:: role=check kp=test-independence id=test-independence-lesson-check-1
? Events $A$ and $B$ have $P(A) = 0.4$, $P(B) = 0.5$ and $P(A \cap B) = 0.25$. Which statement is correct?

1. Independent, since $P(A)P(B) = P(A \cap B)$
2. Dependent, since $P(A)P(B) = 0.2$ but $P(A \cap B) = 0.25$
3. Independent, since $P(A \cap B) < P(A)$
4. Dependent, since $P(A)P(B) = 0.9$
5. Dependent, since $P(A) + P(B) \neq 1$

**Correct:** 2

**Solution:**
**Step:** Recall that events are independent exactly when $P(A \cap B) = P(A)\,P(B)$. The test is whether $P(A \cap B)$ equals $P(A)P(B)$.
**Step:** The product is $0.4 \times 0.5 = 0.2$, which is not the given overlap $0.25$. So the events are dependent, and option 2 states exactly that.

---

:: role=check kp=test-independence id=test-independence-lesson-check-1b
? Events $A$ and $B$ have $P(A) = 0.3$, $P(B) = 0.2$ and $P(A \cap B) = 0.06$. Which statement is correct?

1. Independent, since $0.3 \times 0.2 = 0.06 = P(A \cap B)$
2. Dependent, since $P(A) + P(B) = 0.5 \neq P(A \cap B)$
3. Dependent, since $P(A \cap B)$ is smaller than both $P(A)$ and $P(B)$
4. Independent, since the events can happen together
5. Dependent, since $P(A)P(B) = 0.5$

**Correct:** 1

**Solution:**
**Step:** Recall that events are independent exactly when $P(A \cap B) = P(A)\,P(B)$. Multiply the two probabilities: $0.3 \times 0.2 = 0.06$.
**Step:** That equals $P(A \cap B) = 0.06$, so the events are independent. The overlap is always smaller than each event, so option 3 gives no reason for dependence.

---

## Example: testing independence with a conditional probability
:: role=example kp=test-independence id=test-independence-sec2

Events $A$ and $B$ have $P(A) = 0.6$, $P(B) = 0.25$ and $P(A \cap B) = 0.15$. Find $P(A \mid B)$ and decide whether the events are independent.

**Find the conditional probability.** Knowing $B$ happened, the new sample space is $B$:

$$P(A \mid B) = \frac{P(A \cap B)}{P(B)} = \frac{0.15}{0.25} = 0.6.$$

**Compare with $P(A)$.** We have $P(A \mid B) = 0.6 = P(A)$. Learning that $B$ happened did not change the chance of $A$, so the events are independent.

**Check.** The product test agrees: $P(A)P(B) = 0.6 \times 0.25 = 0.15 = P(A \cap B)$.

---

:: role=check kp=test-independence id=test-independence-lesson-check-2
? Events $A$ and $B$ have $P(A) = 0.5$, $P(B) = 0.4$ and $P(A \cap B) = 0.2$. Find $P(A \mid B)$.

**Answer:** 0.5

**Solution:**
**Step:** Recall that events are independent exactly when $P(A \mid B) = P(A)$, where $P(A \mid B) = \dfrac{P(A \cap B)}{P(B)}$. Dividing by the condition, $P(A \mid B) = \dfrac{0.2}{0.4} = 0.5$.
**Step:** This equals $P(A) = 0.5$, so the events are independent.

---

:: role=check kp=test-independence id=test-independence-lesson-check-2b
? Events $A$ and $B$ have $P(A) = 0.6$, $P(B) = 0.8$ and $P(A \cap B) = 0.4$. Find $P(A \mid B)$.

**Answer:** 0.5

**Solution:**
**Step:** Recall that events are independent exactly when $P(A \mid B) = P(A)$, where $P(A \mid B) = \dfrac{P(A \cap B)}{P(B)}$. Dividing by the condition, $P(A \mid B) = \dfrac{0.4}{0.8} = 0.5$.
**Step:** This is not $P(A) = 0.6$, so knowing $B$ lowers the chance of $A$. The events are dependent.

---

## Example: using independence to find a union
:: role=example kp=test-independence id=test-independence-sec3

Events $A$ and $B$ are independent, with $P(A) = 0.7$ and $P(B) = 0.2$. Find $P(A \cup B)$.

**Plan.** The addition rule gives $P(A \cup B) = P(A) + P(B) - P(A \cap B)$. We are not given the overlap, but independence gives it to us.

**Find the overlap.**

$$P(A \cap B) = P(A)\,P(B) = 0.7 \times 0.2 = 0.14.$$

**Add and subtract.**

$$P(A \cup B) = 0.7 + 0.2 - 0.14 = 0.76.$$

**Check.** The union is at least as large as each event, and $0.76 \geq 0.7$.

---

:: role=check kp=test-independence id=test-independence-lesson-check-3
? Events $A$ and $B$ are independent, with $P(A) = 0.5$ and $P(B) = 0.4$. Find $P(A \cup B)$.

**Answer:** 0.7

**Solution:**
**Step:** Recall that for independent events $P(A \cap B) = P(A)\,P(B)$. Independence gives the overlap: $P(A \cap B) = 0.5 \times 0.4 = 0.2$.
**Step:** The addition rule then gives $P(A \cup B) = 0.5 + 0.4 - 0.2 = 0.7$.

---

:: role=check kp=test-independence id=test-independence-lesson-check-3b
? Events $A$ and $B$ are independent, with $P(A) = 0.6$ and $P(B) = 0.3$. Find $P(A \cup B)$.

**Answer:** 0.72

**Solution:**
**Step:** Recall that for independent events $P(A \cap B) = P(A)\,P(B)$. Independence gives the overlap: $P(A \cap B) = 0.6 \times 0.3 = 0.18$.
**Step:** The addition rule then gives $P(A \cup B) = 0.6 + 0.3 - 0.18 = 0.72$.

---

## Example: mutually exclusive is not independent
:: role=example kp=test-independence id=test-independence-sec4

Events $A$ and $B$ are mutually exclusive, with $P(A) = 0.3$ and $P(B) = 0.4$. Find $P(A)P(B) - P(A \cap B)$, and say whether $A$ and $B$ are independent.

**Use what mutually exclusive means.** The events cannot happen together, so $P(A \cap B) = 0$.

**Compute the product.** $P(A)P(B) = 0.3 \times 0.4 = 0.12$.

**Subtract.**

$$P(A)P(B) - P(A \cap B) = 0.12 - 0 = 0.12.$$

**Interpret.** The product is not zero but the overlap is, so the events are **dependent**. This makes sense: if $B$ happens, then $A$ certainly did not, so $P(A \mid B) = 0$, not $0.3$.

Mutually exclusive events with positive probabilities are always dependent. Do not mix up the two ideas.

---

:: role=check kp=test-independence id=test-independence-lesson-check-4
? Events $A$ and $B$ are mutually exclusive, with $P(A) = 0.2$ and $P(B) = 0.5$. Find $P(A)P(B) - P(A \cap B)$.

**Answer:** 0.1

**Solution:**
**Step:** Recall that events are mutually exclusive when $P(A \cap B) = 0$, and independent when $P(A \cap B) = P(A)\,P(B)$. Mutually exclusive events cannot both happen, so $P(A \cap B) = 0$.
**Step:** The product is $0.2 \times 0.5 = 0.1$, so the difference is $0.1 - 0 = 0.1$. It is not zero, so the events are dependent.

---

:: role=check kp=test-independence id=test-independence-lesson-check-4b
? Events $A$ and $B$ are mutually exclusive, with $P(A) = 0.6$ and $P(B) = 0.25$. Find $P(A)P(B) - P(A \cap B)$.

**Answer:** 0.15

**Solution:**
**Step:** Recall that events are mutually exclusive when $P(A \cap B) = 0$, and independent when $P(A \cap B) = P(A)\,P(B)$. Mutually exclusive events cannot both happen, so $P(A \cap B) = 0$.
**Step:** The product is $0.6 \times 0.25 = 0.15$, so the difference is $0.15$. It is not zero, so the events are dependent.

---

## Example: independence for three events
:: role=example kp=test-independence id=test-independence-sec5

Three sensors are tested separately and independently. Each one passes with probability $0.9$. Find the probability that all three pass.

**Name the events.** Let $E_1, E_2, E_3$ be "sensor $1$ passes", "sensor $2$ passes" and "sensor $3$ passes". We want $P(E_1 \cap E_2 \cap E_3)$.

**Multiply.** The events are independent, so the probabilities multiply:

$$P(E_1 \cap E_2 \cap E_3) = 0.9 \times 0.9 \times 0.9 = 0.729.$$

**Check.** Each extra test can only lower the chance that everything passes, and $0.729 < 0.9$.

---

:: role=check kp=test-independence id=test-independence-lesson-check-5
? Three independent tests are each passed with probability $0.8$. Find the probability that all three are passed.

**Answer:** 0.512

**Solution:**
**Step:** Recall that for independent events $P(A_1 \cap A_2 \cap \cdots) = P(A_1)\,P(A_2)\cdots$. The tests are independent, so the probability that all three are passed is the product of the three probabilities.
**Step:** $0.8 \times 0.8 \times 0.8 = 0.64 \times 0.8 = 0.512$.

---

:: role=check kp=test-independence id=test-independence-lesson-check-5b
? Three independent tests are passed with probabilities $0.95$, $0.9$ and $0.8$. Find the probability that all three are passed.

**Answer:** 0.684

**Solution:**
**Step:** Recall that for independent events $P(A_1 \cap A_2 \cap \cdots) = P(A_1)\,P(A_2)\cdots$. The tests are independent, so multiply the three probabilities: $0.95 \times 0.9 \times 0.8$.
**Step:** $0.95 \times 0.9 = 0.855$, and $0.855 \times 0.8 = 0.684$.

---

## Example: drawing with and without replacement
:: role=example kp=test-independence id=test-independence-sec6

A box holds $10$ units, $3$ of them defective. Two units are drawn one after the other **without replacement**. Find the probability that both are defective.

**Are the draws independent?** No. Taking out a defective unit leaves fewer defective units in the box, so the second draw depends on the first. We use the multiplication rule with a conditional probability.

**First draw.** $P(D_1) = \dfrac{3}{10}$.

**Second draw, given the first was defective.** Now $9$ units remain and $2$ are defective, so $P(D_2 \mid D_1) = \dfrac{2}{9}$.

**Multiply.**

$$P(D_1 \cap D_2) = \frac{3}{10} \cdot \frac{2}{9} = \frac{6}{90} = \frac{1}{15}.$$

**Compare.** With replacement the draws would be independent, and the answer would be $\dfrac{3}{10} \cdot \dfrac{3}{10} = 0.09$. That is a little larger than $\dfrac1{15} \approx 0.067$.

---

:: role=check kp=test-independence id=test-independence-lesson-check-6
? A box holds $8$ units, $2$ of them defective. Two units are drawn without replacement. Find the probability that both are defective. Give a fraction.

**Answer:** \frac{1}{28}

**Solution:**
**Step:** Recall the multiplication rule $P(A_1 \cap A_2) = P(A_1)\,P(A_2 \mid A_1)$, which becomes a plain product only for independent draws (with replacement). The first draw is defective with probability $\dfrac{2}{8}$. Then $7$ units remain and $1$ is defective, so the second is defective with probability $\dfrac{1}{7}$.
**Step:** $\dfrac{2}{8} \cdot \dfrac{1}{7} = \dfrac{2}{56} = \dfrac{1}{28}$.

---

:: role=check kp=test-independence id=test-independence-lesson-check-6b
? A tray holds $6$ units, $4$ of them good. Two units are drawn without replacement. Find the probability that both are good. Give a fraction.

**Answer:** \frac{2}{5}

**Solution:**
**Step:** Recall the multiplication rule $P(A_1 \cap A_2) = P(A_1)\,P(A_2 \mid A_1)$, which becomes a plain product only for independent draws (with replacement). The first is good with probability $\dfrac{4}{6}$. Then $5$ units remain and $3$ are good, so the second is good with probability $\dfrac{3}{5}$.
**Step:** $\dfrac{4}{6} \cdot \dfrac{3}{5} = \dfrac{12}{30} = \dfrac{2}{5}$.


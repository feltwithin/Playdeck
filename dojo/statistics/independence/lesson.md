---
topic: independence
title: Independence
order: 150
kps:
  - key: test-independence
    title: Testing and using independence
    prerequisites: [multiplication-and-total-probability/multiplication-rule-probability]
  - key: series-parallel-reliability
    title: Series and parallel system reliability
    prerequisites: [test-independence, probability-axioms/axioms-and-complements]
---

# Lesson: full
:: id=independence-lesson minutes=75 title="Independence"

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

---

## Systems built from independent parts
:: role=tutorial kp=series-parallel-reliability

Engineers use independence to work out how reliable a system is when it is built from parts that can fail on their own. Each component works with some probability, its **reliability**, and we assume components fail independently of each other.

We draw a system as a diagram of boxes between a left end and a right end. The system **works** when there is a path from left to right through working components.

**Series.** Components $A$ and $B$ sit on one path, one after the other. The path works only if **both** work:

![Components A and B in series: the signal passes through A then B](https://posh-nightingale-269.convex.site/dojo/figures/09988aec7438cbee.svg)

$$P(\text{system works}) = P(A)\,P(B).$$

More components in series multiply in the same way, so a long chain is less reliable than any single part in it.

**Parallel.** Components $A$ and $B$ sit on separate paths. The system works if **at least one** works:

![Components A and B in parallel: two separate paths from left to right](https://posh-nightingale-269.convex.site/dojo/figures/65fb47b6644f9667.svg)

It is easier to count how it can fail. The system fails only if **all** components fail, and their failures are independent:

$$P(\text{system works}) = 1 - P(A')\,P(B') = 1 - (1 - P(A))(1 - P(B)).$$

More parallel components make the system more reliable than any single part.

**Mixed systems.** Work from the inside out. Find the reliability of each parallel group first and treat it as one box. Then multiply the boxes that are in series.

---

## Example: a series system
:: role=example kp=series-parallel-reliability id=series-parallel-reliability-sec1

A VS-100 board has three stages in series, with reliabilities $0.9$, $0.95$ and $0.8$. Find the probability that the board works.

![Three components A, B and C in series](https://posh-nightingale-269.convex.site/dojo/figures/5c602c78b4e1c26a.svg)

**Series needs all three.** The board works only if every stage works. The stages are independent, so we multiply.

**Multiply.**

$$0.9 \times 0.95 \times 0.8 = 0.855 \times 0.8 = 0.684.$$

**Check.** The answer must be below the weakest stage, and $0.684 < 0.8$.

---

:: role=check kp=series-parallel-reliability id=series-parallel-reliability-lesson-check-1
? Two components in series have reliabilities $0.99$ and $0.98$. Find the probability that the system works.

**Answer:** 0.9702

**Solution:**
**Step:** Recall that for independent components $R_{\text{series}} = R_1 R_2 \cdots R_n$ and $R_{\text{parallel}} = 1 - (1 - R_1)(1 - R_2)\cdots(1 - R_n)$. In series both components must work, and they are independent, so multiply: $0.99 \times 0.98$.
**Step:** Since $0.99 = 1 - 0.01$, the product is $0.98 - 0.0098 = 0.9702$.

---

:: role=check kp=series-parallel-reliability id=series-parallel-reliability-lesson-check-1b
? Four components in series each have reliability $0.9$. Find the probability that the system works.

![Four components A, B, C and D in series](https://posh-nightingale-269.convex.site/dojo/figures/ac6bbd4e9593f9a3.svg)

**Answer:** 0.6561

**Solution:**
**Step:** Recall that for independent components $R_{\text{series}} = R_1 R_2 \cdots R_n$ and $R_{\text{parallel}} = 1 - (1 - R_1)(1 - R_2)\cdots(1 - R_n)$. In series all four components must work, and they are independent, so multiply: $0.9^4$.
**Step:** Square twice: $0.9^2 = 0.81$, and then $0.81^2 = 0.6561$.

---

## Example: a parallel system
:: role=example kp=series-parallel-reliability id=series-parallel-reliability-sec2

Two backup power supplies are connected in parallel, with reliabilities $0.8$ and $0.7$. Find the probability that the system works.

![Components A and B in parallel: two separate paths from left to right](https://posh-nightingale-269.convex.site/dojo/figures/65fb47b6644f9667.svg)

**Count the failure instead.** The system works unless both supplies fail. The failure probabilities are $1 - 0.8 = 0.2$ and $1 - 0.7 = 0.3$.

**Both fail.** By independence,

$$P(\text{both fail}) = 0.2 \times 0.3 = 0.06.$$

**Take the complement.**

$$P(\text{system works}) = 1 - 0.06 = 0.94.$$

**Check.** The answer is larger than either supply on its own, as parallel redundancy should give.

---

:: role=check kp=series-parallel-reliability id=series-parallel-reliability-lesson-check-2
? Two components in parallel have reliabilities $0.9$ and $0.6$. Find the probability that the system works.

**Answer:** 0.96

**Solution:**
**Step:** Recall that for independent components $R_{\text{series}} = R_1 R_2 \cdots R_n$ and $R_{\text{parallel}} = 1 - (1 - R_1)(1 - R_2)\cdots(1 - R_n)$. The system fails only if both fail, with probability $0.1 \times 0.4 = 0.04$.
**Step:** So the system works with probability $1 - 0.04 = 0.96$.

---

:: role=check kp=series-parallel-reliability id=series-parallel-reliability-lesson-check-2b
? Three components in parallel each have reliability $0.5$. Find the probability that the system works.

![Three components A, B and C in parallel](https://posh-nightingale-269.convex.site/dojo/figures/7c942ec100c65801.svg)

**Answer:** 0.875

**Solution:**
**Step:** Recall that for independent components $R_{\text{parallel}} = 1 - (1 - R_1)(1 - R_2)\cdots(1 - R_n)$. Each fails with probability $0.5$, so all three fail with probability $0.5^3 = 0.125$.
**Step:** The system works with probability $1 - 0.125 = 0.875$.

---

## Example: a series component with a parallel pair
:: role=example kp=series-parallel-reliability id=series-parallel-reliability-sec3

Component $A$ has reliability $0.95$. It is in series with a parallel pair $B$ and $C$, with reliabilities $0.8$ and $0.7$. Find the probability that the system works.

![Component A in series with a parallel pair B and C](https://posh-nightingale-269.convex.site/dojo/figures/581adc01b7786fcc.svg)

**Collapse the parallel pair first.** The pair works unless both fail:

$$P(B \text{ or } C \text{ works}) = 1 - (0.2)(0.3) = 1 - 0.06 = 0.94.$$

**Treat it as one box in series with $A$.** Now the system is two boxes with reliabilities $0.95$ and $0.94$:

$$0.95 \times 0.94 = 0.893.$$

**Check.** The system cannot be more reliable than $A$ alone, and $0.893 < 0.95$.

---

:: role=check kp=series-parallel-reliability id=series-parallel-reliability-lesson-check-3
? Component $A$ with reliability $0.9$ is in series with a parallel pair $B$ and $C$, with reliabilities $0.6$ and $0.5$. Find the probability that the system works.

![Component A in series with a parallel pair B and C](https://posh-nightingale-269.convex.site/dojo/figures/581adc01b7786fcc.svg)

**Answer:** 0.72

**Solution:**
**Step:** Recall that for independent components $R_{\text{series}} = R_1 R_2 \cdots R_n$ and $R_{\text{parallel}} = 1 - (1 - R_1)(1 - R_2)\cdots(1 - R_n)$. The parallel pair works with probability $1 - (0.4)(0.5) = 1 - 0.2 = 0.8$.
**Step:** In series with $A$: $0.9 \times 0.8 = 0.72$.

---

:: role=check kp=series-parallel-reliability id=series-parallel-reliability-lesson-check-3b
? Component $A$ has reliability $0.98$. The parallel pair $B$ and $C$ each have reliability $0.9$. The pair is in series with $A$. Find the probability that the system works.

![Component A in series with a parallel pair B and C](https://posh-nightingale-269.convex.site/dojo/figures/581adc01b7786fcc.svg)

**Answer:** 0.9702

**Solution:**
**Step:** Recall that for independent components $R_{\text{series}} = R_1 R_2 \cdots R_n$ and $R_{\text{parallel}} = 1 - (1 - R_1)(1 - R_2)\cdots(1 - R_n)$. The parallel pair works with probability $1 - (0.1)(0.1) = 0.99$.
**Step:** In series with $A$: $0.98 \times 0.99 = 0.9702$.

---

## Example: a parallel pair followed by a component
:: role=example kp=series-parallel-reliability id=series-parallel-reliability-sec4

A parallel pair $A$ and $B$, with reliabilities $0.9$ and $0.8$, is in series with component $C$ of reliability $0.95$. Find the probability that the system works.

![A parallel pair A and B in series with component C](https://posh-nightingale-269.convex.site/dojo/figures/f65093ccaacf2ef2.svg)

**Collapse the pair.**

$$P(A \text{ or } B \text{ works}) = 1 - (0.1)(0.2) = 0.98.$$

**Multiply by $C$.**

$$0.98 \times 0.95 = 0.931.$$

**Check.** The answer is below $C$'s reliability of $0.95$, as it must be for a part in series.

---

:: role=check kp=series-parallel-reliability id=series-parallel-reliability-lesson-check-4
? A parallel pair $A$ and $B$, with reliabilities $0.7$ and $0.6$, is in series with component $C$ of reliability $0.9$. Find the probability that the system works.

![A parallel pair A and B in series with component C](https://posh-nightingale-269.convex.site/dojo/figures/f65093ccaacf2ef2.svg)

**Answer:** 0.792

**Solution:**
**Step:** Recall that for independent components $R_{\text{series}} = R_1 R_2 \cdots R_n$ and $R_{\text{parallel}} = 1 - (1 - R_1)(1 - R_2)\cdots(1 - R_n)$. The pair works with probability $1 - (0.3)(0.4) = 1 - 0.12 = 0.88$.
**Step:** In series with $C$: $0.88 \times 0.9 = 0.792$.

---

:: role=check kp=series-parallel-reliability id=series-parallel-reliability-lesson-check-4b
? A parallel pair $A$ and $B$, each with reliability $0.5$, is in series with component $C$ of reliability $0.8$. Find the probability that the system works.

![A parallel pair A and B in series with component C](https://posh-nightingale-269.convex.site/dojo/figures/f65093ccaacf2ef2.svg)

**Answer:** 0.6

**Solution:**
**Step:** Recall that for independent components $R_{\text{series}} = R_1 R_2 \cdots R_n$ and $R_{\text{parallel}} = 1 - (1 - R_1)(1 - R_2)\cdots(1 - R_n)$. The pair works with probability $1 - (0.5)(0.5) = 0.75$.
**Step:** In series with $C$: $0.75 \times 0.8 = 0.6$.

---

## Example: how many parallel components are needed
:: role=example kp=series-parallel-reliability id=series-parallel-reliability-sec5

Identical components each have reliability $0.9$. How many must be placed in parallel so that the system works with probability at least $0.999$?

**Write the failure.** With $n$ components, the system fails only if all fail:

$$P(\text{fails}) = (0.1)^n.$$

**Set the target.** We need $P(\text{works}) = 1 - (0.1)^n \geq 0.999$, which means $(0.1)^n \leq 0.001$.

**Try values of $n$.** With $n = 2$, $(0.1)^2 = 0.01$, too large. With $n = 3$, $(0.1)^3 = 0.001$, which meets the target.

So $n = 3$ components are needed.

---

:: role=check kp=series-parallel-reliability id=series-parallel-reliability-lesson-check-5
? Identical components each have reliability $0.8$. How many must be placed in parallel so that the system works with probability at least $0.99$?

**Answer:** 3

**Solution:**
**Step:** Recall the reliability of $n$ identical independent components, each with reliability $r$: $R_{\text{series}} = r^n$ and $R_{\text{parallel}} = 1 - (1 - r)^n$. The system fails with probability $(0.2)^n$, and we need $(0.2)^n \leq 0.01$.
**Step:** $(0.2)^2 = 0.04$ is too large, and $(0.2)^3 = 0.008 \leq 0.01$ works. So $n = 3$.

---

:: role=check kp=series-parallel-reliability id=series-parallel-reliability-lesson-check-5b
? Identical components each have reliability $0.7$. How many must be placed in parallel so that the system works with probability at least $0.999$?

**Answer:** 6

**Solution:**
**Step:** Recall the reliability of $n$ identical independent components, each with reliability $r$: $R_{\text{series}} = r^n$ and $R_{\text{parallel}} = 1 - (1 - r)^n$. The system fails with probability $(0.3)^n$, and we need $(0.3)^n \leq 0.001$.
**Step:** $(0.3)^5 = 0.00243$ is still too large, and $(0.3)^6 = 0.000729 \leq 0.001$ works. So $n = 6$.

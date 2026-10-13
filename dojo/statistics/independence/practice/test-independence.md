:: id=test-independence-01 kp=test-independence d=1 section=test-independence-sec1
? Events $A$ and $B$ are independent, with $P(A) = 0.5$ and $P(B) = 0.2$. Find $P(A \cap B)$.

**Answer:** 0.1

**Solution:**
**Step:** Independent events satisfy the product rule, so the probability of both is $P(A \cap B) = P(A)\,P(B)$.
**Step:** Substitute the two given probabilities: $P(A \cap B) = 0.5 \times 0.2$.
**Step:** Multiply to get $0.1$. The result is below both $P(A)$ and $P(B)$, as an overlap must be.

---

:: id=test-independence-02 kp=test-independence d=1 section=test-independence-sec1
? Events $A$ and $B$ are independent, with $P(A) = 0.4$ and $P(B) = 0.25$. Find $P(A \cap B)$.

**Answer:** 0.1

**Solution:**
**Step:** Independence means the chance of both is the product of the separate chances: $P(A \cap B) = P(A)\,P(B)$.
**Step:** Substitute the given values: $0.4 \times 0.25$.
**Step:** $0.4 \times 0.25 = 0.1$, which is smaller than each of the two probabilities, so it is a sensible overlap.

---

:: id=test-independence-03 kp=test-independence d=1 section=test-independence-sec2
? Events $A$ and $B$ are independent, with $P(A) = 0.3$ and $P(B) = 0.9$. Find $P(A \mid B)$.

**Answer:** 0.3

**Solution:**
**Step:** Recall the definition. Events $A$ and $B$ are **independent** when
$$P(A \mid B) = P(A) \quad\Longleftrightarrow\quad P(A \cap B) = P(A)\,P(B).$$
**Step:** Independent means that knowing $B$ has happened does not change the chance of $A$.
**Step:** In symbols this is the definition $P(A \mid B) = P(A)$, so we can read the answer straight from the given $P(A)$.
**Step:** The conditional probability is $0.3$. The value $P(B) = 0.9$ is not needed here.

---

:: id=test-independence-04 kp=test-independence d=1 section=test-independence-sec1
? Events $A$ and $B$ have $P(A) = 0.5$, $P(B) = 0.6$ and $P(A \cap B) = 0.3$. Which statement is correct?

1. Independent, since $P(A)P(B) = 0.3 = P(A \cap B)$
2. Dependent, since $P(A)P(B) = 0.3 \neq 0.5$
3. Dependent, since $P(A) + P(B) \neq 1$
4. Independent, since $P(A) < P(B)$
5. Dependent, since $P(A \cap B) \neq 0$

**Correct:** 1

**Solution:**
**Step:** The test for independence is to compare $P(A \cap B)$ with the product $P(A)P(B)$.
**Step:** The product is $0.5 \times 0.6 = 0.3$, which equals the given overlap $P(A \cap B) = 0.3$. So the events are independent.
**Step:** The other options give reasons that are not part of the test. For independent events the overlap is usually not zero, so option 5 is wrong.

---

:: id=test-independence-05 kp=test-independence d=1 section=test-independence-sec1
? A fair coin is tossed twice. Let $H_1$ be "heads on the first toss" and $H_2$ be "heads on the second toss". Which statement is correct?

1. $H_1$ and $H_2$ are dependent, since both are about heads
2. $H_1$ and $H_2$ are independent, since the first toss does not change the second
3. $H_1$ and $H_2$ are dependent, since the coin has two sides
4. $H_1$ and $H_2$ are independent, since $P(H_1) = P(H_2)$
5. $H_1$ and $H_2$ are mutually exclusive

**Correct:** 2

**Solution:**
**Step:** Recall the definition. Events $A$ and $B$ are **independent** when
$$P(A \mid B) = P(A) \quad\Longleftrightarrow\quad P(A \cap B) = P(A)\,P(B).$$
**Step:** The coin has no memory. Whatever happens on the first toss, the chance of heads on the second toss stays $\dfrac12$, so $P(H_2 \mid H_1) = P(H_2)$.
**Step:** That is the definition of independent events, which is option 2.
**Step:** Equal probabilities, option 4, are not the reason. Both heads can happen together, so the events are not mutually exclusive either.

---

:: id=test-independence-06 kp=test-independence d=1 section=test-independence-sec5
? A fair die is rolled twice. What is the probability of a $6$ on the first roll and a $6$ on the second? Give a fraction.

**Answer:** \frac{1}{36}

**Solution:**
**Step:** Recall the definition. Events $A$ and $B$ are **independent** when
$$P(A \mid B) = P(A) \quad\Longleftrightarrow\quad P(A \cap B) = P(A)\,P(B).$$
**Step:** The two rolls do not affect each other, so the events are independent and their probabilities multiply.
**Step:** Each roll shows a $6$ with probability $\dfrac16$.
**Step:** Multiply: $\dfrac16 \cdot \dfrac16 = \dfrac1{36}$. This agrees with counting, since one of the $36$ equally likely pairs is $(6, 6)$.

---

:: id=test-independence-07 kp=test-independence d=2 section=test-independence-sec6
? A box holds good and defective units. Consider two ways of drawing two units.

Scenario 1: draw one, put it back, then draw again. Let $G_1$ and $G_2$ be "the first is good" and "the second is good".
Scenario 2: draw one and set it aside, then draw again. Let $F_1$ and $F_2$ be "the first is good" and "the second is good".

Which of these statements are true?

I. $G_1$ and $G_2$ are independent
II. $F_1$ and $F_2$ are independent
III. $F_1$ and $F_2$ are dependent

1. I only
2. I and II only
3. I and III only
4. II only
5. III only

**Correct:** 3

**Solution:**
**Step:** Recall the definition. Events $A$ and $B$ are **independent** when
$$P(A \mid B) = P(A) \quad\Longleftrightarrow\quad P(A \cap B) = P(A)\,P(B).$$
Draws with replacement leave the box unchanged, so they are independent; draws without replacement change it, so they are not.
**Step:** In scenario 1 the unit goes back, so the box is the same for the second draw. $G_1$ and $G_2$ are independent, which makes statement I true.
**Step:** In scenario 2 the box changes after the first draw, so the chance of a good unit on the second draw depends on what was removed.
**Step:** So $F_1$ and $F_2$ are dependent. Statement II is false and statement III is true.
**Step:** The true statements are I and III, which is option 3.

---

:: id=test-independence-08 kp=test-independence d=2 section=test-independence-sec1
? Events $A$ and $B$ have $P(A) = 0.4$, $P(B) = 0.5$ and $P(A \cap B) = 0.2$. Fill in the test.

**Template:** $P(A)\,P(B) = \blank{0.4} \times \blank{0.5} = \blank{0.2}$

**Solution:**
**Step:** The test compares $P(A \cap B)$ with the product $P(A)\,P(B)$, so we first write the product with its two factors.
**Step:** The first factor is $P(A) = 0.4$ and the second is $P(B) = 0.5$.
**Step:** The product is $0.4 \times 0.5 = 0.2$. It equals $P(A \cap B)$, so the events are independent.

---

:: id=test-independence-09 kp=test-independence d=2 section=test-independence-sec3
? Events $A$ and $B$ are independent, with $P(A) = 0.8$ and $P(B) = 0.5$. Find $P(A \cup B)$.

**Answer:** 0.9

**Solution:**
**Step:** The addition rule needs the overlap: $P(A \cup B) = P(A) + P(B) - P(A \cap B)$.
**Step:** Independence gives the overlap as a product: $P(A \cap B) = 0.8 \times 0.5 = 0.4$.
**Step:** Substitute: $P(A \cup B) = 0.8 + 0.5 - 0.4 = 0.9$.

---

:: id=test-independence-10 kp=test-independence d=2 section=test-independence-sec5
? A VS-100 sensor fails the heat test with probability $0.2$. A second sensor, tested separately, fails with probability $0.2$. Find the probability that both fail.

**Answer:** 0.04

**Solution:**
**Step:** Recall the definition. Events $A$ and $B$ are **independent** when
$$P(A \mid B) = P(A) \quad\Longleftrightarrow\quad P(A \cap B) = P(A)\,P(B).$$
**Step:** The sensors are tested separately, so one failing tells us nothing about the other. The two failures are independent.
**Step:** For independent events the probability of both is the product of the two probabilities.
**Step:** $0.2 \times 0.2 = 0.04$, so both fail only $4\%$ of the time.

---

:: id=test-independence-11 kp=test-independence d=2 section=test-independence-sec4
? Events $A$ and $B$ are mutually exclusive, with $P(A) = 0.3$ and $P(B) = 0.5$. Which statement is correct?

1. Independent, since they cannot affect each other
2. Independent, since $P(A \cap B) = 0$
3. Dependent, since $P(A \cap B) = 0$ but $P(A)P(B) = 0.15$
4. Dependent, since $P(A) + P(B) < 1$
5. Independent, since $P(A \cup B) = 0.8$

**Correct:** 3

**Solution:**
**Step:** Recall two definitions. Events are **mutually exclusive** when $P(A \cap B) = 0$, and **independent** when
$$P(A \cap B) = P(A)\,P(B).$$
**Step:** Mutually exclusive events cannot both happen, so $P(A \cap B) = 0$.
**Step:** The product is $0.3 \times 0.5 = 0.15$, which is not $0$. The test fails, so the events are dependent.
**Step:** Intuitively, if $B$ happens then $A$ certainly did not, so $P(A \mid B) = 0$ and not $0.3$. That is option 3.

---

:: id=test-independence-12 kp=test-independence d=2 section=test-independence-sec2
? Events $A$ and $B$ have $P(B) = 0.4$ and $P(A \cap B) = 0.12$. Find $P(A \mid B)$.

**Answer:** 0.3

**Solution:**
**Step:** Knowing $B$ has happened, the new sample space is $B$, so $P(A \mid B) = \dfrac{P(A \cap B)}{P(B)}$.
**Step:** Substitute the two given values: $\dfrac{0.12}{0.4}$.
**Step:** Dividing gives $0.3$. This is a share of $B$, so it lies between $0$ and $1$.

---

:: id=test-independence-13 kp=test-independence d=2 section=test-independence-sec5
? Two sensors are tested independently. The first fails with probability $0.05$ and the second with probability $0.1$. Find the probability that both fail.

**Answer:** 0.005

**Solution:**
**Step:** Recall that for independent events the probability of both is the product:
$$P(A \cap B) = P(A)\,P(B).$$
**Step:** The tests are independent, so the chance that both sensors fail is the product of the two failure probabilities.
**Step:** Write the product: $0.05 \times 0.1$.
**Step:** $5 \times 1 = 5$ and the decimal places add up to three, so the product is $0.005$.

---

:: id=test-independence-14 kp=test-independence d=2 section=test-independence-sec3
? Events $A$ and $B$ are independent, with $P(A) = 0.6$ and $P(B) = 0.5$. Find the probability that neither event happens, $P(A' \cap B')$.

**Answer:** 0.2

**Solution:**
**Step:** Recall that independent events satisfy $P(A \cap B) = P(A)\,P(B)$, and that their complements are independent too:
$$P(A' \cap B') = P(A')\,P(B'), \qquad P(A') = 1 - P(A).$$
**Step:** If $A$ and $B$ are independent, so are their complements. The chance of missing $A$ is $1 - 0.6 = 0.4$, and of missing $B$ is $1 - 0.5 = 0.5$.
**Step:** Multiply the two complements: $P(A' \cap B') = 0.4 \times 0.5 = 0.2$.
**Step:** Check with the addition rule: $P(A \cup B) = 0.6 + 0.5 - 0.3 = 0.8$, and $1 - 0.8 = 0.2$, which agrees.

---

:: id=test-independence-15 kp=test-independence d=2 section=test-independence-sec1
? Events $A$ and $B$ are independent, with $P(A) = 0.4$ and $P(A \cap B) = 0.12$. Find $P(B)$.

**Answer:** 0.3

**Solution:**
**Step:** Independence means $P(A \cap B) = P(A)\,P(B)$, so $0.12 = 0.4 \times P(B)$.
**Step:** To isolate $P(B)$, divide both sides of the equation by $P(A) = 0.4$.
**Step:** $P(B) = \dfrac{0.12}{0.4} = 0.3$. As a check, $0.4 \times 0.3 = 0.12$, which matches the given overlap.

---

:: id=test-independence-16 kp=test-independence d=2 section=test-independence-sec3
? Events $A$ and $B$ have $P(A) = 0.35$, $P(B) = 0.4$ and $P(A \cup B) = 0.61$. Which statement is correct?

1. Independent, since $P(A \cap B) = 0.14 = P(A)P(B)$
2. Dependent, since $P(A \cap B) = 0.14 \neq 0.4$
3. Independent, since $P(A \cup B) < 1$
4. Dependent, since $P(A \cap B) = 0.61 - 0.75$
5. Dependent, since $P(A)P(B) = 0.75$

**Correct:** 1

**Solution:**
**Step:** Recall the addition rule, solved for the overlap, and the test for independence:
$$P(A \cap B) = P(A) + P(B) - P(A \cup B), \qquad \text{independent} \iff P(A \cap B) = P(A)\,P(B).$$
**Step:** The overlap is not given, so find it with the addition rule: $P(A \cap B) = P(A) + P(B) - P(A \cup B) = 0.35 + 0.4 - 0.61 = 0.14$.
**Step:** The product is $0.35 \times 0.4 = 0.14$.
**Step:** The product matches the overlap, so the events are independent. That is option 1.

---

:: id=test-independence-17 kp=test-independence d=2 section=test-independence-sec2
? Events $A$ and $B$ have $P(A) = 0.5$, $P(B) = 0.5$ and $P(A \cap B) = 0.3$. Find $P(A \mid B)$.

**Answer:** 0.6

**Solution:**
**Step:** Dividing the overlap by the probability of the condition gives $P(A \mid B) = \dfrac{P(A \cap B)}{P(B)}$.
**Step:** Substitute: $\dfrac{0.3}{0.5} = 0.6$.
**Step:** This is larger than $P(A) = 0.5$, so knowing $B$ makes $A$ more likely. The events are dependent.

---

:: id=test-independence-18 kp=test-independence d=2 section=test-independence-sec5
? Four independent inspections each pass a unit with probability $0.9$. Find the probability that a unit passes all four.

**Answer:** 0.6561

**Solution:**
**Step:** Recall that for independent events the probability that all happen is the product:
$$P(A_1 \cap A_2 \cap \cdots \cap A_n) = P(A_1)\,P(A_2)\cdots P(A_n).$$
**Step:** The inspections are independent, so the chance of passing all four is the product of the four probabilities, $0.9^4$.
**Step:** Square first: $0.9^2 = 0.81$.
**Step:** Square again: $0.81^2 = 0.6561$. Each extra inspection lowers the chance that everything passes.

---

:: id=test-independence-19 kp=test-independence d=3 section=test-independence-sec3
? Events $A$ and $B$ are independent, with $P(A) = 0.7$ and $P(A \cup B) = 0.82$. Find $P(B)$.

**Answer:** 0.4

**Solution:**
**Step:** Write the addition rule with the overlap as a product: $0.82 = 0.7 + P(B) - 0.7\,P(B)$.
**Step:** Collect the $P(B)$ terms: $0.82 = 0.7 + 0.3\,P(B)$, so $0.3\,P(B) = 0.12$.
**Step:** Divide both sides by $0.3$ to get $P(B) = \dfrac{0.12}{0.3} = 0.4$.
**Step:** As a check, the overlap is $0.7 \times 0.4 = 0.28$, and then $0.7 + 0.4 - 0.28 = 0.82$, which matches.

---

:: id=test-independence-20 kp=test-independence d=3 section=test-independence-sec5
? Three components are tested independently and pass with probabilities $0.9$, $0.8$ and $0.7$. Find the probability that at least one fails.

**Answer:** 0.496

**Solution:**
**Step:** Recall the complement rule, and the product rule for independent events:
$$P(\text{at least one}) = 1 - P(\text{none}), \qquad P(\text{all pass}) = P(A_1)\,P(A_2)\,P(A_3).$$
**Step:** "At least one fails" is the complement of "all three pass", and the complement is easier to compute.
**Step:** The tests are independent, so all three pass with probability $0.9 \times 0.8 \times 0.7$.
**Step:** $0.9 \times 0.8 = 0.72$, and $0.72 \times 0.7 = 0.504$.
**Step:** Subtract from $1$: $P(\text{at least one fails}) = 1 - 0.504 = 0.496$.

---

:: id=test-independence-21 kp=test-independence d=3 section=test-independence-sec3
? Events $A$ and $B$ are independent, with $P(A) = 0.3$ and $P(B) = 0.5$. Find the probability that exactly one of the two events happens.

**Answer:** 0.5

**Solution:**
**Step:** Recall the product rule for independent events, which also holds for complements:
$$P(A \cap B') = P(A)\,P(B'), \qquad P(A' \cap B) = P(A')\,P(B), \qquad P(B') = 1 - P(B).$$
**Step:** Exactly one happens in two ways: $A$ happens and $B$ does not, or $B$ happens and $A$ does not. These two ways cannot overlap, so we can add them.
**Step:** Complements of independent events stay independent, so $P(A \cap B') = 0.3 \times 0.5 = 0.15$.
**Step:** In the same way $P(A' \cap B) = 0.7 \times 0.5 = 0.35$.
**Step:** Add: $0.15 + 0.35 = 0.5$.

---

:: id=test-independence-22 kp=test-independence d=3 section=test-independence-sec2
? A plant makes $200$ units on two lines. Line $1$ makes $120$ units, of which $12$ are defective. Line $2$ makes $80$ units, of which $8$ are defective. One unit is chosen at random. Let $L$ be "from line $1$" and $D$ be "defective". Which statement is correct?

1. Dependent, since line $1$ has more defective units
2. Dependent, since $P(D \mid L) = 0.1$ but $P(D) = 0.2$
3. Independent, since $P(D \mid L) = 0.1 = P(D)$
4. Independent, since the lines are different
5. Dependent, since $P(L) \neq P(D)$

**Correct:** 3

**Solution:**
**Step:** Recall the test for independence. Events $A$ and $B$ are independent exactly when
$$P(A \cap B) = P(A)\,P(B),$$
so we compare the overlap with the product of the single probabilities.
**Step:** Find the overall defect rate. Together the lines have $12 + 8 = 20$ defective units out of $200$, so $P(D) = 0.1$.
**Step:** Find the defect rate inside line $1$: $P(D \mid L) = \dfrac{12}{120} = 0.1$.
**Step:** The two numbers are equal, so knowing the line does not change the defect rate. The events are independent.
**Step:** Line $1$ having more defective units is only because it makes more units. That is option 3.

---

:: id=test-independence-23 kp=test-independence d=3 section=test-independence-sec1
? Of $100$ units, $40$ fail the heat test ($A$), $50$ fail the vibration test ($B$) and $30$ fail both. A unit is chosen at random. Find $P(A \cap B) - P(A)P(B)$.

**Answer:** 0.1

**Solution:**
**Step:** Recall the test for independence. Events $A$ and $B$ are independent exactly when
$$P(A \cap B) = P(A)\,P(B),$$
so we compare the overlap with the product of the single probabilities.
**Step:** Turn the counts into probabilities: $P(A) = \dfrac{40}{100} = 0.4$ and $P(B) = \dfrac{50}{100} = 0.5$.
**Step:** The overlap is $P(A \cap B) = \dfrac{30}{100} = 0.3$.
**Step:** The product is $0.4 \times 0.5 = 0.2$, so the difference is $0.3 - 0.2 = 0.1$.
**Step:** The difference is not zero, so the events are dependent. They fail together more often than independence would predict.

---

:: id=test-independence-24 kp=test-independence d=3 section=test-independence-sec3
? Events $A$ and $B$ are independent, with $P(A) = 0.3$ and $P(B) = 0.6$. Fill in the overlap and the union.

**Template:** $P(A \cap B) = \blank{0.18}$ and $P(A \cup B) = 0.3 + 0.6 - \blank{0.18} = \blank{0.72}$

**Solution:**
**Step:** Recall that for independent events the overlap is the product of the single probabilities, and then the addition rule applies:
$$P(A \cap B) = P(A)\,P(B), \qquad P(A \cup B) = P(A) + P(B) - P(A \cap B).$$
**Step:** Independence gives the overlap as the product of the two probabilities, $0.3 \times 0.6$.
**Step:** That product is $0.18$, which goes in the first blank, since $3 \times 6 = 18$ with two decimal places.
**Step:** The addition rule subtracts this overlap once, so the same $0.18$ goes in the second blank.
**Step:** The union is $0.3 + 0.6 - 0.18 = 0.9 - 0.18 = 0.72$, which fills the last blank.

---

:: id=test-independence-25 kp=test-independence d=3 section=test-independence-sec6
? Two cards are dealt from a standard $52$-card deck one after the other, without replacement. What is the probability that both are aces? Give a fraction in lowest terms.

**Answer:** \frac{1}{221}

**Solution:**
**Step:** Recall the multiplication rule, which reduces to a plain product only when the draws are independent:
$$P(A_1 \cap A_2) = P(A_1)\,P(A_2 \mid A_1), \qquad P(A_1 \cap A_2) = P(A_1)\,P(A_2) \text{ if independent}.$$
**Step:** The first card is an ace with probability $\dfrac{4}{52}$.
**Step:** The draws are dependent. With one ace gone, $3$ aces remain among $51$ cards, so $P(\text{second ace} \mid \text{first ace}) = \dfrac{3}{51}$.
**Step:** Multiply with the multiplication rule: $\dfrac{4}{52} \cdot \dfrac{3}{51} = \dfrac{12}{2652}$.
**Step:** Divide top and bottom by $12$ to get $\dfrac{1}{221}$.

---

:: id=test-independence-26 kp=test-independence d=3 section=test-independence-sec6
? Two cards are drawn from a standard $52$-card deck, **with** replacement. What is the probability that both are aces? Give a fraction in lowest terms.

**Answer:** \frac{1}{169}

**Solution:**
**Step:** Recall the multiplication rule, which reduces to a plain product only when the draws are independent:
$$P(A_1 \cap A_2) = P(A_1)\,P(A_2 \mid A_1), \qquad P(A_1 \cap A_2) = P(A_1)\,P(A_2) \text{ if independent}.$$
**Step:** With replacement the deck is the same for both draws, so the draws are independent and the probabilities multiply.
**Step:** Each draw is an ace with probability $\dfrac{4}{52} = \dfrac{1}{13}$.
**Step:** Multiply: $\dfrac{1}{13} \cdot \dfrac{1}{13} = \dfrac{1}{169}$.
**Step:** This is a little larger than the $\dfrac1{221}$ we get without replacement, because the aces are not used up.

---

:: id=test-independence-27 kp=test-independence d=3 section=test-independence-sec1
? A fair die is rolled once. Let $A$ be "the number is even" and $B$ be "the number is at most $4$". Which statement is correct?

1. Dependent, since $P(A \cap B) = \dfrac13$ but $P(A)P(B) = \dfrac12$
2. Independent, since $P(A \cap B) = \dfrac13 = P(A)P(B)$
3. Independent, since $A$ and $B$ are mutually exclusive
4. Dependent, since $A$ and $B$ share the outcomes $2$ and $4$
5. Independent, since $P(A) = P(B)$

**Correct:** 2

**Solution:**
**Step:** Recall the test for independence, and the equally-likely rule for each probability:
$$\text{independent} \iff P(A \cap B) = P(A)\,P(B), \qquad P(E) = \frac{n(E)}{n(S)}.$$
**Step:** Count the outcomes of each event: $A = \{2, 4, 6\}$ and $B = \{1, 2, 3, 4\}$, so $P(A) = \dfrac36 = \dfrac12$ and $P(B) = \dfrac46 = \dfrac23$.
**Step:** The outcomes in both are $2$ and $4$, so $P(A \cap B) = \dfrac26 = \dfrac13$.
**Step:** The product is $\dfrac12 \cdot \dfrac23 = \dfrac13$, which matches the overlap. The events are independent.
**Step:** Sharing outcomes is not the same as being dependent, so option 4 is wrong.

---

:: id=test-independence-28 kp=test-independence d=3 section=test-independence-sec1
? Events $A$ and $B$ are independent, with $P(A) = 0.2$ and $P(A \cap B) = 0.06$. Find $P(B')$.

**Answer:** 0.7

**Solution:**
**Step:** Independence gives $P(A \cap B) = P(A)\,P(B)$, so $0.06 = 0.2 \times P(B)$.
**Step:** Divide both sides by $0.2$ to find $P(B) = \dfrac{0.06}{0.2} = 0.3$.
**Step:** The question asks for the complement of $B$, so the next move is to subtract from $1$.
**Step:** $P(B') = 1 - 0.3 = 0.7$. The two parts add up to $1$, as a probability and its complement must.

---

:: id=test-independence-29 kp=test-independence d=4 section=test-independence-sec5
? Four independent tests each flag a good unit by mistake (a false alarm) with probability $0.1$. Find the probability that a good unit is flagged by at least one test. Round to $4$ decimal places.

**Answer:** 0.3439

**Solution:**
**Step:** Recall the complement rule, and the product rule for independent events:
$$P(\text{at least one}) = 1 - P(\text{none}), \qquad P(\text{none}) = P(A_1')\,P(A_2')\cdots.$$
**Step:** "At least one" is the complement of "none", so we first find the chance that no test flags the unit.
**Step:** Each test stays quiet with probability $1 - 0.1 = 0.9$.
**Step:** By independence, no test flags it with probability $0.9^4 = 0.81^2 = 0.6561$.
**Step:** So $P(\text{at least one flag}) = 1 - 0.6561 = 0.3439$, about one good unit in three.

---

:: id=test-independence-30 kp=test-independence d=4 section=test-independence-sec3
? Events $A$ and $B$ have $P(A) = 0.5$ and $P(B) = 0.4$. What value of $P(A \cup B)$ would make them independent?

**Answer:** 0.7

**Solution:**
**Step:** Recall the test for independence:
$$\text{independent} \iff P(A \cap B) = P(A)\,P(B).$$
**Step:** If the events were independent, the overlap would be the product of the two probabilities.
**Step:** That overlap is $P(A \cap B) = 0.5 \times 0.4 = 0.2$.
**Step:** The addition rule gives the union from the overlap: $P(A \cup B) = P(A) + P(B) - P(A \cap B)$.
**Step:** Substitute the values: $0.5 + 0.4 - 0.2 = 0.7$. Only this value of the union makes the pair independent.

---

:: id=test-independence-31 kp=test-independence d=4 section=test-independence-sec3
? Events $A$ and $B$ are independent, with $P(A) = 0.4$ and $P(A \cup B) = 0.64$. Find $P(B)$.

**Answer:** 0.4

**Solution:**
**Step:** Write the addition rule with the overlap as a product, because the events are independent: $0.64 = 0.4 + P(B) - 0.4\,P(B)$.
**Step:** Combine the two $P(B)$ terms, since $P(B) - 0.4\,P(B) = 0.6\,P(B)$. The equation becomes $0.64 = 0.4 + 0.6\,P(B)$.
**Step:** Subtract $0.4$ from both sides: $0.6\,P(B) = 0.24$.
**Step:** Divide both sides by $0.6$ to get $P(B) = 0.4$. Check: $0.4 + 0.4 - 0.16 = 0.64$.

---

:: id=test-independence-32 kp=test-independence d=4 section=test-independence-sec4
? Events $A$ and $B$ are independent, with $P(A) > 0$ and $P(B) > 0$. Which statement must be true?

1. $A$ and $B$ are mutually exclusive
2. $P(A \cap B) > 0$
3. $P(A \cup B) = P(A) + P(B)$
4. $P(A \mid B) = P(B \mid A)$
5. $A \subseteq B$

**Correct:** 2

**Solution:**
**Step:** Independence gives $P(A \cap B) = P(A)P(B)$. Both factors are positive, so the product is positive. That is option 2.
**Step:** Mutually exclusive events with positive probabilities are dependent, so option 1 is false.
**Step:** Option 3 needs $P(A \cap B) = 0$, so it is false too. Option 4 would say $P(A) = P(B)$, which need not hold.
**Step:** Option 5 is false because $P(A \mid B) = P(A)$ can be less than $1$, while $A \subseteq B$ would give $P(A \mid B) = 1$.

---

:: id=test-independence-33 kp=test-independence d=4 section=test-independence-sec5
? Events $A$, $B$ and $C$ are independent, with $P(A) = 0.5$, $P(B) = 0.4$ and $P(C) = 0.2$. Find the probability that $A$ and $B$ happen but $C$ does not, $P(A \cap B \cap C')$.

**Answer:** 0.16

**Solution:**
**Step:** Recall that complements of independent events are independent, and the product rule:
$$P(A \cap B' \cap C) = P(A)\,P(B')\,P(C), \qquad P(B') = 1 - P(B).$$
**Step:** The complement of an independent event stays independent of the others, so we can multiply the three probabilities.
**Step:** The chance that $C$ does not happen is $P(C') = 1 - 0.2 = 0.8$.
**Step:** Multiply the first two factors, for $A$ and $B$: $0.5 \times 0.4 = 0.2$.
**Step:** Then multiply by the factor for $C'$: $0.2 \times 0.8 = 0.16$.

---

:: id=test-independence-34 kp=test-independence d=4 section=test-independence-sec2
? Event $B$ has $P(B) = 0.3$. We know $P(A \mid B) = 0.4$ and $P(A \mid B') = 0.4$. Find $P(A)$.

**Answer:** 0.4

**Solution:**
**Step:** Split $A$ over $B$ and $B'$ with the total probability rule: $P(A) = P(B)P(A \mid B) + P(B')P(A \mid B')$.
**Step:** The complement has $P(B') = 1 - 0.3 = 0.7$.
**Step:** Substitute: $P(A) = 0.3 \times 0.4 + 0.7 \times 0.4 = 0.12 + 0.28 = 0.4$.
**Step:** The conditional probability is the same whether or not $B$ happened, and it equals $P(A)$, so $A$ and $B$ are independent.

---

:: id=test-independence-35 kp=test-independence d=5 section=test-independence-sec6
? A box holds $10$ units, $4$ of them defective. Three units are drawn one after the other without replacement. Find the probability that all three are defective. Give a fraction in lowest terms.

**Answer:** \frac{1}{30}

**Solution:**
**Step:** The draws are dependent, so we chain conditional probabilities with the multiplication rule: $P(D_1)\,P(D_2 \mid D_1)\,P(D_3 \mid D_1 \cap D_2)$.
**Step:** The first is defective with probability $\dfrac{4}{10}$. Then $3$ defective units remain among $9$, so the second is defective with probability $\dfrac{3}{9}$.
**Step:** Then $2$ defective units remain among $8$, so the third is defective with probability $\dfrac{2}{8}$.
**Step:** Multiply the three: $\dfrac{4}{10} \cdot \dfrac{3}{9} \cdot \dfrac{2}{8} = \dfrac{24}{720}$.
**Step:** Divide top and bottom by $24$ to get $\dfrac{1}{30}$.

---

:: id=test-independence-36 kp=test-independence d=5 section=test-independence-sec3
? Events $A$ and $B$ are independent, with $P(A) = 0.7$ and $P(A' \cap B') = 0.12$. Find $P(B)$.

**Answer:** 0.6

**Solution:**
**Step:** If $A$ and $B$ are independent, so are $A'$ and $B'$, so $P(A' \cap B') = P(A')\,P(B')$.
**Step:** The complement of $A$ has probability $P(A') = 1 - 0.7 = 0.3$, which gives one factor of the product.
**Step:** Then $0.12 = 0.3 \times P(B')$, so $P(B') = \dfrac{0.12}{0.3} = 0.4$.
**Step:** The question asks for $B$ itself, so take the complement once more.
**Step:** $P(B) = 1 - P(B') = 1 - 0.4 = 0.6$.
**Step:** Check: $P(A' \cap B') = 0.3 \times 0.4 = 0.12$, which matches the given value.

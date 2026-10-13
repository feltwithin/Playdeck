:: id=conditional-probability-01 kp=conditional-probability d=1 section=conditional-probability-sec1
? The diagram shows the probabilities of the four regions of two events $A$ and $B$. Find $P(A \mid B)$.

![Venn diagram of A and B: 0.25 only in the first circle, 0.15 in the overlap, 0.1 only in the second circle, 0.5 outside both](https://posh-nightingale-269.convex.site/dojo/figures/61141f0d5af81094.svg)

**Answer:** 0.6

**Solution:**
**Step:** Recall the definition of conditional probability:
$$P(A \mid B) = \frac{P(A \cap B)}{P(B)},$$
the probability of $A$ given that $B$ has happened. Knowing $B$ happened makes $B$ the new sample space.
**Step:** The condition is $B$, so the new sample space is circle $B$. Its probability is the overlap plus "only $B$": $P(B) = 0.15 + 0.1 = 0.25$.
**Step:** The part of circle $B$ that is also in $A$ is the overlap, $P(A \cap B) = 0.15$.
**Step:** Divide the part by the new sample space: $P(A \mid B) = \dfrac{0.15}{0.25} = 0.6$.

---

:: id=conditional-probability-02 kp=conditional-probability d=1 section=conditional-probability-sec1
? The diagram shows the probabilities of the four regions of two events $A$ and $B$. Find $P(B \mid A)$.

![Venn diagram of A and B: 0.3 only in the first circle, 0.2 in the overlap, 0.15 only in the second circle, 0.35 outside both](https://posh-nightingale-269.convex.site/dojo/figures/9a94db78028fa154.svg)

**Answer:** 0.4

**Solution:**
**Step:** Recall the definition of conditional probability:
$$P(B \mid A) = \frac{P(A \cap B)}{P(A)},$$
the probability of $B$ given that $A$ has happened. Knowing $A$ happened makes $A$ the new sample space.
**Step:** The condition is $A$, so the new sample space is circle $A$. Its probability is "only $A$" plus the overlap: $P(A) = 0.3 + 0.2 = 0.5$.
**Step:** The part of circle $A$ that is also in $B$ is the overlap, $P(A \cap B) = 0.2$.
**Step:** Divide the part by the new sample space: $P(B \mid A) = \dfrac{0.2}{0.5} = 0.4$.

---

:: id=conditional-probability-03 kp=conditional-probability d=2 section=conditional-probability-sec2
? The diagram shows the number of equally likely outcomes in each region of two events $A$ and $B$. An outcome is chosen from $A$. Find $P(B \mid A)$.

![Venn diagram of A and B: 36 only in the first circle, 9 in the overlap, 15 only in the second circle, 40 outside both](https://posh-nightingale-269.convex.site/dojo/figures/f27c7eca6a8706c2.svg)

**Answer:** 0.2

**Solution:**
**Step:** Recall conditional probability for counts of equally likely outcomes:
$$P(B \mid A) = \frac{n(A \cap B)}{n(A)},$$
where the condition $A$ is the new sample space and $n(A \cap B)$ counts the outcomes in it that also satisfy $B$.
**Step:** Only the outcomes in circle $A$ are possible, so the new sample space has $36 + 9 = 45$ outcomes ("only $A$" and the overlap).
**Step:** The outcomes that are also in $B$ are the overlap, which is $9$ outcomes. The $15$ outcomes of "only $B$" and the $40$ outside both circles are ignored.
**Step:** Divide: $P(B \mid A) = \dfrac{9}{45} = 0.2$.

---

:: id=conditional-probability-04 kp=conditional-probability d=2 section=conditional-probability-sec2
? The diagram shows the number of equally likely outcomes in each region of two events $A$ and $B$. An outcome is chosen from $B$. Find $P(A \mid B)$. Give a fraction.

![Venn diagram of A and B: 28 only in the first circle, 12 in the overlap, 20 only in the second circle, 40 outside both](https://posh-nightingale-269.convex.site/dojo/figures/a95483468212e4d1.svg)

**Answer:** \frac{3}{8}

**Solution:**
**Step:** Recall conditional probability for counts of equally likely outcomes:
$$P(A \mid B) = \frac{n(A \cap B)}{n(B)},$$
where the condition $B$ is the new sample space and $n(A \cap B)$ counts the outcomes in it that also satisfy $A$.
**Step:** Only the outcomes in circle $B$ are possible, so the new sample space has $12 + 20 = 32$ outcomes (the overlap and "only $B$").
**Step:** The outcomes that are also in $A$ are the overlap, which is $12$ outcomes.
**Step:** Divide: $P(A \mid B) = \dfrac{12}{32}$. Dividing top and bottom by $4$ gives $\dfrac{3}{8}$.

---

:: id=conditional-probability-05 kp=conditional-probability d=2 section=conditional-probability-sec2
? Of $80$ engineers surveyed, $50$ use Python, $30$ use R and $20$ use both. One of the engineers who use Python is chosen at random. What is the probability that they also use R? Give a decimal.

**Answer:** 0.4

**Solution:**
**Step:** Recall conditional probability for counts of equally likely outcomes:
$$P(A \mid B) = \frac{n(A \cap B)}{n(B)},$$
where the condition $B$ is the new sample space and $n(A \cap B)$ counts the outcomes in it that also satisfy $A$.
**Step:** The condition is "uses Python". Only the $50$ Python users are possible, so the new sample space has $50$ engineers.
**Step:** Of those $50$, the ones who also use R are the $20$ who use both. The $30$ users of R as a whole are not the right group, because $10$ of them do not use Python.
**Step:** Divide: $\dfrac{20}{50} = 0.4$.

---

:: id=conditional-probability-06 kp=conditional-probability d=2 section=conditional-probability-sec2
? The diagram shows the number of equally likely units that fail test $A$ and test $B$. A unit that fails $A$ is chosen at random. What is the probability that it also fails $B$? Give a fraction.

![Venn diagram of A and B: 50 only in the first circle, 20 in the overlap, 30 only in the second circle, 100 outside both](https://posh-nightingale-269.convex.site/dojo/figures/bdecab4c5ffc8f1c.svg)

**Answer:** \frac{2}{7}

**Solution:**
**Step:** Recall conditional probability for counts of equally likely outcomes:
$$P(B \mid A) = \frac{n(A \cap B)}{n(A)},$$
where the condition $A$ is the new sample space and $n(A \cap B)$ counts the outcomes in it that also satisfy $B$.
**Step:** We want $P(B \mid A)$. The condition is "fails $A$", so the new sample space is circle $A$, which holds $50 + 20 = 70$ units.
**Step:** The units that fail $B$ as well are the overlap, which is $20$ units.
**Step:** Divide: $P(B \mid A) = \dfrac{20}{70} = \dfrac{2}{7}$. The $100$ units outside both circles are not part of the question.

---

:: id=conditional-probability-07 kp=conditional-probability d=2 section=conditional-probability-sec2
? Of $120$ chips tested, $45$ fail test $X$, $30$ fail test $Y$ and $18$ fail both. One of the chips that fail $Y$ is chosen at random. What is the probability that it also fails $X$? Give a decimal.

**Answer:** 0.6

**Solution:**
**Step:** Recall conditional probability for counts of equally likely outcomes:
$$P(A \mid B) = \frac{n(A \cap B)}{n(B)},$$
where the condition $B$ is the new sample space and $n(A \cap B)$ counts the outcomes in it that also satisfy $A$.
**Step:** The condition is "fails $Y$", so only the $30$ chips that fail $Y$ are possible. That is the new sample space.
**Step:** Of those $30$ chips, the ones that also fail $X$ number $18$, because $18$ chips fail both tests.
**Step:** Divide: $P(X \mid Y) = \dfrac{18}{30} = 0.6$. The total of $120$ is not needed, and the $45$ failing $X$ is not the right group.

---

:: id=conditional-probability-08 kp=conditional-probability d=2 section=conditional-probability-sec2
? Of $200$ customers, $90$ bought a sensor, $60$ bought a cable and $18$ bought both. One of the customers who bought a cable is chosen at random. What is the probability that they also bought a sensor? Give a decimal.

**Answer:** 0.3

**Solution:**
**Step:** Recall conditional probability for counts of equally likely outcomes:
$$P(A \mid B) = \frac{n(A \cap B)}{n(B)},$$
where the condition $B$ is the new sample space and $n(A \cap B)$ counts the outcomes in it that also satisfy $A$.
**Step:** The condition is "bought a cable". Only the $60$ cable buyers are possible, so the new sample space has $60$ customers.
**Step:** Of those $60$, the ones who also bought a sensor are the $18$ who bought both.
**Step:** Divide: $\dfrac{18}{60} = 0.3$. The $200$ customers in total do not enter, because the condition has already shrunk the sample space to $60$.

---

:: id=conditional-probability-09 kp=conditional-probability d=1 section=conditional-probability-sec4
? Events $A$ and $B$ have $P(B) = 0.4$ and $P(A \cap B) = 0.1$. Find $P(A \mid B)$.

**Answer:** 0.25

**Solution:**
**Step:** The condition is $B$, so $P(B)$ is the denominator of the conditional probability formula: $P(A \mid B) = \dfrac{P(A \cap B)}{P(B)}$.
**Step:** The numerator is the overlap, $P(A \cap B) = 0.1$.
**Step:** Divide: $P(A \mid B) = \dfrac{0.1}{0.4} = 0.25$.

---

:: id=conditional-probability-10 kp=conditional-probability d=1 section=conditional-probability-sec4
? Events $A$ and $B$ have $P(A) = 0.5$ and $P(A \cap B) = 0.2$. Find $P(B \mid A)$.

**Answer:** 0.4

**Solution:**
**Step:** The condition is $A$, so $P(A)$ is the denominator of the formula: $P(B \mid A) = \dfrac{P(A \cap B)}{P(A)}$.
**Step:** The numerator is the part of $A$ that is also in $B$, which is the overlap, $P(A \cap B) = 0.2$.
**Step:** Divide the part by the new sample space: $P(B \mid A) = \dfrac{0.2}{0.5} = 0.4$.

---

:: id=conditional-probability-11 kp=conditional-probability d=2 section=conditional-probability-sec3
? The diagram shows the number of equally likely units that fail test $A$ and test $B$. A unit that passes $B$ is chosen at random. What is the probability that it fails $A$? Give a decimal.

![Venn diagram of A and B: 36 only in the first circle, 10 in the overlap, 30 only in the second circle, 24 outside both](https://posh-nightingale-269.convex.site/dojo/figures/52272e06c6b393e0.svg)

**Answer:** 0.6

**Solution:**
**Step:** Recall conditional probability for counts of equally likely outcomes, where $B'$ means "not $B$":
$$P(A \mid B') = \frac{n(A \cap B')}{n(B')}.$$
**Step:** We want $P(A \mid B')$. The condition "passes $B$" means outside circle $B$, which is "only $A$" and "neither": $36 + 24 = 60$ units.
**Step:** Of those $60$ units, the ones that fail $A$ are "only $A$", which is $36$ units. The overlap is inside $B$, so it is not part of the new sample space.
**Step:** Divide: $P(A \mid B') = \dfrac{36}{60} = 0.6$.

---

:: id=conditional-probability-12 kp=conditional-probability d=2 section=conditional-probability-sec3
? The diagram shows the number of equally likely units that fail test $A$ and test $B$. A unit that fails $B$ is chosen at random. What is the probability that it passes $A$? Give a decimal.

![Venn diagram of A and B: 20 only in the first circle, 10 in the overlap, 30 only in the second circle, 40 outside both](https://posh-nightingale-269.convex.site/dojo/figures/1297e8be9d4d4eee.svg)

**Answer:** 0.75

**Solution:**
**Step:** Recall conditional probability for counts of equally likely outcomes, where $A'$ means "not $A$":
$$P(A' \mid B) = \frac{n(A' \cap B)}{n(B)}.$$
**Step:** We want $P(A' \mid B)$. The condition is "fails $B$", so the new sample space is circle $B$, which has $10 + 30 = 40$ units.
**Step:** "Passes $A$" means outside circle $A$. Within circle $B$, that is the "only $B$" region, which has $30$ units.
**Step:** Divide: $P(A' \mid B) = \dfrac{30}{40} = 0.75$.

---

:: id=conditional-probability-13 kp=conditional-probability d=1 section=conditional-probability-sec4
? Which expression equals $P(A \mid B)$, the probability of $A$ given $B$?

1. $\dfrac{P(A \cap B)}{P(A)}$
2. $\dfrac{P(A \cap B)}{P(B)}$
3. $P(A) \cdot P(B)$
4. $\dfrac{P(A \cap B)}{P(A \cup B)}$
5. $\dfrac{P(B)}{P(A)}$

**Correct:** 2

**Solution:**
**Step:** Recall the definition of conditional probability:
$$P(A \mid B) = \frac{P(A \cap B)}{P(B)}.$$
**Step:** Knowing $B$ has happened makes $B$ the new sample space. The probability is the share of $B$ that also lies in $A$.
**Step:** The part of $B$ that lies in $A$ is the overlap $A \cap B$, so the numerator is $P(A \cap B)$. The size of the new sample space is $P(B)$, which is the denominator. That is option 2.
**Step:** Option 1 divides by $P(A)$ and so gives $P(B \mid A)$ instead. Option 4 divides by the union, which is not the condition.

---

:: id=conditional-probability-14 kp=conditional-probability d=2 section=conditional-probability-sec4
? Events $A$ and $B$ have $P(B) = 0.4$ and $P(A \cap B) = 0.12$. Fill in the conditional probability.

**Template:** $P(A \mid B) = \dfrac{\blank{0.12}}{\blank{0.4}} = \blank{0.3}$

**Solution:**
**Step:** Recall the definition of conditional probability:
$$P(A \mid B) = \frac{P(A \cap B)}{P(B)}.$$
**Step:** The numerator is the probability that both events happen, $P(A \cap B) = 0.12$.
**Step:** The denominator is the probability of the condition, $P(B) = 0.4$, because $B$ is the new sample space.
**Step:** Divide: $\dfrac{0.12}{0.4} = 0.3$.

---

:: id=conditional-probability-15 kp=conditional-probability d=2 section=conditional-probability-sec3
? Let $A$ be the event that a unit fails the heat test and $B$ the event that it fails the vibration test. To find $P(A \mid B')$, we divide the probability of one event by $P(B')$. Shade the event in the **numerator**.

**Venn:** A, B
**Answer:** A \cap B'

**Solution:**
**Step:** $P(A \mid B') = \dfrac{P(A \cap B')}{P(B')}$. The denominator $P(B')$ is the new sample space, everything outside circle $B$.
**Step:** The numerator is the part of that new sample space that is also in $A$. That is the part of circle $A$ that is outside circle $B$, so the event is $A \cap B'$.
**Step:** Shade the crescent of circle $A$ that does not overlap $B$. The overlap is not shaded, because those units fail $B$ and are excluded by the condition.

---

:: id=conditional-probability-16 kp=conditional-probability d=3 section=conditional-probability-sec3
? The diagram shows the number of equally likely units that fail test $A$ and test $B$. A unit that passes $A$ is chosen at random. What is the probability that it fails $B$? Give a decimal.

![Venn diagram of A and B: 35 only in the first circle, 25 in the overlap, 30 only in the second circle, 10 outside both](https://posh-nightingale-269.convex.site/dojo/figures/fba5c7c992e00aae.svg)

**Answer:** 0.75

**Solution:**
**Step:** Recall conditional probability, where $A'$ means "not $A$":
$$P(B \mid A') = \frac{P(A' \cap B)}{P(A')}.$$
**Step:** We want $P(B \mid A')$. The condition "passes $A$" means outside circle $A$, which is "only $B$" and "neither".
**Step:** Count the new sample space: $30 + 10 = 40$ units.
**Step:** The units in it that fail $B$ are the "only $B$" region, which is $30$ units. The overlap is inside $A$, so it is not available.
**Step:** Divide: $P(B \mid A') = \dfrac{30}{40} = 0.75$.

---

:: id=conditional-probability-17 kp=conditional-probability d=3 section=conditional-probability-sec2
? A survey of $150$ people found that $90$ use Python, $60$ use C and $24$ use both. One of the Python users is chosen at random. What is the probability that they also use C? Give a fraction.

**Answer:** \frac{4}{15}

**Solution:**
**Step:** Recall conditional probability for counts of equally likely outcomes:
$$P(A \mid B) = \frac{n(A \cap B)}{n(B)},$$
where the condition $B$ is the new sample space and $n(A \cap B)$ counts the outcomes in it that also satisfy $A$.
**Step:** The condition is "uses Python", so the new sample space is the $90$ Python users.
**Step:** Of those $90$, the ones who also use C are the $24$ who use both languages. The $60$ users of C are not the right group, because they include people who do not use Python.
**Step:** Divide: $\dfrac{24}{90}$.
**Step:** Divide top and bottom by $6$: $\dfrac{4}{15}$.

---

:: id=conditional-probability-18 kp=conditional-probability d=3 section=conditional-probability-sec3
? Events $A$ and $B$ have $P(B) = 0.4$ and $P(A \cap B) = 0.15$. Find $P(A' \mid B)$. Give a decimal.

**Answer:** 0.625

**Solution:**
**Step:** Recall the definition of conditional probability:
$$P(A \mid B) = \frac{P(A \cap B)}{P(B)}.$$
**Step:** The condition is $B$, so the new sample space is circle $B$ with $P(B) = 0.4$.
**Step:** The event "$A'$ and $B$" is the part of circle $B$ outside circle $A$. Its probability is the whole of $B$ minus the overlap: $P(A' \cap B) = 0.4 - 0.15 = 0.25$.
**Step:** Divide the part by the new sample space: $P(A' \mid B) = \dfrac{0.25}{0.4}$.
**Step:** Compute: $\dfrac{0.25}{0.4} = 0.625$. Check: $P(A \mid B) = \dfrac{0.15}{0.4} = 0.375$, and $0.375 + 0.625 = 1$.

---

:: id=conditional-probability-19 kp=conditional-probability d=3 section=conditional-probability-sec3
? Events $A$ and $B$ have $P(A) = 0.6$, $P(B) = 0.5$ and $P(A \cap B) = 0.35$. Find $P(B \mid A')$. Give a decimal.

**Answer:** 0.375

**Solution:**
**Step:** Recall conditional probability and the complement rule, where $A'$ means "not $A$":
$$P(B \mid A') = \frac{P(A' \cap B)}{P(A')}, \qquad P(A') = 1 - P(A).$$
**Step:** The condition is $A'$, so the new sample space has probability $P(A') = 1 - 0.6 = 0.4$.
**Step:** The part of it that is also in $B$ is the part of $B$ outside $A$: $P(A' \cap B) = P(B) - P(A \cap B) = 0.5 - 0.35 = 0.15$.
**Step:** Divide the part by the new sample space: $P(B \mid A') = \dfrac{0.15}{0.4}$.
**Step:** Compute: $\dfrac{0.15}{0.4} = 0.375$.

---

:: id=conditional-probability-20 kp=conditional-probability d=3 section=conditional-probability-sec2
? Events $A$ and $B$ have $P(A) = 0.4$, $P(B) = 0.5$ and $P(A \cup B) = 0.7$. Find $P(A \mid B)$. Give a decimal.

**Answer:** 0.4

**Solution:**
**Step:** Recall conditional probability and the addition rule:
$$P(A \mid B) = \frac{P(A \cap B)}{P(B)}, \qquad P(A \cap B) = P(A) + P(B) - P(A \cup B).$$
**Step:** The conditional probability formula needs the overlap, which we do not have. Find it with the addition rule: $P(A \cap B) = 0.4 + 0.5 - 0.7 = 0.2$.
**Step:** The condition is $B$, so the denominator is $P(B) = 0.5$.
**Step:** Divide: $P(A \mid B) = \dfrac{0.2}{0.5}$.
**Step:** Compute: $\dfrac{0.2}{0.5} = 0.4$. Notice that this equals $P(A)$ here, but that is a coincidence of these numbers.

---

:: id=conditional-probability-21 kp=conditional-probability d=3 section=conditional-probability-sec2
? A factory makes $400$ units on line $1$ and $600$ units on line $2$. Of these, $20$ units from line $1$ and $42$ units from line $2$ are defective. A unit from line $2$ is chosen at random. What is the probability that it is defective? Give a decimal.

**Answer:** 0.07

**Solution:**
**Step:** Recall conditional probability for counts of equally likely outcomes:
$$P(A \mid B) = \frac{n(A \cap B)}{n(B)},$$
where the condition $B$ is the new sample space and $n(A \cap B)$ counts the outcomes in it that also satisfy $A$.
**Step:** The condition is "from line $2$", so the new sample space is the $600$ units of line $2$.
**Step:** The defective units in that group number $42$. The $20$ defective units from line $1$ are outside the new sample space.
**Step:** Divide: $P(\text{defective} \mid \text{line } 2) = \dfrac{42}{600}$.
**Step:** Compute: $\dfrac{42}{600} = 0.07$. About $7\%$ of line-$2$ units are defective.

---

:: id=conditional-probability-22 kp=conditional-probability d=3 section=conditional-probability-sec4
? Events $A$ and $B$ satisfy $P(A) = 0.5$ and $P(B \mid A) = 0.4$. Find $P(A \cap B)$.

**Answer:** 0.2

**Solution:**
**Step:** Start from the definition, $P(B \mid A) = \dfrac{P(A \cap B)}{P(A)}$. The overlap is the unknown.
**Step:** Multiply both sides by $P(A)$: $P(A \cap B) = P(B \mid A) \cdot P(A)$.
**Step:** Substitute: $P(A \cap B) = 0.4 \times 0.5$.
**Step:** Compute: $0.4 \times 0.5 = 0.2$. In words, $40\%$ of the outcomes of $A$ are in $B$, and $A$ holds half of the sample space.

---

:: id=conditional-probability-23 kp=conditional-probability d=3 section=conditional-probability-sec4
? Events $A$ and $B$ satisfy $P(A \cap B) = 0.12$ and $P(A \mid B) = 0.3$. Find $P(B)$.

**Answer:** 0.4

**Solution:**
**Step:** Start from the definition with the condition $B$: $P(A \mid B) = \dfrac{P(A \cap B)}{P(B)}$. The denominator is the unknown.
**Step:** Substitute the known values: $0.3 = \dfrac{0.12}{P(B)}$.
**Step:** Multiply by $P(B)$ and divide by $0.3$: $P(B) = \dfrac{0.12}{0.3}$.
**Step:** Compute: $\dfrac{0.12}{0.3} = 0.4$. Check: $\dfrac{0.12}{0.4} = 0.3$.

---

:: id=conditional-probability-24 kp=conditional-probability d=3 section=conditional-probability-sec4
? Which statements are true for events $A$ and $B$ with positive probabilities?

I. $P(A \mid B) = P(B \mid A)$ for all such events.

II. $P(A \mid B)$ can never be larger than $1$.

III. $P(A \mid B) = \dfrac{P(A \cap B)}{P(B)}$.

1. I only
2. II only
3. I and III only
4. II and III only
5. I, II and III

**Correct:** 4

**Solution:**
**Step:** Recall the definition of conditional probability, in both directions:
$$P(A \mid B) = \frac{P(A \cap B)}{P(B)}, \qquad P(B \mid A) = \frac{P(A \cap B)}{P(A)}.$$
**Step:** Statement I: the two probabilities have the same numerator $P(A \cap B)$ but different denominators, $P(B)$ and $P(A)$. They are equal only when $P(A) = P(B)$, so the statement is false in general.
**Step:** Statement II: $P(A \mid B)$ is a share of $B$. The overlap $A \cap B$ is part of $B$, so it cannot be larger than $P(B)$. The ratio is at most $1$. True.
**Step:** Statement III is the definition of conditional probability. True.
**Step:** Statements II and III are true, which is option 4.

---

:: id=conditional-probability-25 kp=conditional-probability d=3 section=conditional-probability-sec4
? Events $A$ and $B$ have $P(B) > 0$ and $P(A \mid B) = 0.35$. Find $P(A' \mid B)$.

**Answer:** 0.65

**Solution:**
**Step:** Recall that conditional probabilities obey the same rules as ordinary ones, with the sample space shrunk to $B$:
$$P(A \mid B) = \frac{P(A \cap B)}{P(B)}, \qquad P(A' \mid B) = 1 - P(A \mid B).$$
**Step:** Given $B$, every outcome in the new sample space is either in $A$ or in $A'$, and never both.
**Step:** So the two shares add to $1$: $P(A \mid B) + P(A' \mid B) = 1$. This is the complement rule, applied inside the new sample space.
**Step:** Solve for the unknown: $P(A' \mid B) = 1 - P(A \mid B)$.
**Step:** Substitute: $1 - 0.35 = 0.65$.

---

:: id=conditional-probability-26 kp=conditional-probability d=3 section=conditional-probability-sec1
? Events $A$ and $B$ satisfy $P(A \cap B) = 0.12$, $P(A \cap B') = 0.28$ and $P(A' \cap B) = 0.18$. Find $P(A \mid B)$. Give a decimal.

**Answer:** 0.4

**Solution:**
**Step:** Recall the definition of conditional probability, and how circle $B$ is built from two regions:
$$P(A \mid B) = \frac{P(A \cap B)}{P(B)}, \qquad P(B) = P(A \cap B) + P(A' \cap B).$$
**Step:** The condition is $B$. Circle $B$ is made of two regions: the overlap $A \cap B$ and the part $A' \cap B$ outside $A$.
**Step:** Add them: $P(B) = 0.12 + 0.18 = 0.3$. The value $0.28$ for $A \cap B'$ is outside circle $B$, so we do not use it.
**Step:** The part of $B$ that is also in $A$ is the overlap, $0.12$.
**Step:** Divide: $P(A \mid B) = \dfrac{0.12}{0.3} = 0.4$.

---

:: id=conditional-probability-27 kp=conditional-probability d=3 section=conditional-probability-sec4
? Events $A$ and $B$ have $P(A) = 0.6$, $P(B) = 0.3$ and $P(A \cap B) = 0.15$. Which statement is correct?

1. $P(A \mid B) = 0.25$ and $P(B \mid A) = 0.5$
2. $P(A \mid B) = 0.5$ and $P(B \mid A) = 0.25$
3. $P(A \mid B) = 0.15$ and $P(B \mid A) = 0.15$
4. $P(A \mid B) = 0.5$ and $P(B \mid A) = 0.5$
5. $P(A \mid B) = 0.25$ and $P(B \mid A) = 0.25$

**Correct:** 2

**Solution:**
**Step:** Recall the definition of conditional probability:
$$P(A \mid B) = \frac{P(A \cap B)}{P(B)}.$$
**Step:** For $P(A \mid B)$ the condition is $B$, so divide the overlap by $P(B) = 0.3$: $\dfrac{0.15}{0.3} = 0.5$.
**Step:** For $P(B \mid A)$ the condition is $A$, so divide the overlap by $P(A) = 0.6$: $\dfrac{0.15}{0.6} = 0.25$.
**Step:** The two probabilities are different because the denominators are different. That matches option 2.
**Step:** Option 1 swaps the two answers, which happens when the denominators are swapped.

---

:: id=conditional-probability-28 kp=conditional-probability d=4 section=conditional-probability-sec3
? The diagram shows the probabilities of the four regions of two events $A$ and $B$. Find $P(B \mid A')$. Give a fraction.

![Venn diagram of A and B: 0.2 only in the first circle, 0.15 in the overlap, 0.25 only in the second circle, 0.4 outside both](https://posh-nightingale-269.convex.site/dojo/figures/dcae891cc2dab7ef.svg)

**Answer:** \frac{5}{13}

**Solution:**
**Step:** Recall conditional probability, where $A'$ means "not $A$":
$$P(B \mid A') = \frac{P(A' \cap B)}{P(A')}.$$
**Step:** The condition is $A'$, everything outside circle $A$. That is "only $B$" and "neither": $P(A') = 0.25 + 0.4 = 0.65$.
**Step:** The part of the new sample space that is also in $B$ is "only $B$", which has probability $0.25$.
**Step:** Divide: $P(B \mid A') = \dfrac{0.25}{0.65}$.
**Step:** Multiply top and bottom by $100$ and simplify: $\dfrac{25}{65} = \dfrac{5}{13}$.

---

:: id=conditional-probability-29 kp=conditional-probability d=4 section=conditional-probability-sec4
? Events $A$ and $B$ have $P(A) = 0.5$, $P(B) = 0.4$ and $P(A \mid B) = 0.5$. Find $P(A \cup B)$.

**Answer:** 0.7

**Solution:**
**Step:** Recall the definition of conditional probability, solved for the overlap:
$$P(A \mid B) = \frac{P(A \cap B)}{P(B)} \quad\Longrightarrow\quad P(A \cap B) = P(A \mid B)\,P(B).$$
**Step:** The conditional probability gives us the overlap. Start from $P(A \mid B) = \dfrac{P(A \cap B)}{P(B)}$ and solve for the numerator: $P(A \cap B) = P(A \mid B) \cdot P(B)$.
**Step:** Substitute: $P(A \cap B) = 0.5 \times 0.4 = 0.2$.
**Step:** Now use the addition rule for the union: $P(A \cup B) = P(A) + P(B) - P(A \cap B)$.
**Step:** Substitute: $0.5 + 0.4 - 0.2 = 0.7$.

---

:: id=conditional-probability-30 kp=conditional-probability d=4 section=conditional-probability-sec2
? A lot has $500$ units. Of these, $300$ passed the visual check, $200$ passed the electrical check and $120$ passed both. A unit that **failed** the visual check is chosen at random. What is the probability that it passed the electrical check? Give a decimal.

**Answer:** 0.4

**Solution:**
**Step:** Recall conditional probability for counts of equally likely outcomes:
$$P(A \mid B) = \frac{n(A \cap B)}{n(B)},$$
where the condition $B$ is the new sample space and $n(A \cap B)$ counts the outcomes in it that also satisfy $A$.
**Step:** The condition is "failed the visual check". The units that failed it number $500 - 300 = 200$, which is the new sample space.
**Step:** Among the units that failed the visual check, the ones that passed the electrical check are the electrical passes that are not visual passes: $200 - 120 = 80$ units.
**Step:** Divide: $P(\text{passed electrical} \mid \text{failed visual}) = \dfrac{80}{200}$.
**Step:** Compute: $\dfrac{80}{200} = 0.4$.

---

:: id=conditional-probability-31 kp=conditional-probability d=4 section=conditional-probability-sec2
? In a group, $60\%$ like tea, $50\%$ like coffee and $20\%$ like neither. A person who likes coffee is chosen at random. What is the probability that they also like tea? Give a decimal.

**Answer:** 0.6

**Solution:**
**Step:** Recall the definition of conditional probability, and the addition and complement rules:
$$P(A \mid B) = \frac{P(A \cap B)}{P(B)}, \qquad P(A \cup B) = P(A) + P(B) - P(A \cap B), \qquad P(\text{neither}) = 1 - P(A \cup B).$$
**Step:** Let $T$ be "likes tea" and $C$ be "likes coffee". Then $P(T) = 0.6$, $P(C) = 0.5$ and the probability of neither is $0.2$, so $P(T \cup C) = 1 - 0.2 = 0.8$.
**Step:** Find the overlap with the addition rule: $P(T \cap C) = 0.6 + 0.5 - 0.8 = 0.3$.
**Step:** The condition is $C$, so divide the overlap by $P(C)$: $P(T \mid C) = \dfrac{0.3}{0.5}$.
**Step:** Compute: $\dfrac{0.3}{0.5} = 0.6$.

---

:: id=conditional-probability-32 kp=conditional-probability d=5 section=conditional-probability-sec4
? Events $A$ and $B$ satisfy $P(A \mid B) = 0.5$, $P(B \mid A) = 0.25$ and $P(A \cup B) = 0.7$. Find $P(A)$. Give a decimal.

**Answer:** 0.56

**Solution:**
**Step:** Let $x = P(A \cap B)$. By the definition, $P(A \mid B) = \dfrac{x}{P(B)} = 0.5$, so $P(B) = 2x$.
**Step:** In the same way, $P(B \mid A) = \dfrac{x}{P(A)} = 0.25$, so $P(A) = 4x$.
**Step:** Put these into the addition rule: $0.7 = 4x + 2x - x = 5x$, so $x = 0.14$.
**Step:** The question asks for $P(A) = 4x = 4 \times 0.14 = 0.56$.
**Step:** Check: $P(B) = 0.28$, the overlap is $0.14$, and the union is $0.56 + 0.28 - 0.14 = 0.7$. Also $\dfrac{0.14}{0.28} = 0.5$ and $\dfrac{0.14}{0.56} = 0.25$ as given.

---

:: id=conditional-probability-33 kp=conditional-probability d=4 section=conditional-probability-sec4
? Events $A$ and $B$ satisfy $P(A \cap B) = 0.12$, $P(A \mid B) = 0.6$ and $P(B \mid A) = 0.4$. Find $P(A \cup B)$.

**Answer:** 0.38

**Solution:**
**Step:** The condition $B$ gives $P(A \mid B) = \dfrac{0.12}{P(B)} = 0.6$, so $P(B) = \dfrac{0.12}{0.6} = 0.2$.
**Step:** The condition $A$ gives $P(B \mid A) = \dfrac{0.12}{P(A)} = 0.4$, so $P(A) = \dfrac{0.12}{0.4} = 0.3$.
**Step:** Now use the addition rule for the union: $P(A \cup B) = P(A) + P(B) - P(A \cap B)$.
**Step:** Substitute: $0.3 + 0.2 - 0.12 = 0.38$.

---

:: id=conditional-probability-34 kp=conditional-probability d=4 section=conditional-probability-sec3
? Events $A$ and $B$ have $P(A) = 0.55$, $P(B) = 0.35$ and $P(A \cup B) = 0.7$. Find $P(A' \mid B)$. Give a fraction.

**Answer:** \frac{3}{7}

**Solution:**
**Step:** Recall the addition rule, solved for the overlap, and the definition of conditional probability:
$$P(A \cap B) = P(A) + P(B) - P(A \cup B), \qquad P(A \mid B) = \frac{P(A \cap B)}{P(B)}.$$
**Step:** First find the overlap with the addition rule: $P(A \cap B) = 0.55 + 0.35 - 0.7 = 0.2$.
**Step:** The condition is $B$, so the new sample space has probability $P(B) = 0.35$. The part of it outside $A$ is $P(A' \cap B) = 0.35 - 0.2 = 0.15$.
**Step:** Divide the part by the new sample space: $P(A' \mid B) = \dfrac{0.15}{0.35}$.
**Step:** Multiply top and bottom by $100$ and simplify: $\dfrac{15}{35} = \dfrac{3}{7}$.

---

:: id=conditional-probability-35 kp=conditional-probability d=4 section=conditional-probability-sec3
? A lot has $240$ units. Of these, $150$ pass test $A$, $130$ pass test $B$ and $100$ pass both. A unit that **fails** test $A$ is chosen at random. What is the probability that it passes test $B$? Give a fraction.

**Answer:** \frac{1}{3}

**Solution:**
**Step:** Recall conditional probability for counts of equally likely outcomes:
$$P(B \mid A) = \frac{n(A \cap B)}{n(A)},$$
where the condition $A$ is the new sample space and $n(A \cap B)$ counts the outcomes in it that also satisfy $B$.
**Step:** The condition is "fails test $A$". The units that fail $A$ number $240 - 150 = 90$, which is the new sample space.
**Step:** Among them, the units that pass $B$ are the $B$ passes that are not $A$ passes: $130 - 100 = 30$ units.
**Step:** Divide: $\dfrac{30}{90}$.
**Step:** Simplify: $\dfrac{30}{90} = \dfrac{1}{3}$.

---

:: id=conditional-probability-36 kp=conditional-probability d=5 section=conditional-probability-sec3
? Events $A$ and $B$ satisfy $P(A) = 0.3$, $P(A \cap B) = 0.1$ and $P(A \mid B') = 0.4$. Find $P(B')$.

**Answer:** 0.5

**Solution:**
**Step:** Recall the definition of conditional probability, and how circle $A$ is built from two regions:
$$P(B' \mid A) = \frac{P(A \cap B')}{P(A)}, \qquad P(A) = P(A \cap B) + P(A \cap B').$$
**Step:** Circle $A$ is split into the overlap $A \cap B$ and the part outside $B$, $A \cap B'$. So $P(A \cap B') = P(A) - P(A \cap B) = 0.3 - 0.1 = 0.2$.
**Step:** The conditional probability with the condition $B'$ is $P(A \mid B') = \dfrac{P(A \cap B')}{P(B')}$, which here reads $0.4 = \dfrac{0.2}{P(B')}$.
**Step:** Solve for the denominator: $P(B') = \dfrac{0.2}{0.4}$.
**Step:** Compute: $\dfrac{0.2}{0.4} = 0.5$.
**Step:** Check: $P(B) = 1 - 0.5 = 0.5$. Then $P(A' \cap B) = 0.5 - 0.1 = 0.4$, and the four regions $0.2$, $0.1$, $0.4$ and $1 - 0.7 = 0.3$ add to $1$.

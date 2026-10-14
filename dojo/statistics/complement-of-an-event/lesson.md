---
topic: complement-of-an-event
title: The Complement of an Event
order: 112
kps:
  - key: complement-rule
    title: The complement rule for probabilities
    prerequisites: [probability-axioms/equally-likely-outcomes, complements-and-exclusive-events/complement-and-exclusive]
    from: [axioms-and-complements]
---

# Lesson: full
:: id=complement-of-an-event-lesson minutes=35 title="The complement of an event"

## The complement of an event
:: role=tutorial kp=complement-rule

The **complement** of an event $A$, written $A'$, is the opposite event: it contains every outcome of $S$ that is **not** in $A$. If $A$ is "the part passes", then $A'$ is "the part fails".

Every outcome is either in $A$ or in $A'$, never both, so their probabilities fill up the whole sample space:

$$P(A) + P(A') = 1 \qquad\Longleftrightarrow\qquad P(A') = 1 - P(A).$$

This is the **complement rule**. It is most useful for the phrase **"at least one"**. Counting "at least one defective" directly means counting one, two, three, ... defectives. Its complement is just "none defective", a single case. So find the probability of the complement and subtract it from $1$.

---

## Example: the complement in words and symbols
:: role=example kp=complement-rule id=complement-of-an-event-sec1

Three fair coins are tossed. Let $A$ be the event "all three land the same". Describe $A'$ in words and find $P(A')$.

**List the sample space.** There are $2^3 = 8$ equally likely outcomes:

$$\{HHH, HHT, HTH, HTT, THH, THT, TTH, TTT\}.$$

**Find $A$.** All three the same means $HHH$ or $TTT$, so $P(A) = \dfrac{2}{8} = \dfrac14$.

**Describe $A'$.** It is the opposite of "all three the same": the three coins are **not** all the same, which means at least one head and at least one tail.

**Apply the complement rule.**

$$P(A') = 1 - P(A) = 1 - \frac14 = \frac34.$$

**Conclusion.** $A'$ is "not all three the same", and $P(A') = \dfrac34$. Counting agrees: $6$ of the $8$ outcomes are in $A'$.

---

:: role=check kp=complement-rule id=complement-of-an-event-lesson-check-1
? Two fair dice are rolled. Let $A$ be the event "the sum is $7$", for which $P(A) = \dfrac{1}{6}$. Find $P(A')$ as a fraction.

**Answer:** \frac{5}{6}

**Solution:**
**Step:** Recall the complement rule $P(A') = 1 - P(A)$. $A'$ is the event "the sum is not $7$". By the complement rule, $P(A') = 1 - P(A) = 1 - \dfrac16 = \dfrac56$.

---

:: role=check kp=complement-rule id=complement-of-an-event-lesson-check-1b
? A fair coin is tossed twice. Let $A$ be the event "at least one head". Which description of $A'$ and value of $P(A')$ is correct?

1. $A'$ is "at least one tail", $P(A') = \dfrac14$
2. $A'$ is "no heads", $P(A') = \dfrac14$
3. $A'$ is "no heads", $P(A') = \dfrac34$
4. $A'$ is "exactly one head", $P(A') = \dfrac12$
5. $A'$ is "two tails or two heads", $P(A') = \dfrac12$

**Correct:** 2

**Solution:**
**Step:** Recall the complement rule $P(A) = 1 - P(A')$. The opposite of "at least one head" is "no heads", which means $TT$. Only $1$ of the $4$ equally likely outcomes is $TT$, so $P(A') = \dfrac14$, option 2. Check with the rule: $P(A) = \dfrac34$ and $1 - \dfrac34 = \dfrac14$.

---

## Example: a probability given for the opposite event
:: role=example kp=complement-rule id=complement-of-an-event-sec2

Five cables are drawn from a lot. Let $A$ be the event "none of the five is faulty", and suppose $P(A) = 0.58$. What is the probability that **at least one** of the five is faulty?

**Spot the complement.** The opposite of "none is faulty" is "at least one is faulty". So the event we want is exactly $A'$.

**Apply the rule.**

$$P(A') = 1 - P(A) = 1 - 0.58 = 0.42.$$

**Conclusion.** The probability that at least one cable is faulty is $0.42$.

---

:: role=check kp=complement-rule id=complement-of-an-event-lesson-check-2
? Three cards are drawn from a deck. Let $A$ be the event "no heart is drawn", and suppose $P(A) = 0.41$. What is the probability that at least one heart is drawn?

**Answer:** 0.59

**Solution:**
**Step:** Recall the complement rule $P(A') = 1 - P(A)$. "At least one heart" is the opposite of "no heart", so it is $A'$. $P(A') = 1 - 0.41 = 0.59$.

---

:: role=check kp=complement-rule id=complement-of-an-event-lesson-check-2b
? In a production run, the probability that every unit in a sample of $6$ passes inspection is $0.37$. What is the probability that at least one unit in the sample fails?

**Answer:** 0.63

**Solution:**
**Step:** Recall the complement rule $P(A') = 1 - P(A)$. "At least one fails" is the opposite of "all pass". The complement rule gives $1 - 0.37 = 0.63$.

---

## Example: checking statements about an event and its complement
:: role=example kp=complement-rule id=complement-of-an-event-sec3

A box holds $20$ bulbs, of which $4$ are dim. One bulb is picked at random. Let $A$ be the event "the bulb is not dim". Which statements are true?

I. $P(A) = 0.8$

II. $A'$ is the event "the bulb is dim"

III. $P(A') = 0.8$

**Statement I.** There are $16$ bulbs that are not dim, so $P(A) = \dfrac{16}{20} = 0.8$. True.

**Statement II.** $A'$ is the opposite of "not dim", which is "dim". True.

**Statement III.** $P(A') = 1 - 0.8 = 0.2$, not $0.8$. False. (Check: $4$ dim bulbs out of $20$ is $0.2$.)

**Conclusion.** Statements I and II are true, and III is false.

---

:: role=check kp=complement-rule id=complement-of-an-event-lesson-check-3
? A fair coin is tossed twice. Let $A$ be the event "two heads". Which statements are true?

I. $P(A) = 0.5$

II. $A'$ is the event "two tails"

III. $P(A') = 0.75$

1. I only
2. II only
3. III only
4. I and III only
5. II and III only

**Correct:** 3

**Solution:**
**Step:** Recall the equally-likely rule $P(A) = \dfrac{n}{N}$ and the complement rule $P(A') = 1 - P(A)$. I: only $HH$ of the four outcomes is in $A$, so $P(A) = 0.25$, not $0.5$. False.
**Step:** II: the opposite of "two heads" is "at least one tail", which also includes $HT$ and $TH$. False. III: $P(A') = 1 - 0.25 = 0.75$. True. Only III is true, option 3.

---

:: role=check kp=complement-rule id=complement-of-an-event-lesson-check-3b
? A fair die is rolled. Let $A$ be the event "the result is more than $4$". Which statements are true?

I. $P(A) = \dfrac13$

II. $A'$ is the event "the result is less than $4$"

III. $P(A') = \dfrac23$

1. I only
2. I and III only
3. II and III only
4. III only
5. I, II and III

**Correct:** 2

**Solution:**
**Step:** Recall the equally-likely rule $P(A) = \dfrac{n}{N}$ and the complement rule $P(A') = 1 - P(A)$. I: the faces $5$ and $6$ are in $A$, so $P(A) = \dfrac26 = \dfrac13$. True.
**Step:** II: the opposite of "more than $4$" is "at most $4$", which includes the face $4$. "Less than $4$" leaves it out, so II is false. III: $P(A') = 1 - \dfrac13 = \dfrac23$, true. I and III only, option 2.

---

## Counting the complement: "at least two the same"
:: role=tutorial kp=complement-rule

The complement rule combines with counting for the classic "at least two share" problems. The event "at least two items match" is hard to count directly, but its opposite "all items are different" is a single permutation count. So:

1. Count $N$, all the ways to assign values (repeats allowed): $N = n^r$.
2. Count $n_{\text{all different}} = P(n, r)$.
3. Compute $P(A') = \dfrac{P(n, r)}{n^r}$, then $P(A) = 1 - P(A')$.

---

## Example: at least two sensors on the same channel
:: role=example kp=complement-rule id=complement-of-an-event-sec4

Four sensors are each assigned at random to one of $6$ radio channels, and several sensors may share a channel. What is the probability that at least two sensors share a channel? Round to three decimal places.

**Name the events.** Let $A$ be "at least two sensors share a channel". Its complement $A'$ is "all four sensors are on different channels", which is easier to count.

**Count all assignments.** Each of the $4$ sensors independently has $6$ options:

$$N = 6^4 = 1296.$$

**Count the assignments with no sharing.** The first sensor has $6$ channels, the second $5$, the third $4$ and the fourth $3$:

$$n = P(6, 4) = 6 \cdot 5 \cdot 4 \cdot 3 = 360.$$

**Find the complement, then subtract.**

$$P(A') = \frac{360}{1296} \approx 0.278, \qquad P(A) = 1 - 0.278 = 0.722.$$

**Conclusion.** The probability is about $0.722$.

---

:: role=check kp=complement-rule id=complement-of-an-event-lesson-check-4
? Three technicians each pick a time slot at random from $10$ slots. Slots may be shared. What is the probability that at least two pick the same slot?

**Answer:** 0.28

**Solution:**
**Step:** Recall the complement rule $P(A) = 1 - P(A')$ and the equally-likely rule $P(A') = \dfrac{n}{N}$. Let $A'$ be "all three slots differ". $N = 10^3 = 1000$ and $n = 10 \cdot 9 \cdot 8 = 720$, so $P(A') = 0.72$. Then $P(A) = 1 - 0.72 = 0.28$.

---

:: role=check kp=complement-rule id=complement-of-an-event-lesson-check-4b
? Five chips are each placed at random in one of $8$ bins, and bins may hold several chips. What is the probability that at least two chips share a bin? Round to three decimal places.

**Answer:** 0.795

**Tolerance:** 0.0005

**Solution:**
**Step:** Recall the complement rule $P(A) = 1 - P(A')$ and the equally-likely rule $P(A') = \dfrac{n}{N}$. The complement is "all five chips in different bins": $N = 8^5 = 32768$ and $n = 8 \cdot 7 \cdot 6 \cdot 5 \cdot 4 = 6720$, so $P(A') = \dfrac{6720}{32768} \approx 0.205$. Then $P(A) = 1 - 0.205 = 0.795$.

---
# Lesson: recap
:: id=complement-of-an-event-recap minutes=5 title="The complement of an event: recap"

## The axioms and the complement
:: role=tutorial kp=complement-rule

Probabilities lie between $0$ and $1$, and the probabilities of all the outcomes in $S$ add up to $1$. So a missing outcome probability is $1$ minus the rest. The complement rule is $P(A') = 1 - P(A)$. Use it for "at least one": find the probability of "none" and subtract from $1$. For "at least two share", count the all-different case with a permutation, divide by $n^r$, and subtract.

---

## Example: the complement rule
:: role=example kp=complement-rule

If the probability that no unit in a sample fails is $0.37$, then the probability that at least one fails is $1 - 0.37 = 0.63$.

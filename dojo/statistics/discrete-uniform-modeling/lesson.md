---
topic: discrete-uniform-modeling
title: Modeling With Discrete Uniform Distributions
order: 191
kps:
  - key: discrete-uniform-modeling
    title: Recognising uniform situations and computing their probabilities in context
    prerequisites: [discrete-uniform/discrete-uniform]
    from: [discrete-uniform]
---

# Lesson: full
:: id=discrete-uniform-modeling-lesson minutes=20 title="Modeling With Discrete Uniform Distributions"

## Is a uniform model appropriate?
:: role=tutorial kp=discrete-uniform-modeling

We should only call a random variable discrete uniform when two things are true:

* the set of possible values is **finite**, and
* every value in it is **equally likely**.

Two traps come up often.

**Measured quantities.** A voltage, a time or a length can take any real value in an interval, so the support is not a finite list. A discrete uniform model is the wrong choice.

**Counts with no upper limit, or with unequal chances.** The number of faulty chips in a batch could in principle be $0, 1, 2, \dots$, and small counts are much more likely than huge ones. The values are not equally likely, so the model fails even if we cap the count at a large number.

Fair dice, random draws from a numbered list, and a random pick of a channel or a slot are the usual cases that do fit.

---

## Example: deciding which variables are uniform
:: role=example kp=discrete-uniform-modeling id=discrete-uniform-modeling-sec1

Which of these can be modeled by a discrete uniform distribution?

I. The voltage, in volts, read from a sensor that outputs any value between $0$ and $5$.

II. The slot number obtained when a fair random draw picks one of the slots $1, 2, \dots, 12$.

III. The number of defective chips in a batch of $20$ chips.

**Step 1: the two requirements.** The values must be finite and each must be equally likely.

**Step 2: statement I.** A voltage can be any real number from $0$ to $5$, which is not a finite list. The first requirement fails, so I is not uniform.

**Step 3: statement II.** There are $12$ slots and the draw is fair, so there are finitely many values, all equally likely. II is uniform.

**Step 4: statement III.** The count can only be $0$ to $20$, so it is finite. But it is much more likely to see $1$ defective chip than $20$, so the values are not equally likely. III is not uniform.

**Step 5: answer.** Only II passes both tests, so the answer is "II only".

---

:: role=check kp=discrete-uniform-modeling id=discrete-uniform-lesson-check-4
? Which of these can be modeled by a discrete uniform distribution?

I. The integer obtained when a random number generator picks one of $1, 2, \dots, 100$ with no preference.

II. The time, in seconds, a download takes.

III. The sum of the numbers shown by two fair dice.

1. I only
2. II only
3. III only
4. I and II only
5. I, II and III

**Correct:** 1

**Solution:**
**Step:** Recall that $X$ is discrete uniform when it has finitely many values, each equally likely, $P(X = x) = \dfrac{1}{|S|}$. Statement I has $100$ possible values, all equally likely: it is uniform. Statement II is a time, which can be any real value in an interval, so its support is not finite: not uniform.
**Step:** Statement III has finitely many values ($2$ to $12$), but a sum of $7$ is much more likely than a sum of $2$, so they are not equally likely: not uniform. Only I qualifies, so the answer is "I only".

---

:: role=check kp=discrete-uniform-modeling id=discrete-uniform-lesson-check-4b
? Which of these can be modeled by a discrete uniform distribution?

I. The number of the lane (from $1$ to $8$) that a fair draw assigns to a test job.

II. The number of packets lost in a one-hour test.

III. The distance, in metres, a robot travels before it stops.

1. I only
2. II only
3. III only
4. I and II only
5. I, II and III

**Correct:** 1

**Solution:**
**Step:** Recall that $X$ is discrete uniform when it has finitely many values, each equally likely, $P(X = x) = \dfrac{1}{|S|}$. Statement I is a fair draw over $8$ lanes: finite and equally likely, so it is uniform.
**Step:** Statement II is a count with no fixed upper limit, and small numbers are far more likely than huge ones, so the values are not equally likely. Statement III is a distance, which takes any real value. So only I fits, option 1.

---

## Example: a probability in context
:: role=example kp=discrete-uniform-modeling id=discrete-uniform-modeling-sec2

A test rig picks one of its $16$ ports at random, with no port favoured. Ports are numbered $1$ to $16$. What is the probability that the port number is at least $11$?

**Step 1: define the variable and decide it is uniform.** Let $X$ be the port number. The values are finite and equally likely, so $X \sim U\{1, 2, \dots, 16\}$ and $|S| = 16 - 1 + 1 = 16$.

**Step 2: translate the question.** "At least $11$" means $X \ge 11$.

**Step 3: count.** The ports that fit are $11, 12, \dots, 16$, which is $16 - 11 + 1 = 6$ ports.

**Step 4: probability.**

$$P(X \ge 11) = \frac{6}{16} = \frac{3}{8}.$$

---

:: role=check kp=discrete-uniform-modeling id=discrete-uniform-lesson-check-5
? A wafer is picked at random from a lot numbered $1$ to $25$. What is the probability that its number is less than $8$?

**Answer:** \frac{7}{25}

**Solution:**
**Step:** Recall that for a discrete uniform variable $P(X \in A) = \dfrac{|A|}{|S|}$ and $|S| = b - a + 1$. Let $X$ be the wafer number, so $X \sim U\{1, 2, \dots, 25\}$ with $|S| = 25$. "Less than $8$" is $X < 8$, which leaves out $8$.
**Step:** The wafers that fit are $1, 2, \dots, 7$, which is $7$ wafers, so $P(X < 8) = \dfrac{7}{25}$.

---

:: role=check kp=discrete-uniform-modeling id=discrete-uniform-lesson-check-5b
? A retry delay, in whole milliseconds, is drawn so that every value from $200$ to $249$ inclusive is equally likely. What is the probability that the delay is less than $215$ ms?

**Answer:** \frac{3}{10}

**Solution:**
**Step:** Recall that for a discrete uniform variable $P(X \in A) = \dfrac{|A|}{|S|}$ and $|S| = b - a + 1$. Let $X$ be the delay. Then $X \sim U\{200, \dots, 249\}$ and $|S| = 249 - 200 + 1 = 50$.
**Step:** "Less than $215$" gives the values $200, 201, \dots, 214$, which is $214 - 200 + 1 = 15$ values. So $P = \dfrac{15}{50} = \dfrac{3}{10}$.

---

# Lesson: recap
:: id=discrete-uniform-modeling-recap minutes=3 title="Modeling with discrete uniform distributions: recap"

## Spotting a uniform variable
:: role=tutorial kp=discrete-uniform-modeling

A uniform model needs a **finite** set of values that are all **equally likely**: a fair die, a ticket drawn at random, a digit chosen at random. Measured quantities, counts with no upper limit and sums of several dice fail.

Once it fits, write the set $S$, count it, and find a probability as (values in the event) $\div$ $|S|$.

---

## Example: a probability in context
:: role=example kp=discrete-uniform-modeling

A raffle ticket is drawn at random from tickets numbered $101$ to $150$. There are $50$ tickets, and $10$ of them ($141$ to $150$) are above $140$, so the chance of a ticket above $140$ is $\dfrac{10}{50} = 0.2$.

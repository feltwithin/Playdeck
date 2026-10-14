---
topic: sample-spaces-and-events
title: Sample Spaces and Events
order: 90
kps:
  - key: sample-spaces
    title: Experiments, sample spaces and events
    prerequisites: []
---

# Lesson: full
:: id=sample-spaces-and-events-lesson minutes=45 title="Sample spaces and events"

## Experiments whose result we cannot predict
:: role=tutorial kp=sample-spaces

Probability starts with a simple idea: some processes have a result we cannot know in advance. Pick a VS-100 sensor off the production line and test it. Before the test you do not know whether it will pass or fail. You could repeat the test with another sensor, and the result might be different.

A **probability experiment** (also called a **random experiment** or a **trial**) is a process that

- can be repeated, and
- has a result we cannot predict with certainty before it happens.

Many processes are *not* probability experiments, because the answer is already settled. Adding $120 + 80$ for two resistors in series always gives $200$. Counting the pins on a 16-pin chip always gives $16$. Nothing is left to chance, so there is nothing for probability to describe.

When you meet a process, ask one question: *if I repeated it, could the result change?* If yes, it is a probability experiment.

---

## Example: which of these are probability experiments?
:: role=example kp=sample-spaces id=sample-spaces-sec1

Decide which processes are probability experiments.

I. Computing the current $I = V/R$ for $V = 12$ V and $R = 4\ \Omega$.

II. Counting the pins on a 16-pin chip.

III. Picking a sensor off the line and recording whether it passes or fails.

**The test for each process.** We ask whether repeating it could change the result.

**I.** The formula gives $12/4 = 3$ A every time we evaluate it. The result is fixed, so I is **not** a probability experiment.

**II.** A 16-pin chip has 16 pins however many times we count. The result is fixed, so II is **not** a probability experiment.

**III.** Each sensor we pick may pass or fail, and we cannot say which beforehand. Repeating the process with another sensor can change the result, so III **is** a probability experiment.

**Conclusion.** Only III is a probability experiment.

---

:: role=check kp=sample-spaces id=sample-spaces-lesson-check-1
? Which of these are probability experiments?

I. Measuring the noise voltage on an idle input line at one instant and recording it.

II. Adding the resistances $120\ \Omega + 80\ \Omega$ of two resistors in series.

III. Tossing a fair coin 3 times and counting the heads.

1. I only
2. II only
3. I and III
4. II and III
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** Recall that a probability experiment is a process that can be repeated under the same conditions and whose result cannot be predicted in advance. For each process ask whether repeating it could change the result. Noise on an idle line wanders from one instant to the next, so I can change: it is an experiment. The sum $120 + 80 = 200$ is the same every time, so II is not. Three tosses can give $0$, $1$, $2$ or $3$ heads, so III is an experiment. The answer is I and III.

---

:: role=check kp=sample-spaces id=sample-spaces-lesson-check-1b
? Which of these are probability experiments?

I. Dividing $100$ by $8$.

II. Receiving a packet and recording whether it arrived with an error.

III. Counting the days in a leap year.

1. I and III
2. II only
3. II and III
4. III only
5. I only

**Correct:** 2

**Solution:**
**Step:** Recall that a probability experiment is a process that can be repeated under the same conditions and whose result cannot be predicted in advance. Dividing $100$ by $8$ always gives $12.5$ and a leap year always has $366$ days, so I and III are settled in advance. Whether a packet arrives with an error is not known beforehand and can change from packet to packet, so only II is a probability experiment.

---

## Sample spaces: listing what could be recorded
:: role=tutorial kp=sample-spaces

Once we have an experiment, we must say what we *record*. The **sample space**, written $S$, is the list of **every** possible result that could be recorded. We write it between curly braces, and each possible result is an **outcome**.

If we test one sensor and record pass or fail:

$$S = \{\text{pass}, \text{fail}\}.$$

If we roll a die and record the number on top:

$$S = \{1, 2, 3, 4, 5, 6\}.$$

The sample space depends on what we choose to record, not only on the experiment. Suppose we test two sensors. If we record the number that fail, the sample space is $\{0, 1, 2\}$. If instead we record the result of each sensor in order, the sample space has four entries: (pass, pass), (pass, fail), (fail, pass), (fail, fail). **Same experiment, different record, different sample space.**

Two habits keep a sample space correct:

- list every outcome that could happen, so none is missing, and
- list each outcome once, so none is repeated.

---

## Example: the sample space of a count
:: role=example kp=sample-spaces id=sample-spaces-sec2

Three sensors are taken from a batch and tested. We record the number that fail. Find the sample space.

**What is recorded.** The number of sensors that fail, out of three. It is a count, so it is a whole number.

**The smallest value.** The fewest that can fail is $0$: all three pass.

**The largest value.** The most that can fail is $3$: all three fail.

**Anything in between.** Exactly one or exactly two can fail, so $1$ and $2$ are possible too. Every whole number from $0$ to $3$ can happen, and nothing else can.

**The sample space** lists them in braces:

$$S = \{0, 1, 2, 3\}.$$

Note that it is not $\{1, 2, 3\}$ (which forgets that nobody might fail) and it is not $\{0, 1, 2, 3, 4\}$ (there are only three sensors).

---

:: role=check kp=sample-spaces id=sample-spaces-lesson-check-2
? A pallet holds 4 chips. Each chip is tested and we record the number that fail. List the sample space.

Enter one outcome per box, in any order.

**Input:**
**Answer:** 0
**Input:**
**Answer:** 1
**Input:**
**Answer:** 2
**Input:**
**Answer:** 3
**Input:**
**Answer:** 4
**Order:** any

**Solution:**
**Step:** Recall that the sample space $S$ is the set of all possible outcomes of what we record. The recorded value is the number of failures among 4 chips. The fewest is $0$ (all pass) and the most is $4$ (all fail), and every whole number between can happen. So $S = \{0, 1, 2, 3, 4\}$.

---

:: role=check kp=sample-spaces id=sample-spaces-lesson-check-2b
? Two sensors each report a level of $1$, $2$ or $3$. We record the larger of the two levels. List the sample space.

Enter one outcome per box, in any order.

**Input:**
**Answer:** 1
**Input:**
**Answer:** 2
**Input:**
**Answer:** 3
**Order:** any

**Solution:**
**Step:** Recall that the sample space $S$ is the set of all possible outcomes of what we record. The larger of two levels is itself one of the levels, so it can only be $1$, $2$ or $3$. It is $1$ when both sensors report $1$ and $3$ when at least one reports $3$, and $2$ is possible too. So $S = \{1, 2, 3\}$. A level of $4$ is not possible, since no sensor reports it.

---

## Events: the outcomes we care about
:: role=tutorial kp=sample-spaces

We rarely care about one particular outcome. We care about a *group* of outcomes: "the total is odd", "at least two sensors fail". An **event** is a group of outcomes taken from the sample space, written in braces as well.

Take a die and record the number on top, so $S = \{1, 2, 3, 4, 5, 6\}$.

- The event "the roll is a 3" is $\{3\}$.
- The event "the roll is greater than 4" is $\{5, 6\}$.

An event may hold one outcome or several. We say the event **occurs** when the outcome of the experiment is one of the outcomes in the event. Every event is a part of the sample space, so we always build it by going through $S$ and keeping the outcomes that match the description.

---

## Example: listing an event
:: role=example kp=sample-spaces id=sample-spaces-sec3

Two redundant sensors each report an integer from $1$ to $4$. We record the **total** of the two readings. Find the event that the total is odd.

**First, the sample space.** The smallest total is $1 + 1 = 2$ and the largest is $4 + 4 = 8$. Every whole number from $2$ to $8$ can occur, so

$$S = \{2, 3, 4, 5, 6, 7, 8\}.$$

**Then, the event.** "The total is odd" keeps the outcomes of $S$ that are odd. Going through $S$ in order: $2$ is even, $3$ is odd, $4$ is even, $5$ is odd, $6$ is even, $7$ is odd, $8$ is even. So the event is

$$\{3, 5, 7\}.$$

**Check.** Every outcome in the event is in $S$, and no odd outcome of $S$ was left out.

---

:: role=check kp=sample-spaces id=sample-spaces-lesson-check-3
? Two fair dice are rolled and we record the sum, so $S = \{2, 3, \dots, 12\}$. List the event that the sum is a multiple of $3$.

Enter one outcome per box, in any order.

**Input:**
**Answer:** 3
**Input:**
**Answer:** 6
**Input:**
**Answer:** 9
**Input:**
**Answer:** 12
**Order:** any

**Solution:**
**Step:** Recall that an event is a subset of the sample space, $A = \{\text{outcomes of } S \text{ that match the description}\}$. Go through $S$ and keep the multiples of $3$. The numbers from $2$ to $12$ that are multiples of $3$ are $3, 6, 9$ and $12$, so the event is $\{3, 6, 9, 12\}$. Note that $0$ is not in $S$, so it is not listed even though it is a multiple of $3$.

---

:: role=check kp=sample-spaces id=sample-spaces-lesson-check-3b
? Two sensors each report an integer from $1$ to $4$, and we record the total, so $S = \{2, 3, \dots, 8\}$. List the event that the total is greater than $5$.

Enter one outcome per box, in any order.

**Input:**
**Answer:** 6
**Input:**
**Answer:** 7
**Input:**
**Answer:** 8
**Order:** any

**Solution:**
**Step:** Recall that an event is a subset of the sample space, $A = \{\text{outcomes of } S \text{ that match the description}\}$. "Greater than $5$" means $6$ or more, so $5$ itself is not included. From $S$ the outcomes that are at least $6$ are $6$, $7$ and $8$, so the event is $\{6, 7, 8\}$.

---

## Experiments in stages: tree diagrams
:: role=tutorial kp=sample-spaces

Some experiments happen in stages: test a chip at station 1, then (maybe) at station 2. A **tree diagram** lists every outcome without missing any. The tree starts at the left. Each stage adds branches, one for each thing that can happen next, and each complete path from the start to the end of a branch is one outcome.

Two rules make a tree reliable:

- A branch only appears where that result is actually possible at that point. If a chip that fails is scrapped, it gets no second-station branches.
- Count the **ends** of the branches: the number of complete paths is the number of outcomes.

For an ordered record we write the results in the order they happened, as a pair or a longer list.

---

## Example: a tree with an early stop
:: role=example kp=sample-spaces id=sample-spaces-sec4

A chip is tested at station 1 and records P (pass) or F (fail). A chip that fails is scrapped at once. A chip that passes is tested at station 2 and records P or F. We record the results in order. List the sample space.

**Stage 1.** Two branches leave the start: P and F.

**Stage 2 after P.** The chip goes on, so this branch splits into P and F again.

**Stage 2 after F.** The chip is scrapped, so this branch **stops**. It has no further branches.

**Reading the paths.** The tree has three complete paths:

- F (failed at station 1, the record ends there),
- (P, P),
- (P, F).

$$S = \{\text{F},\ (\text{P},\text{P}),\ (\text{P},\text{F})\}.$$

**Check.** Three branch ends, three outcomes. A common slip is to give F two sub-branches as well and count four outcomes, but a scrapped chip is never tested again.

---

:: role=check kp=sample-spaces id=sample-spaces-lesson-check-4
? An inspector checks a solder joint twice in a row. Each check records G (good) or B (bad). Complete the tree of the ordered results $(\text{first}, \text{second})$.

**Tree:** \text{Joint}
- G =>
  - \blank{G} => (G, \blank{G})
  - B => (G, B)
- B =>
  - G => (B, G)
  - \blank{B} => (B, \blank{B})

**Solution:**
**Step:** Recall that each full path through a tree diagram is one outcome, and with $m_1, m_2, \dots$ branches per stage there are $m_1 \times m_2 \times \cdots$ outcomes. Both inspections can give G or B, so every first-stage branch splits into G and B again, and nothing is scrapped. The branches under G are G and B, giving the pairs (G, G) and (G, B). The branches under B are G and B, giving (B, G) and (B, B). The tree has four ends, so there are four outcomes.

---

:: role=check kp=sample-spaces id=sample-spaces-lesson-check-4b
? A chip is tested at station 1 (P or F). A chip that passes is tested at station 2 (P or F). A chip that fails is scrapped. Complete the tree.

**Tree:** \text{Chip}
- P =>
  - P => (P, P)
  - \blank{F} => (P, \blank{F})
- F => \blank{F}

**Solution:**
**Step:** Recall that each full path through a tree diagram is one outcome, and a stopping rule ends a path early. After P the chip goes to station 2, which has two possible results, P and F, giving the pairs (P, P) and (P, F). After F the chip is scrapped, so the branch stops and its single outcome is F. Three outcomes in all, not four.

---

## Sample spaces that are intervals
:: role=tutorial kp=sample-spaces

So far every sample space was a list we could write out. Some experiments record a **measurement** that can take any value in a range, such as the time until a sensor fails or a voltage. Then the outcomes fill an interval and cannot be listed, so we describe the sample space with a condition:

$$S = \{t \mid t \ge 0\}.$$

Read "the set of all $t$ such that $t$ is at least $0$". A sample space we can list is **discrete**. A sample space that is an interval is **continuous**. Events in a continuous sample space are also described by a condition: "lasts more than $5000$ hours" is $\{t \mid t > 5000\}$.

---

## Example: a continuous sample space
:: role=example kp=sample-spaces id=sample-spaces-sec5

The time $t$, in hours, until a VS-100 sensor fails is recorded. Describe the sample space, then the event that the sensor lasts more than $5000$ hours.

**The sample space.** A failure time cannot be negative, and any positive real number is conceivable, such as $1203.47$ hours. There is no list, so we describe it with a condition:

$$S = \{t \mid t \ge 0\}.$$

**The event.** "More than $5000$ hours" keeps the outcomes with $t > 5000$:

$$\{t \mid t > 5000\}.$$

**Why the strictness matters.** A sensor that lasts *exactly* $5000$ hours has not lasted *more* than $5000$, so it is not in the event. "At least $5000$ hours" would use $t \ge 5000$ instead.

---

:: role=check kp=sample-spaces id=sample-spaces-lesson-check-5
? Which experiment has a **continuous** sample space?

1. Counting the defective chips in a box of $20$
2. Recording the number on top of a rolled die
3. Measuring the voltage of a battery in volts
4. Recording the number of heads in $5$ coin tosses
5. Recording whether a joint is good or bad

**Correct:** 3

**Solution:**
**Step:** Recall that a discrete sample space has outcomes that can be listed, while a continuous one is an interval of values, such as $0 \le x \le 10$. Options 1, 2 and 4 are counts, which are whole numbers we can list, and option 5 has only two outcomes. A voltage is a measurement that can take any value in a range, such as $1.523$ V, so its outcomes cannot be listed one by one. That is a continuous sample space.

---

:: role=check kp=sample-spaces id=sample-spaces-lesson-check-5b
? Which experiment has a **discrete** sample space?

1. The time, in seconds, a packet spends in a queue
2. The length of a cable cut from a roll, in metres
3. The temperature of a chip, in degrees Celsius
4. The number of bit errors in a block of $1000$ bits
5. The thickness of a coating, in micrometres

**Correct:** 4

**Solution:**
**Step:** Recall that a discrete sample space has outcomes that can be listed, while a continuous one is an interval of values. Time, length, temperature and thickness are measurements that can take any value in a range, so they are continuous. The number of bit errors in a block is a whole number from $0$ to $1000$, which can be listed, so its sample space is discrete.

---

# Lesson: recap
:: id=sample-spaces-and-events-recap minutes=7 title="Sample spaces and events: recap"

## Experiments, sample spaces and events
:: role=tutorial kp=sample-spaces

A probability experiment is repeatable with an unpredictable result. The sample space $S$ lists every possible recorded outcome once, and it depends on what you record. An event is a set of outcomes, found by going through $S$ and keeping those that match. A tree diagram lists staged outcomes (count the ends of the branches, and stop a branch where the experiment stops). A measurement gives a continuous sample space, described by a condition such as $\{t \mid t \ge 0\}$.

---

## Example: sample space and event
:: role=example kp=sample-spaces

A relay is switched on $3$ times and we record the number of times it sticks. Then $S = \{0, 1, 2, 3\}$. The event "it sticks at least twice" keeps the outcomes $2$ and $3$, so it is $\{2, 3\}$.

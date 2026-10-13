---
topic: sample-spaces-and-events
title: Sample Spaces and Events
order: 90
kps:
  - key: sample-spaces
    title: Experiments, sample spaces and events
    prerequisites: []
  - key: event-operations
    title: Unions, intersections, complements and mutually exclusive events
    prerequisites: [sample-spaces]
---

# Lesson: full
:: id=sample-spaces-and-events-lesson minutes=75 title="Sample spaces and events"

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

## Sets, and the union of two events
:: role=tutorial kp=event-operations

An event is a **set**: a collection of outcomes, written in braces. Two facts about sets matter:

- Order does not matter: $\{3, 5, 8\}$ and $\{8, 3, 5\}$ are the same set.
- Each element is written **once**: if a unit appears twice, we still list it once.

We write $x \in A$ for "$x$ is an element of $A$" and $x \notin A$ for "it is not".

To combine two events, we start with the **union**. The union of $A$ and $B$, written $A \cup B$, is the event that **$A$ occurs, or $B$ occurs, or both**. As a set it holds every element that is in $A$ or in $B$ or in both.

A **Venn diagram** pictures this. The rectangle is the sample space, and each circle is an event. The union is everything inside **either** circle.

---

## Example: the union from a Venn diagram
:: role=example kp=event-operations id=event-operations-sec1

Two test benches each flag some units by their serial number. Bench $P$ flags the units $\{3, 5, 8, 12\}$ and bench $Q$ flags $\{5, 8, 9\}$, as shown. Find $P \cup Q$, the units flagged by at least one bench.

![Venn diagram of P and Q: 3 and 12 only in P, 5 and 8 in both, 9 only in Q](https://posh-nightingale-269.convex.site/dojo/figures/ced83436badcfef7.svg)

**What to shade.** The union is all the area inside $P$ or inside $Q$ or inside both, so we shade both circles completely.

![The same Venn diagram with every part of both circles shaded](https://posh-nightingale-269.convex.site/dojo/figures/756db9218671c4ee.svg)

**Read the shaded region.** It contains $3$ and $12$ (only in $P$), $5$ and $8$ (in both), and $9$ (only in $Q$).

**Write the set.** The units $5$ and $8$ are in both circles, but a set lists each element once, so

$$P \cup Q = \{3, 5, 8, 9, 12\}.$$

---

:: role=check kp=event-operations id=event-operations-lesson-check-1
? Bench $X$ flags the units $\{4, 9, 15\}$ and bench $Y$ flags $\{9, 15, 22\}$. Find $X \cup Y$.

Enter one element per box, in any order.

**Input:**
**Answer:** 4
**Input:**
**Answer:** 9
**Input:**
**Answer:** 15
**Input:**
**Answer:** 22
**Order:** any

**Solution:**
**Step:** Recall the union $X \cup Y = \{x : x \in X \text{ or } x \in Y \text{ (or both)}\}$. The union holds everything in $X$ or in $Y$ or in both. Take $4, 9, 15$ from $X$, then add the one element of $Y$ that is new, $22$. Units $9$ and $15$ are in both sets but are listed once, so $X \cup Y = \{4, 9, 15, 22\}$.

---

:: role=check kp=event-operations id=event-operations-lesson-check-1b
? Bench $S$ flags the units $\{6, 10\}$ and bench $T$ flags $\{3, 8, 14\}$. The two sets have no unit in common. Find $S \cup T$.

Enter one element per box, in any order.

**Input:**
**Answer:** 3
**Input:**
**Answer:** 6
**Input:**
**Answer:** 8
**Input:**
**Answer:** 10
**Input:**
**Answer:** 14
**Order:** any

**Solution:**
**Step:** Recall the union $S \cup T = \{x : x \in S \text{ or } x \in T \text{ (or both)}\}$. With nothing in common, the union is simply every element of $S$ together with every element of $T$: $6, 10$ and $3, 8, 14$. In increasing order, $S \cup T = \{3, 6, 8, 10, 14\}$, five elements.

---

## The union without a picture
:: role=tutorial kp=event-operations

You do not need to draw a Venn diagram each time. To find $A \cup B$ from two lists:

1. Write down every element of $A$.
2. Go through the elements of $B$ one at a time. Add an element only if it is **not already** in your list.

Take $A = \{a, b, c\}$ and $B = \{b, d, f\}$. Start with $a, b, c$. Then $b$ is already there (skip it), $d$ is new (add it) and $f$ is new (add it). So $A \cup B = \{a, b, c, d, f\}$.

---

## Example: a union by going through the list
:: role=example kp=event-operations id=event-operations-sec2

Three groups of fault codes are $X = \{3, 4, 8, 11\}$, $Y = \{2, 4, 9\}$ and $Z = \{3, 6, 8, 12\}$. Find $X \cup Y$, $Y \cup Z$ and $Z \cup X$.

**$X \cup Y$.** Start with $3, 4, 8, 11$. Now go through $Y$: $2$ is new (add), $4$ is already there (skip), $9$ is new (add).

$$X \cup Y = \{2, 3, 4, 8, 9, 11\}.$$

**$Y \cup Z$.** Start with $2, 4, 9$. Go through $Z$: $3$ new, $6$ new, $8$ new, $12$ new, and none is already there.

$$Y \cup Z = \{2, 3, 4, 6, 8, 9, 12\}.$$

**$Z \cup X$.** Start with $3, 6, 8, 12$. Go through $X$: $3$ is already there, $4$ is new, $8$ is already there, $11$ is new.

$$Z \cup X = \{3, 4, 6, 8, 11, 12\}.$$

**Check.** A union can never be smaller than either set, and the order of the two sets does not matter: $Z \cup X$ equals $X \cup Z$.

---

:: role=check kp=event-operations id=event-operations-lesson-check-2
? If $A = \{1, 3, 5, 7\}$ and $B = \{3, 5, 9\}$, find $A \cup B$.

Enter one element per box, in any order.

**Input:**
**Answer:** 1
**Input:**
**Answer:** 3
**Input:**
**Answer:** 5
**Input:**
**Answer:** 7
**Input:**
**Answer:** 9
**Order:** any

**Solution:**
**Step:** Recall the union $A \cup B = \{x : x \in A \text{ or } x \in B \text{ (or both)}\}$. Start with $1, 3, 5, 7$ from $A$. Going through $B$, $3$ and $5$ are already in the list and $9$ is new, so we add only $9$. The union is $\{1, 3, 5, 7, 9\}$.

---

:: role=check kp=event-operations id=event-operations-lesson-check-2b
? If $A = \{a, b, c, d\}$ and $B = \{c, d, f\}$, find $A \cup B$.

Enter one element per box, in any order.

**Input:**
**Answer:** a
**Input:**
**Answer:** b
**Input:**
**Answer:** c
**Input:**
**Answer:** d
**Input:**
**Answer:** f
**Order:** any

**Solution:**
**Step:** Recall the union $A \cup B = \{x : x \in A \text{ or } x \in B \text{ (or both)}\}$. Start with $a, b, c, d$. Going through $B$, $c$ and $d$ are already there and $f$ is new, so the union is $\{a, b, c, d, f\}$.

---

## Example: a union of sets described in words
:: role=example kp=event-operations id=event-operations-sec3

Let $A$ be the set of positive multiples of $3$ that are at most $20$, and $B$ the set of positive multiples of $5$ that are at most $20$. Find $A \cup B$.

**Write each set out.** First turn each description into a list:

$$A = \{3, 6, 9, 12, 15, 18\}, \qquad B = \{5, 10, 15, 20\}.$$

**Combine.** Start with the elements of $A$. Going through $B$: $5$ new, $10$ new, $15$ already there, $20$ new.

**Write the set** in increasing order, so it is easy to read:

$$A \cup B = \{3, 5, 6, 9, 10, 12, 15, 18, 20\}.$$

**Check.** $A$ has $6$ elements and $B$ has $4$, and they share one element, $15$, so the union has $6 + 4 - 1 = 9$ elements. We listed $9$.

---

:: role=check kp=event-operations id=event-operations-lesson-check-3
? Let $A$ be the positive multiples of $4$ that are at most $12$ and $B$ the positive multiples of $6$ that are at most $12$. Find $A \cup B$.

Enter one element per box, in any order.

**Input:**
**Answer:** 4
**Input:**
**Answer:** 6
**Input:**
**Answer:** 8
**Input:**
**Answer:** 12
**Order:** any

**Solution:**
**Step:** Recall the two operations $A \cup B = \{x : x \in A \text{ or } x \in B\}$ and $A \cap B = \{x : x \in A \text{ and } x \in B\}$. Write the sets out: $A = \{4, 8, 12\}$ and $B = \{6, 12\}$. They share $12$, so it is listed once. The union is $\{4, 6, 8, 12\}$.

---

:: role=check kp=event-operations id=event-operations-lesson-check-3b
? Let $A$ be the positive multiples of $3$ that are at most $15$ and $B$ the positive multiples of $5$ that are at most $15$. Fill in $A \cup B$ in increasing order.

**Template:** $A \cup B = \{\blank{3}, \blank{5}, \blank{6}, \blank{9}, \blank{10}, \blank{12}, \blank{15}\}$

**Solution:**
**Step:** Recall the two operations $A \cup B = \{x : x \in A \text{ or } x \in B\}$ and $A \cap B = \{x : x \in A \text{ and } x \in B\}$. Write the sets out: $A = \{3, 6, 9, 12, 15\}$ and $B = \{5, 10, 15\}$. They share $15$. Merging in increasing order gives $3, 5, 6, 9, 10, 12, 15$, with $15$ written once.

---

## The intersection of two events
:: role=tutorial kp=event-operations

The **intersection** of $A$ and $B$, written $A \cap B$, is the event that **both $A$ and $B$ occur**. As a set it holds the elements that are in $A$ **and** in $B$. On a Venn diagram it is the overlap of the two circles.

Compare the two operations:

- the union $A \cup B$ is *or* (either one, or both), so it is the larger set;
- the intersection $A \cap B$ is *and* (both at once), so it is the smaller set.

If two sets share no element at all, the intersection is the **empty set**, written $\emptyset$ or $\{\ \}$.

---

## Example: the intersection from a Venn diagram
:: role=example kp=event-operations id=event-operations-sec4

Test bench $M$ flags the units $\{2, 4, 7, 11\}$ and bench $N$ flags $\{4, 7, 13, 15\}$, as shown. Find $M \cap N$, the units flagged by **both** benches.

![Venn diagram of M and N: 2 and 11 only in M, 4 and 7 in both, 13 and 15 only in N](https://posh-nightingale-269.convex.site/dojo/figures/24322b1d0664b1eb.svg)

**What to shade.** The intersection is the area inside $M$ **and** inside $N$ at the same time, which is only the overlap of the circles.

![The same Venn diagram with only the overlap of the two circles shaded](https://posh-nightingale-269.convex.site/dojo/figures/ff52245c4199180f.svg)

**Read the shaded region.** The only numbers in the overlap are $4$ and $7$:

$$M \cap N = \{4, 7\}.$$

**Check.** Each of $4$ and $7$ is in both original lists, and no other unit appears in both.

---

:: role=check kp=event-operations id=event-operations-lesson-check-4
? Bench $X$ flags the units $\{4, 9, 15\}$ and bench $Y$ flags $\{9, 15, 22\}$. Find $X \cap Y$.

Enter one element per box, in any order.

**Input:**
**Answer:** 9
**Input:**
**Answer:** 15
**Order:** any

**Solution:**
**Step:** Recall the intersection $X \cap Y = \{x : x \in X \text{ and } x \in Y\}$. The intersection holds the units flagged by both benches. Check each element of $X$: $4$ is not in $Y$, $9$ is in $Y$ and $15$ is in $Y$. So $X \cap Y = \{9, 15\}$.

---

:: role=check kp=event-operations id=event-operations-lesson-check-4b
? Bench $S$ flags the units $\{6, 10, 13, 21\}$ and bench $T$ flags $\{3, 10, 13, 17, 21\}$. Find $S \cap T$.

Enter one element per box, in any order.

**Input:**
**Answer:** 10
**Input:**
**Answer:** 13
**Input:**
**Answer:** 21
**Order:** any

**Solution:**
**Step:** Recall the intersection $S \cap T = \{x : x \in S \text{ and } x \in T\}$. Check each element of $S$ against $T$: $6$ is not in $T$, while $10$, $13$ and $21$ are. The units $3$ and $17$ are only in $T$, so they are not shared. Hence $S \cap T = \{10, 13, 21\}$.

---

## The intersection without a picture
:: role=tutorial kp=event-operations

To find $A \cap B$ from two lists, go through the elements of $A$ one at a time and ask: *is this one also in $B$?* Keep it if yes and drop it if not.

Take $A = \{a, b, c\}$ and $B = \{b, d, f\}$. Is $a \in B$? No. Is $b \in B$? Yes, keep it. Is $c \in B$? No. So $A \cap B = \{b\}$.

---

## Example: three intersections
:: role=example kp=event-operations id=event-operations-sec5

Fault-code groups are $X = \{3, 6, 9, 12\}$, $Y = \{2, 4, 6, 8, 10, 12\}$ and $Z = \{1, 5, 7, 11\}$. Find $X \cap Y$, $Y \cap Z$ and $Z \cap X$.

**$X \cap Y$.** Go through $X$ and test each element against $Y$: $3 \notin Y$, $6 \in Y$ (keep), $9 \notin Y$, $12 \in Y$ (keep).

$$X \cap Y = \{6, 12\}.$$

**$Y \cap Z$.** Go through $Y$ and test against $Z$: none of $2, 4, 6, 8, 10, 12$ is in $Z$. The two sets have nothing in common, so the intersection is the empty set:

$$Y \cap Z = \emptyset.$$

**$Z \cap X$.** Go through $Z$ and test against $X$: none of $1, 5, 7, 11$ is in $X$, so

$$Z \cap X = \emptyset.$$

**Check.** An intersection is never larger than either set, and the order does not matter, so $Z \cap X = X \cap Z$.

---

:: role=check kp=event-operations id=event-operations-lesson-check-5
? If $A = \{a, b, d, f\}$ and $B = \{b, c, d, g\}$, find $A \cap B$.

Enter one element per box, in any order.

**Input:**
**Answer:** b
**Input:**
**Answer:** d
**Order:** any

**Solution:**
**Step:** Recall the intersection $A \cap B = \{x : x \in A \text{ and } x \in B\}$. Go through $A$ and keep what is also in $B$: $a$ is not in $B$, $b$ is, $d$ is, and $f$ is not. So $A \cap B = \{b, d\}$.

---

:: role=check kp=event-operations id=event-operations-lesson-check-5b
? If $P = \{7, 14, 21, 28\}$ and $Q = \{5, 14, 28, 35, 42\}$, find $P \cap Q$.

Enter one element per box, in any order.

**Input:**
**Answer:** 14
**Input:**
**Answer:** 28
**Order:** any

**Solution:**
**Step:** Recall the intersection $P \cap Q = \{x : x \in P \text{ and } x \in Q\}$. Test each element of $P$ against $Q$: $7$ is not in $Q$, $14$ is, $21$ is not and $28$ is. The shared elements are $14$ and $28$, so $P \cap Q = \{14, 28\}$.

---

## Example: an intersection of sets described in words
:: role=example kp=event-operations id=event-operations-sec6

Let $A$ be the positive multiples of $4$ that are at most $36$, and $B$ the positive multiples of $6$ that are at most $36$. Find $A \cap B$.

**Write each set out.**

$$A = \{4, 8, 12, 16, 20, 24, 28, 32, 36\}, \qquad B = \{6, 12, 18, 24, 30, 36\}.$$

**Keep what is in both.** Go through $B$, the shorter list: $6 \notin A$, $12 \in A$, $18 \notin A$, $24 \in A$, $30 \notin A$, $36 \in A$.

$$A \cap B = \{12, 24, 36\}.$$

**Why these numbers.** A number in both lists is a multiple of both $4$ and $6$, so it is a multiple of $12$, the smallest number that both divide. The multiples of $12$ up to $36$ are exactly $12$, $24$ and $36$.

---

:: role=check kp=event-operations id=event-operations-lesson-check-6
? Let $A$ be the positive multiples of $3$ that are at most $30$ and $B$ the positive multiples of $5$ that are at most $30$. Find $A \cap B$.

Enter one element per box, in any order.

**Input:**
**Answer:** 15
**Input:**
**Answer:** 30
**Order:** any

**Solution:**
**Step:** Recall the intersection $A \cap B = \{x : x \in A \text{ and } x \in B\}$. A number in both sets is a multiple of $3$ and of $5$, so a multiple of $15$. The multiples of $15$ up to $30$ are $15$ and $30$, so $A \cap B = \{15, 30\}$.

---

:: role=check kp=event-operations id=event-operations-lesson-check-6b
? Let $A$ be the positive multiples of $4$ that are at most $40$ and $B$ the positive multiples of $10$ that are at most $40$. Find $A \cap B$.

Enter one element per box, in any order.

**Input:**
**Answer:** 20
**Input:**
**Answer:** 40
**Order:** any

**Solution:**
**Step:** Recall the intersection $A \cap B = \{x : x \in A \text{ and } x \in B\}$. Write them out: $A = \{4, 8, 12, 16, 20, 24, 28, 32, 36, 40\}$ and $B = \{10, 20, 30, 40\}$. Testing each element of $B$ against $A$, $10$ and $30$ are not in $A$, while $20$ and $40$ are. So $A \cap B = \{20, 40\}$.

---

## The complement, and building events with Venn diagrams
:: role=tutorial kp=event-operations

Two more ideas complete the toolkit:

- The **complement** of $A$, written $A'$, is the event that $A$ does **not** occur. It holds every outcome of the sample space that is *not* in $A$.
- Two events are **mutually exclusive** if they cannot both occur, which means they share no outcome: $A \cap B = \emptyset$.

Two overlapping circles cut the sample space into **four regions**, and every combination of the operations is a choice of regions:

- $A \cap B$: in both circles.
- $A \cap B'$: in $A$ but outside $B$.
- $A' \cap B$: in $B$ but outside $A$.
- $(A \cup B)'$: outside both circles.

To shade a complicated event, work out which of the four regions satisfy the description, and shade exactly those.

---

## Example: shading an event from its description
:: role=example kp=event-operations id=event-operations-sec7

Let $A$ be the event that a unit fails the heat test and $B$ the event that it fails the vibration test. Describe in regions the event "the unit fails the heat test but passes the vibration test".

**Translate the words.** Failing heat means being in $A$. Passing vibration means *not* failing it, so being in $B'$.

**Join them.** "But" means both must hold, which is an intersection:

$$A \cap B'.$$

**Find the region.** The part of circle $A$ that lies outside circle $B$ is the crescent of $A$ that does not overlap $B$. That is the single region for this event.

**Check.** A unit in the overlap fails both tests, so it is not in the event. A unit in only $B$ fails vibration, so it is not either. Only the crescent of $A$ fits.

---

:: role=check kp=event-operations id=event-operations-lesson-check-7
? Let $A$ be the event that a unit fails the heat test and $B$ the event that it fails the vibration test. Shade the event that the unit fails **exactly one** of the two tests.

**Venn:** A, B
**Answer:** (A \cap B') \cup (A' \cap B)

**Solution:**
**Step:** Recall the dictionary between words and symbols: "$A$ or $B$" is $A \cup B$, "$A$ and $B$" is $A \cap B$, and "not $A$" is $A'$. Failing exactly one test means failing heat but not vibration, which is $A \cap B'$, or failing vibration but not heat, which is $A' \cap B$. Joining the two cases with "or" gives the two crescents. The overlap, where both fail, and the outside, where neither fails, stay unshaded.

---

:: role=check kp=event-operations id=event-operations-lesson-check-7b
? Let $A$ be the event that a unit fails the heat test and $B$ the event that it fails the vibration test. Shade the event that the unit **passes both** tests.

**Venn:** A, B
**Answer:** (A \cup B)'

**Solution:**
**Step:** Recall the dictionary between words and symbols: "$A$ or $B$" is $A \cup B$, "$A$ and $B$" is $A \cap B$, and "not $A$" is $A'$. Passing both tests means failing neither, so the unit is outside circle $A$ and outside circle $B$. That is the region outside both circles, which is the complement of the union, $(A \cup B)'$. It is also $A' \cap B'$, the same region.

---

## Example: are two events mutually exclusive?
:: role=example kp=event-operations id=event-operations-sec8

A sensor reports a reading from $1$ to $10$, so $S = \{1, 2, \dots, 10\}$. Let $A = \{1, 2, 3\}$, $B = \{4, 5\}$ and $C = \{3, 4, 6\}$. Which pairs of these events are mutually exclusive?

**The test.** Two events are mutually exclusive when they share no outcome, so we compute each intersection and see whether it is empty.

**$A$ and $B$.** $A = \{1, 2, 3\}$ and $B = \{4, 5\}$ have nothing in common, so $A \cap B = \emptyset$. They are mutually exclusive.

**$A$ and $C$.** Both contain $3$, so $A \cap C = \{3\} \ne \emptyset$. A reading of $3$ makes both events occur, so they are **not** mutually exclusive.

**$B$ and $C$.** Both contain $4$, so $B \cap C = \{4\} \ne \emptyset$. Not mutually exclusive.

**Conclusion.** Only $A$ and $B$ are mutually exclusive. Note that a single shared outcome is enough to spoil it.

---

:: role=check kp=event-operations id=event-operations-lesson-check-8
? A die is rolled, so $S = \{1, 2, 3, 4, 5, 6\}$. Let $A = \{2, 4, 6\}$, $B = \{1, 3, 5\}$ and $C = \{4, 5, 6\}$. Which pairs are mutually exclusive?

1. $A$ and $B$ only
2. $A$ and $C$ only
3. $B$ and $C$ only
4. $A$ and $B$, and also $B$ and $C$
5. All three pairs

**Correct:** 1

**Solution:**
**Step:** Recall that events are mutually exclusive when they cannot both happen, $A \cap B = \emptyset$. Compute the intersections. $A \cap B = \emptyset$ because even and odd numbers never coincide, so they are mutually exclusive. $A \cap C = \{4, 6\}$ and $B \cap C = \{5\}$ are not empty, so those pairs are not. Only $A$ and $B$ are mutually exclusive.

---

:: role=check kp=event-operations id=event-operations-lesson-check-8b
? A sensor reading is recorded from $1$ to $8$. Let $A = \{1, 2\}$, $B = \{3, 4, 5\}$ and $C = \{5, 6, 7\}$. Which pairs are mutually exclusive?

1. $A$ and $B$ only
2. $A$ and $C$ only
3. $B$ and $C$ only
4. $A$ and $B$, and also $A$ and $C$
5. All three pairs

**Correct:** 4

**Solution:**
**Step:** Recall that events are mutually exclusive when they cannot both happen, $A \cap B = \emptyset$. Here $A \cap B = \emptyset$ and $A \cap C = \emptyset$, since $A$ has only $1$ and $2$. But $B \cap C = \{5\}$, so $B$ and $C$ can occur together. The mutually exclusive pairs are $A$ and $B$, and $A$ and $C$.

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

---

## Union, intersection, complement
:: role=tutorial kp=event-operations

$A \cup B$ is "$A$ or $B$ or both": start with $A$ and add what is new from $B$, listing each element once. $A \cap B$ is "both": keep the elements of $A$ that are also in $B$. $A'$ is everything in $S$ not in $A$. Events are mutually exclusive when $A \cap B = \emptyset$. On a Venn diagram, two circles make four regions, and every event is a choice of regions.

---

## Example: union and intersection
:: role=example kp=event-operations

With $A = \{1, 4, 6, 9\}$ and $B = \{4, 9, 10\}$: $A \cup B = \{1, 4, 6, 9, 10\}$ (start with $A$, add $10$) and $A \cap B = \{4, 9\}$ (the elements of $A$ that are in $B$). Since $A \cap B \ne \emptyset$, $A$ and $B$ are not mutually exclusive.

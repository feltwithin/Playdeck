:: id=sample-spaces-01 kp=sample-spaces d=1 section=sample-spaces-sec1
? Which of these are probability experiments?

I. Reading the rated voltage printed on a power supply's label.

II. Recording the time until the next packet arrives at a router.

III. Evaluating $2x - 1$ at $x = 3$.

1. I and III
2. II only
3. III only
4. II and III
5. I only

**Correct:** 2

**Solution:**
**Step:** Recall the definition. A **probability experiment** is a process that (1) can be repeated under the same conditions, and (2) has a result that cannot be predicted in advance, even though the set of possible results is known.
**Step:** A probability experiment is a repeatable process whose result cannot be predicted in advance, so for each process we ask whether repeating it could change the result.
**Step:** I: the rated voltage is printed on the label and reading it again gives the same number. The result is fixed, so I is not an experiment.
**Step:** II: the time until the next packet arrives varies from one packet to the next and cannot be known beforehand. That is an experiment.
**Step:** III: $2(3) - 1 = 5$ every time. The result is fixed, so III is not an experiment. Only II is a probability experiment, which is option 2.

---

:: id=sample-spaces-02 kp=sample-spaces d=1 section=sample-spaces-sec1
? Which of these are probability experiments?

I. Selecting $5$ chips at random from a lot and counting how many are defective.

II. Finding the perimeter of a square with side length $5$ cm.

III. Measuring the thickness of a randomly chosen coating.

1. I only
2. I and III
3. II only
4. II and III
5. I, II and III

**Correct:** 2

**Solution:**
**Step:** Recall the definition. A **probability experiment** is a process that (1) can be repeated under the same conditions, and (2) has a result that cannot be predicted in advance, even though the set of possible results is known.
**Step:** We use the repeatability test: could repeating the process change its result?
**Step:** I: a different random sample of $5$ chips can contain a different number of defective chips, so the count is uncertain. It is an experiment.
**Step:** II: the perimeter is $4 \times 5 = 20$ cm every time, so the result is fixed and it is not an experiment.
**Step:** III: a different randomly chosen coating has a different thickness, so the result changes. It is an experiment. The experiments are I and III, option 2.

---

:: id=sample-spaces-03 kp=sample-spaces d=2 section=sample-spaces-sec1
? Which of these are probability experiments?

I. Computing the mean of the numbers $4, 8, 12$.

II. Rolling $3$ dice and calculating the mean of the three results.

III. Calculating the mean of the five test scores that a lab has already recorded.

1. I only
2. I and II
3. III only
4. II only
5. II and III

**Correct:** 4

**Solution:**
**Step:** Recall the definition. A **probability experiment** is a process that (1) can be repeated under the same conditions, and (2) has a result that cannot be predicted in advance, even though the set of possible results is known.
**Step:** Computing a mean is a calculation, so we must ask whether the numbers going into it are uncertain. The mean of numbers that are already known always comes out the same.
**Step:** I: the mean of $4, 8, 12$ is $8$ every time, so it is not an experiment.
**Step:** II: the dice results are not known until the dice are rolled, and a new roll gives different numbers, so the mean changes from trial to trial. It is an experiment.
**Step:** III: the five scores have already been recorded, so their mean is fixed. It is not an experiment. Only II is, which is option 4.

---

:: id=sample-spaces-04 kp=sample-spaces d=1 section=sample-spaces-sec2
? A drawer holds $6$ grade-A resistors, $3$ grade-B resistors and $1$ grade-C resistor. One resistor is drawn at random and its grade is recorded. List the sample space.

Enter one outcome per box, in any order.

**Input:**
**Answer:** A
**Input:**
**Answer:** B
**Input:**
**Answer:** C
**Order:** any

**Solution:**
**Step:** Recall the definition. The **sample space** $S$ is the set of all possible outcomes of the experiment, written $S = \{\text{outcome}_1, \text{outcome}_2, \dots\}$. It depends on what we record, and each trial produces exactly one outcome of $S$.
**Step:** The sample space lists every result we could record. Here the record is the grade of the resistor drawn, not the number of resistors or the size of the drawer.
**Step:** Three grades are in the drawer: A, B and C. A drawn resistor must be one of these, so each grade is a possible outcome.
**Step:** The counts $6$, $3$ and $1$ do not change which grades are possible. They would matter for how likely each outcome is, but the sample space only lists the outcomes, each once. So $S = \{A, B, C\}$.

---

:: id=sample-spaces-05 kp=sample-spaces d=1 section=sample-spaces-sec2
? A tray holds $4$ units marked P (pass), $2$ marked R (retest) and $1$ marked F (fail). One unit is chosen at random and its mark is recorded. List the sample space.

Enter one outcome per box, in any order.

**Input:**
**Answer:** P
**Input:**
**Answer:** R
**Input:**
**Answer:** F
**Order:** any

**Solution:**
**Step:** Recall the definition. The **sample space** $S$ is the set of all possible outcomes of the experiment, written $S = \{\text{outcome}_1, \text{outcome}_2, \dots\}$. It depends on what we record, and each trial produces exactly one outcome of $S$.
**Step:** We record the mark on the unit chosen, so the possible outcomes are the marks that appear on the tray.
**Step:** The tray has units marked P, R and F, so a chosen unit can show any of these three marks and no other.
**Step:** Each mark is listed once, however many units carry it. Seven units are on the tray, but the sample space is not the list of units, only of the possible results: $S = \{P, R, F\}$.

---

:: id=sample-spaces-06 kp=sample-spaces d=2 section=sample-spaces-sec2
? A cable carries wires coloured red (R), green (G), blue (B) and yellow (Y). One wire is chosen at random and its colour code is recorded. List the sample space.

Enter one outcome per box, in any order.

**Input:**
**Answer:** R
**Input:**
**Answer:** G
**Input:**
**Answer:** B
**Input:**
**Answer:** Y
**Order:** any

**Solution:**
**Step:** Recall the definition. The **sample space** $S$ is the set of all possible outcomes of the experiment, written $S = \{\text{outcome}_1, \text{outcome}_2, \dots\}$. It depends on what we record, and each trial produces exactly one outcome of $S$.
**Step:** The recorded quantity is the colour code of the chosen wire. Every wire in the cable has one of the four colours, so a wire chosen at random shows one of them.
**Step:** The possible results are therefore R, G, B and Y, and each of them can occur because the cable carries a wire of that colour.
**Step:** Listing each possible result once gives $S = \{R, G, B, Y\}$. A common slip is to answer with a number, such as $4$ colours; that counts the outcomes, but the sample space lists them.

---

:: id=sample-spaces-07 kp=sample-spaces d=2 section=sample-spaces-sec2
? Three bits are sent over a noisy link, and we record the number of bits that arrive in error. List the sample space.

Enter one outcome per box, in any order.

**Input:**
**Answer:** 0
**Input:**
**Answer:** 1
**Input:**
**Answer:** 2
**Input:**
**Answer:** 3
**Order:** any

**Solution:**
**Step:** Recall the definition. The **sample space** $S$ is the set of all possible outcomes of the experiment, written $S = \{\text{outcome}_1, \text{outcome}_2, \dots\}$. It depends on what we record, and each trial produces exactly one outcome of $S$.
**Step:** The record is the count of bits in error out of three, so each outcome is a whole number. We find the smallest and the largest and then check what lies between.
**Step:** The smallest count is $0$, when all three bits arrive correctly. The largest is $3$, when every bit is in error.
**Step:** One error or two errors are also possible, so every whole number from $0$ to $3$ can happen. The sample space is $S = \{0, 1, 2, 3\}$. It does not contain $4$, since only three bits are sent.

---

:: id=sample-spaces-08 kp=sample-spaces d=2 section=sample-spaces-sec2
? A technician tests $2$ sensors and records the number that pass. List the sample space.

Enter one outcome per box, in any order.

**Input:**
**Answer:** 0
**Input:**
**Answer:** 1
**Input:**
**Answer:** 2
**Order:** any

**Solution:**
**Step:** Recall the definition. The **sample space** $S$ is the set of all possible outcomes of the experiment, written $S = \{\text{outcome}_1, \text{outcome}_2, \dots\}$. It depends on what we record, and each trial produces exactly one outcome of $S$.
**Step:** The record is the number of sensors that pass among the two tested. It is a count, so we look for the smallest and largest possible values.
**Step:** The fewest that can pass is $0$, when both fail, and the most is $2$, when both pass.
**Step:** One sensor can pass while the other fails, so $1$ is possible too. Therefore $S = \{0, 1, 2\}$. The outcome "pass, fail" is a different record (it keeps the order), and it would give a larger sample space; here we only record how many passed.

---

:: id=sample-spaces-09 kp=sample-spaces d=3 section=sample-spaces-sec2
? Two dice are rolled and we record the **larger** of the two numbers (if they match, that number). List the sample space.

Enter one outcome per box, in any order.

**Input:**
**Answer:** 1
**Input:**
**Answer:** 2
**Input:**
**Answer:** 3
**Input:**
**Answer:** 4
**Input:**
**Answer:** 5
**Input:**
**Answer:** 6
**Order:** any

**Solution:**
**Step:** Recall the definition. The **sample space** $S$ is the set of all possible outcomes of the experiment, written $S = \{\text{outcome}_1, \text{outcome}_2, \dots\}$. It depends on what we record, and each trial produces exactly one outcome of $S$.
**Step:** The record is not the sum or the pair of numbers, but the larger value. The larger value is always one of the faces, so it is a whole number from $1$ to $6$.
**Step:** Check the smallest value. The larger of two numbers is $1$ only when both dice show $1$, which can happen, so $1$ is in the sample space.
**Step:** Check the largest value. It is $6$ whenever at least one die shows $6$, so $6$ is possible, and $7$ and above are not, since no die shows more than $6$.
**Step:** Every value in between is possible too: for $k$ from $2$ to $5$, roll $k$ on one die and a number at most $k$ on the other. So $S = \{1, 2, 3, 4, 5, 6\}$, six outcomes.

---

:: id=sample-spaces-10 kp=sample-spaces d=1 section=sample-spaces-sec3
? A spinner has $8$ equal sections numbered $1$ to $8$, and the number it lands on is recorded. List the event that the number is divisible by $4$.

Enter one outcome per box, in any order.

**Input:**
**Answer:** 4
**Input:**
**Answer:** 8
**Order:** any

**Solution:**
**Step:** Recall the definition. An **event** is a subset of the sample space $S$: a collection of outcomes. The event *happens* on a trial exactly when the outcome is one of its members, so
$$A = \{\text{outcomes of } S \text{ that match the description}\}, \qquad A \subseteq S.$$
**Step:** The sample space is $S = \{1, 2, 3, 4, 5, 6, 7, 8\}$. An event is built by going through $S$ and keeping the outcomes that match the description.
**Step:** "Divisible by $4$" keeps the numbers that $4$ divides with no remainder. Going through the list: $1, 2, 3$ are too small, $4$ works, $5, 6, 7$ do not, and $8 = 2 \cdot 4$ works.
**Step:** The event is $\{4, 8\}$. Both outcomes are in $S$, and no multiple of $4$ in $S$ was left out.

---

:: id=sample-spaces-11 kp=sample-spaces d=2 section=sample-spaces-sec3
? A spinner has $10$ equal sections numbered $1$ to $10$, and the number it lands on is recorded. List the event that the number is a perfect square.

Enter one outcome per box, in any order.

**Input:**
**Answer:** 1
**Input:**
**Answer:** 4
**Input:**
**Answer:** 9
**Order:** any

**Solution:**
**Step:** Recall the definition. An **event** is a subset of the sample space $S$: a collection of outcomes. The event *happens* on a trial exactly when the outcome is one of its members, so
$$A = \{\text{outcomes of } S \text{ that match the description}\}, \qquad A \subseteq S.$$
**Step:** Start from the sample space $S = \{1, 2, \dots, 10\}$ and keep the outcomes that match "perfect square", meaning the square of a whole number.
**Step:** The squares are $1^2 = 1$, $2^2 = 4$ and $3^2 = 9$. The next square, $4^2 = 16$, is bigger than $10$, so it is not in $S$.
**Step:** The event is $\{1, 4, 9\}$. Note that $1$ counts, since $1 = 1^2$. It is easy to forget the smallest one.

---

:: id=sample-spaces-12 kp=sample-spaces d=2 section=sample-spaces-sec3
? Two fair dice are rolled and the sum is recorded, so $S = \{2, 3, \dots, 12\}$. List the event that the sum is greater than $9$.

Enter one outcome per box, in any order.

**Input:**
**Answer:** 10
**Input:**
**Answer:** 11
**Input:**
**Answer:** 12
**Order:** any

**Solution:**
**Step:** Recall the definition. An **event** is a subset of the sample space $S$: a collection of outcomes. The event *happens* on a trial exactly when the outcome is one of its members, so
$$A = \{\text{outcomes of } S \text{ that match the description}\}, \qquad A \subseteq S.$$
**Step:** We go through the sample space and keep the outcomes that match the description "the sum is greater than $9$".
**Step:** "Greater than $9$" is strict, so $9$ itself is not included. The next values are $10$, $11$ and $12$, and $12$ is the largest sum possible, since $6 + 6 = 12$.
**Step:** The event is $\{10, 11, 12\}$. Had the question said "at least $9$", we would also include $9$.

---

:: id=sample-spaces-13 kp=sample-spaces d=2 section=sample-spaces-sec3
? Two sensors each report an integer from $1$ to $4$, and the total of the two readings is recorded, so $S = \{2, 3, \dots, 8\}$. List the event that the total is less than $5$.

Enter one outcome per box, in any order.

**Input:**
**Answer:** 2
**Input:**
**Answer:** 3
**Input:**
**Answer:** 4
**Order:** any

**Solution:**
**Step:** Recall the definition. An **event** is a subset of the sample space $S$: a collection of outcomes. The event *happens* on a trial exactly when the outcome is one of its members, so
$$A = \{\text{outcomes of } S \text{ that match the description}\}, \qquad A \subseteq S.$$
**Step:** Read the sample space: the smallest total is $1 + 1 = 2$ and the largest is $4 + 4 = 8$. The event keeps the outcomes of $S$ that are less than $5$.
**Step:** "Less than $5$" is strict, so $5$ is excluded. The outcomes of $S$ below $5$ are $2$, $3$ and $4$.
**Step:** The event is $\{2, 3, 4\}$. Nothing smaller than $2$ appears, because $2$ is already the smallest possible total.

---

:: id=sample-spaces-14 kp=sample-spaces d=3 section=sample-spaces-sec3
? Two fair dice are rolled and the sum is recorded, so $S = \{2, 3, \dots, 12\}$. List the event that the sum is a prime number.

Enter one outcome per box, in any order.

**Input:**
**Answer:** 2
**Input:**
**Answer:** 3
**Input:**
**Answer:** 5
**Input:**
**Answer:** 7
**Input:**
**Answer:** 11
**Order:** any

**Solution:**
**Step:** Recall the definition. An **event** is a subset of the sample space $S$: a collection of outcomes. The event *happens* on a trial exactly when the outcome is one of its members, so
$$A = \{\text{outcomes of } S \text{ that match the description}\}, \qquad A \subseteq S.$$
**Step:** A prime number is greater than $1$ and divisible only by $1$ and itself. We test each outcome of $S$ in turn.
**Step:** $2$ is prime (the smallest prime), $3$ is prime, $4 = 2 \cdot 2$ is not, $5$ is prime, $6$ and $8$ and $10$ are even and bigger than $2$ so they are not, and $9 = 3 \cdot 3$ is not.
**Step:** $7$ is prime and $11$ is prime, while $12$ is even, so it is not. The outcomes that pass the test are $2, 3, 5, 7, 11$.
**Step:** The event is $\{2, 3, 5, 7, 11\}$. A check: $2$ is in $S$ because two ones sum to $2$, so we should not leave out the only even prime.

---

:: id=sample-spaces-15 kp=sample-spaces d=3 section=sample-spaces-sec4
? A transmitter sends two bits, each $0$ or $1$. Complete the tree of the ordered results $(\text{first}, \text{second})$.

**Tree:** \text{Bits}
- 0 =>
  - 0 => (0, \blank{0})
  - \blank{1} => (0, 1)
- 1 =>
  - 0 => (1, 0)
  - 1 => (\blank{1}, \blank{1})

**Solution:**
**Step:** Recall how a tree diagram represents a sample space. Each stage of the experiment adds a set of branches, each full path from the start to an end is one outcome, and with $m_1, m_2, \dots$ branches per stage the number of outcomes is
$$N = m_1 \times m_2 \times \cdots.$$
**Step:** Each bit can be $0$ or $1$ whatever the first bit was, so every first-stage branch splits into the same two branches, $0$ and $1$.
**Step:** Under the first bit $0$, the two branches give the pairs $(0, 0)$ and $(0, 1)$. The first blank is the second bit of $(0, 0)$, which is $0$, and the second blank is the branch leading to $(0, 1)$, which is $1$.
**Step:** Under the first bit $1$, the pairs are $(1, 0)$ and $(1, 1)$. In the last pair both entries are $1$, which fills the last two blanks.
**Step:** The tree has four ends, so the sample space has four outcomes. A path's label is built by reading the branch labels from the start to the end.

---

:: id=sample-spaces-16 kp=sample-spaces d=3 section=sample-spaces-sec4
? A weld is inspected and the result is G (good) or R (rejected). A rejected weld is repaired and inspected one more time (G or R). A good weld is not inspected again. Complete the tree.

**Tree:** \text{Weld}
- \blank{G} => \blank{G}
- R =>
  - G => (R, \blank{G})
  - \blank{R} => (R, \blank{R})

**Solution:**
**Step:** Recall how a tree diagram represents a sample space. Each stage adds a set of branches, each full path from the start to an end is one outcome, and a branch that triggers a stopping rule ends its path early.
**Step:** The first inspection has two possible results, G and R, so two branches leave the start. The first blank is the branch G, and a good weld stops there.
**Step:** A good weld is never inspected again, so the G branch ends and its outcome is just G. That fills the first node blank.
**Step:** A rejected weld is inspected once more, so the R branch splits into G and R. The outcomes are the ordered pairs $(R, G)$ and $(R, R)$, which fills the second-stage blanks.
**Step:** There are three branch ends, so the sample space has three outcomes: $\{G, (R, G), (R, R)\}$, not four.

---

:: id=sample-spaces-17 kp=sample-spaces d=2 section=sample-spaces-sec5
? Which experiment has a **discrete** sample space?

1. The time, in milliseconds, for a sensor to settle
2. The length of a cable cut from a roll, in metres
3. The number of bit errors in a block of $500$ bits
4. The temperature of a processor, in degrees Celsius
5. The current through a resistor, in amperes

**Correct:** 3

**Solution:**
**Step:** Recall the two kinds of sample space. A **discrete** sample space has outcomes that can be listed (finitely many, or countably many, like $0, 1, 2, \dots$). A **continuous** one is an interval of values, such as $0 \le x \le 10$, which cannot be listed.
**Step:** A discrete sample space is a list of separate outcomes, such as whole numbers. A continuous one is an interval of values that cannot be listed.
**Step:** Settling time, cable length, temperature and current are all measurements, and each can take any value in a range, such as $12.307$ ms or $0.0412$ A. Options 1, 2, 4 and 5 are continuous.
**Step:** The number of bit errors in $500$ bits is a count. It can only be $0, 1, 2, \dots, 500$, which is a list of separate whole numbers, so option 3 is discrete.

---

:: id=sample-spaces-18 kp=sample-spaces d=4 section=sample-spaces-sec4
? A monitor takes up to $3$ readings, each H (high) or L (low). If the first two readings are both H, it stops and takes no third reading. The readings are recorded in order. How many outcomes are in the sample space?

**Answer:** 7

**Solution:**
**Step:** Recall how a tree diagram represents a sample space. Each stage adds a set of branches, each full path from the start to an end is one outcome, and with $m_1, m_2, \dots$ branches per stage the number of outcomes is
$$N = m_1 \times m_2 \times \cdots.$$
**Step:** Draw the tree stage by stage and count the ends. The first reading has two branches, H and L, and the second reading splits each of them again, giving four paths so far: HH, HL, LH, LL.
**Step:** The path HH stops, so it is a complete outcome with no third reading. That is $1$ outcome.
**Step:** The other three paths, HL, LH and LL, each go on to a third reading with two branches, H and L. That is $3 \times 2 = 6$ outcomes: HLH, HLL, LHH, LHL, LLH, LLL.
**Step:** Add the two groups: $1 + 6 = 7$ outcomes. A check by subtraction: without the stopping rule there would be $2 \cdot 2 \cdot 2 = 8$ paths, and the rule merges the two paths that start HH into one outcome, so $8 - 1 = 7$.

---

:: id=sample-spaces-19 kp=sample-spaces d=4 section=sample-spaces-sec4
? A packet is transmitted up to $3$ times and stops at the first success. Each attempt is recorded as S (success) or F (failure), in order. How many outcomes are in the sample space?

**Answer:** 4

**Solution:**
**Step:** Recall how a tree diagram represents a sample space. Each stage adds a set of branches, each full path from the start to an end is one outcome, and a branch that triggers a stopping rule ends its path early.
**Step:** A tree shows the stopping rule. The first attempt has two branches: S and F. The S branch stops, so it is a complete outcome: S.
**Step:** The F branch leads to a second attempt, which splits into S and F. The path FS stops (a success), so it is an outcome.
**Step:** The path FF leads to a third attempt with S and F. After the third attempt there are no more tries, so both FFS and FFF are complete outcomes.
**Step:** List the outcomes: S, FS, FFS, FFF. There are $4$, one for each place where the first success can occur, plus the case of no success at all.

---

:: id=sample-spaces-20 kp=sample-spaces d=5 section=sample-spaces-sec4
? A packet is sent up to $3$ times. Each attempt is acknowledged (A) or lost (L). The sending stops at the first acknowledgement. Complete the tree, where each node shows the string of results so far.

**Tree:** \text{Packet}
- A => A
- L =>
  - \blank{A} => L\blank{A}
  - L =>
    - A => LLA
    - \blank{L} => LL\blank{L}

**Solution:**
**Step:** Recall how a tree diagram represents a sample space. Each stage adds a set of branches, each full path from the start to an end is one outcome, and a branch that triggers a stopping rule ends its path early.
**Step:** The first attempt has two results. If it is acknowledged (A), sending stops, so the A branch is a complete outcome labelled A.
**Step:** If the first attempt is lost (L), a second attempt is made, and it can be A or L. The branch A under L stops, with the outcome LA. That fills the first and second blanks, both A.
**Step:** The branch L under L means two losses in a row, so a third attempt is made. It can be acknowledged (LLA) or lost (LLL). After the third attempt there are no more tries, so both are complete outcomes.
**Step:** The last blanks are therefore L, giving the outcome LLL. The tree has four ends: A, LA, LLA, LLL.
**Step:** A check: each end corresponds to one place where the sending stops, and the four outcomes are all different strings, so none is repeated and none is missing.

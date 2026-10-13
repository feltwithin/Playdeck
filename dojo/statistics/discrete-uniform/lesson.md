---
topic: discrete-uniform
title: The Discrete Uniform Distribution
order: 190
kps:
  - key: discrete-uniform
    title: The discrete uniform distribution
    prerequisites: [discrete-random-variables/pmf]
---

# Lesson: full
:: id=discrete-uniform-lesson minutes=20 title="The Discrete Uniform Distribution"

## When every value is equally likely
:: role=tutorial kp=discrete-uniform

A test rig picks one of its $6$ sensor channels at random, with no channel favoured. Let $X$ be the channel number. Every value $1, 2, \dots, 6$ has the same chance, so the PMF is flat: the same height above every value.

That is the **discrete uniform distribution**. A random variable $X$ is uniform over a finite set $S$ of values when each value in $S$ is equally likely. Since the probabilities must add to $1$, each one has to be $\dfrac{1}{|S|}$, where $|S|$ is the number of values in $S$:

$$f(x) = \begin{cases} \dfrac{1}{|S|}, & x \in S, \\[6pt] 0, & \text{otherwise.} \end{cases}$$

We write $X \sim U\{s_1, s_2, \dots, s_n\}$ for "X is uniform over these values". For example, $T \sim U\{1, 2, 4\}$ has $|S| = 3$, so $f(1) = f(2) = f(4) = \tfrac13$ and $f(t) = 0$ for any other $t$.

**Counting the values.** When $S$ is every integer from $a$ to $b$, the number of values is

$$|S| = b - a + 1.$$

Do not forget the $+1$. Both ends are included, so $\{4, 5\}$ has $5 - 4 + 1 = 2$ values, not $1$. When the values are not consecutive, such as $\{2, 3, 5, 6, 9\}$, just count them: here $|S| = 5$.

**Probabilities of events.** Each value in $S$ carries the same probability $\tfrac{1}{|S|}$. So the probability of any event is

$$P(\text{event}) = \frac{\text{number of values in } S \text{ that satisfy the event}}{|S|}.$$

The work is counting the values that fit, and then dividing by $|S|$.

---

## Example: the probability at a single value
:: role=example kp=discrete-uniform id=discrete-uniform-sec1

A calibration routine picks a test frequency step at random from the steps $12, 13, \dots, 30$. Let $X$ be the chosen step, so $X \sim U\{12, 13, \dots, 30\}$. Find $P(X = 25)$.

**Step 1: size of the support.** The steps are consecutive integers from $12$ to $30$, so

$$|S| = 30 - 12 + 1 = 19.$$

The $+1$ is there because step $12$ itself counts.

**Step 2: the PMF.** Every step is equally likely, so $f(x) = \dfrac{1}{19}$ for each of $x = 12, 13, \dots, 30$.

**Step 3: read off the value.** The step $25$ lies between $12$ and $30$, so it is in $S$. Therefore

$$P(X = 25) = f(25) = \frac{1}{19}.$$

Notice that the answer would be exactly the same for any other step in $S$. If we had asked about $P(X = 40)$, the value $40$ is not in $S$, so the probability would be $0$.

---

:: role=check kp=discrete-uniform id=discrete-uniform-lesson-check-1
? A buffer address is picked at random from $5, 6, \dots, 40$. Find the probability that it is address $17$.

**Answer:** \frac{1}{36}

**Solution:**
**Step:** Recall that for consecutive integers $a, \dots, b$ the number of values is $|S| = b - a + 1$, and for a discrete uniform variable $P(X = x) = \dfrac{1}{|S|}$. The addresses are consecutive integers from $5$ to $40$, so $|S| = 40 - 5 + 1 = 36$. Every address has the same probability.
**Step:** Address $17$ is in $S$, so its probability is $\dfrac{1}{|S|} = \dfrac{1}{36}$.

---

:: role=check kp=discrete-uniform id=discrete-uniform-lesson-check-1b
? A memory test visits one of the addresses $10, 20, 30, 40, 50, 60, 70$ chosen at random. Find the probability that it visits address $30$.

**Answer:** \frac{1}{7}

**Solution:**
**Step:** Recall that for a discrete uniform variable $P(X = x) = \dfrac{1}{|S|}$, where $|S|$ is the number of values; the formula $b - a + 1$ only counts consecutive integers. These values are not consecutive, so we cannot use $b - a + 1$. Instead we count them: $10, 20, 30, 40, 50, 60, 70$ is $7$ values, so $|S| = 7$.
**Step:** Each address is equally likely, and $30$ is one of them, so $P(X = 30) = \dfrac{1}{7}$.

---

## Example: a probability over an unbounded interval
:: role=example kp=discrete-uniform id=discrete-uniform-sec2

A packet generator draws a payload size class at random from $X \sim U\{4, 5, \dots, 23\}$. Find $P(X \ge 15)$.

**Step 1: size of the support.** $|S| = 23 - 4 + 1 = 20$, so each class has probability $\dfrac{1}{20}$.

**Step 2: list the values that fit.** The event $X \ge 15$ asks for the classes that are at least $15$. Inside $S$ these are $15, 16, \dots, 23$. The inequality is "at least", so $15$ itself counts.

**Step 3: count them.** Again both ends are included, so there are $23 - 15 + 1 = 9$ of them.

**Step 4: add up the probabilities.** Nine values, each with probability $\tfrac{1}{20}$:

$$P(X \ge 15) = 9 \cdot \frac{1}{20} = \frac{9}{20}.$$

A quick check: the answer is a little under one half, and $15$ to $23$ is a little under half of the range $4$ to $23$.

---

:: role=check kp=discrete-uniform id=discrete-uniform-lesson-check-2
? Let $X \sim U\{1, 2, \dots, 50\}$. Find $P(X \le 12)$.

**Answer:** \frac{6}{25}

**Solution:**
**Step:** Recall that for a discrete uniform variable $P(X \in A) = \dfrac{|A|}{|S|}$. $|S| = 50$, so each value has probability $\tfrac{1}{50}$. The values with $X \le 12$ are $1, 2, \dots, 12$, and $12$ itself is included.
**Step:** There are $12$ of them, so $P(X \le 12) = \dfrac{12}{50} = \dfrac{6}{25}$.

---

:: role=check kp=discrete-uniform id=discrete-uniform-lesson-check-2b
? Let $X \sim U\{10, 11, \dots, 29\}$. Find $P(X > 24)$.

**Answer:** \frac{1}{4}

**Solution:**
**Step:** Recall that for a discrete uniform variable $P(X \in A) = \dfrac{|A|}{|S|}$ and $|S| = b - a + 1$. $|S| = 29 - 10 + 1 = 20$. The sign is "greater than", so $24$ does not count: the values that fit are $25, 26, 27, 28, 29$.
**Step:** That is $5$ values, so $P(X > 24) = \dfrac{5}{20} = \dfrac{1}{4}$.

---

## Example: a probability over a bounded interval
:: role=example kp=discrete-uniform id=discrete-uniform-sec3

Let $X \sim U\{3, 4, \dots, 22\}$. Find $P(6 \le X < 14)$.

**Step 1: size of the support.** $|S| = 22 - 3 + 1 = 20$, so each value has probability $\dfrac{1}{20}$.

**Step 2: read the two ends of the interval.** The left end is $6 \le X$, which includes $6$. The right end is $X < 14$, which leaves out $14$, so the largest value that counts is $13$. Mixed signs like this are where mistakes happen, so we check each end on its own.

**Step 3: count.** The values are $6, 7, \dots, 13$, which is $13 - 6 + 1 = 8$ values.

**Step 4: probability.**

$$P(6 \le X < 14) = \frac{8}{20} = \frac{2}{5}.$$

---

:: role=check kp=discrete-uniform id=discrete-uniform-lesson-check-3
? Let $X \sim U\{1, 2, \dots, 40\}$. Find $P(11 < X \le 25)$.

**Answer:** \frac{7}{20}

**Solution:**
**Step:** Recall that for a discrete uniform variable $P(X \in A) = \dfrac{|A|}{|S|}$. $|S| = 40$. The left end $11 < X$ leaves out $11$, so the first value that counts is $12$. The right end $X \le 25$ includes $25$.
**Step:** The values are $12, 13, \dots, 25$, which is $25 - 12 + 1 = 14$ values, so $P = \dfrac{14}{40} = \dfrac{7}{20}$.

---

:: role=check kp=discrete-uniform id=discrete-uniform-lesson-check-3b
? Let $X \sim U\{0, 1, \dots, 15\}$. Find $P(3 < X < 9)$.

**Answer:** \frac{5}{16}

**Solution:**
**Step:** Recall that for a discrete uniform variable $P(X \in A) = \dfrac{|A|}{|S|}$ and $|S| = b - a + 1$. Here $|S| = 15 - 0 + 1 = 16$, because $0$ is a value too. Both signs are strict, so $3$ and $9$ are both left out.
**Step:** The values that fit are $4, 5, 6, 7, 8$, which is $5$ values. So $P(3 < X < 9) = \dfrac{5}{16}$.

---

# Lesson: recap
:: id=discrete-uniform-recap minutes=3 title="The discrete uniform distribution: recap"

## The rules
:: role=tutorial kp=discrete-uniform

**Uniform over $S$.** Every value has probability $\dfrac{1}{|S|}$. For consecutive integers $a$ to $b$, $|S| = b - a + 1$. Otherwise count the values.

**Probabilities.** Count the values of $S$ that satisfy the event and divide by $|S|$. Read each end of an interval on its own: $<$ and $>$ leave the end out, $\le$ and $\ge$ keep it.

---

## Example: a probability
:: role=example kp=discrete-uniform

$X \sim U\{5, 6, \dots, 24\}$, so $|S| = 20$. The values with $9 < X \le 14$ are $10, \dots, 14$, which is $5$ values, so $P = \dfrac{5}{20} = \dfrac14$.


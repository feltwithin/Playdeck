---
topic: discrete-uniform
title: The Discrete Uniform Distribution
order: 190
kps:
  - key: discrete-uniform
    title: The discrete uniform distribution
    prerequisites: [discrete-random-variables/pmf]
  - key: discrete-uniform-mean-variance
    title: Mean and variance of a discrete uniform variable
    prerequisites: [discrete-uniform, mean-and-variance-of-rv/linear-functions-of-rv]
---

# Lesson: full
:: id=discrete-uniform-lesson minutes=60 title="The Discrete Uniform Distribution"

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

## Is a uniform model appropriate?
:: role=tutorial kp=discrete-uniform

We should only call a random variable discrete uniform when two things are true:

* the set of possible values is **finite**, and
* every value in it is **equally likely**.

Two traps come up often.

**Measured quantities.** A voltage, a time or a length can take any real value in an interval, so the support is not a finite list. A discrete uniform model is the wrong choice.

**Counts with no upper limit, or with unequal chances.** The number of faulty chips in a batch could in principle be $0, 1, 2, \dots$, and small counts are much more likely than huge ones. The values are not equally likely, so the model fails even if we cap the count at a large number.

Fair dice, random draws from a numbered list, and a random pick of a channel or a slot are the usual cases that do fit.

---

## Example: deciding which variables are uniform
:: role=example kp=discrete-uniform id=discrete-uniform-sec4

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

:: role=check kp=discrete-uniform id=discrete-uniform-lesson-check-4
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

:: role=check kp=discrete-uniform id=discrete-uniform-lesson-check-4b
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
:: role=example kp=discrete-uniform id=discrete-uniform-sec5

A test rig picks one of its $16$ ports at random, with no port favoured. Ports are numbered $1$ to $16$. What is the probability that the port number is at least $11$?

**Step 1: define the variable and decide it is uniform.** Let $X$ be the port number. The values are finite and equally likely, so $X \sim U\{1, 2, \dots, 16\}$ and $|S| = 16 - 1 + 1 = 16$.

**Step 2: translate the question.** "At least $11$" means $X \ge 11$.

**Step 3: count.** The ports that fit are $11, 12, \dots, 16$, which is $16 - 11 + 1 = 6$ ports.

**Step 4: probability.**

$$P(X \ge 11) = \frac{6}{16} = \frac{3}{8}.$$

---

:: role=check kp=discrete-uniform id=discrete-uniform-lesson-check-5
? A wafer is picked at random from a lot numbered $1$ to $25$. What is the probability that its number is less than $8$?

**Answer:** \frac{7}{25}

**Solution:**
**Step:** Recall that for a discrete uniform variable $P(X \in A) = \dfrac{|A|}{|S|}$ and $|S| = b - a + 1$. Let $X$ be the wafer number, so $X \sim U\{1, 2, \dots, 25\}$ with $|S| = 25$. "Less than $8$" is $X < 8$, which leaves out $8$.
**Step:** The wafers that fit are $1, 2, \dots, 7$, which is $7$ wafers, so $P(X < 8) = \dfrac{7}{25}$.

---

:: role=check kp=discrete-uniform id=discrete-uniform-lesson-check-5b
? A retry delay, in whole milliseconds, is drawn so that every value from $200$ to $249$ inclusive is equally likely. What is the probability that the delay is less than $215$ ms?

**Answer:** \frac{3}{10}

**Solution:**
**Step:** Recall that for a discrete uniform variable $P(X \in A) = \dfrac{|A|}{|S|}$ and $|S| = b - a + 1$. Let $X$ be the delay. Then $X \sim U\{200, \dots, 249\}$ and $|S| = 249 - 200 + 1 = 50$.
**Step:** "Less than $215$" gives the values $200, 201, \dots, 214$, which is $214 - 200 + 1 = 15$ values. So $P = \dfrac{15}{50} = \dfrac{3}{10}$.

---

## The mean and variance of a uniform variable
:: role=tutorial kp=discrete-uniform-mean-variance

Take $X \sim U\{a, a+1, \dots, b\}$, every integer from $a$ to $b$. Let $n = |S| = b - a + 1$.

**The mean.** The values are spread evenly, so the PMF balances at its middle:

$$E[X] = \frac{a + b}{2}.$$

Why? Pair the smallest and largest values: $a + b$. Pair the second smallest and second largest: $(a+1) + (b-1) = a + b$ again. Every pair adds to $a + b$, so the average of the values is $\dfrac{a+b}{2}$, the midpoint of the list.

**The variance.**

$$\operatorname{Var}[X] = \frac{n^2 - 1}{12}, \qquad n = b - a + 1.$$

Notice that it depends only on $n$, the number of values, not on where they sit. That makes sense: moving every value up by $c$ shifts the mean by $c$ but leaves the spread unchanged, since $\operatorname{Var}[X + c] = \operatorname{Var}[X]$. So $U\{1, 2, 3\}$ and $U\{101, 102, 103\}$ have the same variance.

Check the formula on $U\{1, 2, 3\}$. The mean is $2$, $E[X^2] = \dfrac{1 + 4 + 9}{3} = \dfrac{14}{3}$, so $\operatorname{Var}[X] = \dfrac{14}{3} - 4 = \dfrac{2}{3}$. The formula gives $\dfrac{3^2 - 1}{12} = \dfrac{8}{12} = \dfrac23$. ✓.

The standard deviation is $\sigma = \sqrt{\operatorname{Var}[X]}$. If a decimal is asked for, take the square root first and round only at the end.

---

## Example: the mean
:: role=example kp=discrete-uniform-mean-variance id=discrete-uniform-mean-variance-sec1

A test fixture has $24$ slots numbered $1$ to $24$, and one is chosen at random. What is the expected slot number?

**Step 1: the model.** The choice is finite and equally likely, so $X \sim U\{1, 2, \dots, 24\}$ with $a = 1$ and $b = 24$.

**Step 2: apply the formula.**

$$E[X] = \frac{a + b}{2} = \frac{1 + 24}{2} = 12.5.$$

**Step 3: interpret.** The mean is the midpoint of the list. It is not a slot number, which is fine: it is the long-run average of many draws.

---

:: role=check kp=discrete-uniform-mean-variance id=discrete-uniform-mean-variance-lesson-check-1
? An 8-bit ADC code is equally likely to be any integer from $0$ to $255$. Find the expected code.

**Answer:** 127.5

**Solution:**
**Step:** Recall that for a discrete uniform variable on $a, \dots, b$ with $n = b - a + 1$ values, $E(X) = \dfrac{a + b}{2}$ and $\operatorname{Var}(X) = \dfrac{n^2 - 1}{12}$. The code is $X \sim U\{0, 1, \dots, 255\}$, so $a = 0$ and $b = 255$.
**Step:** $E[X] = \dfrac{0 + 255}{2} = 127.5$, the midpoint of the range.

---

:: role=check kp=discrete-uniform-mean-variance id=discrete-uniform-mean-variance-lesson-check-1b
? A temperature offset, in whole degrees, is equally likely to be any integer from $-4$ to $10$. Find its expected value.

**Answer:** 3

**Solution:**
**Step:** Recall that for a discrete uniform variable on $a, \dots, b$ with $n = b - a + 1$ values, $E(X) = \dfrac{a + b}{2}$ and $\operatorname{Var}(X) = \dfrac{n^2 - 1}{12}$. $X \sim U\{-4, -3, \dots, 10\}$, so $a = -4$ and $b = 10$. A negative end point just goes into the formula as it is.
**Step:** $E[X] = \dfrac{-4 + 10}{2} = \dfrac{6}{2} = 3$.

---

## Example: the variance
:: role=example kp=discrete-uniform-mean-variance id=discrete-uniform-mean-variance-sec2

A fair $10$-sided die has faces labelled $11$ through $20$. What is the variance of the number rolled?

**Step 1: the model.** $X \sim U\{11, 12, \dots, 20\}$.

**Step 2: count the values.** The variance formula needs $n$, not the labels:

$$n = 20 - 11 + 1 = 10.$$

**Step 3: apply the formula.**

$$\operatorname{Var}[X] = \frac{n^2 - 1}{12} = \frac{10^2 - 1}{12} = \frac{99}{12} = \frac{33}{4} = 8.25.$$

**Step 4: sanity check.** The spread is the same as that of $U\{1, \dots, 10\}$, because the labels have only been shifted by $10$, and shifting does not change the variance.

---

:: role=check kp=discrete-uniform-mean-variance id=discrete-uniform-mean-variance-lesson-check-2
? A fair die has faces labelled $1$ to $6$. Find the variance of the number rolled.

**Answer:** \frac{35}{12}

**Solution:**
**Step:** Recall that for a discrete uniform variable on $a, \dots, b$ with $n = b - a + 1$ values, $\operatorname{Var}(X) = \dfrac{n^2 - 1}{12}$. $X \sim U\{1, \dots, 6\}$, so $n = 6 - 1 + 1 = 6$.
**Step:** $\operatorname{Var}[X] = \dfrac{6^2 - 1}{12} = \dfrac{35}{12}$, about $2.92$.

---

:: role=check kp=discrete-uniform-mean-variance id=discrete-uniform-mean-variance-lesson-check-2b
? A signed offset is equally likely to be any integer from $-3$ to $3$. Find its variance.

**Answer:** 4

**Solution:**
**Step:** Recall that for a discrete uniform variable on $a, \dots, b$ with $n = b - a + 1$ values, $\operatorname{Var}(X) = \dfrac{n^2 - 1}{12}$. The values are $-3, -2, \dots, 3$, so $n = 3 - (-3) + 1 = 7$. Be careful with the double negative when counting.
**Step:** $\operatorname{Var}[X] = \dfrac{7^2 - 1}{12} = \dfrac{48}{12} = 4$.

---

# Lesson: recap
:: id=discrete-uniform-recap minutes=6 title="The discrete uniform distribution: recap"

## The rules
:: role=tutorial kp=discrete-uniform

**Uniform over $S$.** Every value has probability $\dfrac{1}{|S|}$. For consecutive integers $a$ to $b$, $|S| = b - a + 1$. Otherwise count the values.

**Probabilities.** Count the values of $S$ that satisfy the event and divide by $|S|$. Read each end of an interval on its own: $<$ and $>$ leave the end out, $\le$ and $\ge$ keep it.

**Is it uniform?** The values must be finite and equally likely. Measured quantities, unbounded counts and sums of dice fail.

**Mean and variance** for $U\{a, \dots, b\}$ with $n = b - a + 1$:

$$E[X] = \frac{a + b}{2}, \qquad \operatorname{Var}[X] = \frac{n^2 - 1}{12}.$$

---

## Example: a probability
:: role=example kp=discrete-uniform

$X \sim U\{5, 6, \dots, 24\}$, so $|S| = 20$. The values with $9 < X \le 14$ are $10, \dots, 14$, which is $5$ values, so $P = \dfrac{5}{20} = \dfrac14$.

---

## Example: mean and variance
:: role=example kp=discrete-uniform-mean-variance

$X \sim U\{3, 4, \dots, 14\}$. Here $n = 12$, so $E[X] = \dfrac{3 + 14}{2} = 8.5$ and $\operatorname{Var}[X] = \dfrac{12^2 - 1}{12} = \dfrac{143}{12}$.
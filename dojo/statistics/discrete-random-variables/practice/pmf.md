:: id=pmf-01 kp=pmf d=1 section=pmf-sec1
? Which of these are discrete random variables?

I. The number of sensors in a shipment of $200$ that arrive damaged.

II. The length of a wire, in millimetres.

III. The number of solder joints that fail inspection on a board.

1. I only
2. I and III only
3. II and III only
4. I, II and III
5. II only

**Correct:** 2

**Solution:**
**Step:** Recall the definition. A **random variable** $X$ assigns a number to each outcome of an experiment. It is **discrete** when its possible values (its support) can be listed, whether the list is finite or endless, like $0, 1, 2, \dots$.
**Step:** A random variable is discrete when its possible values can be listed. We test each statement for that.
**Step:** Statement I counts damaged sensors, with possible values $0, 1, \dots, 200$. That is a finite list, so it is discrete.
**Step:** Statement II is a length. It can be any positive real number, so its values form an interval and cannot be listed. It is not discrete.
**Step:** Statement III counts failed joints: $0, 1, 2, \dots$. That list can be written in order, so it is discrete. The discrete ones are I and III, which is option 2.

---

:: id=pmf-02 kp=pmf d=2 section=pmf-sec1
? Which of these are discrete random variables?

I. The number of alarms a monitor raises during one shift.

II. The air pressure in a pipe at noon, in kPa.

III. The number of test runs until a unit first passes.

1. I only
2. II only
3. I and II only
4. I and III only
5. II and III only

**Correct:** 4

**Solution:**
**Step:** Recall the definition. A **random variable** $X$ assigns a number to each outcome of an experiment. It is **discrete** when its possible values (its support) can be listed, whether the list is finite or endless, like $0, 1, 2, \dots$.
**Step:** For each statement we ask whether its possible values can be written as a list, finite or endless.
**Step:** Statement I counts alarms. The values $0, 1, 2, \dots$ can be listed, so it is discrete.
**Step:** Statement II is a pressure, which can be any real number in a range. Those values cannot be listed one after another, so it is not discrete.
**Step:** Statement III counts runs until the first pass. The values $1, 2, 3, \dots$ never end, but they can be listed as a sequence, so it is discrete. The discrete ones are I and III, which is option 4.

---

:: id=pmf-03 kp=pmf d=3 section=pmf-sec1
? Which of these are discrete random variables?

I. The number of bits received in error in a $64$-bit word.

II. The number of bits in a byte.

III. The time, in microseconds, between two packet arrivals.

1. I only
2. I and II only
3. I and III only
4. II only
5. I, II and III

**Correct:** 1

**Solution:**
**Step:** Recall the definition. A **discrete random variable** $X$ is a number decided by an experiment, with a support (its possible values) that can be listed, and each value $x$ carries a probability $f(x) = P(X = x)$.
**Step:** Two things are needed for a discrete random variable: its value is decided by an experiment, and its possible values can be listed.
**Step:** Statement I is decided by what the channel does to the word, and its values are $0, 1, \dots, 64$. It is discrete.
**Step:** Statement II is always $8$. Nothing is decided by an experiment, so there is no randomness and it is not a random variable at all.
**Step:** Statement III is a time. It can be any positive real number, so its values form an interval and cannot be listed. It is not discrete. Only I qualifies, which is option 1.

---

:: id=pmf-04 kp=pmf d=1 section=pmf-sec2
? Which of these functions are valid PMFs?

$$f(x) = \begin{cases} 0.5, & x = 1 \\ 0.6, & x = 2 \end{cases} \qquad g(x) = \begin{cases} 0.5, & x = 1 \\ 0.5, & x = 2 \end{cases} \qquad h(x) = \begin{cases} 1.5, & x = 1 \\ -0.5, & x = 2 \end{cases}$$

1. $f$ only
2. $g$ only
3. $f$ and $g$ only
4. $g$ and $h$ only
5. $f$, $g$ and $h$

**Correct:** 2

**Solution:**
**Step:** Recall the two conditions for a valid probability mass function $f(x) = P(X = x)$:
$$0 \le f(x) \le 1 \text{ for every } x, \qquad \sum_x f(x) = 1.$$
**Step:** A valid PMF needs every value between $0$ and $1$, and the values must add to $1$. We test each function against both rules.
**Step:** For $f$, the values add to $0.5 + 0.6 = 1.1$, which is more than $1$. It is not valid.
**Step:** For $g$, the values $0.5$ and $0.5$ are legal probabilities and add to $1$. It is valid.
**Step:** For $h$, the values add to $1.5 - 0.5 = 1$, but $1.5$ is above $1$ and $-0.5$ is below $0$. It fails the first rule. Only $g$ is valid, which is option 2.

---

:: id=pmf-05 kp=pmf d=2 section=pmf-sec2
? Which of these functions are valid PMFs?

$$f(x) = \begin{cases} 0.2, & x = 0 \\ 0.5, & x = 1 \\ 0.3, & x = 2 \end{cases} \qquad g(x) = \begin{cases} 0.2, & x = 0 \\ 0.5, & x = 1 \\ 0.4, & x = 2 \end{cases} \qquad h(x) = \begin{cases} 0.2, & x = 0 \\ 0.5, & x = 1 \end{cases}$$

1. $f$, $g$ and $h$
2. $f$ and $g$ only
3. $f$ only
4. $g$ only
5. $f$ and $h$ only

**Correct:** 3

**Solution:**
**Step:** Recall the two conditions for a valid probability mass function $f(x) = P(X = x)$:
$$0 \le f(x) \le 1 \text{ for every } x, \qquad \sum_x f(x) = 1.$$
**Step:** For each function we check that every value is between $0$ and $1$ and that the total is exactly $1$.
**Step:** For $f$, the values are all legal and $0.2 + 0.5 + 0.3 = 1$. It is valid.
**Step:** For $g$, the total is $0.2 + 0.5 + 0.4 = 1.1$, which is more than $1$. It is not valid.
**Step:** For $h$, the total is $0.2 + 0.5 = 0.7$, which is less than $1$, so some probability is missing. It is not valid. Only $f$ is valid, which is option 3.

---

:: id=pmf-06 kp=pmf d=2 section=pmf-sec2
? Which of these functions are valid PMFs?

$$f(x) = \begin{cases} \tfrac14, & x = 3 \\ \tfrac12, & x = 4 \\ \tfrac14, & x = 5 \end{cases} \qquad g(x) = \begin{cases} 0, & x = 3 \\ \tfrac12, & x = 4 \\ \tfrac12, & x = 5 \end{cases} \qquad h(x) = \begin{cases} \tfrac14, & x = 3 \\ \tfrac12, & x = 4 \\ \tfrac12, & x = 5 \end{cases}$$

1. $f$ only
2. $f$ and $h$ only
3. $g$ only
4. $f$ and $g$ only
5. $f$, $g$ and $h$

**Correct:** 4

**Solution:**
**Step:** Recall the two conditions for a valid probability mass function $f(x) = P(X = x)$:
$$0 \le f(x) \le 1 \text{ for every } x, \qquad \sum_x f(x) = 1.$$
**Step:** We test both rules for each function: every value between $0$ and $1$, and a total of $1$. A value of exactly $0$ is allowed.
**Step:** For $f$, $\tfrac14 + \tfrac12 + \tfrac14 = 1$ and every value is legal. It is valid.
**Step:** For $g$, the value $0$ is allowed (a value of the support that never happens), and $0 + \tfrac12 + \tfrac12 = 1$. It is valid.
**Step:** For $h$, the total is $\tfrac14 + \tfrac12 + \tfrac12 = \tfrac54$, which is more than $1$. It is not valid. So $f$ and $g$ are valid, which is option 4.

---

:: id=pmf-07 kp=pmf d=3 section=pmf-sec2
? Which of these functions are valid PMFs?

$$f(x) = \begin{cases} 0.1, & x = 0 \\ 0.2, & x = 1 \\ 0.3, & x = 2 \\ 0.4, & x = 3 \end{cases} \qquad g(x) = \begin{cases} 0.25, & x = 0 \\ 0.25, & x = 1 \\ 0.25, & x = 2 \\ 0.25, & x = 3 \end{cases} \qquad h(x) = \begin{cases} 0.1, & x = 0 \\ 0.2, & x = 1 \\ 0.3, & x = 2 \\ 0.3, & x = 3 \end{cases}$$

1. $f$ only
2. $g$ only
3. $f$ and $g$ only
4. $g$ and $h$ only
5. $f$, $g$ and $h$

**Correct:** 3

**Solution:**
**Step:** Recall the two conditions for a valid probability mass function $f(x) = P(X = x)$:
$$0 \le f(x) \le 1 \text{ for every } x, \qquad \sum_x f(x) = 1.$$
**Step:** Each function has four values, so the first rule (each value between $0$ and $1$) is easy to see: all the entries are between $0.1$ and $0.4$. The deciding test is the total.
**Step:** For $f$, $0.1 + 0.2 + 0.3 + 0.4 = 1.0$. It is valid.
**Step:** For $g$, $4 \times 0.25 = 1.0$. It is valid.
**Step:** For $h$, $0.1 + 0.2 + 0.3 + 0.3 = 0.9$, which falls short of $1$. It is not valid. So $f$ and $g$ are valid, option 3. Tip: when all the values look fine, adding them is the whole test.

---

:: id=pmf-08 kp=pmf d=4 section=pmf-sec2
? Which of these functions are valid PMFs?

$$f(x) = \frac{x}{10}, \; x = 1, 2, 3, 4 \qquad g(x) = \frac{x}{6}, \; x = 1, 2, 3, 4 \qquad h(x) = \frac{2 - x}{2}, \; x = 0, 1, 2, 3$$

1. $f$ only
2. $g$ only
3. $f$ and $h$ only
4. $f$ and $g$ only
5. $f$, $g$ and $h$

**Correct:** 1

**Solution:**
**Step:** Recall the two conditions for a valid probability mass function $f(x) = P(X = x)$:
$$0 \le f(x) \le 1 \text{ for every } x, \qquad \sum_x f(x) = 1.$$
**Step:** When a PMF is a formula, we first compute its values at each point of the support, then run the two tests.
**Step:** For $f$, the values are $\tfrac{1}{10}, \tfrac{2}{10}, \tfrac{3}{10}, \tfrac{4}{10}$. All are between $0$ and $1$, and they add to $\tfrac{10}{10} = 1$. It is valid.
**Step:** For $g$, the values are $\tfrac16, \tfrac26, \tfrac36, \tfrac46$. The largest is fine, but the total is $\tfrac{10}{6}$, which is more than $1$. It is not valid.
**Step:** For $h$, the values are $1, \tfrac12, 0, -\tfrac12$. They add to $1$, but the last one is negative, so the first rule fails. It is not valid. Only $f$ passes, which is option 1.

---

:: id=pmf-09 kp=pmf d=4 section=pmf-sec2
? Which of these functions are valid PMFs?

$$f(x) = \frac{x}{21}, \; x = 1, \dots, 6 \qquad g(x) = \frac{x}{15}, \; x = 1, \dots, 6 \qquad h(x) = \frac{7 - x}{21}, \; x = 1, \dots, 6$$

1. $f$ only
2. $f$ and $g$ only
3. $f$ and $h$ only
4. $g$ and $h$ only
5. $f$, $g$ and $h$

**Correct:** 3

**Solution:**
**Step:** Recall the two conditions for a valid probability mass function $f(x) = P(X = x)$:
$$0 \le f(x) \le 1 \text{ for every } x, \qquad \sum_x f(x) = 1.$$
**Step:** The support is $1, 2, \dots, 6$, and $1 + 2 + 3 + 4 + 5 + 6 = 21$. We use that total to check each formula.
**Step:** For $f$, the numerators $1, \dots, 6$ add to $21$, so the values add to $\tfrac{21}{21} = 1$. Each value is positive and at most $\tfrac{6}{21}$. It is valid.
**Step:** For $g$, the same numerators give a total of $\tfrac{21}{15}$, which is more than $1$. It is not valid.
**Step:** For $h$, the numerators are $6, 5, 4, 3, 2, 1$, which again add to $21$. The values are all positive, so it is valid. The valid ones are $f$ and $h$, which is option 3.

---

:: id=pmf-10 kp=pmf d=1 section=pmf-sec3
? The number $X$ of failed sensors in a test has the PMF below.

| $x$ | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| $f(x)$ | 0.3 | 0.4 | 0.2 | 0.1 |

Find $P(X \in \{0, 3\})$.

**Answer:** 0.4

**Solution:**
**Step:** Recall how to find the probability of a set $A$ of values from the PMF $f(x) = P(X = x)$:
$$P(X \in A) = \sum_{x \in A} f(x).$$
**Step:** The event is "$X$ is $0$ or $3$". These are separate values that cannot happen together, so the probabilities add.
**Step:** Read the two values from the table: $f(0) = 0.3$ and $f(3) = 0.1$.
**Step:** Add them: $P(X \in \{0, 3\}) = 0.3 + 0.1 = 0.4$. The other values $1$ and $2$ carry the remaining $0.6$.

---

:: id=pmf-11 kp=pmf d=1 section=pmf-sec3
? The number $X$ of defective boards in a small lot has the PMF below.

| $x$ | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| $f(x)$ | 0.25 | 0.35 | 0.3 | 0.1 |

Find $P(X \in \{2, 4\})$.

**Answer:** 0.45

**Solution:**
**Step:** Recall how to find the probability of a set $A$ of values from the PMF $f(x) = P(X = x)$:
$$P(X \in A) = \sum_{x \in A} f(x).$$
**Step:** The event "$X \in \{2, 4\}$" means $X$ is $2$ or $X$ is $4$. We add the probability of each value, since they are separate outcomes.
**Step:** From the table, $f(2) = 0.35$ and $f(4) = 0.1$.
**Step:** $P(X \in \{2, 4\}) = 0.35 + 0.1 = 0.45$.

---

:: id=pmf-12 kp=pmf d=1 section=pmf-sec3
? The number $Y$ of retries needed by a transmission has the PMF below.

| $y$ | 10 | 20 | 30 |
|---|---|---|---|
| $f(y)$ | 0.5 | 0.3 | 0.2 |

Find $P(Y \in \{10, 30\})$.

**Answer:** 0.7

**Solution:**
**Step:** Recall how to find the probability of a set $A$ of values from the PMF $f(x) = P(X = x)$:
$$P(X \in A) = \sum_{x \in A} f(x).$$
**Step:** The set $\{10, 30\}$ lists the values we want. The probability of landing in the set is the sum of the individual probabilities.
**Step:** Read $f(10) = 0.5$ and $f(30) = 0.2$ from the table.
**Step:** $P(Y \in \{10, 30\}) = 0.5 + 0.2 = 0.7$. The left-out value $20$ has probability $0.3$, and $0.7 + 0.3 = 1$.

---

:: id=pmf-13 kp=pmf d=2 section=pmf-sec3
? The number $X$ of faulty relays in a pack has the PMF below.

| $x$ | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| $f(x)$ | 0.1 | 0.3 | 0.2 | 0.25 | 0.15 |

Find $P(X \in \{1, 3, 4\})$.

**Answer:** 0.7

**Solution:**
**Step:** Recall how to find the probability of a set $A$ of values from the PMF $f(x) = P(X = x)$:
$$P(X \in A) = \sum_{x \in A} f(x).$$
**Step:** We want the probability that $X$ is $1$, $3$ or $4$. Because these values exclude each other, we add their probabilities.
**Step:** Read each one from the table: $f(1) = 0.3$, $f(3) = 0.25$ and $f(4) = 0.15$.
**Step:** $P(X \in \{1, 3, 4\}) = 0.3 + 0.25 + 0.15 = 0.7$. As a check, the other values $0$ and $2$ have $0.1 + 0.2 = 0.3$, and $0.7 + 0.3 = 1$.

---

:: id=pmf-14 kp=pmf d=2 section=pmf-sec3
? The number $X$ of rejected units in a sample has the PMF below.

| $x$ | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| $f(x)$ | $\frac{1}{10}$ | $\frac{3}{10}$ | $\frac15$ | $\frac25$ |

Find $P(X \in \{1, 3\})$ as a fraction.

**Answer:** \frac{3}{10}

**Solution:**
**Step:** Recall how to find the probability of a set $A$ of values from the PMF $f(x) = P(X = x)$:
$$P(X \in A) = \sum_{x \in A} f(x).$$
**Step:** The event "$X \in \{1, 3\}$" is "$X = 1$ or $X = 3$", so we add the two probabilities.
**Step:** From the table, $f(1) = \tfrac{1}{10}$ and $f(3) = \tfrac15 = \tfrac{2}{10}$. Writing both over $10$ makes them easy to add.
**Step:** $P(X \in \{1, 3\}) = \tfrac{1}{10} + \tfrac{2}{10} = \tfrac{3}{10}$.

---

:: id=pmf-15 kp=pmf d=2 section=pmf-sec3
? The sampled voltage level $X$ (in volts) of a signal has the PMF below.

| $x$ | $\frac14$ | $\frac12$ | $\frac34$ | $1$ |
|---|---|---|---|---|
| $f(x)$ | $\frac16$ | $\frac16$ | $\frac13$ | $\frac13$ |

Find $P\left(X \in \left\{\tfrac14, \tfrac34, 1\right\}\right)$ as a fraction.

**Answer:** \frac{5}{6}

**Solution:**
**Step:** Recall how to find the probability of a set $A$ of values from the PMF $f(x) = P(X = x)$:
$$P(X \in A) = \sum_{x \in A} f(x).$$
**Step:** The values of $X$ are fractions, but nothing changes: the probability of the set is the sum of the probabilities of its three values.
**Step:** Read $f\left(\tfrac14\right) = \tfrac16$, $f\left(\tfrac34\right) = \tfrac13$ and $f(1) = \tfrac13$.
**Step:** Over a common denominator of $6$: $\tfrac16 + \tfrac26 + \tfrac26 = \tfrac56$. Check: the left-out value $\tfrac12$ has probability $\tfrac16$, and $\tfrac56 + \tfrac16 = 1$.

---

:: id=pmf-16 kp=pmf d=3 section=pmf-sec3
? The number $X$ of lost packets in a burst has the PMF below.

| $x$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| $f(x)$ | 0.05 | 0.1 | 0.15 | 0.2 | 0.2 | 0.15 | 0.1 | 0.05 |

Find the probability that $X$ is odd, $P(X \in \{1, 3, 5, 7\})$.

**Answer:** 0.5

**Solution:**
**Step:** Recall how to find the probability of a set $A$ of values from the PMF $f(x) = P(X = x)$:
$$P(X \in A) = \sum_{x \in A} f(x).$$
**Step:** "$X$ is odd" means $X$ is one of $1, 3, 5, 7$. These are four separate values, so we add their probabilities.
**Step:** Read them off the table: $f(1) = 0.1$, $f(3) = 0.2$, $f(5) = 0.15$ and $f(7) = 0.05$.
**Step:** Add in pairs to avoid slips: $0.1 + 0.2 = 0.3$ and $0.15 + 0.05 = 0.2$, so the total is $0.5$.
**Step:** Check by adding the even values instead: $0.05 + 0.15 + 0.2 + 0.1 = 0.5$. The two sets together make $1$, as they should.

---

:: id=pmf-17 kp=pmf d=4 section=pmf-sec3
? The number $X$ of bit errors in a short packet has the PMF

$$f(x) = \frac{x}{15}, \quad x = 1, 2, 3, 4, 5.$$

Find $P(X \in \{2, 4, 5\})$ as a fraction.

**Answer:** \frac{11}{15}

**Solution:**
**Step:** Recall how to find the probability of a set $A$ of values from the PMF $f(x) = P(X = x)$:
$$P(X \in A) = \sum_{x \in A} f(x).$$
**Step:** The PMF is given by a formula, so first we get each value we need by substituting into $f(x) = \tfrac{x}{15}$.
**Step:** The three values are $f(2) = \tfrac{2}{15}$, $f(4) = \tfrac{4}{15}$ and $f(5) = \tfrac{5}{15}$.
**Step:** The values are separate outcomes, so add them. The denominators already match: $\tfrac{2 + 4 + 5}{15} = \tfrac{11}{15}$.
**Step:** Check with the left-out values: $f(1) + f(3) = \tfrac{1}{15} + \tfrac{3}{15} = \tfrac{4}{15}$, and $\tfrac{11}{15} + \tfrac{4}{15} = 1$. The formula is a valid PMF, so the totals agree.

---

:: id=pmf-18 kp=pmf d=4 section=pmf-sec3
? The number $X$ of cracked tiles in a panel has the PMF

$$f(x) = \frac{6 - x}{15}, \quad x = 1, 2, 3, 4, 5.$$

Find $P(X \in \{1, 3, 5\})$ as a fraction in lowest terms.

**Answer:** \frac{3}{5}

**Solution:**
**Step:** Recall how to find the probability of a set $A$ of values from the PMF $f(x) = P(X = x)$:
$$P(X \in A) = \sum_{x \in A} f(x).$$
**Step:** Substitute each value in the set into the formula $f(x) = \tfrac{6 - x}{15}$.
**Step:** For $x = 1$ we get $\tfrac{5}{15}$, for $x = 3$ we get $\tfrac{3}{15}$ and for $x = 5$ we get $\tfrac{1}{15}$.
**Step:** The events are separate, so add: $\tfrac{5 + 3 + 1}{15} = \tfrac{9}{15}$.
**Step:** Reduce by dividing top and bottom by $3$ to get $\tfrac35$. Check: the other two values give $\tfrac{4}{15} + \tfrac{2}{15} = \tfrac{6}{15}$, and $\tfrac{9}{15} + \tfrac{6}{15} = 1$.

---

:: id=pmf-19 kp=pmf d=1 section=pmf-sec4
? The number $X$ of failed tests in a run has the PMF below.

| $x$ | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| $f(x)$ | 0.3 | 0.3 | 0.25 | 0.15 |

Find $P(X \le 1)$.

**Answer:** 0.6

**Solution:**
**Step:** Recall how an inequality names a set of values, and how to find its probability from the PMF $f(x) = P(X = x)$:
$$P(X \in A) = \sum_{x \in A} f(x).$$
The signs $\le$ and $\ge$ include the end point; $<$ and $>$ leave it out.
**Step:** "$X \le 1$" means $X$ is $1$ or anything below it. In this support the values at most $1$ are $0$ and $1$.
**Step:** The values are separate outcomes, so $P(X \le 1) = f(0) + f(1)$, reading both from the table.
**Step:** $0.3 + 0.3 = 0.6$. As a check, the values above $1$ are $2$ and $3$, with $0.25 + 0.15 = 0.4$, and $0.6 + 0.4 = 1$.

---

:: id=pmf-20 kp=pmf d=2 section=pmf-sec4
? The number $X$ of retries before a link connects has the PMF below.

| $x$ | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| $f(x)$ | 0.1 | 0.2 | 0.3 | 0.25 | 0.15 |

Find $P(X \ge 3)$.

**Answer:** 0.7

**Solution:**
**Step:** Recall how an inequality names a set of values, and how to find its probability from the PMF $f(x) = P(X = x)$:
$$P(X \in A) = \sum_{x \in A} f(x).$$
The signs $\le$ and $\ge$ include the end point; $<$ and $>$ leave it out.
**Step:** The symbol $\ge$ includes the end point, so "$X \ge 3$" means $X \in \{3, 4, 5\}$.
**Step:** Add the three probabilities: $f(3) + f(4) + f(5) = 0.3 + 0.25 + 0.15 = 0.7$.
**Step:** Check with the complement. The values $1$ and $2$ have total $0.1 + 0.2 = 0.3$, and $1 - 0.3 = 0.7$, the same answer.

---

:: id=pmf-21 kp=pmf d=2 section=pmf-sec4
? The number $X$ of defects found on a wafer has the PMF below.

| $x$ | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| $f(x)$ | 0.2 | 0.25 | 0.3 | 0.15 | 0.1 |

Find $P(X < 3)$.

**Answer:** 0.75

**Solution:**
**Step:** Recall how an inequality names a set of values, and how to find its probability from the PMF $f(x) = P(X = x)$:
$$P(X \in A) = \sum_{x \in A} f(x).$$
The signs $\le$ and $\ge$ include the end point; $<$ and $>$ leave it out.
**Step:** The sign $<$ is strict, so $3$ is not included. In this support, "$X < 3$" means $X \in \{0, 1, 2\}$.
**Step:** Add the three probabilities: $f(0) + f(1) + f(2) = 0.2 + 0.25 + 0.3 = 0.75$.
**Step:** Check with the complement: the values $3$ and $4$ have total $0.15 + 0.1 = 0.25$, and $1 - 0.25 = 0.75$.

---

:: id=pmf-22 kp=pmf d=2 section=pmf-sec4
? The number $X$ of seconds a unit takes to reset has the PMF below.

| $x$ | 2 | 4 | 6 | 8 |
|---|---|---|---|---|
| $f(x)$ | 0.2 | 0.4 | 0.3 | 0.1 |

Find $P(X > 4)$.

**Answer:** 0.4

**Solution:**
**Step:** Recall how an inequality names a set of values, and how to find its probability from the PMF $f(x) = P(X = x)$:
$$P(X \in A) = \sum_{x \in A} f(x).$$
The signs $\le$ and $\ge$ include the end point; $<$ and $>$ leave it out.
**Step:** The sign $>$ is strict, so $4$ itself is not included. The values of $X$ above $4$ are $6$ and $8$.
**Step:** $P(X > 4) = f(6) + f(8) = 0.3 + 0.1 = 0.4$.
**Step:** Check by the complement: $P(X \le 4) = 0.2 + 0.4 = 0.6$, and $1 - 0.6 = 0.4$.

---

:: id=pmf-23 kp=pmf d=2 section=pmf-sec4
? The ratio $X$ of used to rated current has the PMF below.

| $x$ | $\frac12$ | $1$ | $\frac32$ | $2$ |
|---|---|---|---|---|
| $f(x)$ | $\frac{1}{12}$ | $\frac14$ | $\frac13$ | $\frac13$ |

Find $P(X \ge 1)$ as a fraction.

**Answer:** \frac{11}{12}

**Solution:**
**Step:** Recall how an inequality names a set of values, and how to find its probability from the PMF $f(x) = P(X = x)$:
$$P(X \in A) = \sum_{x \in A} f(x).$$
The signs $\le$ and $\ge$ include the end point; $<$ and $>$ leave it out.
**Step:** The sign $\ge$ includes $1$. The values of $X$ that are at least $1$ are $1$, $\tfrac32$ and $2$.
**Step:** Add their probabilities over a common denominator of $12$: $\tfrac{3}{12} + \tfrac{4}{12} + \tfrac{4}{12} = \tfrac{11}{12}$.
**Step:** Check with the complement: the only value left out is $\tfrac12$, with probability $\tfrac{1}{12}$, and $1 - \tfrac{1}{12} = \tfrac{11}{12}$.

---

:: id=pmf-24 kp=pmf d=3 section=pmf-sec4
? The number $X$ of failed units in a batch has the PMF below.

| $x$ | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| $f(x)$ | 0.05 | 0.15 | 0.25 | 0.3 | 0.15 | 0.1 |

Find $P(1 < X \le 3)$.

**Answer:** 0.55

**Solution:**
**Step:** Recall how an inequality names a set of values, and how to find its probability from the PMF $f(x) = P(X = x)$:
$$P(X \in A) = \sum_{x \in A} f(x).$$
The signs $\le$ and $\ge$ include the end point; $<$ and $>$ leave it out.
**Step:** Read the interval end by end. The left end is strict, $1 < X$, so $1$ is out. The right end is $X \le 3$, so $3$ is in. The values in the interval are $2$ and $3$.
**Step:** $P(1 < X \le 3) = f(2) + f(3) = 0.25 + 0.3$.
**Step:** The sum is $0.25 + 0.3 = 0.55$, which is the probability of the interval.
**Step:** The common slip is to include $1$. If you added $f(1) = 0.15$ you would get $0.7$, which is the answer to $P(1 \le X \le 3)$, a different event.

---

:: id=pmf-25 kp=pmf d=3 section=pmf-sec4
? The number $X$ of bit flips in a block has the PMF below.

| $x$ | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| $f(x)$ | 0.1 | 0.1 | 0.2 | 0.25 | 0.2 | 0.15 |

Find $P(3 \le X < 6)$.

**Answer:** 0.65

**Solution:**
**Step:** Recall how an inequality names a set of values, and how to find its probability from the PMF $f(x) = P(X = x)$:
$$P(X \in A) = \sum_{x \in A} f(x).$$
The signs $\le$ and $\ge$ include the end point; $<$ and $>$ leave it out.
**Step:** The left end is $3 \le X$, so $3$ is included. The right end is $X < 6$, so $6$ is not included. The values in the interval are $3$, $4$ and $5$.
**Step:** $P(3 \le X < 6) = f(3) + f(4) + f(5) = 0.2 + 0.25 + 0.2$.
**Step:** The total is $0.2 + 0.25 + 0.2 = 0.65$, the probability of the interval.
**Step:** Check with the complement. The values $1$, $2$ and $6$ have total $0.1 + 0.1 + 0.15 = 0.35$, and $1 - 0.35 = 0.65$.

---

:: id=pmf-26 kp=pmf d=3 section=pmf-sec4
? The number $X$ of faults in a module has the PMF below.

| $x$ | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| $f(x)$ | $\frac18$ | $\frac14$ | $\frac38$ | $\frac18$ | $\frac18$ |

Find $P(1 \le X \le 3)$ as a fraction.

**Answer:** \frac{3}{4}

**Solution:**
**Step:** Recall how an inequality names a set of values, and how to find its probability from the PMF $f(x) = P(X = x)$:
$$P(X \in A) = \sum_{x \in A} f(x).$$
The signs $\le$ and $\ge$ include the end point; $<$ and $>$ leave it out.
**Step:** Both ends are included, so the interval holds the values $1$, $2$ and $3$.
**Step:** Put each probability over $8$: $f(1) = \tfrac28$, $f(2) = \tfrac38$ and $f(3) = \tfrac18$.
**Step:** Add them: $\tfrac{2 + 3 + 1}{8} = \tfrac68$, which reduces to $\tfrac34$.
**Step:** Check with the complement: $f(0) + f(4) = \tfrac18 + \tfrac18 = \tfrac14$, and $1 - \tfrac14 = \tfrac34$.

---

:: id=pmf-27 kp=pmf d=3 section=pmf-sec4
? The number $X$ of retries a connection needs has the PMF below.

| $x$ | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|
| $f(x)$ | 0.05 | 0.1 | 0.2 | 0.3 | 0.25 | 0.1 |

Find $P(4 < X \le 7)$.

**Answer:** 0.75

**Solution:**
**Step:** Recall how an inequality names a set of values, and how to find its probability from the PMF $f(x) = P(X = x)$:
$$P(X \in A) = \sum_{x \in A} f(x).$$
The signs $\le$ and $\ge$ include the end point; $<$ and $>$ leave it out.
**Step:** The left end is strict and the right end is included. So $4$ is out, $7$ is in, and the values in the interval are $5$, $6$ and $7$.
**Step:** $P(4 < X \le 7) = f(5) + f(6) + f(7)$, reading the three values from the table.
**Step:** $0.2 + 0.3 + 0.25 = 0.75$.
**Step:** Check with the complement. The values left out are $3$, $4$ and $8$, with total $0.05 + 0.1 + 0.1 = 0.25$, and $1 - 0.25 = 0.75$.

---

:: id=pmf-28 kp=pmf d=4 section=pmf-sec4
? The number $X$ of defective chips in a pack has the PMF

$$f(x) = \frac{x}{21}, \quad x = 1, 2, 3, 4, 5, 6.$$

Find $P(X \ge 4)$ as a fraction in lowest terms.

**Answer:** \frac{5}{7}

**Solution:**
**Step:** Recall how an inequality names a set of values, and how to find its probability from the PMF $f(x) = P(X = x)$:
$$P(X \in A) = \sum_{x \in A} f(x).$$
The signs $\le$ and $\ge$ include the end point; $<$ and $>$ leave it out.
**Step:** The inequality $X \ge 4$ includes $4$, so the values are $4$, $5$ and $6$.
**Step:** Substitute each into $f(x) = \tfrac{x}{21}$: $f(4) = \tfrac{4}{21}$, $f(5) = \tfrac{5}{21}$ and $f(6) = \tfrac{6}{21}$.
**Step:** Add the numerators: $\tfrac{4 + 5 + 6}{21} = \tfrac{15}{21}$.
**Step:** Reduce by dividing top and bottom by $3$: $\tfrac{15}{21} = \tfrac57$. Check with the complement: $f(1) + f(2) + f(3) = \tfrac{6}{21}$, and $1 - \tfrac{6}{21} = \tfrac{15}{21}$.

---

:: id=pmf-29 kp=pmf d=4 section=pmf-sec4
? The number $X$ of intermittent faults in a link has the PMF

$$f(x) = \frac{5 - x}{10}, \quad x = 1, 2, 3, 4.$$

Find $P(X > 1)$ as a fraction in lowest terms.

**Answer:** \frac{3}{5}

**Solution:**
**Step:** Recall how an inequality names a set of values, and how to find its probability from the PMF $f(x) = P(X = x)$:
$$P(X \in A) = \sum_{x \in A} f(x).$$
The signs $\le$ and $\ge$ include the end point; $<$ and $>$ leave it out.
**Step:** The sign $>$ is strict, so $1$ is out and the values are $2$, $3$ and $4$.
**Step:** Substitute into $f(x) = \tfrac{5 - x}{10}$: $f(2) = \tfrac{3}{10}$, $f(3) = \tfrac{2}{10}$ and $f(4) = \tfrac{1}{10}$.
**Step:** Add: $\tfrac{3 + 2 + 1}{10} = \tfrac{6}{10}$, which reduces to $\tfrac35$.
**Step:** The complement is quicker here. Only $f(1) = \tfrac{4}{10}$ is left out, and $1 - \tfrac{4}{10} = \tfrac{6}{10}$, the same answer.

---

:: id=pmf-30 kp=pmf d=4 section=pmf-sec4
? The number $X$ of defects on a panel has the PMF below.

| $x$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| $f(x)$ | 0.05 | 0.1 | 0.2 | 0.3 | 0.2 | 0.1 | 0.05 |

A panel is flagged for review when it has $1$ or fewer defects, or $5$ or more. Find the probability that a panel is flagged, $P(X \le 1 \text{ or } X \ge 5)$.

**Answer:** 0.3

**Solution:**
**Step:** Recall how to find the probability of a set $A$ of values from the PMF $f(x) = P(X = x)$:
$$P(X \in A) = \sum_{x \in A} f(x).$$
**Step:** Turn the words into a set of values. "$1$ or fewer" gives $X \in \{0, 1\}$ and "$5$ or more" gives $X \in \{5, 6\}$. Together the flagged values are $0, 1, 5, 6$.
**Step:** The two groups do not share a value, so we can simply add the probabilities of all four values.
**Step:** $f(0) + f(1) = 0.05 + 0.1 = 0.15$ and $f(5) + f(6) = 0.1 + 0.05 = 0.15$.
**Step:** The total is $0.15 + 0.15 = 0.3$. Check with the complement: the middle values $2, 3, 4$ have $0.2 + 0.3 + 0.2 = 0.7$, and $1 - 0.7 = 0.3$.

---

:: id=pmf-31 kp=pmf d=3 section=pmf-sec4
? The PMF of a count $X$ is given for $x = 1, 2, 3, 4, 5$. Fill in the sum that gives $P(2 \le X < 5)$.

**Template:** $P(2 \le X < 5) = f(\blank{2}) + f(\blank{3}) + f(\blank{4})$

**Solution:**
**Step:** Recall how an inequality names a set of values, and how to find its probability from the PMF $f(x) = P(X = x)$:
$$P(X \in A) = \sum_{x \in A} f(x).$$
**Step:** The left end $2 \le X$ includes $2$, so the first term is $f(2)$.
**Step:** The right end $X < 5$ leaves out $5$, so the last value that counts is $4$.
**Step:** The values in the support between them are $2$, $3$ and $4$. We add one $f(x)$ for each, giving $f(2) + f(3) + f(4)$.
**Step:** The value $5$ is not in the sum, because the inequality is strict there.

---

:: id=pmf-32 kp=pmf d=1 section=pmf-sec3
? The number $X$ of failed solder joints on a board has the PMF below.

| $x$ | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| $f(x)$ | 0.4 | 0.3 | 0.2 | 0.1 |

Find $P(X \in \{0, 1, 2\})$.

**Answer:** 0.9

**Solution:**
**Step:** Recall the PMF rules: probabilities of all values add to $1$, so the complement of a set $A$ is
$$P(X \notin A) = 1 - P(X \in A), \qquad P(X \in A) = \sum_{x \in A} f(x).$$
**Step:** The set $\{0, 1, 2\}$ contains every value except $3$. We add the probabilities of the three values in it.
**Step:** $f(0) + f(1) + f(2) = 0.4 + 0.3 + 0.2$.
**Step:** The sum is $0.9$. Check: the only value left out is $3$, and $1 - f(3) = 1 - 0.1 = 0.9$.

---

:: id=pmf-33 kp=pmf d=3 section=pmf-sec4
? The number $X$ of faulty relays in a pack has the PMF below.

| $x$ | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| $f(x)$ | 0.55 | 0.25 | 0.1 | 0.07 | 0.03 |

A pack is accepted when it has at most one faulty relay. Find the probability that a pack is accepted.

**Answer:** 0.8

**Solution:**
**Step:** Recall how an inequality names a set of values, and how to find its probability from the PMF $f(x) = P(X = x)$:
$$P(X \in A) = \sum_{x \in A} f(x).$$
**Step:** "At most one faulty relay" means $X \le 1$, so the accepted values are $0$ and $1$. Turning the words into this event is the first move.
**Step:** The two values exclude each other, so add: $P(X \le 1) = f(0) + f(1)$.
**Step:** Evaluate the sum: $0.55 + 0.25 = 0.8$, so $80\%$ of packs are accepted.
**Step:** Check with the complement: rejected packs have $X \ge 2$, with probability $0.1 + 0.07 + 0.03 = 0.2$, and $1 - 0.2 = 0.8$.

:: id=expected-value-01 kp=expected-value d=1 section=expected-value-sec1
? A spinner has ten equally likely sections, labelled $1$ to $10$. Let $X$ be the number it lands on. Find $E[X]$.

**Answer:** 5.5

**Solution:**
**Step:** Recall the expected value (mean) of a discrete random variable with PMF $f(x)$:
$$E[X] = \mu = \sum_x x\,f(x),$$
each value multiplied by its probability, then added. When all $n$ values are equally likely this is their plain average.
**Step:** The ten values are equally likely, so each has probability $f(x) = \tfrac1{10}$. With equal probabilities, the mean is the ordinary average of the values.
**Step:** Add the values: $1 + 2 + \dots + 10 = 55$.
**Step:** Divide by the number of values:

$$E[X] = \frac{55}{10} = 5.5.$$

**Step:** The mean sits exactly halfway between $1$ and $10$, as it should for a symmetric list. It is not a value the spinner can land on, and that is fine.

---

:: id=expected-value-02 kp=expected-value d=1 section=expected-value-sec1
? A fair eight-sided die has faces numbered $1$ to $8$. Let $X$ be the number rolled. Find $E[X]$.

**Answer:** 4.5

**Solution:**
**Step:** Recall the expected value (mean) of a discrete random variable with PMF $f(x)$:
$$E[X] = \mu = \sum_x x\,f(x),$$
each value multiplied by its probability, then added. When all $n$ values are equally likely this is their plain average.
**Step:** A fair die makes each of the eight faces equally likely, so $f(x) = \tfrac18$ for $x = 1, \dots, 8$.
**Step:** The mean is the sum of value times probability, and the common factor $\tfrac18$ comes out: $E[X] = \dfrac{1 + 2 + \dots + 8}{8}$.
**Step:** The numbers add to $36$, so

$$E[X] = \frac{36}{8} = 4.5.$$

**Step:** Check: the answer lies between $1$ and $8$ and in the middle, which is where an equally likely list balances.

---

:: id=expected-value-03 kp=expected-value d=1 section=expected-value-sec1
? A card is drawn at random from a stack labelled $1$ through $15$. Let $X$ be the number on the card. Find $E[X]$.

**Answer:** 8

**Solution:**
**Step:** Recall the expected value (mean) of a discrete random variable with PMF $f(x)$:
$$E[X] = \mu = \sum_x x\,f(x),$$
each value multiplied by its probability, then added. When all $n$ values are equally likely this is their plain average.
**Step:** Fifteen cards are equally likely, so each has probability $\tfrac1{15}$, and the mean is the plain average of the labels.
**Step:** The labels add to $1 + 2 + \dots + 15 = 120$.
**Step:** So

$$E[X] = \frac{120}{15} = 8.$$

**Step:** This is the middle label of the list, which is where the mean of equally likely, evenly spaced values always sits.

---

:: id=expected-value-04 kp=expected-value d=1 section=expected-value-sec1
? A fair die has the six faces $2, 4, 6, 8, 10, 12$. Let $X$ be the number rolled. Find $E[X]$.

**Answer:** 7

**Solution:**
**Step:** Recall the expected value (mean) of a discrete random variable with PMF $f(x)$:
$$E[X] = \mu = \sum_x x\,f(x),$$
each value multiplied by its probability, then added. When all $n$ values are equally likely this is their plain average.
**Step:** The six faces are equally likely, so each has probability $\tfrac16$. The faces are not $1$ to $6$, but the same idea applies: average the values.
**Step:** The faces add to $2 + 4 + 6 + 8 + 10 + 12 = 42$.
**Step:** So

$$E[X] = \frac{42}{6} = 7.$$

**Step:** The faces are evenly spaced, so the mean is the middle of the list, $\tfrac{2 + 12}{2} = 7$, which matches.

---

:: id=expected-value-05 kp=expected-value d=1 section=expected-value-sec2
? The number $X$ of retries needed to connect a sensor has this PMF.

| $x$ | 1 | 2 | 3 |
|---|---|---|---|
| $f(x)$ | 0.2 | 0.5 | 0.3 |

Find $E[X]$.

**Answer:** 2.1

**Solution:**
**Step:** Recall the expected value (mean) of a discrete random variable with PMF $f(x)$:
$$E[X] = \mu = \sum_x x\,f(x).$$
**Step:** The PMF is given, so we multiply every value by its probability, then add.
**Step:** The products are $1(0.2) = 0.2$, $2(0.5) = 1.0$ and $3(0.3) = 0.9$.
**Step:** Their sum is

$$E[X] = 0.2 + 1.0 + 0.9 = 2.1.$$

**Step:** The mean $2.1$ lies between $1$ and $3$, and close to $2$, the likeliest value.

---

:: id=expected-value-06 kp=expected-value d=1 section=expected-value-sec2
? The number $X$ of faulty pixels in a display has this PMF.

| $x$ | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| $f(x)$ | 0.1 | 0.2 | 0.3 | 0.4 |

Find $E[X]$.

**Answer:** 2

**Solution:**
**Step:** Use $E[X] = \sum x f(x)$. Each value is multiplied by its own probability and the products are added.
**Step:** The products are $0(0.1) = 0$, $1(0.2) = 0.2$, $2(0.3) = 0.6$ and $3(0.4) = 1.2$.
**Step:** Add them:

$$E[X] = 0 + 0.2 + 0.6 + 1.2 = 2.$$

**Step:** The probabilities grow with $x$, so the mean is pulled above the middle value $1.5$. It is $2$.

---

:: id=expected-value-07 kp=expected-value d=2 section=expected-value-sec2
? The PMF of $X$ is shown below.

| $x$ | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| $f(x)$ | $\tfrac18$ | $\tfrac38$ | $\tfrac38$ | $\tfrac18$ |

Find $E[X]$.

**Answer:** 2.5

**Solution:**
**Step:** We use $E[X] = \sum x f(x)$. The probabilities are fractions with the same denominator, so it is easiest to keep them over $8$.
**Step:** The products are $\tfrac18$, $\tfrac68$, $\tfrac98$ and $\tfrac48$ for $x = 1, 2, 3, 4$.
**Step:** Add the numerators:

$$E[X] = \frac{1 + 6 + 9 + 4}{8} = \frac{20}{8} = 2.5.$$

**Step:** The PMF is symmetric about $2.5$, so the mean is $2.5$. That agrees.

---

:: id=expected-value-08 kp=expected-value d=2 section=expected-value-sec2
? The PMF of $X$ is shown below.

| $x$ | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| $f(x)$ | 0.1 | 0.2 | 0.4 | 0.2 | 0.1 |

Find $E[X]$.

**Answer:** 3

**Solution:**
**Step:** The mean is $\sum x f(x)$, so we need one product $x\,f(x)$ for each of the five values in the table.
**Step:** The products are $0.1$, $0.4$, $1.2$, $0.8$ and $0.5$.
**Step:** Their sum is

$$E[X] = 0.1 + 0.4 + 1.2 + 0.8 + 0.5 = 3.$$

**Step:** The PMF is symmetric about $3$, so the mean must be $3$. This confirms the arithmetic.

---

:: id=expected-value-09 kp=expected-value d=2 section=expected-value-sec3
? A line inspector counted the defects on $20$ boards.

| Defects | 0 | 1 | 2 |
|---|---|---|---|
| Boards | 7 | 9 | 4 |

Let $X$ be the number of defects on a randomly chosen board. Find $E[X]$.

**Answer:** 0.85

**Solution:**
**Step:** Recall the expected value (mean) of a discrete random variable with PMF $f(x)$, and how a count table gives the PMF:
$$E[X] = \sum_x x\,f(x), \qquad f(x) = \frac{\text{count at } x}{\text{total count}}.$$
**Step:** The table gives counts, not probabilities. A board chosen at random has $x$ defects with probability (boards with $x$ defects)/(total boards). The total is $7 + 9 + 4 = 20$.
**Step:** So $f(0) = \tfrac7{20}$, $f(1) = \tfrac9{20}$ and $f(2) = \tfrac4{20}$.
**Step:** Weight each value by its probability:

$$E[X] = \frac{0\cdot 7 + 1\cdot 9 + 2\cdot 4}{20} = \frac{17}{20} = 0.85.$$

**Step:** A typical board has less than one defect, and the mean $0.85$ says so.

---

:: id=expected-value-10 kp=expected-value d=2 section=expected-value-sec3
? A drawer holds $3$ resistors of $5\ \Omega$ and $2$ resistors of $20\ \Omega$. One is drawn at random. What is its expected resistance, in ohms?

**Answer:** 11

**Solution:**
**Step:** Recall the expected value (mean) of a discrete random variable with PMF $f(x)$:
$$E[X] = \mu = \sum_x x\,f(x).$$
**Step:** Let $X$ be the resistance. There are $5$ resistors, so $P(X = 5) = \tfrac35$ and $P(X = 20) = \tfrac25$. The probabilities are the shares of the drawer.
**Step:** Apply $E[X] = \sum x f(x)$:

$$E[X] = 5\cdot\tfrac35 + 20\cdot\tfrac25 = 3 + 8 = 11.$$

**Step:** The answer is $11\ \Omega$. No single resistor has this value, but it lies between $5$ and $20$ and closer to $5$, because $5\ \Omega$ resistors are more common.

---

:: id=expected-value-11 kp=expected-value d=2 section=expected-value-sec3
? A batch of routers was run $10$ times and the number of attempts to connect was recorded.

| Attempts | 1 | 2 | 3 |
|---|---|---|---|
| Runs | 2 | 5 | 3 |

Let $X$ be the number of attempts in a randomly chosen run. Find $E[X]$.

**Answer:** 2.1

**Solution:**
**Step:** Recall the expected value (mean) of a discrete random variable with PMF $f(x)$:
$$E[X] = \mu = \sum_x x\,f(x).$$
**Step:** There are $2 + 5 + 3 = 10$ runs, so the probabilities are $0.2$, $0.5$ and $0.3$.
**Step:** Weight each value:

$$E[X] = 1(0.2) + 2(0.5) + 3(0.3).$$

**Step:** The products are $0.2 + 1.0 + 0.9 = 2.1$, so $E[X] = 2.1$ attempts. It is close to $2$, the most frequent count.

---

:: id=expected-value-12 kp=expected-value d=2 section=expected-value-sec4
? A test run earns $\$30$ with probability $0.2$ and loses $\$5$ with probability $0.8$. Find the expected profit per run, in dollars.

**Answer:** 2

**Solution:**
**Step:** Recall the expected value (mean) of a discrete random variable with PMF $f(x)$:
$$E[X] = \mu = \sum_x x\,f(x).$$
**Step:** Let $P$ be the profit. It has two values: $+30$ with probability $0.2$ and $-5$ with probability $0.8$. A loss is a negative value.
**Step:** Apply $E[P] = \sum p\, f(p)$:

$$E[P] = 30(0.2) + (-5)(0.8).$$

**Step:** That is $6 - 4 = 2$. The expected profit is $\$2$ per run. It is positive, so the runs pay on average even though most of them lose.

---

:: id=expected-value-13 kp=expected-value d=3 section=expected-value-sec4
? A game costs $\$5$ to play. It pays $\$0$ with probability $0.5$, $\$5$ with probability $0.3$ and $\$20$ with probability $0.2$. Find the expected profit per play, in dollars.

**Answer:** 0.5

**Solution:**
**Step:** Recall the expected value (mean) of a discrete random variable with PMF $f(x)$:
$$E[X] = \mu = \sum_x x\,f(x).$$
**Step:** The profit is the payout minus the $\$5$ cost, so the three profit values are $-5$, $0$ and $+15$.
**Step:** Their probabilities are $0.5$, $0.3$ and $0.2$, which add to $1$.
**Step:** Apply the formula:

$$E = (-5)(0.5) + 0(0.3) + 15(0.2) = -2.5 + 0 + 3 = 0.5.$$

**Step:** Check with a second route: the expected payout is $0 + 1.5 + 4 = 5.5$, and subtracting the cost $5$ also gives $0.5$. The expected profit is $\$0.50$ per play.

---

:: id=expected-value-14 kp=expected-value d=3 section=expected-value-sec4
? A coin machine holds equal numbers of $5$¢, $10$¢, $15$¢ and $30$¢ coins. Each play costs $10$¢ and gives out one coin at random, and the coin you paid is not returned to the machine. Find the expected profit, in cents, for a player who plays $3$ times.

**Answer:** 15

**Solution:**
**Step:** Recall the expected value (mean) of a discrete random variable with PMF $f(x)$:
$$E[X] = \mu = \sum_x x\,f(x).$$
**Step:** Each coin is equally likely, with probability $\tfrac14$. The coin value $C$ has mean $\dfrac{5 + 10 + 15 + 30}{4} = \dfrac{60}{4} = 15$ cents.
**Step:** One play costs $10$ cents, so the expected profit per play is $15 - 10 = 5$ cents.
**Step:** Plays are repeated, and the average profit adds up with the number of plays, so for three plays it is $3 \times 5$.
**Step:** The expected profit is $15$ cents. A single play can lose $5$ cents, break even, or win a lot more, but over three plays the player is ahead on average.

---

:: id=expected-value-15 kp=expected-value d=3 section=expected-value-sec3
? A tray holds $4$ resistors of $10\ \Omega$, $3$ of $20\ \Omega$ and $3$ of $50\ \Omega$. One is chosen at random. Find the expected resistance, in ohms.

**Answer:** 25

**Solution:**
**Step:** Recall the expected value (mean) of a discrete random variable with PMF $f(x)$:
$$E[X] = \mu = \sum_x x\,f(x).$$
**Step:** There are $10$ resistors in all, so the probabilities are $\tfrac4{10}$, $\tfrac3{10}$ and $\tfrac3{10}$ for $10$, $20$ and $50\ \Omega$.
**Step:** Weight each value by its probability:

$$E[X] = 10\cdot\tfrac4{10} + 20\cdot\tfrac3{10} + 50\cdot\tfrac3{10}.$$

**Step:** The products are $4$, $6$ and $15$.
**Step:** Their sum is $25$, so the expected resistance is $25\ \Omega$. The check is that it lies between $10$ and $50$, near the $20$ that sits in the middle of the values.

---

:: id=expected-value-16 kp=expected-value d=3 section=expected-value-sec3
? Of the boards from a line, $30\%$ have $0$ faults, $50\%$ have $1$ fault and the rest have $3$ faults. Find the expected number of faults on a randomly chosen board.

**Answer:** 1.1

**Solution:**
**Step:** Recall the expected value (mean) of a discrete random variable with PMF $f(x)$, whose probabilities add to $1$:
$$E[X] = \mu = \sum_x x\,f(x), \qquad \sum_x f(x) = 1.$$
**Step:** The "rest" is whatever remains of the probability: $100\% - 30\% - 50\% = 20\%$. So $f(0) = 0.3$, $f(1) = 0.5$ and $f(3) = 0.2$.
**Step:** The percentages are the probabilities, so apply $E[X] = \sum x f(x)$.
**Step:** The products are $0(0.3) = 0$, $1(0.5) = 0.5$ and $3(0.2) = 0.6$.
**Step:** The sum is $E[X] = 0.5 + 0.6 = 1.1$ faults per board. Check that the probabilities add to $1$: $0.3 + 0.5 + 0.2 = 1$.

---

:: id=expected-value-17 kp=expected-value d=3 section=expected-value-sec2
? Some of the probabilities of $X$ are shown below. The others are not given.

| $x$ | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| $f(x)$ | 0.1 | 0.2 | 0.4 | ? |

Find $E[X]$.

**Answer:** 2.9

**Solution:**
**Step:** Recall the expected value (mean) of a discrete random variable with PMF $f(x)$, whose probabilities add to $1$:
$$E[X] = \mu = \sum_x x\,f(x), \qquad \sum_x f(x) = 1.$$
**Step:** A PMF must add to $1$, so the missing probability is $f(4) = 1 - (0.1 + 0.2 + 0.4) = 0.3$.
**Step:** Now every probability is known, and $E[X] = \sum x f(x)$ can be applied.
**Step:** The products are $0.1$, $0.4$, $1.2$ and $4(0.3) = 1.2$.
**Step:** Their sum is $E[X] = 0.1 + 0.4 + 1.2 + 1.2 = 2.9$. The mean lies between $1$ and $4$, and the weight on $3$ and $4$ pulls it up.

---

:: id=expected-value-18 kp=expected-value d=3 section=expected-value-sec2
? The number $X$ of failed units in a lot has PMF $f(x) = \dfrac{x}{10}$ for $x = 1, 2, 3, 4$, and $f(x) = 0$ otherwise. Find $E[X]$.

**Answer:** 3

**Solution:**
**Step:** Recall the expected value (mean) of a discrete random variable with PMF $f(x)$:
$$E[X] = \mu = \sum_x x\,f(x).$$
**Step:** The rule $f(x) = \tfrac{x}{10}$ gives the table $f(1) = 0.1$, $f(2) = 0.2$, $f(3) = 0.3$ and $f(4) = 0.4$. These add to $1$, so it is a valid PMF.
**Step:** Multiply each value by its probability: $1(0.1)$, $2(0.2)$, $3(0.3)$ and $4(0.4)$.
**Step:** That is $0.1 + 0.4 + 0.9 + 1.6$.
**Step:** The sum is $E[X] = 3$. The larger values have the larger probabilities, which is why the mean sits above the midpoint $2.5$.

---

:: id=expected-value-19 kp=expected-value d=3 section=expected-value-sec4
? A game with an unfair coin pays $\$6$ if the coin lands heads, and costs the player $\$2$ if it lands tails. The probability of heads is $\tfrac13$. Find the expected profit per toss, in dollars. Give an exact fraction.

**Answer:** \frac{2}{3}

**Solution:**
**Step:** Recall the expected value (mean) of a discrete random variable with PMF $f(x)$:
$$E[X] = \mu = \sum_x x\,f(x).$$
**Step:** The profit $P$ is $+6$ with probability $\tfrac13$, and $-2$ with probability $1 - \tfrac13 = \tfrac23$.
**Step:** Apply the formula, keeping the sign on the loss:

$$E[P] = 6\cdot\tfrac13 + (-2)\cdot\tfrac23.$$

**Step:** The products simplify to $2 - \tfrac43$.
**Step:** Put both terms over $3$ to subtract: $\tfrac63 - \tfrac43 = \tfrac23$. The expected profit is $\tfrac23$ of a dollar per toss, about $67$ cents, in the player's favour.

---

:: id=expected-value-20 kp=expected-value d=3 section=expected-value-sec4
? A warranty repair costs nothing with probability $0.9$, $\$120$ with probability $0.08$ and $\$240$ with probability $0.02$. Find the expected repair cost per unit, in dollars.

**Answer:** 14.4

**Solution:**
**Step:** Recall the expected value (mean) of a discrete random variable with PMF $f(x)$:
$$E[X] = \mu = \sum_x x\,f(x).$$
**Step:** Let $C$ be the cost. It takes three values, $0$, $120$ and $240$, with probabilities $0.9$, $0.08$ and $0.02$, which add to $1$.
**Step:** Weight each cost: $0(0.9) = 0$, $120(0.08) = 9.6$ and $240(0.02) = 4.8$.
**Step:** The sum is $E[C] = 9.6 + 4.8 = 14.4$.
**Step:** So the warranty costs $\$14.40$ per unit on average. Most units cost nothing, but the rare expensive repairs drive the average. This is the figure a manufacturer would use to price the warranty.

---

:: id=expected-value-21 kp=expected-value d=3 section=expected-value-sec3
? In a lot of $50$ chips, $35$ are good and earn a profit of $\$4$ each, and $15$ are bad and lose $\$6$ each. One chip is chosen at random. Find the expected profit, in dollars.

**Answer:** 1

**Solution:**
**Step:** Recall the expected value (mean) of a discrete random variable with PMF $f(x)$:
$$E[X] = \mu = \sum_x x\,f(x).$$
**Step:** The probabilities are the shares of the lot: $P(\text{good}) = \tfrac{35}{50} = 0.7$ and $P(\text{bad}) = \tfrac{15}{50} = 0.3$.
**Step:** The profit is $+4$ for a good chip and $-6$ for a bad one.
**Step:** $E = 4(0.7) + (-6)(0.3) = 2.8 - 1.8$.
**Step:** The expected profit is $\$1$ per chip. Check it by totals: $35(4) - 15(6) = 140 - 90 = 50$ for the whole lot, and $\tfrac{50}{50} = 1$.

---

:: id=expected-value-22 kp=expected-value d=3 section=expected-value-sec3
? The inspector counted the pins that are bent on $50$ connectors.

| Bent pins | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| Connectors | 10 | 15 | 15 | 10 |

Let $X$ be the number of bent pins on a randomly chosen connector. Find $E[X]$.

**Answer:** 1.5

**Solution:**
**Step:** Recall the expected value (mean) of a discrete random variable with PMF $f(x)$, and how a count table gives the PMF:
$$E[X] = \sum_x x\,f(x), \qquad f(x) = \frac{\text{count at } x}{\text{total count}}.$$
**Step:** The counts total $10 + 15 + 15 + 10 = 50$, so each count is divided by $50$ to give the probability.
**Step:** The probabilities are $0.2$, $0.3$, $0.3$ and $0.2$.
**Step:** The products are $0(0.2) = 0$, $1(0.3) = 0.3$, $2(0.3) = 0.6$ and $3(0.2) = 0.6$.
**Step:** The sum is $E[X] = 1.5$. The counts are symmetric about $1.5$, which agrees.

---

:: id=expected-value-23 kp=expected-value d=4 section=expected-value-sec2
? The PMF of $X$ is shown below.

| $x$ | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| $f(x)$ | $\tfrac1{10}$ | $\tfrac15$ | $\tfrac15$ | $\tfrac1{10}$ | $\tfrac3{10}$ | $\tfrac1{10}$ |

Find $E[X]$.

**Answer:** 2.6

**Solution:**
**Step:** Recall the expected value (mean) of a discrete random variable with PMF $f(x)$:
$$E[X] = \mu = \sum_x x\,f(x).$$
**Step:** The table has six values and mixed fractions. To add the products without slips, write every probability over $10$: $\tfrac1{10}, \tfrac2{10}, \tfrac2{10}, \tfrac1{10}, \tfrac3{10}, \tfrac1{10}$.
**Step:** The products are $0\cdot1$, $1\cdot2$, $2\cdot2$, $3\cdot1$, $4\cdot3$ and $5\cdot1$ over $10$, which are $0, 2, 4, 3, 12, 5$.
**Step:** Add the numerators:

$$E[X] = \frac{0 + 2 + 4 + 3 + 12 + 5}{10} = \frac{26}{10} = 2.6.$$

**Step:** Check that the probabilities sum to $1$: $1 + 2 + 2 + 1 + 3 + 1 = 10$ tenths. The mean $2.6$ lies in the range $0$ to $5$ and is pulled up by the heavy weight on $4$.

---

:: id=expected-value-24 kp=expected-value d=4 section=expected-value-sec2
? The number $X$ of failed units in a pack has PMF $f(x) = \dfrac{6 - x}{15}$ for $x = 1, 2, 3, 4, 5$, and $f(x) = 0$ otherwise. Find $E[X]$. Give an exact fraction.

**Answer:** \frac{7}{3}

**Solution:**
**Step:** Recall the expected value (mean) of a discrete random variable with PMF $f(x)$:
$$E[X] = \mu = \sum_x x\,f(x).$$
**Step:** Substitute each value into the rule to build the table: $f(1) = \tfrac5{15}$, $f(2) = \tfrac4{15}$, $f(3) = \tfrac3{15}$, $f(4) = \tfrac2{15}$ and $f(5) = \tfrac1{15}$. They add to $\tfrac{15}{15} = 1$.
**Step:** The products $x f(x)$ are $\tfrac5{15}$, $\tfrac8{15}$, $\tfrac9{15}$, $\tfrac8{15}$ and $\tfrac5{15}$.
**Step:** Add the numerators:

$$E[X] = \frac{5 + 8 + 9 + 8 + 5}{15} = \frac{35}{15}.$$

**Step:** Divide the top and bottom by $5$ to get $\tfrac73 \approx 2.33$. The mean is below the midpoint $3$ because the small values are the likelier ones.

---

:: id=expected-value-25 kp=expected-value d=4 section=expected-value-sec3
? A sensor's reading was recorded $30$ times.

| Reading | 10 | 20 | 30 | 40 | 50 |
|---|---|---|---|---|---|
| Times | 3 | 7 | 12 | 5 | 3 |

Let $X$ be a randomly chosen reading. Find $E[X]$. Give an exact fraction.

**Answer:** \frac{88}{3}

**Solution:**
**Step:** Recall the expected value (mean) of a discrete random variable with PMF $f(x)$, and how a count table gives the PMF:
$$E[X] = \sum_x x\,f(x), \qquad f(x) = \frac{\text{count at } x}{\text{total count}}.$$
**Step:** The counts sum to $3 + 7 + 12 + 5 + 3 = 30$, so each count over $30$ is the probability. We can keep the counts as weights and divide once at the end.
**Step:** The weighted values are $10(3) = 30$, $20(7) = 140$, $30(12) = 360$, $40(5) = 200$ and $50(3) = 150$.
**Step:** Their total is $30 + 140 + 360 + 200 + 150 = 880$, so

$$E[X] = \frac{880}{30} = \frac{88}{3}.$$

**Step:** As a decimal this is about $29.3$. It is close to $30$, the most common reading, and the check is that it lies between $10$ and $50$.

---

:: id=expected-value-26 kp=expected-value d=4 section=expected-value-sec4
? A fair die is rolled in a game. A $6$ pays $\$12$, a $4$ or a $5$ pays $\$2$, and a roll of $1$, $2$ or $3$ costs the player $\$3$. Find the expected profit per roll, in dollars. Give an exact fraction.

**Answer:** \frac{7}{6}

**Solution:**
**Step:** Recall the expected value (mean) of a discrete random variable with PMF $f(x)$:
$$E[X] = \mu = \sum_x x\,f(x).$$
**Step:** Group the faces by what they pay, and find each group's probability from the six equally likely faces: $P(+12) = \tfrac16$, $P(+2) = \tfrac26$ and $P(-3) = \tfrac36$.
**Step:** These add to $\tfrac66 = 1$, so the profit PMF is complete.
**Step:** Multiply each profit by its probability, keeping the sign on the loss:

$$E = 12\cdot\tfrac16 + 2\cdot\tfrac26 + (-3)\cdot\tfrac36 = \tfrac{12}{6} + \tfrac46 - \tfrac96.$$

**Step:** Add the numerators: $\tfrac{12 + 4 - 9}{6} = \tfrac76$.
**Step:** The expected profit is $\tfrac76 \approx \$1.17$ per roll. It is positive, so the game favours the player.

---

:: id=expected-value-27 kp=expected-value d=4 section=expected-value-sec4
? A game costs $\$4$ to play. A fair die is rolled and the player receives the number rolled in dollars, except that a roll of $6$ pays $\$12$. Find the expected profit, in dollars, over $10$ plays.

**Answer:** 5

**Solution:**
**Step:** Recall the expected value (mean) of a discrete random variable with PMF $f(x)$:
$$E[X] = \mu = \sum_x x\,f(x).$$
**Step:** Each face has probability $\tfrac16$. The payouts for the faces $1$ to $6$ are $1, 2, 3, 4, 5$ and $12$.
**Step:** The expected payout is $\dfrac{1 + 2 + 3 + 4 + 5 + 12}{6} = \dfrac{27}{6} = 4.5$ dollars.
**Step:** The expected profit per play is the expected payout minus the cost: $4.5 - 4 = 0.5$.
**Step:** Over $10$ plays the expected profits add up, so $10 \times 0.5 = 5$. The player expects to be $\$5$ ahead.

---

:: id=expected-value-28 kp=expected-value d=5 section=expected-value-sec4
? A game costs $\$10$ per play. With probability $\tfrac12$ it pays nothing, with probability $\tfrac14$ it pays $\$10$, with probability $\tfrac18$ it pays $\$20$ and with probability $\tfrac18$ it pays $\$60$. Find the expected profit, in dollars, over $8$ plays.

**Answer:** 20

**Solution:**
**Step:** Recall the expected value (mean) of a discrete random variable with PMF $f(x)$, whose probabilities add to $1$:
$$E[X] = \mu = \sum_x x\,f(x), \qquad \sum_x f(x) = 1.$$
**Step:** First check that the probabilities form a PMF: $\tfrac12 + \tfrac14 + \tfrac18 + \tfrac18 = 1$.
**Step:** The expected payout is a weighted sum of payouts: $0\cdot\tfrac12 + 10\cdot\tfrac14 + 20\cdot\tfrac18 + 60\cdot\tfrac18$.
**Step:** The products are $0$, $2.5$, $2.5$ and $7.5$, so the expected payout is $12.5$ dollars per play.
**Step:** Subtract the cost for the expected profit per play: $12.5 - 10 = 2.5$ dollars.
**Step:** Expected profits add over repeated plays, so $8 \times 2.5 = 20$. The player expects to gain $\$20$ over $8$ plays, even though half of the plays pay nothing.

---

:: id=expected-value-29 kp=expected-value d=5 section=expected-value-sec2
? The number $X$ of failed units in a pack has PMF $f(x) = \dfrac{x}{28}$ for $x = 1, 2, \dots, 7$, and $f(x) = 0$ otherwise. Find $E[X]$.

**Answer:** 5

**Solution:**
**Step:** Recall the expected value (mean) of a discrete random variable with PMF $f(x)$, whose probabilities add to $1$:
$$E[X] = \mu = \sum_x x\,f(x), \qquad \sum_x f(x) = 1.$$
**Step:** Check that it is a PMF. The numerators are $1 + 2 + \dots + 7 = 28$, so the probabilities add to $\tfrac{28}{28} = 1$.
**Step:** The product $x f(x) = \dfrac{x^2}{28}$, so every term is a square over $28$.
**Step:** The squares are $1, 4, 9, 16, 25, 36, 49$, and they add to $140$.
**Step:** So

$$E[X] = \frac{140}{28} = 5.$$

**Step:** Sanity check: the values run from $1$ to $7$ with the larger values likelier, so the mean must exceed the midpoint $4$. It does, at $5$.

---

:: id=expected-value-30 kp=expected-value d=5 section=expected-value-sec3
? A technician recorded how many connectors failed per rack, for $50$ racks.

| Failures | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| Racks | 2 | 8 | 15 | 12 | 10 | 3 |

Let $X$ be the number of failures in a randomly chosen rack. Find $E[X]$.

**Answer:** 2.58

**Solution:**
**Step:** Recall the expected value (mean) of a discrete random variable with PMF $f(x)$, and how a count table gives the PMF:
$$E[X] = \sum_x x\,f(x), \qquad f(x) = \frac{\text{count at } x}{\text{total count}}.$$
**Step:** The counts add to $2 + 8 + 15 + 12 + 10 + 3 = 50$. Check this total first, since every probability is a count divided by it.
**Step:** The weighted values are $0\cdot2 = 0$, $1\cdot8 = 8$, $2\cdot15 = 30$, $3\cdot12 = 36$, $4\cdot10 = 40$ and $5\cdot3 = 15$.
**Step:** Their total is $0 + 8 + 30 + 36 + 40 + 15 = 129$.
**Step:** Divide by $50$:

$$E[X] = \frac{129}{50} = 2.58.$$

**Step:** Check: the mean lies between $0$ and $5$, and the busiest columns are $2$ and $3$, so about $2.6$ is right.

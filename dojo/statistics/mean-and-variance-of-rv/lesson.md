---
topic: mean-and-variance-of-rv
title: Expected Values of Discrete Random Variables
order: 180
kps:
  - key: expected-value
    title: Expected value
    prerequisites: [discrete-random-variables/pmf]
---

# Lesson: full
:: id=mean-and-variance-of-rv-lesson minutes=25 title="Expected Values of Discrete Random Variables"

## The long-run average
:: role=tutorial kp=expected-value

A PMF tells us how likely each value of $X$ is. Often we want one number that sums the whole distribution up: where is it centred?

Suppose we could repeat the experiment thousands of times and average everything we see. That average settles down to a fixed number, the **expected value** (or **mean**) of $X$, written $E[X]$ or $\mu$.

We do not need to repeat anything to find it. Each value $x$ turns up a fraction $f(x)$ of the time, so it contributes $x \cdot f(x)$ to the average:

$$E[X] = \sum_{x \in S} x \cdot f(x).$$

Multiply every possible value by its probability, then add. A value that is more likely pulls the mean toward itself, which is why the mean is also called the balance point of the PMF.

The mean does not have to be a value $X$ can take. A fair die has mean $3.5$, and no roll ever shows $3.5$.

---

## Example: equally likely values
:: role=example kp=expected-value id=expected-value-sec1

A VS-100 selector knob has eight positions, labelled $1$ to $8$. Each position is equally likely to be used. Let $X$ be the position of a randomly chosen knob. Find $E[X]$.

**Plan.** The formula $E[X] = \sum x f(x)$ needs the probabilities, so we start there.

**The PMF.** There are $8$ equally likely values, so $f(x) = \dfrac18$ for each of $x = 1, 2, \dots, 8$.

**The sum.** Multiply each value by its probability and add:

$$E[X] = 1\cdot\tfrac18 + 2\cdot\tfrac18 + \dots + 8\cdot\tfrac18 = \frac{1 + 2 + \dots + 8}{8} = \frac{36}{8} = 4.5.$$

Because every probability is the same, we could pull $\tfrac18$ out of the sum. That is why, with equally likely values, the mean is simply the ordinary average of the values. It also sits exactly in the middle, between $1$ and $8$.

---

:: role=check kp=expected-value id=expected-value-lesson-check-1
? A counter shows one of the nine values $1, 2, \dots, 9$, each equally likely. Find the expected value of the display.

**Answer:** 5

**Solution:**
**Step:** Recall the expected value $E[X] = \sum_x x\,f(x)$, the plain average when all values are equally likely. The nine values are equally likely, so each has probability $\tfrac19$. The mean is the ordinary average of the values.
**Step:** The sum of $1$ to $9$ is $45$, so $E[X] = \dfrac{45}{9} = 5$. This is the middle value, as it should be for a symmetric list.

---

:: role=check kp=expected-value id=expected-value-lesson-check-1b
? A reset counter shows one of the six values $0, 1, 2, 3, 4, 5$, each equally likely. Find its expected value.

**Answer:** 2.5

**Solution:**
**Step:** Recall the expected value $E[X] = \sum_x x\,f(x)$, the plain average when all values are equally likely. There are six equally likely values, so each has probability $\tfrac16$ and the mean is their ordinary average.
**Step:** The values add to $0 + 1 + 2 + 3 + 4 + 5 = 15$, so $E[X] = \dfrac{15}{6} = 2.5$. The mean sits between $2$ and $3$, the middle of the list, and is not a value the counter can show.

---

## Example: a PMF with unequal probabilities
:: role=example kp=expected-value id=expected-value-sec2

![PMF of a repair time, f(1)=0.1, f(2)=0.3, f(3)=0.4, f(4)=0.2, with a dashed line at the mean 2.7](https://posh-nightingale-269.convex.site/dojo/figures/51c8dcb4829352bc.svg)

The time $X$, in days, to repair a failed sensor has this PMF.

| $x$ | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| $f(x)$ | 0.1 | 0.3 | 0.4 | 0.2 |

Find $E[X]$.

**Plan.** The probabilities are given, so we go straight to the sum $\sum x f(x)$. Take one product per column of the table.

**The products.** $1(0.1) = 0.1$, $2(0.3) = 0.6$, $3(0.4) = 1.2$ and $4(0.2) = 0.8$.

**The sum.**

$$E[X] = 0.1 + 0.6 + 1.2 + 0.8 = 2.7.$$

**Check.** The mean must lie between the smallest and the largest value, and $2.7$ does. It leans toward $3$ because $3$ is the likeliest value, and the dashed line in the picture is where the PMF balances.

---

:: role=check kp=expected-value id=expected-value-lesson-check-2
? The number $X$ of retries a sensor needs before it connects has this PMF.

| $x$ | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| $f(x)$ | 0.2 | 0.5 | 0.2 | 0.1 |

Find $E[X]$.

**Answer:** 1.2

**Solution:**
**Step:** Recall the expected value $E[X] = \sum_x x\,f(x)$. Multiply each value by its probability: $0(0.2) = 0$, $1(0.5) = 0.5$, $2(0.2) = 0.4$ and $3(0.1) = 0.3$.
**Step:** Add the products: $E[X] = 0 + 0.5 + 0.4 + 0.3 = 1.2$. This lies between $0$ and $3$ and is pulled toward $1$, the likeliest value.

---

:: role=check kp=expected-value id=expected-value-lesson-check-2b
? The PMF of $X$ is shown below.

| $x$ | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| $f(x)$ | $\tfrac16$ | $\tfrac13$ | $\tfrac13$ | $\tfrac16$ |

Find $E[X]$.

**Answer:** 2.5

**Solution:**
**Step:** Recall the expected value $E[X] = \sum_x x\,f(x)$. The products are $1\cdot\tfrac16 = \tfrac16$, $2\cdot\tfrac13 = \tfrac23$, $3\cdot\tfrac13 = 1$ and $4\cdot\tfrac16 = \tfrac23$. Put them over $6$ to add: $\tfrac16 + \tfrac46 + \tfrac66 + \tfrac46$.
**Step:** The sum is $\dfrac{1 + 4 + 6 + 4}{6} = \dfrac{15}{6} = 2.5$. The PMF is symmetric about $2.5$, so the mean is right in the middle, as expected.

---

## Counts instead of probabilities
:: role=tutorial kp=expected-value

Sometimes the data come as counts, not probabilities. If we pick one item at random from the group, the probability of a value is the share of the group that has it:

$$f(x) = \frac{\text{number with value } x}{\text{total number}}.$$

So first add up the counts to get the total, turn each count into a probability, and then use $E[X] = \sum x f(x)$ as before.

---

## Example: from counts to the mean
:: role=example kp=expected-value id=expected-value-sec3

A line inspector counted the defects on $20$ wafers.

| Defects | 0 | 1 | 2 |
|---|---|---|---|
| Wafers | 12 | 5 | 3 |

Let $X$ be the number of defects on a randomly chosen wafer. Find $E[X]$.

**Plan.** The table gives counts. We convert them to a PMF first, then take the weighted sum.

**The total.** $12 + 5 + 3 = 20$ wafers, which matches the problem.

**The PMF.** Divide each count by $20$: $f(0) = \tfrac{12}{20}$, $f(1) = \tfrac{5}{20}$, $f(2) = \tfrac{3}{20}$. These add to $1$, as a PMF must.

**The sum.**

$$E[X] = 0\cdot\tfrac{12}{20} + 1\cdot\tfrac{5}{20} + 2\cdot\tfrac{3}{20} = \frac{0 + 5 + 6}{20} = \frac{11}{20} = 0.55.$$

On average a wafer has $0.55$ defects. No wafer has half a defect. The mean is an average over many wafers.

---

:: role=check kp=expected-value id=expected-value-lesson-check-3
? Boards are tested and the number of failed solder joints on each is recorded.

| Failed joints | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| Boards | 8 | 6 | 4 | 2 |

Let $X$ be the number of failed joints on a randomly chosen board. Find $E[X]$.

**Answer:** 1

**Solution:**
**Step:** Recall the expected value $E[X] = \sum_x x\,f(x)$, with $f(x) = \dfrac{\text{count at } x}{\text{total count}}$. The total number of boards is $8 + 6 + 4 + 2 = 20$, so the probabilities are $\tfrac{8}{20}$, $\tfrac{6}{20}$, $\tfrac{4}{20}$ and $\tfrac{2}{20}$.
**Step:** The weighted sum is $E[X] = \dfrac{0\cdot 8 + 1\cdot 6 + 2\cdot 4 + 3\cdot 2}{20} = \dfrac{20}{20} = 1$.

---

:: role=check kp=expected-value id=expected-value-lesson-check-3b
? A router was run $10$ times and the number of attempts needed to connect was recorded.

| Attempts | 1 | 2 | 3 |
|---|---|---|---|
| Runs | 4 | 3 | 3 |

Let $X$ be the number of attempts in a randomly chosen run. Find $E[X]$.

**Answer:** 1.9

**Solution:**
**Step:** Recall the expected value $E[X] = \sum_x x\,f(x)$, with $f(x) = \dfrac{\text{count at } x}{\text{total count}}$. There are $10$ runs in all, so the probabilities are $0.4$, $0.3$ and $0.3$.
**Step:** The weighted sum is $E[X] = 1(0.4) + 2(0.3) + 3(0.3) = 0.4 + 0.6 + 0.9 = 1.9$ attempts.

---

## Expected profit
:: role=tutorial kp=expected-value

The values of $X$ can be money. Then $E[X]$ is the **expected profit**: the average gain per play in the long run. Treat a loss as a negative value. The expected profit is the sum of (profit)$\times$(probability) over every outcome, and if it is positive the game pays on average.

---

## Example: expected profit
:: role=example kp=expected-value id=expected-value-sec4

A batch of sensors is accepted with probability $0.7$, and the supplier then earns a profit of $\$40$. With probability $0.3$ the batch is rejected and the supplier loses $\$20$. Find the expected profit per batch.

**Plan.** There are two outcomes, so the profit $P$ has two values. We list them with their probabilities, as a PMF, and take the weighted sum.

**The PMF.** Accepted: $P = 40$ with probability $0.7$. Rejected: $P = -20$ with probability $0.3$. The probabilities add to $1$.

**The sum.** Keep the minus sign on the loss:

$$E[P] = 40(0.7) + (-20)(0.3) = 28 - 6 = 22.$$

The expected profit is $\$22$ per batch. Any one batch earns $\$40$ or loses $\$20$, and never exactly $\$22$. The $\$22$ is the average per batch over many batches.

---

:: role=check kp=expected-value id=expected-value-lesson-check-4
? A test run earns a profit of $\$50$ with probability $0.4$ and loses $\$10$ with probability $0.6$. Find the expected profit per run, in dollars.

**Answer:** 14

**Solution:**
**Step:** Recall the expected value $E[X] = \sum_x x\,f(x)$. The two outcomes are $+50$ with probability $0.4$ and $-10$ with probability $0.6$. The loss carries a minus sign.
**Step:** $E = 50(0.4) + (-10)(0.6) = 20 - 6 = 14$, so the expected profit is $\$14$ per run.

---

:: role=check kp=expected-value id=expected-value-lesson-check-4b
? A game costs $\$4$ to play. With probability $0.05$ it pays out $\$100$ (so the player gains $\$96$ after paying), and otherwise the player simply loses the $\$4$. Find the expected profit per play, in dollars.

**Answer:** 1

**Solution:**
**Step:** Recall the expected value $E[X] = \sum_x x\,f(x)$. The profit is $\$100 - \$4 = +96$ with probability $0.05$, and $-4$ with probability $0.95$.
**Step:** $E = 96(0.05) + (-4)(0.95) = 4.8 - 3.8 = 1$, so the expected profit is $\$1$ per play.

---

# Lesson: recap
:: id=mean-and-variance-of-rv-recap minutes=3 title="Expected values: recap"

## The rules
:: role=tutorial kp=expected-value

**Mean.** $E[X] = \sum x f(x)$. Multiply each value by its probability, then add. From counts, divide by the total to get the probabilities first. For money, treat losses as negative.

---

## Example: the mean
:: role=example kp=expected-value

$X = 0, 1, 2$ with probabilities $0.2, 0.5, 0.3$. Then $E[X] = 0 + 0.5 + 0.6 = 1.1$.

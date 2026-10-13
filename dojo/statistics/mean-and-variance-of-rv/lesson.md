---
topic: mean-and-variance-of-rv
title: Mean and Variance of a Discrete Random Variable
order: 180
kps:
  - key: expected-value
    title: Expected value
    prerequisites: [discrete-random-variables/pmf]
  - key: variance-of-rv
    title: Variance and standard deviation of a random variable
    prerequisites: [expected-value]
  - key: linear-functions-of-rv
    title: Expected value and variance of aX + b
    prerequisites: [variance-of-rv]
---

# Lesson: full
:: id=mean-and-variance-of-rv-lesson minutes=90 title="Mean and Variance of a Discrete Random Variable"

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

## How spread out is the distribution?
:: role=tutorial kp=variance-of-rv

Two PMFs can have the same mean and still look very different. Both of these have mean $3$:

![Stem plot of a PMF with 0.25, 0.5, 0.25 at x = 2, 3, 4](https://posh-nightingale-269.convex.site/dojo/figures/39ede10bf72f566d.svg)

![Stem plot of a PMF with 0.25, 0.5, 0.25 at x = 1, 3, 5](https://posh-nightingale-269.convex.site/dojo/figures/d058edcbc391d894.svg)

The second one is more spread out, and the mean cannot tell them apart. We measure the spread with the **variance**: the average squared distance from the mean,

$$\operatorname{Var}[X] = E\big[(X - \mu)^2\big] = \sum_{x \in S} (x - \mu)^2 \cdot f(x), \qquad \mu = E[X].$$

For every value, find how far it sits from $\mu$, square that distance so that values on both sides count as positive, then weight by the probability. A distribution that is clumped near $\mu$ has a small variance, and a spread-out one has a large variance. Variance is written $\sigma^2$ as well.

---

## Example: variance from the definition
:: role=example kp=variance-of-rv id=variance-of-rv-sec1

The number $X$ of retries before a sensor connects has this PMF.

| $x$ | 1 | 2 | 3 |
|---|---|---|---|
| $f(x)$ | 0.2 | 0.5 | 0.3 |

Find $\operatorname{Var}[X]$.

**Plan.** The definition needs $\mu$ first, because every term measures the distance from it. So: find the mean, then the squared distances, then the weighted sum.

**The mean.** $\mu = 1(0.2) + 2(0.5) + 3(0.3) = 0.2 + 1.0 + 0.9 = 2.1$.

**The squared distances.** $(1 - 2.1)^2 = 1.21$, $(2 - 2.1)^2 = 0.01$ and $(3 - 2.1)^2 = 0.81$.

**The weighted sum.**

$$\operatorname{Var}[X] = 1.21(0.2) + 0.01(0.5) + 0.81(0.3) = 0.242 + 0.005 + 0.243 = 0.49.$$

The value $2$ is nearly at the mean and is the likeliest, so it adds almost nothing. The variance is small, about $0.49$, which says $X$ stays close to $2.1$.

---

:: role=check kp=variance-of-rv id=variance-of-rv-lesson-check-1
? $X$ has this PMF.

| $x$ | 0 | 1 | 2 |
|---|---|---|---|
| $f(x)$ | 0.3 | 0.4 | 0.3 |

Find $\operatorname{Var}[X]$.

**Answer:** 0.6

**Solution:**
**Step:** Recall the variance $\operatorname{Var}[X] = \sum_x (x - \mu)^2 f(x) = E[X^2] - (E[X])^2$, with $\mu = E[X] = \sum x f(x)$. The mean is $0(0.3) + 1(0.4) + 2(0.3) = 1$. The PMF is symmetric about $1$, so this is no surprise.
**Step:** The squared distances from $1$ are $1$, $0$ and $1$, so $\operatorname{Var}[X] = 1(0.3) + 0(0.4) + 1(0.3) = 0.6$.

---

:: role=check kp=variance-of-rv id=variance-of-rv-lesson-check-1b
? $X$ takes the values $2$, $4$ and $6$ with probabilities $0.25$, $0.5$ and $0.25$. Find $\operatorname{Var}[X]$.

**Answer:** 2

**Solution:**
**Step:** Recall the variance $\operatorname{Var}[X] = \sum_x (x - \mu)^2 f(x) = E[X^2] - (E[X])^2$, with $\mu = E[X] = \sum x f(x)$. The mean is $2(0.25) + 4(0.5) + 6(0.25) = 0.5 + 2 + 1.5 = 4$.
**Step:** The squared distances from $4$ are $4$, $0$ and $4$, so $\operatorname{Var}[X] = 4(0.25) + 0(0.5) + 4(0.25) = 2$.

---

## A shortcut for the variance
:: role=tutorial kp=variance-of-rv

The definition needs a squared distance for every value, and it is easy to slip on those subtractions. Expanding the square gives a formula that is quicker:

$$\operatorname{Var}[X] = E[X^2] - (E[X])^2.$$

Why it works: expand $(X - \mu)^2 = X^2 - 2\mu X + \mu^2$, then take the expected value of each piece. Since $\mu$ is a constant, $E[2\mu X] = 2\mu \cdot \mu$ and $E[\mu^2] = \mu^2$, which leaves $E[X^2] - 2\mu^2 + \mu^2 = E[X^2] - \mu^2$.

Here $E[X^2] = \sum x^2 f(x)$: square the *values*, keep the probabilities, and add. Notice that $E[X^2]$ and $(E[X])^2$ are different numbers. So the recipe is: find $E[X]$, find $E[X^2]$, subtract the square of the first from the second.

---

## Example: variance from $E[X]$ and $E[X^2]$
:: role=example kp=variance-of-rv id=variance-of-rv-sec2

For a certain random variable, $E[X] = 5$ and $E[X^2] = 31$. Find $\operatorname{Var}[X]$.

**Plan.** Both ingredients of the shortcut are given, so we only substitute.

**Substitute.** The mean is squared: $(E[X])^2 = 5^2 = 25$. Then

$$\operatorname{Var}[X] = E[X^2] - (E[X])^2 = 31 - 25 = 6.$$

**Check.** A variance can never be negative. If we had got $E[X^2] < (E[X])^2$ we would know something was wrong.

---

:: role=check kp=variance-of-rv id=variance-of-rv-lesson-check-2
? $E[X] = 2$ and $E[X^2] = 9$. Find $\operatorname{Var}[X]$.

**Answer:** 5

**Solution:**
**Step:** Recall the shortcut formula $\operatorname{Var}[X] = E[X^2] - (E[X])^2$. Use $\operatorname{Var}[X] = E[X^2] - (E[X])^2$. The square of the mean is $2^2 = 4$.
**Step:** $\operatorname{Var}[X] = 9 - 4 = 5$, which is positive, as a variance must be.

---

:: role=check kp=variance-of-rv id=variance-of-rv-lesson-check-2b
? $E[X] = \tfrac12$ and $E[X^2] = \tfrac34$. Find $\operatorname{Var}[X]$.

**Answer:** \frac{1}{2}

**Solution:**
**Step:** Recall the shortcut formula $\operatorname{Var}[X] = E[X^2] - (E[X])^2$. Square the mean first: $\left(\tfrac12\right)^2 = \tfrac14$.
**Step:** $\operatorname{Var}[X] = \tfrac34 - \tfrac14 = \tfrac12$. It is positive, so the numbers are consistent.

---

## Example: variance from a PMF with the shortcut
:: role=example kp=variance-of-rv id=variance-of-rv-sec3

A selector is set to one of the values $2, 4, 6, 8, 10$, each equally likely. Find $\operatorname{Var}[X]$ for the value $X$ it shows.

**Plan.** We need $E[X]$ and $E[X^2]$ and then the shortcut. Both come from the PMF, so we find that first.

**The PMF.** Five equally likely values, so $f(x) = \tfrac15$ for each.

**The mean.**

$$E[X] = \frac{2 + 4 + 6 + 8 + 10}{5} = \frac{30}{5} = 6.$$

**The mean of the squares.** Square the values and keep the same probabilities:

$$E[X^2] = \frac{4 + 16 + 36 + 64 + 100}{5} = \frac{220}{5} = 44.$$

**The variance.**

$$\operatorname{Var}[X] = 44 - 6^2 = 44 - 36 = 8.$$

Use this route whenever the mean is not a round number, because squaring the values is easier than squaring each distance.

---

:: role=check kp=variance-of-rv id=variance-of-rv-lesson-check-3
? A selector shows one of the eight values $1, 2, \dots, 8$, each equally likely. Find $\operatorname{Var}[X]$.

**Answer:** 5.25

**Solution:**
**Step:** Recall the shortcut formula $\operatorname{Var}[X] = E[X^2] - (E[X])^2$, with $E[X] = \sum x f(x)$ and $E[X^2] = \sum x^2 f(x)$. The mean is $\dfrac{36}{8} = 4.5$. The squares are $1, 4, 9, 16, 25, 36, 49, 64$, which add to $204$, so $E[X^2] = \dfrac{204}{8} = 25.5$.
**Step:** $\operatorname{Var}[X] = 25.5 - 4.5^2 = 25.5 - 20.25 = 5.25$.

---

:: role=check kp=variance-of-rv id=variance-of-rv-lesson-check-3b
? $X$ equals $0$, $10$ or $20$ with equal probability. Find $\operatorname{Var}[X]$. Give an exact fraction.

**Answer:** \frac{200}{3}

**Solution:**
**Step:** Recall the shortcut formula $\operatorname{Var}[X] = E[X^2] - (E[X])^2$, with $E[X] = \sum x f(x)$ and $E[X^2] = \sum x^2 f(x)$. Each value has probability $\tfrac13$. The mean is $\dfrac{0 + 10 + 20}{3} = 10$, and $E[X^2] = \dfrac{0 + 100 + 400}{3} = \dfrac{500}{3}$.
**Step:** $\operatorname{Var}[X] = \dfrac{500}{3} - 10^2 = \dfrac{500}{3} - \dfrac{300}{3} = \dfrac{200}{3}$.

---

## Standard deviation
:: role=tutorial kp=variance-of-rv

The variance is in squared units: if $X$ is in days, $\operatorname{Var}[X]$ is in days$^2$. To get back to the units of $X$, take the square root. This is the **standard deviation**:

$$\operatorname{SD}[X] = \sigma = \sqrt{\operatorname{Var}[X]}.$$

It is the usual distance of a value of $X$ from the mean. In later lessons we use it to judge how surprising an observation is.

---

## Example: a standard deviation
:: role=example kp=variance-of-rv id=variance-of-rv-sec4

A selector shows one of the four values $1, 3, 5, 7$, each equally likely. Find $\operatorname{SD}[X]$.

**Plan.** The standard deviation is the square root of the variance, so we compute the variance with the shortcut and take the root at the end.

**The mean.** $E[X] = \dfrac{1 + 3 + 5 + 7}{4} = 4$.

**The mean of the squares.** $E[X^2] = \dfrac{1 + 9 + 25 + 49}{4} = \dfrac{84}{4} = 21$.

**The variance.** $\operatorname{Var}[X] = 21 - 4^2 = 5$.

**The root.**

$$\operatorname{SD}[X] = \sqrt{5} \approx 2.24.$$

Take the root only at the very end. Taking square roots of the earlier pieces would give a wrong answer.

---

:: role=check kp=variance-of-rv id=variance-of-rv-lesson-check-4
? $X$ equals $0$, $2$ or $4$ with probabilities $0.25$, $0.5$ and $0.25$. Find $\operatorname{SD}[X]$, as an exact value.

**Answer:** \sqrt{2}

**Solution:**
**Step:** Recall the shortcut formula $\operatorname{Var}[X] = E[X^2] - (E[X])^2$, with $E[X] = \sum x f(x)$ and $E[X^2] = \sum x^2 f(x)$. The mean is $0 + 2(0.5) + 4(0.25) = 2$, and $E[X^2] = 0 + 4(0.5) + 16(0.25) = 2 + 4 = 6$.
**Step:** $\operatorname{Var}[X] = 6 - 2^2 = 2$, so $\operatorname{SD}[X] = \sqrt{2}$.

---

:: role=check kp=variance-of-rv id=variance-of-rv-lesson-check-4b
? Four boards were inspected: three had $0$ defects and one had $2$ defects. Let $X$ be the number of defects on a randomly chosen board. Find $\operatorname{SD}[X]$, as an exact value.

**Answer:** \frac{\sqrt{3}}{2}

**Solution:**
**Step:** Recall the shortcut formula $\operatorname{Var}[X] = E[X^2] - (E[X])^2$, with $E[X] = \sum x f(x)$ and $E[X^2] = \sum x^2 f(x)$. The probabilities are $\tfrac34$ for $0$ and $\tfrac14$ for $2$. So $E[X] = 2\cdot\tfrac14 = \tfrac12$ and $E[X^2] = 4\cdot\tfrac14 = 1$.
**Step:** $\operatorname{Var}[X] = 1 - \tfrac14 = \tfrac34$, so $\operatorname{SD}[X] = \sqrt{\tfrac34} = \dfrac{\sqrt3}{2}$.

---

## Constants
:: role=tutorial kp=linear-functions-of-rv

A constant never varies, so the average of a constant is that constant, and its spread is zero. For any constant $a$:

$$E[a] = a, \qquad \operatorname{Var}[a] = 0.$$

---

## Example: the mean of a constant
:: role=example kp=linear-functions-of-rv id=linear-functions-of-rv-sec1

Let $k = 4$ be a constant. Find $E[2k + 1]$.

**Plan.** The number $k$ is fixed, so $2k + 1$ is just a fixed number, with no randomness left.

**The value.** $2k + 1 = 2(4) + 1 = 9$.

**The answer.** The expected value of a constant is itself, so $E[9] = 9$.

---

:: role=check kp=linear-functions-of-rv id=linear-functions-of-rv-lesson-check-1
? Let $c = 3$ be a constant. Find $E[c^2 - 1]$.

**Answer:** 8

**Solution:**
**Step:** Recall that a constant $c$ never varies: $E[c] = c$ and $\operatorname{Var}[c] = 0$. The expression $c^2 - 1 = 3^2 - 1 = 8$ is a fixed number, with nothing random in it.
**Step:** The expected value of a constant is that constant, so $E[8] = 8$.

---

:: role=check kp=linear-functions-of-rv id=linear-functions-of-rv-lesson-check-1b
? Let $k = 6$ be a constant. Find $E[3k - 7]$.

**Answer:** 11

**Solution:**
**Step:** Recall that a constant $c$ never varies: $E[c] = c$ and $\operatorname{Var}[c] = 0$. Since $k$ is fixed, $3k - 7 = 3(6) - 7 = 11$ is a fixed number, so nothing random is left.
**Step:** The expected value of a constant is that constant, so $E[11] = 11$.

---

## Example: the variance of a constant
:: role=example kp=linear-functions-of-rv id=linear-functions-of-rv-sec2

Let $k = 4$ be a constant. Find $\operatorname{Var}[2k + 1]$.

**Plan.** Again $2k + 1 = 9$ is a fixed number. The variance measures how far a quantity strays from its mean, and a constant never strays.

**The answer.** $\operatorname{Var}[9] = 0$.

---

:: role=check kp=linear-functions-of-rv id=linear-functions-of-rv-lesson-check-6
? Let $k = 5$ be a constant. Find $\operatorname{Var}[k^2 + 7]$.

**Answer:** 0

**Solution:**
**Step:** Recall that a constant $c$ never varies: $E[c] = c$ and $\operatorname{Var}[c] = 0$. The expression $k^2 + 7 = 32$ is a fixed number, so it never varies.
**Step:** A constant has no spread, so $\operatorname{Var}[32] = 0$.

---

:: role=check kp=linear-functions-of-rv id=linear-functions-of-rv-lesson-check-6b
? Let $k = 2$ be a constant. Find $\operatorname{Var}[3k - 1]$.

**Answer:** 0

**Solution:**
**Step:** Recall that a constant $c$ never varies: $E[c] = c$ and $\operatorname{Var}[c] = 0$. Since $k$ is fixed, $3k - 1 = 5$ is a fixed number, with no randomness in it.
**Step:** A constant has no spread around its mean, so $\operatorname{Var}[5] = 0$.

---

## Scaling a random variable
:: role=tutorial kp=linear-functions-of-rv

If every value of $X$ is multiplied by a constant $a$, the average is multiplied by $a$ too, and the constant factors out of the sum:

$$E[aX] = \sum a x\, f(x) = a \sum x\, f(x) = a\,E[X].$$

---

## Example: the mean of $aX$
:: role=example kp=linear-functions-of-rv id=linear-functions-of-rv-sec3

The number $X$ of failed units in a small batch has this PMF.

| $x$ | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| $f(x)$ | 0.1 | 0.4 | 0.3 | 0.2 |

Each failed unit costs $\$5$ to replace. Find the expected cost, $E[5X]$.

**Plan.** The scaling rule says $E[5X] = 5E[X]$, so we need $E[X]$ first.

**The mean.** $E[X] = 0(0.1) + 1(0.4) + 2(0.3) + 3(0.2) = 0.4 + 0.6 + 0.6 = 1.6$.

**Scale it.** $E[5X] = 5(1.6) = 8$.

The expected cost is $\$8$. We could have multiplied every value by $5$ first and then averaged, and we would get the same $8$. The rule just saves work.

---

:: role=check kp=linear-functions-of-rv id=linear-functions-of-rv-lesson-check-2
? $E[X] = 2$. Find $E[-3X]$.

**Answer:** -6

**Solution:**
**Step:** Recall the scaling rule $E[aX] = a\,E[X]$. The scaling rule holds for negative constants too, so $E[-3X] = -3\,E[X]$.
**Step:** Substitute the given mean: $E[-3X] = -3(2) = -6$. The sign of the factor carries through to the answer.

---

:: role=check kp=linear-functions-of-rv id=linear-functions-of-rv-lesson-check-2b
? $X$ has this PMF.

| $x$ | 1 | 2 | 3 |
|---|---|---|---|
| $f(x)$ | 0.5 | 0.25 | 0.25 |

Find $E[4X]$.

**Answer:** 7

**Solution:**
**Step:** Recall the rule $E[aX + b] = a\,E[X] + b$ and the mean $E[X] = \sum x f(x)$. First the mean: $E[X] = 1(0.5) + 2(0.25) + 3(0.25) = 0.5 + 0.5 + 0.75 = 1.75$.
**Step:** Then scale it: $E[4X] = 4(1.75) = 7$.

---

## Scaling and shifting
:: role=tutorial kp=linear-functions-of-rv

A shift by $b$ adds $b$ to every value, so it adds $b$ to the average. Together with scaling:

$$E[aX + b] = a\,E[X] + b.$$

---

## Example: the mean of $aX + b$
:: role=example kp=linear-functions-of-rv id=linear-functions-of-rv-sec4

If $E[X] = 4$, find $E[3 - 2X]$.

**Plan.** Write the expression in the form $aX + b$, so that we can see $a$ and $b$ clearly.

**Identify.** $3 - 2X = (-2)X + 3$, so $a = -2$ and $b = 3$. The minus sign belongs to $a$.

**Apply.**

$$E[3 - 2X] = -2\,E[X] + 3 = -2(4) + 3 = -8 + 3 = -5.$$

---

:: role=check kp=linear-functions-of-rv id=linear-functions-of-rv-lesson-check-3
? $E[X] = \tfrac13$. Find $E[6X + 1]$.

**Answer:** 3

**Solution:**
**Step:** Recall the rule $E[aX + b] = a\,E[X] + b$. Here $a = 6$ and $b = 1$, so $E[6X + 1] = 6\,E[X] + 1$.
**Step:** Substitute the mean: $6\left(\tfrac13\right) + 1 = 2 + 1 = 3$.

---

:: role=check kp=linear-functions-of-rv id=linear-functions-of-rv-lesson-check-3b
? $E[X] = 6$. Find $E\left[10 - \tfrac12 X\right]$.

**Answer:** 7

**Solution:**
**Step:** Recall the rule $E[aX + b] = a\,E[X] + b$. Write it as $-\tfrac12 X + 10$, so $a = -\tfrac12$ and $b = 10$.
**Step:** $E = -\tfrac12(6) + 10 = -3 + 10 = 7$.

---

## The variance of $aX$ and $aX + b$
:: role=tutorial kp=linear-functions-of-rv

Scaling stretches the distribution, and distances grow by the factor $|a|$. The variance averages *squared* distances, so it grows by $a^2$:

$$\operatorname{Var}[aX] = a^2 \operatorname{Var}[X].$$

A shift slides every value by the same amount and leaves the distances between values alone, so it does not change the spread:

$$\operatorname{Var}[aX + b] = a^2 \operatorname{Var}[X].$$

The shift $b$ drops out, and so does the sign of $a$, because $a^2$ is never negative. Compare with the mean, where both $a$ and $b$ matter.

---

## Example: the variance of $aX$
:: role=example kp=linear-functions-of-rv id=linear-functions-of-rv-sec5

$X$ has this PMF and $E[X] = 2$.

| $x$ | 1 | 2 | 3 |
|---|---|---|---|
| $f(x)$ | 0.3 | 0.4 | 0.3 |

Find $\operatorname{Var}[-4X]$.

**Plan.** The scaling rule gives $\operatorname{Var}[-4X] = (-4)^2 \operatorname{Var}[X]$, so we need $\operatorname{Var}[X]$.

**The variance of $X$.** Use the shortcut. $E[X^2] = 1(0.3) + 4(0.4) + 9(0.3) = 0.3 + 1.6 + 2.7 = 4.6$. Then $\operatorname{Var}[X] = 4.6 - 2^2 = 0.6$.

**Scale it.** $(-4)^2 = 16$, so $\operatorname{Var}[-4X] = 16(0.6) = 9.6$.

The answer is positive even though the factor is negative.

---

:: role=check kp=linear-functions-of-rv id=linear-functions-of-rv-lesson-check-4
? $\operatorname{Var}[X] = 5$. Find $\operatorname{Var}[3X]$.

**Answer:** 45

**Solution:**
**Step:** Recall the scaling rule for the variance, $\operatorname{Var}[aX] = a^2 \operatorname{Var}[X]$. The factor $3$ comes out squared, so $\operatorname{Var}[3X] = 3^2 \operatorname{Var}[X]$.
**Step:** Substitute the given variance: $9 \cdot 5 = 45$.

---

:: role=check kp=linear-functions-of-rv id=linear-functions-of-rv-lesson-check-4b
? $X$ equals $0$ or $2$ with probability $0.5$ each, and $E[X] = 1$. Find $\operatorname{Var}[6X]$.

**Answer:** 36

**Solution:**
**Step:** Recall $\operatorname{Var}[X] = E[X^2] - (E[X])^2$ and $\operatorname{Var}[aX + b] = a^2 \operatorname{Var}[X]$. First, $E[X^2] = 0(0.5) + 4(0.5) = 2$, so $\operatorname{Var}[X] = 2 - 1^2 = 1$.
**Step:** The factor $6$ comes out squared, so $\operatorname{Var}[6X] = 36 \cdot 1 = 36$.

---

## Example: the variance of $aX + b$
:: role=example kp=linear-functions-of-rv id=linear-functions-of-rv-sec6

If $\operatorname{Var}[X] = 7$, find $\operatorname{Var}[2 - 3X]$.

**Plan.** Write $2 - 3X = (-3)X + 2$, so $a = -3$ and $b = 2$. Only $a$ matters for the variance.

**Apply.**

$$\operatorname{Var}[2 - 3X] = (-3)^2 \operatorname{Var}[X] = 9(7) = 63.$$

The $+2$ vanished: sliding all values by $2$ changes where the distribution sits, but not how wide it is.

---

:: role=check kp=linear-functions-of-rv id=linear-functions-of-rv-lesson-check-5
? $\operatorname{Var}[X] = 2.5$. Find $\operatorname{Var}[4X + 9]$.

**Answer:** 40

**Solution:**
**Step:** Recall the variance rule $\operatorname{Var}[aX + b] = a^2 \operatorname{Var}[X]$. Here $a = 4$ and $b = 9$. Only $a$ affects the variance, and it enters squared.
**Step:** $\operatorname{Var}[4X + 9] = 16(2.5) = 40$.

---

:: role=check kp=linear-functions-of-rv id=linear-functions-of-rv-lesson-check-5b
? $\operatorname{Var}[X] = 12$. Find $\operatorname{Var}\left[5 - \tfrac12 X\right]$.

**Answer:** 3

**Solution:**
**Step:** Recall the variance rule $\operatorname{Var}[aX + b] = a^2 \operatorname{Var}[X]$. Write it as $-\tfrac12 X + 5$, so $a = -\tfrac12$. The $5$ does not affect the variance.
**Step:** $\left(-\tfrac12\right)^2 = \tfrac14$, so the variance is $\tfrac14(12) = 3$.

---

# Lesson: recap
:: id=mean-and-variance-of-rv-recap minutes=8 title="Mean and variance: recap"

## The rules
:: role=tutorial kp=expected-value

**Mean.** $E[X] = \sum x f(x)$. Multiply each value by its probability, then add. From counts, divide by the total to get the probabilities first. For money, treat losses as negative.

**Variance.** $\operatorname{Var}[X] = \sum (x - \mu)^2 f(x) = E[X^2] - (E[X])^2$, with $E[X^2] = \sum x^2 f(x)$. The standard deviation is $\sqrt{\operatorname{Var}[X]}$, taken last.

**Linear changes.** $E[a] = a$, $\operatorname{Var}[a] = 0$, and

$$E[aX + b] = a\,E[X] + b, \qquad \operatorname{Var}[aX + b] = a^2 \operatorname{Var}[X].$$

---

## Example: the mean
:: role=example kp=expected-value

$X = 0, 1, 2$ with probabilities $0.2, 0.5, 0.3$. Then $E[X] = 0 + 0.5 + 0.6 = 1.1$.

---

## Example: the variance
:: role=example kp=variance-of-rv

With the same PMF, $E[X^2] = 0 + 0.5 + 1.2 = 1.7$, so $\operatorname{Var}[X] = 1.7 - 1.1^2 = 1.7 - 1.21 = 0.49$ and $\operatorname{SD}[X] = 0.7$.

---

## Example: a linear change
:: role=example kp=linear-functions-of-rv

For $Y = 2X + 3$: $E[Y] = 2(1.1) + 3 = 5.2$ and $\operatorname{Var}[Y] = 2^2(0.49) = 1.96$.
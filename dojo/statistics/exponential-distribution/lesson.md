---
topic: exponential-distribution
title: The exponential distribution
order: 290
kps:
  - key: exponential-probabilities
    title: "Exponential probabilities: X ~ Exp(λ) has density λe^(−λx) for x ≥ 0, so P(X < a) = 1 − e^(−λa), P(X > a) = e^(−λa) and P(a < X < b) = e^(−λa) − e^(−λb)"
    prerequisites: [pdf-infinite-domains/pdf-infinite-domains, improper-exponential-integrals/improper-exponential-integrals]
  - key: exponential-memoryless
    title: "The memoryless property: P(X > s + t | X > s) = P(X > t) = e^(−λt), and P(X ≤ s + t | X > s) = 1 − e^(−λt)"
    prerequisites: [exponential-probabilities, conditional-probability/conditional-probability]
---

# Lesson: full
:: id=exponential-distribution-lesson minutes=24 title="The exponential distribution"

## The exponential density
:: role=tutorial kp=exponential-probabilities

Some quantities are a **waiting amount**: the time until the next customer walks in, the distance between two potholes, the lifetime of a bulb. They are continuous, they cannot be negative, and short waits are more likely than long ones. The **exponential distribution** is the standard model for such waits.

A continuous random variable $X$ is exponential with **rate** $\lambda > 0$, written $X \sim \text{Exp}(\lambda)$, if its density is

$$f(x) = \begin{cases} \lambda e^{-\lambda x}, & x \ge 0, \\ 0, & x < 0. \end{cases}$$

The density starts at its highest value $\lambda$ at $x = 0$ and decays toward $0$ as $x$ grows. A bigger $\lambda$ makes it start higher and die faster, so the waits are shorter.

As for any continuous variable, a probability is the area under the density:

$$P(a < X < b) = \int_a^b f(x)\,dx.$$

Because $X$ is continuous, a single point has probability $0$, so $<$ and $\le$ give the same answer. Here the density has a simple antiderivative. For $a \ge 0$ the antiderivative of $\lambda e^{-\lambda x}$ is $-e^{-\lambda x}$, so

$$P(X < a) = \int_0^a \lambda e^{-\lambda x}\,dx = \Big[-e^{-\lambda x}\Big]_0^a = 1 - e^{-\lambda a}.$$

---

## Example: a "less than" probability
:: role=example kp=exponential-probabilities id=exponential-probabilities-sec1

Given $X \sim \text{Exp}(3)$, find $P(X < 0.5)$. Round the answer to $4$ decimal places.

**Step 1: write the density.** For $X \sim \text{Exp}(\lambda)$ the density is $f(x) = \lambda e^{-\lambda x}$ for $x \ge 0$ and $0$ otherwise. With $\lambda = 3$ it is $f(x) = 3e^{-3x}$ for $x \ge 0$.

**Step 2: set up the area.** $X$ cannot be negative, so the area to the left of $0.5$ starts at $0$:

$$P(X < 0.5) = \int_0^{0.5} 3e^{-3x}\,dx.$$

**Step 3: integrate.** The antiderivative of $3e^{-3x}$ is $-e^{-3x}$, because differentiating $-e^{-3x}$ gives $3e^{-3x}$. So

$$\int_0^{0.5} 3e^{-3x}\,dx = \Big[-e^{-3x}\Big]_0^{0.5} = -e^{-1.5} + e^{0} = 1 - e^{-1.5}.$$

**Step 4: evaluate.** $e^{-1.5} \approx 0.2231$, so

$$P(X < 0.5) \approx 1 - 0.2231 = 0.7769.$$

**Step 5: check.** The mean wait for rate $3$ is a third of a unit, so $0.5$ is already past the typical wait. A probability well above one half is right.

---

:: role=check kp=exponential-probabilities id=exponential-probabilities-lesson-check-1a
? Given $X \sim \text{Exp}\left(\dfrac14\right)$, find $P(X \le 4)$. Round the answer to $4$ decimal places.

**Answer:** 0.6321
**Tolerance:** 0.0001

**Solution:**
**Step:** For $X \sim \text{Exp}(\lambda)$ the density is $\lambda e^{-\lambda x}$ for $x \ge 0$, and $P(X \le a) = \int_0^a \lambda e^{-\lambda x}\,dx = 1 - e^{-\lambda a}$. Here $\lambda = \tfrac14$ and $a = 4$.
**Step:** The product is $\lambda a = \tfrac14 \cdot 4 = 1$, so $P(X \le 4) = 1 - e^{-1} \approx 1 - 0.3679 = 0.6321$.
**Step:** Check: the mean wait is $\tfrac1\lambda = 4$, so $4$ is the typical wait, and a bit under two thirds of the probability lies below it. $0.6321$ fits.

---

:: role=check kp=exponential-probabilities id=exponential-probabilities-lesson-check-1b
? Given $X \sim \text{Exp}(5)$, find $P(X < 0.1)$. Round the answer to $4$ decimal places.

**Answer:** 0.3935
**Tolerance:** 0.0001

**Solution:**
**Step:** The density is $5e^{-5x}$ for $x \ge 0$, so $P(X < 0.1) = \int_0^{0.1} 5e^{-5x}\,dx = \Big[-e^{-5x}\Big]_0^{0.1}$.
**Step:** Evaluate the bracket: $-e^{-0.5} + e^{0} = 1 - e^{-0.5}$. With $e^{-0.5} \approx 0.6065$ this is $0.3935$.
**Step:** Check: with rate $5$ the waits are short, but $0.1$ is only half the mean wait of $0.2$, so a probability a little over a third is reasonable.

---

## Example: a "greater than" probability
:: role=example kp=exponential-probabilities id=exponential-probabilities-sec2

Given $X \sim \text{Exp}(0.4)$, find $P(X \ge 2.5)$. Round the answer to $4$ decimal places.

**Step 1: write the density.** With $\lambda = 0.4$ the density is $f(x) = 0.4e^{-0.4x}$ for $x \ge 0$.

**Step 2: set up the area.** "Greater than" means the area to the right of $2.5$, with no upper end:

$$P(X \ge 2.5) = \int_{2.5}^{\infty} 0.4e^{-0.4x}\,dx.$$

**Step 3: integrate and take the limit.** The antiderivative is $-e^{-0.4x}$. At the upper end, $-e^{-0.4x} \to 0$ as $x \to \infty$, because the exponent goes to $-\infty$. So

$$\int_{2.5}^{\infty} 0.4e^{-0.4x}\,dx = \Big[-e^{-0.4x}\Big]_{2.5}^{\infty} = 0 + e^{-0.4 \cdot 2.5} = e^{-1}.$$

**Step 4: evaluate.** $e^{-1} \approx 0.3679$, so $P(X \ge 2.5) \approx 0.3679$.

**Step 5: check.** In general $P(X > a) = e^{-\lambda a}$, and this must agree with $1 - P(X < a)$. The mean wait is $\tfrac{1}{0.4} = 2.5$, so we are asking about a wait above the mean, and a bit over a third is right.

---

:: role=check kp=exponential-probabilities id=exponential-probabilities-lesson-check-2a
? Given $X \sim \text{Exp}\left(\dfrac32\right)$, find $P(X > 2)$. Round the answer to $4$ decimal places.

**Answer:** 0.0498
**Tolerance:** 0.0001

**Solution:**
**Step:** For $X \sim \text{Exp}(\lambda)$, $P(X > a) = \int_a^\infty \lambda e^{-\lambda x}\,dx = \Big[-e^{-\lambda x}\Big]_a^\infty = e^{-\lambda a}$, because $e^{-\lambda x} \to 0$ at the upper end.
**Step:** Here $\lambda a = \tfrac32 \cdot 2 = 3$, so $P(X > 2) = e^{-3} \approx 0.0498$.
**Step:** Check: the mean wait is $\tfrac23$, so $2$ is three times the mean, and a long wait like that is rare. A few percent is right.

---

:: role=check kp=exponential-probabilities id=exponential-probabilities-lesson-check-2b
? Given $X \sim \text{Exp}\left(\dfrac16\right)$, find $P(X \ge 9)$. Round the answer to $4$ decimal places.

**Answer:** 0.2231
**Tolerance:** 0.0001

**Solution:**
**Step:** The upper-tail rule is $P(X \ge a) = e^{-\lambda a}$, from $\int_a^\infty \lambda e^{-\lambda x}\,dx$ with antiderivative $-e^{-\lambda x}$.
**Step:** With $\lambda = \tfrac16$ and $a = 9$: $\lambda a = \tfrac96 = 1.5$, so $P(X \ge 9) = e^{-1.5} \approx 0.2231$.
**Step:** Check: the mean wait is $6$, so $9$ is above the mean and a bit under a quarter of the probability lies beyond it. $0.2231$ fits.

---

## Example: a bounded interval
:: role=example kp=exponential-probabilities id=exponential-probabilities-sec3

Given $X \sim \text{Exp}(1.5)$, find $P(1 < X < 3)$. Round the answer to $4$ decimal places.

**Step 1: write the density.** With $\lambda = 1.5$ the density is $f(x) = 1.5e^{-1.5x}$ for $x \ge 0$.

**Step 2: set up the area.** Both ends are inside the support, so the area is a plain definite integral:

$$P(1 < X < 3) = \int_1^3 1.5e^{-1.5x}\,dx.$$

**Step 3: integrate.** The antiderivative is $-e^{-1.5x}$. Evaluate at the upper end, then subtract the lower end:

$$\int_1^3 1.5e^{-1.5x}\,dx = \Big[-e^{-1.5x}\Big]_1^3 = -e^{-4.5} + e^{-1.5}.$$

So the answer is "the survival probability at $1$" minus "the survival probability at $3$": $e^{-\lambda a} - e^{-\lambda b}$.

**Step 4: evaluate.** $e^{-1.5} \approx 0.2231$ and $e^{-4.5} \approx 0.0111$, so

$$P(1 < X < 3) \approx 0.2231 - 0.0111 = 0.2120.$$

**Step 5: check.** The larger exponential comes from the smaller $x$, so the difference is positive, as a probability must be.

---

:: role=check kp=exponential-probabilities id=exponential-probabilities-lesson-check-3a
? Given $X \sim \text{Exp}\left(\dfrac15\right)$, find $P(2 \le X \le 8)$. Round the answer to $4$ decimal places.

**Answer:** 0.4684
**Tolerance:** 0.0001

**Solution:**
**Step:** For $X \sim \text{Exp}(\lambda)$ and $0 \le a < b$: $P(a < X < b) = \int_a^b \lambda e^{-\lambda x}\,dx = e^{-\lambda a} - e^{-\lambda b}$. Because $X$ is continuous, $\le$ changes nothing.
**Step:** Here $\lambda a = \tfrac25 = 0.4$ and $\lambda b = \tfrac85 = 1.6$, so $P = e^{-0.4} - e^{-1.6}$.
**Step:** $e^{-0.4} \approx 0.6703$ and $e^{-1.6} \approx 0.2019$, so $P \approx 0.6703 - 0.2019 = 0.4684$. Check: the mean wait is $5$, which sits inside the interval, so a probability near one half is right.

---

:: role=check kp=exponential-probabilities id=exponential-probabilities-lesson-check-3b
? Given $X \sim \text{Exp}(4)$, find $P(0.1 < X < 0.6)$. Round the answer to $4$ decimal places.

**Answer:** 0.5796
**Tolerance:** 0.0001

**Solution:**
**Step:** The interval rule is $P(a < X < b) = e^{-\lambda a} - e^{-\lambda b}$, the value of the antiderivative $-e^{-\lambda x}$ at $b$ minus its value at $a$.
**Step:** With $\lambda = 4$: $\lambda a = 0.4$ and $\lambda b = 2.4$, so $P = e^{-0.4} - e^{-2.4} \approx 0.6703 - 0.0907 = 0.5796$.
**Step:** Check: the mean wait is $0.25$, which lies inside the interval, and most of the probability sits near the start, so a bit over half is right.

---

## Forgetting the past
:: role=tutorial kp=exponential-memoryless

Suppose a bulb has already lasted $s$ hours. How likely is it to last $t$ more? That is the conditional probability

$$P(X > s + t \mid X > s) = \frac{P(X > s + t \text{ and } X > s)}{P(X > s)}.$$

If $X > s + t$ then certainly $X > s$, so the "and" in the numerator is just $X > s + t$. For $X \sim \text{Exp}(\lambda)$ we know $P(X > a) = e^{-\lambda a}$, so

$$P(X > s + t \mid X > s) = \frac{e^{-\lambda(s + t)}}{e^{-\lambda s}} = \frac{e^{-\lambda s}\, e^{-\lambda t}}{e^{-\lambda s}} = e^{-\lambda t}.$$

The $s$ cancelled completely. And $e^{-\lambda t}$ is exactly $P(X > t)$, the chance of lasting $t$ from the very start. This is the **memoryless property**:

$$P(X > s + t \mid X > s) = P(X > t) = e^{-\lambda t}.$$

In words, a wait that has already lasted $s$ is no different from a new wait. Only the **extra** time $t = (s + t) - s$ matters, and the time already spent drops out.

The complement follows at once. Given $X > s$, the chance of ending by time $s + t$ is

$$P(X \le s + t \mid X > s) = 1 - e^{-\lambda t}.$$

To use the rule: find $t$ by subtracting the two times in the condition, then put it into $e^{-\lambda t}$ or $1 - e^{-\lambda t}$.

---

## Example: a "greater than" given a wait
:: role=example kp=exponential-memoryless id=exponential-memoryless-sec1

Given $X \sim \text{Exp}(0.8)$, find $P(X > 3.5 \mid X > 2)$. Round the answer to $4$ decimal places.

**Step 1: recall the property.** For $X \sim \text{Exp}(\lambda)$, $P(X > s + t \mid X > s) = e^{-\lambda t}$, where $s$ is the time in the condition and $s + t$ is the larger time.

**Step 2: read off $s$ and $s + t$.** The condition is $X > 2$, so $s = 2$. The event is $X > 3.5$, so $s + t = 3.5$.

**Step 3: find the extra time.**

$$t = (s + t) - s = 3.5 - 2 = 1.5.$$

**Step 4: apply the rule.** Only $t$ and $\lambda$ matter:

$$P(X > 3.5 \mid X > 2) = e^{-0.8 \cdot 1.5} = e^{-1.2} \approx 0.3012.$$

**Step 5: check.** The same number is $P(X > 1.5)$, the chance of a fresh wait lasting $1.5$. The wait of $2$ already spent changes nothing.

---

:: role=check kp=exponential-memoryless id=exponential-memoryless-lesson-check-1a
? Given $X \sim \text{Exp}(2)$, find $P(X > 2.75 \mid X > 2)$. Round the answer to $4$ decimal places.

**Answer:** 0.2231
**Tolerance:** 0.0001

**Solution:**
**Step:** Memoryless property: for $X \sim \text{Exp}(\lambda)$, $P(X > s + t \mid X > s) = e^{-\lambda t}$ with $t = (s + t) - s$.
**Step:** The condition gives $s = 2$ and the event gives $s + t = 2.75$, so $t = 0.75$.
**Step:** Then $P = e^{-2 \cdot 0.75} = e^{-1.5} \approx 0.2231$. Check: $s = 2$ never enters the formula, only the extra $0.75$ does.

---

:: role=check kp=exponential-memoryless id=exponential-memoryless-lesson-check-1b
? Given $X \sim \text{Exp}\left(\dfrac14\right)$, find $P(X > 7 \mid X > 3)$. Round the answer to $4$ decimal places.

**Answer:** 0.3679
**Tolerance:** 0.0001

**Solution:**
**Step:** The memoryless property gives $P(X > s + t \mid X > s) = e^{-\lambda t}$, where $t$ is the difference of the two times.
**Step:** Here $s = 3$ and $s + t = 7$, so $t = 4$. With $\lambda = \tfrac14$ we get $\lambda t = 1$.
**Step:** So $P = e^{-1} \approx 0.3679$. Check: this equals $P(X > 4)$, the chance of a fresh wait lasting $4$, and $4$ is the mean wait.

---

## Example: a "less than" given a wait
:: role=example kp=exponential-memoryless id=exponential-memoryless-sec2

Given $X \sim \text{Exp}(1.5)$, find $P(X \le 5 \mid X > 3)$. Round the answer to $4$ decimal places.

**Step 1: recall the complement rule.** From the memoryless property, $P(X \le s + t \mid X > s) = 1 - P(X > s + t \mid X > s) = 1 - e^{-\lambda t}$.

**Step 2: read off the times.** The condition is $X > 3$, so $s = 3$. The event is $X \le 5$, so $s + t = 5$.

**Step 3: find the extra time.**

$$t = 5 - 3 = 2.$$

**Step 4: apply the rule.**

$$P(X \le 5 \mid X > 3) = 1 - e^{-1.5 \cdot 2} = 1 - e^{-3} \approx 1 - 0.0498 = 0.9502.$$

**Step 5: check.** With rate $1.5$ the mean wait is only $\tfrac23$, so a wait that has already reached $3$ is very likely to end within $2$ more units. A probability near $1$ is right.

---

:: role=check kp=exponential-memoryless id=exponential-memoryless-lesson-check-2a
? Given $X \sim \text{Exp}\left(\dfrac12\right)$, find $P(X \le 4 \mid X > 1)$. Round the answer to $4$ decimal places.

**Answer:** 0.7769
**Tolerance:** 0.0001

**Solution:**
**Step:** The complement rule is $P(X \le s + t \mid X > s) = 1 - e^{-\lambda t}$, with $t$ the difference of the two times.
**Step:** The condition gives $s = 1$ and the event gives $s + t = 4$, so $t = 3$ and $\lambda t = \tfrac32 = 1.5$.
**Step:** So $P = 1 - e^{-1.5} \approx 1 - 0.2231 = 0.7769$. Check: it equals $P(X \le 3)$ for a fresh wait, and $3$ is above the mean wait of $2$, so a probability over one half fits.

---

:: role=check kp=exponential-memoryless id=exponential-memoryless-lesson-check-2b
? Given $X \sim \text{Exp}(6)$, find $P(X \le 1 \mid X > 0.8)$. Round the answer to $4$ decimal places.

**Answer:** 0.6988
**Tolerance:** 0.0001

**Solution:**
**Step:** Use $P(X \le s + t \mid X > s) = 1 - e^{-\lambda t}$, where the memoryless property lets us ignore how long the wait has already lasted.
**Step:** With $s = 0.8$ and $s + t = 1$ we get $t = 0.2$, so $\lambda t = 6 \cdot 0.2 = 1.2$.
**Step:** So $P = 1 - e^{-1.2} \approx 1 - 0.3012 = 0.6988$. Check: the mean wait is $\tfrac16$, so $0.2$ extra is longer than the mean and the chance of finishing within it is high.

# Lesson: recap
:: id=exponential-distribution-recap minutes=4 title="Recap: the exponential distribution"

## Exponential probabilities
:: role=tutorial kp=exponential-probabilities

$X \sim \text{Exp}(\lambda)$ has density $\lambda e^{-\lambda x}$ for $x \ge 0$ and $0$ otherwise. For $0 \le a < b$, from the antiderivative $-e^{-\lambda x}$:

$$P(X < a) = 1 - e^{-\lambda a}, \qquad P(X > a) = e^{-\lambda a}, \qquad P(a < X < b) = e^{-\lambda a} - e^{-\lambda b}.$$

$<$ and $\le$ agree because $X$ is continuous.

Fresh example: $X \sim \text{Exp}(2)$, $P(0.5 < X < 1)$: $e^{-1} - e^{-2} \approx 0.3679 - 0.1353 = 0.2325$.

---

## The memoryless property
:: role=tutorial kp=exponential-memoryless

For $X \sim \text{Exp}(\lambda)$, with $t = (s + t) - s$ the extra time:

$$P(X > s + t \mid X > s) = e^{-\lambda t}, \qquad P(X \le s + t \mid X > s) = 1 - e^{-\lambda t}.$$

The time already spent, $s$, drops out.

Fresh example: $X \sim \text{Exp}(3)$, $P(X > 1.5 \mid X > 1)$: $t = 0.5$, so $e^{-1.5} \approx 0.2231$.

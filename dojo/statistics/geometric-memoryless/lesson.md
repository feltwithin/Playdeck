---
topic: geometric-memoryless
title: Geometric Tails and the Memoryless Property
order: 212
kps:
  - key: geometric-memoryless
    title: Tail probabilities and the memoryless property
    prerequisites: [geometric-and-negative-binomial/geometric-pmf, conditional-probability/conditional-probability]
---

# Lesson: full
:: id=geometric-memoryless-lesson minutes=20 title="Geometric Tails and the Memoryless Property"

## Surviving the first k trials
:: role=tutorial kp=geometric-memoryless

Adding terms and subtracting from $1$ works, but there is a much shorter way for the unbounded cases. The event $X > k$ means the first $k$ trials **all failed**. Each fails with probability $1 - p$ and the trials are independent, so

$$P(X > k) = (1-p)^{k}.$$

For "at least", shift by one: $X \ge k$ means the first $k - 1$ trials failed, so $P(X \ge k) = (1-p)^{k-1}$. No sum and no subtraction needed.

---

## Example: a tail probability
:: role=example kp=geometric-memoryless id=geometric-memoryless-sec1

For $X \sim \text{Geom}(0.3)$, find $P(X > 4)$ and $P(X \ge 4)$.

**Step 1: the rule.** $P(X > k) = (1-p)^{k}$, because $X > k$ means the first $k$ trials all fail. Here $1 - p = 0.7$.

**Step 2: "more than 4".** $P(X > 4) = 0.7^{4} = 0.2401$.

**Step 3: "at least 4".** This means the first $3$ trials fail, so $P(X \ge 4) = 0.7^{3} = 0.343$.

**Step 4: check.** The two answers differ by $P(X = 4) = 0.7^3\times 0.3 = 0.1029$, and indeed $0.343 - 0.2401 = 0.1029$.

---

:: role=check kp=geometric-memoryless id=geometric-memoryless-lesson-check-1
? For $X \sim \text{Geom}(0.5)$, find $P(X > 3)$.

**Answer:** 0.125

**Solution:**
**Step:** Recall that $X > k$ means the first $k$ trials all fail, so $P(X > k) = (1-p)^{k}$. With $p = 0.5$ and $k = 3$, $P(X > 3) = 0.5^{3} = 0.125$.

---

:: role=check kp=geometric-memoryless id=geometric-memoryless-lesson-check-1b
? For $X \sim \text{Geom}(0.15)$, find $P(X \ge 3)$.

**Answer:** 0.7225

**Solution:**
**Step:** Recall that $X \ge k$ means the first $k - 1$ trials fail, so $P(X \ge k) = (1-p)^{k-1}$. Here $k = 3$ and $1 - p = 0.85$.
**Step:** $P(X \ge 3) = 0.85^{2} = 0.7225$.

---

## Having waited, the future looks the same
:: role=tutorial kp=geometric-memoryless

Suppose a unit has already survived $s$ trials, so $X > s$. What is the chance it survives $t$ **more** trials? That is the conditional probability

$$P(X > s + t \mid X > s) = \frac{P(X > s + t \text{ and } X > s)}{P(X > s)}.$$

If $X > s + t$ then $X > s$ automatically, so the numerator is just $P(X > s + t)$. Using the tail rule,

$$P(X > s + t \mid X > s) = \frac{(1-p)^{s+t}}{(1-p)^{s}} = (1-p)^{t} = P(X > t).$$

This is the **memoryless property**: the past $s$ failures do not change the chance of $t$ more. A geometric variable never "gets due" for a success.

---

## Example: applying the memoryless property
:: role=example kp=geometric-memoryless id=geometric-memoryless-sec2

For $X \sim \text{Geom}(0.2)$, find $P(X > 7 \mid X > 4)$.

**Step 1: recall the definition.** $P(A \mid B) = \dfrac{P(A \cap B)}{P(B)}$. Since $X > 7$ implies $X > 4$, the intersection is just $X > 7$.

**Step 2: use the tail rule on top and bottom.**

$$P(X > 7 \mid X > 4) = \frac{P(X > 7)}{P(X > 4)} = \frac{0.8^{7}}{0.8^{4}}.$$

**Step 3: simplify.** The ratio is $0.8^{3} = 0.512$.

**Step 4: connect it to the property.** This equals $P(X > 3)$, since $7 = 4 + 3$. Four failures already seen do not matter, only the $3$ new trials.

---

:: role=check kp=geometric-memoryless id=geometric-memoryless-lesson-check-2
? For $X \sim \text{Geom}(0.4)$, find $P(X > 9 \mid X > 5)$.

**Answer:** 0.1296

**Solution:**
**Step:** By the memoryless property, $P(X > s + t \mid X > s) = P(X > t)$. Here $s = 5$ and $s + t = 9$, so $t = 4$.
**Step:** $P(X > 4) = (1 - 0.4)^{4} = 0.6^{4} = 0.1296$.

---

:: role=check kp=geometric-memoryless id=geometric-memoryless-lesson-check-2b
? For $X \sim \text{Geom}(0.1)$, find $P(X > 12 \mid X > 3)$. Round to $4$ decimal places.

**Answer:** 0.3874
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $P(X > s + t \mid X > s) = P(X > t)$. With $s = 3$ and $s + t = 12$, we get $t = 9$.
**Step:** $P(X > 9) = 0.9^{9} \approx 0.3874$. Equivalently, $0.9^{12}/0.9^{3} = 0.9^{9}$.

---

## Example: the memoryless property in context
:: role=example kp=geometric-memoryless id=geometric-memoryless-sec3

A connection attempt succeeds with probability $0.25$, independently. The first $5$ attempts have all failed. What is the probability that the next $3$ attempts also all fail? Round to $4$ decimal places.

**Step 1: model it.** Let $X$ be the attempt of the first success, so $X \sim \text{Geom}(0.25)$. We know $X > 5$ and we want $X > 8$, so we need $P(X > 8 \mid X > 5)$.

**Step 2: apply the memoryless property.** $P(X > 5 + 3 \mid X > 5) = P(X > 3)$, the same as starting fresh.

**Step 3: compute.** $P(X > 3) = 0.75^{3} = 0.421875 \approx 0.4219$.

---

:: role=check kp=geometric-memoryless id=geometric-memoryless-lesson-check-3
? A relay closes on each try with probability $0.5$, independently. The first $6$ tries have all failed. What is the probability that it closes within the next $2$ tries?

**Answer:** 0.75

**Solution:**
**Step:** By the memoryless property the six failures do not matter, so the question is the same as asking for a fresh $X \sim \text{Geom}(0.5)$ to satisfy $X \le 2$.
**Step:** $P(X \le 2) = 1 - P(X > 2) = 1 - 0.5^{2} = 0.75$.

---

:: role=check kp=geometric-memoryless id=geometric-memoryless-lesson-check-3b
? A protection circuit trips on a given day with probability $0.02$, independently. It has not tripped for the last $40$ days. What is the probability it does not trip in the next $10$ days? Round to $4$ decimal places.

**Answer:** 0.8171
**Tolerance:** 0.00005

**Solution:**
**Step:** Let $X$ be the day of the first trip, so $X \sim \text{Geom}(0.02)$. We want $P(X > 50 \mid X > 40)$, which by the memoryless property equals $P(X > 10)$.
**Step:** $P(X > 10) = 0.98^{10} \approx 0.8171$. The $40$ quiet days earn no "credit" and carry no "debt".

---

# Lesson: recap
:: id=geometric-memoryless-recap minutes=3 title="Geometric Tails and the Memoryless Property: recap"

## Tails and the memoryless property
:: role=tutorial kp=geometric-memoryless

**Tail rule.** $P(X > k) = (1-p)^{k}$ (the first $k$ trials fail) and $P(X \ge k) = (1-p)^{k-1}$.

**Memoryless.** $P(X > s + t \mid X > s) = P(X > t)$. Waiting $s$ trials without success tells us nothing about the next $t$.

---

## Example: memoryless
:: role=example kp=geometric-memoryless

$X \sim \text{Geom}(0.1)$. Then $P(X > 10 \mid X > 6) = P(X > 4) = 0.9^{4} = 0.6561$.


---
topic: bernoulli
title: The Bernoulli Distribution
order: 195
kps:
  - key: bernoulli-pmf
    title: Bernoulli probabilities, alone and for two independent trials
    prerequisites: [independence/test-independence, discrete-random-variables/pmf]
    from: [binomial-pmf]
---

# Lesson: full
:: id=bernoulli-lesson minutes=20 title="The Bernoulli Distribution"

## One trial: the Bernoulli distribution
:: role=tutorial kp=bernoulli-pmf

Many engineering questions have exactly two outcomes: a part passes or fails, a packet arrives or is lost, a bit is received correctly or flipped. One run of such an experiment is a **Bernoulli trial**. We call one outcome a "success" and the other a "failure". "Success" only names the outcome we are counting. It need not be the good one.

We record the trial with a random variable $X$ that is $1$ for a success and $0$ for a failure. If the chance of success is $p$, then

$$f(x) = \begin{cases} p, & x = 1, \\ 1 - p, & x = 0. \end{cases}$$

We write $X \sim \text{Bernoulli}(p)$. The two probabilities add to $1$, so the failure probability is always $1 - p$.

---

## Example: the probability of a success
:: role=example kp=bernoulli-pmf id=bernoulli-pmf-sec1

A solder joint passes its inspection with probability $0.85$. Let $X = 1$ if the joint passes and $X = 0$ if it fails. Find $P(X = 1)$.

**Step 1: name the distribution.** One joint is inspected once, and the outcome is pass or fail, so this is a single Bernoulli trial with success probability $p = 0.85$. Therefore $X \sim \text{Bernoulli}(0.85)$.

**Step 2: write the PMF.** For a Bernoulli variable, $f(1) = p$ and $f(0) = 1 - p$. Here

$$f(1) = 0.85, \qquad f(0) = 0.15.$$

**Step 3: read off the value.** The question asks for $X = 1$, so $P(X = 1) = f(1) = 0.85$. The probability of a success is simply $p$, the number we started with.

---

:: role=check kp=bernoulli-pmf id=binomial-pmf-lesson-check-1
? Let $X \sim \text{Bernoulli}(0.72)$. Find $P(X = 1)$.

**Answer:** 0.72

**Solution:**
**Step:** Recall that for $X \sim \text{Bernoulli}(p)$, $P(X = 1) = p$ and $P(X = 0) = 1 - p$. The question asks for $X = 1$, which is the success value, so the answer is $p$ itself: $P(X = 1) = 0.72$.

---

:: role=check kp=bernoulli-pmf id=binomial-pmf-lesson-check-1b
? A router forwards a packet successfully with probability $0.08$ when its buffer is full. Let $X = 1$ if the packet is forwarded and $X = 0$ otherwise. Find $P(X = 1)$.

**Answer:** 0.08

**Solution:**
**Step:** Recall that a Bernoulli variable has $P(X = 1) = p$, the probability of the outcome we call a success. Forwarding the packet is the success, and it has probability $0.08$, so $P(X = 1) = 0.08$. A small $p$ is fine: it just means success is rare.

---

## Example: the probability of a failure
:: role=example kp=bernoulli-pmf id=bernoulli-pmf-sec2

A bit is received correctly with probability $0.62$ over a noisy link. Let $X = 1$ if the bit is correct and $X = 0$ if it is wrong. Find $P(X = 0)$.

**Step 1: name the distribution.** One bit, two outcomes: $X \sim \text{Bernoulli}(0.62)$.

**Step 2: use the failure formula.** The two outcomes cover everything, so their probabilities add to $1$. Therefore

$$P(X = 0) = 1 - p = 1 - 0.62 = 0.38.$$

**Step 3: check.** $P(X = 1) + P(X = 0) = 0.62 + 0.38 = 1$, as it must be.

---

:: role=check kp=bernoulli-pmf id=binomial-pmf-lesson-check-2
? Let $X \sim \text{Bernoulli}(0.77)$. Find $P(X = 0)$.

**Answer:** 0.23

**Solution:**
**Step:** Recall that for $X \sim \text{Bernoulli}(p)$ the failure probability is $P(X = 0) = 1 - p$, because the two probabilities add to $1$. So $P(X = 0) = 1 - 0.77 = 0.23$.

---

:: role=check kp=bernoulli-pmf id=binomial-pmf-lesson-check-2b
? An ADC sample is clipped with probability $0.04$. Let $X = 1$ if a sample is clipped and $X = 0$ if it is not. Find $P(X = 0)$.

**Answer:** 0.96

**Solution:**
**Step:** Recall that $P(X = 0) = 1 - p$ for a Bernoulli variable, where $p = P(X = 1)$. Clipping is the success here, so $p = 0.04$ and $P(X = 0)$ is the chance of no clipping: $1 - 0.04 = 0.96$.

---

## Example: both trials succeed
:: role=example kp=bernoulli-pmf id=bernoulli-pmf-sec3

Two independent relays work with probabilities $0.9$ and $0.6$. Let $X \sim \text{Bernoulli}(0.9)$ and $Y \sim \text{Bernoulli}(0.6)$, with $1$ meaning "works". Find $P(X = 1 \cap Y = 1)$.

**Step 1: pick the rule.** The relays are independent, so the multiplication rule for independent events applies:

$$P(A \cap B) = P(A)\,P(B).$$

**Step 2: list the single probabilities.** $P(X = 1) = 0.9$ and $P(Y = 1) = 0.6$.

**Step 3: multiply.**

$$P(X = 1 \cap Y = 1) = 0.9 \times 0.6 = 0.54.$$

---

:: role=check kp=bernoulli-pmf id=binomial-pmf-lesson-check-3
? Let $X \sim \text{Bernoulli}(0.5)$ and $Y \sim \text{Bernoulli}(0.2)$ be independent. Find $P(X = 1 \cap Y = 0)$.

**Answer:** 0.4

**Solution:**
**Step:** Recall the multiplication rule for independent events, $P(A \cap B) = P(A)\,P(B)$. We need $P(X = 1) = 0.5$ and, for $Y = 0$, the failure probability $P(Y = 0) = 1 - 0.2 = 0.8$.
**Step:** Multiply: $0.5 \times 0.8 = 0.4$.

---

:: role=check kp=bernoulli-pmf id=binomial-pmf-lesson-check-3b
? Let $X \sim \text{Bernoulli}(0.3)$ and $Y \sim \text{Bernoulli}(0.7)$ be independent. Find $P(X = 0 \cap Y = 0)$.

**Answer:** 0.21

**Solution:**
**Step:** Recall the multiplication rule for independent events, $P(A \cap B) = P(A)\,P(B)$. Both events are failures: $P(X = 0) = 1 - 0.3 = 0.7$ and $P(Y = 0) = 1 - 0.7 = 0.3$.
**Step:** Multiply: $0.7 \times 0.3 = 0.21$.

---

## Example: at least one trial fails
:: role=example kp=bernoulli-pmf id=bernoulli-pmf-sec4

Let $X \sim \text{Bernoulli}(0.8)$ and $Y \sim \text{Bernoulli}(0.5)$ be independent. Find $P(X = 0 \cup Y = 0)$.

**Step 1: pick the rule.** "Or" calls for the addition rule, and we also need the overlap:

$$P(A \cup B) = P(A) + P(B) - P(A \cap B).$$

**Step 2: single probabilities.** $P(X = 0) = 1 - 0.8 = 0.2$ and $P(Y = 0) = 1 - 0.5 = 0.5$.

**Step 3: the overlap.** The trials are independent, so $P(X = 0 \cap Y = 0) = 0.2 \times 0.5 = 0.1$.

**Step 4: combine.**

$$P(X = 0 \cup Y = 0) = 0.2 + 0.5 - 0.1 = 0.6.$$

**Step 5: check.** Another route is the complement: "neither is a failure" means both succeed, $0.8 \times 0.5 = 0.4$, and $1 - 0.4 = 0.6$. The two routes agree.

---

:: role=check kp=bernoulli-pmf id=binomial-pmf-lesson-check-4
? Let $X \sim \text{Bernoulli}(0.4)$ and $Y \sim \text{Bernoulli}(0.5)$ be independent. Find $P(X = 1 \cup Y = 1)$.

**Answer:** 0.7

**Solution:**
**Step:** Recall the addition rule, $P(A \cup B) = P(A) + P(B) - P(A \cap B)$, and that for independent events $P(A \cap B) = P(A)\,P(B)$. Here $P(X = 1) = 0.4$, $P(Y = 1) = 0.5$ and the overlap is $0.4 \times 0.5 = 0.2$.
**Step:** $P(X = 1 \cup Y = 1) = 0.4 + 0.5 - 0.2 = 0.7$.

---

:: role=check kp=bernoulli-pmf id=binomial-pmf-lesson-check-4b
? Let $X \sim \text{Bernoulli}(0.7)$ and $Y \sim \text{Bernoulli}(0.1)$ be independent. Find $P(X = 0 \cup Y = 1)$.

**Answer:** 0.37

**Solution:**
**Step:** Recall the addition rule, $P(A \cup B) = P(A) + P(B) - P(A \cap B)$. The events are $X = 0$, with probability $1 - 0.7 = 0.3$, and $Y = 1$, with probability $0.1$.
**Step:** They are independent, so the overlap is $0.3 \times 0.1 = 0.03$. Then $P = 0.3 + 0.1 - 0.03 = 0.37$.

---

# Lesson: recap
:: id=bernoulli-recap minutes=4 title="The Bernoulli distribution: recap"

## Bernoulli probabilities
:: role=tutorial kp=bernoulli-pmf

**One trial.** $X \sim \text{Bernoulli}(p)$ is $1$ for a success and $0$ for a failure:

$$P(X = 1) = p, \qquad P(X = 0) = 1 - p.$$

**Two independent trials.** "And" multiplies: $P(A \cap B) = P(A)\,P(B)$. "Or" adds and removes the overlap: $P(A \cup B) = P(A) + P(B) - P(A \cap B)$. Turn each event into a single probability first, using $1 - p$ for any failure.

---

## Example: a union of a failure and a success
:: role=example kp=bernoulli-pmf

$X \sim \text{Bernoulli}(0.75)$ and $Y \sim \text{Bernoulli}(0.4)$ are independent. Then $P(X = 0) = 0.25$, $P(Y = 1) = 0.4$, the overlap is $0.25 \times 0.4 = 0.1$, and $P(X = 0 \cup Y = 1) = 0.25 + 0.4 - 0.1 = 0.55$.

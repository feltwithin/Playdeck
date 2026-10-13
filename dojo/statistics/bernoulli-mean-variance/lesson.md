---
topic: bernoulli-mean-variance
title: Mean and Variance of the Bernoulli Distribution
order: 196
kps:
  - key: bernoulli-modeling
    title: Recognising and modeling a single Bernoulli trial
    prerequisites: [bernoulli/bernoulli-pmf]
    from: [binomial-pmf]
  - key: bernoulli-mean-variance
    title: Mean, variance and standard deviation of a Bernoulli variable
    prerequisites: [bernoulli-modeling, mean-and-variance-of-rv/variance-of-rv]
    from: [binomial-mean-variance]
---

# Lesson: full
:: id=bernoulli-mean-variance-lesson minutes=22 title="Mean and Variance of the Bernoulli Distribution"

## Is it a single trial?
:: role=tutorial kp=bernoulli-modeling

A Bernoulli distribution describes **one** trial with two outcomes. Before using it, check two things:

- the outcome can be read as success or failure (a yes/no event, not a measured quantity), and
- there is only one trial. A count over many trials, or "the number of tries until a success", is not Bernoulli.

---

## Example: which variables are Bernoulli?
:: role=example kp=bernoulli-modeling id=bernoulli-modeling-sec1

Which of these could be modeled as a Bernoulli variable?

I. Whether the next bit received over a link is in error.

II. The number of bit errors in a block of $8$ bits.

III. The time, in seconds, a file takes to download.

**Step 1: the test.** A Bernoulli variable models one trial with two outcomes, success or failure.

**Step 2: statement I.** One bit, and the outcome is "error" or "no error". This fits.

**Step 3: statement II.** This counts errors over $8$ bits. It is made of $8$ trials, and it can be $0, 1, \dots, 8$, which is more than two outcomes. It is not Bernoulli (it will turn out to be binomial).

**Step 4: statement III.** A time is a measured quantity, not a success/failure. Not Bernoulli.

**Step 5: answer.** Only I qualifies: "I only".

---

:: role=check kp=bernoulli-modeling id=binomial-pmf-lesson-check-5
? Which of these could be modeled as a Bernoulli variable?

I. Whether a single weld passes an X-ray inspection.

II. The number of welds that fail in a batch of $30$.

III. The diameter of a rivet in millimetres.

1. I only
2. II only
3. I and II only
4. III only
5. I, II and III

**Correct:** 1

**Solution:**
**Step:** Recall that a Bernoulli variable describes one trial with a success/failure outcome. Statement I is exactly that: one weld, pass or fail. Statement II counts failures over $30$ welds, so it takes many values and is not a single trial. Statement III is a measurement, not a success or failure. Only I fits, option 1.

---

:: role=check kp=bernoulli-modeling id=binomial-pmf-lesson-check-5b
? Which of these could be modeled as a Bernoulli variable?

I. Whether a coin tossed once lands heads.

II. The number of tosses until the first head appears.

III. Whether a sensor reading, taken once, falls inside its tolerance band.

1. I only
2. II only
3. I and III only
4. II and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** Recall that a Bernoulli variable is one trial with a yes/no outcome. Statement I is one toss, heads or not: it fits. Statement III is one reading, in band or not: it fits. Statement II counts tosses until a head, so it can be $1, 2, 3, \dots$ and involves many trials: it does not fit. So I and III, option 3.

---

## Example: modeling a single trial
:: role=example kp=bernoulli-modeling id=bernoulli-modeling-sec2

A bin holds $40$ spare resistors and $6$ of them are out of tolerance. One resistor is drawn at random. Model this as a Bernoulli trial and find the probability that the resistor is out of tolerance.

**Step 1: define success.** Let $X = 1$ if the drawn resistor is out of tolerance and $X = 0$ otherwise.

**Step 2: find $p$.** All $40$ resistors are equally likely to be drawn, so $p = \dfrac{6}{40} = 0.15$. Therefore $X \sim \text{Bernoulli}(0.15)$.

**Step 3: answer.** The question asks for $P(X = 1) = p = 0.15$.

---

:: role=check kp=bernoulli-modeling id=binomial-pmf-lesson-check-6
? A fair die is rolled once and counts as a success when it shows $5$ or $6$. Model this as a Bernoulli trial and find the probability of a success. Give an exact fraction.

**Answer:** \frac{1}{3}

**Solution:**
**Step:** Recall that the success probability is $p = \dfrac{\text{favourable outcomes}}{\text{equally likely outcomes}}$ and that $P(X = 1) = p$. The favourable outcomes are $5$ and $6$, so $2$ out of $6$: $p = \dfrac{2}{6} = \dfrac13$, and $X \sim \text{Bernoulli}\left(\tfrac13\right)$.

---

:: role=check kp=bernoulli-modeling id=binomial-pmf-lesson-check-6b
? A multiple-choice question has $4$ options and exactly one is correct. A student guesses at random. Model the guess as a Bernoulli trial and find the probability that the student is **wrong**.

**Answer:** 0.75

**Solution:**
**Step:** Recall that for a Bernoulli trial with success probability $p$, the failure probability is $1 - p$. The student is right with probability $p = \dfrac14 = 0.25$, so $X \sim \text{Bernoulli}(0.25)$.
**Step:** Being wrong is the failure: $P(X = 0) = 1 - 0.25 = 0.75$.

---

## The mean and variance of one trial
:: role=tutorial kp=bernoulli-mean-variance

For one Bernoulli trial the PMF has two values, so the mean and variance come straight from the definitions $E[X] = \sum x\,f(x)$ and $\text{Var}[X] = E[X^2] - (E[X])^2$.

$$E[X] = 1 \cdot p + 0 \cdot (1-p) = p.$$

Since $X$ is $0$ or $1$, $X^2 = X$, so $E[X^2] = p$ too, and

$$\text{Var}[X] = p - p^2 = p(1 - p), \qquad \text{SD}[X] = \sqrt{p(1-p)}.$$

---

## Example: the mean of a Bernoulli variable
:: role=example kp=bernoulli-mean-variance id=bernoulli-mean-variance-sec1

A fair die is rolled once. Let $X = 1$ if it shows $1$ or $2$ and $X = 0$ otherwise. Find $E[X]$.

**Step 1: find $p$.** Two of the six outcomes are successes, so $p = \dfrac{2}{6} = \dfrac13$ and $X \sim \text{Bernoulli}\left(\tfrac13\right)$.

**Step 2: use the formula.** For a Bernoulli variable $E[X] = p$, so $E[X] = \dfrac13$.

**Step 3: interpret.** $X$ is $0$ or $1$, so its mean $\tfrac13$ is never a possible value. It is the long-run fraction of rolls that are successes.

---

:: role=check kp=bernoulli-mean-variance id=binomial-mean-variance-lesson-check-1
? $28\%$ of packets on a link are retransmitted. Let $X = 1$ if the next packet is retransmitted and $X = 0$ if not. Find $E[X]$.

**Answer:** 0.28

**Solution:**
**Step:** Recall that for $X \sim \text{Bernoulli}(p)$, $E[X] = 1 \cdot p + 0 \cdot (1-p) = p$. The success probability is $p = 0.28$, so $E[X] = 0.28$.

---

:: role=check kp=bernoulli-mean-variance id=binomial-mean-variance-lesson-check-1b
? A memory cell is faulty with probability $\dfrac58$. Let $X = 1$ if a randomly chosen cell is faulty and $X = 0$ otherwise. Find $E[X]$. Give a decimal.

**Answer:** 0.625

**Solution:**
**Step:** Recall that $E[X] = p$ for a Bernoulli variable. Here $p = \dfrac58$, so $E[X] = \dfrac58 = 0.625$.

---

## Example: the variance and standard deviation of a Bernoulli variable
:: role=example kp=bernoulli-mean-variance id=bernoulli-mean-variance-sec2

A part is defective with probability $0.3$. Let $X = 1$ if a random part is defective. Find $\text{Var}[X]$ and $\text{SD}[X]$, the latter to $3$ decimal places.

**Step 1: recall the formulas.** For $X \sim \text{Bernoulli}(p)$,

$$\text{Var}[X] = p(1-p), \qquad \text{SD}[X] = \sqrt{p(1-p)}.$$

**Step 2: substitute.** $p = 0.3$, so $\text{Var}[X] = 0.3 \times 0.7 = 0.21$.

**Step 3: take the square root.** $\text{SD}[X] = \sqrt{0.21} \approx 0.458$.

**Step 4: check.** The variance of a Bernoulli variable is largest at $p = \tfrac12$, where it equals $0.25$. Our $0.21$ is just below that, which fits $p = 0.3$.

---

:: role=check kp=bernoulli-mean-variance id=binomial-mean-variance-lesson-check-2
? Let $X \sim \text{Bernoulli}(0.9)$. Find $\text{Var}[X]$.

**Answer:** 0.09

**Solution:**
**Step:** Recall $\text{Var}[X] = p(1-p)$ for a Bernoulli variable. With $p = 0.9$, $\text{Var}[X] = 0.9 \times 0.1 = 0.09$. The variance is small because the outcome is almost always $1$.

---

:: role=check kp=bernoulli-mean-variance id=binomial-mean-variance-lesson-check-2b
? A sensor is out of range with probability $0.4$. Let $X = 1$ if a reading is out of range. Find $\text{SD}[X]$, to $3$ decimal places.

**Answer:** 0.49
**Tolerance:** 0.0005

**Solution:**
**Step:** Recall $\text{SD}[X] = \sqrt{p(1-p)}$ for a Bernoulli variable. With $p = 0.4$ the variance is $0.4 \times 0.6 = 0.24$.
**Step:** $\text{SD}[X] = \sqrt{0.24} \approx 0.490$.

---

# Lesson: recap
:: id=bernoulli-mean-variance-recap minutes=4 title="Mean and variance of the Bernoulli distribution: recap"

## Recognising and modeling one trial
:: role=tutorial kp=bernoulli-modeling

A Bernoulli variable is **one** trial with a yes/no outcome. A measurement, a count over many trials, or a count "until" a success is not Bernoulli. To model a trial, code the outcome you care about as $X = 1$ and find $p = P(X = 1)$, often as favourable outcomes over equally likely outcomes. A failure has probability $1 - p$.

---

## Example: modeling a draw
:: role=example kp=bernoulli-modeling

A tray holds $25$ capacitors and $4$ are cracked. One is picked at random. With $X = 1$ for a cracked capacitor, $p = \dfrac{4}{25} = 0.16$, so the chance it is **not** cracked is $1 - 0.16 = 0.84$.

---

## Mean and variance
:: role=tutorial kp=bernoulli-mean-variance

For $X \sim \text{Bernoulli}(p)$:

$$E[X] = p, \qquad \text{Var}[X] = p(1-p), \qquad \text{SD}[X] = \sqrt{p(1-p)}.$$

Find $p$ from the story first. The variance is at most $0.25$, reached at $p = \tfrac12$.

---

## Example: all three at once
:: role=example kp=bernoulli-mean-variance

A batch passes with probability $0.8$. With $X = 1$ for a pass, $E[X] = 0.8$, $\text{Var}[X] = 0.8 \times 0.2 = 0.16$ and $\text{SD}[X] = \sqrt{0.16} = 0.4$.

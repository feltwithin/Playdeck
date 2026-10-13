---
topic: binomial
title: The Binomial Distribution
order: 200
kps:
  - key: binomial-pmf
    title: Bernoulli trials and the binomial PMF
    prerequisites: [counting/combinations, independence/test-independence, discrete-random-variables/pmf]
  - key: binomial-cumulative
    title: Binomial probabilities over intervals and from CDF tables
    prerequisites: [binomial-pmf, discrete-random-variables/cdf]
  - key: binomial-mean-variance
    title: Mean and variance of Bernoulli and binomial variables
    prerequisites: [binomial-pmf, mean-and-variance-of-rv/variance-of-rv]
---

# Lesson: full
:: id=binomial-lesson minutes=90 title="The Binomial Distribution"

## One trial: the Bernoulli distribution
:: role=tutorial kp=binomial-pmf

Many engineering questions have exactly two outcomes: a part passes or fails, a packet arrives or is lost, a bit is received correctly or flipped. One run of such an experiment is a **Bernoulli trial**. We call one outcome a "success" and the other a "failure". "Success" only names the outcome we are counting. It need not be the good one.

We record the trial with a random variable $X$ that is $1$ for a success and $0$ for a failure. If the chance of success is $p$, then

$$f(x) = \begin{cases} p, & x = 1, \\ 1 - p, & x = 0. \end{cases}$$

We write $X \sim \text{Bernoulli}(p)$. The two probabilities add to $1$, so the failure probability is always $1 - p$.

---

## Example: the probability of a success
:: role=example kp=binomial-pmf id=binomial-pmf-sec1

A solder joint passes its inspection with probability $0.85$. Let $X = 1$ if the joint passes and $X = 0$ if it fails. Find $P(X = 1)$.

**Step 1: name the distribution.** One joint is inspected once, and the outcome is pass or fail, so this is a single Bernoulli trial with success probability $p = 0.85$. Therefore $X \sim \text{Bernoulli}(0.85)$.

**Step 2: write the PMF.** For a Bernoulli variable, $f(1) = p$ and $f(0) = 1 - p$. Here

$$f(1) = 0.85, \qquad f(0) = 0.15.$$

**Step 3: read off the value.** The question asks for $X = 1$, so $P(X = 1) = f(1) = 0.85$. The probability of a success is simply $p$, the number we started with.

---

:: role=check kp=binomial-pmf id=binomial-pmf-lesson-check-1
? Let $X \sim \text{Bernoulli}(0.72)$. Find $P(X = 1)$.

**Answer:** 0.72

**Solution:**
**Step:** Recall that for $X \sim \text{Bernoulli}(p)$, $P(X = 1) = p$ and $P(X = 0) = 1 - p$. The question asks for $X = 1$, which is the success value, so the answer is $p$ itself: $P(X = 1) = 0.72$.

---

:: role=check kp=binomial-pmf id=binomial-pmf-lesson-check-1b
? A router forwards a packet successfully with probability $0.08$ when its buffer is full. Let $X = 1$ if the packet is forwarded and $X = 0$ otherwise. Find $P(X = 1)$.

**Answer:** 0.08

**Solution:**
**Step:** Recall that a Bernoulli variable has $P(X = 1) = p$, the probability of the outcome we call a success. Forwarding the packet is the success, and it has probability $0.08$, so $P(X = 1) = 0.08$. A small $p$ is fine: it just means success is rare.

---

## Example: the probability of a failure
:: role=example kp=binomial-pmf id=binomial-pmf-sec2

A bit is received correctly with probability $0.62$ over a noisy link. Let $X = 1$ if the bit is correct and $X = 0$ if it is wrong. Find $P(X = 0)$.

**Step 1: name the distribution.** One bit, two outcomes: $X \sim \text{Bernoulli}(0.62)$.

**Step 2: use the failure formula.** The two outcomes cover everything, so their probabilities add to $1$. Therefore

$$P(X = 0) = 1 - p = 1 - 0.62 = 0.38.$$

**Step 3: check.** $P(X = 1) + P(X = 0) = 0.62 + 0.38 = 1$, as it must be.

---

:: role=check kp=binomial-pmf id=binomial-pmf-lesson-check-2
? Let $X \sim \text{Bernoulli}(0.77)$. Find $P(X = 0)$.

**Answer:** 0.23

**Solution:**
**Step:** Recall that for $X \sim \text{Bernoulli}(p)$ the failure probability is $P(X = 0) = 1 - p$, because the two probabilities add to $1$. So $P(X = 0) = 1 - 0.77 = 0.23$.

---

:: role=check kp=binomial-pmf id=binomial-pmf-lesson-check-2b
? An ADC sample is clipped with probability $0.04$. Let $X = 1$ if a sample is clipped and $X = 0$ if it is not. Find $P(X = 0)$.

**Answer:** 0.96

**Solution:**
**Step:** Recall that $P(X = 0) = 1 - p$ for a Bernoulli variable, where $p = P(X = 1)$. Clipping is the success here, so $p = 0.04$ and $P(X = 0)$ is the chance of no clipping: $1 - 0.04 = 0.96$.

---

## Example: both trials succeed
:: role=example kp=binomial-pmf id=binomial-pmf-sec3

Two independent relays work with probabilities $0.9$ and $0.6$. Let $X \sim \text{Bernoulli}(0.9)$ and $Y \sim \text{Bernoulli}(0.6)$, with $1$ meaning "works". Find $P(X = 1 \cap Y = 1)$.

**Step 1: pick the rule.** The relays are independent, so the multiplication rule for independent events applies:

$$P(A \cap B) = P(A)\,P(B).$$

**Step 2: list the single probabilities.** $P(X = 1) = 0.9$ and $P(Y = 1) = 0.6$.

**Step 3: multiply.**

$$P(X = 1 \cap Y = 1) = 0.9 \times 0.6 = 0.54.$$

---

:: role=check kp=binomial-pmf id=binomial-pmf-lesson-check-3
? Let $X \sim \text{Bernoulli}(0.5)$ and $Y \sim \text{Bernoulli}(0.2)$ be independent. Find $P(X = 1 \cap Y = 0)$.

**Answer:** 0.4

**Solution:**
**Step:** Recall the multiplication rule for independent events, $P(A \cap B) = P(A)\,P(B)$. We need $P(X = 1) = 0.5$ and, for $Y = 0$, the failure probability $P(Y = 0) = 1 - 0.2 = 0.8$.
**Step:** Multiply: $0.5 \times 0.8 = 0.4$.

---

:: role=check kp=binomial-pmf id=binomial-pmf-lesson-check-3b
? Let $X \sim \text{Bernoulli}(0.3)$ and $Y \sim \text{Bernoulli}(0.7)$ be independent. Find $P(X = 0 \cap Y = 0)$.

**Answer:** 0.21

**Solution:**
**Step:** Recall the multiplication rule for independent events, $P(A \cap B) = P(A)\,P(B)$. Both events are failures: $P(X = 0) = 1 - 0.3 = 0.7$ and $P(Y = 0) = 1 - 0.7 = 0.3$.
**Step:** Multiply: $0.7 \times 0.3 = 0.21$.

---

## Example: at least one trial fails
:: role=example kp=binomial-pmf id=binomial-pmf-sec4

Let $X \sim \text{Bernoulli}(0.8)$ and $Y \sim \text{Bernoulli}(0.5)$ be independent. Find $P(X = 0 \cup Y = 0)$.

**Step 1: pick the rule.** "Or" calls for the addition rule, and we also need the overlap:

$$P(A \cup B) = P(A) + P(B) - P(A \cap B).$$

**Step 2: single probabilities.** $P(X = 0) = 1 - 0.8 = 0.2$ and $P(Y = 0) = 1 - 0.5 = 0.5$.

**Step 3: the overlap.** The trials are independent, so $P(X = 0 \cap Y = 0) = 0.2 \times 0.5 = 0.1$.

**Step 4: combine.**

$$P(X = 0 \cup Y = 0) = 0.2 + 0.5 - 0.1 = 0.6.$$

**Step 5: check.** Another route is the complement: "neither is a failure" means both succeed, $0.8 \times 0.5 = 0.4$, and $1 - 0.4 = 0.6$. The two routes agree.

---

:: role=check kp=binomial-pmf id=binomial-pmf-lesson-check-4
? Let $X \sim \text{Bernoulli}(0.4)$ and $Y \sim \text{Bernoulli}(0.5)$ be independent. Find $P(X = 1 \cup Y = 1)$.

**Answer:** 0.7

**Solution:**
**Step:** Recall the addition rule, $P(A \cup B) = P(A) + P(B) - P(A \cap B)$, and that for independent events $P(A \cap B) = P(A)\,P(B)$. Here $P(X = 1) = 0.4$, $P(Y = 1) = 0.5$ and the overlap is $0.4 \times 0.5 = 0.2$.
**Step:** $P(X = 1 \cup Y = 1) = 0.4 + 0.5 - 0.2 = 0.7$.

---

:: role=check kp=binomial-pmf id=binomial-pmf-lesson-check-4b
? Let $X \sim \text{Bernoulli}(0.7)$ and $Y \sim \text{Bernoulli}(0.1)$ be independent. Find $P(X = 0 \cup Y = 1)$.

**Answer:** 0.37

**Solution:**
**Step:** Recall the addition rule, $P(A \cup B) = P(A) + P(B) - P(A \cap B)$. The events are $X = 0$, with probability $1 - 0.7 = 0.3$, and $Y = 1$, with probability $0.1$.
**Step:** They are independent, so the overlap is $0.3 \times 0.1 = 0.03$. Then $P = 0.3 + 0.1 - 0.03 = 0.37$.

---

## Is it a single trial?
:: role=tutorial kp=binomial-pmf

A Bernoulli distribution describes **one** trial with two outcomes. Before using it, check two things:

- the outcome can be read as success or failure (a yes/no event, not a measured quantity), and
- there is only one trial. A count over many trials, or "the number of tries until a success", is not Bernoulli.

---

## Example: which variables are Bernoulli?
:: role=example kp=binomial-pmf id=binomial-pmf-sec5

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

:: role=check kp=binomial-pmf id=binomial-pmf-lesson-check-5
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

:: role=check kp=binomial-pmf id=binomial-pmf-lesson-check-5b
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
:: role=example kp=binomial-pmf id=binomial-pmf-sec6

A bin holds $40$ spare resistors and $6$ of them are out of tolerance. One resistor is drawn at random. Model this as a Bernoulli trial and find the probability that the resistor is out of tolerance.

**Step 1: define success.** Let $X = 1$ if the drawn resistor is out of tolerance and $X = 0$ otherwise.

**Step 2: find $p$.** All $40$ resistors are equally likely to be drawn, so $p = \dfrac{6}{40} = 0.15$. Therefore $X \sim \text{Bernoulli}(0.15)$.

**Step 3: answer.** The question asks for $P(X = 1) = p = 0.15$.

---

:: role=check kp=binomial-pmf id=binomial-pmf-lesson-check-6
? A fair die is rolled once and counts as a success when it shows $5$ or $6$. Model this as a Bernoulli trial and find the probability of a success. Give an exact fraction.

**Answer:** \frac{1}{3}

**Solution:**
**Step:** Recall that the success probability is $p = \dfrac{\text{favourable outcomes}}{\text{equally likely outcomes}}$ and that $P(X = 1) = p$. The favourable outcomes are $5$ and $6$, so $2$ out of $6$: $p = \dfrac{2}{6} = \dfrac13$, and $X \sim \text{Bernoulli}\left(\tfrac13\right)$.

---

:: role=check kp=binomial-pmf id=binomial-pmf-lesson-check-6b
? A multiple-choice question has $4$ options and exactly one is correct. A student guesses at random. Model the guess as a Bernoulli trial and find the probability that the student is **wrong**.

**Answer:** 0.75

**Solution:**
**Step:** Recall that for a Bernoulli trial with success probability $p$, the failure probability is $1 - p$. The student is right with probability $p = \dfrac14 = 0.25$, so $X \sim \text{Bernoulli}(0.25)$.
**Step:** Being wrong is the failure: $P(X = 0) = 1 - 0.25 = 0.75$.

---

## Many trials: counting the arrangements
:: role=tutorial kp=binomial-pmf

A test sends $3$ packets over a link, and each arrives with probability $0.8$, independently. What is the probability that **exactly $2$** arrive?

Write S for "arrives" and F for "lost". Exactly two arrivals can happen in three ways: SSF, SFS and FSS. Each way is a product of independent trial probabilities, and each has the same value:

$$P(\text{SSF}) = 0.8 \cdot 0.8 \cdot 0.2 = 0.8^2 \cdot 0.2,$$

and the same for SFS and FSS, because the same numbers are multiplied in a different order. The three ways cannot happen together, so we add them:

$$P(X = 2) = 3 \cdot 0.8^2 \cdot 0.2 = 0.384.$$

There are three parts: the chance of the $2$ successes, $0.8^2$, the chance of the $1$ failure, $0.2$, and the **number of orders** in which they can occur, $3$.

---

:: role=check kp=binomial-pmf id=binomial-pmf-lesson-check-7
? In a sequence of $4$ trials exactly one is a success. In how many different positions can that single success appear?

**Answer:** 4

**Solution:**
**Step:** The success can be the first, second, third or fourth trial, and the other three are failures: SFFF, FSFF, FFSF, FFFS. That is $4$ orders, which is the number of ways to choose which $1$ of the $4$ trials is the success, $\dbinom{4}{1} = 4$.

---

## The binomial PMF
:: role=tutorial kp=binomial-pmf

Now take $n$ independent Bernoulli trials, each with success probability $p$, and let $X$ be the **number of successes**. We say $X \sim B(n, p)$. For $x = 0, 1, \dots, n$,

$$f(x) = P(X = x) = \binom{n}{x}\, p^{x}\, (1-p)^{\,n-x}.$$

The three factors are the same three parts as in the packet example:

- $p^x$ is the chance that $x$ chosen trials succeed,
- $(1-p)^{n-x}$ is the chance that the other $n - x$ trials fail,
- $\dbinom{n}{x} = \dfrac{n!}{x!\,(n-x)!}$ counts the ways to choose which $x$ of the $n$ trials are the successes.

The packet example is $B(3, 0.8)$: $f(2) = \binom{3}{2}\, 0.8^2\, 0.2^1 = 3 \cdot 0.64 \cdot 0.2 = 0.384$.

---

## Example: the probability at a point
:: role=example kp=binomial-pmf id=binomial-pmf-sec7

Let $X \sim B(7, 0.3)$. Find $P(X = 2)$, to $4$ decimal places.

**Step 1: write the PMF.** For $X \sim B(n, p)$,

$$f(x) = \binom{n}{x}\, p^{x}\, (1-p)^{\,n-x}.$$

Here $n = 7$ and $p = 0.3$, so $1 - p = 0.7$.

**Step 2: substitute $x = 2$.**

$$P(X = 2) = \binom{7}{2}\, 0.3^{2}\, 0.7^{5}.$$

**Step 3: evaluate each part.** $\dbinom{7}{2} = \dfrac{7 \cdot 6}{2} = 21$, $0.3^2 = 0.09$ and $0.7^5 = 0.16807$.

**Step 4: multiply.** $21 \times 0.09 \times 0.16807 \approx 0.3177$.

**Step 5: sanity check.** $x = 2$ is close to the mean number of successes $np = 2.1$, so a probability around $0.3$ is believable.

---

:: role=check kp=binomial-pmf id=binomial-pmf-lesson-check-8
? Let $X \sim B(5, 0.6)$. Find $P(X = 3)$, to $4$ decimal places.

**Answer:** 0.3456
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $f(x) = \dbinom{n}{x} p^x (1-p)^{n-x}$ for $X \sim B(n, p)$. With $n = 5$, $p = 0.6$, $1 - p = 0.4$ and $x = 3$:
$$P(X = 3) = \binom{5}{3}\, 0.6^3\, 0.4^2 = 10 \times 0.216 \times 0.16 = 0.3456.$$

---

:: role=check kp=binomial-pmf id=binomial-pmf-lesson-check-8b
? Let $X \sim B(9, 0.2)$. Find $P(X = 1)$, to $4$ decimal places.

**Answer:** 0.3020
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $f(x) = \dbinom{n}{x} p^x (1-p)^{n-x}$ for $X \sim B(n, p)$. With $n = 9$, $p = 0.2$, $1 - p = 0.8$ and $x = 1$:
$$P(X = 1) = \binom{9}{1}\, 0.2^1\, 0.8^8 = 9 \times 0.2 \times 0.16777216 \approx 0.3020.$$
**Step:** Since $\dbinom{9}{1} = 9$, the factor $0.8^8$ is the chance that all eight other trials fail. The answer $0.3020$ rounds to $0.302$.

---

## Example: which variables are binomial?
:: role=example kp=binomial-pmf id=binomial-pmf-sec8

Which of these could be modeled as a binomial random variable?

I. The number of $6$s in $15$ rolls of a fair die.

II. The lifetimes, in hours, of $10$ batteries.

III. The number of defective airbags among $12$ cars chosen at random, if each airbag is defective with probability $0.02$, independently.

**Step 1: the conditions.** A binomial variable counts successes in a fixed number $n$ of independent trials, each with the same success probability $p$ and two outcomes.

**Step 2: statement I.** There are $n = 15$ rolls, each independent, each a "$6$" or not with $p = \tfrac16$. This is binomial.

**Step 3: statement II.** Lifetimes are measured quantities, not counts of successes. Not binomial.

**Step 4: statement III.** There are $n = 12$ cars, independent, each with the same $p = 0.02$. This is binomial.

**Step 5: answer.** I and III: "I and III only".

---

:: role=check kp=binomial-pmf id=binomial-pmf-lesson-check-9
? Which of these could be modeled as a binomial random variable?

I. The number of heads in $20$ tosses of a fair coin.

II. The weights of $8$ randomly chosen steel bars.

III. The number of times a sensor reads above its limit in $50$ independent readings, each above the limit with probability $0.1$.

1. I only
2. III only
3. I and II only
4. I and III only
5. I, II and III

**Correct:** 4

**Solution:**
**Step:** Recall that a binomial variable counts successes in a fixed number of independent trials with the same $p$. Statement I fits: $n = 20$ tosses, $p = \tfrac12$. Statement II is a set of weights, which are measurements, not a count of successes: no. Statement III fits: $n = 50$ readings, $p = 0.1$. So I and III, option 4.

---

:: role=check kp=binomial-pmf id=binomial-pmf-lesson-check-9b
? Which of these could be modeled as a binomial random variable?

I. The number of trials needed to get the first success.

II. The number of correct answers when a student guesses on $10$ four-option questions.

III. The number of orders processed per day, with no upper limit.

1. I only
2. II only
3. III only
4. I and II only
5. II and III only

**Correct:** 2

**Solution:**
**Step:** Recall that a binomial variable needs a **fixed** number $n$ of independent trials with the same $p$. Statement I has no fixed $n$: it stops at the first success, so it is not binomial. Statement III has no fixed number of trials either. Statement II has $n = 10$ guesses, each correct with $p = 0.25$: binomial. Only II fits, option 2.

---

## Example: modeling a count
:: role=example kp=binomial-pmf id=binomial-pmf-sec9

$90\%$ of units pass a final test. Eight units are tested. What is the probability that exactly $7$ pass? Round to $3$ decimal places.

**Step 1: define the variable.** Let $X$ be the number of units that pass among the eight. Each unit is a trial with two outcomes, and we assume they are independent with the same $p$.

**Step 2: parameters.** $n = 8$ trials and $p = 0.9$, so $X \sim B(8, 0.9)$. We want $P(X = 7)$.

**Step 3: apply the PMF.**

$$P(X = 7) = \binom{8}{7}\, 0.9^{7}\, 0.1^{1} = 8 \times 0.4782969 \times 0.1 \approx 0.383.$$

**Step 4: interpret.** About $38\%$ of the time, exactly one of the eight units fails. That is reasonable because with $p = 0.9$ the mean number of passes is $7.2$.

---

:: role=check kp=binomial-pmf id=binomial-pmf-lesson-check-10
? A fair coin is tossed $10$ times. Find the probability of exactly $4$ heads. Round to $3$ decimal places.

**Answer:** 0.205
**Tolerance:** 0.0005

**Solution:**
**Step:** Let $X$ be the number of heads. There are $n = 10$ independent tosses with $p = 0.5$, so $X \sim B(10, 0.5)$, and the PMF is $f(x) = \dbinom{n}{x} p^x (1-p)^{n-x}$.
**Step:** $P(X = 4) = \dbinom{10}{4}\, 0.5^{4}\, 0.5^{6} = 210 \times 0.5^{10} = \dfrac{210}{1024} \approx 0.205$.

---

:: role=check kp=binomial-pmf id=binomial-pmf-lesson-check-10b
? Each of $6$ packets is lost independently with probability $0.15$. Find the probability that exactly $2$ are lost. Round to $3$ decimal places.

**Answer:** 0.176
**Tolerance:** 0.0005

**Solution:**
**Step:** Let $X$ be the number of lost packets. The trials are the $6$ packets and a "success" is a loss, so $n = 6$, $p = 0.15$ and $X \sim B(6, 0.15)$. Recall $f(x) = \dbinom{n}{x} p^x (1-p)^{n-x}$.
**Step:** $P(X = 2) = \dbinom{6}{2}\, 0.15^{2}\, 0.85^{4} = 15 \times 0.0225 \times 0.52200625 \approx 0.176$.

---

## Probabilities over a range of values
:: role=tutorial kp=binomial-cumulative

Often we want the chance of **several** counts at once, such as "at most $2$ failures" or "between $3$ and $5$". The counts $0, 1, 2, \dots$ are separate outcomes that cannot happen together, so the probability of a range is the **sum of the PMF values** in the range.

The only work is turning the inequality into a list of values. Read each end on its own: $<$ and $>$ leave the end out, $\le$ and $\ge$ keep it. With $n = 6$:

- $X \le 2$ means $0, 1, 2$,
- $X > 4$ means $5, 6$,
- $1 < X \le 3$ means $2, 3$.

---

## Example: a range open at one end
:: role=example kp=binomial-cumulative id=binomial-cumulative-sec1

Let $X \sim B(8, 0.6)$. Find $P(X > 6)$, to $4$ decimal places.

**Step 1: list the values.** $X > 6$ with $X \le 8$ means $X \in \{7, 8\}$.

**Step 2: add the PMF values.** With $f(x) = \dbinom{8}{x}\, 0.6^{x}\, 0.4^{8-x}$,

$$P(X > 6) = f(7) + f(8) = \binom{8}{7}\, 0.6^{7}\, 0.4 + \binom{8}{8}\, 0.6^{8}.$$

**Step 3: evaluate.** $8 \times 0.0279936 \times 0.4 = 0.08957952$ and $0.6^8 = 0.01679616$, so the sum is $0.10637568 \approx 0.1064$.

---

:: role=check kp=binomial-cumulative id=binomial-cumulative-lesson-check-1
? Let $X \sim B(7, 0.25)$. Find $P(X \le 1)$, to $4$ decimal places.

**Answer:** 0.4449
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that the probability of a range is the sum of $f(x) = \dbinom{n}{x} p^x (1-p)^{n-x}$ over its values. $X \le 1$ means $X \in \{0, 1\}$.
**Step:** $f(0) = 0.75^{7} \approx 0.13348$ and $f(1) = 7 \times 0.25 \times 0.75^{6} \approx 0.31146$. Their sum is $0.44495 \approx 0.4449$ (computed without early rounding).

---

:: role=check kp=binomial-cumulative id=binomial-cumulative-lesson-check-1b
? Let $X \sim B(6, 0.5)$. Find $P(X > 4)$, to $4$ decimal places.

**Answer:** 0.1094
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that the probability of a range is the sum of the PMF over its values. $X > 4$ with $n = 6$ means $X \in \{5, 6\}$.
**Step:** $f(5) = \dbinom{6}{5} 0.5^{6} = \dfrac{6}{64}$ and $f(6) = 0.5^{6} = \dfrac{1}{64}$, so $P(X > 4) = \dfrac{7}{64} \approx 0.1094$.

---

## Example: a range closed at both ends
:: role=example kp=binomial-cumulative id=binomial-cumulative-sec2

Let $X \sim B(6, 0.4)$. Find $P(1 \le X < 4)$, to $4$ decimal places.

**Step 1: list the values.** The lower end $1 \le X$ keeps $1$. The upper end $X < 4$ leaves out $4$. So $X \in \{1, 2, 3\}$.

**Step 2: add the PMF values.** With $f(x) = \dbinom{6}{x}\, 0.4^{x}\, 0.6^{6-x}$:

$$f(1) = 6 \times 0.4 \times 0.07776 = 0.186624,$$

$$f(2) = 15 \times 0.16 \times 0.1296 = 0.31104,$$

$$f(3) = 20 \times 0.064 \times 0.216 = 0.27648.$$

**Step 3: sum.** $0.186624 + 0.31104 + 0.27648 = 0.774144 \approx 0.7741$.

---

:: role=check kp=binomial-cumulative id=binomial-cumulative-lesson-check-2
? Let $X \sim B(7, 0.5)$. Find $P(2 < X \le 4)$, to $4$ decimal places.

**Answer:** 0.5469
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that a range probability is the sum of the PMF over its values. $2 < X$ leaves out $2$, and $X \le 4$ keeps $4$, so $X \in \{3, 4\}$.
**Step:** $f(3) = \dbinom{7}{3} 0.5^{7} = \dfrac{35}{128}$ and $f(4) = \dbinom{7}{4} 0.5^{7} = \dfrac{35}{128}$. The sum is $\dfrac{70}{128} \approx 0.5469$.

---

:: role=check kp=binomial-cumulative id=binomial-cumulative-lesson-check-2b
? Let $X \sim B(5, 0.35)$. Find $P(0 < X \le 2)$, to $4$ decimal places.

**Answer:** 0.6488
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that a range probability is the sum of the PMF over its values. $0 < X$ leaves out $0$ and $X \le 2$ keeps $2$, so $X \in \{1, 2\}$.
**Step:** $f(1) = 5 \times 0.35 \times 0.65^{4} \approx 0.31239$ and $f(2) = 10 \times 0.35^{2} \times 0.65^{3} \approx 0.33642$. The sum is $0.64881 \approx 0.6488$.

---

## When the complement is shorter
:: role=tutorial kp=binomial-cumulative

A range like $X \ge 2$ with $n = 12$ has eleven terms. The values $0, 1, \dots, n$ cover every outcome, so their probabilities add to $1$, and

$$P(X \ge a) = 1 - P(X < a).$$

If the missing piece has fewer values than the range itself, compute that instead. "At least $2$" misses only $0$ and $1$.

---

## Example: using the complement
:: role=example kp=binomial-cumulative id=binomial-cumulative-sec3

Let $X \sim B(10, 0.1)$. Find $P(X \ge 2)$, to $4$ decimal places.

**Step 1: choose the route.** Directly we would add $f(2), \dots, f(10)$, nine terms. The complement is $X < 2$, which is just $\{0, 1\}$, so we use

$$P(X \ge 2) = 1 - P(X < 2) = 1 - \left[f(0) + f(1)\right].$$

**Step 2: compute the short sum.** $f(0) = 0.9^{10} \approx 0.348678$ and $f(1) = 10 \times 0.1 \times 0.9^{9} \approx 0.387420$, so $P(X < 2) \approx 0.736099$.

**Step 3: subtract.** $P(X \ge 2) = 1 - 0.736099 = 0.263901 \approx 0.2639$.

---

:: role=check kp=binomial-cumulative id=binomial-cumulative-lesson-check-3
? Let $X \sim B(8, 0.2)$. Find $P(X > 1)$, to $4$ decimal places.

**Answer:** 0.4967
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that $P(X \ge a) = 1 - P(X < a)$. Here $X > 1$ means $X \ge 2$, so the complement is $X \in \{0, 1\}$.
**Step:** $f(0) = 0.8^{8} \approx 0.167772$ and $f(1) = 8 \times 0.2 \times 0.8^{7} \approx 0.335544$. So $P(X > 1) = 1 - 0.503316 = 0.496684 \approx 0.4967$.

---

:: role=check kp=binomial-cumulative id=binomial-cumulative-lesson-check-3b
? Let $X \sim B(6, 0.65)$. Find $P(X \le 4)$, to $4$ decimal places.

**Answer:** 0.6809
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that the probabilities of all values add to $1$, so a range that is missing only a few values can be found as one minus those values. $X \le 4$ is missing $5$ and $6$ only.
**Step:** $f(5) = 6 \times 0.65^{5} \times 0.35 \approx 0.24432$ and $f(6) = 0.65^{6} \approx 0.07542$. So $P(X \le 4) = 1 - 0.31974 = 0.68092 \approx 0.6809$.

---

## Example: an "at least" question in words
:: role=example kp=binomial-cumulative id=binomial-cumulative-sec4

Each packet in a $5$-packet burst arrives intact with probability $0.8$, independently. What is the probability that at least $4$ arrive intact? Round to $4$ decimal places.

**Step 1: define the variable.** Let $X$ be the number of intact packets. Then $n = 5$ and $p = 0.8$, so $X \sim B(5, 0.8)$.

**Step 2: translate the words.** "At least $4$" means $X \ge 4$, so $X \in \{4, 5\}$. That is two terms, so we add directly.

**Step 3: add.**

$$P(X \ge 4) = \binom{5}{4}\, 0.8^{4}\, 0.2 + 0.8^{5} = 5 \times 0.4096 \times 0.2 + 0.32768 = 0.4096 + 0.32768 = 0.73728.$$

**Step 4: answer.** $P \approx 0.7373$.

---

:: role=check kp=binomial-cumulative id=binomial-cumulative-lesson-check-4
? A server answers each request correctly with probability $0.9$, independently. Out of $6$ requests, what is the probability that at least $5$ are answered correctly? Round to $4$ decimal places.

**Answer:** 0.8857
**Tolerance:** 0.00005

**Solution:**
**Step:** Let $X$ be the number of correct answers, so $X \sim B(6, 0.9)$. "At least $5$" means $X \in \{5, 6\}$, and the PMF is $f(x) = \dbinom{6}{x} 0.9^x\, 0.1^{6-x}$.
**Step:** $f(5) = 6 \times 0.59049 \times 0.1 = 0.354294$ and $f(6) = 0.9^6 = 0.531441$. The sum is $0.885735 \approx 0.8857$.

---

:: role=check kp=binomial-cumulative id=binomial-cumulative-lesson-check-4b
? A fair coin is tossed $8$ times. What is the probability of at least $6$ heads? Round to $4$ decimal places.

**Answer:** 0.1445
**Tolerance:** 0.00005

**Solution:**
**Step:** Let $X$ be the number of heads, $X \sim B(8, 0.5)$. "At least $6$" means $X \in \{6, 7, 8\}$.
**Step:** With $p = 0.5$, $f(x) = \dbinom{8}{x} / 256$, so $f(6) = 28/256$, $f(7) = 8/256$ and $f(8) = 1/256$. The sum is $\dfrac{37}{256} \approx 0.1445$.

---

## Example: a complement in words
:: role=example kp=binomial-cumulative id=binomial-cumulative-sec5

$5\%$ of resistors in a large lot are out of tolerance. A sample of $15$ is drawn. What is the probability that more than one is out of tolerance? Round to $4$ decimal places.

**Step 1: define the variable.** Let $X$ be the number out of tolerance. Then $X \sim B(15, 0.05)$, and "more than one" means $X \ge 2$.

**Step 2: choose the route.** That is $14$ terms, but the complement $X \in \{0, 1\}$ has two. So $P(X \ge 2) = 1 - [f(0) + f(1)]$.

**Step 3: compute.** $f(0) = 0.95^{15} \approx 0.463291$ and $f(1) = 15 \times 0.05 \times 0.95^{14} \approx 0.365755$, so $P(X \le 1) \approx 0.829047$.

**Step 4: subtract.** $P(X \ge 2) = 1 - 0.829047 = 0.170953 \approx 0.1710$.

---

:: role=check kp=binomial-cumulative id=binomial-cumulative-lesson-check-5
? A fair die is rolled $9$ times. What is the probability of getting a $6$ on more than one roll? Round to $4$ decimal places.

**Answer:** 0.4573
**Tolerance:** 0.00005

**Solution:**
**Step:** Let $X$ be the number of sixes, so $X \sim B\left(9, \tfrac16\right)$. "More than one" is $X \ge 2$, which has eight terms, so we use $P(X \ge 2) = 1 - [f(0) + f(1)]$.
**Step:** $f(0) = \left(\tfrac56\right)^{9} \approx 0.19381$ and $f(1) = 9 \times \tfrac16 \times \left(\tfrac56\right)^{8} \approx 0.34885$. So $P(X \ge 2) = 1 - 0.54266 = 0.45734 \approx 0.4573$.

---

:: role=check kp=binomial-cumulative id=binomial-cumulative-lesson-check-5b
? $3\%$ of welds in a large batch are defective. A sample of $30$ is inspected. What is the probability that at least $2$ are defective? Round to $4$ decimal places.

**Answer:** 0.2269
**Tolerance:** 0.00005

**Solution:**
**Step:** Let $X$ be the number of defective welds, $X \sim B(30, 0.03)$. "At least $2$" has many terms, so use $P(X \ge 2) = 1 - [f(0) + f(1)]$.
**Step:** $f(0) = 0.97^{30} \approx 0.40101$ and $f(1) = 30 \times 0.03 \times 0.97^{29} \approx 0.37206$. So $P(X \ge 2) = 1 - 0.77307 = 0.22693 \approx 0.2269$.

---

## The CDF table
:: role=tutorial kp=binomial-cumulative

The cumulative distribution function is $F(x) = P(X \le x)$. For a binomial variable we list it in a table, one row per value $x = 0, 1, \dots, n$. Each entry is the previous entry plus one new PMF value:

$$F(x) = F(x - 1) + f(x).$$

Two facts help: $F$ never decreases as $x$ grows, and $F(n) = 1$ because $n$ is the largest possible value.

---

## Example: completing a CDF table
:: role=example kp=binomial-cumulative id=binomial-cumulative-sec6

For $X \sim B(6, 0.35)$ the CDF table is below. Fill in the two missing entries, to $4$ decimal places.

| $x$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.0754 | 0.3191 | 0.6471 | 0.8826 | 0.9777 | ? | ? |

**Step 1: the last entry is free.** $n = 6$ is the largest value, so $F(6) = 1$.

**Step 2: build $F(5)$ from $F(4)$.** Since $F(5) = F(4) + f(5)$, we only need $f(5)$:

$$f(5) = \binom{6}{5}\, 0.35^{5}\, 0.65 = 6 \times 0.0052522 \times 0.65 \approx 0.0205.$$

**Step 3: add.** $F(5) = 0.9777 + 0.0205 = 0.9982$.

**Step 4: check.** The entries should rise to $1$, and $0.9777 < 0.9982 < 1$ does that.

---

:: role=check kp=binomial-cumulative id=binomial-cumulative-lesson-check-6
? For $X \sim B(5, 0.3)$ the CDF table is below. Fill in $F(4)$ and $F(5)$, to $4$ decimal places.

| $x$ | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| $F(x)$ | 0.1681 | 0.5282 | 0.8369 | 0.9692 | ? | ? |

**Input:** $F(4)$:
**Answer:** 0.9976
**Tolerance:** 0.00005
**Input:** $F(5)$:
**Answer:** 1

**Solution:**
**Step:** Recall that $F(x) = F(x-1) + f(x)$ and that $F(n) = 1$. Here $n = 5$, so $F(5) = 1$.
**Step:** For $F(4)$ we add $f(4) = \dbinom{5}{4}\, 0.3^{4}\, 0.7 = 5 \times 0.0081 \times 0.7 = 0.02835$ to $F(3) = 0.9692$. The sum is $0.99755$, which rounds to $0.9976$.

---

:: role=check kp=binomial-cumulative id=binomial-cumulative-lesson-check-6b
? For $X \sim B(7, 0.3)$ the CDF table is below. Fill in $F(5)$ and $F(6)$, to $4$ decimal places.

| $x$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.0824 | 0.3294 | 0.6471 | 0.8740 | 0.9712 | ? | ? | 1 |

**Input:** $F(5)$:
**Answer:** 0.9962
**Input:** $F(6)$:
**Answer:** 0.9998
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that each table entry is the previous one plus one PMF value, $F(x) = F(x-1) + f(x)$. For $F(5)$ we need $f(5) = \dbinom{7}{5}\, 0.3^{5}\, 0.7^{2} = 21 \times 0.00243 \times 0.49 \approx 0.0250$, so $F(5) = 0.9712 + 0.0250 = 0.9962$.
**Step:** For $F(6)$ we need $f(6) = 7 \times 0.3^{6} \times 0.7 \approx 0.0036$, so $F(6) = 0.9962 + 0.0036 = 0.9998$. The table then ends at $F(7) = 1$.

---

## Example: one value from the CDF table
:: role=example kp=binomial-cumulative id=binomial-cumulative-sec7

Here is the CDF table of $X \sim B(6, 0.45)$. Find $P(X = 3)$.

| $x$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.0277 | 0.1636 | 0.4415 | 0.7447 | 0.9308 | 0.9917 | 1 |

**Step 1: relate $f$ and $F$.** $F(3) = P(X \le 3)$ includes the values $0, 1, 2, 3$ and $F(2)$ includes $0, 1, 2$. They differ by exactly the value $3$:

$$P(X = 3) = F(3) - F(2).$$

**Step 2: read the table and subtract.**

$$P(X = 3) = 0.7447 - 0.4415 = 0.3032.$$

---

:: role=check kp=binomial-cumulative id=binomial-cumulative-lesson-check-7
? Use the CDF table of $X \sim B(7, 0.6)$ to find $P(X < 4)$.

| $x$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.0016 | 0.0188 | 0.0963 | 0.2898 | 0.5801 | 0.8414 | 0.9720 | 1 |

**Answer:** 0.2898

**Solution:**
**Step:** Recall that $F(x) = P(X \le x)$. Since $X$ takes whole numbers, $X < 4$ means $X \le 3$.
**Step:** So $P(X < 4) = F(3)$, which the table gives directly as $0.2898$. No subtraction is needed because the range starts at the bottom value $0$.

---

:: role=check kp=binomial-cumulative id=binomial-cumulative-lesson-check-7b
? Use the same CDF table of $X \sim B(7, 0.6)$ to find $P(X = 4)$.

| $x$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.0016 | 0.0188 | 0.0963 | 0.2898 | 0.5801 | 0.8414 | 0.9720 | 1 |

**Answer:** 0.2903

**Solution:**
**Step:** Recall that a single value is the difference of two table entries: $P(X = a) = F(a) - F(a - 1)$.
**Step:** $P(X = 4) = F(4) - F(3) = 0.5801 - 0.2898 = 0.2903$.

---

## Example: an interval from the CDF table
:: role=example kp=binomial-cumulative id=binomial-cumulative-sec8

Using the CDF table of $X \sim B(8, 0.4)$ below, find $P(2 \le X < 6)$.

| $x$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.0168 | 0.1064 | 0.3154 | 0.5941 | 0.8263 | 0.9502 | 0.9915 | 0.9993 | 1 |

**Step 1: turn the ends into $\le$ form.** The table only gives "at most" probabilities. $2 \le X < 6$ means $X \in \{2, 3, 4, 5\}$, i.e. $X \le 5$ but not $X \le 1$.

**Step 2: subtract the two.**

$$P(2 \le X < 6) = F(5) - F(1).$$

$F(5)$ contains the values $0$ to $5$ and $F(1)$ contains $0$ and $1$. The difference keeps $2$ to $5$.

**Step 3: compute.** $0.9502 - 0.1064 = 0.8438$.

---

:: role=check kp=binomial-cumulative id=binomial-cumulative-lesson-check-8
? Use the CDF table of $X \sim B(8, 0.4)$ above to find $P(1 < X \le 4)$.

| $x$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.0168 | 0.1064 | 0.3154 | 0.5941 | 0.8263 | 0.9502 | 0.9915 | 0.9993 | 1 |

**Answer:** 0.7199

**Solution:**
**Step:** Recall that $P(a < X \le b) = F(b) - F(a)$. Here $1 < X \le 4$ means $X \in \{2, 3, 4\}$, so it is $F(4) - F(1)$.
**Step:** $0.8263 - 0.1064 = 0.7199$.

---

:: role=check kp=binomial-cumulative id=binomial-cumulative-lesson-check-8b
? Use the CDF table of $X \sim B(8, 0.4)$ above to find $P(3 \le X \le 6)$.

| $x$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.0168 | 0.1064 | 0.3154 | 0.5941 | 0.8263 | 0.9502 | 0.9915 | 0.9993 | 1 |

**Answer:** 0.6761

**Solution:**
**Step:** Recall that the table gives only $F(x) = P(X \le x)$. The range $3 \le X \le 6$ keeps the value $3$, so we must remove only the values up to $2$: it equals $F(6) - F(2)$.
**Step:** $0.9915 - 0.3154 = 0.6761$.

---

## Example: "at least" from the CDF table
:: role=example kp=binomial-cumulative id=binomial-cumulative-sec9

Using the CDF table of $X \sim B(6, 0.7)$ below, find $P(X \ge 4)$.

| $x$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.0007 | 0.0109 | 0.0705 | 0.2557 | 0.5798 | 0.8824 | 1 |

**Step 1: flip to the table's form.** The table gives "at most". The values not in $X \ge 4$ are $0$ to $3$, so $P(X \ge 4) = 1 - P(X \le 3)$.

**Step 2: look up and subtract.**

$$P(X \ge 4) = 1 - F(3) = 1 - 0.2557 = 0.7443.$$

**Step 3: watch the index.** "At least $4$" uses $F(3)$, not $F(4)$: the value $4$ itself must stay in the answer.

---

:: role=check kp=binomial-cumulative id=binomial-cumulative-lesson-check-9
? Use the CDF table of $X \sim B(6, 0.7)$ above to find $P(X > 2)$.

| $x$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.0007 | 0.0109 | 0.0705 | 0.2557 | 0.5798 | 0.8824 | 1 |

**Answer:** 0.9295

**Solution:**
**Step:** Recall that $P(X > a) = 1 - F(a)$. Here $X > 2$ leaves out the values $0, 1, 2$, which is exactly $F(2)$.
**Step:** $P(X > 2) = 1 - 0.0705 = 0.9295$.

---

:: role=check kp=binomial-cumulative id=binomial-cumulative-lesson-check-9b
? Use the CDF table of $X \sim B(6, 0.7)$ above to find $P(X \ge 1)$.

| $x$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.0007 | 0.0109 | 0.0705 | 0.2557 | 0.5798 | 0.8824 | 1 |

**Answer:** 0.9993

**Solution:**
**Step:** Recall that $P(X \ge a) = 1 - P(X \le a - 1) = 1 - F(a - 1)$. With $a = 1$, the only value left out is $0$.
**Step:** $P(X \ge 1) = 1 - F(0) = 1 - 0.0007 = 0.9993$. In words: the chance of at least one success is one minus the chance of none.

---

## The mean and variance of one trial
:: role=tutorial kp=binomial-mean-variance

For one Bernoulli trial the PMF has two values, so the mean and variance come straight from the definitions $E[X] = \sum x\,f(x)$ and $\text{Var}[X] = E[X^2] - (E[X])^2$.

$$E[X] = 1 \cdot p + 0 \cdot (1-p) = p.$$

Since $X$ is $0$ or $1$, $X^2 = X$, so $E[X^2] = p$ too, and

$$\text{Var}[X] = p - p^2 = p(1 - p), \qquad \text{SD}[X] = \sqrt{p(1-p)}.$$

---

## Example: the mean of a Bernoulli variable
:: role=example kp=binomial-mean-variance id=binomial-mean-variance-sec1

A fair die is rolled once. Let $X = 1$ if it shows $1$ or $2$ and $X = 0$ otherwise. Find $E[X]$.

**Step 1: find $p$.** Two of the six outcomes are successes, so $p = \dfrac{2}{6} = \dfrac13$ and $X \sim \text{Bernoulli}\left(\tfrac13\right)$.

**Step 2: use the formula.** For a Bernoulli variable $E[X] = p$, so $E[X] = \dfrac13$.

**Step 3: interpret.** $X$ is $0$ or $1$, so its mean $\tfrac13$ is never a possible value. It is the long-run fraction of rolls that are successes.

---

:: role=check kp=binomial-mean-variance id=binomial-mean-variance-lesson-check-1
? $28\%$ of packets on a link are retransmitted. Let $X = 1$ if the next packet is retransmitted and $X = 0$ if not. Find $E[X]$.

**Answer:** 0.28

**Solution:**
**Step:** Recall that for $X \sim \text{Bernoulli}(p)$, $E[X] = 1 \cdot p + 0 \cdot (1-p) = p$. The success probability is $p = 0.28$, so $E[X] = 0.28$.

---

:: role=check kp=binomial-mean-variance id=binomial-mean-variance-lesson-check-1b
? A memory cell is faulty with probability $\dfrac58$. Let $X = 1$ if a randomly chosen cell is faulty and $X = 0$ otherwise. Find $E[X]$. Give a decimal.

**Answer:** 0.625

**Solution:**
**Step:** Recall that $E[X] = p$ for a Bernoulli variable. Here $p = \dfrac58$, so $E[X] = \dfrac58 = 0.625$.

---

## Example: the variance and standard deviation of a Bernoulli variable
:: role=example kp=binomial-mean-variance id=binomial-mean-variance-sec2

A part is defective with probability $0.3$. Let $X = 1$ if a random part is defective. Find $\text{Var}[X]$ and $\text{SD}[X]$, the latter to $3$ decimal places.

**Step 1: recall the formulas.** For $X \sim \text{Bernoulli}(p)$,

$$\text{Var}[X] = p(1-p), \qquad \text{SD}[X] = \sqrt{p(1-p)}.$$

**Step 2: substitute.** $p = 0.3$, so $\text{Var}[X] = 0.3 \times 0.7 = 0.21$.

**Step 3: take the square root.** $\text{SD}[X] = \sqrt{0.21} \approx 0.458$.

**Step 4: check.** The variance of a Bernoulli variable is largest at $p = \tfrac12$, where it equals $0.25$. Our $0.21$ is just below that, which fits $p = 0.3$.

---

:: role=check kp=binomial-mean-variance id=binomial-mean-variance-lesson-check-2
? Let $X \sim \text{Bernoulli}(0.9)$. Find $\text{Var}[X]$.

**Answer:** 0.09

**Solution:**
**Step:** Recall $\text{Var}[X] = p(1-p)$ for a Bernoulli variable. With $p = 0.9$, $\text{Var}[X] = 0.9 \times 0.1 = 0.09$. The variance is small because the outcome is almost always $1$.

---

:: role=check kp=binomial-mean-variance id=binomial-mean-variance-lesson-check-2b
? A sensor is out of range with probability $0.4$. Let $X = 1$ if a reading is out of range. Find $\text{SD}[X]$, to $3$ decimal places.

**Answer:** 0.49
**Tolerance:** 0.0005

**Solution:**
**Step:** Recall $\text{SD}[X] = \sqrt{p(1-p)}$ for a Bernoulli variable. With $p = 0.4$ the variance is $0.4 \times 0.6 = 0.24$.
**Step:** $\text{SD}[X] = \sqrt{0.24} \approx 0.490$.

---

## The mean and variance of a binomial variable
:: role=tutorial kp=binomial-mean-variance

A binomial variable is the sum of $n$ independent Bernoulli variables, each with mean $p$ and variance $p(1-p)$. Means add, and the variances of independent variables add, so for $X \sim B(n, p)$:

$$E[X] = np, \qquad \text{Var}[X] = np(1-p), \qquad \text{SD}[X] = \sqrt{np(1-p)}.$$

The mean has an easy reading: in $n$ trials, a fraction $p$ of them succeed on average.

---

## Example: the mean number of successes
:: role=example kp=binomial-mean-variance id=binomial-mean-variance-sec3

A biased coin lands heads with probability $0.35$. It is tossed $9$ times. What is the mean number of heads?

**Step 1: model it.** Let $X$ be the number of heads. There are $n = 9$ independent tosses with $p = 0.35$, so $X \sim B(9, 0.35)$.

**Step 2: use the mean formula.** For a binomial variable $E[X] = np$.

**Step 3: compute.** $E[X] = 9 \times 0.35 = 3.15$.

**Step 4: interpret.** We cannot see $3.15$ heads in one run. It is the average over many runs of nine tosses.

---

:: role=check kp=binomial-mean-variance id=binomial-mean-variance-lesson-check-3
? Each of $20$ transmissions fails independently with probability $0.15$. What is the mean number of failures?

**Answer:** 3

**Solution:**
**Step:** Let $X$ be the number of failures, $X \sim B(20, 0.15)$. Recall that for a binomial variable $E[X] = np$.
**Step:** $E[X] = 20 \times 0.15 = 3$.

---

:: role=check kp=binomial-mean-variance id=binomial-mean-variance-lesson-check-3b
? A fair die is rolled $12$ times. What is the mean number of rolls that show $5$ or $6$?

**Answer:** 4

**Solution:**
**Step:** Let $X$ count the rolls showing $5$ or $6$. Each roll succeeds with $p = \dfrac26 = \dfrac13$, so $X \sim B\left(12, \tfrac13\right)$. Recall $E[X] = np$.
**Step:** $E[X] = 12 \times \dfrac13 = 4$.

---

## Example: the variance of the number of successes
:: role=example kp=binomial-mean-variance id=binomial-mean-variance-sec4

A batch of $15$ boards is tested and each fails independently with probability $0.2$. What is the variance of the number of failed boards?

**Step 1: model it.** Let $X$ be the number of failures, $X \sim B(15, 0.2)$.

**Step 2: use the variance formula.** For a binomial variable $\text{Var}[X] = np(1-p)$.

**Step 3: compute.**

$$\text{Var}[X] = 15 \times 0.2 \times 0.8 = 2.4.$$

**Step 4: link to the mean.** The mean is $np = 3$, and the variance $2.4$ is smaller. It is always $np$ times the factor $(1-p)$.

---

:: role=check kp=binomial-mean-variance id=binomial-mean-variance-lesson-check-4
? A fair coin is tossed $40$ times. Find the variance of the number of heads.

**Answer:** 10

**Solution:**
**Step:** Recall that for $X \sim B(n, p)$, $\text{Var}[X] = np(1-p)$. Here $n = 40$ and $p = 0.5$, so $\text{Var}[X] = 40 \times 0.5 \times 0.5 = 10$.

---

:: role=check kp=binomial-mean-variance id=binomial-mean-variance-lesson-check-4b
? A fair die is rolled $18$ times. Find the variance of the number of rolls that show $1$ or $2$.

**Answer:** 4

**Solution:**
**Step:** The success probability is $p = \dfrac26 = \dfrac13$, so $X \sim B\left(18, \tfrac13\right)$. Recall $\text{Var}[X] = np(1-p)$.
**Step:** $\text{Var}[X] = 18 \times \dfrac13 \times \dfrac23 = 4$.

---

## Example: the standard deviation of the number of successes
:: role=example kp=binomial-mean-variance id=binomial-mean-variance-sec5

A fair die is rolled $10$ times. Find the standard deviation of the number of rolls showing an even number, to $3$ decimal places.

**Step 1: model it.** Three of the six faces are even, so $p = 0.5$ and $X \sim B(10, 0.5)$.

**Step 2: recall the formula.** The standard deviation is the square root of the variance: $\text{SD}[X] = \sqrt{np(1-p)}$.

**Step 3: compute the variance.** $np(1-p) = 10 \times 0.5 \times 0.5 = 2.5$.

**Step 4: take the square root.** $\text{SD}[X] = \sqrt{2.5} \approx 1.581$.

---

:: role=check kp=binomial-mean-variance id=binomial-mean-variance-lesson-check-5
? A line produces cracked tiles with probability $0.2$. In a box of $25$ tiles, find the standard deviation of the number of cracked tiles.

**Answer:** 2

**Solution:**
**Step:** Let $X$ be the number of cracked tiles, $X \sim B(25, 0.2)$. Recall $\text{SD}[X] = \sqrt{np(1-p)}$.
**Step:** The variance is $25 \times 0.2 \times 0.8 = 4$, so $\text{SD}[X] = \sqrt{4} = 2$.

---

:: role=check kp=binomial-mean-variance id=binomial-mean-variance-lesson-check-5b
? A fair die is rolled $12$ times. Find the standard deviation of the number of rolls that show a multiple of $3$, to $3$ decimal places.

**Answer:** 1.633
**Tolerance:** 0.0005

**Solution:**
**Step:** The multiples of $3$ are $3$ and $6$, so $p = \dfrac13$ and $X \sim B\left(12, \tfrac13\right)$. Recall $\text{SD}[X] = \sqrt{np(1-p)}$.
**Step:** The variance is $12 \times \dfrac13 \times \dfrac23 = \dfrac83$, so $\text{SD}[X] = \sqrt{\tfrac83} \approx 1.633$.

---

# Lesson: recap
:: id=binomial-recap minutes=8 title="The binomial distribution: recap"

## Bernoulli trials and the binomial PMF
:: role=tutorial kp=binomial-pmf

**Bernoulli trial.** One trial, success with probability $p$. $P(X = 1) = p$, $P(X = 0) = 1 - p$. Two independent Bernoulli variables combine by $P(A \cap B) = P(A)P(B)$ and $P(A \cup B) = P(A) + P(B) - P(A \cap B)$.

**Binomial.** $n$ independent trials with the same $p$, $X$ = number of successes, $X \sim B(n, p)$:

$$f(x) = \binom{n}{x}\, p^{x}\, (1-p)^{n-x}, \qquad x = 0, 1, \dots, n.$$

The parts are: the chance of the $x$ successes, the chance of the $n - x$ failures and the number of orders. It must have a **fixed** $n$, independent trials and one $p$. A measured quantity or a "count until" is not binomial.

---

## Example: a probability at a point
:: role=example kp=binomial-pmf

$X \sim B(6, 0.25)$. Then $P(X = 2) = \dbinom{6}{2}\, 0.25^{2}\, 0.75^{4} = 15 \times 0.0625 \times 0.31640625 \approx 0.2966$.

---

## Intervals and CDF tables
:: role=tutorial kp=binomial-cumulative

**Intervals.** Turn the inequality into a list of values ($<$ and $>$ leave the end out), then add the PMF values. If the leftover values are fewer, use $P(X \ge a) = 1 - P(X < a)$.

**CDF table.** $F(x) = P(X \le x) = F(x-1) + f(x)$, with $F(n) = 1$.

$$P(X = a) = F(a) - F(a-1), \qquad P(a < X \le b) = F(b) - F(a), \qquad P(X > a) = 1 - F(a).$$

Always convert strict and "at least" ends to "at most" ends before reading the table.

---

## Example: an interval with a table
:: role=example kp=binomial-cumulative

With $F(1) = 0.20$ and $F(4) = 0.85$ for some binomial variable, $P(1 < X \le 4) = F(4) - F(1) = 0.65$, and $P(X \ge 2) = 1 - F(1) = 0.80$.

---

## Mean and variance
:: role=tutorial kp=binomial-mean-variance

**Bernoulli:** $E[X] = p$, $\text{Var}[X] = p(1-p)$.

**Binomial $B(n, p)$:**

$$E[X] = np, \qquad \text{Var}[X] = np(1-p), \qquad \text{SD}[X] = \sqrt{np(1-p)}.$$

First read $n$ and $p$ from the story, then substitute. If a trial is "a die shows $5$ or $6$", then $p = \tfrac13$.

---

## Example: mean and standard deviation
:: role=example kp=binomial-mean-variance

$X \sim B(16, 0.5)$. Then $E[X] = 16 \times 0.5 = 8$ and $\text{SD}[X] = \sqrt{16 \times 0.5 \times 0.5} = 2$.

:: id=binomial-pmf-01 kp=binomial-pmf d=1 section=binomial-pmf-sec1
? Let $X \sim \text{Bernoulli}(0.8)$. Find $P(X = 1)$.

**Answer:** 0.8

**Solution:**
**Step:** Recall the Bernoulli distribution. A single trial that succeeds with probability $p$ has the PMF
$$f(1) = p, \qquad f(0) = 1 - p.$$
**Step:** Here $p = 0.8$, which is the probability of the outcome $X = 1$ (the success).
**Step:** The question asks for $X = 1$, so $P(X = 1) = f(1) = p = 0.8$.

---

:: id=binomial-pmf-02 kp=binomial-pmf d=1 section=binomial-pmf-sec2
? Let $X \sim \text{Bernoulli}(0.15)$. Find $P(X = 0)$.

**Answer:** 0.85

**Solution:**
**Step:** Recall the Bernoulli distribution. A single trial that succeeds with probability $p$ has the PMF
$$f(1) = p, \qquad f(0) = 1 - p.$$
**Step:** The question asks for $X = 0$, the failure, so we need $1 - p$. Success and failure are the only two outcomes, so their probabilities add to $1$.
**Step:** With $p = 0.15$, $P(X = 0) = 1 - 0.15 = 0.85$.

---

:: id=binomial-pmf-03 kp=binomial-pmf d=1 section=binomial-pmf-sec2
? A sensor passes its self-test with probability $0.92$. Let $X = 1$ if it passes and $X = 0$ if it fails. Find $P(X = 0)$.

**Answer:** 0.08

**Solution:**
**Step:** Recall that for a Bernoulli variable with success probability $p$, the PMF is $f(1) = p$ and $f(0) = 1 - p$.
**Step:** Passing is coded as $X = 1$, so the success probability is $p = 0.92$ and $X \sim \text{Bernoulli}(0.92)$.
**Step:** The question asks for the failure, $X = 0$: $P(X = 0) = 1 - 0.92 = 0.08$.

---

:: id=binomial-pmf-04 kp=binomial-pmf d=1 section=binomial-pmf-sec2
? Let $X \sim \text{Bernoulli}(0.46)$. Find $P(X = 0)$.

**Answer:** 0.54

**Solution:**
**Step:** Recall that a Bernoulli variable has $P(X = 1) = p$ and $P(X = 0) = 1 - p$, and that the two add to $1$.
**Step:** We want the failure probability, so we take the success probability $p = 0.46$ away from $1$.
**Step:** $P(X = 0) = 1 - 0.46 = 0.54$.

---

:: id=binomial-pmf-05 kp=binomial-pmf d=2 section=binomial-pmf-sec6
? About one bit in every $8$ is flipped by noise on a link. By modeling a single bit as a Bernoulli trial, find the probability that the bit is **not** flipped. Give a decimal.

**Answer:** 0.875

**Solution:**
**Step:** Recall that a Bernoulli trial has a success with probability $p$ and a failure with probability $1 - p$. The labels are ours to choose, so we let a flip be the success: $X = 1$ if the bit is flipped, $X = 0$ if not.
**Step:** One in every $8$ bits is flipped, so $p = \dfrac18 = 0.125$ and $X \sim \text{Bernoulli}(0.125)$.
**Step:** "Not flipped" is the failure, $X = 0$, so $P(X = 0) = 1 - 0.125 = 0.875$.

---

:: id=binomial-pmf-06 kp=binomial-pmf d=2 section=binomial-pmf-sec6
? A bin holds $28$ chips and $7$ of them are defective. One chip is drawn at random. By modeling the draw as a Bernoulli trial, find the probability that the chip is defective.

**Answer:** 0.25

**Solution:**
**Step:** Recall that a Bernoulli trial has success probability $p$, and $P(X = 1) = p$. When all outcomes are equally likely, $p$ is the number of favourable outcomes divided by the total.
**Step:** Let $X = 1$ if the chip is defective. All $28$ chips are equally likely to be drawn, and $7$ are favourable, so $p = \dfrac{7}{28} = 0.25$.
**Step:** The question asks for the probability of a defective chip, which is $P(X = 1) = p = 0.25$.

---

:: id=binomial-pmf-07 kp=binomial-pmf d=2 section=binomial-pmf-sec6
? A card is drawn at random from a standard deck of $52$ cards and counts as a success if it is a heart. By modeling this as a Bernoulli trial, find the probability of a **failure**.

**Answer:** 0.75

**Solution:**
**Step:** Recall that a Bernoulli trial has $P(X = 1) = p$ and $P(X = 0) = 1 - p$. We first find $p$ from the equally likely outcomes.
**Step:** There are $13$ hearts in $52$ cards, so $p = \dfrac{13}{52} = 0.25$ and $X \sim \text{Bernoulli}(0.25)$.
**Step:** A failure is "not a heart", $X = 0$, so $P(X = 0) = 1 - 0.25 = 0.75$.

---

:: id=binomial-pmf-08 kp=binomial-pmf d=2 section=binomial-pmf-sec3
? Let $X \sim \text{Bernoulli}(0.2)$ and $Y \sim \text{Bernoulli}(0.5)$ be independent. Find $P(X = 1 \cap Y = 1)$.

**Answer:** 0.1

**Solution:**
**Step:** Recall the multiplication rule for independent events: $P(A \cap B) = P(A)\,P(B)$. The events here are $X = 1$ and $Y = 1$.
**Step:** For a Bernoulli variable $P(X = 1) = p$, so $P(X = 1) = 0.2$ and $P(Y = 1) = 0.5$.
**Step:** Because $X$ and $Y$ are independent, $P(X = 1 \cap Y = 1) = 0.2 \times 0.5 = 0.1$.

---

:: id=binomial-pmf-09 kp=binomial-pmf d=2 section=binomial-pmf-sec3
? Let $X \sim \text{Bernoulli}(0.9)$ and $Y \sim \text{Bernoulli}(0.7)$ be independent. Find $P(X = 1 \cap Y = 0)$.

**Answer:** 0.27

**Solution:**
**Step:** Recall the multiplication rule for independent events, $P(A \cap B) = P(A)\,P(B)$, and the Bernoulli PMF $P(X = 1) = p$, $P(X = 0) = 1 - p$.
**Step:** The first event is a success of $X$: $P(X = 1) = 0.9$. The second is a **failure** of $Y$: $P(Y = 0) = 1 - 0.7 = 0.3$.
**Step:** Multiply: $P(X = 1 \cap Y = 0) = 0.9 \times 0.3 = 0.27$.

---

:: id=binomial-pmf-10 kp=binomial-pmf d=2 section=binomial-pmf-sec3
? Two independent relays work with probabilities $0.95$ and $0.8$. Let $X \sim \text{Bernoulli}(0.95)$ and $Y \sim \text{Bernoulli}(0.8)$ be their outcomes, with $1$ meaning "works". Find the probability that both relays work.

**Answer:** 0.76

**Solution:**
**Step:** Recall the multiplication rule for independent events, $P(A \cap B) = P(A)\,P(B)$. "Both work" is the event $X = 1 \cap Y = 1$.
**Step:** $P(X = 1) = 0.95$ and $P(Y = 1) = 0.8$, since the success probability of a Bernoulli variable is its parameter.
**Step:** Multiply, because the relays are independent: $0.95 \times 0.8 = 0.76$.

---

:: id=binomial-pmf-11 kp=binomial-pmf d=3 section=binomial-pmf-sec4
? Let $X \sim \text{Bernoulli}(0.25)$ and $Y \sim \text{Bernoulli}(0.4)$ be independent. Find $P(X = 1 \cup Y = 1)$.

**Answer:** 0.55

**Solution:**
**Step:** Recall the addition rule, $P(A \cup B) = P(A) + P(B) - P(A \cap B)$. We subtract the overlap because it is counted in both $P(A)$ and $P(B)$.
**Step:** The single probabilities are $P(X = 1) = 0.25$ and $P(Y = 1) = 0.4$.
**Step:** The variables are independent, so the overlap is $P(X = 1 \cap Y = 1) = 0.25 \times 0.4 = 0.1$.
**Step:** Combine: $P(X = 1 \cup Y = 1) = 0.25 + 0.4 - 0.1 = 0.55$.
**Step:** Check by the complement. "Neither is a $1$" has probability $0.75 \times 0.6 = 0.45$, and $1 - 0.45 = 0.55$.

---

:: id=binomial-pmf-12 kp=binomial-pmf d=3 section=binomial-pmf-sec4
? Let $X \sim \text{Bernoulli}(0.6)$ and $Y \sim \text{Bernoulli}(0.5)$ be independent. Find $P(X = 0 \cup Y = 1)$.

**Answer:** 0.7

**Solution:**
**Step:** Recall the addition rule, $P(A \cup B) = P(A) + P(B) - P(A \cap B)$, and for independent events $P(A \cap B) = P(A)\,P(B)$.
**Step:** The first event is a failure of $X$: $P(X = 0) = 1 - 0.6 = 0.4$. The second is a success of $Y$: $P(Y = 1) = 0.5$.
**Step:** The overlap is $P(X = 0 \cap Y = 1) = 0.4 \times 0.5 = 0.2$.
**Step:** So $P(X = 0 \cup Y = 1) = 0.4 + 0.5 - 0.2 = 0.7$.
**Step:** Check with the complement: the union fails only when $X = 1$ and $Y = 0$, which has probability $0.6 \times 0.5 = 0.3$, and $1 - 0.3 = 0.7$.

---

:: id=binomial-pmf-13 kp=binomial-pmf d=3 section=binomial-pmf-sec4
? Two independent sensors fail with probabilities $0.1$ and $0.2$. Let $X \sim \text{Bernoulli}(0.1)$ and $Y \sim \text{Bernoulli}(0.2)$, with $1$ meaning "fails". Find the probability that at least one of them fails.

**Answer:** 0.28

**Solution:**
**Step:** Recall the addition rule, $P(A \cup B) = P(A) + P(B) - P(A \cap B)$. "At least one fails" is the union $X = 1 \cup Y = 1$.
**Step:** The single probabilities are $P(X = 1) = 0.1$ and $P(Y = 1) = 0.2$.
**Step:** Independence gives the overlap: $P(X = 1 \cap Y = 1) = 0.1 \times 0.2 = 0.02$.
**Step:** $P(\text{at least one fails}) = 0.1 + 0.2 - 0.02 = 0.28$.
**Step:** Check: both working has probability $0.9 \times 0.8 = 0.72$, and $1 - 0.72 = 0.28$.

---

:: id=binomial-pmf-14 kp=binomial-pmf d=4 section=binomial-pmf-sec3
? Let $X \sim \text{Bernoulli}(0.6)$, $Y \sim \text{Bernoulli}(0.5)$ and $Z \sim \text{Bernoulli}(0.2)$ be independent. Find $P(X = 1 \cap Y = 0 \cap Z = 1)$.

**Answer:** 0.06

**Solution:**
**Step:** Recall that for independent events the multiplication rule extends to any number of events: $P(A \cap B \cap C) = P(A)\,P(B)\,P(C)$.
**Step:** Read each event from its Bernoulli PMF. $X = 1$ has probability $0.6$. $Y = 0$ is a failure, so its probability is $1 - 0.5 = 0.5$. $Z = 1$ has probability $0.2$.
**Step:** Multiply the three: $0.6 \times 0.5 \times 0.2 = 0.06$.
**Step:** Sanity check: three probabilities below $1$ multiplied together must be smaller than each of them, and $0.06$ is smaller than $0.2$.

---

:: id=binomial-pmf-15 kp=binomial-pmf d=4 section=binomial-pmf-sec4
? Let $X \sim \text{Bernoulli}(0.3)$ and $Y \sim \text{Bernoulli}(0.6)$ be independent. Find the probability that **exactly one** of $X$ and $Y$ equals $1$.

**Answer:** 0.54

**Solution:**
**Step:** Recall the multiplication rule for independent events, $P(A \cap B) = P(A)\,P(B)$, and the addition rule for events that cannot happen together, $P(A \cup B) = P(A) + P(B)$.
**Step:** Exactly one of them is $1$ in two separate ways: ($X = 1$ and $Y = 0$) or ($X = 0$ and $Y = 1$). These ways exclude each other, so we can add their probabilities.
**Step:** First way: $P(X = 1)\,P(Y = 0) = 0.3 \times 0.4 = 0.12$.
**Step:** Second way: $P(X = 0)\,P(Y = 1) = 0.7 \times 0.6 = 0.42$.
**Step:** Add: $0.12 + 0.42 = 0.54$.

---

:: id=binomial-pmf-16 kp=binomial-pmf d=5 section=binomial-pmf-sec4
? Let $X \sim \text{Bernoulli}(0.9)$, $Y \sim \text{Bernoulli}(0.8)$ and $Z \sim \text{Bernoulli}(0.5)$ be independent. Find the probability that **at least one** of them equals $0$.

**Answer:** 0.64

**Solution:**
**Step:** Recall the complement rule, $P(A) = 1 - P(A')$, and the multiplication rule for independent events. "At least one is $0$" has many cases (one, two or three zeros), so it is easier to find the opposite.
**Step:** The opposite of "at least one is $0$" is "none is $0$", i.e. all three equal $1$: the event $X = 1 \cap Y = 1 \cap Z = 1$.
**Step:** By independence its probability is $0.9 \times 0.8 \times 0.5$. First $0.9 \times 0.8 = 0.72$, and then $0.72 \times 0.5 = 0.36$.
**Step:** Subtract from $1$: $P(\text{at least one is } 0) = 1 - 0.36 = 0.64$.
**Step:** Sanity check: the single event $Z = 0$ already has probability $0.5$, and "at least one" must be at least that large. $0.64 \ge 0.5$.

---

:: id=binomial-pmf-17 kp=binomial-pmf d=1 section=binomial-pmf-sec5
? Which of these could be modeled as a Bernoulli variable?

I. Whether a single resistor drawn from a bin is out of tolerance.

II. The number of out-of-tolerance resistors in a sample of $20$.

III. The resistance of a drawn resistor, in ohms.

1. I only
2. II only
3. I and II only
4. III only
5. I and III only

**Correct:** 1

**Solution:**
**Step:** Recall that a Bernoulli variable models **one** trial whose outcome is a success or a failure.
**Step:** Statement I: one resistor, and it is either out of tolerance or not. This fits.
**Step:** Statement II: this counts over $20$ resistors, so it takes values $0, 1, \dots, 20$. It is a count of many trials, not a single success/failure. It does not fit.
**Step:** Statement III: a resistance is a measured quantity, not a success or failure. It does not fit.
**Step:** Only I qualifies, so the answer is option 1.

---

:: id=binomial-pmf-18 kp=binomial-pmf d=1 section=binomial-pmf-sec5
? Which of these could be modeled as a Bernoulli variable?

I. Whether the next email received is spam.

II. The number of emails received until the first spam message.

III. Whether a single coin toss lands heads.

1. I only
2. I and III only
3. II only
4. II and III only
5. I, II and III

**Correct:** 2

**Solution:**
**Step:** Recall that a Bernoulli variable models one trial with two outcomes, success or failure.
**Step:** Statement I: one email, spam or not. It fits.
**Step:** Statement II: the number of emails until the first spam can be $1, 2, 3, \dots$. It involves many trials and has many possible values, so it does not fit.
**Step:** Statement III: one toss, heads or not. It fits.
**Step:** I and III fit, so the answer is option 2.

---

:: id=binomial-pmf-19 kp=binomial-pmf d=2 section=binomial-pmf-sec5
? Which of these could be modeled as a Bernoulli variable?

I. Whether a die thrown once shows more than $4$.

II. The number of sixes in $5$ throws of a die.

III. Whether a student who guesses one three-option question gets it right.

1. I only
2. II only
3. I and III only
4. II and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** Recall that a Bernoulli variable models a single trial with a success/failure outcome.
**Step:** Statement I: one throw, and it either shows $5$ or $6$ (success) or it does not. It fits.
**Step:** Statement II: this is a count over $5$ throws, with values $0$ to $5$. It is built from several trials, so it is not Bernoulli (it is binomial).
**Step:** Statement III: one question, right or wrong. It fits.
**Step:** I and III fit, so the answer is option 3.

---

:: id=binomial-pmf-20 kp=binomial-pmf d=1 section=binomial-pmf-sec7
? Let $X \sim B(5, 0.5)$. Find $P(X = 1)$. Give an exact fraction.

**Answer:** \frac{5}{32}

**Solution:**
**Step:** Recall the binomial PMF. For $X \sim B(n, p)$,
$$P(X = x) = \binom{n}{x}\, p^{x}\, (1-p)^{n-x},$$
where $n$ is the number of trials, $p$ the success probability and $\binom{n}{x}$ counts the ways to choose which $x$ trials succeed.
**Step:** Here $n = 5$, $p = 0.5$ and $x = 1$, so $P(X = 1) = \dbinom{5}{1}\, 0.5^{1}\, 0.5^{4}$.
**Step:** $\dbinom{5}{1} = 5$ and $0.5^1 \cdot 0.5^4 = 0.5^5 = \dfrac{1}{32}$, so $P(X = 1) = \dfrac{5}{32}$.

---

:: id=binomial-pmf-21 kp=binomial-pmf d=1 section=binomial-pmf-sec7
? Let $X \sim B(5, 0.4)$. Find $P(X = 2)$.

**Answer:** 0.3456

**Solution:**
**Step:** Recall the binomial PMF. For $X \sim B(n, p)$,
$$P(X = x) = \binom{n}{x}\, p^{x}\, (1-p)^{n-x}.$$
**Step:** Here $n = 5$, $p = 0.4$, $1 - p = 0.6$ and $x = 2$, so $P(X = 2) = \dbinom{5}{2}\, 0.4^{2}\, 0.6^{3}$.
**Step:** $\dbinom{5}{2} = 10$, $0.4^2 = 0.16$ and $0.6^3 = 0.216$.
**Step:** $P(X = 2) = 10 \times 0.16 \times 0.216 = 0.3456$.

---

:: id=binomial-pmf-22 kp=binomial-pmf d=1 section=binomial-pmf-sec7
? Let $X \sim B(6, 0.3)$. Find $P(X = 0)$, to $4$ decimal places.

**Answer:** 0.1176
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall the binomial PMF. For $X \sim B(n, p)$,
$$P(X = x) = \binom{n}{x}\, p^{x}\, (1-p)^{n-x}.$$
**Step:** With $n = 6$, $p = 0.3$ and $x = 0$ this is $\dbinom{6}{0}\, 0.3^{0}\, 0.7^{6}$.
**Step:** $\dbinom{6}{0} = 1$ and $0.3^0 = 1$, so the formula reduces to "all six trials fail": $0.7^{6} = 0.117649 \approx 0.1176$.

---

:: id=binomial-pmf-23 kp=binomial-pmf d=2 section=binomial-pmf-sec9
? A fair coin is tossed $6$ times. Find the probability of exactly $4$ heads, to $4$ decimal places.

**Answer:** 0.2344
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall the binomial PMF. For $X \sim B(n, p)$, $P(X = x) = \dbinom{n}{x} p^x (1-p)^{n-x}$. Use it when there are a fixed number of independent trials, each with the same success probability.
**Step:** Let $X$ be the number of heads. There are $n = 6$ independent tosses and $p = 0.5$, so $X \sim B(6, 0.5)$. We want $x = 4$.
**Step:** $P(X = 4) = \dbinom{6}{4}\, 0.5^{4}\, 0.5^{2} = 15 \times 0.5^{6} = \dfrac{15}{64}$.
**Step:** $\dfrac{15}{64} = 0.234375 \approx 0.2344$.

---

:: id=binomial-pmf-24 kp=binomial-pmf d=2 section=binomial-pmf-sec9
? $80\%$ of boards pass a functional test. Six boards are tested. What is the probability that exactly $5$ pass? Round to $3$ decimal places.

**Answer:** 0.393
**Tolerance:** 0.0005

**Solution:**
**Step:** Recall the binomial PMF. For $X \sim B(n, p)$, $P(X = x) = \dbinom{n}{x} p^x (1-p)^{n-x}$, where $X$ counts successes in $n$ independent trials.
**Step:** Let $X$ be the number of boards that pass. There are $n = 6$ boards and $p = 0.8$, so $X \sim B(6, 0.8)$. We want $x = 5$.
**Step:** $P(X = 5) = \dbinom{6}{5}\, 0.8^{5}\, 0.2^{1} = 6 \times 0.32768 \times 0.2$.
**Step:** $6 \times 0.32768 \times 0.2 = 0.393216 \approx 0.393$.

---

:: id=binomial-pmf-25 kp=binomial-pmf d=2 section=binomial-pmf-sec9
? A fair die is rolled $6$ times. What is the probability that exactly $2$ of the rolls show a $5$ or a $6$? Round to $3$ decimal places.

**Answer:** 0.329
**Tolerance:** 0.0005

**Solution:**
**Step:** Recall the binomial PMF. For $X \sim B(n, p)$, $P(X = x) = \dbinom{n}{x} p^x (1-p)^{n-x}$. Before using it we must find $p$, the probability of success on one trial.
**Step:** On one roll a success is a $5$ or $6$, so $p = \dfrac26 = \dfrac13$. There are $n = 6$ rolls, so $X \sim B\left(6, \tfrac13\right)$ and we want $x = 2$.
**Step:** $P(X = 2) = \dbinom{6}{2}\left(\dfrac13\right)^{2}\left(\dfrac23\right)^{4} = 15 \times \dfrac19 \times \dfrac{16}{81}$.
**Step:** This is $\dfrac{240}{729} \approx 0.329$.

---

:: id=binomial-pmf-26 kp=binomial-pmf d=3 section=binomial-pmf-sec9
? Each of $8$ packets is lost independently with probability $0.1$. What is the probability that exactly $2$ are lost? Round to $3$ decimal places.

**Answer:** 0.149
**Tolerance:** 0.0005

**Solution:**
**Step:** Recall the binomial PMF. For $X \sim B(n, p)$, $P(X = x) = \dbinom{n}{x} p^x (1-p)^{n-x}$, where a "success" is whatever outcome we are counting.
**Step:** We count losses, so a loss is the success: $p = 0.1$. With $n = 8$ packets, $X \sim B(8, 0.1)$, and we want $x = 2$.
**Step:** $P(X = 2) = \dbinom{8}{2}\, 0.1^{2}\, 0.9^{6}$. Here $\dbinom{8}{2} = 28$, $0.1^2 = 0.01$ and $0.9^6 = 0.531441$.
**Step:** $28 \times 0.01 \times 0.531441 \approx 0.14880$, so $P(X = 2) \approx 0.149$.
**Step:** The mean number of losses is $np = 0.8$, so having $2$ losses (a bit above the mean) with probability about $0.15$ is plausible.

---

:: id=binomial-pmf-27 kp=binomial-pmf d=3 section=binomial-pmf-sec7
? Let $X \sim B(10, 0.35)$. Find $P(X = 4)$, to $4$ decimal places.

**Answer:** 0.2377
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall the binomial PMF. For $X \sim B(n, p)$, $P(X = x) = \dbinom{n}{x} p^x (1-p)^{n-x}$.
**Step:** Read off $n = 10$, $p = 0.35$, $1 - p = 0.65$ and $x = 4$. The exponents on $p$ and $1 - p$ must add to $n$: $4 + 6 = 10$.
**Step:** $P(X = 4) = \dbinom{10}{4}\, 0.35^{4}\, 0.65^{6}$, with $\dbinom{10}{4} = 210$, $0.35^4 \approx 0.0150063$ and $0.65^6 \approx 0.0754189$.
**Step:** $210 \times 0.0150063 \times 0.0754189 \approx 0.2377$.
**Step:** Check: the mean is $np = 3.5$, close to $4$, so a probability near $0.24$ is believable.

---

:: id=binomial-pmf-28 kp=binomial-pmf d=3 section=binomial-pmf-sec9
? $90\%$ of units pass a final test. Seven units are tested. What is the probability that all seven pass? Round to $4$ decimal places.

**Answer:** 0.4783
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall the binomial PMF. For $X \sim B(n, p)$, $P(X = x) = \dbinom{n}{x} p^x (1-p)^{n-x}$.
**Step:** Let $X$ be the number of units that pass: $n = 7$, $p = 0.9$, so $X \sim B(7, 0.9)$. "All seven pass" means $x = 7$.
**Step:** $P(X = 7) = \dbinom{7}{7}\, 0.9^{7}\, 0.1^{0}$. Both $\dbinom{7}{7}$ and $0.1^0$ equal $1$, so only $0.9^7$ is left.
**Step:** $0.9^7 = 0.4782969 \approx 0.4783$.
**Step:** This matches the idea of independent trials: with no arrangement to count, "all succeed" is just $p$ multiplied by itself $n$ times.

---

:: id=binomial-pmf-29 kp=binomial-pmf d=1 section=binomial-pmf-sec8
? Which of these could be modeled as a binomial random variable?

I. The number of heads in $25$ tosses of a fair coin.

II. The heights of $12$ randomly chosen people.

III. The number of defective chips in a sample of $40$, if each chip is defective independently with probability $0.03$.

1. I only
2. I and III only
3. II only
4. II and III only
5. I, II and III

**Correct:** 2

**Solution:**
**Step:** Recall that a binomial variable counts successes in a **fixed number** of independent trials, each with two outcomes and the same success probability $p$.
**Step:** Statement I: $25$ independent tosses, each heads with $p = 0.5$. It fits.
**Step:** Statement II: heights are measurements, not counts of successes. It does not fit.
**Step:** Statement III: $40$ independent chips, each defective with $p = 0.03$. It fits.
**Step:** I and III fit, so the answer is option 2.

---

:: id=binomial-pmf-30 kp=binomial-pmf d=2 section=binomial-pmf-sec8
? Which of these could be modeled as a binomial random variable?

I. The number of calls an exchange receives in an hour, with no upper limit.

II. The number of correct answers when a student guesses on $15$ five-option questions.

III. The number of rolls of a die needed to get the first $6$.

1. I only
2. II only
3. III only
4. I and II only
5. II and III only

**Correct:** 2

**Solution:**
**Step:** Recall that a binomial variable needs a fixed number $n$ of independent trials with the same success probability $p$.
**Step:** Statement I has no fixed number of trials and no upper limit. It does not fit.
**Step:** Statement II has $n = 15$ independent guesses, each correct with $p = 0.2$. It fits.
**Step:** Statement III keeps rolling until the first $6$, so the number of trials is not fixed. It does not fit.
**Step:** Only II fits, so the answer is option 2.

---

:: id=binomial-pmf-31 kp=binomial-pmf d=2 section=binomial-pmf-sec8
? Which of these could be modeled as a binomial random variable?

I. The number of defective bolts in a box of $50$, if each bolt is defective independently with probability $0.04$.

II. The number of defective bolts in a box of $50$, if a defective bolt makes the next one more likely to be defective.

III. The diameters of $50$ bolts.

1. I only
2. II only
3. I and II only
4. I and III only
5. I, II and III

**Correct:** 1

**Solution:**
**Step:** Recall the conditions for a binomial variable: a fixed number $n$ of trials, two outcomes each, the **same** $p$ every time, and independence between trials.
**Step:** Statement I meets all of them: $n = 50$ and $p = 0.04$.
**Step:** Statement II fails independence, because one bolt changes the chance for the next. The success probability is not the same for every trial, so it is not binomial.
**Step:** Statement III is about measurements, not successes and failures. It does not fit.
**Step:** Only I fits, so the answer is option 1.

---

:: id=binomial-pmf-32 kp=binomial-pmf d=4 section=binomial-pmf-sec9
? A card is drawn from a standard deck, noted and put back. This is done $10$ times. What is the probability that exactly $3$ of the draws are face cards (jack, queen or king)? Round to $3$ decimal places.

**Answer:** 0.235
**Tolerance:** 0.0005

**Solution:**
**Step:** Recall the binomial PMF. For $X \sim B(n, p)$, $P(X = x) = \dbinom{n}{x} p^x (1-p)^{n-x}$. Putting the card back keeps $p$ the same on every draw and makes the draws independent, so a binomial model is valid.
**Step:** There are $12$ face cards in $52$, so $p = \dfrac{12}{52} = \dfrac{3}{13} \approx 0.2308$ and $1 - p = \dfrac{10}{13}$. With $n = 10$ draws, $X \sim B\left(10, \tfrac{3}{13}\right)$ and we want $x = 3$.
**Step:** $P(X = 3) = \dbinom{10}{3}\left(\dfrac{3}{13}\right)^{3}\left(\dfrac{10}{13}\right)^{7}$ with $\dbinom{10}{3} = 120$.
**Step:** $\left(\tfrac{3}{13}\right)^3 \approx 0.012291$ and $\left(\tfrac{10}{13}\right)^7 \approx 0.159370$, so $P(X = 3) \approx 120 \times 0.012291 \times 0.159370 \approx 0.2350$.
**Step:** Check: the mean number of face cards is $np \approx 2.3$, so $3$ is close to it and a probability near $0.23$ makes sense.

---

:: id=binomial-pmf-33 kp=binomial-pmf d=4 section=binomial-pmf-sec9
? A fair die is rolled $9$ times. What is the probability that exactly $4$ of the rolls show a prime number? Round to $4$ decimal places.

**Answer:** 0.2461
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall the binomial PMF. For $X \sim B(n, p)$, $P(X = x) = \dbinom{n}{x} p^x (1-p)^{n-x}$. We need $n$, $p$ and $x$.
**Step:** A success is a prime. The primes on a die are $2$, $3$ and $5$ ($1$ is not prime), so $p = \dfrac36 = \dfrac12$. There are $n = 9$ rolls, so $X \sim B\left(9, \tfrac12\right)$ and $x = 4$.
**Step:** With $p = \tfrac12$ the two powers combine: $P(X = 4) = \dbinom{9}{4}\left(\tfrac12\right)^{4}\left(\tfrac12\right)^{5} = \dfrac{\dbinom{9}{4}}{2^{9}}$.
**Step:** $\dbinom{9}{4} = 126$ and $2^9 = 512$, so $P(X = 4) = \dfrac{126}{512} \approx 0.2461$.
**Step:** Sanity check: the mean is $4.5$, so $x = 4$ lies right next to the peak of the distribution.

---

:: id=binomial-pmf-34 kp=binomial-pmf d=5 section=binomial-pmf-sec9
? A unit is accepted only if both of its independent components work. The components work with probabilities $0.9$ and $0.8$. Seven units are built independently. What is the probability that exactly $5$ are accepted? Round to $4$ decimal places.

**Answer:** 0.3186
**Tolerance:** 0.00005

**Solution:**
**Step:** There are two layers. First one unit is a Bernoulli trial (accepted or not), and then the seven units form a binomial count. Recall the binomial PMF, $P(X = x) = \dbinom{n}{x} p^x (1-p)^{n-x}$, which needs the acceptance probability $p$ of **one** unit.
**Step:** One unit is accepted when both components work. By the multiplication rule for independent events, $p = 0.9 \times 0.8 = 0.72$.
**Step:** The seven units are independent trials with the same $p$, so the number accepted is $X \sim B(7, 0.72)$ and we want $x = 5$.
**Step:** $P(X = 5) = \dbinom{7}{5}\, 0.72^{5}\, 0.28^{2}$ with $\dbinom{7}{5} = 21$, $0.72^5 \approx 0.193492$ and $0.28^2 = 0.0784$.
**Step:** $21 \times 0.193492 \times 0.0784 \approx 0.3186$.
**Step:** Sanity check: the mean number accepted is $7 \times 0.72 = 5.04$, so $x = 5$ sits at the centre and a probability around $0.32$ is reasonable.

---

:: id=binomial-pmf-35 kp=binomial-pmf d=2 section=binomial-pmf-sec7
? Let $X \sim B(6, 0.3)$. Fill in the working for $P(X = 2)$.

**Template:** $P(X = 2) = \dbinom{\blank{6}}{\blank{2}}\,(\blank{0.3})^{\blank{2}}\,(\blank{0.7})^{\blank{4}}$

**Solution:**
**Step:** Recall the binomial PMF. For $X \sim B(n, p)$,
$$P(X = x) = \binom{n}{x}\, p^{x}\, (1-p)^{n-x}.$$
**Step:** The top of the binomial coefficient is the number of trials, $n = 6$, and the bottom is the number of successes we want, $x = 2$.
**Step:** The success probability is $p = 0.3$, raised to the number of successes, $2$.
**Step:** The failure probability is $1 - p = 0.7$, raised to the number of failures, $n - x = 6 - 2 = 4$. The two exponents $2$ and $4$ add to $6$.

---

:: id=binomial-pmf-36 kp=binomial-pmf d=3 section=binomial-pmf-sec7
? A fair die is rolled $7$ times and a success is a $5$ or a $6$. Let $X$ be the number of successes. Fill in the working for $P(X = 3)$.

**Template:** $P(X = 3) = \dbinom{\blank{7}}{\blank{3}}\left(\blank{\frac{1}{3}}\right)^{\blank{3}}\left(\blank{\frac{2}{3}}\right)^{\blank{4}}$

**Solution:**
**Step:** Recall the binomial PMF. For $X \sim B(n, p)$,
$$P(X = x) = \binom{n}{x}\, p^{x}\, (1-p)^{n-x}.$$
**Step:** There are $7$ rolls, so $n = 7$, and we want $x = 3$ successes. These go in the binomial coefficient $\dbinom{7}{3}$.
**Step:** A success is a $5$ or a $6$, so $p = \dfrac26 = \dfrac13$, and the success factor is $\left(\tfrac13\right)^3$.
**Step:** The failure probability is $1 - \dfrac13 = \dfrac23$, and there are $7 - 3 = 4$ failures, so the failure factor is $\left(\tfrac23\right)^4$.

---

:: id=binomial-pmf-37 kp=binomial-pmf d=2 section=binomial-pmf-sec7
? The PMF of $X \sim B(3, 0.5)$ is plotted below. The points at $x = 0$ and $x = 3$ are drawn. Add the points for $x = 1$ and $x = 2$.

**Plot:** x 0 to 4 step 1 "x"; y 0 to 0.5 step 0.125 "f(x)"; given (0,0.125) (3,0.125)
**Answer:** (1,0.375) (2,0.375)

**Solution:**
**Step:** Recall the binomial PMF. For $X \sim B(n, p)$,
$$f(x) = \binom{n}{x}\, p^{x}\, (1-p)^{n-x}.$$
**Step:** With $n = 3$ and $p = 0.5$ every term has the factor $0.5^3 = \dfrac18 = 0.125$, so $f(x) = \dbinom{3}{x} \times 0.125$. The drawn points agree: $f(0) = f(3) = 1 \times 0.125$.
**Step:** For $x = 1$ and $x = 2$ the coefficient is $\dbinom{3}{1} = \dbinom{3}{2} = 3$, so $f(1) = f(2) = 3 \times 0.125 = 0.375$.
**Step:** Place the two points at height $0.375$. The check is that the four heights add to $0.125 + 0.375 + 0.375 + 0.125 = 1$.

---

:: id=binomial-pmf-38 kp=binomial-pmf d=3 section=binomial-pmf-sec7
? The PMF of $X \sim B(4, 0.5)$ is plotted below. The points at $x = 0$, $x = 2$ and $x = 4$ are drawn. Add the points for $x = 1$ and $x = 3$.

**Plot:** x 0 to 5 step 1 "x"; y 0 to 0.5 step 0.0625 "f(x)"; given (0,0.0625) (2,0.375) (4,0.0625)
**Answer:** (1,0.25) (3,0.25)

**Solution:**
**Step:** Recall the binomial PMF. For $X \sim B(n, p)$,
$$f(x) = \binom{n}{x}\, p^{x}\, (1-p)^{n-x}.$$
**Step:** With $n = 4$ and $p = 0.5$ every term has the factor $0.5^4 = \dfrac{1}{16} = 0.0625$, so $f(x) = \dbinom{4}{x} \times 0.0625$. The drawn points agree: $f(0) = 1 \times 0.0625$ and $f(2) = 6 \times 0.0625 = 0.375$.
**Step:** For $x = 1$ and $x = 3$ the coefficient is $\dbinom{4}{1} = \dbinom{4}{3} = 4$, so $f(1) = f(3) = 4 \times 0.0625 = 0.25$.
**Step:** Place the two points at height $0.25$. The PMF is symmetric because $p = 0.5$, and the five heights add to $0.0625 + 0.25 + 0.375 + 0.25 + 0.0625 = 1$.

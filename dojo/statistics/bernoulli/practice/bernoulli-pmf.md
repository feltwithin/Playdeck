:: id=binomial-pmf-01 kp=bernoulli-pmf d=1 section=bernoulli-pmf-sec1
? Let $X \sim \text{Bernoulli}(0.8)$. Find $P(X = 1)$.

**Answer:** 0.8

**Solution:**
**Step:** Recall the Bernoulli distribution. A single trial that succeeds with probability $p$ has the PMF
$$f(1) = p, \qquad f(0) = 1 - p.$$
**Step:** Here $p = 0.8$, which is the probability of the outcome $X = 1$ (the success).
**Step:** The question asks for $X = 1$, so $P(X = 1) = f(1) = p = 0.8$.

---

:: id=bernoulli-pmf-01 kp=bernoulli-pmf d=1 section=bernoulli-pmf-sec1
? Let $X \sim \text{Bernoulli}(0.45)$. Find $P(X = 1)$.

**Answer:** 0.45

**Solution:**
**Step:** Recall the Bernoulli PMF. A single trial with success probability $p$ has $f(1) = p$ and $f(0) = 1 - p$.
**Step:** The parameter written in $\text{Bernoulli}(0.45)$ is the success probability, so $p = 0.45$.
**Step:** The value $X = 1$ is the success, so $P(X = 1) = p = 0.45$. No arithmetic is needed: the answer is the parameter itself.

---

:: id=bernoulli-pmf-02 kp=bernoulli-pmf d=1 section=bernoulli-pmf-sec1
? A relief valve opens on demand with probability $0.97$. Let $X = 1$ if the valve opens and $X = 0$ if it sticks. Find $P(X = 1)$.

**Answer:** 0.97

**Solution:**
**Step:** Recall that a Bernoulli variable has $P(X = 1) = p$, where $p$ is the probability of the outcome coded as $1$.
**Step:** Opening is coded as $X = 1$ and has probability $0.97$, so $X \sim \text{Bernoulli}(0.97)$.
**Step:** The question asks for $X = 1$, so $P(X = 1) = 0.97$.

---

:: id=bernoulli-pmf-03 kp=bernoulli-pmf d=2 section=bernoulli-pmf-sec1
? A smoke detector gives a false alarm on a given day with probability $\dfrac{1}{20}$. Let $X = 1$ if it gives a false alarm today and $X = 0$ if not. Find $P(X = 1)$ as a decimal.

**Answer:** 0.05

**Solution:**
**Step:** Recall that for $X \sim \text{Bernoulli}(p)$, $P(X = 1) = p$. Here the "success" is the false alarm, because that is the outcome coded as $1$. A success need not be a good outcome.
**Step:** The false-alarm probability is $p = \dfrac{1}{20}$, so $X \sim \text{Bernoulli}\left(\tfrac{1}{20}\right)$.
**Step:** As a decimal, $P(X = 1) = \dfrac{1}{20} = 0.05$.

---

:: id=binomial-pmf-02 kp=bernoulli-pmf d=1 section=bernoulli-pmf-sec2
? Let $X \sim \text{Bernoulli}(0.15)$. Find $P(X = 0)$.

**Answer:** 0.85

**Solution:**
**Step:** Recall the Bernoulli distribution. A single trial that succeeds with probability $p$ has the PMF
$$f(1) = p, \qquad f(0) = 1 - p.$$
**Step:** The question asks for $X = 0$, the failure, so we need $1 - p$. Success and failure are the only two outcomes, so their probabilities add to $1$.
**Step:** With $p = 0.15$, $P(X = 0) = 1 - 0.15 = 0.85$.

---

:: id=binomial-pmf-03 kp=bernoulli-pmf d=1 section=bernoulli-pmf-sec2
? A sensor passes its self-test with probability $0.92$. Let $X = 1$ if it passes and $X = 0$ if it fails. Find $P(X = 0)$.

**Answer:** 0.08

**Solution:**
**Step:** Recall that for a Bernoulli variable with success probability $p$, the PMF is $f(1) = p$ and $f(0) = 1 - p$.
**Step:** Passing is coded as $X = 1$, so the success probability is $p = 0.92$ and $X \sim \text{Bernoulli}(0.92)$.
**Step:** The question asks for the failure, $X = 0$: $P(X = 0) = 1 - 0.92 = 0.08$.

---

:: id=binomial-pmf-04 kp=bernoulli-pmf d=1 section=bernoulli-pmf-sec2
? Let $X \sim \text{Bernoulli}(0.46)$. Find $P(X = 0)$.

**Answer:** 0.54

**Solution:**
**Step:** Recall that a Bernoulli variable has $P(X = 1) = p$ and $P(X = 0) = 1 - p$, and that the two add to $1$.
**Step:** We want the failure probability, so we take the success probability $p = 0.46$ away from $1$.
**Step:** $P(X = 0) = 1 - 0.46 = 0.54$.

---

:: id=bernoulli-pmf-04 kp=bernoulli-pmf d=1 section=bernoulli-pmf-sec2
? Let $X \sim \text{Bernoulli}(0.035)$. Find $P(X = 0)$.

**Answer:** 0.965

**Solution:**
**Step:** Recall that a Bernoulli variable has $P(X = 1) = p$ and $P(X = 0) = 1 - p$, because the two outcomes cover everything.
**Step:** The parameter is the success probability, $p = 0.035$, and $X = 0$ is the failure.
**Step:** $P(X = 0) = 1 - 0.035 = 0.965$. A small $p$ gives a failure probability close to $1$, as we would expect.

---

:: id=binomial-pmf-08 kp=bernoulli-pmf d=2 section=bernoulli-pmf-sec3
? Let $X \sim \text{Bernoulli}(0.2)$ and $Y \sim \text{Bernoulli}(0.5)$ be independent. Find $P(X = 1 \cap Y = 1)$.

**Answer:** 0.1

**Solution:**
**Step:** Recall the multiplication rule for independent events: $P(A \cap B) = P(A)\,P(B)$. The events here are $X = 1$ and $Y = 1$.
**Step:** For a Bernoulli variable $P(X = 1) = p$, so $P(X = 1) = 0.2$ and $P(Y = 1) = 0.5$.
**Step:** Because $X$ and $Y$ are independent, $P(X = 1 \cap Y = 1) = 0.2 \times 0.5 = 0.1$.

---

:: id=binomial-pmf-09 kp=bernoulli-pmf d=2 section=bernoulli-pmf-sec3
? Let $X \sim \text{Bernoulli}(0.9)$ and $Y \sim \text{Bernoulli}(0.7)$ be independent. Find $P(X = 1 \cap Y = 0)$.

**Answer:** 0.27

**Solution:**
**Step:** Recall the multiplication rule for independent events, $P(A \cap B) = P(A)\,P(B)$, and the Bernoulli PMF $P(X = 1) = p$, $P(X = 0) = 1 - p$.
**Step:** The first event is a success of $X$: $P(X = 1) = 0.9$. The second is a **failure** of $Y$: $P(Y = 0) = 1 - 0.7 = 0.3$.
**Step:** Multiply: $P(X = 1 \cap Y = 0) = 0.9 \times 0.3 = 0.27$.

---

:: id=binomial-pmf-10 kp=bernoulli-pmf d=2 section=bernoulli-pmf-sec3
? Two independent relays work with probabilities $0.95$ and $0.8$. Let $X \sim \text{Bernoulli}(0.95)$ and $Y \sim \text{Bernoulli}(0.8)$ be their outcomes, with $1$ meaning "works". Find the probability that both relays work.

**Answer:** 0.76

**Solution:**
**Step:** Recall the multiplication rule for independent events, $P(A \cap B) = P(A)\,P(B)$. "Both work" is the event $X = 1 \cap Y = 1$.
**Step:** $P(X = 1) = 0.95$ and $P(Y = 1) = 0.8$, since the success probability of a Bernoulli variable is its parameter.
**Step:** Multiply, because the relays are independent: $0.95 \times 0.8 = 0.76$.

---

:: id=bernoulli-pmf-05 kp=bernoulli-pmf d=2 section=bernoulli-pmf-sec3
? Let $X \sim \text{Bernoulli}(0.4)$ and $Y \sim \text{Bernoulli}(0.25)$ be independent. Find $P(X = 0 \cap Y = 0)$.

**Answer:** 0.45

**Solution:**
**Step:** Recall the multiplication rule for independent events, $P(A \cap B) = P(A)\,P(B)$. Each event must first be turned into a single probability.
**Step:** Both events are failures, so each uses $1 - p$: $P(X = 0) = 1 - 0.4 = 0.6$ and $P(Y = 0) = 1 - 0.25 = 0.75$.
**Step:** The variables are independent, so multiply: $P(X = 0 \cap Y = 0) = 0.6 \times 0.75 = 0.45$.

---

:: id=bernoulli-pmf-06 kp=bernoulli-pmf d=3 section=bernoulli-pmf-sec3
? A drone has two motors that start independently, with probabilities $0.95$ and $0.9$. Let $X = 1$ if the first motor starts and $Y = 1$ if the second starts. Find the probability that the first motor starts but the second does not.

**Answer:** 0.095

**Solution:**
**Step:** Recall the multiplication rule for independent events, $P(A \cap B) = P(A)\,P(B)$. The motors start independently, so the rule applies.
**Step:** Model each motor as a Bernoulli trial: $X \sim \text{Bernoulli}(0.95)$ and $Y \sim \text{Bernoulli}(0.9)$. The event in words is $X = 1 \cap Y = 0$.
**Step:** The first event is a success, $P(X = 1) = 0.95$. The second is a failure, $P(Y = 0) = 1 - 0.9 = 0.1$.
**Step:** Multiply: $0.95 \times 0.1 = 0.095$. The answer is small because the second motor rarely fails.

---

:: id=binomial-pmf-14 kp=bernoulli-pmf d=4 section=bernoulli-pmf-sec3
? Let $X \sim \text{Bernoulli}(0.6)$, $Y \sim \text{Bernoulli}(0.5)$ and $Z \sim \text{Bernoulli}(0.2)$ be independent. Find $P(X = 1 \cap Y = 0 \cap Z = 1)$.

**Answer:** 0.06

**Solution:**
**Step:** Recall that for independent events the multiplication rule extends to any number of events: $P(A \cap B \cap C) = P(A)\,P(B)\,P(C)$.
**Step:** Read each event from its Bernoulli PMF. $X = 1$ has probability $0.6$. $Y = 0$ is a failure, so its probability is $1 - 0.5 = 0.5$. $Z = 1$ has probability $0.2$.
**Step:** Multiply the three: $0.6 \times 0.5 \times 0.2 = 0.06$.
**Step:** Sanity check: three probabilities below $1$ multiplied together must be smaller than each of them, and $0.06$ is smaller than $0.2$.

---

:: id=binomial-pmf-11 kp=bernoulli-pmf d=3 section=bernoulli-pmf-sec4
? Let $X \sim \text{Bernoulli}(0.25)$ and $Y \sim \text{Bernoulli}(0.4)$ be independent. Find $P(X = 1 \cup Y = 1)$.

**Answer:** 0.55

**Solution:**
**Step:** Recall the addition rule, $P(A \cup B) = P(A) + P(B) - P(A \cap B)$. We subtract the overlap because it is counted in both $P(A)$ and $P(B)$.
**Step:** The single probabilities are $P(X = 1) = 0.25$ and $P(Y = 1) = 0.4$.
**Step:** The variables are independent, so the overlap is $P(X = 1 \cap Y = 1) = 0.25 \times 0.4 = 0.1$.
**Step:** Combine: $P(X = 1 \cup Y = 1) = 0.25 + 0.4 - 0.1 = 0.55$.
**Step:** Check by the complement. "Neither is a $1$" has probability $0.75 \times 0.6 = 0.45$, and $1 - 0.45 = 0.55$.

---

:: id=binomial-pmf-12 kp=bernoulli-pmf d=3 section=bernoulli-pmf-sec4
? Let $X \sim \text{Bernoulli}(0.6)$ and $Y \sim \text{Bernoulli}(0.5)$ be independent. Find $P(X = 0 \cup Y = 1)$.

**Answer:** 0.7

**Solution:**
**Step:** Recall the addition rule, $P(A \cup B) = P(A) + P(B) - P(A \cap B)$, and for independent events $P(A \cap B) = P(A)\,P(B)$.
**Step:** The first event is a failure of $X$: $P(X = 0) = 1 - 0.6 = 0.4$. The second is a success of $Y$: $P(Y = 1) = 0.5$.
**Step:** The overlap is $P(X = 0 \cap Y = 1) = 0.4 \times 0.5 = 0.2$.
**Step:** So $P(X = 0 \cup Y = 1) = 0.4 + 0.5 - 0.2 = 0.7$.
**Step:** Check with the complement: the union fails only when $X = 1$ and $Y = 0$, which has probability $0.6 \times 0.5 = 0.3$, and $1 - 0.3 = 0.7$.

---

:: id=binomial-pmf-13 kp=bernoulli-pmf d=3 section=bernoulli-pmf-sec4
? Two independent sensors fail with probabilities $0.1$ and $0.2$. Let $X \sim \text{Bernoulli}(0.1)$ and $Y \sim \text{Bernoulli}(0.2)$, with $1$ meaning "fails". Find the probability that at least one of them fails.

**Answer:** 0.28

**Solution:**
**Step:** Recall the addition rule, $P(A \cup B) = P(A) + P(B) - P(A \cap B)$. "At least one fails" is the union $X = 1 \cup Y = 1$.
**Step:** The single probabilities are $P(X = 1) = 0.1$ and $P(Y = 1) = 0.2$.
**Step:** Independence gives the overlap: $P(X = 1 \cap Y = 1) = 0.1 \times 0.2 = 0.02$.
**Step:** $P(\text{at least one fails}) = 0.1 + 0.2 - 0.02 = 0.28$.
**Step:** Check: both working has probability $0.9 \times 0.8 = 0.72$, and $1 - 0.72 = 0.28$.

---

:: id=bernoulli-pmf-07 kp=bernoulli-pmf d=3 section=bernoulli-pmf-sec4
? Let $X \sim \text{Bernoulli}(0.35)$ and $Y \sim \text{Bernoulli}(0.8)$ be independent. Find $P(X = 0 \cup Y = 1)$.

**Answer:** 0.93

**Solution:**
**Step:** Recall the addition rule, $P(A \cup B) = P(A) + P(B) - P(A \cap B)$. The overlap is subtracted because adding the two single probabilities counts it twice.
**Step:** The first event is a failure of $X$, so $P(X = 0) = 1 - 0.35 = 0.65$. The second is a success of $Y$, so $P(Y = 1) = 0.8$.
**Step:** The variables are independent, so the overlap is $P(X = 0 \cap Y = 1) = 0.65 \times 0.8 = 0.52$.
**Step:** Combine: $P(X = 0 \cup Y = 1) = 0.65 + 0.8 - 0.52 = 0.93$.
**Step:** Check with the complement: the union misses only $X = 1 \cap Y = 0$, with probability $0.35 \times 0.2 = 0.07$, and $1 - 0.07 = 0.93$.

---

:: id=binomial-pmf-15 kp=bernoulli-pmf d=4 section=bernoulli-pmf-sec4
? Let $X \sim \text{Bernoulli}(0.3)$ and $Y \sim \text{Bernoulli}(0.6)$ be independent. Find the probability that **exactly one** of $X$ and $Y$ equals $1$.

**Answer:** 0.54

**Solution:**
**Step:** Recall the multiplication rule for independent events, $P(A \cap B) = P(A)\,P(B)$, and the addition rule for events that cannot happen together, $P(A \cup B) = P(A) + P(B)$.
**Step:** Exactly one of them is $1$ in two separate ways: ($X = 1$ and $Y = 0$) or ($X = 0$ and $Y = 1$). These ways exclude each other, so we can add their probabilities.
**Step:** First way: $P(X = 1)\,P(Y = 0) = 0.3 \times 0.4 = 0.12$.
**Step:** Second way: $P(X = 0)\,P(Y = 1) = 0.7 \times 0.6 = 0.42$.
**Step:** Add: $0.12 + 0.42 = 0.54$.

---

:: id=binomial-pmf-16 kp=bernoulli-pmf d=5 section=bernoulli-pmf-sec4
? Let $X \sim \text{Bernoulli}(0.9)$, $Y \sim \text{Bernoulli}(0.8)$ and $Z \sim \text{Bernoulli}(0.5)$ be independent. Find the probability that **at least one** of them equals $0$.

**Answer:** 0.64

**Solution:**
**Step:** Recall the complement rule, $P(A) = 1 - P(A')$, and the multiplication rule for independent events. "At least one is $0$" has many cases (one, two or three zeros), so it is easier to find the opposite.
**Step:** The opposite of "at least one is $0$" is "none is $0$", i.e. all three equal $1$: the event $X = 1 \cap Y = 1 \cap Z = 1$.
**Step:** By independence its probability is $0.9 \times 0.8 \times 0.5$. First $0.9 \times 0.8 = 0.72$, and then $0.72 \times 0.5 = 0.36$.
**Step:** Subtract from $1$: $P(\text{at least one is } 0) = 1 - 0.36 = 0.64$.
**Step:** Sanity check: the single event $Z = 0$ already has probability $0.5$, and "at least one" must be at least that large. $0.64 \ge 0.5$.

:: id=geometric-pmf-01 kp=geometric-pmf d=1 section=geometric-pmf-sec1
? Given $X \sim \text{Geom}(0.25)$, compute $P(X = 4)$. Round to $4$ decimal places.

**Answer:** 0.1055
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall the geometric PMF. If $X$ is the trial of the first success and each trial succeeds with probability $p$, then
$$f(x) = (1-p)^{x-1}\,p, \qquad x = 1, 2, 3, \dots$$
**Step:** Here $p = 0.25$, so $1 - p = 0.75$ and $f(x) = 0.75^{\,x-1}\times 0.25$.
**Step:** For $x = 4$ there are three failures and then a success: $P(X = 4) = 0.75^{3}\times 0.25 = 0.421875 \times 0.25 = 0.10546875 \approx 0.1055$.

---

:: id=geometric-pmf-02 kp=geometric-pmf d=1 section=geometric-pmf-sec1
? Given $X \sim \text{Geom}\left(\dfrac15\right)$, compute $P(X = 3)$. Give an exact fraction.

**Answer:** \frac{16}{125}

**Solution:**
**Step:** Recall that for $X \sim \text{Geom}(p)$ the PMF is $f(x) = (1-p)^{x-1}p$, which is $x - 1$ failures followed by one success.
**Step:** Here $p = \tfrac15$ and $1 - p = \tfrac45$. For $x = 3$ the exponent of the failure factor is $x - 1 = 2$.
**Step:** $P(X = 3) = \left(\tfrac45\right)^{2}\cdot\tfrac15 = \tfrac{16}{25}\cdot\tfrac15 = \tfrac{16}{125}$.

---

:: id=geometric-pmf-03 kp=geometric-pmf d=1 section=geometric-pmf-sec1
? Given $X \sim \text{Geom}(0.4)$, compute $P(X = 2)$.

**Answer:** 0.24

**Solution:**
**Step:** Recall that for $X \sim \text{Geom}(p)$, $f(x) = (1-p)^{x-1}p$: the first $x - 1$ trials fail and trial $x$ succeeds.
**Step:** With $p = 0.4$ we have $1 - p = 0.6$. For $x = 2$ there is exactly one failure before the success.
**Step:** $P(X = 2) = 0.6^{1}\times 0.4 = 0.24$.

---

:: id=geometric-pmf-04 kp=geometric-pmf d=1 section=geometric-pmf-sec5
? Which of these random variables follow a geometric distribution?

I. The number of resistors tested until the first faulty one is found.

II. The number of heads in $6$ tosses of a coin.

III. The number of tosses of a coin until the first head.

1. I only
2. II only
3. I and III only
4. II and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** Recall that a geometric variable counts the independent trials needed to get the first success, with the same success probability on every trial.
**Step:** Statement I: each resistor is a trial and we count resistors until the first fault. This fits.
**Step:** Statement II: the number of tosses is fixed at $6$ and we count the heads. That is a binomial count, not a waiting time, so it does not fit.
**Step:** Statement III: each toss is a trial and we count tosses until the first head. This fits. So the answer is I and III only, option 3.

---

:: id=geometric-pmf-05 kp=geometric-pmf d=1 section=geometric-pmf-sec1
? Given $X \sim \text{Geom}\left(\dfrac13\right)$, compute $P(X = 5)$. Round to $4$ decimal places.

**Answer:** 0.0658
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall the geometric PMF $f(x) = (1-p)^{x-1}p$, where $x - 1$ failures come before the first success.
**Step:** With $p = \tfrac13$ we have $1 - p = \tfrac23$, and for $x = 5$ there are four failures: $f(5) = \left(\tfrac23\right)^{4}\cdot\tfrac13$.
**Step:** $\left(\tfrac23\right)^4 = \tfrac{16}{81}$, so $P(X = 5) = \tfrac{16}{81}\cdot\tfrac13 = \tfrac{16}{243} \approx 0.0658$.

---

:: id=geometric-pmf-06 kp=geometric-pmf d=1 section=geometric-pmf-sec2
? Given $X \sim \text{Geom}(0.3)$, compute $P(X \le 3)$.

**Answer:** 0.657

**Solution:**
**Step:** Recall the geometric PMF $f(x) = (1-p)^{x-1}p$. Since $X$ starts at $1$, the event $X \le 3$ contains exactly the values $1, 2, 3$, and these cannot happen together, so $P(X \le 3) = f(1) + f(2) + f(3)$.
**Step:** With $p = 0.3$ and $1 - p = 0.7$: $f(1) = 0.3$, $f(2) = 0.7 \times 0.3 = 0.21$ and $f(3) = 0.7^2\times 0.3 = 0.147$.
**Step:** Add: $0.3 + 0.21 + 0.147 = 0.657$.

---

:: id=geometric-pmf-07 kp=geometric-pmf d=1 section=geometric-pmf-sec2
? Given $X \sim \text{Geom}\left(\dfrac13\right)$, compute $P(X < 3)$. Give an exact fraction.

**Answer:** \frac{5}{9}

**Solution:**
**Step:** Recall $f(x) = (1-p)^{x-1}p$ for $x = 1, 2, 3, \dots$. "Less than $3$" leaves out $3$, so $X \in \{1, 2\}$ and $P(X < 3) = f(1) + f(2)$.
**Step:** With $p = \tfrac13$ and $1 - p = \tfrac23$: $f(1) = \tfrac13$ and $f(2) = \tfrac23\cdot\tfrac13 = \tfrac29$.
**Step:** Add with a common denominator: $\tfrac39 + \tfrac29 = \tfrac59$.

---

:: id=geometric-pmf-08 kp=geometric-pmf d=2 section=geometric-pmf-sec6
? Each reading from a sensor is flagged with probability $0.08$, independently. What is the probability that the first flagged reading is the 4th one? Round to $4$ decimal places.

**Answer:** 0.0623
**Tolerance:** 0.00005

**Solution:**
**Step:** The model is a geometric variable. If $X$ is the number of readings until the first flag and each reading is flagged with probability $p$, then $X \sim \text{Geom}(p)$ with $f(x) = (1-p)^{x-1}p$.
**Step:** Here $p = 0.08$ and $1 - p = 0.92$. We want $P(X = 4)$: three unflagged readings, then a flagged one.
**Step:** $P(X = 4) = 0.92^{3}\times 0.08 = 0.778688 \times 0.08 = 0.06229504 \approx 0.0623$.

---

:: id=geometric-pmf-09 kp=geometric-pmf d=2 section=geometric-pmf-sec7
? A connector fails on each insertion cycle with probability $0.12$, independently. What is the probability that the first failure happens within the first $4$ cycles? Round to $4$ decimal places.

**Answer:** 0.4003
**Tolerance:** 0.00005

**Solution:**
**Step:** Let $X$ be the cycle of the first failure, so $X \sim \text{Geom}(0.12)$ with $f(x) = 0.88^{\,x-1}\times 0.12$. "Within the first $4$ cycles" means $X \le 4$, which is the values $1, 2, 3, 4$.
**Step:** Add the four terms: $f(1) = 0.12$, $f(2) = 0.1056$, $f(3) = 0.092928$, $f(4) = 0.08177664$.
**Step:** The sum is $0.12 + 0.1056 + 0.092928 + 0.08177664 = 0.40030464 \approx 0.4003$.

---

:: id=geometric-pmf-10 kp=geometric-pmf d=2 section=geometric-pmf-sec5
? Which of these random variables follow a geometric distribution?

I. The number of packets sent until the first one is lost.

II. The number of customers asked until the first one agrees to a survey.

III. The number of lost packets among $40$ sent.

1. I only
2. I and II only
3. I and III only
4. II and III only
5. I, II and III

**Correct:** 2

**Solution:**
**Step:** Recall that a geometric variable is the number of independent trials up to and including the first success. We need a repeated trial with one success probability and a count that stops at the first success.
**Step:** Statement I counts packets until the first loss: a waiting time, so it fits.
**Step:** Statement II counts customers until the first agreement: also a waiting time, so it fits.
**Step:** Statement III counts losses among a fixed $40$ packets, which is a binomial count, so it does not fit. The answer is I and II only, option 2.

---

:: id=geometric-pmf-11 kp=geometric-pmf d=2 section=geometric-pmf-sec3
? Given $X \sim \text{Geom}(0.25)$, compute $P(6 \le X < 8)$. Round to $4$ decimal places.

**Answer:** 0.1038
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $f(x) = (1-p)^{x-1}p$. The interval includes $6$ but not $8$, so $X \in \{6, 7\}$ and $P = f(6) + f(7)$.
**Step:** With $p = 0.25$ and $1 - p = 0.75$: $f(6) = 0.75^{5}\times 0.25 \approx 0.059326$ and $f(7) = 0.75^{6}\times 0.25 \approx 0.044495$.
**Step:** Add: $0.059326 + 0.044495 = 0.103821 \approx 0.1038$.

---

:: id=geometric-pmf-12 kp=geometric-pmf d=2 section=geometric-pmf-sec3
? Given $X \sim \text{Geom}\left(\dfrac16\right)$, compute $P(1 < X < 5)$. Round to $4$ decimal places.

**Answer:** 0.3511
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $f(x) = (1-p)^{x-1}p$. Both ends are strict, so $X \in \{2, 3, 4\}$ and $P = f(2) + f(3) + f(4)$.
**Step:** With $p = \tfrac16$ and $1 - p = \tfrac56$: $f(2) = \tfrac{5}{36}$, $f(3) = \tfrac{25}{216}$ and $f(4) = \tfrac{125}{1296}$.
**Step:** In decimals these are $0.138889$, $0.115741$ and $0.096451$. Their sum is $0.351081 \approx 0.3511$.

---

:: id=geometric-pmf-13 kp=geometric-pmf d=2 section=geometric-pmf-sec4
? Given $X \sim \text{Geom}(0.6)$, compute $P(X \ge 3)$.

**Answer:** 0.16

**Solution:**
**Step:** The event $X \ge 3$ has infinitely many values, so use the complement: all the probabilities add to $1$, so $P(X \ge 3) = 1 - P(X \le 2)$.
**Step:** With $f(x) = 0.4^{\,x-1}\times 0.6$, $P(X \le 2) = f(1) + f(2) = 0.6 + 0.24 = 0.84$.
**Step:** $P(X \ge 3) = 1 - 0.84 = 0.16$.

---

:: id=geometric-pmf-14 kp=geometric-pmf d=2 section=geometric-pmf-sec1
? Each chip is defective with probability $0.1$, independently, and $X$ is the number of chips tested until the first defective one. Fill in the blanks to write $P(X = 5)$.

**Template:** $P(X = 5) = (\blank{0.9})^{\blank{4}}\,(\blank{0.1})$

**Solution:**
**Step:** Recall that $P(X = x) = (1-p)^{x-1}p$: the failure probability raised to the number of failures, times the success probability.
**Step:** The success (a defective chip) has $p = 0.1$, so a failure (a good chip) has probability $1 - p = 0.9$.
**Step:** For $x = 5$ the first four chips are good and the fifth is defective, so $P(X = 5) = 0.9^{4}\times 0.1$. The blanks are $0.9$, $4$ and $0.1$.

---

:: id=geometric-pmf-15 kp=geometric-pmf d=2 section=geometric-pmf-sec6
? About $3\%$ of wafers have a crack, independently. What is the probability that the first cracked wafer is the 10th one inspected? Round to $4$ decimal places.

**Answer:** 0.0228
**Tolerance:** 0.00005

**Solution:**
**Step:** Let $X$ be the number of wafers inspected until the first cracked one. Each wafer is a trial with success probability $p = 0.03$, so $X \sim \text{Geom}(0.03)$ with $f(x) = 0.97^{\,x-1}\times 0.03$.
**Step:** We want $P(X = 10)$: nine good wafers and then a cracked one.
**Step:** $P(X = 10) = 0.97^{9}\times 0.03 \approx 0.760231 \times 0.03 = 0.022807 \approx 0.0228$.

---

:: id=geometric-pmf-16 kp=geometric-pmf d=3 section=geometric-pmf-sec4
? Given $X \sim \text{Geom}(0.2)$, compute $P(X > 4)$.

**Answer:** 0.4096

**Solution:**
**Step:** Recall that for $X \sim \text{Geom}(p)$, $f(x) = (1-p)^{x-1}p$, and that the probabilities of all values add to $1$. "More than $4$" is an infinite set, so use $P(X > 4) = 1 - P(X \le 4)$.
**Step:** With $f(x) = 0.8^{\,x-1}\times 0.2$: $f(1) = 0.2$, $f(2) = 0.16$, $f(3) = 0.128$, $f(4) = 0.1024$.
**Step:** Their sum is $P(X \le 4) = 0.5904$, so $P(X > 4) = 1 - 0.5904 = 0.4096$.
**Step:** Check: $X > 4$ means the first four trials all fail, which has probability $0.8^{4} = 0.4096$, the same answer.

---

:: id=geometric-pmf-17 kp=geometric-pmf d=3 section=geometric-pmf-sec4
? Given $X \sim \text{Geom}(0.7)$, compute $P(X \ge 4)$.

**Answer:** 0.027

**Solution:**
**Step:** "At least $4$" never ends, so use the complement: $P(X \ge 4) = 1 - P(X \le 3)$, where $X \le 3$ means $X \in \{1, 2, 3\}$ and $f(x) = (1-p)^{x-1}p$.
**Step:** With $p = 0.7$ and $1 - p = 0.3$: $f(1) = 0.7$, $f(2) = 0.3\times 0.7 = 0.21$, $f(3) = 0.09\times 0.7 = 0.063$.
**Step:** $P(X \le 3) = 0.7 + 0.21 + 0.063 = 0.973$, so $P(X \ge 4) = 1 - 0.973 = 0.027$.
**Step:** Check: $X \ge 4$ means the first three trials fail, probability $0.3^{3} = 0.027$.

---

:: id=geometric-pmf-18 kp=geometric-pmf d=3 section=geometric-pmf-sec8
? A test stage passes a board with probability $0.4$, independently. What is the probability that the first board to pass is after the 5th board tested? Round to $4$ decimal places.

**Answer:** 0.0778
**Tolerance:** 0.00005

**Solution:**
**Step:** Let $X$ be the number of boards tested until the first pass, so $X \sim \text{Geom}(0.4)$ with $f(x) = 0.6^{\,x-1}\times 0.4$. "After the 5th board" means $X > 5$, an infinite set, so use the complement.
**Step:** $P(X > 5) = 1 - P(X \le 5)$, and $P(X \le 5)$ is the sum of $f(1), \dots, f(5)$.
**Step:** The terms are $0.4,\ 0.24,\ 0.144,\ 0.0864,\ 0.05184$ and their sum is $0.92224$.
**Step:** So $P(X > 5) = 1 - 0.92224 = 0.07776 \approx 0.0778$. Check: five failures in a row is $0.6^5 = 0.07776$.

---

:: id=geometric-pmf-19 kp=geometric-pmf d=3 section=geometric-pmf-sec8
? In a batch of $50$ bottles, $4$ have an upside-down label, on average. An inspector picks bottles one at a time at random, with replacement. What is the probability that the inspector checks more than $5$ bottles before finding an upside-down label? Round to $4$ decimal places.

**Answer:** 0.6591
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that a geometric variable $X$ with success probability $p$ has $f(x) = (1-p)^{x-1}p$. We first need $p$, the chance that one bottle checked is upside down: $p = \tfrac{4}{50} = 0.08$.
**Step:** Let $X$ be the number of bottles checked until the first upside-down label, so $X \sim \text{Geom}(0.08)$. "More than $5$" means $X > 5$, so use $P(X > 5) = 1 - P(X \le 5)$.
**Step:** The terms of $f(x) = 0.92^{\,x-1}\times 0.08$ for $x = 1, \dots, 5$ are $0.08,\ 0.0736,\ 0.067712,\ 0.06229504,\ 0.05731144$, which add to $0.34091848$.
**Step:** $P(X > 5) = 1 - 0.34091848 \approx 0.6591$. Check: five good bottles in a row has probability $0.92^{5} \approx 0.6591$.

---

:: id=geometric-pmf-20 kp=geometric-pmf d=3 section=geometric-pmf-sec3
? Given $X \sim \text{Geom}(0.2)$, compute $P(3 \le X \le 6)$. Round to $4$ decimal places.

**Answer:** 0.3779
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $f(x) = (1-p)^{x-1}p$. The interval includes both ends, so $X \in \{3, 4, 5, 6\}$ and $P = f(3) + f(4) + f(5) + f(6)$. The values $f(1)$ and $f(2)$ are not needed.
**Step:** With $p = 0.2$ and $1 - p = 0.8$: $f(3) = 0.128$, $f(4) = 0.1024$, $f(5) = 0.08192$, $f(6) = 0.065536$.
**Step:** Add the four terms: $0.128 + 0.1024 + 0.08192 + 0.065536 = 0.377856 \approx 0.3779$.
**Step:** Check by tails: $P(X > 2) - P(X > 6) = 0.8^{2} - 0.8^{6} = 0.64 - 0.262144 = 0.377856$.

---

:: id=geometric-pmf-21 kp=geometric-pmf d=3 section=geometric-pmf-sec3
? Given $X \sim \text{Geom}(0.45)$, compute $P(2 \le X \le 4)$. Round to $4$ decimal places.

**Answer:** 0.4585
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $f(x) = (1-p)^{x-1}p$. Both ends are included, so $X \in \{2, 3, 4\}$ and $P = f(2) + f(3) + f(4)$.
**Step:** With $p = 0.45$ and $1 - p = 0.55$: $f(2) = 0.55\times 0.45 = 0.2475$.
**Step:** The next two terms are $f(3) = 0.55^2\times 0.45 = 0.136125$ and $f(4) = 0.55^3\times 0.45 = 0.07486875$.
**Step:** Add: $0.2475 + 0.136125 + 0.07486875 = 0.45849375 \approx 0.4585$.

---

:: id=geometric-pmf-22 kp=geometric-pmf d=3 section=geometric-pmf-sec5
? Which of these random variables follow a geometric distribution?

I. The number of calls until the first call that is answered.

II. The number of attempts needed until a download succeeds for the first time.

III. The number of failed downloads among $8$ attempts.

1. I only
2. II only
3. I and II only
4. II and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** A geometric variable counts independent trials up to and including the first success. The cue is a count that stops the moment the first success occurs.
**Step:** Statement I: calls are the trials and the count stops at the first answered call, so it fits.
**Step:** Statement II: attempts are the trials and the count stops at the first successful download, so it fits.
**Step:** Statement III: the $8$ attempts are fixed and we count failures among them. That is binomial, not geometric. So I and II only, option 3.

---

:: id=geometric-pmf-23 kp=geometric-pmf d=3 section=geometric-pmf-sec2
? Given $X \sim \text{Geom}(0.15)$, compute $P(X \le 5)$. Round to $4$ decimal places.

**Answer:** 0.5563
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $f(x) = (1-p)^{x-1}p$. The event $X \le 5$ is $X \in \{1, 2, 3, 4, 5\}$ and the probabilities add: $P(X \le 5) = \sum_{x=1}^{5} f(x)$.
**Step:** With $p = 0.15$ and $1 - p = 0.85$ the terms are $0.15,\ 0.1275,\ 0.108375,\ 0.09211875,\ 0.0782809$.
**Step:** Their sum is $0.5562947 \approx 0.5563$.
**Step:** Check with the complement: $1 - 0.85^{5} = 1 - 0.4437053 = 0.5562947$.

---

:: id=geometric-pmf-24 kp=geometric-pmf d=3 section=geometric-pmf-sec2
? Given $X \sim \text{Geom}(0.1)$, compute $P(X < 7)$. Round to $4$ decimal places.

**Answer:** 0.4686
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $f(x) = (1-p)^{x-1}p$. "Less than $7$" leaves out $7$, so $X \in \{1, \dots, 6\}$ and $P(X < 7) = f(1) + \dots + f(6)$.
**Step:** With $p = 0.1$ and $1 - p = 0.9$ the six terms are $0.1,\ 0.09,\ 0.081,\ 0.0729,\ 0.06561,\ 0.059049$.
**Step:** They add to $0.468559 \approx 0.4686$.
**Step:** Check with the complement: the six-trial failure run has probability $0.9^{6} = 0.531441$, and $1 - 0.531441 = 0.468559$.

---

:: id=geometric-pmf-25 kp=geometric-pmf d=3 section=geometric-pmf-sec3
? Given $X \sim \text{Geom}(0.3)$, compute $P(3 < X \le 8)$. Round to $4$ decimal places.

**Answer:** 0.2854
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $f(x) = (1-p)^{x-1}p$. The lower end is strict and the upper end is included, so $X \in \{4, 5, 6, 7, 8\}$.
**Step:** With $p = 0.3$ and $1 - p = 0.7$ the terms are $f(4) = 0.1029$, $f(5) = 0.07203$, $f(6) = 0.050421$, $f(7) = 0.0352947$, $f(8) = 0.02470629$.
**Step:** Add them: $0.1029 + 0.07203 + 0.050421 + 0.0352947 + 0.02470629 = 0.28535199 \approx 0.2854$.
**Step:** Check with tails: $P(X > 3) - P(X > 8) = 0.7^{3} - 0.7^{8} = 0.343 - 0.057648 = 0.285352$.

---

:: id=geometric-pmf-26 kp=geometric-pmf d=3 section=geometric-pmf-sec4
? Given $X \sim \text{Geom}(0.25)$, compute $P(X \ge 6)$. Round to $4$ decimal places.

**Answer:** 0.2373
**Tolerance:** 0.00005

**Solution:**
**Step:** "At least $6$" never ends, so use the complement: $P(X \ge 6) = 1 - P(X \le 5)$, with $f(x) = 0.75^{\,x-1}\times 0.25$.
**Step:** The terms for $x = 1, \dots, 5$ are $0.25,\ 0.1875,\ 0.140625,\ 0.10546875,\ 0.0791015625$.
**Step:** Their sum is $0.7626953125$, so $P(X \ge 6) = 1 - 0.7626953125 = 0.2373046875 \approx 0.2373$.
**Step:** Check: $X \ge 6$ means the first five trials fail, probability $0.75^{5} = 0.2373046875$.

---

:: id=geometric-pmf-27 kp=geometric-pmf d=3 section=geometric-pmf-sec8
? Each inspected board has a defect with probability $0.06$, independently. What is the probability that the first defect is found on the 4th board or later? Round to $4$ decimal places.

**Answer:** 0.8306
**Tolerance:** 0.00005

**Solution:**
**Step:** Let $X$ be the number of boards inspected until the first defect, so $X \sim \text{Geom}(0.06)$ with $f(x) = 0.94^{\,x-1}\times 0.06$. "The 4th board or later" means $X \ge 4$.
**Step:** That set is infinite, so use $P(X \ge 4) = 1 - P(X \le 3)$.
**Step:** $f(1) = 0.06$, $f(2) = 0.0564$, $f(3) = 0.053016$, so $P(X \le 3) = 0.169416$.
**Step:** $P(X \ge 4) = 1 - 0.169416 = 0.830584 \approx 0.8306$. Check: the first three boards are all good, $0.94^{3} = 0.830584$.

---

:: id=geometric-pmf-28 kp=geometric-pmf d=4 section=geometric-pmf-sec8
? A shipment of $80$ labels contains $6$ that are misprinted. Labels are checked one at a time at random, with replacement. What is the probability that the first misprinted label is the 8th label checked or later? Round to $4$ decimal places.

**Answer:** 0.5794
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that $X \sim \text{Geom}(p)$ has $f(x) = (1-p)^{x-1}p$, and that $X \ge k$ means the first $k - 1$ trials were all failures. First find $p$, the chance a checked label is misprinted: $p = \tfrac{6}{80} = 0.075$.
**Step:** Let $X$ be the number of labels checked until the first misprinted one, so $X \sim \text{Geom}(0.075)$. "The 8th or later" is $X \ge 8$.
**Step:** The first $7$ labels must all be good, and each is good with probability $1 - p = 0.925$. We can write this directly as $1 - P(X \le 7)$, and the seven terms sum to $1 - 0.925^{7}$.
**Step:** $P(X \ge 8) = 0.925^{7} \approx 0.5794$.
**Step:** Check the size: $7$ good labels in a row is likely when only $7.5\%$ are bad, a bit over half, so $0.58$ is reasonable.

---

:: id=geometric-pmf-29 kp=geometric-pmf d=4 section=geometric-pmf-sec7
? A lot of $200$ circuit boards has $12$ defective ones. Boards are picked one at a time at random, with replacement. What is the probability that the first defective board is found within the first $10$ boards picked? Round to $4$ decimal places.

**Answer:** 0.4614
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $f(x) = (1-p)^{x-1}p$ for $X \sim \text{Geom}(p)$, where $p$ is the chance of a success on one trial. Picking with replacement makes every pick identical, so $p = \tfrac{12}{200} = 0.06$.
**Step:** Let $X$ be the pick on which the first defective board appears, so $X \sim \text{Geom}(0.06)$. "Within the first $10$" means $X \le 10$.
**Step:** Adding ten terms is long, so use the complement. $P(X \le 10) = 1 - P(X > 10)$, and $X > 10$ means ten good boards in a row, which has probability $0.94^{10}$.
**Step:** $0.94^{10} \approx 0.538615$, so $P(X \le 10) = 1 - 0.538615 = 0.461385 \approx 0.4614$.
**Step:** Check: the chance of $10$ good boards in a row is about $54\%$, so the first defect arrives by pick $10$ a bit less than half the time. This agrees.

---

:: id=geometric-pmf-30 kp=geometric-pmf d=4 section=geometric-pmf-sec3
? Given $X \sim \text{Geom}(0.12)$, compute $P(4 \le X \le 9)$. Round to $4$ decimal places.

**Answer:** 0.3650
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $f(x) = (1-p)^{x-1}p$. The interval includes both ends, so $X \in \{4, 5, 6, 7, 8, 9\}$, six terms. Writing them out is possible, but there is a shortcut worth knowing.
**Step:** $P(4 \le X \le 9) = P(X > 3) - P(X > 9)$, because $X > 3$ covers everything from $4$ up and we subtract the part from $10$ up.
**Step:** For a geometric variable $X > k$ means the first $k$ trials fail, so $P(X > k) = (1-p)^{k}$. Here $1 - p = 0.88$.
**Step:** $P(X > 3) = 0.88^{3} = 0.681472$ and $P(X > 9) = 0.88^{9} \approx 0.316478$.
**Step:** The difference is $0.681472 - 0.316478 = 0.364994 \approx 0.3650$.

---

:: id=geometric-pmf-31 kp=geometric-pmf d=4 section=geometric-pmf-sec8
? On average, $35\%$ of applicants to a position meet every requirement, independently. What is the probability that the first applicant who meets every requirement is the 5th interviewee or later? Round to $4$ decimal places.

**Answer:** 0.1785
**Tolerance:** 0.00005

**Solution:**
**Step:** Let $X$ be the number of applicants interviewed until the first qualified one. Each applicant is a trial with $p = 0.35$, so $X \sim \text{Geom}(0.35)$ with $f(x) = 0.65^{\,x-1}\times 0.35$.
**Step:** "The 5th interviewee or later" means $X \ge 5$, an infinite set, so use $P(X \ge 5) = 1 - P(X \le 4)$.
**Step:** The four terms are $0.35,\ 0.2275,\ 0.147875,\ 0.09611875$, which add to $0.82149375$.
**Step:** $P(X \ge 5) = 1 - 0.82149375 = 0.17850625 \approx 0.1785$. This equals $0.65^{4}$, the chance that the first four interviewees all fail to qualify.

---

:: id=geometric-pmf-32 kp=geometric-pmf d=4 section=geometric-pmf-sec6
? A part is accepted only if it passes two independent tests, test A with probability $0.9$ and test B with probability $0.8$. Parts arrive one at a time. What is the probability that the first accepted part is the 3rd one? Round to $4$ decimal places.

**Answer:** 0.0564
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that the geometric PMF needs the probability $p$ of a success on one trial: $f(x) = (1-p)^{x-1}p$. Here a success is "the part is accepted", so first find $p$.
**Step:** The tests are independent, so by the multiplication rule for independent events the part passes both with probability $p = 0.9 \times 0.8 = 0.72$.
**Step:** Let $X$ be the number of parts until the first accepted one, so $X \sim \text{Geom}(0.72)$ and $1 - p = 0.28$.
**Step:** $P(X = 3) = 0.28^{2}\times 0.72 = 0.0784 \times 0.72 = 0.056448 \approx 0.0564$.
**Step:** Check: because acceptance is likely, a first acceptance as late as the 3rd part is unlikely, and $0.056$ is small.

---

:: id=geometric-pmf-33 kp=geometric-pmf d=4 section=geometric-pmf-sec7
? A wafer is rejected if any one of $3$ independent steps leaves a defect, and each step leaves one with probability $0.05$. Wafers are processed one at a time. What is the probability that the first rejected wafer is after the 3rd wafer and before the 7th wafer? Round to $4$ decimal places.

**Answer:** 0.2330
**Tolerance:** 0.00005

**Solution:**
**Step:** A success here is "the wafer is rejected". First find $p$: a wafer is accepted only if all $3$ steps are clean, probability $0.95^{3} = 0.857375$, so $p = 1 - 0.857375 = 0.142625$.
**Step:** Let $X$ be the number of wafers processed until the first rejection, so $X \sim \text{Geom}(0.142625)$. "After the 3rd and before the 7th" means $X \in \{4, 5, 6\}$.
**Step:** Use tails: $P(3 < X < 7) = P(X > 3) - P(X > 6)$, and $P(X > k) = (1-p)^{k}$ with $1 - p = 0.857375$.
**Step:** $P(X > 3) = 0.857375^{3} \approx 0.630249$ and $P(X > 6) = 0.857375^{6} \approx 0.397214$.
**Step:** The difference is $0.630249 - 0.397214 = 0.233035 \approx 0.2330$.

---

:: id=geometric-pmf-34 kp=geometric-pmf d=5 section=geometric-pmf-sec3
? A packet is delivered only if it passes two independent stages, stage 1 with probability $0.5$ and stage 2 with probability $0.7$. Packets are sent one at a time. What is the probability that the first delivered packet is the 2nd, 3rd, 4th or 5th one sent? Round to $4$ decimal places.

**Answer:** 0.5340
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that a geometric variable needs the success probability on one trial. Delivery needs both independent stages to pass, so by the multiplication rule $p = 0.5 \times 0.7 = 0.35$.
**Step:** Let $X$ be the number of packets sent until the first delivery, so $X \sim \text{Geom}(0.35)$. "The 2nd to the 5th" means $X \in \{2, 3, 4, 5\}$, with both ends included.
**Step:** Express this with tails: $P(2 \le X \le 5) = P(X > 1) - P(X > 5)$, where $P(X > k) = (1-p)^{k}$ and $1 - p = 0.65$.
**Step:** $P(X > 1) = 0.65$ and $P(X > 5) = 0.65^{5} \approx 0.116029$.
**Step:** $P(2 \le X \le 5) = 0.65 - 0.116029 = 0.533971 \approx 0.5340$. Check by adding terms: $0.2275 + 0.147875 + 0.09611875 + 0.0624772 \approx 0.5340$.

---

:: id=geometric-pmf-35 kp=geometric-pmf d=5 section=geometric-pmf-sec7
? A monitoring system raises an alarm on a given day if at least one of $3$ independent sensors fails, and each sensor fails on a given day with probability $0.04$. Days are independent. What is the probability that the first alarm falls on day $3$ through day $8$, both included? Round to $4$ decimal places.

**Answer:** 0.4073
**Tolerance:** 0.00005

**Solution:**
**Step:** A success is "an alarm is raised that day". The complement is "no sensor fails", which has probability $0.96^{3} = 0.884736$, so $p = 1 - 0.884736 = 0.115264$.
**Step:** Let $X$ be the day of the first alarm, so $X \sim \text{Geom}(0.115264)$ and $1 - p = 0.884736$. "Day $3$ through day $8$" means $X \in \{3, \dots, 8\}$.
**Step:** Use tails, since $P(X > k) = (1-p)^{k}$: $P(3 \le X \le 8) = P(X > 2) - P(X > 8)$.
**Step:** $P(X > 2) = 0.884736^{2} \approx 0.782758$ and $P(X > 8) = 0.884736^{8} \approx 0.375413$.
**Step:** The difference is $0.782758 - 0.375413 = 0.407345 \approx 0.4073$. Interpretation: there is about a $41\%$ chance that the first alarm lands in that window.

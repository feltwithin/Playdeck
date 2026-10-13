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

:: id=geometric-pmf-36 kp=geometric-pmf d=4 section=geometric-pmf-sec4
? Given $X \sim \text{Geom}(0.4)$, compute $P(X \ge 6)$. Round to $4$ decimal places.

**Answer:** 0.0778
**Tolerance:** 0.00005

**Solution:**
**Step:** "At least $6$" includes every value from $6$ upward, with no end. We cannot add infinitely many terms, so we use the complement: $P(X \ge 6) = 1 - P(X \le 5)$.
**Step:** The smallest value of a geometric variable is $1$, so $X \le 5$ means $X \in \{1, 2, 3, 4, 5\}$. The PMF is $f(x) = 0.6^{\,x-1} \times 0.4$.
**Step:** Each term is the one before times $0.6$: $f(1) = 0.4$, $f(2) = 0.24$, $f(3) = 0.144$, $f(4) = 0.0864$ and $f(5) = 0.05184$.
**Step:** These add to $P(X \le 5) = 0.92224$, so $P(X \ge 6) = 1 - 0.92224 = 0.07776 \approx 0.0778$. Check: $6$ or more trials means the first $5$ all fail, and $0.6^{5} = 0.07776$ agrees.

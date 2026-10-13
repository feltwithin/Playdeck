:: id=geometric-pmf-04 kp=geometric-modeling d=1 section=geometric-modeling-sec1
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

:: id=geometric-pmf-08 kp=geometric-modeling d=2 section=geometric-modeling-sec2
? Each reading from a sensor is flagged with probability $0.08$, independently. What is the probability that the first flagged reading is the 4th one? Round to $4$ decimal places.

**Answer:** 0.0623
**Tolerance:** 0.00005

**Solution:**
**Step:** The model is a geometric variable. If $X$ is the number of readings until the first flag and each reading is flagged with probability $p$, then $X \sim \text{Geom}(p)$ with $f(x) = (1-p)^{x-1}p$.
**Step:** Here $p = 0.08$ and $1 - p = 0.92$. We want $P(X = 4)$: three unflagged readings, then a flagged one.
**Step:** $P(X = 4) = 0.92^{3}\times 0.08 = 0.778688 \times 0.08 = 0.06229504 \approx 0.0623$.

---

:: id=geometric-pmf-09 kp=geometric-modeling d=2 section=geometric-modeling-sec3
? A connector fails on each insertion cycle with probability $0.12$, independently. What is the probability that the first failure happens within the first $4$ cycles? Round to $4$ decimal places.

**Answer:** 0.4003
**Tolerance:** 0.00005

**Solution:**
**Step:** Let $X$ be the cycle of the first failure, so $X \sim \text{Geom}(0.12)$ with $f(x) = 0.88^{\,x-1}\times 0.12$. "Within the first $4$ cycles" means $X \le 4$, which is the values $1, 2, 3, 4$.
**Step:** Add the four terms: $f(1) = 0.12$, $f(2) = 0.1056$, $f(3) = 0.092928$, $f(4) = 0.08177664$.
**Step:** The sum is $0.12 + 0.1056 + 0.092928 + 0.08177664 = 0.40030464 \approx 0.4003$.

---

:: id=geometric-pmf-10 kp=geometric-modeling d=2 section=geometric-modeling-sec1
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

:: id=geometric-pmf-15 kp=geometric-modeling d=2 section=geometric-modeling-sec2
? About $3\%$ of wafers have a crack, independently. What is the probability that the first cracked wafer is the 10th one inspected? Round to $4$ decimal places.

**Answer:** 0.0228
**Tolerance:** 0.00005

**Solution:**
**Step:** Let $X$ be the number of wafers inspected until the first cracked one. Each wafer is a trial with success probability $p = 0.03$, so $X \sim \text{Geom}(0.03)$ with $f(x) = 0.97^{\,x-1}\times 0.03$.
**Step:** We want $P(X = 10)$: nine good wafers and then a cracked one.
**Step:** $P(X = 10) = 0.97^{9}\times 0.03 \approx 0.760231 \times 0.03 = 0.022807 \approx 0.0228$.

---

:: id=geometric-pmf-18 kp=geometric-modeling d=3 section=geometric-modeling-sec4
? A test stage passes a board with probability $0.4$, independently. What is the probability that the first board to pass is after the 5th board tested? Round to $4$ decimal places.

**Answer:** 0.0778
**Tolerance:** 0.00005

**Solution:**
**Step:** Let $X$ be the number of boards tested until the first pass, so $X \sim \text{Geom}(0.4)$ with $f(x) = 0.6^{\,x-1}\times 0.4$. "After the 5th board" means $X > 5$, an infinite set, so use the complement.
**Step:** $P(X > 5) = 1 - P(X \le 5)$, and $P(X \le 5)$ is the sum of $f(1), \dots, f(5)$.
**Step:** The terms are $0.4,\ 0.24,\ 0.144,\ 0.0864,\ 0.05184$ and their sum is $0.92224$.
**Step:** So $P(X > 5) = 1 - 0.92224 = 0.07776 \approx 0.0778$. Check: five failures in a row is $0.6^5 = 0.07776$.

---

:: id=geometric-pmf-19 kp=geometric-modeling d=3 section=geometric-modeling-sec4
? In a batch of $50$ bottles, $4$ have an upside-down label, on average. An inspector picks bottles one at a time at random, with replacement. What is the probability that the inspector checks more than $5$ bottles before finding an upside-down label? Round to $4$ decimal places.

**Answer:** 0.6591
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that a geometric variable $X$ with success probability $p$ has $f(x) = (1-p)^{x-1}p$. We first need $p$, the chance that one bottle checked is upside down: $p = \tfrac{4}{50} = 0.08$.
**Step:** Let $X$ be the number of bottles checked until the first upside-down label, so $X \sim \text{Geom}(0.08)$. "More than $5$" means $X > 5$, so use $P(X > 5) = 1 - P(X \le 5)$.
**Step:** The terms of $f(x) = 0.92^{\,x-1}\times 0.08$ for $x = 1, \dots, 5$ are $0.08,\ 0.0736,\ 0.067712,\ 0.06229504,\ 0.05731144$, which add to $0.34091848$.
**Step:** $P(X > 5) = 1 - 0.34091848 \approx 0.6591$. Check: five good bottles in a row has probability $0.92^{5} \approx 0.6591$.

---

:: id=geometric-pmf-22 kp=geometric-modeling d=3 section=geometric-modeling-sec1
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

:: id=geometric-pmf-27 kp=geometric-modeling d=3 section=geometric-modeling-sec4
? Each inspected board has a defect with probability $0.06$, independently. What is the probability that the first defect is found on the 4th board or later? Round to $4$ decimal places.

**Answer:** 0.8306
**Tolerance:** 0.00005

**Solution:**
**Step:** Let $X$ be the number of boards inspected until the first defect, so $X \sim \text{Geom}(0.06)$ with $f(x) = 0.94^{\,x-1}\times 0.06$. "The 4th board or later" means $X \ge 4$.
**Step:** That set is infinite, so use $P(X \ge 4) = 1 - P(X \le 3)$.
**Step:** $f(1) = 0.06$, $f(2) = 0.0564$, $f(3) = 0.053016$, so $P(X \le 3) = 0.169416$.
**Step:** $P(X \ge 4) = 1 - 0.169416 = 0.830584 \approx 0.8306$. Check: the first three boards are all good, $0.94^{3} = 0.830584$.

---

:: id=geometric-pmf-28 kp=geometric-modeling d=4 section=geometric-modeling-sec4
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

:: id=geometric-pmf-29 kp=geometric-modeling d=4 section=geometric-modeling-sec3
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

:: id=geometric-pmf-31 kp=geometric-modeling d=4 section=geometric-modeling-sec4
? On average, $35\%$ of applicants to a position meet every requirement, independently. What is the probability that the first applicant who meets every requirement is the 5th interviewee or later? Round to $4$ decimal places.

**Answer:** 0.1785
**Tolerance:** 0.00005

**Solution:**
**Step:** Let $X$ be the number of applicants interviewed until the first qualified one. Each applicant is a trial with $p = 0.35$, so $X \sim \text{Geom}(0.35)$ with $f(x) = 0.65^{\,x-1}\times 0.35$.
**Step:** "The 5th interviewee or later" means $X \ge 5$, an infinite set, so use $P(X \ge 5) = 1 - P(X \le 4)$.
**Step:** The four terms are $0.35,\ 0.2275,\ 0.147875,\ 0.09611875$, which add to $0.82149375$.
**Step:** $P(X \ge 5) = 1 - 0.82149375 = 0.17850625 \approx 0.1785$. This equals $0.65^{4}$, the chance that the first four interviewees all fail to qualify.

---

:: id=geometric-pmf-32 kp=geometric-modeling d=4 section=geometric-modeling-sec2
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

:: id=geometric-pmf-33 kp=geometric-modeling d=4 section=geometric-modeling-sec3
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

:: id=geometric-pmf-35 kp=geometric-modeling d=5 section=geometric-modeling-sec3
? A monitoring system raises an alarm on a given day if at least one of $3$ independent sensors fails, and each sensor fails on a given day with probability $0.04$. Days are independent. What is the probability that the first alarm falls on day $3$ through day $8$, both included? Round to $4$ decimal places.

**Answer:** 0.4073
**Tolerance:** 0.00005

**Solution:**
**Step:** A success is "an alarm is raised that day". The complement is "no sensor fails", which has probability $0.96^{3} = 0.884736$, so $p = 1 - 0.884736 = 0.115264$.
**Step:** Let $X$ be the day of the first alarm, so $X \sim \text{Geom}(0.115264)$ and $1 - p = 0.884736$. "Day $3$ through day $8$" means $X \in \{3, \dots, 8\}$.
**Step:** Use tails, since $P(X > k) = (1-p)^{k}$: $P(3 \le X \le 8) = P(X > 2) - P(X > 8)$.
**Step:** $P(X > 2) = 0.884736^{2} \approx 0.782758$ and $P(X > 8) = 0.884736^{8} \approx 0.375413$.
**Step:** The difference is $0.782758 - 0.375413 = 0.407345 \approx 0.4073$. Interpretation: there is about a $41\%$ chance that the first alarm lands in that window.

---

:: id=geometric-modeling-01 kp=geometric-modeling d=1 section=geometric-modeling-sec2
? Each scratch card in a batch is a winner with probability $0.1$, independently. What is the probability that the first winning card is the 4th card scratched? Round to $4$ decimal places.

**Answer:** 0.0729
**Tolerance:** 0.00005

**Solution:**
**Step:** Let $X$ be the number of cards scratched until the first winner. Each card is a trial with success (winner) probability $p = 0.1$, so $X \sim \text{Geom}(0.1)$.
**Step:** The PMF is $f(x) = (1-p)^{x-1}p$. For $X = 4$ the first $3$ cards must lose and the 4th must win.
**Step:** $P(X = 4) = 0.9^{3} \times 0.1 = 0.729 \times 0.1 = 0.0729$.

---

:: id=geometric-modeling-02 kp=geometric-modeling d=2 section=geometric-modeling-sec2
? An old engine starts on each attempt with probability $0.85$, independently. What is the probability that it first starts on the 3rd attempt? Round to $4$ decimal places.

**Answer:** 0.0191
**Tolerance:** 0.00005

**Solution:**
**Step:** Let $X$ be the number of attempts until the engine first starts. Each attempt succeeds with $p = 0.85$, so $X \sim \text{Geom}(0.85)$.
**Step:** "First starts on the 3rd attempt" means the first $2$ attempts fail, each with probability $1 - 0.85 = 0.15$, and the 3rd succeeds.
**Step:** $P(X = 3) = 0.15^{2} \times 0.85 = 0.0225 \times 0.85 = 0.019125 \approx 0.0191$. A reliable engine rarely needs three tries, so a small answer makes sense.

---

:: id=geometric-modeling-03 kp=geometric-modeling d=2 section=geometric-modeling-sec1
? Which of these random variables follow a geometric distribution?

I. The number of job applications a graduate sends until the first offer, if each application succeeds with probability $0.2$, independently.

II. The number of heads in $8$ tosses of a fair coin.

III. The number of marbles drawn, without replacement, from a bag of $5$ red and $5$ blue marbles until the first red one.

1. I only
2. II only
3. III only
4. I and III only
5. I, II and III

**Correct:** 1

**Solution:**
**Step:** A geometric variable counts independent trials, each with the same success probability $p$, until the first success. We check each statement against all three conditions.
**Step:** Statement I counts applications until the first offer, with the same $p = 0.2$ each time and independent outcomes. It fits.
**Step:** Statement II fixes the number of tosses at $8$ and counts heads. That is a binomial count of successes, so it does not fit.
**Step:** Statement III draws without replacement, so each draw changes the chance that the next marble is red. The success probability is not fixed, so it does not fit. Only I, option 1.

---

:: id=geometric-modeling-04 kp=geometric-modeling d=2 section=geometric-modeling-sec3
? A quarter of the visitors to a website sign up for its newsletter, independently. What is the probability that the first sign-up comes from the 2nd, 3rd or 4th visitor? Round to $4$ decimal places.

**Answer:** 0.4336
**Tolerance:** 0.00005

**Solution:**
**Step:** Let $X$ be the number of visitors until the first sign-up. Each visitor signs up with $p = 0.25$, so $X \sim \text{Geom}(0.25)$ and the event is $X \in \{2, 3, 4\}$.
**Step:** Using $f(x) = 0.75^{\,x-1} \times 0.25$: $f(2) = 0.75 \times 0.25 = 0.1875$, $f(3) = 0.5625 \times 0.25 = 0.140625$ and $f(4) = 0.421875 \times 0.25 = 0.10546875$.
**Step:** The values are separate outcomes, so we add: $0.1875 + 0.140625 + 0.10546875 = 0.43359375 \approx 0.4336$.

---

:: id=geometric-modeling-05 kp=geometric-modeling d=3 section=geometric-modeling-sec4
? A camera on a conveyor flags each bottle as underfilled with probability $0.15$, independently. What is the probability that the first flag is on the 4th bottle or later? Round to $4$ decimal places.

**Answer:** 0.6141
**Tolerance:** 0.00005

**Solution:**
**Step:** Let $X$ be the number of bottles until the first flag. Each bottle is flagged with $p = 0.15$, so $X \sim \text{Geom}(0.15)$, and we want $P(X \ge 4)$.
**Step:** That event has no upper limit, so we use the complement: $P(X \ge 4) = 1 - P(X \le 3) = 1 - \big(f(1) + f(2) + f(3)\big)$.
**Step:** With $f(x) = 0.85^{\,x-1} \times 0.15$: $f(1) = 0.15$, $f(2) = 0.85 \times 0.15 = 0.1275$ and $f(3) = 0.7225 \times 0.15 = 0.108375$.
**Step:** $P(X \le 3) = 0.15 + 0.1275 + 0.108375 = 0.385875$, so $P(X \ge 4) = 1 - 0.385875 = 0.614125 \approx 0.6141$.

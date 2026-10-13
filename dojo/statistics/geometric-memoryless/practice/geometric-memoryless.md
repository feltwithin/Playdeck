:: id=geometric-memoryless-01 kp=geometric-memoryless d=1 section=geometric-memoryless-sec1
? For $X \sim \text{Geom}(0.2)$, find $P(X > 3)$.

**Answer:** 0.512

**Solution:**
**Step:** Recall the tail rule. For $X \sim \text{Geom}(p)$, the event $X > k$ means the first $k$ trials all fail, so
$$P(X > k) = (1-p)^{k}.$$
**Step:** Here $p = 0.2$, so $1 - p = 0.8$, and $k = 3$.
**Step:** $P(X > 3) = 0.8^{3} = 0.512$. That is three failures in a row, each with probability $0.8$.

---

:: id=geometric-memoryless-02 kp=geometric-memoryless d=1 section=geometric-memoryless-sec1
? For $X \sim \text{Geom}(0.1)$, find $P(X > 5)$. Round to $4$ decimal places.

**Answer:** 0.5905
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that $X > k$ means the first $k$ trials all fail, so $P(X > k) = (1-p)^{k}$ for $X \sim \text{Geom}(p)$.
**Step:** With $p = 0.1$ we have $1 - p = 0.9$ and $k = 5$.
**Step:** $P(X > 5) = 0.9^{5} = 0.59049 \approx 0.5905$. Success is rare here, so five failures in a row is more likely than not.

---

:: id=geometric-memoryless-03 kp=geometric-memoryless d=1 section=geometric-memoryless-sec1
? For $X \sim \text{Geom}(0.5)$, find $P(X \ge 4)$.

**Answer:** 0.125

**Solution:**
**Step:** Recall that $X \ge k$ means the first $k - 1$ trials fail (trial $k$ may or may not succeed), so $P(X \ge k) = (1-p)^{k-1}$.
**Step:** Here $k = 4$ and $1 - p = 0.5$, so the first $3$ trials must fail.
**Step:** $P(X \ge 4) = 0.5^{3} = 0.125$.

---

:: id=geometric-memoryless-04 kp=geometric-memoryless d=1 section=geometric-memoryless-sec1
? For $X \sim \text{Geom}\left(\dfrac13\right)$, find $P(X > 2)$. Give an exact fraction.

**Answer:** \frac{4}{9}

**Solution:**
**Step:** Recall the tail rule $P(X > k) = (1-p)^{k}$: the first $k$ trials all fail.
**Step:** With $p = \tfrac13$ the failure probability is $1 - p = \tfrac23$, and $k = 2$.
**Step:** $P(X > 2) = \left(\tfrac23\right)^{2} = \tfrac49$. In words: two failures in a row, each with probability $\tfrac23$.

---

:: id=geometric-memoryless-05 kp=geometric-memoryless d=1 section=geometric-memoryless-sec1
? For $X \sim \text{Geom}(p)$, which expression equals $P(X > k)$?

1. $p^{k}$
2. $(1-p)^{k}$
3. $(1-p)^{k-1}p$
4. $1 - p^{k}$
5. $kp$

**Correct:** 2

**Solution:**
**Step:** The event $X > k$ says that the first success happens after trial $k$, which means that each of the first $k$ trials was a failure.
**Step:** Each trial fails with probability $1 - p$ and the trials are independent, so the probabilities multiply: $P(X > k) = (1-p)^{k}$, option 2.
**Step:** Option 3 is the PMF $f(k)$, the probability of a first success exactly on trial $k$, not beyond it. The other options do not describe $k$ failures in a row.

---

:: id=geometric-memoryless-06 kp=geometric-memoryless d=1 section=geometric-memoryless-sec1
? Each connection attempt succeeds with probability $0.6$, independently. What is the probability that more than $3$ attempts are needed?

**Answer:** 0.064

**Solution:**
**Step:** Let $X$ be the number of attempts until the first success, so $X \sim \text{Geom}(0.6)$. Recall that $P(X > k) = (1-p)^{k}$, because "more than $k$ attempts" means the first $k$ attempts all fail.
**Step:** Here $1 - p = 0.4$ and $k = 3$.
**Step:** $P(X > 3) = 0.4^{3} = 0.064$.

---

:: id=geometric-memoryless-07 kp=geometric-memoryless d=2 section=geometric-memoryless-sec2
? For $X \sim \text{Geom}(0.3)$, find $P(X > 8 \mid X > 5)$.

**Answer:** 0.343

**Solution:**
**Step:** Recall the memoryless property: $P(X > s + t \mid X > s) = P(X > t)$. It comes from $P(A \mid B) = P(A \cap B)/P(B)$ together with the tail rule $P(X > k) = (1-p)^k$.
**Step:** Here $s = 5$ and $s + t = 8$, so $t = 3$: the five failures already seen do not matter.
**Step:** $P(X > 3) = 0.7^{3} = 0.343$.
**Step:** Check with the definition: $\dfrac{P(X > 8)}{P(X > 5)} = \dfrac{0.7^{8}}{0.7^{5}} = 0.7^{3} = 0.343$.

---

:: id=geometric-memoryless-08 kp=geometric-memoryless d=2 section=geometric-memoryless-sec2
? For $X \sim \text{Geom}(0.25)$, find $P(X > 10 \mid X > 6)$. Round to $4$ decimal places.

**Answer:** 0.3164
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that $P(X > s + t \mid X > s) = P(X > t)$ for a geometric variable.
**Step:** The conditioning value is $s = 6$ and the target is $s + t = 10$, so $t = 4$.
**Step:** $P(X > 4) = (1 - 0.25)^{4} = 0.75^{4} = 0.31640625 \approx 0.3164$.

---

:: id=geometric-memoryless-09 kp=geometric-memoryless d=2 section=geometric-memoryless-sec3
? A device connects on each try with probability $0.4$, independently. It has already failed $6$ times in a row. What is the probability that it needs more than $2$ further tries?

**Answer:** 0.36

**Solution:**
**Step:** Let $X$ be the try of the first success, so $X \sim \text{Geom}(0.4)$. We know $X > 6$, and "more than $2$ further tries" means $X > 8$. We want $P(X > 8 \mid X > 6)$.
**Step:** By the memoryless property this equals $P(X > 2)$, because only the number of new tries, $2$, matters.
**Step:** $P(X > 2) = 0.6^{2} = 0.36$.

---

:: id=geometric-memoryless-10 kp=geometric-memoryless d=2 section=geometric-memoryless-sec2
? For $X \sim \text{Geom}(0.15)$, find $P(X = 6 \mid X > 5)$.

**Answer:** 0.15

**Solution:**
**Step:** Recall $P(A \mid B) = \dfrac{P(A \cap B)}{P(B)}$. The event $X = 6$ lies inside $X > 5$, so the numerator is just $P(X = 6) = 0.85^{5}\times 0.15$.
**Step:** The denominator is $P(X > 5) = 0.85^{5}$, by the tail rule.
**Step:** The ratio is $\dfrac{0.85^{5}\times 0.15}{0.85^{5}} = 0.15$. This matches the memoryless property: after $5$ failures the next trial succeeds with probability $p = 0.15$, as if we were starting afresh.

---

:: id=geometric-memoryless-11 kp=geometric-memoryless d=2 section=geometric-memoryless-sec3
? A sensor triggers on each reading with probability $0.08$, independently, and it has not triggered in the last $9$ readings. What is the probability that it also does not trigger in the next $5$ readings? Round to $4$ decimal places.

**Answer:** 0.6591
**Tolerance:** 0.00005

**Solution:**
**Step:** Let $X$ be the reading of the first trigger, so $X \sim \text{Geom}(0.08)$. We know $X > 9$ and want $P(X > 14 \mid X > 9)$.
**Step:** By the memoryless property, $P(X > 9 + 5 \mid X > 9) = P(X > 5)$.
**Step:** $P(X > 5) = 0.92^{5} \approx 0.6591$.

---

:: id=geometric-memoryless-12 kp=geometric-memoryless d=2 section=geometric-memoryless-sec2
? Which statement is a consequence of the memoryless property of a geometric variable?

1. After $5$ failures, the chance of success on the next trial is the same as on the first trial.
2. After $5$ failures, success is more likely on the next trial because it is "due".
3. After $5$ failures, success is less likely on the next trial.
4. The success probability changes after every failure.
5. The expected number of trials is $p$.

**Correct:** 1

**Solution:**
**Step:** The memoryless property says $P(X > s + t \mid X > s) = P(X > t)$: the future wait looks the same no matter how long we have already waited. The trials are independent with the same $p$, so the past never changes the next trial.
**Step:** Option 1 says exactly that, so it is correct.
**Step:** Options 2 and 3 claim the past changes the next trial, which independence rules out. Option 4 contradicts the fixed $p$. Option 5 is wrong, since the expected number of trials is $1/p$, not $p$.

---

:: id=geometric-memoryless-13 kp=geometric-memoryless d=2 section=geometric-memoryless-sec2
? For $X \sim \text{Geom}(0.2)$, fill in the blanks to evaluate $P(X > 7 \mid X > 4)$.

**Template:** $P(X > 7 \mid X > 4) = \dfrac{(0.8)^{\blank{7}}}{(0.8)^{\blank{4}}} = (0.8)^{\blank{3}}$

**Solution:**
**Step:** Recall $P(A \mid B) = P(A \cap B)/P(B)$. Because $X > 7$ implies $X > 4$, the numerator is $P(X > 7)$, and the denominator is $P(X > 4)$.
**Step:** The tail rule $P(X > k) = (1-p)^{k}$ with $1 - p = 0.8$ gives the exponents $7$ in the numerator and $4$ in the denominator.
**Step:** Dividing powers of the same base subtracts the exponents: $0.8^{7}/0.8^{4} = 0.8^{3}$. This is $P(X > 3)$, the memoryless property with $t = 7 - 4 = 3$.

---

:: id=geometric-memoryless-14 kp=geometric-memoryless d=2 section=geometric-memoryless-sec1
? For $X \sim \text{Geom}(0.35)$, find $P(X > 4)$. Round to $4$ decimal places.

**Answer:** 0.1785
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that $P(X > k) = (1-p)^{k}$: no success in the first $k$ trials.
**Step:** With $p = 0.35$ the failure probability is $1 - p = 0.65$, and $k = 4$ trials must all fail.
**Step:** $P(X > 4) = 0.65^{4} = 0.17850625 \approx 0.1785$. About one time in six, the first four trials all fail.

---

:: id=geometric-memoryless-15 kp=geometric-memoryless d=3 section=geometric-memoryless-sec2
? For $X \sim \text{Geom}(0.2)$, find $P(X \le 6 \mid X > 3)$.

**Answer:** 0.488

**Solution:**
**Step:** Recall that for a geometric variable, given $X > s$ the further wait $X - s$ is distributed like a fresh $X$. In other words, $P(X \le s + t \mid X > s) = P(X \le t)$.
**Step:** Here $s = 3$ and $s + t = 6$, so $t = 3$ and we need $P(X \le 3)$.
**Step:** Use the complement and the tail rule: $P(X \le 3) = 1 - P(X > 3) = 1 - 0.8^{3} = 1 - 0.512$.
**Step:** The answer is $0.488$. Check: $P(3 < X \le 6)/P(X > 3) = (0.8^{3} - 0.8^{6})/0.8^{3} = 1 - 0.8^{3} = 0.488$.

---

:: id=geometric-memoryless-16 kp=geometric-memoryless d=3 section=geometric-memoryless-sec2
? For $X \sim \text{Geom}(0.3)$, find $P(X = 9 \mid X > 4)$. Round to $5$ decimal places.

**Answer:** 0.07203
**Tolerance:** 0.000005

**Solution:**
**Step:** Recall the memoryless idea: given $X > s$, the extra wait $X - s$ has the same distribution as a fresh geometric variable, so $P(X = s + t \mid X > s) = P(X = t) = f(t)$.
**Step:** Here $s = 4$ and $s + t = 9$, so $t = 5$ and we need $f(5)$.
**Step:** The PMF is $f(x) = (1-p)^{x-1}p$, so $f(5) = 0.7^{4}\times 0.3 = 0.2401 \times 0.3 = 0.07203$.
**Step:** Check by the definition: $\dfrac{P(X = 9)}{P(X > 4)} = \dfrac{0.7^{8}\times 0.3}{0.7^{4}} = 0.7^{4}\times 0.3 = 0.07203$.

---

:: id=geometric-memoryless-17 kp=geometric-memoryless d=3 section=geometric-memoryless-sec2
? For $X \sim \text{Geom}(0.1)$, find $P(X > 12 \mid X > 5)$. Round to $4$ decimal places.

**Answer:** 0.4783
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $P(X > s + t \mid X > s) = P(X > t)$ and the tail rule $P(X > t) = (1-p)^{t}$.
**Step:** Here $s = 5$ and $s + t = 12$, so $t = 7$: only the $7$ new trials matter, not the $5$ already seen.
**Step:** $P(X > 7) = 0.9^{7} = 0.4782969 \approx 0.4783$.
**Step:** Check by the ratio: $0.9^{12}/0.9^{5} = 0.9^{7}$, the same value.

---

:: id=geometric-memoryless-18 kp=geometric-memoryless d=3 section=geometric-memoryless-sec3
? A fair coin has just landed tails $6$ times in a row. What is the probability that heads appears within the next $3$ tosses?

**Answer:** 0.875

**Solution:**
**Step:** Let $X$ be the toss of the first head, so $X \sim \text{Geom}(0.5)$. We know $X > 6$ and we want $P(X \le 9 \mid X > 6)$.
**Step:** By the memoryless property this equals $P(X \le 3)$: the six tails change nothing, since each toss is independent.
**Step:** Use the complement: $P(X \le 3) = 1 - P(X > 3) = 1 - 0.5^{3} = 1 - 0.125 = 0.875$.
**Step:** Interpretation: the coin is not "due" for heads. The probability is the same as for any three fresh tosses.

---

:: id=geometric-memoryless-19 kp=geometric-memoryless d=3 section=geometric-memoryless-sec3
? A fair coin has landed tails $7$ times in a row. Which statements are true?

I. The chance of heads on the next toss is $\tfrac12$.

II. Heads is now more likely than tails on the next toss, because it is due.

III. The chance of at least one head in the next $2$ tosses is $\tfrac34$.

1. I only
2. II only
3. I and III only
4. II and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** Recall that the waiting time for the first head is geometric, and the memoryless property says $P(X > s + t \mid X > s) = P(X > t)$. The seven tails give the next tosses no information.
**Step:** Statement I: the next toss is a fresh trial with $p = \tfrac12$. True.
**Step:** Statement II: "due" claims the past affects the next toss, which independence and memorylessness rule out. False.
**Step:** Statement III: no head in $2$ more tosses has probability $P(X > 2) = 0.5^{2} = \tfrac14$, so at least one head has probability $1 - \tfrac14 = \tfrac34$. True.
**Step:** Combine: I and III are true and II is false, so the answer is option 3.

---

:: id=geometric-memoryless-20 kp=geometric-memoryless d=3 section=geometric-memoryless-sec2
? For $X \sim \text{Geom}(0.25)$, find $P(X \ge 9 \mid X \ge 5)$. Round to $4$ decimal places.

**Answer:** 0.3164
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that $X \ge k$ is the same as $X > k - 1$, and the tail rule is $P(X > k) = (1-p)^{k}$. The conditional probability is $P(X \ge 9 \mid X \ge 5) = \dfrac{P(X \ge 9)}{P(X \ge 5)}$, since $X \ge 9$ implies $X \ge 5$.
**Step:** Rewrite each tail: $P(X \ge 9) = P(X > 8) = 0.75^{8}$ and $P(X \ge 5) = P(X > 4) = 0.75^{4}$.
**Step:** The ratio is $0.75^{8}/0.75^{4} = 0.75^{4}$.
**Step:** $0.75^{4} = 0.31640625 \approx 0.3164$. This agrees with the memoryless property: the event needs $4$ more failures after the first $4$.

---

:: id=geometric-memoryless-21 kp=geometric-memoryless d=3 section=geometric-memoryless-sec2
? For $X \sim \text{Geom}(0.4)$, find $P(X > 7 \mid X > 4)$.

**Answer:** 0.216

**Solution:**
**Step:** Recall the memoryless property $P(X > s + t \mid X > s) = P(X > t)$, which follows from $\dfrac{P(X > s + t)}{P(X > s)}$ and the tail rule.
**Step:** With $s = 4$ and $s + t = 7$ we get $t = 3$.
**Step:** $P(X > 3) = (1 - 0.4)^{3} = 0.6^{3} = 0.216$.
**Step:** Check with the ratio of tails: $0.6^{7}/0.6^{4} = 0.6^{3} = 0.216$, so the answer agrees.

---

:: id=geometric-memoryless-22 kp=geometric-memoryless d=3 section=geometric-memoryless-sec3
? Each transmission attempt of a packet succeeds with probability $0.7$, independently. The first $3$ attempts have failed. What is the probability that the packet is delivered on exactly the 5th attempt?

**Answer:** 0.21

**Solution:**
**Step:** Let $X$ be the attempt that delivers the packet, so $X \sim \text{Geom}(0.7)$. We know $X > 3$ and want $P(X = 5 \mid X > 3)$.
**Step:** By the memoryless property, $P(X = s + t \mid X > s) = f(t)$. Here $s = 3$ and $s + t = 5$, so $t = 2$: we need the first success on the 2nd new attempt.
**Step:** $f(2) = (1-p)^{1}p = 0.3 \times 0.7 = 0.21$.
**Step:** Check: one more failure (probability $0.3$) and then a success (probability $0.7$) gives $0.21$.

---

:: id=geometric-memoryless-23 kp=geometric-memoryless d=3 section=geometric-memoryless-sec2
? For $X \sim \text{Geom}(0.35)$, find $P(4 \le X \le 6 \mid X > 3)$. Round to $4$ decimal places.

**Answer:** 0.7254
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that, given $X > s$, the extra wait $X - s$ behaves like a fresh geometric variable. So $P(s < X \le s + t \mid X > s) = P(X \le t)$.
**Step:** The condition $X > 3$ means $s = 3$, and $4 \le X \le 6$ is $3 < X \le 6$, so $t = 3$. We need $P(X \le 3)$.
**Step:** Use the complement and the tail rule: $P(X \le 3) = 1 - 0.65^{3} = 1 - 0.274625$.
**Step:** The answer is $0.725375 \approx 0.7254$.

---

:: id=geometric-memoryless-24 kp=geometric-memoryless d=3 section=geometric-memoryless-sec2
? For a geometric variable $X$, it is known that $P(X > 6) = 0.3$. Find $P(X > 12 \mid X > 6)$.

**Answer:** 0.3

**Solution:**
**Step:** Recall the memoryless property: $P(X > s + t \mid X > s) = P(X > t)$.
**Step:** Here $s = 6$ and $s + t = 12$, so $t = 6$ as well. Therefore $P(X > 12 \mid X > 6) = P(X > 6)$.
**Step:** The problem tells us $P(X > 6) = 0.3$, so the answer is $0.3$ with no need to know $p$.
**Step:** Check with the tail rule: $P(X > 12) = (1-p)^{12} = \left[(1-p)^{6}\right]^{2} = 0.09$, and $0.09/0.3 = 0.3$.

---

:: id=geometric-memoryless-25 kp=geometric-memoryless d=4 section=geometric-memoryless-sec3
? A machine produces a defective part with probability $0.04$, independently. The last $50$ parts have all been good. What is the probability that a defective part appears within the next $20$ parts? Round to $4$ decimal places.

**Answer:** 0.5580
**Tolerance:** 0.00005

**Solution:**
**Step:** Let $X$ be the part number of the first defective one, so $X \sim \text{Geom}(0.04)$. We know $X > 50$ and want $P(X \le 70 \mid X > 50)$.
**Step:** Recall the memoryless property: given $X > s$, the extra wait looks like a fresh geometric variable, so $P(X \le s + t \mid X > s) = P(X \le t)$. The $50$ good parts are irrelevant.
**Step:** With $t = 20$ we need $P(X \le 20) = 1 - P(X > 20) = 1 - 0.96^{20}$, by the tail rule.
**Step:** $0.96^{20} \approx 0.44200$, so the probability is $1 - 0.44200 = 0.5580$.
**Step:** Interpretation: even after a long clean run, the chance of a defect in the next $20$ parts is the same as it was at the start.

---

:: id=geometric-memoryless-26 kp=geometric-memoryless d=4 section=geometric-memoryless-sec2
? For $X \sim \text{Geom}(0.12)$, find $P(X > 15 \mid X > 10)$. Round to $4$ decimal places.

**Answer:** 0.5277
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that $P(X > s + t \mid X > s) = \dfrac{P(X > s + t)}{P(X > s)} = P(X > t)$, using the tail rule $P(X > k) = (1-p)^{k}$.
**Step:** The conditioning value is $s = 10$ and the target is $s + t = 15$, so $t = 5$.
**Step:** By the memoryless property the answer is $P(X > 5)$, and the tail rule gives $0.88^{5}$ since $1 - p = 0.88$.
**Step:** Evaluate the power: $0.88^{5} = 0.5277319 \approx 0.5277$.
**Step:** Check with the ratio: $0.88^{15}/0.88^{10} = 0.88^{5}$. The ten failures already seen cancel out of the ratio.

---

:: id=geometric-memoryless-27 kp=geometric-memoryless d=4 section=geometric-memoryless-sec2
? Let $X \sim \text{Geom}(0.3)$. Which statements are true?

I. $P(X > 5 \mid X > 2) = P(X > 3)$.

II. $P(X > 5 \mid X > 2) = P(X > 5)$.

III. $P(X = 7 \mid X > 4) = P(X = 3)$.

1. I only
2. I and II only
3. II and III only
4. I and III only
5. I, II and III

**Correct:** 4

**Solution:**
**Step:** Recall the memoryless property: given $X > s$, the extra wait $X - s$ has the same distribution as $X$. So $P(X > s + t \mid X > s) = P(X > t)$ and $P(X = s + t \mid X > s) = P(X = t)$.
**Step:** Statement I: $s = 2$ and $s + t = 5$, so $t = 3$ and the left side is $P(X > 3)$. True.
**Step:** Statement II: the left side is $P(X > 3)$, which is $0.7^{3} = 0.343$, while $P(X > 5) = 0.7^{5} \approx 0.168$. They differ, so it is false. It would be true only if the conditioning did nothing, which is the mistake of ignoring the shift.
**Step:** Statement III: $s = 4$ and $s + t = 7$, so $t = 3$ and the left side is $P(X = 3)$. True.
**Step:** I and III are true, so the answer is option 4.

---

:: id=geometric-memoryless-28 kp=geometric-memoryless d=4 section=geometric-memoryless-sec3
? Each page of a printout has a smudge with probability $0.07$, independently. The first $10$ pages are clean. What is the probability that the next $10$ pages are also clean? Round to $4$ decimal places.

**Answer:** 0.4840
**Tolerance:** 0.00005

**Solution:**
**Step:** Let $X$ be the page of the first smudge, so $X \sim \text{Geom}(0.07)$. We know $X > 10$ and want $P(X > 20 \mid X > 10)$.
**Step:** Recall that $P(X > s + t \mid X > s) = P(X > t)$, and $P(X > t) = (1-p)^{t}$.
**Step:** With $s = 10$ and $t = 10$ we need $P(X > 10) = 0.93^{10}$.
**Step:** $0.93^{10} \approx 0.4840$.
**Step:** Check: the ratio $0.93^{20}/0.93^{10}$ equals $0.93^{10}$, and by chance it equals the original probability that the first $10$ pages were clean, since $s = t$.

---

:: id=geometric-memoryless-29 kp=geometric-memoryless d=5 section=geometric-memoryless-sec3
? A packet is sent for retransmission when at least one of two independent checks fails. Check 1 passes with probability $0.9$ and check 2 with probability $0.95$, and packets are independent. The first $4$ packets needed no retransmission. What is the probability that the next $7$ packets need none either? Round to $4$ decimal places.

**Answer:** 0.3340
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall the tail rule $P(X > k) = (1-p)^{k}$ and the memoryless property $P(X > s + t \mid X > s) = P(X > t)$, where $p$ is the success probability of one trial. Here a success is "the packet needs retransmission", so first find $p$.
**Step:** A packet needs no retransmission only if both independent checks pass, which by the multiplication rule has probability $0.9 \times 0.95 = 0.855$. So $1 - p = 0.855$ and $p = 0.145$.
**Step:** Let $X$ be the packet number of the first retransmission, so $X \sim \text{Geom}(0.145)$. We know $X > 4$ and want $P(X > 11 \mid X > 4)$.
**Step:** By the memoryless property this equals $P(X > 7) = (1-p)^{7} = 0.855^{7}$.
**Step:** $0.855^{7} \approx 0.3340$. Interpretation: the four clean packets do not change the odds for the next seven.

---

:: id=geometric-memoryless-30 kp=geometric-memoryless d=5 section=geometric-memoryless-sec2
? For $X \sim \text{Geom}(0.1)$, find $P(X \le 12 \mid X > 6)$. Round to $4$ decimal places.

**Answer:** 0.4686
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that, given $X > s$, the extra wait $X - s$ is distributed like a fresh $X$. So $P(X \le s + t \mid X > s) = P(X \le t)$.
**Step:** Here $s = 6$ and $s + t = 12$, so $t = 6$ and we need $P(X \le 6)$.
**Step:** Use the complement and the tail rule: $P(X \le 6) = 1 - P(X > 6) = 1 - 0.9^{6}$.
**Step:** $0.9^{6} = 0.531441$, so $P(X \le 6) = 0.468559 \approx 0.4686$.
**Step:** Check by the definition: $\dfrac{P(6 < X \le 12)}{P(X > 6)} = \dfrac{0.9^{6} - 0.9^{12}}{0.9^{6}} = 1 - 0.9^{6}$, the same value.

---

:: id=geometric-memoryless-31 kp=geometric-memoryless d=4 section=geometric-memoryless-sec3
? A fair $12$-sided die is rolled until it shows a $12$. The first $6$ rolls were not $12$. What is the probability that the next $8$ rolls are also not $12$? Round to $4$ decimal places.

**Answer:** 0.4985
**Tolerance:** 0.00005

**Solution:**
**Step:** A success is rolling a $12$, so $p = \tfrac{1}{12}$ and the number of rolls until the first $12$ is $X \sim \text{Geom}\left(\tfrac1{12}\right)$. We know $X > 6$ and want $P(X > 14 \mid X > 6)$.
**Step:** Recall the memoryless property $P(X > s + t \mid X > s) = P(X > t)$, here with $t = 8$.
**Step:** By the tail rule, $P(X > 8) = (1-p)^{8} = \left(\tfrac{11}{12}\right)^{8}$.
**Step:** $\left(\tfrac{11}{12}\right)^{8} \approx 0.4985$.
**Step:** Interpretation: the six non-$12$ rolls do not make a $12$ more likely, so the chance of eight more misses is just the chance of eight misses from scratch.

---

:: id=geometric-memoryless-32 kp=geometric-memoryless d=5 section=geometric-memoryless-sec2
? For a geometric variable $X$, $P(X > 3) = 0.343$. Find $P(X > 10 \mid X > 5)$.

**Answer:** 0.16807

**Solution:**
**Step:** Recall the tail rule $P(X > k) = (1-p)^{k}$ and the memoryless property $P(X > s + t \mid X > s) = P(X > t)$. Our target is $P(X > 10 \mid X > 5) = P(X > 5)$, so we need $P(X > 5)$.
**Step:** We are given $P(X > 3) = (1-p)^{3} = 0.343$. Since $0.7^{3} = 0.343$, the failure probability is $1 - p = 0.7$ and so $p = 0.3$.
**Step:** Now apply the tail rule with $k = 5$: $P(X > 5) = 0.7^{5}$.
**Step:** $0.7^{5} = 0.16807$. So $P(X > 10 \mid X > 5) = 0.16807$.
**Step:** Check: $0.7^{10}/0.7^{5} = 0.7^{5} = 0.16807$.

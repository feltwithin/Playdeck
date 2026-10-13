:: id=negative-binomial-pmf-05 kp=negative-binomial-modeling d=1 section=negative-binomial-modeling-sec1
? Which of these random variables can be modeled as negative binomial?

I. The number of tosses of a coin until the $3$rd head.

II. The number of heads in $10$ tosses of a coin.

III. The number of boards tested until the $2$nd failure.

1. I only
2. II only
3. I and III only
4. II and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** Recall that a negative binomial variable counts independent trials up to and including the $r$-th success, for a fixed $r$ and one success probability.
**Step:** Statement I counts tosses until the $3$rd head, so $r = 3$ and it fits.
**Step:** Statement II counts heads in a fixed $10$ tosses. That counts successes, not trials, so it is binomial and does not fit.
**Step:** Statement III counts boards until the $2$nd failure, so $r = 2$ and it fits. The answer is I and III only, option 3.

---

:: id=negative-binomial-pmf-06 kp=negative-binomial-modeling d=1 section=negative-binomial-modeling-sec2
? About $10\%$ of the chips from a supplier are defective, independently. What is the probability that the 2nd defective chip is the 8th chip tested? Round to $4$ decimal places.

**Answer:** 0.0372
**Tolerance:** 0.00005

**Solution:**
**Step:** Let $X$ be the number of chips tested until the $2$nd defective one. Each chip is a trial with success (defective) probability $p = 0.1$, so $X \sim \text{NB}(2, 0.1)$ with $f(x) = \dbinom{x-1}{r-1}(1-p)^{x-r}p^{r}$.
**Step:** For $x = 8$: the coefficient is $\dbinom{7}{1} = 7$, with $x - r = 6$ good chips and $r = 2$ defective ones.
**Step:** $P(X = 8) = 7 \times 0.9^{6} \times 0.1^{2} = 7 \times 0.531441 \times 0.01 = 0.0372009 \approx 0.0372$.

---

:: id=negative-binomial-pmf-07 kp=negative-binomial-modeling d=1 section=negative-binomial-modeling-sec2
? A quarter of the packets on a network are priority packets, independently. What is the probability that the 3rd priority packet is the 9th packet seen? Round to $4$ decimal places.

**Answer:** 0.0779
**Tolerance:** 0.00005

**Solution:**
**Step:** Let $X$ be the number of packets seen until the $3$rd priority one. Each packet is a trial with success probability $p = 0.25$, so $X \sim \text{NB}(3, 0.25)$, and $f(x) = \dbinom{x-1}{r-1}(1-p)^{x-r}p^{r}$.
**Step:** For $x = 9$ the coefficient is $\dbinom{8}{2} = 28$, with $x - r = 6$ ordinary packets and $r = 3$ priority ones.
**Step:** $P(X = 9) = 28 \times 0.75^{6} \times 0.25^{3} = 28 \times 0.1779785 \times 0.015625 \approx 0.0779$.

---

:: id=negative-binomial-pmf-08 kp=negative-binomial-modeling d=1 section=negative-binomial-modeling-sec1
? Which of these random variables can be modeled as negative binomial?

I. The number of rolls of a die until it shows a six for the $4$th time.

II. The number of sixes in $20$ rolls of a die.

III. The sum of the numbers on $3$ dice.

1. I only
2. II only
3. I and II only
4. II and III only
5. I, II and III

**Correct:** 1

**Solution:**
**Step:** A negative binomial variable is the number of independent trials needed to reach the $r$-th success. We look for a count of trials that stops at the $r$-th success.
**Step:** Statement I counts rolls until the $4$th six, so $r = 4$ and it fits.
**Step:** Statement II counts sixes in a fixed $20$ rolls, which is binomial. It does not fit.
**Step:** Statement III is a sum of dice values, not a count of trials. It does not fit. So only I, option 1.

---

:: id=negative-binomial-pmf-23 kp=negative-binomial-modeling d=3 section=negative-binomial-modeling-sec3
? Each test of a component fails it with probability $0.2$, independently. What is the probability that the 3rd failure occurs on or before the 6th test? Round to $4$ decimal places.

**Answer:** 0.0989
**Tolerance:** 0.00005

**Solution:**
**Step:** Let $X$ be the test on which the $3$rd failure occurs, so $X \sim \text{NB}(3, 0.2)$ with $f(x) = \dbinom{x-1}{2}(0.8)^{x-3}(0.2)^{3}$. "On or before the $6$th test" means $X \le 6$, so $X \in \{3, 4, 5, 6\}$.
**Step:** With $0.2^3 = 0.008$: $f(3) = 0.008$, $f(4) = 3(0.8)(0.008) = 0.0192$.
**Step:** $f(5) = 6(0.64)(0.008) = 0.03072$ and $f(6) = 10(0.512)(0.008) = 0.04096$.
**Step:** Add: $0.008 + 0.0192 + 0.03072 + 0.04096 = 0.09888 \approx 0.0989$.

---

:: id=negative-binomial-pmf-25 kp=negative-binomial-modeling d=3 section=negative-binomial-modeling-sec3
? Each customer buys with probability $0.35$, independently. What is the probability that the 2nd buyer is among the 5th to the 7th customers, inclusive? Round to $4$ decimal places.

**Answer:** 0.3292
**Tolerance:** 0.00005

**Solution:**
**Step:** Let $X$ be the customer who is the $2$nd buyer, so $X \sim \text{NB}(2, 0.35)$ with $f(x) = \dbinom{x-1}{1}(0.65)^{x-2}(0.35)^{2}$. The event is $X \in \{5, 6, 7\}$, and $0.35^2 = 0.1225$.
**Step:** $f(5) = 4(0.65)^3(0.1225) = 4 \times 0.274625 \times 0.1225 \approx 0.134566$.
**Step:** $f(6) = 5(0.65)^4(0.1225) \approx 0.109335$ and $f(7) = 6(0.65)^5(0.1225) \approx 0.085282$.
**Step:** Add: $0.134566 + 0.109335 + 0.085282 = 0.329183 \approx 0.3292$.

---

:: id=negative-binomial-pmf-26 kp=negative-binomial-modeling d=3 section=negative-binomial-modeling-sec1
? Let $X \sim \text{NB}(3, 0.4)$. Which statements are true?

I. The smallest possible value of $X$ is $3$.

II. $P(X = 3) = 0.4^{3}$.

III. $P(X = 2) = 0.4^{2}$.

1. I only
2. II only
3. I and II only
4. I and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** Recall that $X$ is the trial of the $3$rd success, and $f(x) = \dbinom{x-1}{2}(0.6)^{x-3}(0.4)^{3}$ for $x = 3, 4, 5, \dots$.
**Step:** Statement I: the $3$rd success cannot come before trial $3$, so the smallest value is $3$. True.
**Step:** Statement II: for $x = 3$ the coefficient is $\dbinom22 = 1$ and there are no failures, so $f(3) = 0.4^{3}$. True.
**Step:** Statement III: $x = 2$ is not allowed, because we cannot get $3$ successes in $2$ trials. So $P(X = 2) = 0$, not $0.4^2$. False.
**Step:** I and II are true, so the answer is option 3.

---

:: id=negative-binomial-pmf-28 kp=negative-binomial-modeling d=4 section=negative-binomial-modeling-sec2
? A bin holds $100$ chips, $8$ of them faulty. Chips are drawn at random with replacement. What is the probability that the 2nd faulty chip is the 15th chip drawn? Round to $4$ decimal places.

**Answer:** 0.0303
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $f(x) = \dbinom{x-1}{r-1}(1-p)^{x-r}p^{r}$, where $p$ is the probability that one trial is a success. Drawing with replacement keeps $p$ fixed: $p = \tfrac{8}{100} = 0.08$.
**Step:** Let $X$ be the draw of the $2$nd faulty chip, so $X \sim \text{NB}(2, 0.08)$ and $1 - p = 0.92$.
**Step:** For $x = 15$ the coefficient is $\dbinom{14}{1} = 14$, with $x - r = 13$ good chips and $r = 2$ faulty ones.
**Step:** $P(X = 15) = 14 \times 0.92^{13} \times 0.08^{2} \approx 14 \times 0.33806 \times 0.0064 \approx 0.0303$.
**Step:** Check: $0.0303$ is small, as expected for one exact trial number when the success is rare.

---

:: id=negative-binomial-pmf-29 kp=negative-binomial-modeling d=4 section=negative-binomial-modeling-sec2
? A part is accepted only if it passes two independent tests, with probabilities $0.9$ and $0.8$. What is the probability that the 3rd accepted part is the 5th part tested? Round to $4$ decimal places.

**Answer:** 0.1756
**Tolerance:** 0.00005

**Solution:**
**Step:** The negative binomial PMF needs the success probability of one trial, $f(x) = \dbinom{x-1}{r-1}(1-p)^{x-r}p^{r}$. A success is "the part is accepted", which needs both tests to pass.
**Step:** By the multiplication rule for independent events, $p = 0.9 \times 0.8 = 0.72$ and $1 - p = 0.28$.
**Step:** Let $X$ be the part that is the $3$rd accepted one, so $X \sim \text{NB}(3, 0.72)$. For $x = 5$ the coefficient is $\dbinom42 = 6$, with $2$ rejected parts and $3$ accepted.
**Step:** $P(X = 5) = 6 \times 0.28^{2}\times 0.72^{3} = 6 \times 0.0784 \times 0.373248 \approx 0.1756$.
**Step:** Check: with a $72\%$ acceptance rate, the $3$rd acceptance is usually on the 4th or 5th part, so a probability of about $0.18$ for exactly the 5th is plausible.

---

:: id=negative-binomial-pmf-33 kp=negative-binomial-modeling d=5 section=negative-binomial-modeling-sec2
? A packet is acknowledged only if two independent stages pass, with probabilities $0.5$ and $0.7$. What is the probability that the 2nd acknowledged packet comes after the 6th packet sent? Round to $4$ decimal places.

**Answer:** 0.3191
**Tolerance:** 0.00005

**Solution:**
**Step:** The negative binomial PMF is $f(x) = \dbinom{x-1}{r-1}(1-p)^{x-r}p^{r}$ with $p$ the success probability of one packet. A success is an acknowledged packet, which needs both stages to pass: $p = 0.5 \times 0.7 = 0.35$.
**Step:** Let $X$ be the packet that is the $2$nd acknowledged one, so $X \sim \text{NB}(2, 0.35)$. "After the $6$th packet" means $X > 6$, so use the complement $1 - P(X \le 6)$ with $X \in \{2, \dots, 6\}$.
**Step:** With $0.35^2 = 0.1225$ and $1 - p = 0.65$: $f(2) = 0.1225$, $f(3) = 2(0.65)(0.1225) = 0.15925$, $f(4) = 3(0.4225)(0.1225) = 0.155269$.
**Step:** $f(5) = 4(0.274625)(0.1225) = 0.134566$ and $f(6) = 5(0.17850625)(0.1225) = 0.109335$.
**Step:** The sum is $0.680920$, so $P(X > 6) = 1 - 0.680920 = 0.319080 \approx 0.3191$.

---

:: id=negative-binomial-pmf-34 kp=negative-binomial-modeling d=5 section=negative-binomial-modeling-sec2
? A wafer is rejected if at least one of $3$ independent steps leaves a defect, and each step leaves one with probability $0.04$. What is the probability that the 3rd rejected wafer is the 6th wafer processed? Round to $4$ decimal places.

**Answer:** 0.0106
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $f(x) = \dbinom{x-1}{r-1}(1-p)^{x-r}p^{r}$ for $X \sim \text{NB}(r, p)$, where $p$ is the probability that one wafer is a success, here "rejected".
**Step:** Use the complement: a wafer is accepted only if all $3$ steps are clean, probability $0.96^{3} = 0.884736$. So $p = 1 - 0.884736 = 0.115264$.
**Step:** Let $X$ be the wafer that is the $3$rd rejected one, so $X \sim \text{NB}(3, 0.115264)$. For $x = 6$ the coefficient is $\dbinom52 = 10$, with $3$ accepted wafers and $3$ rejected.
**Step:** $P(X = 6) = 10 \times 0.884736^{3}\times 0.115264^{3} \approx 10 \times 0.692522 \times 0.001531 \approx 0.0106$.
**Step:** Check: rejection is rare, so the $3$rd rejection on exactly the 6th wafer is unlikely.

---

:: id=negative-binomial-modeling-01 kp=negative-binomial-modeling d=2 section=negative-binomial-modeling-sec1
? Which of these random variables can be modeled as negative binomial?

I. The number of free throws a player takes until making the $5$th one, if each throw goes in with probability $0.7$, independently.

II. The time, in minutes, until the $2$nd bus arrives at a stop.

III. The number of patients screened until the $3$rd one who qualifies for a trial, if each qualifies with probability $0.15$, independently.

1. I only
2. II only
3. I and III only
4. II and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** A negative binomial variable counts independent trials, each with the same success probability, up to and including the $r$-th success for a fixed $r$.
**Step:** Statement I counts throws until the $5$th success, with the same $p = 0.7$ on each independent throw. So $r = 5$ and it fits.
**Step:** Statement II measures a time in minutes. A time is a continuous measurement, not a count of trials, so it does not fit.
**Step:** Statement III counts patients until the $3$rd who qualifies, each independently with $p = 0.15$. So $r = 3$ and it fits. The answer is I and III only, option 3.

---

:: id=negative-binomial-modeling-02 kp=negative-binomial-modeling d=3 section=negative-binomial-modeling-sec1
? Which of these random variables can be modeled as negative binomial?

I. The number of bulbs that are defective in a box of $24$ bulbs, if each is defective with probability $0.03$, independently.

II. The number of cards dealt from a shuffled deck, without replacement, until the $2$nd ace appears.

III. The number of times a pair of dice is rolled until double six has come up twice.

1. I only
2. II only
3. III only
4. I and III only
5. II and III only

**Correct:** 3

**Solution:**
**Step:** We need independent trials with one fixed success probability $p$, counted until the $r$-th success. Check each condition for every statement.
**Step:** Statement I fixes the number of bulbs at $24$ and counts the defective ones. That counts successes in a fixed number of trials, so it is binomial, not negative binomial.
**Step:** Statement II counts cards until the $2$nd ace, but the cards are dealt without replacement. Each card changes the chance that the next one is an ace, so the trials are not independent with a fixed $p$. It does not fit.
**Step:** Statement III counts rolls until the $2$nd double six. The rolls are independent and each gives double six with probability $\tfrac{1}{36}$, so $X \sim \text{NB}\left(2, \tfrac{1}{36}\right)$. Only III fits, option 3.

---

:: id=negative-binomial-modeling-03 kp=negative-binomial-modeling d=2 section=negative-binomial-modeling-sec2
? A tennis player gets each first serve in with probability $0.6$, independently. What is the probability that the $4$th serve to go in is the $6$th serve she hits? Round to $4$ decimal places.

**Answer:** 0.2074
**Tolerance:** 0.00005

**Solution:**
**Step:** Let $X$ be the number of serves until the $4$th one goes in. Each serve is a trial with success probability $p = 0.6$, and we wait for $r = 4$ successes, so $X \sim \text{NB}(4, 0.6)$.
**Step:** The PMF is $f(x) = \dbinom{x-1}{r-1}(1-p)^{x-r}p^{r}$. For $x = 6$ the coefficient is $\dbinom{5}{3} = 10$: the 6th serve is the 4th success, and the other $3$ successes sit among the first $5$ serves.
**Step:** That leaves $x - r = 2$ misses, so $P(X = 6) = 10 \times 0.4^{2} \times 0.6^{4} = 10 \times 0.16 \times 0.1296 = 0.20736 \approx 0.2074$.

---

:: id=negative-binomial-modeling-04 kp=negative-binomial-modeling d=2 section=negative-binomial-modeling-sec2
? In a shop, each customer who walks in makes a purchase with probability $0.3$, independently. What is the probability that the $2$nd buyer of the day is the $5$th customer? Round to $4$ decimal places.

**Answer:** 0.1235
**Tolerance:** 0.00005

**Solution:**
**Step:** Let $X$ be the number of customers until the $2$nd buyer. Each customer is a trial with success (buys) probability $p = 0.3$, so $X \sim \text{NB}(2, 0.3)$.
**Step:** For $x = 5$ the coefficient is $\dbinom{4}{1} = 4$: the 5th customer buys, and exactly one of the first $4$ customers also buys.
**Step:** There are $x - r = 3$ customers who leave without buying, so $P(X = 5) = 4 \times 0.7^{3} \times 0.3^{2} = 4 \times 0.343 \times 0.09 = 0.12348 \approx 0.1235$.

---

:: id=negative-binomial-modeling-05 kp=negative-binomial-modeling d=3 section=negative-binomial-modeling-sec2
? An archer hits the target with probability $0.7$ on each arrow, independently. She keeps shooting until she has $3$ hits. What is the probability that she needs exactly $5$ arrows? Round to $4$ decimal places.

**Answer:** 0.1852
**Tolerance:** 0.00005

**Solution:**
**Step:** "Keeps shooting until she has $3$ hits" is the cue: we count arrows until the $3$rd success. So $X \sim \text{NB}(3, 0.7)$, where $X$ is the number of arrows.
**Step:** The PMF is $f(x) = \dbinom{x-1}{2}(0.3)^{x-3}(0.7)^{3}$. "Exactly $5$ arrows" means $X = 5$, so the 5th arrow is the 3rd hit.
**Step:** The coefficient is $\dbinom{4}{2} = 6$, the number of ways to place the other $2$ hits among the first $4$ arrows. There are $5 - 3 = 2$ misses.
**Step:** $P(X = 5) = 6 \times 0.3^{2} \times 0.7^{3} = 6 \times 0.09 \times 0.343 = 0.18522 \approx 0.1852$.

---

:: id=negative-binomial-modeling-06 kp=negative-binomial-modeling d=3 section=negative-binomial-modeling-sec3
? A quarter of the seeds in a packet sprout, independently. A gardener plants seeds one at a time until $2$ have sprouted. What is the probability that the $2$nd sprout comes from the 3rd, 4th or 5th seed? Round to $4$ decimal places.

**Answer:** 0.3047
**Tolerance:** 0.00005

**Solution:**
**Step:** Let $X$ be the number of seeds planted until the $2$nd sprouts. Each seed sprouts with $p = 0.25$, so $X \sim \text{NB}(2, 0.25)$ and the event is $X \in \{3, 4, 5\}$.
**Step:** The PMF is $f(x) = \dbinom{x-1}{1}(0.75)^{x-2}(0.25)^{2}$, and $0.25^{2} = 0.0625$. We evaluate it at each value in the set.
**Step:** $f(3) = 2 \times 0.75 \times 0.0625 = 0.09375$, $f(4) = 3 \times 0.5625 \times 0.0625 = 0.10546875$ and $f(5) = 4 \times 0.421875 \times 0.0625 = 0.10546875$.
**Step:** The values are separate outcomes, so we add: $0.09375 + 0.10546875 + 0.10546875 = 0.3046875 \approx 0.3047$.

---

:: id=negative-binomial-modeling-07 kp=negative-binomial-modeling d=3 section=negative-binomial-modeling-sec3
? A fair coin is tossed until the $3$rd head appears. What is the probability that at most $5$ tosses are needed?

**Answer:** 0.5
**Tolerance:** 0.00005

**Solution:**
**Step:** Let $X$ be the number of tosses until the $3$rd head. Each toss gives a head with $p = 0.5$, so $X \sim \text{NB}(3, 0.5)$.
**Step:** The $3$rd head needs at least $3$ tosses, so "at most $5$" means $X \in \{3, 4, 5\}$. The PMF is $f(x) = \dbinom{x-1}{2}(0.5)^{x}$, since $(0.5)^{x-3}(0.5)^{3} = (0.5)^{x}$.
**Step:** $f(3) = 1 \times 0.125 = 0.125$, $f(4) = 3 \times 0.0625 = 0.1875$ and $f(5) = 6 \times 0.03125 = 0.1875$.
**Step:** Adding the three outcomes gives $0.125 + 0.1875 + 0.1875 = 0.5$. So the 3rd head arrives within $5$ tosses exactly half the time.

---

:: id=negative-binomial-modeling-08 kp=negative-binomial-modeling d=4 section=negative-binomial-modeling-sec3
? A salesperson closes each sales call with probability $0.3$, independently. What is the probability that the $3$rd sale happens on the 4th, 5th or 6th call? Round to $4$ decimal places.

**Answer:** 0.2287
**Tolerance:** 0.00005

**Solution:**
**Step:** Let $X$ be the number of calls until the $3$rd sale. Each call succeeds with $p = 0.3$, so $X \sim \text{NB}(3, 0.3)$, and the event is $X \in \{4, 5, 6\}$.
**Step:** The PMF is $f(x) = \dbinom{x-1}{2}(0.7)^{x-3}(0.3)^{3}$, with $0.3^{3} = 0.027$. The coefficient counts the ways to place the first $2$ sales among the first $x - 1$ calls.
**Step:** $f(4) = 3 \times 0.7 \times 0.027 = 0.0567$ and $f(5) = 6 \times 0.49 \times 0.027 = 0.07938$.
**Step:** $f(6) = 10 \times 0.343 \times 0.027 = 0.09261$. Note that the coefficient grows ($3$, $6$, $10$) while the power of $0.7$ shrinks.
**Step:** Adding the three outcomes: $0.0567 + 0.07938 + 0.09261 = 0.22869 \approx 0.2287$.

---

:: id=negative-binomial-modeling-09 kp=negative-binomial-modeling d=4 section=negative-binomial-modeling-sec3
? Each component on an assembly line fails its stress test with probability $0.2$, independently. The line stops after the $2$nd failure. What is the probability that the line stops no later than the 5th component? Round to $4$ decimal places.

**Answer:** 0.2627
**Tolerance:** 0.00005

**Solution:**
**Step:** Let $X$ be the number of components tested until the $2$nd failure. A failure is the "success" we wait for, with $p = 0.2$, so $X \sim \text{NB}(2, 0.2)$.
**Step:** "No later than the 5th" means $X \le 5$, and the smallest value is $r = 2$. So the event is $X \in \{2, 3, 4, 5\}$, with $f(x) = (x-1)(0.8)^{x-2}(0.2)^{2}$ and $0.2^{2} = 0.04$.
**Step:** $f(2) = 1 \times 1 \times 0.04 = 0.04$ and $f(3) = 2 \times 0.8 \times 0.04 = 0.064$.
**Step:** $f(4) = 3 \times 0.64 \times 0.04 = 0.0768$ and $f(5) = 4 \times 0.512 \times 0.04 = 0.08192$.
**Step:** Adding the four outcomes: $0.04 + 0.064 + 0.0768 + 0.08192 = 0.26272 \approx 0.2627$.

---

:: id=negative-binomial-pmf-14 kp=negative-binomial-modeling d=2 section=negative-binomial-modeling-sec4
? Each trial of a test succeeds with probability $0.7$, independently. What is the probability that the 3rd success comes after the 4th trial? Round to $4$ decimal places.

**Answer:** 0.3483
**Tolerance:** 0.00005

**Solution:**
**Step:** Let $X$ be the trial of the $3$rd success, so $X \sim \text{NB}(3, 0.7)$ with $f(x) = \dbinom{x-1}{2}(0.3)^{x-3}(0.7)^{3}$. "After the $4$th trial" means $X > 4$, an infinite set, so use $P(X > 4) = 1 - P(X \le 4)$.
**Step:** The smallest value is $3$, so $X \le 4$ means $X \in \{3, 4\}$: $f(3) = 0.7^{3} = 0.343$ and $f(4) = 3(0.3)(0.343) = 0.3087$.
**Step:** $P(X \le 4) = 0.6517$, so $P(X > 4) = 1 - 0.6517 = 0.3483$.

---

:: id=negative-binomial-pmf-24 kp=negative-binomial-modeling d=3 section=negative-binomial-modeling-sec4
? Each call to a client leads to a sale with probability $0.3$, independently. What is the probability that the 4th sale comes after the 8th call? Round to $4$ decimal places.

**Answer:** 0.8059
**Tolerance:** 0.00005

**Solution:**
**Step:** Let $X$ be the call of the $4$th sale, so $X \sim \text{NB}(4, 0.3)$ with $f(x) = \dbinom{x-1}{3}(0.7)^{x-4}(0.3)^{4}$. "After the $8$th call" means $X > 8$, so use the complement: $P(X > 8) = 1 - P(X \le 8)$.
**Step:** The smallest value is $4$, so $X \le 8$ means $X \in \{4, \dots, 8\}$. With $0.3^4 = 0.0081$: $f(4) = 0.0081$, $f(5) = 0.02268$, $f(6) = 0.03969$.
**Step:** $f(7) = \dbinom63(0.7)^3(0.0081) = 0.055566$ and $f(8) = \dbinom73(0.7)^4(0.0081) = 0.068064$.
**Step:** The five terms add to $0.1941$, so $P(X > 8) = 1 - 0.1941 = 0.8059$.

---

:: id=negative-binomial-pmf-32 kp=negative-binomial-modeling d=4 section=negative-binomial-modeling-sec3
? A striker scores on each shot with probability $0.69$, independently. What is the probability that the 4th goal comes on the 5th or 6th shot? Round to $4$ decimal places.

**Answer:** 0.4989
**Tolerance:** 0.00005

**Solution:**
**Step:** Let $X$ be the shot of the $4$th goal, so $X \sim \text{NB}(4, 0.69)$ with $f(x) = \dbinom{x-1}{3}(0.31)^{x-4}(0.69)^{4}$. "The 5th or 6th shot" means $X \in \{5, 6\}$.
**Step:** $0.69^{4} \approx 0.226671$. For $x = 5$: $f(5) = \dbinom43(0.31)(0.226671) = 4 \times 0.31 \times 0.226671 \approx 0.281072$.
**Step:** For $x = 6$: $f(6) = \dbinom53(0.31)^{2}(0.226671) = 10 \times 0.0961 \times 0.226671 \approx 0.217835$.
**Step:** Add: $0.281072 + 0.217835 = 0.498907 \approx 0.4989$.

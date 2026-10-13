:: id=binomial-pmf-29 kp=binomial-modeling d=1 section=binomial-modeling-sec1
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

:: id=binomial-pmf-30 kp=binomial-modeling d=2 section=binomial-modeling-sec1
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

:: id=binomial-pmf-31 kp=binomial-modeling d=2 section=binomial-modeling-sec1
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

:: id=binomial-pmf-23 kp=binomial-modeling d=2 section=binomial-modeling-sec2
? A fair coin is tossed $6$ times. Find the probability of exactly $4$ heads, to $4$ decimal places.

**Answer:** 0.2344
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall the binomial PMF. For $X \sim B(n, p)$, $P(X = x) = \dbinom{n}{x} p^x (1-p)^{n-x}$. Use it when there are a fixed number of independent trials, each with the same success probability.
**Step:** Let $X$ be the number of heads. There are $n = 6$ independent tosses and $p = 0.5$, so $X \sim B(6, 0.5)$. We want $x = 4$.
**Step:** $P(X = 4) = \dbinom{6}{4}\, 0.5^{4}\, 0.5^{2} = 15 \times 0.5^{6} = \dfrac{15}{64}$.
**Step:** $\dfrac{15}{64} = 0.234375 \approx 0.2344$.

---

:: id=binomial-pmf-24 kp=binomial-modeling d=2 section=binomial-modeling-sec2
? $80\%$ of boards pass a functional test. Six boards are tested. What is the probability that exactly $5$ pass? Round to $3$ decimal places.

**Answer:** 0.393
**Tolerance:** 0.0005

**Solution:**
**Step:** Recall the binomial PMF. For $X \sim B(n, p)$, $P(X = x) = \dbinom{n}{x} p^x (1-p)^{n-x}$, where $X$ counts successes in $n$ independent trials.
**Step:** Let $X$ be the number of boards that pass. There are $n = 6$ boards and $p = 0.8$, so $X \sim B(6, 0.8)$. We want $x = 5$.
**Step:** $P(X = 5) = \dbinom{6}{5}\, 0.8^{5}\, 0.2^{1} = 6 \times 0.32768 \times 0.2$.
**Step:** $6 \times 0.32768 \times 0.2 = 0.393216 \approx 0.393$.

---

:: id=binomial-pmf-25 kp=binomial-modeling d=2 section=binomial-modeling-sec2
? A fair die is rolled $6$ times. What is the probability that exactly $2$ of the rolls show a $5$ or a $6$? Round to $3$ decimal places.

**Answer:** 0.329
**Tolerance:** 0.0005

**Solution:**
**Step:** Recall the binomial PMF. For $X \sim B(n, p)$, $P(X = x) = \dbinom{n}{x} p^x (1-p)^{n-x}$. Before using it we must find $p$, the probability of success on one trial.
**Step:** On one roll a success is a $5$ or $6$, so $p = \dfrac26 = \dfrac13$. There are $n = 6$ rolls, so $X \sim B\left(6, \tfrac13\right)$ and we want $x = 2$.
**Step:** $P(X = 2) = \dbinom{6}{2}\left(\dfrac13\right)^{2}\left(\dfrac23\right)^{4} = 15 \times \dfrac19 \times \dfrac{16}{81}$.
**Step:** This is $\dfrac{240}{729} \approx 0.329$.

---

:: id=binomial-pmf-26 kp=binomial-modeling d=3 section=binomial-modeling-sec2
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

:: id=binomial-pmf-28 kp=binomial-modeling d=3 section=binomial-modeling-sec2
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

:: id=binomial-pmf-32 kp=binomial-modeling d=4 section=binomial-modeling-sec2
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

:: id=binomial-pmf-33 kp=binomial-modeling d=4 section=binomial-modeling-sec2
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

:: id=binomial-pmf-34 kp=binomial-modeling d=5 section=binomial-modeling-sec2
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

:: id=binomial-cumulative-12 kp=binomial-modeling d=2 section=binomial-modeling-sec3
? A drone passes each of $5$ independent stress tests with probability $0.55$. What is the probability that it passes at least $4$ of them? Round to $4$ decimal places.

**Answer:** 0.2562
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that a binomial range probability is the sum of $f(x) = \dbinom{n}{x} p^x (1-p)^{n-x}$ over the values in the range. First translate the words into a model.
**Step:** Let $X$ be the number of tests passed. There are $n = 5$ independent tests with $p = 0.55$, so $X \sim B(5, 0.55)$. "At least $4$" means $X \ge 4$, i.e. $X \in \{4, 5\}$.
**Step:** $f(4) = 5 \times 0.55^{4} \times 0.45 \approx 0.205889$ and $f(5) = 0.55^{5} \approx 0.050328$.
**Step:** $P(X \ge 4) \approx 0.205889 + 0.050328 = 0.256217 \approx 0.2562$.

---

:: id=binomial-cumulative-13 kp=binomial-modeling d=3 section=binomial-modeling-sec3
? A fair die is rolled $8$ times. What is the probability that at least $6$ of the rolls show a $4$, $5$ or $6$? Round to $4$ decimal places.

**Answer:** 0.1445
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that a binomial range probability is the sum of $f(x) = \dbinom{n}{x} p^x (1-p)^{n-x}$ over the values in the range, and that we must first find $p$.
**Step:** A success is a $4$, $5$ or $6$, so $p = \dfrac36 = \dfrac12$. With $n = 8$ rolls, $X \sim B(8, 0.5)$, and "at least $6$" means $X \in \{6, 7, 8\}$.
**Step:** For $p = 0.5$ every term is $\dbinom{8}{x} / 2^8$ with $2^8 = 256$, so $f(6) = \dfrac{28}{256}$, $f(7) = \dfrac{8}{256}$ and $f(8) = \dfrac{1}{256}$.
**Step:** $P(X \ge 6) = \dfrac{37}{256} \approx 0.1445$.

---

:: id=binomial-cumulative-14 kp=binomial-modeling d=2 section=binomial-modeling-sec3
? A drone battery survives each of $5$ flights independently with probability $0.85$. What is the probability that it survives at least $4$ of the flights? Round to $4$ decimal places.

**Answer:** 0.8352
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that a binomial range probability is the sum of $f(x) = \dbinom{n}{x} p^x (1-p)^{n-x}$ over the values in the range.
**Step:** Let $X$ be the number of flights survived: $n = 5$, $p = 0.85$, so $X \sim B(5, 0.85)$. "At least $4$" means $X \in \{4, 5\}$.
**Step:** $f(4) = 5 \times 0.85^{4} \times 0.15 \approx 0.391505$ and $f(5) = 0.85^{5} \approx 0.443705$.
**Step:** $P(X \ge 4) \approx 0.391505 + 0.443705 = 0.835210 \approx 0.8352$.

---

:: id=binomial-cumulative-15 kp=binomial-modeling d=3 section=binomial-modeling-sec4
? A fair die is rolled $8$ times. What is the probability of rolling a $1$ on at least two of the rolls? Round to $4$ decimal places.

**Answer:** 0.3953
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that $P(X \ge a) = 1 - P(X < a)$, and use it when the missing values are fewer than the values in the range. Let $X$ be the number of ones, so $X \sim B\left(8, \tfrac16\right)$.
**Step:** "At least two" is $X \in \{2, \dots, 8\}$, seven terms. The complement is $X \in \{0, 1\}$, only two.
**Step:** $f(0) = \left(\tfrac56\right)^{8} \approx 0.232568$ and $f(1) = 8 \times \tfrac16 \times \left(\tfrac56\right)^{7} \approx 0.372109$.
**Step:** $P(X \le 1) \approx 0.604677$, so $P(X \ge 2) = 1 - 0.604677 = 0.395323 \approx 0.3953$.

---

:: id=binomial-cumulative-16 kp=binomial-modeling d=3 section=binomial-modeling-sec4
? $2\%$ of the welds in a large batch are defective. A sample of $40$ welds is inspected. What is the probability that at least $2$ are defective? Round to $4$ decimal places.

**Answer:** 0.1905
**Tolerance:** 0.0001

**Solution:**
**Step:** Recall that $P(X \ge a) = 1 - P(X < a)$. Let $X$ be the number of defective welds in the sample, so $X \sim B(40, 0.02)$.
**Step:** "At least $2$" would need $39$ terms. The complement is just $X \in \{0, 1\}$.
**Step:** $f(0) = 0.98^{40} \approx 0.44571$ and $f(1) = 40 \times 0.02 \times 0.98^{39} \approx 0.36384$.
**Step:** $P(X \le 1) \approx 0.80955$, so $P(X \ge 2) \approx 1 - 0.80955 = 0.19045 \approx 0.1905$.
**Step:** Sanity check: the mean number of defects is $np = 0.8$, so seeing two or more has a modest probability near $0.19$.

---

:: id=binomial-cumulative-17 kp=binomial-modeling d=3 section=binomial-modeling-sec3
? A batch contains $12$ boards and each fails the burn-in test independently with probability $0.25$. What is the probability that no more than $2$ boards fail? Round to $4$ decimal places.

**Answer:** 0.3907
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that a binomial range probability is the sum of $f(x) = \dbinom{n}{x} p^x (1-p)^{n-x}$. Let $X$ be the number of failures, $X \sim B(12, 0.25)$. "No more than $2$" means $X \le 2$.
**Step:** The values are $X \in \{0, 1, 2\}$. That is three terms, so adding them directly is shorter than the complement.
**Step:** $f(0) = 0.75^{12} \approx 0.031676$, $f(1) = 12 \times 0.25 \times 0.75^{11} \approx 0.126705$ and $f(2) = 66 \times 0.25^{2} \times 0.75^{10} \approx 0.232292$.
**Step:** $P(X \le 2) \approx 0.031676 + 0.126705 + 0.232292 = 0.390673 \approx 0.3907$.

---

:: id=binomial-cumulative-18 kp=binomial-modeling d=3 section=binomial-modeling-sec4
? Each of $15$ units is defective independently with probability $0.04$. What is the probability that at least one unit is defective? Round to $4$ decimal places.

**Answer:** 0.4579
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that $P(X \ge 1) = 1 - P(X = 0)$, because the only value not in "at least one" is $0$. Let $X$ be the number of defective units, so $X \sim B(15, 0.04)$.
**Step:** The complement is a single term, $f(0) = \dbinom{15}{0}\, 0.04^{0}\, 0.96^{15} = 0.96^{15}$.
**Step:** $0.96^{15} \approx 0.54209$.
**Step:** $P(X \ge 1) = 1 - 0.54209 = 0.45791 \approx 0.4579$.

---

:: id=binomial-modeling-01 kp=binomial-modeling d=1 section=binomial-modeling-sec1
? Which of these could be modeled as a binomial random variable?

I. The wingspans of $25$ birds caught for tagging.

II. The number of $1$s when a fair die is rolled $30$ times.

III. The temperature at noon each day for a week.

1. I only
2. II only
3. III only
4. I and II only
5. II and III only

**Correct:** 2

**Solution:**
**Step:** Recall that a binomial variable counts successes in a **fixed** number $n$ of independent trials, each with two outcomes and the same success probability $p$.
**Step:** Statement I is a set of lengths. Lengths are measurements, not counts of successes, so it does not fit.
**Step:** Statement II has $n = 30$ independent rolls, each a "$1$" or not with $p = \tfrac16$. It fits.
**Step:** Statement III is a set of temperatures, again measurements. It does not fit.
**Step:** Only II fits, so the answer is option 2.

---

:: id=binomial-modeling-02 kp=binomial-modeling d=3 section=binomial-modeling-sec1
? Which of these could be modeled as a binomial random variable?

I. The number of serves a tennis player gets in, out of $40$ serves, if each serve goes in with probability $0.65$, independently.

II. The number of cards drawn from a shuffled deck, without replacement, until the first ace appears.

III. The number of hearts among $5$ cards drawn from a deck, if each card is put back and the deck is shuffled before the next draw.

1. I only
2. II only
3. I and II only
4. I and III only
5. I, II and III

**Correct:** 4

**Solution:**
**Step:** Recall the binomial conditions: a fixed number $n$ of trials, two outcomes each, independent trials and the same $p$ every time.
**Step:** Statement I has $n = 40$ independent serves with $p = 0.65$ each. It fits.
**Step:** Statement II stops at the first ace, so the number of trials is not fixed. It does not fit.
**Step:** Statement III has $n = 5$ draws. Because each card is put back, every draw has $p = \tfrac{13}{52} = \tfrac14$ and the draws are independent. It fits.
**Step:** I and III fit, so the answer is option 4. Putting the card back is what makes III binomial; without it, $p$ would change from draw to draw.

---

:: id=binomial-modeling-03 kp=binomial-modeling d=3 section=binomial-modeling-sec3
? A fair die is rolled $8$ times. What is the probability that at least $6$ of the rolls show a $3$ or higher? Round to $3$ decimal places.

**Answer:** 0.468
**Tolerance:** 0.0005

**Solution:**
**Step:** Recall that a range probability is the sum of the binomial PMF values $f(x) = \dbinom{n}{x} p^x (1-p)^{n-x}$ over the counts in the range.
**Step:** Let $X$ be the number of rolls showing $3$ or higher. The faces $3, 4, 5, 6$ succeed, so $p = \dfrac46 = \dfrac23$, and $n = 8$: $X \sim B\left(8, \tfrac23\right)$.
**Step:** "At least $6$" means $X \in \{6, 7, 8\}$. That is only three terms, so add them directly.
**Step:** $f(6) = 28 \cdot \left(\tfrac23\right)^6 \left(\tfrac13\right)^2 \approx 0.27313$, $f(7) = 8 \cdot \left(\tfrac23\right)^7 \cdot \tfrac13 \approx 0.15607$ and $f(8) = \left(\tfrac23\right)^8 \approx 0.03902$.
**Step:** The sum is $0.46822$, which rounds to $0.468$.

---

:: id=binomial-modeling-04 kp=binomial-modeling d=4 section=binomial-modeling-sec4
? A fair die is rolled $12$ times. What is the probability of getting a $6$ on more than two of the rolls? Round to $3$ decimal places.

**Answer:** 0.323
**Tolerance:** 0.0005

**Solution:**
**Step:** Recall that $P(X > a) = 1 - P(X \le a)$. It saves work when the complement has fewer values than the range itself.
**Step:** Let $X$ be the number of sixes, so $X \sim B\left(12, \tfrac16\right)$. "More than two" means $X \ge 3$, which has ten values. Its complement $X \le 2$ has only three, $\{0, 1, 2\}$.
**Step:** $f(0) = \left(\tfrac56\right)^{12} \approx 0.11216$ and $f(1) = 12 \cdot \tfrac16 \cdot \left(\tfrac56\right)^{11} \approx 0.26918$.
**Step:** $f(2) = 66 \cdot \left(\tfrac16\right)^2 \left(\tfrac56\right)^{10} \approx 0.29609$, so $P(X \le 2) \approx 0.67743$.
**Step:** $P(X > 2) = 1 - 0.67743 = 0.32257$, which rounds to $0.323$. The mean is $np = 2$, so "more than the mean" happening about a third of the time is reasonable.


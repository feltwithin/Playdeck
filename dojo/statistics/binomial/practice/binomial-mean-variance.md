:: id=binomial-mean-variance-01 kp=binomial-mean-variance d=1 section=binomial-mean-variance-sec1
? A sensor fires an alarm on $62\%$ of cold starts. Let $X = 1$ if the next cold start fires the alarm and $X = 0$ if not. By modeling this as a Bernoulli trial, find $E[X]$.

**Answer:** 0.62

**Solution:**
**Step:** Recall that for a Bernoulli variable $X \sim \text{Bernoulli}(p)$, the mean comes from the definition $E[X] = 1 \cdot p + 0 \cdot (1-p) = p$.
**Step:** The alarm firing is coded $X = 1$ and happens with probability $0.62$, so $p = 0.62$.
**Step:** Therefore $E[X] = p = 0.62$.

---

:: id=binomial-mean-variance-02 kp=binomial-mean-variance d=1 section=binomial-mean-variance-sec1
? A fair die is rolled once. Let $X = 1$ if it shows a $6$ and $X = 0$ otherwise. Find $E[X]$. Give an exact fraction.

**Answer:** \frac{1}{6}

**Solution:**
**Step:** Recall that for $X \sim \text{Bernoulli}(p)$, $E[X] = 1 \cdot p + 0 \cdot (1-p) = p$.
**Step:** One face out of six is a success, so $p = \dfrac16$ and $X \sim \text{Bernoulli}\left(\tfrac16\right)$.
**Step:** $E[X] = p = \dfrac16$. This is the long-run fraction of rolls that show a $6$.

---

:: id=binomial-mean-variance-03 kp=binomial-mean-variance d=1 section=binomial-mean-variance-sec1
? One card is drawn at random from a shuffled standard deck of $52$ cards. Let $X = 1$ if it is an ace and $X = 0$ otherwise. Find $E[X]$. Give an exact fraction.

**Answer:** \frac{1}{13}

**Solution:**
**Step:** Recall that for a Bernoulli variable, $E[X] = p$, the probability of the outcome coded as $1$.
**Step:** There are $4$ aces among $52$ equally likely cards, so $p = \dfrac{4}{52} = \dfrac{1}{13}$ and $X \sim \text{Bernoulli}\left(\tfrac{1}{13}\right)$.
**Step:** The mean of a Bernoulli variable is its success probability, so $E[X] = \dfrac{1}{13}$. This is the long-run fraction of draws that are aces.

---

:: id=binomial-mean-variance-04 kp=binomial-mean-variance d=2 section=binomial-mean-variance-sec1
? A bin has $30$ chips and $9$ of them are defective. One chip is drawn at random. Let $X = 1$ if it is defective and $X = 0$ if not. By modeling this as a Bernoulli trial, find $E[X]$.

**Answer:** 0.3

**Solution:**
**Step:** Recall that $E[X] = p$ for $X \sim \text{Bernoulli}(p)$, so the first job is to find $p$ from the story.
**Step:** All chips are equally likely to be drawn and $9$ of the $30$ are defective, so $p = \dfrac{9}{30} = 0.3$ and $X \sim \text{Bernoulli}(0.3)$.
**Step:** The mean of a Bernoulli variable is its success probability, so $E[X] = 0.3$. This is the long-run fraction of draws that are defective.

---

:: id=binomial-mean-variance-05 kp=binomial-mean-variance d=2 section=binomial-mean-variance-sec2
? Let $X \sim \text{Bernoulli}(0.2)$. Find $\text{Var}[X]$.

**Answer:** 0.16

**Solution:**
**Step:** Recall that for $X \sim \text{Bernoulli}(p)$, $E[X] = p$ and $E[X^2] = p$ (since $X^2 = X$ when $X$ is $0$ or $1$). Then
$$\text{Var}[X] = E[X^2] - (E[X])^2 = p - p^2 = p(1-p).$$
**Step:** Substitute $p = 0.2$ and $1 - p = 0.8$.
**Step:** $\text{Var}[X] = 0.2 \times 0.8 = 0.16$.

---

:: id=binomial-mean-variance-06 kp=binomial-mean-variance d=2 section=binomial-mean-variance-sec2
? A coin lands heads on $3$ out of every $10$ tosses on average. Let $X = 1$ if a toss is heads and $X = 0$ if tails. Find $\text{Var}[X]$.

**Answer:** 0.21

**Solution:**
**Step:** Recall that for a Bernoulli variable, $\text{Var}[X] = p(1-p)$, where $p$ is the probability of the outcome coded $1$.
**Step:** Heads is coded $1$ and happens $3$ times in $10$, so $p = 0.3$ and $1 - p = 0.7$.
**Step:** $\text{Var}[X] = 0.3 \times 0.7 = 0.21$.

---

:: id=binomial-mean-variance-07 kp=binomial-mean-variance d=2 section=binomial-mean-variance-sec2
? Let $X \sim \text{Bernoulli}(0.1)$. Find $\text{SD}[X]$.

**Answer:** 0.3

**Solution:**
**Step:** Recall that for $X \sim \text{Bernoulli}(p)$, $\text{Var}[X] = p(1-p)$ and the standard deviation is its square root, $\text{SD}[X] = \sqrt{p(1-p)}$.
**Step:** The variance is $0.1 \times 0.9 = 0.09$.
**Step:** $\text{SD}[X] = \sqrt{0.09} = 0.3$.

---

:: id=binomial-mean-variance-08 kp=binomial-mean-variance d=3 section=binomial-mean-variance-sec2
? A fair die is rolled once. Let $X = 1$ if it shows a $1$ and $X = 0$ otherwise. Find $\text{SD}[X]$, to $3$ decimal places.

**Answer:** 0.373
**Tolerance:** 0.0005

**Solution:**
**Step:** Recall that for $X \sim \text{Bernoulli}(p)$, $\text{SD}[X] = \sqrt{p(1-p)}$.
**Step:** One face of six is a success, so $p = \dfrac16$ and $1 - p = \dfrac56$.
**Step:** The variance is $\dfrac16 \times \dfrac56 = \dfrac{5}{36} \approx 0.13889$.
**Step:** $\text{SD}[X] = \sqrt{\dfrac{5}{36}} = \dfrac{\sqrt5}{6} \approx 0.373$.
**Step:** Check: the standard deviation of a Bernoulli variable cannot exceed $0.5$ (its value at $p = 0.5$), and $0.373$ is below that.

---

:: id=binomial-mean-variance-09 kp=binomial-mean-variance d=3 section=binomial-mean-variance-sec2
? $35\%$ of packets on a link are retransmitted. Let $X = 1$ if the next packet is retransmitted and $X = 0$ if not. Find $\text{SD}[X]$, to $3$ decimal places.

**Answer:** 0.477
**Tolerance:** 0.0005

**Solution:**
**Step:** Recall that for $X \sim \text{Bernoulli}(p)$, $\text{SD}[X] = \sqrt{p(1-p)}$.
**Step:** Retransmission is coded $1$, so the success probability is $p = 0.35$ and the failure probability is $1 - p = 0.65$.
**Step:** First find the variance, because the standard deviation is its square root: $\text{Var}[X] = 0.35 \times 0.65 = 0.2275$.
**Step:** Now take the square root: $\text{SD}[X] = \sqrt{0.2275} \approx 0.47697$, which rounds to $0.477$.

---

:: id=binomial-mean-variance-10 kp=binomial-mean-variance d=2 section=binomial-mean-variance-sec2
? Let $X \sim \text{Bernoulli}(0.85)$. Find $\text{Var}[X]$.

**Answer:** 0.1275

**Solution:**
**Step:** Recall that for $X \sim \text{Bernoulli}(p)$, $\text{Var}[X] = p(1-p)$.
**Step:** With $p = 0.85$ the failure probability is $1 - p = 0.15$.
**Step:** $\text{Var}[X] = 0.85 \times 0.15 = 0.1275$. The variance is small because the outcome is nearly always $1$.

---

:: id=binomial-mean-variance-11 kp=binomial-mean-variance d=1 section=binomial-mean-variance-sec3
? Let $X \sim B(10, 0.3)$. Find $E[X]$.

**Answer:** 3

**Solution:**
**Step:** Recall that for a binomial variable $X \sim B(n, p)$, the mean is $E[X] = np$: the number of trials times the success probability.
**Step:** Read the parameters from $X \sim B(10, 0.3)$: the number of trials is $n = 10$ and the success probability is $p = 0.3$.
**Step:** Multiply: $E[X] = 10 \times 0.3 = 3$. On average, three of the ten trials succeed.

---

:: id=binomial-mean-variance-12 kp=binomial-mean-variance d=1 section=binomial-mean-variance-sec3
? Each of $50$ components fails independently with probability $0.04$. What is the mean number of failed components?

**Answer:** 2

**Solution:**
**Step:** Recall that for $X \sim B(n, p)$, $E[X] = np$.
**Step:** Let $X$ be the number of failures. There are $n = 50$ independent components and a failure has probability $p = 0.04$, so $X \sim B(50, 0.04)$.
**Step:** $E[X] = 50 \times 0.04 = 2$.

---

:: id=binomial-mean-variance-13 kp=binomial-mean-variance d=2 section=binomial-mean-variance-sec3
? A fair die is rolled $9$ times. What is the mean number of rolls that show a prime number?

**Answer:** 4.5

**Solution:**
**Step:** Recall that for $X \sim B(n, p)$, $E[X] = np$, so we need $n$ and $p$.
**Step:** The primes on a die are $2$, $3$ and $5$, so $p = \dfrac36 = \dfrac12$. There are $n = 9$ rolls.
**Step:** $E[X] = 9 \times \dfrac12 = 4.5$.
**Step:** The mean need not be a whole number. It is the average count over many sets of $9$ rolls.

---

:: id=binomial-mean-variance-14 kp=binomial-mean-variance d=2 section=binomial-mean-variance-sec3
? A basketball player makes each free throw with probability $0.75$, independently. What is the mean number of throws made out of $16$?

**Answer:** 12

**Solution:**
**Step:** Recall that for a binomial variable $X \sim B(n, p)$, the mean is $E[X] = np$, the number of trials times the success probability.
**Step:** Let $X$ be the number of throws made. There are $n = 16$ independent throws and each is made with $p = 0.75$, so $X \sim B(16, 0.75)$.
**Step:** $E[X] = 16 \times 0.75 = 12$. In the long run the player makes three quarters of the throws.

---

:: id=binomial-mean-variance-15 kp=binomial-mean-variance d=2 section=binomial-mean-variance-sec3
? A fair die is rolled $18$ times. What is the mean number of times a $6$ appears?

**Answer:** 3

**Solution:**
**Step:** Recall that for a binomial variable $X \sim B(n, p)$, the mean is $E[X] = np$, the number of trials times the success probability.
**Step:** On each roll a success is a $6$, so $p = \dfrac16$, and there are $n = 18$ rolls, so $X \sim B\left(18, \tfrac16\right)$.
**Step:** $E[X] = 18 \times \dfrac16 = 3$. A $6$ comes up once in every six rolls on average, and $18$ rolls is three sixes.

---

:: id=binomial-mean-variance-16 kp=binomial-mean-variance d=3 section=binomial-mean-variance-sec3
? A fair die is rolled $20$ times. What is the mean number of rolls that show a number greater than $2$? Give an exact fraction.

**Answer:** \frac{40}{3}

**Solution:**
**Step:** Recall that for $X \sim B(n, p)$, $E[X] = np$. The first task is to find $p$ from the wording.
**Step:** "Greater than $2$" means $3, 4, 5, 6$, which is $4$ faces, so $p = \dfrac46 = \dfrac23$. There are $n = 20$ rolls.
**Step:** $E[X] = 20 \times \dfrac23 = \dfrac{40}{3}$.
**Step:** As a check, $\dfrac{40}{3} \approx 13.3$ is two thirds of $20$, as it should be.

---

:: id=binomial-mean-variance-17 kp=binomial-mean-variance d=1 section=binomial-mean-variance-sec4
? Let $X \sim B(16, 0.25)$. Find $\text{Var}[X]$.

**Answer:** 3

**Solution:**
**Step:** Recall that for $X \sim B(n, p)$, the variance is $\text{Var}[X] = np(1-p)$: the mean $np$ times the failure probability $1 - p$.
**Step:** Read the parameters: $n = 16$ trials, success probability $p = 0.25$ and failure probability $1 - p = 0.75$.
**Step:** $\text{Var}[X] = 16 \times 0.25 \times 0.75 = 4 \times 0.75 = 3$.

---

:: id=binomial-mean-variance-18 kp=binomial-mean-variance d=1 section=binomial-mean-variance-sec4
? Each of $10$ boards fails a test independently with probability $0.2$. What is the variance of the number of boards that fail?

**Answer:** 1.6

**Solution:**
**Step:** Recall that for $X \sim B(n, p)$, $\text{Var}[X] = np(1-p)$.
**Step:** Let $X$ be the number of failures. There are $n = 10$ boards and a failure has probability $p = 0.2$, so $1 - p = 0.8$.
**Step:** $\text{Var}[X] = 10 \times 0.2 \times 0.8 = 2 \times 0.8 = 1.6$. The mean is $np = 2$, and the variance is smaller than the mean, as it always is.

---

:: id=binomial-mean-variance-19 kp=binomial-mean-variance d=2 section=binomial-mean-variance-sec4
? A fair die is rolled $15$ times. What is the variance of the number of rolls that show a multiple of $3$? Give an exact fraction.

**Answer:** \frac{10}{3}

**Solution:**
**Step:** Recall that for $X \sim B(n, p)$, $\text{Var}[X] = np(1-p)$.
**Step:** The multiples of $3$ on a die are $3$ and $6$, so $p = \dfrac26 = \dfrac13$ and $1 - p = \dfrac23$. There are $n = 15$ rolls.
**Step:** $\text{Var}[X] = 15 \times \dfrac13 \times \dfrac23 = 5 \times \dfrac23 = \dfrac{10}{3}$.

---

:: id=binomial-mean-variance-20 kp=binomial-mean-variance d=2 section=binomial-mean-variance-sec4
? An archer hits the target with probability $0.8$ on each of $25$ independent shots. What is the variance of the number of hits?

**Answer:** 4

**Solution:**
**Step:** Recall that for $X \sim B(n, p)$, $\text{Var}[X] = np(1-p)$.
**Step:** Let $X$ be the number of hits. There are $n = 25$ independent shots, a hit has probability $p = 0.8$ and a miss has $1 - p = 0.2$.
**Step:** Multiply the three factors: $\text{Var}[X] = 25 \times 0.8 \times 0.2 = 20 \times 0.2 = 4$.

---

:: id=binomial-mean-variance-21 kp=binomial-mean-variance d=3 section=binomial-mean-variance-sec4
? A fair die is rolled $24$ times. What is the variance of the number of rolls that show a number greater than $2$? Give an exact fraction.

**Answer:** \frac{16}{3}

**Solution:**
**Step:** Recall that for $X \sim B(n, p)$, $\text{Var}[X] = np(1-p)$. We must find $p$ first.
**Step:** "Greater than $2$" is $3, 4, 5, 6$, so $p = \dfrac46 = \dfrac23$ and $1 - p = \dfrac13$. There are $n = 24$ rolls.
**Step:** $\text{Var}[X] = 24 \times \dfrac23 \times \dfrac13 = 16 \times \dfrac13 = \dfrac{16}{3}$.
**Step:** Check: the variance is smaller than the mean $np = 16$, as it must be, since it equals the mean times $(1-p)$.

---

:: id=binomial-mean-variance-22 kp=binomial-mean-variance d=1 section=binomial-mean-variance-sec5
? Let $X \sim B(16, 0.5)$. Find $\text{SD}[X]$.

**Answer:** 2

**Solution:**
**Step:** Recall that for $X \sim B(n, p)$, $\text{Var}[X] = np(1-p)$ and the standard deviation is its square root: $\text{SD}[X] = \sqrt{np(1-p)}$.
**Step:** The variance is $16 \times 0.5 \times 0.5 = 4$.
**Step:** $\text{SD}[X] = \sqrt{4} = 2$.

---

:: id=binomial-mean-variance-23 kp=binomial-mean-variance d=2 section=binomial-mean-variance-sec5
? $5\%$ of eggs in a store are cracked. A customer buys a carton of $20$. Find the standard deviation of the number of cracked eggs, to $3$ decimal places.

**Answer:** 0.975
**Tolerance:** 0.0005

**Solution:**
**Step:** Recall that for $X \sim B(n, p)$, $\text{SD}[X] = \sqrt{np(1-p)}$.
**Step:** Let $X$ be the number of cracked eggs. There are $n = 20$ eggs, a cracked egg has probability $p = 0.05$, and $1 - p = 0.95$.
**Step:** First find the variance, because the standard deviation is its square root: $20 \times 0.05 \times 0.95 = 0.95$.
**Step:** Take the square root: $\text{SD}[X] = \sqrt{0.95} \approx 0.975$.

---

:: id=binomial-mean-variance-24 kp=binomial-mean-variance d=2 section=binomial-mean-variance-sec5
? A fair die is rolled $14$ times. Find the standard deviation of the number of rolls that show a $1$ or a $2$, to $3$ decimal places.

**Answer:** 1.764
**Tolerance:** 0.0005

**Solution:**
**Step:** Recall that for $X \sim B(n, p)$, $\text{SD}[X] = \sqrt{np(1-p)}$.
**Step:** A success is a $1$ or $2$, so $p = \dfrac26 = \dfrac13$ and $1 - p = \dfrac23$. There are $n = 14$ rolls.
**Step:** The variance is $14 \times \dfrac13 \times \dfrac23 = \dfrac{28}{9} \approx 3.1111$.
**Step:** $\text{SD}[X] = \sqrt{\dfrac{28}{9}} \approx 1.764$.

---

:: id=binomial-mean-variance-25 kp=binomial-mean-variance d=3 section=binomial-mean-variance-sec5
? Each of $30$ solder joints is faulty independently with probability $0.1$. Find the standard deviation of the number of faulty joints, to $3$ decimal places.

**Answer:** 1.643
**Tolerance:** 0.0005

**Solution:**
**Step:** Recall that for $X \sim B(n, p)$, $\text{SD}[X] = \sqrt{np(1-p)}$.
**Step:** Let $X$ be the number of faulty joints, $X \sim B(30, 0.1)$, so $1 - p = 0.9$.
**Step:** The variance is $30 \times 0.1 \times 0.9 = 2.7$.
**Step:** $\text{SD}[X] = \sqrt{2.7} \approx 1.643$.
**Step:** Sanity check: the mean is $np = 3$, and a standard deviation of about $1.6$ means most runs show roughly $1$ to $5$ faulty joints.

---

:: id=binomial-mean-variance-26 kp=binomial-mean-variance d=3 section=binomial-mean-variance-sec5
? A machine produces a good part with probability $0.6$. In a run of $12$ independent parts, find the standard deviation of the number of **defective** parts, to $3$ decimal places.

**Answer:** 1.697
**Tolerance:** 0.0005

**Solution:**
**Step:** Recall that for $X \sim B(n, p)$, $\text{SD}[X] = \sqrt{np(1-p)}$, where $p$ is the probability of the outcome we count.
**Step:** We count defective parts, so $p = 1 - 0.6 = 0.4$ and $1 - p = 0.6$. With $n = 12$, $X \sim B(12, 0.4)$.
**Step:** The variance is $12 \times 0.4 \times 0.6 = 2.88$.
**Step:** $\text{SD}[X] = \sqrt{2.88} \approx 1.697$. Counting good parts instead would use $p = 0.6$ and give the same variance, so the same standard deviation.

---

:: id=binomial-mean-variance-27 kp=binomial-mean-variance d=4 section=binomial-mean-variance-sec3
? A unit works only if both of its independent components work. The components work with probabilities $0.9$ and $0.8$. Fifty units are built independently. What is the mean number of working units?

**Answer:** 36

**Solution:**
**Step:** Recall that for $X \sim B(n, p)$, $E[X] = np$. Here $p$ is the probability that **one unit** works, which we must find before we can use the formula.
**Step:** A unit works when both components work. By the multiplication rule for independent events, $p = 0.9 \times 0.8 = 0.72$.
**Step:** The $50$ units are independent trials with the same $p$, so the number that work is $X \sim B(50, 0.72)$.
**Step:** $E[X] = 50 \times 0.72 = 36$.

---

:: id=binomial-mean-variance-28 kp=binomial-mean-variance d=4 section=binomial-mean-variance-sec4
? Two independent sensors flag an event on any given day with probabilities $0.1$ and $0.3$. A day is "flagged" if at least one sensor flags. Over $40$ independent days, find the variance of the number of flagged days.

**Answer:** 9.324
**Tolerance:** 0.0005

**Solution:**
**Step:** Recall that for $X \sim B(n, p)$, $\text{Var}[X] = np(1-p)$, and that $p$ is the probability that **one day** is flagged.
**Step:** "At least one sensor flags" is a union. By the addition rule, $p = 0.1 + 0.3 - P(\text{both})$, and the sensors are independent, so $P(\text{both}) = 0.1 \times 0.3 = 0.03$.
**Step:** So $p = 0.1 + 0.3 - 0.03 = 0.37$ and $1 - p = 0.63$.
**Step:** The $40$ days are independent trials with the same $p$, so $X \sim B(40, 0.37)$.
**Step:** $\text{Var}[X] = 40 \times 0.37 \times 0.63 = 14.8 \times 0.63 = 9.324$.

---

:: id=binomial-mean-variance-29 kp=binomial-mean-variance d=5 section=binomial-mean-variance-sec5
? A unit passes inspection if at least one of two independent tests is passed. The tests are passed with probabilities $0.6$ and $0.5$. Seventy-five units are inspected independently. Find the standard deviation of the number of units that pass inspection, to $3$ decimal places.

**Answer:** 3.464
**Tolerance:** 0.0005

**Solution:**
**Step:** Recall that for $X \sim B(n, p)$, $\text{SD}[X] = \sqrt{np(1-p)}$. We need the probability $p$ that **one unit** passes inspection.
**Step:** "At least one test is passed" is a union of independent events. By the addition rule, $p = 0.6 + 0.5 - 0.6 \times 0.5$.
**Step:** $0.6 \times 0.5 = 0.3$ is the overlap, so $p = 1.1 - 0.3 = 0.8$.
**Step:** Check by the complement: failing both tests has probability $0.4 \times 0.5 = 0.2$, and $1 - 0.2 = 0.8$. So $X \sim B(75, 0.8)$.
**Step:** The variance is $75 \times 0.8 \times 0.2 = 12$, so $\text{SD}[X] = \sqrt{12} \approx 3.464$.

---

:: id=binomial-mean-variance-30 kp=binomial-mean-variance d=2 section=binomial-mean-variance-sec3
? Let $X \sim B(12, 0.25)$. Fill in the working for the mean.

**Template:** $E[X] = np = \blank{12} \cdot \blank{0.25} = \blank{3}$

**Solution:**
**Step:** Recall that for $X \sim B(n, p)$ the mean is $E[X] = np$: the number of trials times the success probability.
**Step:** The first factor is the number of trials, $n = 12$, and the second is the success probability, $p = 0.25$.
**Step:** The product is $12 \times 0.25 = 3$.

---

:: id=binomial-mean-variance-31 kp=binomial-mean-variance d=3 section=binomial-mean-variance-sec4
? Let $X \sim B(24, 0.25)$. Fill in the working for the variance.

**Template:** $\text{Var}[X] = np(1-p) = \blank{24} \cdot \blank{0.25} \cdot \blank{0.75} = \blank{4.5}$

**Solution:**
**Step:** Recall that for $X \sim B(n, p)$ the variance is $\text{Var}[X] = np(1-p)$.
**Step:** The three factors are the number of trials $n = 24$, the success probability $p = 0.25$, and the failure probability $1 - p = 0.75$.
**Step:** $24 \times 0.25 = 6$, and then $6 \times 0.75 = 4.5$.
**Step:** The mean here is $np = 6$, and the variance $4.5$ is the mean times $0.75$, which is smaller as it must be.

---

:: id=binomial-mean-variance-32 kp=binomial-mean-variance d=4 section=binomial-mean-variance-sec2
? Let $X \sim \text{Bernoulli}(0.5)$ and $Y \sim \text{Bernoulli}(0.6)$ be independent, and let $W = 1$ if both $X = 1$ and $Y = 1$, and $W = 0$ otherwise. Find $\text{SD}[W]$, to $3$ decimal places.

**Answer:** 0.458
**Tolerance:** 0.0005

**Solution:**
**Step:** Recall that a variable that is $1$ on an event and $0$ otherwise is Bernoulli, with $p$ equal to the probability of the event, and $\text{SD}[W] = \sqrt{p(1-p)}$.
**Step:** The event is $X = 1 \cap Y = 1$. By the multiplication rule for independent events, $p = 0.5 \times 0.6 = 0.3$, so $W \sim \text{Bernoulli}(0.3)$.
**Step:** The variance is $0.3 \times 0.7 = 0.21$.
**Step:** $\text{SD}[W] = \sqrt{0.21} \approx 0.458$.

---

:: id=binomial-mean-variance-33 kp=binomial-mean-variance d=4 section=binomial-mean-variance-sec4
? Each of $3$ independent sensors flags an event on a given day with probability $0.2$. A day is an "alert day" if at least one sensor flags. Over $30$ independent days, find the variance of the number of alert days, to $3$ decimal places.

**Answer:** 7.496
**Tolerance:** 0.0005

**Solution:**
**Step:** Recall that for $X \sim B(n, p)$, $\text{Var}[X] = np(1-p)$, where $p$ is the probability that one day is an alert day.
**Step:** "At least one of three flags" has several cases, so use the complement: no sensor flags. By independence, that has probability $0.8^3 = 0.512$.
**Step:** So $p = 1 - 0.512 = 0.488$ and $1 - p = 0.512$.
**Step:** The $30$ days are independent trials with the same $p$, so $X \sim B(30, 0.488)$.
**Step:** $\text{Var}[X] = 30 \times 0.488 \times 0.512 = 30 \times 0.249856 \approx 7.496$.


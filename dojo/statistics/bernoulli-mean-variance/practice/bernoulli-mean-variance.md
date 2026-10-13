:: id=binomial-mean-variance-01 kp=bernoulli-mean-variance d=1 section=bernoulli-mean-variance-sec1
? A sensor fires an alarm on $62\%$ of cold starts. Let $X = 1$ if the next cold start fires the alarm and $X = 0$ if not. By modeling this as a Bernoulli trial, find $E[X]$.

**Answer:** 0.62

**Solution:**
**Step:** Recall that for a Bernoulli variable $X \sim \text{Bernoulli}(p)$, the mean comes from the definition $E[X] = 1 \cdot p + 0 \cdot (1-p) = p$.
**Step:** The alarm firing is coded $X = 1$ and happens with probability $0.62$, so $p = 0.62$.
**Step:** Therefore $E[X] = p = 0.62$.

---

:: id=binomial-mean-variance-02 kp=bernoulli-mean-variance d=1 section=bernoulli-mean-variance-sec1
? A fair die is rolled once. Let $X = 1$ if it shows a $6$ and $X = 0$ otherwise. Find $E[X]$. Give an exact fraction.

**Answer:** \frac{1}{6}

**Solution:**
**Step:** Recall that for $X \sim \text{Bernoulli}(p)$, $E[X] = 1 \cdot p + 0 \cdot (1-p) = p$.
**Step:** One face out of six is a success, so $p = \dfrac16$ and $X \sim \text{Bernoulli}\left(\tfrac16\right)$.
**Step:** $E[X] = p = \dfrac16$. This is the long-run fraction of rolls that show a $6$.

---

:: id=binomial-mean-variance-03 kp=bernoulli-mean-variance d=1 section=bernoulli-mean-variance-sec1
? One card is drawn at random from a shuffled standard deck of $52$ cards. Let $X = 1$ if it is an ace and $X = 0$ otherwise. Find $E[X]$. Give an exact fraction.

**Answer:** \frac{1}{13}

**Solution:**
**Step:** Recall that for a Bernoulli variable, $E[X] = p$, the probability of the outcome coded as $1$.
**Step:** There are $4$ aces among $52$ equally likely cards, so $p = \dfrac{4}{52} = \dfrac{1}{13}$ and $X \sim \text{Bernoulli}\left(\tfrac{1}{13}\right)$.
**Step:** The mean of a Bernoulli variable is its success probability, so $E[X] = \dfrac{1}{13}$. This is the long-run fraction of draws that are aces.

---

:: id=binomial-mean-variance-04 kp=bernoulli-mean-variance d=2 section=bernoulli-mean-variance-sec1
? A bin has $30$ chips and $9$ of them are defective. One chip is drawn at random. Let $X = 1$ if it is defective and $X = 0$ if not. By modeling this as a Bernoulli trial, find $E[X]$.

**Answer:** 0.3

**Solution:**
**Step:** Recall that $E[X] = p$ for $X \sim \text{Bernoulli}(p)$, so the first job is to find $p$ from the story.
**Step:** All chips are equally likely to be drawn and $9$ of the $30$ are defective, so $p = \dfrac{9}{30} = 0.3$ and $X \sim \text{Bernoulli}(0.3)$.
**Step:** The mean of a Bernoulli variable is its success probability, so $E[X] = 0.3$. This is the long-run fraction of draws that are defective.

---

:: id=binomial-mean-variance-05 kp=bernoulli-mean-variance d=2 section=bernoulli-mean-variance-sec2
? Let $X \sim \text{Bernoulli}(0.2)$. Find $\text{Var}[X]$.

**Answer:** 0.16

**Solution:**
**Step:** Recall that for $X \sim \text{Bernoulli}(p)$, $E[X] = p$ and $E[X^2] = p$ (since $X^2 = X$ when $X$ is $0$ or $1$). Then
$$\text{Var}[X] = E[X^2] - (E[X])^2 = p - p^2 = p(1-p).$$
**Step:** Substitute $p = 0.2$ and $1 - p = 0.8$.
**Step:** $\text{Var}[X] = 0.2 \times 0.8 = 0.16$.

---

:: id=binomial-mean-variance-06 kp=bernoulli-mean-variance d=2 section=bernoulli-mean-variance-sec2
? A coin lands heads on $3$ out of every $10$ tosses on average. Let $X = 1$ if a toss is heads and $X = 0$ if tails. Find $\text{Var}[X]$.

**Answer:** 0.21

**Solution:**
**Step:** Recall that for a Bernoulli variable, $\text{Var}[X] = p(1-p)$, where $p$ is the probability of the outcome coded $1$.
**Step:** Heads is coded $1$ and happens $3$ times in $10$, so $p = 0.3$ and $1 - p = 0.7$.
**Step:** $\text{Var}[X] = 0.3 \times 0.7 = 0.21$.

---

:: id=binomial-mean-variance-07 kp=bernoulli-mean-variance d=2 section=bernoulli-mean-variance-sec2
? Let $X \sim \text{Bernoulli}(0.1)$. Find $\text{SD}[X]$.

**Answer:** 0.3

**Solution:**
**Step:** Recall that for $X \sim \text{Bernoulli}(p)$, $\text{Var}[X] = p(1-p)$ and the standard deviation is its square root, $\text{SD}[X] = \sqrt{p(1-p)}$.
**Step:** The variance is $0.1 \times 0.9 = 0.09$.
**Step:** $\text{SD}[X] = \sqrt{0.09} = 0.3$.

---

:: id=binomial-mean-variance-08 kp=bernoulli-mean-variance d=3 section=bernoulli-mean-variance-sec2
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

:: id=binomial-mean-variance-09 kp=bernoulli-mean-variance d=3 section=bernoulli-mean-variance-sec2
? $35\%$ of packets on a link are retransmitted. Let $X = 1$ if the next packet is retransmitted and $X = 0$ if not. Find $\text{SD}[X]$, to $3$ decimal places.

**Answer:** 0.477
**Tolerance:** 0.0005

**Solution:**
**Step:** Recall that for $X \sim \text{Bernoulli}(p)$, $\text{SD}[X] = \sqrt{p(1-p)}$.
**Step:** Retransmission is coded $1$, so the success probability is $p = 0.35$ and the failure probability is $1 - p = 0.65$.
**Step:** First find the variance, because the standard deviation is its square root: $\text{Var}[X] = 0.35 \times 0.65 = 0.2275$.
**Step:** Now take the square root: $\text{SD}[X] = \sqrt{0.2275} \approx 0.47697$, which rounds to $0.477$.

---

:: id=binomial-mean-variance-10 kp=bernoulli-mean-variance d=2 section=bernoulli-mean-variance-sec2
? Let $X \sim \text{Bernoulli}(0.85)$. Find $\text{Var}[X]$.

**Answer:** 0.1275

**Solution:**
**Step:** Recall that for $X \sim \text{Bernoulli}(p)$, $\text{Var}[X] = p(1-p)$.
**Step:** With $p = 0.85$ the failure probability is $1 - p = 0.15$.
**Step:** $\text{Var}[X] = 0.85 \times 0.15 = 0.1275$. The variance is small because the outcome is nearly always $1$.

---
:: id=binomial-mean-variance-32 kp=bernoulli-mean-variance d=4 section=bernoulli-mean-variance-sec2
? Let $X \sim \text{Bernoulli}(0.5)$ and $Y \sim \text{Bernoulli}(0.6)$ be independent, and let $W = 1$ if both $X = 1$ and $Y = 1$, and $W = 0$ otherwise. Find $\text{SD}[W]$, to $3$ decimal places.

**Answer:** 0.458
**Tolerance:** 0.0005

**Solution:**
**Step:** Recall that a variable that is $1$ on an event and $0$ otherwise is Bernoulli, with $p$ equal to the probability of the event, and $\text{SD}[W] = \sqrt{p(1-p)}$.
**Step:** The event is $X = 1 \cap Y = 1$. By the multiplication rule for independent events, $p = 0.5 \times 0.6 = 0.3$, so $W \sim \text{Bernoulli}(0.3)$.
**Step:** The variance is $0.3 \times 0.7 = 0.21$.
**Step:** $\text{SD}[W] = \sqrt{0.21} \approx 0.458$.

---

:: id=bernoulli-mean-variance-01 kp=bernoulli-mean-variance d=1 section=bernoulli-mean-variance-sec1
? $18\%$ of a city's buses run late. Let $X = 1$ if the next bus runs late and $X = 0$ if it is on time. By modeling this as a Bernoulli trial, find $E[X]$.

**Answer:** 0.18

**Solution:**
**Step:** Recall that for $X \sim \text{Bernoulli}(p)$, $E[X] = 1 \cdot p + 0 \cdot (1-p) = p$.
**Step:** Running late is coded $X = 1$ and has probability $0.18$, so $p = 0.18$.
**Step:** Therefore $E[X] = 0.18$: over many buses, the average of $X$ is the fraction that run late.

---

:: id=bernoulli-mean-variance-02 kp=bernoulli-mean-variance d=3 section=bernoulli-mean-variance-sec1
? A player draws one card from a standard deck of $52$ and wins if it is a red ace or a black king. Let $X = 1$ if the player wins and $X = 0$ otherwise. Find $E[X]$. Give an exact fraction.

**Answer:** \frac{1}{13}

**Solution:**
**Step:** Recall that for a Bernoulli variable $E[X] = p$, so the work is in finding $p$ from the cards.
**Step:** The red aces are the ace of hearts and the ace of diamonds: $2$ cards. The black kings are the king of spades and the king of clubs: $2$ more. No card is in both groups.
**Step:** So $4$ of the $52$ cards win, and $p = \dfrac{4}{52} = \dfrac{1}{13}$.
**Step:** $E[X] = p = \dfrac{1}{13}$.

---

:: id=bernoulli-mean-variance-03 kp=bernoulli-mean-variance d=4 section=bernoulli-mean-variance-sec1
? A unit passes if it passes at least one of two independent tests. It passes the first with probability $0.7$ and the second with probability $0.4$. Let $X = 1$ if a unit passes and $X = 0$ otherwise. Find $E[X]$.

**Answer:** 0.82

**Solution:**
**Step:** Recall that $E[X] = p$ for a Bernoulli variable. Here $p$ is the probability of a union, which we build first.
**Step:** By the addition rule, $p = P(A) + P(B) - P(A \cap B)$, where $A$ and $B$ are passing the two tests.
**Step:** The tests are independent, so the overlap is $0.7 \times 0.4 = 0.28$, and $p = 0.7 + 0.4 - 0.28 = 0.82$.
**Step:** Check by the complement: failing both has probability $0.3 \times 0.6 = 0.18$, and $1 - 0.18 = 0.82$.
**Step:** So $X \sim \text{Bernoulli}(0.82)$ and $E[X] = 0.82$.

---

:: id=bernoulli-mean-variance-04 kp=bernoulli-mean-variance d=2 section=bernoulli-mean-variance-sec2
? A player wins a spinner game $2$ times out of every $5$ on average. Let $X = 1$ if the player wins a game and $X = 0$ if not. By modeling one game as a Bernoulli trial, find $\text{Var}[X]$.

**Answer:** 0.24

**Solution:**
**Step:** Recall that for $X \sim \text{Bernoulli}(p)$, $\text{Var}[X] = p(1-p)$.
**Step:** Winning is coded $1$ and happens $2$ times in $5$ on average, so the success probability is $p = \dfrac25 = 0.4$ and the failure probability is $1 - p = 0.6$.
**Step:** Multiply the two: $\text{Var}[X] = 0.4 \times 0.6 = 0.24$. This is just below the largest possible Bernoulli variance, $0.25$, because $p$ is close to $\tfrac12$.

---

:: id=bernoulli-mean-variance-05 kp=bernoulli-mean-variance d=3 section=bernoulli-mean-variance-sec2
? A fair die is rolled once. Let $X = 1$ if it shows $1$, $2$, $3$ or $4$, and $X = 0$ otherwise. Find $\text{Var}[X]$. Give an exact fraction.

**Answer:** \frac{2}{9}

**Solution:**
**Step:** Recall that for $X \sim \text{Bernoulli}(p)$, $\text{Var}[X] = p(1-p)$.
**Step:** Four of the six faces are successes, so $p = \dfrac46 = \dfrac23$ and $1 - p = \dfrac13$.
**Step:** $\text{Var}[X] = \dfrac23 \times \dfrac13 = \dfrac29$.
**Step:** Swapping success and failure would give $p = \tfrac13$ and the same variance, because $p(1-p)$ does not change when $p$ and $1 - p$ swap.

---

:: id=bernoulli-mean-variance-06 kp=bernoulli-mean-variance d=4 section=bernoulli-mean-variance-sec2
? A circuit works only if both of two independent relays work. The relays work with probabilities $0.9$ and $0.5$. Let $X = 1$ if the circuit works and $X = 0$ otherwise. Find $\text{Var}[X]$.

**Answer:** 0.2475

**Solution:**
**Step:** Recall that for $X \sim \text{Bernoulli}(p)$, $\text{Var}[X] = p(1-p)$. First we need $p$, the probability that the circuit works.
**Step:** The circuit works when both relays work. They are independent, so $p = 0.9 \times 0.5 = 0.45$.
**Step:** So $X \sim \text{Bernoulli}(0.45)$ and $1 - p = 0.55$.
**Step:** $\text{Var}[X] = 0.45 \times 0.55 = 0.2475$. This is close to the largest possible value, $0.25$, because $p$ is close to $\tfrac12$.

---

:: id=bernoulli-mean-variance-07 kp=bernoulli-mean-variance d=2 section=bernoulli-mean-variance-sec2
? Let $X \sim \text{Bernoulli}(0.36)$. Find $\text{SD}[X]$.

**Answer:** 0.48

**Solution:**
**Step:** Recall that for $X \sim \text{Bernoulli}(p)$, $\text{SD}[X] = \sqrt{p(1-p)}$, the square root of the variance.
**Step:** The variance is $0.36 \times 0.64 = 0.2304$.
**Step:** $\text{SD}[X] = \sqrt{0.2304} = 0.48$, since $0.48^2 = 0.2304$.

---

:: id=bernoulli-mean-variance-08 kp=bernoulli-mean-variance d=3 section=bernoulli-mean-variance-sec2
? An eight-sided die with faces $1$ to $8$ is rolled once. Let $X = 1$ if it shows a multiple of $4$ and $X = 0$ otherwise. Find $\text{SD}[X]$, to $3$ decimal places.

**Answer:** 0.433
**Tolerance:** 0.0005

**Solution:**
**Step:** Recall that for $X \sim \text{Bernoulli}(p)$, $\text{SD}[X] = \sqrt{p(1-p)}$.
**Step:** The multiples of $4$ from $1$ to $8$ are $4$ and $8$, so $p = \dfrac28 = \dfrac14$ and $1 - p = \dfrac34$.
**Step:** The variance is $\dfrac14 \times \dfrac34 = \dfrac{3}{16} = 0.1875$.
**Step:** $\text{SD}[X] = \sqrt{0.1875} = \dfrac{\sqrt3}{4} \approx 0.433$.

---

:: id=bernoulli-mean-variance-09 kp=bernoulli-mean-variance d=5 section=bernoulli-mean-variance-sec2
? A fair coin and a biased coin that lands heads with probability $0.8$ are tossed independently. Let $X = 1$ if **exactly one** of the two coins lands heads and $X = 0$ otherwise. Find $\text{SD}[X]$.

**Answer:** 0.5

**Solution:**
**Step:** Recall that a variable that is $1$ on an event and $0$ otherwise is Bernoulli, with $\text{SD}[X] = \sqrt{p(1-p)}$. We need $p$, the probability of exactly one head.
**Step:** Exactly one head happens in two separate ways: the fair coin heads and the biased coin tails, or the fair coin tails and the biased coin heads.
**Step:** By independence, the first way has probability $0.5 \times 0.2 = 0.1$ and the second $0.5 \times 0.8 = 0.4$. They cannot both happen, so $p = 0.1 + 0.4 = 0.5$.
**Step:** The variance is $0.5 \times 0.5 = 0.25$.
**Step:** $\text{SD}[X] = \sqrt{0.25} = 0.5$, the largest a Bernoulli standard deviation can be.

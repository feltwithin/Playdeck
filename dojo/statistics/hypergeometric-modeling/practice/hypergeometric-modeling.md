:: id=hypergeometric-pmf-07 kp=hypergeometric-modeling d=1 section=hypergeometric-modeling-sec1
? Which of the following can be modeled as a hypergeometric random variable?

I. The number of faulty chips among $6$ chips drawn at random from a box of $40$ chips, $7$ of them faulty.

II. The number of tosses of a coin until the first head.

III. The number of emails received in an hour.

1. I only
2. II only
3. III only
4. I and II only
5. I and III only

**Correct:** 1

**Solution:**
**Step:** A hypergeometric variable counts successes in a fixed number of draws made without replacement from a finite population that holds exactly $K$ successes.
**Step:** Statement I fits: the box is a finite population ($N = 40$, $K = 7$) and we draw $n = 6$ chips and count the faulty ones.
**Step:** Statement II is a waiting time: the number of tosses is not fixed, since we stop at the first head. That is geometric.
**Step:** Statement III counts events over time. There is no fixed number of draws and no finite population, so it does not fit. Only I fits, option 1.

---

:: id=hypergeometric-pmf-16 kp=hypergeometric-modeling d=2 section=hypergeometric-modeling-sec1
? Which of the following can be modeled as a hypergeometric random variable?

I. The number of customers who arrive at a counter in one minute.

II. The number of defective bolts among $8$ bolts taken, without returning any, from a lot of $60$ bolts that has $5$ defective.

III. The number of defective bolts among $8$ bolts taken one at a time from the same lot, where each bolt is returned before the next is taken.

1. I only
2. II only
3. III only
4. I and II only
5. II and III only

**Correct:** 2

**Solution:**
**Step:** A hypergeometric variable counts successes among a fixed number of draws made **without replacement** from a finite population with $K$ successes.
**Step:** Statement I counts arrivals over time. There is no fixed number of draws and no finite pool, so it does not fit.
**Step:** Statement II fits: $N = 60$, $K = 5$, $n = 8$ and nothing is returned.
**Step:** Statement III uses replacement. The pool is restored after each draw, so the draws are independent with a constant probability $\tfrac{5}{60}$. That is binomial, not hypergeometric. Only II fits, option 2.

---

:: id=hypergeometric-pmf-17 kp=hypergeometric-modeling d=2 section=hypergeometric-modeling-sec1
? Which of the following can be modeled as a hypergeometric random variable?

I. The number of faulty sensors among $6$ tested from a shipment of $25$ sensors, $4$ of which are faulty (none tested twice).

II. The number of wins in $10$ spins of a wheel, where each spin wins with probability $0.2$.

III. The number of women on a committee of $5$ chosen at random from $9$ women and $11$ men.

1. I only
2. II only
3. III only
4. I and III only
5. II and III only

**Correct:** 4

**Solution:**
**Step:** Recall the three conditions: a finite population with $K$ successes, a fixed sample size drawn without replacement, and a count of successes.
**Step:** Statement I fits: $N = 25$, $K = 4$ faulty, $n = 6$ tested without repeats.
**Step:** Statement II is a count over $10$ independent spins with a constant win probability. That is binomial, not hypergeometric.
**Step:** Statement III fits: $N = 20$ people, $K = 9$ women, a committee of $n = 5$ is a sample without replacement. So I and III only, option 4.

---

:: id=hypergeometric-pmf-23 kp=hypergeometric-modeling d=3 section=hypergeometric-modeling-sec2
? A box of tiles holds $8$ oak, $7$ pine and $5$ teak tiles. Five tiles are drawn at random, one after another, with none put back. What is the probability that exactly $2$ of them are oak? Round to $4$ decimal places.

**Answer:** 0.3973
**Tolerance:** 0.00005

**Solution:**
**Step:** We count oak tiles, so oak is the success and pine and teak both count as failures. Then $X$ is hypergeometric with $f(x) = \dfrac{\binom{K}{x}\binom{N-K}{n-x}}{\binom{N}{n}}$.
**Step:** $N = 8 + 7 + 5 = 20$, $K = 8$, $n = 5$, and the failures number $N - K = 12$ (that is $7 + 5$).
**Step:** $P(X = 2) = \dfrac{\binom{8}{2}\binom{12}{3}}{\binom{20}{5}} = \dfrac{28 \cdot 220}{15504} = \dfrac{6160}{15504}$.
**Step:** $\dfrac{6160}{15504} \approx 0.3973$.

---

:: id=hypergeometric-pmf-24 kp=hypergeometric-modeling d=3 section=hypergeometric-modeling-sec2
? A company has $14$ women and $11$ men. A team of $6$ is chosen at random. What is the probability that exactly $4$ of them are women? Round to $4$ decimal places.

**Answer:** 0.3109
**Tolerance:** 0.00005

**Solution:**
**Step:** A team is a sample without replacement from a finite group, so the number of women $X$ is hypergeometric. Recall $f(x) = \dfrac{\binom{K}{x}\binom{N-K}{n-x}}{\binom{N}{n}}$.
**Step:** $N = 14 + 11 = 25$, $K = 14$ women (the successes), $n = 6$, $x = 4$. The men are the failures: $N - K = 11$, and $6 - 4 = 2$ of them are on the team.
**Step:** $P(X = 4) = \dfrac{\binom{14}{4}\binom{11}{2}}{\binom{25}{6}} = \dfrac{1001 \cdot 55}{177100} = \dfrac{55055}{177100}$.
**Step:** $\dfrac{55055}{177100} \approx 0.3109$.

---

:: id=hypergeometric-pmf-25 kp=hypergeometric-modeling d=3 section=hypergeometric-modeling-sec2
? Five cards are dealt from a standard deck of $52$ cards, which has $13$ hearts. What is the probability of exactly $2$ hearts? Round to $4$ decimal places.

**Answer:** 0.2743
**Tolerance:** 0.00005

**Solution:**
**Step:** Cards dealt from a deck are not put back, so the number of hearts $X$ is hypergeometric: $f(x) = \dfrac{\binom{K}{x}\binom{N-K}{n-x}}{\binom{N}{n}}$.
**Step:** $N = 52$, $K = 13$ hearts, $n = 5$, $x = 2$. The $52 - 13 = 39$ other cards are failures, and $5 - 2 = 3$ of them are in the hand.
**Step:** $P(X = 2) = \dfrac{\binom{13}{2}\binom{39}{3}}{\binom{52}{5}} = \dfrac{78 \cdot 9139}{2598960} = \dfrac{712842}{2598960}$.
**Step:** $\dfrac{712842}{2598960} \approx 0.2743$.

---

:: id=hypergeometric-pmf-28 kp=hypergeometric-modeling d=3 section=hypergeometric-modeling-sec1
? Which of the following can be modeled as a hypergeometric random variable?

I. The number of cards until the first heart appears when cards are turned over from a shuffled deck.

II. The number of hearts among $5$ cards dealt from a standard deck.

III. The number of defective items among $10$ taken from a production line that runs all day with a steady $2\%$ defect rate.

1. I only
2. II only
3. III only
4. I and II only
5. II and III only

**Correct:** 2

**Solution:**
**Step:** Hypergeometric needs a finite population with $K$ successes, a fixed number of draws without replacement, and a count of successes.
**Step:** Statement I is a waiting time: the number of cards turned over is not fixed, so it is not hypergeometric.
**Step:** Statement II fits: $N = 52$, $K = 13$ hearts and $n = 5$ cards dealt, none returned.
**Step:** Statement III draws from a line that keeps producing items at a steady $2\%$ rate. Each draw has the same success probability, independent of the others, so the count is binomial. Only II fits, option 2.

---

:: id=hypergeometric-pmf-29 kp=hypergeometric-modeling d=3 section=hypergeometric-modeling-sec1
? Which of the following can be modeled as a hypergeometric random variable?

I. The number of first-year students on a $4$-person panel chosen at random from a class of $30$ in which $12$ are first-years.

II. The same count, if students are chosen one at a time and a chosen student goes back into the pool before the next choice.

III. The number of your lottery numbers that are drawn when $6$ numbers are drawn from $49$ and you hold $6$ distinct numbers.

1. I only
2. II only
3. III only
4. I and II only
5. I and III only

**Correct:** 5

**Solution:**
**Step:** Hypergeometric needs a finite population with $K$ successes, a fixed sample drawn without replacement, and a count of successes.
**Step:** Statement I fits: $N = 30$, $K = 12$ first-years and a panel of $n = 4$ without repeats.
**Step:** Statement II returns each student to the pool. The draws become independent with constant probability $\tfrac{12}{30}$, which is binomial.
**Step:** Statement III fits: the $N = 49$ numbers hold $K = 6$ "yours", and $n = 6$ numbers are drawn without replacement. So I and III only, option 5.

---

:: id=hypergeometric-pmf-33 kp=hypergeometric-modeling d=4 section=hypergeometric-modeling-sec2
? A coil of cable holds $12$ red, $15$ green and $3$ yellow wires. Six wires are pulled at random, one after another, with none put back. What is the probability that at least $5$ of them are red? Round to $4$ decimal places.

**Answer:** 0.0256
**Tolerance:** 0.00005

**Solution:**
**Step:** Red is the success; green and yellow are failures. $N = 12 + 15 + 3 = 30$, $K = 12$, $n = 6$, so there are $18$ failures. The number of red wires is hypergeometric, $f(x) = \dfrac{\binom{12}{x}\binom{18}{6-x}}{\binom{30}{6}}$.
**Step:** "At least $5$" in a sample of $6$ means $X \in \{5, 6\}$, so $P(X \ge 5) = f(5) + f(6)$. The denominator is $\binom{30}{6} = 593775$.
**Step:** $f(5)$: $\binom{12}{5}\binom{18}{1} = 792 \cdot 18 = 14256$. $f(6)$: $\binom{12}{6}\binom{18}{0} = 924$.
**Step:** $P(X \ge 5) = \dfrac{14256 + 924}{593775} = \dfrac{15180}{593775} \approx 0.0256$. It is small, as expected, because the expected number of red wires is only $6 \cdot 12/30 = 2.4$.

---

:: id=hypergeometric-pmf-34 kp=hypergeometric-modeling d=4 section=hypergeometric-modeling-sec1
? Which of the following can be modeled as a hypergeometric random variable?

I. The number of hearts among the first $4$ cards turned face up from a shuffled deck.

II. The number of hearts among $4$ cards, where each card is taken from a different, freshly shuffled deck.

III. The number of blue pens in a random handful of $6$ grabbed from a box of $20$ pens, $8$ of them blue.

1. I only
2. II only
3. III only
4. I and II only
5. I and III only

**Correct:** 5

**Solution:**
**Step:** Hypergeometric means a fixed number of draws without replacement from one finite population holding $K$ successes.
**Step:** Statement I fits: one deck ($N = 52$, $K = 13$), $n = 4$ cards turned over and not returned.
**Step:** Statement II takes each card from a new deck, so the draws are independent with the same probability $\tfrac{13}{52}$. That is binomial.
**Step:** Statement III fits: a handful is a sample without replacement ($N = 20$, $K = 8$, $n = 6$). So I and III only, option 5.

---

:: id=hypergeometric-pmf-37 kp=hypergeometric-modeling d=5 section=hypergeometric-modeling-sec2
? A tray holds $14$ circuit boards, $6$ of them faulty. Four boards are inspected at random without replacement. What is the probability that more of the inspected boards are faulty than sound? Round to $4$ decimal places.

**Answer:** 0.1748
**Tolerance:** 0.00005

**Solution:**
**Step:** Let $X$ be the number of faulty boards among the $4$ inspected. Then $X \sim \text{Hypergeometric}(14, 6, 4)$, with $f(x) = \dfrac{\binom{K}{x}\binom{N-K}{n-x}}{\binom{N}{n}}$.
**Step:** Translate the words into values of $X$. The sound boards number $4 - X$. "More faulty than sound" means $X > 4 - X$, that is $X > 2$, so $X \in \{3, 4\}$.
**Step:** Now $P(X \ge 3) = f(3) + f(4)$. Here $N - K = 8$ and $\binom{14}{4} = 1001$.
**Step:** $f(3) = \dfrac{\binom{6}{3}\binom{8}{1}}{1001} = \dfrac{20 \cdot 8}{1001} = \dfrac{160}{1001}$ and $f(4) = \dfrac{\binom{6}{4}\binom{8}{0}}{1001} = \dfrac{15}{1001}$.
**Step:** $P = \dfrac{160 + 15}{1001} = \dfrac{175}{1001} \approx 0.1748$.

---

:: id=hypergeometric-modeling-01 kp=hypergeometric-modeling d=1 section=hypergeometric-modeling-sec1
? Which of these random variables can be modeled as hypergeometric?

I. The number of red cards among $5$ cards dealt from a shuffled standard deck.

II. The number of cars that pass a junction in an hour.

III. The number of rolls of a die until the first $6$.

1. I only
2. II only
3. III only
4. I and III only
5. I, II and III

**Correct:** 1

**Solution:**
**Step:** A hypergeometric variable counts the successes in a fixed number of draws made without replacement from a finite population with a known number of successes.
**Step:** Statement I deals $5$ cards without replacement from $52$ cards, $26$ of them red, and counts the red ones. It fits, with $N = 52$, $K = 26$ and $n = 5$.
**Step:** Statement II counts events over a period of time. There is no fixed number of draws and no finite population, so it does not fit.
**Step:** Statement III waits for the first $6$, which is a geometric waiting time, not a count of successes in a fixed sample. Only I fits, option 1.

---

:: id=hypergeometric-modeling-02 kp=hypergeometric-modeling d=2 section=hypergeometric-modeling-sec1
? Which of these random variables can be modeled as hypergeometric?

I. The number of misprints in today's newspaper.

II. The number of women on a committee of $4$ chosen at random from $7$ women and $5$ men.

III. The number of heads in $10$ tosses of a fair coin.

1. I only
2. II only
3. III only
4. II and III only
5. I and II only

**Correct:** 2

**Solution:**
**Step:** We need a finite population with a known number of successes, a fixed number of draws without replacement, and a count of the successes drawn.
**Step:** Statement I counts misprints spread through a paper. There is no fixed number of draws from a population, so it does not fit.
**Step:** Statement II chooses $4$ different people from $12$, so the draws are without replacement, and it counts the women. It fits, with $N = 12$, $K = 7$ and $n = 4$.
**Step:** Statement III tosses a coin $10$ times. Each toss has the same chance of heads whatever happened before, as if drawing with replacement, so it is binomial. Only II fits, option 2.

---

:: id=hypergeometric-modeling-03 kp=hypergeometric-modeling d=2 section=hypergeometric-modeling-sec1
? Which of these random variables can be modeled as hypergeometric?

I. The number of faulty fuses among $6$ fuses taken, without replacement, from a box of $40$ fuses of which $5$ are faulty.

II. The weight of a bag of flour chosen from a shelf.

III. The number of aces among $4$ cards drawn, without replacement, from a standard deck.

1. I only
2. II only
3. I and III only
4. II and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** A hypergeometric variable counts successes in $n$ draws without replacement from $N$ items, $K$ of which are successes.
**Step:** Statement I draws $6$ of $40$ fuses without replacement and counts the faulty ones. It fits, with $N = 40$, $K = 5$ and $n = 6$.
**Step:** Statement II is a weight, which is a measurement and not a count of successes. It does not fit.
**Step:** Statement III draws $4$ of $52$ cards without replacement and counts aces, of which there are $4$. It fits, with $N = 52$, $K = 4$ and $n = 4$. The answer is I and III only, option 3.

---

:: id=hypergeometric-modeling-04 kp=hypergeometric-modeling d=2 section=hypergeometric-modeling-sec2
? A class has $12$ boys and $10$ girls. A team of $5$ is chosen at random. What is the probability that exactly $2$ of the team are girls? Round to $4$ decimal places.

**Answer:** 0.3759
**Tolerance:** 0.00005

**Solution:**
**Step:** Let $X$ be the number of girls on the team. Five different students are chosen from a class of $22$, so the draws are without replacement and $X \sim \text{Hypergeometric}(22, 10, 5)$.
**Step:** The PMF is $f(x) = \dfrac{\binom{10}{x}\binom{12}{5-x}}{\binom{22}{5}}$. For $x = 2$ we choose $2$ of the $10$ girls and the other $3$ places from the $12$ boys.
**Step:** $\binom{10}{2} = 45$, $\binom{12}{3} = 220$ and $\binom{22}{5} = 26334$, so $P(X = 2) = \dfrac{45 \times 220}{26334} = \dfrac{9900}{26334} \approx 0.3759$.

---

:: id=hypergeometric-modeling-05 kp=hypergeometric-modeling d=2 section=hypergeometric-modeling-sec2
? A bag holds $8$ red and $6$ blue marbles. Four marbles are drawn at random, one after another, without putting any back. What is the probability that exactly $3$ of them are red? Round to $4$ decimal places.

**Answer:** 0.3357
**Tolerance:** 0.00005

**Solution:**
**Step:** Let $X$ be the number of red marbles drawn. We draw $4$ of $14$ marbles without replacement and count the red ones, so $X \sim \text{Hypergeometric}(14, 8, 4)$.
**Step:** Drawing one after another without replacement gives the same probabilities as taking all $4$ at once, so the PMF applies: $f(3) = \dfrac{\binom{8}{3}\binom{6}{1}}{\binom{14}{4}}$.
**Step:** $\binom{8}{3} = 56$, $\binom{6}{1} = 6$ and $\binom{14}{4} = 1001$, so $P(X = 3) = \dfrac{336}{1001} \approx 0.3357$.

---

:: id=hypergeometric-modeling-06 kp=hypergeometric-modeling d=3 section=hypergeometric-modeling-sec2
? A gift box holds $6$ dark, $5$ milk and $4$ white chocolates. Five chocolates are taken at random. What is the probability that exactly $2$ of them are milk chocolates? Round to $4$ decimal places.

**Answer:** 0.3996
**Tolerance:** 0.00005

**Solution:**
**Step:** There are three types, but we only count milk chocolates. So milk is the success type and the dark and white ones together are the failures: $6 + 4 = 10$ of them.
**Step:** The population is $N = 6 + 5 + 4 = 15$ with $K = 5$ successes, and $n = 5$ are taken without replacement. So $X \sim \text{Hypergeometric}(15, 5, 5)$.
**Step:** For $x = 2$ we choose $2$ of the $5$ milk chocolates and $3$ of the $10$ others: $\binom{5}{2} = 10$ and $\binom{10}{3} = 120$. All samples number $\binom{15}{5} = 3003$.
**Step:** $P(X = 2) = \dfrac{10 \times 120}{3003} = \dfrac{1200}{3003} \approx 0.3996$.

---

:: id=hypergeometric-modeling-07 kp=hypergeometric-modeling d=3 section=hypergeometric-modeling-sec2
? A hospital panel of $6$ is chosen at random from $9$ nurses, $7$ doctors and $4$ administrators. What is the probability that exactly $3$ members of the panel are doctors? Round to $4$ decimal places.

**Answer:** 0.2583
**Tolerance:** 0.00005

**Solution:**
**Step:** We count doctors, so doctors are the successes and the nurses and administrators together are the failures: $9 + 4 = 13$ of them.
**Step:** The population is $N = 9 + 7 + 4 = 20$ with $K = 7$, and the panel has $n = 6$ different people. So $X \sim \text{Hypergeometric}(20, 7, 6)$.
**Step:** For $x = 3$: $\binom{7}{3} = 35$ ways to pick the doctors and $\binom{13}{3} = 286$ ways to fill the other $3$ seats. All panels number $\binom{20}{6} = 38760$.
**Step:** $P(X = 3) = \dfrac{35 \times 286}{38760} = \dfrac{10010}{38760} \approx 0.2583$.

---

:: id=hypergeometric-modeling-08 kp=hypergeometric-modeling d=4 section=hypergeometric-modeling-sec2
? Five cards are dealt from a shuffled standard deck of $52$ cards, $13$ of which are hearts. What is the probability that at most $1$ of the cards is a heart? Round to $4$ decimal places.

**Answer:** 0.633
**Tolerance:** 0.00005

**Solution:**
**Step:** Let $X$ be the number of hearts dealt. Five cards come from $52$ without replacement, with $13$ hearts, so $X \sim \text{Hypergeometric}(52, 13, 5)$. "At most $1$" means $X \in \{0, 1\}$.
**Step:** For $x = 0$ all $5$ cards come from the $39$ non-hearts: $\binom{13}{0}\binom{39}{5} = 575757$.
**Step:** For $x = 1$ we pick $1$ heart and $4$ non-hearts: $\binom{13}{1}\binom{39}{4} = 13 \times 82251 = 1069263$.
**Step:** All hands number $\binom{52}{5} = 2598960$. The two outcomes are separate, so we add their counts before dividing.
**Step:** $P(X \le 1) = \dfrac{575757 + 1069263}{2598960} = \dfrac{1645020}{2598960} \approx 0.6330$.

---

:: id=hypergeometric-modeling-09 kp=hypergeometric-modeling d=3 section=hypergeometric-modeling-sec2
? A lot of $25$ light bulbs contains $4$ defective ones. An inspector tests $6$ bulbs chosen at random from the lot. What is the probability that none of the tested bulbs is defective? Round to $4$ decimal places.

**Answer:** 0.3064
**Tolerance:** 0.00005

**Solution:**
**Step:** Let $X$ be the number of defective bulbs tested. The inspector tests $6$ different bulbs from $25$, so $X \sim \text{Hypergeometric}(25, 4, 6)$, and we want $P(X = 0)$.
**Step:** With $x = 0$ the successes contribute $\binom{4}{0} = 1$, and all $6$ tested bulbs come from the $21$ good ones: $\binom{21}{6} = 54264$.
**Step:** All samples of $6$ number $\binom{25}{6} = 177100$.
**Step:** $P(X = 0) = \dfrac{54264}{177100} \approx 0.3064$. So in about $31\%$ of inspections a lot with $4$ bad bulbs would pass unnoticed.

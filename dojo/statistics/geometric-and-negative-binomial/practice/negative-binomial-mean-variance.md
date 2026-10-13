:: id=negative-binomial-mean-variance-01 kp=negative-binomial-mean-variance d=1 section=negative-binomial-mean-variance-sec1
? Given $X \sim \text{NB}(4, 0.5)$, find $E[X]$.

**Answer:** 8

**Solution:**
**Step:** Recall the mean of a negative binomial variable. If $X \sim \text{NB}(r, p)$ then
$$E[X] = \frac{r}{p}.$$
It is $r$ geometric waits of mean $\dfrac1p$ each.
**Step:** Here $r = 4$ and $p = 0.5$.
**Step:** $E[X] = \dfrac{4}{0.5} = 8$.

---

:: id=negative-binomial-mean-variance-02 kp=negative-binomial-mean-variance d=1 section=negative-binomial-mean-variance-sec1
? Given $X \sim \text{NB}(10, 0.25)$, find $E[X]$.

**Answer:** 40

**Solution:**
**Step:** Recall that for $X \sim \text{NB}(r, p)$, $E[X] = \dfrac{r}{p}$.
**Step:** With $r = 10$ successes needed and $p = 0.25$ we get $E[X] = \dfrac{10}{0.25}$.
**Step:** Dividing by $0.25$ is the same as multiplying by $4$, so $E[X] = 40$ trials on average: four trials per success, ten successes.

---

:: id=negative-binomial-mean-variance-03 kp=negative-binomial-mean-variance d=1 section=negative-binomial-mean-variance-sec1
? Given $X \sim \text{NB}\left(15, \dfrac15\right)$, find $E[X]$.

**Answer:** 75

**Solution:**
**Step:** Recall that for $X \sim \text{NB}(r, p)$, $E[X] = \dfrac{r}{p}$: $r$ successes at one success per $\dfrac1p$ trials.
**Step:** Here $r = 15$ and $p = \tfrac15$, so $E[X] = \dfrac{15}{1/5}$.
**Step:** Dividing by a fraction multiplies by its reciprocal: $E[X] = 15 \times 5 = 75$ trials on average.

---

:: id=negative-binomial-mean-variance-04 kp=negative-binomial-mean-variance d=1 section=negative-binomial-mean-variance-sec2
? A fair die is rolled until the number $6$ has appeared $3$ times. What is the expected number of rolls?

**Answer:** 18

**Solution:**
**Step:** The number of rolls until the $3$rd six is negative binomial. Recall $E[X] = \dfrac{r}{p}$ for $X \sim \text{NB}(r, p)$.
**Step:** A six has probability $p = \tfrac16$, and we wait for $r = 3$ of them.
**Step:** $E[X] = \dfrac{3}{1/6} = 18$ rolls.

---

:: id=negative-binomial-mean-variance-05 kp=negative-binomial-mean-variance d=1 section=negative-binomial-mean-variance-sec2
? In a large box of snacks, $25\%$ are pretzels. Snacks are picked at random. What is the expected number of snacks picked to get $5$ pretzels?

**Answer:** 20

**Solution:**
**Step:** Picking from a large box gives independent trials with the same probability, so the number of picks until the $5$th pretzel is negative binomial. Recall $E[X] = \dfrac{r}{p}$.
**Step:** Here $p = 0.25$ and $r = 5$.
**Step:** $E[X] = \dfrac{5}{0.25} = 20$ picks.

---

:: id=negative-binomial-mean-variance-06 kp=negative-binomial-mean-variance d=1 section=negative-binomial-mean-variance-sec2
? A set of $40$ cards contains $5$ hearts. Cards are drawn at random and put back, repeatedly. What is the expected number of draws needed to get $3$ hearts?

**Answer:** 24

**Solution:**
**Step:** Drawing with replacement makes the trials independent with a fixed success probability, so the number of draws until the $3$rd heart is negative binomial. Recall $E[X] = \dfrac{r}{p}$.
**Step:** The probability of a heart on one draw is $p = \dfrac{5}{40} = \dfrac18$, and $r = 3$.
**Step:** $E[X] = \dfrac{3}{1/8} = 24$ draws.

---

:: id=negative-binomial-mean-variance-07 kp=negative-binomial-mean-variance d=1 section=negative-binomial-mean-variance-sec3
? Given $X \sim \text{NB}(3, 0.5)$, find $\text{Var}[X]$.

**Answer:** 6

**Solution:**
**Step:** Recall the variance of a negative binomial variable. If $X \sim \text{NB}(r, p)$ then
$$\text{Var}[X] = \frac{r(1-p)}{p^{2}}.$$
It is $r$ times the geometric variance.
**Step:** With $r = 3$ and $p = 0.5$: $1 - p = 0.5$ and $p^2 = 0.25$.
**Step:** $\text{Var}[X] = \dfrac{3 \times 0.5}{0.25} = \dfrac{1.5}{0.25} = 6$.

---

:: id=negative-binomial-mean-variance-08 kp=negative-binomial-mean-variance d=2 section=negative-binomial-mean-variance-sec3
? Given $X \sim \text{NB}(6, 0.4)$, find $\text{Var}[X]$.

**Answer:** 22.5

**Solution:**
**Step:** Recall that for $X \sim \text{NB}(r, p)$, $\text{Var}[X] = \dfrac{r(1-p)}{p^{2}}$.
**Step:** With $r = 6$ and $p = 0.4$: $1 - p = 0.6$ and $p^2 = 0.16$.
**Step:** $\text{Var}[X] = \dfrac{6 \times 0.6}{0.16} = \dfrac{3.6}{0.16} = 22.5$.

---

:: id=negative-binomial-mean-variance-09 kp=negative-binomial-mean-variance d=2 section=negative-binomial-mean-variance-sec3
? Given $X \sim \text{NB}(4, 0.5)$, find $\text{SD}[X]$. Round to $3$ decimal places.

**Answer:** 2.828
**Tolerance:** 0.0005

**Solution:**
**Step:** Recall that the standard deviation is the square root of the variance, and $\text{Var}[X] = \dfrac{r(1-p)}{p^{2}}$ for $X \sim \text{NB}(r, p)$.
**Step:** With $r = 4$ and $p = 0.5$: $\text{Var}[X] = \dfrac{4 \times 0.5}{0.25} = 8$.
**Step:** $\text{SD}[X] = \sqrt{8} \approx 2.828$.

---

:: id=negative-binomial-mean-variance-10 kp=negative-binomial-mean-variance d=2 section=negative-binomial-mean-variance-sec4
? A fair coin is tossed until $10$ heads have appeared. Find the variance of the number of tosses.

**Answer:** 20

**Solution:**
**Step:** The number of tosses until the $10$th head is $X \sim \text{NB}(10, 0.5)$. Recall $\text{Var}[X] = \dfrac{r(1-p)}{p^{2}}$.
**Step:** $r = 10$, $1 - p = 0.5$ and $p^2 = 0.25$.
**Step:** $\text{Var}[X] = \dfrac{10 \times 0.5}{0.25} = \dfrac{5}{0.25} = 20$.

---

:: id=negative-binomial-mean-variance-11 kp=negative-binomial-mean-variance d=2 section=negative-binomial-mean-variance-sec4
? About $5\%$ of the items from a machine are defective, independently. Items are inspected until the $3$rd defective one is found. Find the variance of the number of items inspected.

**Answer:** 1140

**Solution:**
**Step:** The number of items until the $3$rd defect is negative binomial with $r = 3$ and $p = 0.05$. Recall $\text{Var}[X] = \dfrac{r(1-p)}{p^{2}}$.
**Step:** $1 - p = 0.95$ and $p^2 = 0.0025$.
**Step:** $\text{Var}[X] = \dfrac{3 \times 0.95}{0.0025} = \dfrac{2.85}{0.0025} = 1140$.

---

:: id=negative-binomial-mean-variance-12 kp=negative-binomial-mean-variance d=2 section=negative-binomial-mean-variance-sec4
? Each customer who enters a shop buys with probability $0.3$, independently. Find the standard deviation of the number of customers until the $5$th buyer. Round to $3$ decimal places.

**Answer:** 6.236
**Tolerance:** 0.0005

**Solution:**
**Step:** The number of customers until the $5$th buyer is $X \sim \text{NB}(5, 0.3)$. Recall $\text{SD}[X] = \sqrt{\dfrac{r(1-p)}{p^{2}}}$.
**Step:** $\text{Var}[X] = \dfrac{5 \times 0.7}{0.09} = \dfrac{3.5}{0.09} = 38.888\ldots$
**Step:** $\text{SD}[X] = \sqrt{38.888\ldots} \approx 6.236$.

---

:: id=negative-binomial-mean-variance-13 kp=negative-binomial-mean-variance d=2 section=negative-binomial-mean-variance-sec1
? Given $X \sim \text{NB}(6, 0.75)$, find $E[X]$.

**Answer:** 8

**Solution:**
**Step:** Recall that $E[X] = \dfrac{r}{p}$ for $X \sim \text{NB}(r, p)$.
**Step:** With $r = 6$ successes needed and $p = 0.75$ we have $E[X] = \dfrac{6}{0.75}$.
**Step:** $E[X] = 8$. A high success probability keeps the expected wait close to $r = 6$.

---

:: id=negative-binomial-mean-variance-14 kp=negative-binomial-mean-variance d=2 section=negative-binomial-mean-variance-sec1
? Given $X \sim \text{NB}(14, 0.35)$, find $E[X]$.

**Answer:** 40

**Solution:**
**Step:** Recall that for $X \sim \text{NB}(r, p)$, $E[X] = \dfrac{r}{p}$: it is $r$ geometric waits, each with mean $\dfrac1p$.
**Step:** With $r = 14$ and $p = 0.35$, $E[X] = \dfrac{14}{0.35}$.
**Step:** $\dfrac{14}{0.35} = 40$. Check: one success takes about $2.86$ trials, and $14 \times 2.86 \approx 40$.

---

:: id=negative-binomial-mean-variance-15 kp=negative-binomial-mean-variance d=3 section=negative-binomial-mean-variance-sec1
? Given $X \sim \text{NB}(7, 0.35)$, find $E[X]$.

**Answer:** 20

**Solution:**
**Step:** Recall that for $X \sim \text{NB}(r, p)$, $E[X] = \dfrac{r}{p}$.
**Step:** With $r = 7$ successes needed and $p = 0.35$, substitute to get $E[X] = \dfrac{7}{0.35}$.
**Step:** Divide: $\dfrac{7}{0.35} = \dfrac{700}{35} = 20$ trials on average.
**Step:** Check: seven successes at a rate of about one per $2.86$ trials is about $20$ trials.

---

:: id=negative-binomial-mean-variance-16 kp=negative-binomial-mean-variance d=3 section=negative-binomial-mean-variance-sec3
? Given $X \sim \text{NB}(9, 0.2)$, find $\text{Var}[X]$.

**Answer:** 180

**Solution:**
**Step:** Recall that $\text{Var}[X] = \dfrac{r(1-p)}{p^{2}}$ for $X \sim \text{NB}(r, p)$, which is $r$ copies of the geometric variance $\dfrac{1-p}{p^2}$.
**Step:** With $r = 9$ and $p = 0.2$: $1 - p = 0.8$ and $p^2 = 0.04$.
**Step:** $\text{Var}[X] = \dfrac{9 \times 0.8}{0.04} = \dfrac{7.2}{0.04} = 180$.
**Step:** Check: one geometric wait has variance $\dfrac{0.8}{0.04} = 20$, and $9 \times 20 = 180$.

---

:: id=negative-binomial-mean-variance-17 kp=negative-binomial-mean-variance d=3 section=negative-binomial-mean-variance-sec3
? Given $X \sim \text{NB}(6, 0.45)$, find $\text{SD}[X]$. Round to $3$ decimal places.

**Answer:** 4.037
**Tolerance:** 0.0005

**Solution:**
**Step:** Recall $\text{SD}[X] = \sqrt{\text{Var}[X]}$ with $\text{Var}[X] = \dfrac{r(1-p)}{p^{2}}$.
**Step:** With $r = 6$ and $p = 0.45$: $1 - p = 0.55$ and $p^2 = 0.2025$.
**Step:** $\text{Var}[X] = \dfrac{6 \times 0.55}{0.2025} = \dfrac{3.3}{0.2025} \approx 16.296$.
**Step:** $\text{SD}[X] = \sqrt{16.296} \approx 4.037$.

---

:: id=negative-binomial-mean-variance-18 kp=negative-binomial-mean-variance d=3 section=negative-binomial-mean-variance-sec2
? Each test of a component is a success with probability $0.07$, independently. On average, how many tests are needed to get $3$ successes? Round to $2$ decimal places.

**Answer:** 42.86
**Tolerance:** 0.005

**Solution:**
**Step:** Let $X$ be the number of tests until the $3$rd success, so $X \sim \text{NB}(3, 0.07)$. Recall $E[X] = \dfrac{r}{p}$.
**Step:** Substitute $r = 3$ and $p = 0.07$ into the formula: $E[X] = \dfrac{3}{0.07}$.
**Step:** $\dfrac{3}{0.07} = 42.857\ldots \approx 42.86$ tests, rounded to two decimal places as asked.
**Step:** Check: one success takes about $14.3$ tests, so three take about $43$.

---

:: id=negative-binomial-mean-variance-19 kp=negative-binomial-mean-variance d=3 section=negative-binomial-mean-variance-sec4
? Each item is defective with probability $0.1$, independently. Items are tested until the $3$rd defective one is found. Find the variance of the number of items tested.

**Answer:** 270

**Solution:**
**Step:** The number of items tested is $X \sim \text{NB}(3, 0.1)$. Recall $\text{Var}[X] = \dfrac{r(1-p)}{p^{2}}$.
**Step:** Here $1 - p = 0.9$ for the numerator factor and $p^2 = 0.01$ for the denominator.
**Step:** $\text{Var}[X] = \dfrac{3 \times 0.9}{0.01} = \dfrac{2.7}{0.01} = 270$.
**Step:** Check: one geometric wait has variance $90$, and $3 \times 90 = 270$.

---

:: id=negative-binomial-mean-variance-20 kp=negative-binomial-mean-variance d=3 section=negative-binomial-mean-variance-sec4
? Each packet arrives corrupted with probability $0.3$, independently. Find the standard deviation of the number of packets received until the $4$th corrupted one. Round to $3$ decimal places.

**Answer:** 5.578
**Tolerance:** 0.0005

**Solution:**
**Step:** Let $X$ be the number of packets until the $4$th corrupted one, so $X \sim \text{NB}(4, 0.3)$. Recall $\text{SD}[X] = \sqrt{\dfrac{r(1-p)}{p^{2}}}$.
**Step:** $\text{Var}[X] = \dfrac{4 \times 0.7}{0.09} = \dfrac{2.8}{0.09} = 31.111\ldots$
**Step:** Take the square root, because the standard deviation is $\sqrt{\text{Var}[X]}$: $\sqrt{31.111\ldots} \approx 5.578$.
**Step:** Check: the mean is $r/p = 13.3$ packets, so a spread of about $5.6$ packets is typical for a sum of four waits.

---

:: id=negative-binomial-mean-variance-21 kp=negative-binomial-mean-variance d=3 section=negative-binomial-mean-variance-sec2
? A box of $40$ chips contains $6$ bad ones. Chips are drawn at random and replaced, repeatedly. What is the expected number of draws needed to find $4$ bad chips? Round to $2$ decimal places.

**Answer:** 26.67
**Tolerance:** 0.005

**Solution:**
**Step:** Drawing with replacement keeps the success probability fixed, so the number of draws until the $4$th bad chip is $\text{NB}(4, p)$. Recall $E[X] = \dfrac{r}{p}$.
**Step:** The probability of a bad chip on one draw is $p = \dfrac{6}{40} = 0.15$.
**Step:** $E[X] = \dfrac{4}{0.15} = 26.666\ldots \approx 26.67$ draws.
**Step:** Check: one bad chip takes about $1/0.15 \approx 6.7$ draws, and four of them take about $4 \times 6.7 = 26.7$ draws.

---

:: id=negative-binomial-mean-variance-22 kp=negative-binomial-mean-variance d=3 section=negative-binomial-mean-variance-sec3
? Given $X \sim \text{NB}\left(5, \dfrac23\right)$, find $\text{Var}[X]$.

**Answer:** 3.75

**Solution:**
**Step:** Recall $\text{Var}[X] = \dfrac{r(1-p)}{p^{2}}$ for $X \sim \text{NB}(r, p)$.
**Step:** With $r = 5$ and $p = \tfrac23$: $1 - p = \tfrac13$ and $p^2 = \tfrac49$.
**Step:** Dividing by a fraction multiplies by its reciprocal: $\text{Var}[X] = \dfrac{5 \times \tfrac13}{\tfrac49} = \dfrac53 \times \dfrac94 = \dfrac{15}{4}$.
**Step:** Convert to a decimal: $\dfrac{15}{4} = 3.75$.

---

:: id=negative-binomial-mean-variance-23 kp=negative-binomial-mean-variance d=3 section=negative-binomial-mean-variance-sec3
? Given $X \sim \text{NB}(10, 0.8)$, find $\text{SD}[X]$. Round to $3$ decimal places.

**Answer:** 1.768
**Tolerance:** 0.0005

**Solution:**
**Step:** Recall $\text{SD}[X] = \sqrt{\dfrac{r(1-p)}{p^{2}}}$ for $X \sim \text{NB}(r, p)$.
**Step:** With $r = 10$ and $p = 0.8$: $1 - p = 0.2$ and $p^2 = 0.64$.
**Step:** $\text{Var}[X] = \dfrac{10 \times 0.2}{0.64} = \dfrac{2}{0.64} = 3.125$.
**Step:** $\text{SD}[X] = \sqrt{3.125} \approx 1.768$. The spread is small because success is likely on each trial.

---

:: id=negative-binomial-mean-variance-24 kp=negative-binomial-mean-variance d=3 section=negative-binomial-mean-variance-sec3
? Given $X \sim \text{NB}(5, 0.4)$, find $\text{Var}[X]$.

**Answer:** 18.75

**Solution:**
**Step:** Recall that for $X \sim \text{NB}(r, p)$, $\text{Var}[X] = \dfrac{r(1-p)}{p^{2}}$, which is $r$ times the geometric variance $\dfrac{1-p}{p^2}$.
**Step:** With $r = 5$ and $p = 0.4$: $1 - p = 0.6$ and $p^2 = 0.16$.
**Step:** $\text{Var}[X] = \dfrac{5 \times 0.6}{0.16} = \dfrac{3}{0.16} = 18.75$.
**Step:** Check: one geometric wait has variance $\dfrac{0.6}{0.16} = 3.75$, and $5 \times 3.75 = 18.75$.

---

:: id=negative-binomial-mean-variance-25 kp=negative-binomial-mean-variance d=4 section=negative-binomial-mean-variance-sec2
? A part is accepted only if it passes two independent tests, with probabilities $0.9$ and $0.6$. On average, how many parts must be tested to get $4$ accepted parts? Round to $3$ decimal places.

**Answer:** 7.407
**Tolerance:** 0.0005

**Solution:**
**Step:** Recall $E[X] = \dfrac{r}{p}$ for $X \sim \text{NB}(r, p)$, where $p$ is the success probability of one trial. A success is an accepted part, which needs both independent tests to pass.
**Step:** By the multiplication rule, $p = 0.9 \times 0.6 = 0.54$.
**Step:** The number of parts tested is $X \sim \text{NB}(4, 0.54)$, so $E[X] = \dfrac{4}{0.54}$.
**Step:** $E[X] = 7.4074\ldots \approx 7.407$. Check: acceptance happens about every $1.85$ parts, so four acceptances take about $7.4$ parts.

---

:: id=negative-binomial-mean-variance-26 kp=negative-binomial-mean-variance d=4 section=negative-binomial-mean-variance-sec4
? A part is accepted only if it passes two independent tests, with probabilities $0.9$ and $0.8$. Find the variance of the number of parts tested until the $3$rd accepted one. Round to $3$ decimal places.

**Answer:** 1.620
**Tolerance:** 0.0005

**Solution:**
**Step:** Recall $\text{Var}[X] = \dfrac{r(1-p)}{p^{2}}$ for $X \sim \text{NB}(r, p)$. First find $p$ for one part: it is accepted when both independent tests pass, so $p = 0.9 \times 0.8 = 0.72$.
**Step:** The number of parts tested is $X \sim \text{NB}(3, 0.72)$ with $r = 3$, $1 - p = 0.28$ and $p^2 = 0.5184$.
**Step:** $\text{Var}[X] = \dfrac{3 \times 0.28}{0.5184} = \dfrac{0.84}{0.5184} \approx 1.6204$.
**Step:** Rounded, $\text{Var}[X] \approx 1.620$.

---

:: id=negative-binomial-mean-variance-27 kp=negative-binomial-mean-variance d=4 section=negative-binomial-mean-variance-sec4
? A unit is flagged if at least one of two independent faults is present, with probabilities $0.05$ and $0.10$. Find the standard deviation of the number of units checked until the $3$rd flagged one. Round to $3$ decimal places.

**Answer:** 11.045
**Tolerance:** 0.0005

**Solution:**
**Step:** Recall $\text{SD}[X] = \sqrt{\dfrac{r(1-p)}{p^{2}}}$ for $X \sim \text{NB}(r, p)$. First find $p$, the probability that one unit is flagged.
**Step:** A unit is not flagged only if neither fault is present, which has probability $0.95 \times 0.90 = 0.855$ by independence. So $p = 1 - 0.855 = 0.145$.
**Step:** With $r = 3$: $\text{Var}[X] = \dfrac{3 \times 0.855}{0.145^{2}} = \dfrac{2.565}{0.021025} \approx 121.998$.
**Step:** $\text{SD}[X] = \sqrt{121.998} \approx 11.045$.

---

:: id=negative-binomial-mean-variance-28 kp=negative-binomial-mean-variance d=4 section=negative-binomial-mean-variance-sec2
? Each trial of an experiment succeeds with probability $0.3$, independently, and each trial costs $\$5$. What is the expected total cost, in dollars, of running trials until the $6$th success?

**Answer:** 100

**Solution:**
**Step:** Let $X$ be the number of trials until the $6$th success, so $X \sim \text{NB}(6, 0.3)$ and the cost is $C = 5X$. Recall $E[X] = \dfrac{r}{p}$ and $E[aX] = aE[X]$.
**Step:** $E[X] = \dfrac{6}{0.3} = 20$ trials.
**Step:** $E[C] = 5 \times 20 = 100$ dollars.
**Step:** Check: each trial costs $\$5$, and the experiment lasts $20$ trials on average, so the expected cost is $\$100$.

---

:: id=negative-binomial-mean-variance-29 kp=negative-binomial-mean-variance d=4 section=negative-binomial-mean-variance-sec3
? Each attempt of a handshake succeeds with probability $0.3$, independently, and each attempt takes $2$ seconds. Let $X$ be the number of attempts until the $6$th success and $T = 2X$ the total time. Find $\text{Var}[T]$. Round to $3$ decimal places.

**Answer:** 186.667
**Tolerance:** 0.0005

**Solution:**
**Step:** Recall that $\text{Var}[aX] = a^{2}\text{Var}[X]$, and for $X \sim \text{NB}(r, p)$, $\text{Var}[X] = \dfrac{r(1-p)}{p^{2}}$.
**Step:** Here $X \sim \text{NB}(6, 0.3)$, so $\text{Var}[X] = \dfrac{6 \times 0.7}{0.09} = \dfrac{4.2}{0.09} = 46.666\ldots$
**Step:** $\text{Var}[T] = 2^{2} \times 46.666\ldots = 186.666\ldots \approx 186.667$.
**Step:** The units are seconds squared. The standard deviation of the total time is $\sqrt{186.667} \approx 13.7$ seconds.

---

:: id=negative-binomial-mean-variance-30 kp=negative-binomial-mean-variance d=4 section=negative-binomial-mean-variance-sec2
? An upload attempt succeeds with probability $0.3$, independently, and each attempt takes $12$ minutes. On average, how many hours are needed to get $3$ successful uploads?

**Answer:** 2

**Solution:**
**Step:** Let $X$ be the number of attempts until the $3$rd success, so $X \sim \text{NB}(3, 0.3)$. The time in hours is $T = 0.2X$, since $12$ minutes is $0.2$ hours.
**Step:** Recall $E[X] = \dfrac{r}{p}$ and $E[aX] = aE[X]$.
**Step:** $E[X] = \dfrac{3}{0.3} = 10$ attempts.
**Step:** $E[T] = 0.2 \times 10 = 2$ hours, which is $10$ attempts at $12$ minutes each.

---

:: id=negative-binomial-mean-variance-31 kp=negative-binomial-mean-variance d=4 section=negative-binomial-mean-variance-sec2
? Two fair dice are rolled together repeatedly until a sum of $7$ has appeared $5$ times. What is the expected number of rolls?

**Answer:** 30

**Solution:**
**Step:** Recall $E[X] = \dfrac{r}{p}$ for the number of trials until the $r$-th success. We need the probability of a sum of $7$ on one roll of two dice.
**Step:** Six of the $36$ equally likely outcomes give a sum of $7$, so $p = \tfrac{6}{36} = \tfrac16$.
**Step:** We wait for $r = 5$ successes, so $X \sim \text{NB}\left(5, \tfrac16\right)$.
**Step:** $E[X] = \dfrac{5}{1/6} = 30$ rolls.

---

:: id=negative-binomial-mean-variance-32 kp=negative-binomial-mean-variance d=5 section=negative-binomial-mean-variance-sec4
? Two fair dice are rolled together repeatedly until a sum of $7$ has appeared $5$ times. Find the standard deviation of the number of rolls. Round to $3$ decimal places.

**Answer:** 12.247
**Tolerance:** 0.0005

**Solution:**
**Step:** Recall $\text{SD}[X] = \sqrt{\dfrac{r(1-p)}{p^{2}}}$ for $X \sim \text{NB}(r, p)$. We need $p$ and $r$ first.
**Step:** A sum of $7$ occurs in $6$ of the $36$ outcomes, so $p = \tfrac16$ and $1 - p = \tfrac56$. We wait for $r = 5$ sevens.
**Step:** $\text{Var}[X] = \dfrac{5 \times \tfrac56}{\tfrac1{36}} = 5 \times \dfrac56 \times 36 = 150$.
**Step:** $\text{SD}[X] = \sqrt{150} \approx 12.247$.
**Step:** Check: the mean is $30$, and a standard deviation of about $12$ is reasonable for a sum of $5$ geometric waits.

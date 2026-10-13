:: id=geometric-mean-variance-01 kp=geometric-mean-variance d=1 section=geometric-mean-variance-sec1
? Given $X \sim \text{Geom}(0.25)$, find $E[X]$.

**Answer:** 4

**Solution:**
**Step:** Recall the mean of a geometric variable. If $X \sim \text{Geom}(p)$ then
$$E[X] = \frac{1}{p}.$$
Intuitively, if each trial succeeds with probability $p$, the first success takes about $1/p$ trials.
**Step:** Here $p = 0.25$, so $E[X] = \dfrac{1}{0.25}$.
**Step:** $E[X] = 4$: a $25\%$ success rate means the first success typically takes $4$ trials.

---

:: id=geometric-mean-variance-02 kp=geometric-mean-variance d=1 section=geometric-mean-variance-sec1
? Given $X \sim \text{Geom}\left(\dfrac13\right)$, find $E[X]$.

**Answer:** 3

**Solution:**
**Step:** Recall that for $X \sim \text{Geom}(p)$, $E[X] = \dfrac{1}{p}$.
**Step:** The success probability is $p = \tfrac13$, so $E[X] = \dfrac{1}{1/3}$.
**Step:** Dividing by a fraction multiplies by its reciprocal, so $E[X] = 3$: one success per $3$ trials on average.

---

:: id=geometric-mean-variance-03 kp=geometric-mean-variance d=1 section=geometric-mean-variance-sec1
? Given $X \sim \text{Geom}(0.02)$, find $E[X]$.

**Answer:** 50

**Solution:**
**Step:** Recall that for $X \sim \text{Geom}(p)$, the expected number of trials until the first success is $E[X] = \dfrac1p$.
**Step:** Here $p = 0.02$, so $E[X] = \dfrac{1}{0.02}$.
**Step:** $E[X] = 50$. A rare success ($2\%$ of the trials) takes many trials on average.

---

:: id=geometric-mean-variance-04 kp=geometric-mean-variance d=1 section=geometric-mean-variance-sec2
? A fair $8$-sided die is rolled until it shows a $5$. On average, how many rolls are needed?

**Answer:** 8

**Solution:**
**Step:** The number of rolls until the first $5$ is geometric, because each roll is an independent trial with the same success probability. Recall $E[X] = \dfrac{1}{p}$ for $X \sim \text{Geom}(p)$.
**Step:** Rolling a $5$ is the success, and one face out of $8$ gives $p = \tfrac18$.
**Step:** $E[X] = \dfrac{1}{1/8} = 8$ rolls.

---

:: id=geometric-mean-variance-05 kp=geometric-mean-variance d=1 section=geometric-mean-variance-sec2
? A bag holds $3$ red beads and $9$ blue beads. Beads are drawn at random, with replacement, until a red bead appears. On average, how many draws are needed?

**Answer:** 4

**Solution:**
**Step:** Drawing with replacement makes every draw identical and independent, so the number of draws until the first red bead is geometric. Recall $E[X] = \dfrac{1}{p}$.
**Step:** The success probability is the fraction of red beads: $p = \dfrac{3}{12} = \dfrac14$.
**Step:** $E[X] = \dfrac{1}{1/4} = 4$ draws.

---

:: id=geometric-mean-variance-06 kp=geometric-mean-variance d=1 section=geometric-mean-variance-sec3
? Given $X \sim \text{Geom}(0.2)$, find $\text{Var}[X]$.

**Answer:** 20

**Solution:**
**Step:** Recall the variance of a geometric variable. If $X \sim \text{Geom}(p)$ then
$$\text{Var}[X] = \frac{1-p}{p^{2}}.$$
**Step:** Here $p = 0.2$, so the numerator is $1 - p = 0.8$ and the denominator is $p^2 = 0.04$.
**Step:** $\text{Var}[X] = \dfrac{0.8}{0.04} = 20$. The standard deviation is $\sqrt{20} \approx 4.47$.

---

:: id=geometric-mean-variance-07 kp=geometric-mean-variance d=1 section=geometric-mean-variance-sec3
? Given $X \sim \text{Geom}(0.15)$, find $\text{Var}[X]$. Round to $1$ decimal place.

**Answer:** 37.8
**Tolerance:** 0.05

**Solution:**
**Step:** Recall that for $X \sim \text{Geom}(p)$, $\text{Var}[X] = \dfrac{1-p}{p^{2}}$.
**Step:** With $p = 0.15$ we get $1 - p = 0.85$ for the numerator and $p^2 = 0.0225$ for the denominator.
**Step:** $\text{Var}[X] = \dfrac{0.85}{0.0225} = 37.777\ldots \approx 37.8$, rounded to one decimal place as asked.

---

:: id=geometric-mean-variance-08 kp=geometric-mean-variance d=2 section=geometric-mean-variance-sec3
? Given $X \sim \text{Geom}\left(\dfrac13\right)$, find $\text{SD}[X]$. Round to $3$ decimal places.

**Answer:** 2.449
**Tolerance:** 0.0005

**Solution:**
**Step:** Recall that the standard deviation is the square root of the variance. For $X \sim \text{Geom}(p)$:
$$\text{Var}[X] = \frac{1-p}{p^{2}}, \qquad \text{SD}[X] = \frac{\sqrt{1-p}}{p}.$$
**Step:** With $p = \tfrac13$ we have $1 - p = \tfrac23$, so $\text{Var}[X] = \dfrac{2/3}{1/9} = 6$.
**Step:** $\text{SD}[X] = \sqrt{6} \approx 2.449$.

---

:: id=geometric-mean-variance-09 kp=geometric-mean-variance d=2 section=geometric-mean-variance-sec3
? Given $X \sim \text{Geom}\left(\dfrac56\right)$, find $\text{SD}[X]$. Round to $3$ decimal places.

**Answer:** 0.490
**Tolerance:** 0.0005

**Solution:**
**Step:** Recall that $\text{Var}[X] = \dfrac{1-p}{p^{2}}$ and $\text{SD}[X] = \sqrt{\text{Var}[X]}$ for $X \sim \text{Geom}(p)$.
**Step:** With $p = \tfrac56$ we have $1 - p = \tfrac16$ and $p^2 = \tfrac{25}{36}$, so $\text{Var}[X] = \dfrac{1/6}{25/36} = \dfrac{1}{6}\cdot\dfrac{36}{25} = \dfrac{6}{25}$.
**Step:** $\text{SD}[X] = \sqrt{\tfrac{6}{25}} = \dfrac{\sqrt6}{5} \approx 0.490$. A success is very likely on each trial, so the wait is short and hardly varies.

---

:: id=geometric-mean-variance-10 kp=geometric-mean-variance d=2 section=geometric-mean-variance-sec4
? A fair $6$-sided die is rolled until it shows a $2$. Find the variance of the number of rolls.

**Answer:** 30

**Solution:**
**Step:** The number of rolls until the first $2$ is geometric with success probability $p = \tfrac16$. Recall $\text{Var}[X] = \dfrac{1-p}{p^{2}}$.
**Step:** $1 - p = \tfrac56$ and $p^2 = \tfrac1{36}$.
**Step:** $\text{Var}[X] = \dfrac{5/6}{1/36} = \dfrac56 \times 36 = 30$.

---

:: id=geometric-mean-variance-11 kp=geometric-mean-variance d=2 section=geometric-mean-variance-sec4
? A fair $10$-sided die is rolled until it shows a $7$. Find the variance of the number of rolls.

**Answer:** 90

**Solution:**
**Step:** Recall that for a geometric variable $\text{Var}[X] = \dfrac{1-p}{p^{2}}$, where $p$ is the success probability of one trial.
**Step:** Rolling a $7$ has probability $p = \tfrac{1}{10}$, so $1 - p = 0.9$ and $p^2 = 0.01$.
**Step:** $\text{Var}[X] = \dfrac{0.9}{0.01} = 90$.

---

:: id=geometric-mean-variance-12 kp=geometric-mean-variance d=2 section=geometric-mean-variance-sec4
? A deck has $40$ cards, $4$ of which are aces. A card is drawn at random and put back, repeatedly, until an ace appears. Find the standard deviation of the number of draws. Round to $2$ decimal places.

**Answer:** 9.49
**Tolerance:** 0.005

**Solution:**
**Step:** Drawing with replacement gives independent identical trials, so the number of draws until the first ace is geometric. Recall $\text{SD}[X] = \dfrac{\sqrt{1-p}}{p}$.
**Step:** The success probability is $p = \tfrac{4}{40} = 0.1$, so $1 - p = 0.9$.
**Step:** $\text{SD}[X] = \dfrac{\sqrt{0.9}}{0.1} = \dfrac{0.94868}{0.1} \approx 9.49$.

---

:: id=geometric-mean-variance-13 kp=geometric-mean-variance d=2 section=geometric-mean-variance-sec2
? Each packet on a link is lost with probability $0.02$, independently. On average, how many packets are sent until the first loss?

**Answer:** 50

**Solution:**
**Step:** The number of packets until the first loss is geometric, with a "loss" as the success. Recall $E[X] = \dfrac1p$.
**Step:** A loss is the success we are waiting for, so the success probability is $p = 0.02$ and $E[X] = \dfrac{1}{0.02}$.
**Step:** $E[X] = 50$ packets: with a $2\%$ loss rate, about one packet in fifty is lost, so we wait about fifty packets for the first loss.

---

:: id=geometric-mean-variance-14 kp=geometric-mean-variance d=2 section=geometric-mean-variance-sec1
? Given $X \sim \text{Geom}(0.8)$, find $E[X]$.

**Answer:** 1.25

**Solution:**
**Step:** Recall that $E[X] = \dfrac{1}{p}$ for a geometric variable.
**Step:** With $p = 0.8$, $E[X] = \dfrac{1}{0.8}$.
**Step:** $E[X] = 1.25$. The mean is only a little above $1$, since the first trial succeeds $80\%$ of the time. It need not be a whole number, even though $X$ takes whole-number values.

---

:: id=geometric-mean-variance-15 kp=geometric-mean-variance d=3 section=geometric-mean-variance-sec1
? Given $X \sim \text{Geom}(0.06)$, find $E[X]$. Round to $3$ decimal places.

**Answer:** 16.667
**Tolerance:** 0.0005

**Solution:**
**Step:** Recall that $E[X] = \dfrac{1}{p}$ for $X \sim \text{Geom}(p)$.
**Step:** Substitute the success probability $p = 0.06$ into the formula: $E[X] = \dfrac{1}{0.06}$.
**Step:** $\dfrac{1}{0.06} = 16.6666\ldots \approx 16.667$.
**Step:** Check: a success rate of $6\%$ is about $1$ in $17$, so about $17$ trials per success is reasonable.

---

:: id=geometric-mean-variance-16 kp=geometric-mean-variance d=3 section=geometric-mean-variance-sec3
? Given $X \sim \text{Geom}(0.4)$, find $\text{Var}[X]$.

**Answer:** 3.75

**Solution:**
**Step:** Recall that for $X \sim \text{Geom}(p)$, $\text{Var}[X] = \dfrac{1-p}{p^{2}}$.
**Step:** With $p = 0.4$, the numerator is $1 - p = 0.6$ and the denominator is $p^2 = 0.16$.
**Step:** $\text{Var}[X] = \dfrac{0.6}{0.16} = 3.75$.
**Step:** Check: the mean is $1/0.4 = 2.5$, and a variance of $3.75$ gives a standard deviation of about $1.94$, a typical spread for waiting times of this size.

---

:: id=geometric-mean-variance-17 kp=geometric-mean-variance d=3 section=geometric-mean-variance-sec3
? Given $X \sim \text{Geom}(0.04)$, find $\text{SD}[X]$. Round to $2$ decimal places.

**Answer:** 24.49
**Tolerance:** 0.005

**Solution:**
**Step:** Recall $\text{SD}[X] = \sqrt{\text{Var}[X]}$ with $\text{Var}[X] = \dfrac{1-p}{p^{2}}$, so $\text{SD}[X] = \dfrac{\sqrt{1-p}}{p}$.
**Step:** With $p = 0.04$: $1 - p = 0.96$ and $p^2 = 0.0016$, so $\text{Var}[X] = \dfrac{0.96}{0.0016} = 600$.
**Step:** $\text{SD}[X] = \sqrt{600} \approx 24.49$.
**Step:** Check: the mean is $1/0.04 = 25$, and for a geometric variable with small $p$ the SD is close to the mean ($24.49$ against $25$).

---

:: id=geometric-mean-variance-18 kp=geometric-mean-variance d=3 section=geometric-mean-variance-sec2
? Each board tested passes with probability $0.35$, independently. On average, how many boards must be tested until the first one passes? Round to $3$ decimal places.

**Answer:** 2.857
**Tolerance:** 0.0005

**Solution:**
**Step:** Let $X$ be the number of boards tested until the first pass. Each board is an independent trial with success probability $p = 0.35$, so $X \sim \text{Geom}(0.35)$.
**Step:** Recall that $E[X] = \dfrac{1}{p}$.
**Step:** $E[X] = \dfrac{1}{0.35} = 2.857142\ldots \approx 2.857$.
**Step:** Interpretation: about $3$ boards per pass. A mean need not be whole.

---

:: id=geometric-mean-variance-19 kp=geometric-mean-variance d=3 section=geometric-mean-variance-sec4
? A device fails in any given hour with probability $0.08$, independently. Find the variance of the number of hours until its first failure. Round to $2$ decimal places.

**Answer:** 143.75
**Tolerance:** 0.005

**Solution:**
**Step:** Let $X$ be the hour of the first failure, so $X \sim \text{Geom}(0.08)$. Recall $\text{Var}[X] = \dfrac{1-p}{p^{2}}$.
**Step:** $1 - p = 0.92$ and $p^2 = 0.0064$.
**Step:** $\text{Var}[X] = \dfrac{0.92}{0.0064} = 143.75$.
**Step:** The units are hours squared. The standard deviation is $\sqrt{143.75} \approx 11.99$ hours, close to the mean of $12.5$ hours.

---

:: id=geometric-mean-variance-20 kp=geometric-mean-variance d=3 section=geometric-mean-variance-sec4
? A box holds $6$ white and $2$ green balls. Balls are drawn at random with replacement until a green ball appears. Find the standard deviation of the number of draws. Round to $3$ decimal places.

**Answer:** 3.464
**Tolerance:** 0.0005

**Solution:**
**Step:** Drawing with replacement gives independent identical trials, so the number of draws $X$ until the first green ball is geometric. Recall $\text{SD}[X] = \dfrac{\sqrt{1-p}}{p}$.
**Step:** The success probability is the share of green balls: $p = \tfrac{2}{8} = 0.25$, so $1 - p = 0.75$.
**Step:** $\text{Var}[X] = \dfrac{0.75}{0.0625} = 12$.
**Step:** $\text{SD}[X] = \sqrt{12} \approx 3.464$.

---

:: id=geometric-mean-variance-21 kp=geometric-mean-variance d=3 section=geometric-mean-variance-sec3
? Given $X \sim \text{Geom}(0.45)$, find $\text{Var}[X]$. Round to $3$ decimal places.

**Answer:** 2.716
**Tolerance:** 0.0005

**Solution:**
**Step:** Recall that for $X \sim \text{Geom}(p)$, $\text{Var}[X] = \dfrac{1-p}{p^{2}}$.
**Step:** With $p = 0.45$ we have $1 - p = 0.55$ and $p^2 = 0.2025$.
**Step:** $\text{Var}[X] = \dfrac{0.55}{0.2025} = 2.7160\ldots \approx 2.716$.
**Step:** Check: the mean is $1/0.45 \approx 2.22$ and the standard deviation is $\sqrt{2.716} \approx 1.65$, a sensible spread for a short wait.

---

:: id=geometric-mean-variance-22 kp=geometric-mean-variance d=3 section=geometric-mean-variance-sec2
? In a lot of $400$ items, $12$ are defective. Items are drawn at random with replacement until a defective one appears. On average, how many items are drawn? Round to $2$ decimal places.

**Answer:** 33.33
**Tolerance:** 0.005

**Solution:**
**Step:** Drawing with replacement keeps the success probability fixed, so the number of draws $X$ is geometric. Recall $E[X] = \dfrac1p$.
**Step:** The probability that one draw is defective is $p = \tfrac{12}{400} = 0.03$.
**Step:** $E[X] = \dfrac{1}{0.03} = 33.333\ldots \approx 33.33$.
**Step:** Check: $3\%$ defective is about $1$ in $33$, so about $33$ draws.

---

:: id=geometric-mean-variance-23 kp=geometric-mean-variance d=3 section=geometric-mean-variance-sec3
? Given $X \sim \text{Geom}\left(\dfrac37\right)$, find $\text{Var}[X]$. Round to $3$ decimal places.

**Answer:** 3.111
**Tolerance:** 0.0005

**Solution:**
**Step:** Recall that for $X \sim \text{Geom}(p)$, $\text{Var}[X] = \dfrac{1-p}{p^{2}}$.
**Step:** With $p = \tfrac37$ we have $1 - p = \tfrac47$ and $p^2 = \tfrac{9}{49}$.
**Step:** $\text{Var}[X] = \dfrac{4/7}{9/49} = \dfrac47\cdot\dfrac{49}{9} = \dfrac{28}{9}$.
**Step:** Convert to a decimal: $\dfrac{28}{9} = 3.111\ldots \approx 3.111$, rounded to three places as asked.

---

:: id=geometric-mean-variance-24 kp=geometric-mean-variance d=3 section=geometric-mean-variance-sec3
? Given $X \sim \text{Geom}(0.3)$, find $\text{SD}[X]$. Round to $3$ decimal places.

**Answer:** 2.789
**Tolerance:** 0.0005

**Solution:**
**Step:** Recall $\text{SD}[X] = \dfrac{\sqrt{1-p}}{p}$ for $X \sim \text{Geom}(p)$, the square root of the variance.
**Step:** With $p = 0.3$ we have $1 - p = 0.7$, so $\text{Var}[X] = \dfrac{0.7}{0.09} = 7.777\ldots$
**Step:** $\text{SD}[X] = \sqrt{7.777\ldots} \approx 2.789$.
**Step:** Check: the mean is $1/0.3 = 3.33$, so a standard deviation of $2.79$ is of the same order, as expected for a waiting time.

---

:: id=geometric-mean-variance-25 kp=geometric-mean-variance d=4 section=geometric-mean-variance-sec2
? A part is accepted only if it passes two independent tests, with probabilities $0.9$ and $0.7$. Parts are tested one after another. On average, how many parts are tested until the first accepted one? Round to $3$ decimal places.

**Answer:** 1.587
**Tolerance:** 0.0005

**Solution:**
**Step:** Recall $E[X] = \dfrac{1}{p}$ for the number of trials until the first success, where $p$ is the success probability of one trial. Here a success is "the part is accepted".
**Step:** Acceptance needs both independent tests, so by the multiplication rule $p = 0.9 \times 0.7 = 0.63$.
**Step:** $X \sim \text{Geom}(0.63)$, so $E[X] = \dfrac{1}{0.63}$.
**Step:** $E[X] = 1.5873\ldots \approx 1.587$.
**Step:** Check: acceptance is likely ($63\%$), so we expect the first acceptance after just over $1$ part.

---

:: id=geometric-mean-variance-26 kp=geometric-mean-variance d=4 section=geometric-mean-variance-sec4
? A message is received successfully only if both an encoder (success probability $0.6$) and a decoder (success probability $0.5$) work, independently. Messages are sent one at a time. Find the variance of the number of messages until the first success. Round to $3$ decimal places.

**Answer:** 7.778
**Tolerance:** 0.0005

**Solution:**
**Step:** Recall $\text{Var}[X] = \dfrac{1-p}{p^{2}}$ for $X \sim \text{Geom}(p)$, where $p$ is the success probability of a single message.
**Step:** Both independent components must work, so $p = 0.6 \times 0.5 = 0.3$.
**Step:** Then $1 - p = 0.7$ and $p^2 = 0.09$.
**Step:** $\text{Var}[X] = \dfrac{0.7}{0.09} = 7.777\ldots \approx 7.778$.

---

:: id=geometric-mean-variance-27 kp=geometric-mean-variance d=4 section=geometric-mean-variance-sec4
? A unit is flagged if at least one of two independent faults is present, with probabilities $0.05$ and $0.10$. Units are checked one at a time. Find the standard deviation of the number of units checked until the first flagged one. Round to $3$ decimal places.

**Answer:** 6.377
**Tolerance:** 0.0005

**Solution:**
**Step:** Recall $\text{SD}[X] = \dfrac{\sqrt{1-p}}{p}$. We need the probability $p$ that a single unit is flagged, which is "at least one fault".
**Step:** Use the complement: a unit is not flagged only if neither fault is present, which has probability $0.95 \times 0.90 = 0.855$ by independence. So $p = 1 - 0.855 = 0.145$.
**Step:** Then $1 - p = 0.855$ and $\text{Var}[X] = \dfrac{0.855}{0.145^{2}} = \dfrac{0.855}{0.021025} \approx 40.666$.
**Step:** $\text{SD}[X] = \sqrt{40.666} \approx 6.377$.

---

:: id=geometric-mean-variance-28 kp=geometric-mean-variance d=4 section=geometric-mean-variance-sec2
? Each trial of an experiment succeeds with probability $0.2$, independently. Each trial costs $\$4$, and there is a one-time setup cost of $\$10$. Find the expected total cost until the first success, in dollars.

**Answer:** 30

**Solution:**
**Step:** Let $X$ be the number of trials until the first success, so $X \sim \text{Geom}(0.2)$. The total cost is the linear function $C = 4X + 10$.
**Step:** Recall that for a random variable $X$ and constants $a, b$: $E[aX + b] = aE[X] + b$. Also, for the geometric, $E[X] = \dfrac{1}{p}$.
**Step:** $E[X] = \dfrac{1}{0.2} = 5$ trials.
**Step:** $E[C] = 4 \times 5 + 10 = 30$ dollars.

---

:: id=geometric-mean-variance-29 kp=geometric-mean-variance d=4 section=geometric-mean-variance-sec4
? Each attempt of a handshake succeeds with probability $0.25$, independently, and each attempt takes $3$ seconds. Let $X$ be the number of attempts until the first success, and $T = 3X$ the total time. Find $\text{Var}[T]$.

**Answer:** 108

**Solution:**
**Step:** Recall that for constants $a, b$, $\text{Var}[aX + b] = a^{2}\,\text{Var}[X]$: scaling by $a$ scales the variance by $a^2$, and adding a constant changes nothing.
**Step:** Here $X \sim \text{Geom}(0.25)$, so $\text{Var}[X] = \dfrac{1-p}{p^{2}} = \dfrac{0.75}{0.0625} = 12$.
**Step:** $\text{Var}[T] = 3^{2} \times 12 = 9 \times 12 = 108$.
**Step:** The units are seconds squared. The standard deviation of the time is $\sqrt{108} \approx 10.4$ seconds.

---

:: id=geometric-mean-variance-30 kp=geometric-mean-variance d=4 section=geometric-mean-variance-sec2
? An upload attempt succeeds with probability $0.3$, independently, and each attempt takes $15$ minutes. On average, how many hours does it take until the first successful upload? Round to $4$ decimal places.

**Answer:** 0.8333
**Tolerance:** 0.00005

**Solution:**
**Step:** Let $X$ be the number of attempts until the first success, so $X \sim \text{Geom}(0.3)$ and $E[X] = \dfrac{1}{p}$. The time in hours is $T = 0.25X$, since $15$ minutes is $0.25$ hours.
**Step:** Recall that multiplying a variable by a constant multiplies its mean by the same constant: $E[aX] = aE[X]$.
**Step:** $E[X] = \dfrac{1}{0.3} = 3.333\ldots$ attempts.
**Step:** $E[T] = 0.25 \times 3.333\ldots = 0.8333\ldots \approx 0.8333$ hours.

---

:: id=geometric-mean-variance-31 kp=geometric-mean-variance d=4 section=geometric-mean-variance-sec4
? Two fair dice are rolled together repeatedly until their sum is $7$. Find the standard deviation of the number of rolls. Round to $3$ decimal places.

**Answer:** 5.477
**Tolerance:** 0.0005

**Solution:**
**Step:** Recall $\text{SD}[X] = \dfrac{\sqrt{1-p}}{p}$ for the number of trials until the first success. We need the probability of a sum of $7$ on one roll.
**Step:** Of the $36$ equally likely outcomes, six give a sum of $7$: $(1,6), (2,5), (3,4), (4,3), (5,2), (6,1)$. So $p = \tfrac{6}{36} = \tfrac16$.
**Step:** $\text{Var}[X] = \dfrac{5/6}{1/36} = 30$.
**Step:** $\text{SD}[X] = \sqrt{30} \approx 5.477$.

---

:: id=geometric-mean-variance-32 kp=geometric-mean-variance d=5 section=geometric-mean-variance-sec4
? Three fair dice are rolled together repeatedly until all three show the same number. Find the standard deviation of the number of rolls. Round to $2$ decimal places.

**Answer:** 35.50
**Tolerance:** 0.005

**Solution:**
**Step:** Recall $\text{SD}[X] = \dfrac{\sqrt{1-p}}{p}$ where $p$ is the probability of a success on one roll. So first count the successes.
**Step:** There are $6^3 = 216$ equally likely outcomes. A triple has all three dice equal, which can happen in $6$ ways, one for each face. So $p = \tfrac{6}{216} = \tfrac{1}{36}$.
**Step:** Then $1 - p = \tfrac{35}{36}$ and $\text{Var}[X] = \dfrac{35/36}{1/1296} = \tfrac{35}{36}\times 1296 = 1260$.
**Step:** $\text{SD}[X] = \sqrt{1260} \approx 35.50$.
**Step:** Check: the mean is $36$, and for small $p$ the SD is close to the mean ($35.5$ against $36$).

---

:: id=geometric-mean-variance-33 kp=geometric-mean-variance d=4 section=geometric-mean-variance-sec4
? Two fair dice are rolled together repeatedly until their sum is at least $11$. Find the variance of the number of rolls.

**Answer:** 132

**Solution:**
**Step:** Recall $\text{Var}[X] = \dfrac{1-p}{p^{2}}$ with $p$ the success probability of one roll. A success is a sum of $11$ or $12$.
**Step:** Count outcomes among the $36$ equally likely ones: a sum of $11$ comes from $(5,6)$ and $(6,5)$, and a sum of $12$ from $(6,6)$. That is $3$ outcomes, so $p = \tfrac{3}{36} = \tfrac1{12}$.
**Step:** Then $1 - p = \tfrac{11}{12}$ and $p^2 = \tfrac1{144}$.
**Step:** $\text{Var}[X] = \dfrac{11/12}{1/144} = \tfrac{11}{12}\times 144 = 132$.

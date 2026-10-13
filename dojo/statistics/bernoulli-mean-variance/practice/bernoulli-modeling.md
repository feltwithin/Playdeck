:: id=binomial-pmf-17 kp=bernoulli-modeling d=1 section=bernoulli-modeling-sec1
? Which of these could be modeled as a Bernoulli variable?

I. Whether a single resistor drawn from a bin is out of tolerance.

II. The number of out-of-tolerance resistors in a sample of $20$.

III. The resistance of a drawn resistor, in ohms.

1. I only
2. II only
3. I and II only
4. III only
5. I and III only

**Correct:** 1

**Solution:**
**Step:** Recall that a Bernoulli variable models **one** trial whose outcome is a success or a failure.
**Step:** Statement I: one resistor, and it is either out of tolerance or not. This fits.
**Step:** Statement II: this counts over $20$ resistors, so it takes values $0, 1, \dots, 20$. It is a count of many trials, not a single success/failure. It does not fit.
**Step:** Statement III: a resistance is a measured quantity, not a success or failure. It does not fit.
**Step:** Only I qualifies, so the answer is option 1.

---

:: id=binomial-pmf-18 kp=bernoulli-modeling d=1 section=bernoulli-modeling-sec1
? Which of these could be modeled as a Bernoulli variable?

I. Whether the next email received is spam.

II. The number of emails received until the first spam message.

III. Whether a single coin toss lands heads.

1. I only
2. I and III only
3. II only
4. II and III only
5. I, II and III

**Correct:** 2

**Solution:**
**Step:** Recall that a Bernoulli variable models one trial with two outcomes, success or failure.
**Step:** Statement I: one email, spam or not. It fits.
**Step:** Statement II: the number of emails until the first spam can be $1, 2, 3, \dots$. It involves many trials and has many possible values, so it does not fit.
**Step:** Statement III: one toss, heads or not. It fits.
**Step:** I and III fit, so the answer is option 2.

---

:: id=binomial-pmf-19 kp=bernoulli-modeling d=2 section=bernoulli-modeling-sec1
? Which of these could be modeled as a Bernoulli variable?

I. Whether a die thrown once shows more than $4$.

II. The number of sixes in $5$ throws of a die.

III. Whether a student who guesses one three-option question gets it right.

1. I only
2. II only
3. I and III only
4. II and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** Recall that a Bernoulli variable models a single trial with a success/failure outcome.
**Step:** Statement I: one throw, and it either shows $5$ or $6$ (success) or it does not. It fits.
**Step:** Statement II: this is a count over $5$ throws, with values $0$ to $5$. It is built from several trials, so it is not Bernoulli (it is binomial).
**Step:** Statement III: one question, right or wrong. It fits.
**Step:** I and III fit, so the answer is option 3.

---

:: id=bernoulli-modeling-01 kp=bernoulli-modeling d=1 section=bernoulli-modeling-sec1
? Which of these could be modeled as a Bernoulli variable?

I. Whether a newly made bolt is defective.

II. The length of a newly made bolt, in millimetres.

III. The number of defective bolts made in one shift.

1. I only
2. II only
3. III only
4. I and III only
5. I, II and III

**Correct:** 1

**Solution:**
**Step:** Recall that a Bernoulli variable models **one** trial whose outcome is a success or a failure.
**Step:** Statement I: one bolt, defective or not. Two outcomes from a single trial, so it fits.
**Step:** Statement II: a length is a measured quantity with many possible values, not a yes/no outcome. It does not fit.
**Step:** Statement III: this counts defects over a whole shift, so it can be $0, 1, 2, \dots$. It does not fit.
**Step:** Only I qualifies, so the answer is option 1.

---

:: id=bernoulli-modeling-02 kp=bernoulli-modeling d=1 section=bernoulli-modeling-sec1
? Which of these could be modeled as a Bernoulli variable?

I. Whether a patient tests positive on a single test.

II. The number of patients waiting in a clinic at noon.

III. Whether a seed sprouts within a week of planting.

1. I only
2. II only
3. I and III only
4. II and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** Recall that a Bernoulli variable models one trial with two outcomes, success or failure.
**Step:** Statement I: one test on one patient, and the result is either positive or negative. That is a single yes/no trial, so it fits.
**Step:** Statement II: a number of patients can be $0, 1, 2, \dots$, so it has more than two outcomes. It does not fit.
**Step:** Statement III: one seed, and after a week it has either sprouted or not. That is a single yes/no trial, so it fits.
**Step:** I and III fit, so the answer is option 3.

---

:: id=bernoulli-modeling-03 kp=bernoulli-modeling d=2 section=bernoulli-modeling-sec1
? Which of these could be modeled as a Bernoulli variable?

I. The number of attempts a robot arm needs before it grips a part.

II. Whether the robot arm's first grip attempt succeeds.

III. The time, in seconds, the robot arm takes to grip a part.

1. I only
2. II only
3. III only
4. I and II only
5. II and III only

**Correct:** 2

**Solution:**
**Step:** Recall that a Bernoulli variable models a single trial with a success/failure outcome.
**Step:** Statement I counts attempts until a success, so it can be $1, 2, 3, \dots$. It involves many trials and does not fit.
**Step:** Statement II is one attempt, which succeeds or fails. It fits.
**Step:** Statement III is a time, a measured quantity rather than a success or failure. It does not fit.
**Step:** Only II fits, so the answer is option 2.

---

:: id=bernoulli-modeling-04 kp=bernoulli-modeling d=2 section=bernoulli-modeling-sec1
? Which of these could be modeled as a Bernoulli variable?

I. Whether today's high temperature is above $30^\circ$C.

II. Today's high temperature, in $^\circ$C.

III. Whether a spinner with $5$ equal sectors, one of them blue, lands on blue.

1. I only
2. III only
3. I and II only
4. I and III only
5. I, II and III

**Correct:** 4

**Solution:**
**Step:** Recall that a Bernoulli variable models one trial whose outcome is read as a success or a failure.
**Step:** Statement I turns a measurement into a yes/no question: is it above $30^\circ$C or not? That has two outcomes, so it fits.
**Step:** Statement II is the measurement itself, with many possible values. It does not fit.
**Step:** Statement III is one spin, blue or not blue. It fits, with $p = \tfrac15$.
**Step:** I and III fit, so the answer is option 4.

---

:: id=bernoulli-modeling-05 kp=bernoulli-modeling d=3 section=bernoulli-modeling-sec1
? A spinner has four equal sectors coloured red, green, blue and yellow. Which of these could be modeled as a Bernoulli variable?

I. The colour the spinner lands on.

II. Whether the spinner lands on green.

III. The number of greens in $10$ spins.

1. I only
2. II only
3. I and II only
4. II and III only
5. I, II and III

**Correct:** 2

**Solution:**
**Step:** Recall that a Bernoulli variable has exactly **two** outcomes, from **one** trial.
**Step:** Statement I is one spin, but it has four outcomes (four colours), not two. It does not fit as it stands.
**Step:** Statement II asks a yes/no question about one spin: green or not green. It fits, with $p = \tfrac14$.
**Step:** Statement III counts over $10$ spins, so it can be $0$ to $10$. It does not fit.
**Step:** Only II fits, so the answer is option 2. Notice that grouping the four colours into "green" and "not green" is what turns the spin into a Bernoulli trial.

---

:: id=bernoulli-modeling-06 kp=bernoulli-modeling d=4 section=bernoulli-modeling-sec1
? Which of these could be modeled as a Bernoulli variable?

I. Whether at least one of three coin tosses lands heads.

II. The number of heads in three coin tosses.

III. Whether a chip chosen at random from a wafer meets its specification.

1. I only
2. III only
3. I and III only
4. II and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** Recall that a Bernoulli variable records one yes/no outcome. What matters is the number of outcomes, not how many coins or steps are involved.
**Step:** Statement I treats the three tosses together as one experiment and asks one yes/no question: was there at least one head? That has two outcomes, so it fits.
**Step:** Statement II records how many heads, which can be $0, 1, 2$ or $3$. Four outcomes is too many, so it does not fit.
**Step:** Statement III is one chip, in spec or not. It fits.
**Step:** I and III fit, so the answer is option 3. The trap is statement I: it uses three tosses, but its outcome is still a single yes or no.

---

:: id=binomial-pmf-05 kp=bernoulli-modeling d=2 section=bernoulli-modeling-sec2
? About one bit in every $8$ is flipped by noise on a link. By modeling a single bit as a Bernoulli trial, find the probability that the bit is **not** flipped. Give a decimal.

**Answer:** 0.875

**Solution:**
**Step:** Recall that a Bernoulli trial has a success with probability $p$ and a failure with probability $1 - p$. The labels are ours to choose, so we let a flip be the success: $X = 1$ if the bit is flipped, $X = 0$ if not.
**Step:** One in every $8$ bits is flipped, so $p = \dfrac18 = 0.125$ and $X \sim \text{Bernoulli}(0.125)$.
**Step:** "Not flipped" is the failure, $X = 0$, so $P(X = 0) = 1 - 0.125 = 0.875$.

---

:: id=binomial-pmf-06 kp=bernoulli-modeling d=2 section=bernoulli-modeling-sec2
? A bin holds $28$ chips and $7$ of them are defective. One chip is drawn at random. By modeling the draw as a Bernoulli trial, find the probability that the chip is defective.

**Answer:** 0.25

**Solution:**
**Step:** Recall that a Bernoulli trial has success probability $p$, and $P(X = 1) = p$. When all outcomes are equally likely, $p$ is the number of favourable outcomes divided by the total.
**Step:** Let $X = 1$ if the chip is defective. All $28$ chips are equally likely to be drawn, and $7$ are favourable, so $p = \dfrac{7}{28} = 0.25$.
**Step:** The question asks for the probability of a defective chip, which is $P(X = 1) = p = 0.25$.

---

:: id=binomial-pmf-07 kp=bernoulli-modeling d=2 section=bernoulli-modeling-sec2
? A card is drawn at random from a standard deck of $52$ cards and counts as a success if it is a heart. By modeling this as a Bernoulli trial, find the probability of a **failure**.

**Answer:** 0.75

**Solution:**
**Step:** Recall that a Bernoulli trial has $P(X = 1) = p$ and $P(X = 0) = 1 - p$. We first find $p$ from the equally likely outcomes.
**Step:** There are $13$ hearts in $52$ cards, so $p = \dfrac{13}{52} = 0.25$ and $X \sim \text{Bernoulli}(0.25)$.
**Step:** A failure is "not a heart", $X = 0$, so $P(X = 0) = 1 - 0.25 = 0.75$.

---

:: id=bernoulli-modeling-07 kp=bernoulli-modeling d=1 section=bernoulli-modeling-sec2
? $40\%$ of calls to a help desk are about passwords. By modeling the next call as a Bernoulli trial, find the probability that it is about a password.

**Answer:** 0.4

**Solution:**
**Step:** Recall that a Bernoulli trial codes the outcome we care about as $X = 1$, and $P(X = 1) = p$.
**Step:** Let $X = 1$ if the next call is about a password. A long-run share of $40\%$ gives $p = 0.4$, so $X \sim \text{Bernoulli}(0.4)$.
**Step:** The question asks for $P(X = 1) = p = 0.4$.

---

:: id=bernoulli-modeling-08 kp=bernoulli-modeling d=1 section=bernoulli-modeling-sec2
? A vending machine fails to deliver a snack $1$ time in every $25$ on average. By modeling one purchase as a Bernoulli trial, find the probability that the machine **delivers** the snack.

**Answer:** 0.96

**Solution:**
**Step:** Recall that a Bernoulli trial has success probability $p$ and failure probability $1 - p$, and the two add to $1$.
**Step:** Let $X = 1$ if the machine fails to deliver. Then $p = \dfrac{1}{25} = 0.04$ and $X \sim \text{Bernoulli}(0.04)$.
**Step:** Delivering is the other outcome, $X = 0$, so its probability is $1 - 0.04 = 0.96$.

---

:: id=bernoulli-modeling-09 kp=bernoulli-modeling d=2 section=bernoulli-modeling-sec2
? A batch of $60$ LEDs contains $12$ that flicker. One LED is chosen at random. By modeling the choice as a Bernoulli trial, find the probability that it flickers.

**Answer:** 0.2

**Solution:**
**Step:** Recall that for a Bernoulli trial $P(X = 1) = p$, and with equally likely outcomes $p$ is favourable over total.
**Step:** Let $X = 1$ if the LED flickers. Each of the $60$ LEDs is equally likely and $12$ flicker, so $p = \dfrac{12}{60} = 0.2$.
**Step:** The question asks for a flickering LED, the success, so the answer is $p = 0.2$.

---

:: id=bernoulli-modeling-10 kp=bernoulli-modeling d=2 section=bernoulli-modeling-sec2
? A spinner has $8$ equal sectors and $3$ of them are red. A player wins if the spinner lands on red. By modeling one spin as a Bernoulli trial, find the probability that the player **loses**. Give a decimal.

**Answer:** 0.625

**Solution:**
**Step:** Recall that a Bernoulli trial has $P(X = 1) = p$ and $P(X = 0) = 1 - p$.
**Step:** Let $X = 1$ if the player wins. Three of the eight equal sectors are red, so $p = \dfrac38 = 0.375$.
**Step:** Losing is the failure, so $P(X = 0) = 1 - 0.375 = 0.625$. As a check, the five non-red sectors give $\dfrac58 = 0.625$ directly.

---

:: id=bernoulli-modeling-11 kp=bernoulli-modeling d=3 section=bernoulli-modeling-sec2
? A fair die is rolled once and a player wins if it shows an odd number greater than $1$. By modeling the roll as a Bernoulli trial, find the probability that the player wins. Give an exact fraction.

**Answer:** \frac{1}{3}

**Solution:**
**Step:** Recall that for a Bernoulli trial $P(X = 1) = p$, where $p$ is favourable outcomes over equally likely outcomes.
**Step:** Read the condition carefully. The odd faces are $1, 3, 5$, and "greater than $1$" removes the $1$. That leaves $3$ and $5$.
**Step:** Two of the six faces are favourable, so $p = \dfrac26 = \dfrac13$ and $X \sim \text{Bernoulli}\left(\tfrac13\right)$.
**Step:** Winning is the success, so the answer is $p = \dfrac13$.

---

:: id=bernoulli-modeling-12 kp=bernoulli-modeling d=3 section=bernoulli-modeling-sec2
? A card is drawn from a standard deck of $52$ cards. A player wins if it is a face card (a jack, queen or king). By modeling the draw as a Bernoulli trial, find the probability that the player **loses**. Give an exact fraction.

**Answer:** \frac{10}{13}

**Solution:**
**Step:** Recall that a Bernoulli trial has $P(X = 1) = p$ and $P(X = 0) = 1 - p$.
**Step:** Let $X = 1$ for a win. Each of the $4$ suits has $3$ face cards, so there are $12$ face cards and $p = \dfrac{12}{52} = \dfrac{3}{13}$.
**Step:** Losing is the failure: $P(X = 0) = 1 - \dfrac{3}{13} = \dfrac{10}{13}$.
**Step:** Check by counting directly: $52 - 12 = 40$ cards lose, and $\dfrac{40}{52} = \dfrac{10}{13}$.

---

:: id=bernoulli-modeling-13 kp=bernoulli-modeling d=4 section=bernoulli-modeling-sec2
? A part is accepted only if it passes two independent checks. It passes the first with probability $0.9$ and the second with probability $0.95$. By modeling one part as a Bernoulli trial with "accepted" as the success, find the probability that the part is **rejected**.

**Answer:** 0.145

**Solution:**
**Step:** Recall that a Bernoulli trial needs a single success probability $p$, and that $P(X = 0) = 1 - p$. Here $p$ must be built from the two checks first.
**Step:** "Accepted" means both checks are passed. The checks are independent, so the multiplication rule gives $p = 0.9 \times 0.95 = 0.855$.
**Step:** So one part is $X \sim \text{Bernoulli}(0.855)$, with $X = 1$ for accepted.
**Step:** Rejected is the failure: $P(X = 0) = 1 - 0.855 = 0.145$.

---

:: id=bernoulli-modeling-14 kp=bernoulli-modeling d=4 section=bernoulli-modeling-sec2
? A card is drawn from a standard deck of $52$ cards and counts as a success if it is a heart **or** a king. By modeling the draw as a Bernoulli trial, find the probability of a success. Give an exact fraction.

**Answer:** \frac{4}{13}

**Solution:**
**Step:** Recall that for a Bernoulli trial $P(X = 1) = p$, with $p$ equal to favourable cards over $52$. The favourable cards must be counted without double counting.
**Step:** There are $13$ hearts and $4$ kings. The king of hearts is in both groups, so it would be counted twice if we just added.
**Step:** Favourable cards: $13 + 4 - 1 = 16$.
**Step:** So $p = \dfrac{16}{52} = \dfrac{4}{13}$, and $X \sim \text{Bernoulli}\left(\tfrac{4}{13}\right)$.

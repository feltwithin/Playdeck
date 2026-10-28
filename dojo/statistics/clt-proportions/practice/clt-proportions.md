:: id=clt-proportions-01 kp=clt-proportions d=1 section=clt-proportions-sec1
? For which of the following situations can the sample proportion $\hat p$ be modelled as $N\!\left(p,\ \dfrac{p(1 - p)}{n}\right)$? In each case the population is much larger than the sample.

I. A sample of $60$ parts, where $20\%$ of all parts are faulty.

II. A sample of $200$ parts, where $1\%$ of all parts are faulty.

III. A sample of $25$ parts, where $40\%$ of all parts are faulty.

1. I only
2. I and II only
3. I and III only
4. II and III only
5. III only

**Correct:** 3

**Solution:**
**Step:** The model $\hat p \approx N(p,\ p(1 - p)/n)$ needs $n \le 0.05N$, $np > 5$ and $n(1 - p) > 5$. The population is much larger than the sample, so the first condition holds and only the other two need checking.

**Step:** Situation I: $np = 60 \times 0.2 = 12 > 5$ and $n(1 - p) = 60 \times 0.8 = 48 > 5$. The model is allowed.

**Step:** Situation II: $np = 200 \times 0.01 = 2$, which is not above $5$. Too few faulty parts are expected, so the model fails.

**Step:** Situation III: $np = 25 \times 0.4 = 10 > 5$ and $n(1 - p) = 25 \times 0.6 = 15 > 5$. Allowed. So the answer is I and III only.

---

:: id=clt-proportions-02 kp=clt-proportions d=2 section=clt-proportions-sec1
? For which of the following situations can the sample proportion $\hat p$ be modelled as $N\!\left(p,\ \dfrac{p(1 - p)}{n}\right)$?

I. A sample of $30$ members from a club of $250$ members, where $50\%$ of the club's members are over $40$.

II. A sample of $90$ residents from a town of $4\,000$ residents, where $30\%$ of the town's residents own a bicycle.

III. A sample of $40$ drivers from a city of $10\,000$ drivers, where $90\%$ of the city's drivers wear a seat belt.

1. I only
2. II only
3. III only
4. I and II only
5. II and III only

**Correct:** 2

**Solution:**
**Step:** All three conditions must hold: $n \le 0.05N$, $np > 5$ and $n(1 - p) > 5$. We test them in each situation.

**Step:** Situation I: $0.05 \times 250 = 12.5$, but $n = 30 > 12.5$. The sample is too large a share of the club, so the draws are far from independent. Not allowed.

**Step:** Situation II: $0.05 \times 4000 = 200 \ge 90$, $np = 90 \times 0.3 = 27 > 5$ and $n(1 - p) = 63 > 5$. Allowed.

**Step:** Situation III: the population is large, but $n(1 - p) = 40 \times 0.1 = 4$, not above $5$. Not allowed. Only II qualifies.

---

:: id=clt-proportions-03 kp=clt-proportions d=2 section=clt-proportions-sec1
? For which of the following situations can the sample proportion $\hat p$ be modelled as $N\!\left(p,\ \dfrac{p(1 - p)}{n}\right)$?

I. A sample of $150$ voters from $3\,000$ voters, where $4\%$ of all voters are undecided.

II. A sample of $80$ voters from $1\,600$ voters, where $50\%$ of all voters support a proposal.

III. A sample of $50$ voters from $900$ voters, where $20\%$ of all voters are first-time voters.

1. I only
2. II only
3. I and III only
4. I and II only
5. I, II and III

**Correct:** 4

**Solution:**
**Step:** The three conditions are $n \le 0.05N$ (a sample of at most $5\%$ of the population is allowed, including exactly $5\%$), $np > 5$ and $n(1 - p) > 5$.

**Step:** Situation I: $0.05 \times 3000 = 150$, and $n = 150 \le 150$. Also $np = 150 \times 0.04 = 6 > 5$ and $n(1 - p) = 144 > 5$. Allowed.

**Step:** Situation II: $0.05 \times 1600 = 80 \ge 80$, and $np = n(1 - p) = 40 > 5$. Allowed.

**Step:** Situation III: $0.05 \times 900 = 45 < 50$, so the sample is slightly too large a share. Not allowed, even though $np = 10$ is fine. The answer is I and II only.

---

:: id=clt-proportions-04 kp=clt-proportions d=3 section=clt-proportions-sec1
? For which of the following situations can the sample proportion $\hat p$ be modelled as $N\!\left(p,\ \dfrac{p(1 - p)}{n}\right)$?

I. A sample of $100$ items from $5\,000$ items, where $5\%$ of all items are damaged.

II. A sample of $120$ items from $2\,000$ items, where $60\%$ of all items are in stock.

III. A sample of $100$ items from $1\,000\,000$ items, where $6\%$ of all items are damaged.

1. III only
2. I and III only
3. II only
4. I and II only
5. II and III only

**Correct:** 1

**Solution:**
**Step:** We need $n \le 0.05N$, $np > 5$ and $n(1 - p) > 5$ to all hold. Note that the second and third conditions use "greater than", so exactly $5$ is not enough.

**Step:** Situation I: $np = 100 \times 0.05 = 5$, which is not strictly above $5$. Not allowed.

**Step:** Situation II: $0.05 \times 2000 = 100 < 120$. The sample is too large a share of the population. Not allowed.

**Step:** Situation III: the population is huge, $np = 100 \times 0.06 = 6 > 5$ and $n(1 - p) = 94 > 5$. Allowed. So only III qualifies.

---

:: id=clt-proportions-05 kp=clt-proportions d=4 section=clt-proportions-sec1
? For which of the following situations can the sample proportion $\hat p$ be modelled as $N\!\left(p,\ \dfrac{p(1 - p)}{n}\right)$?

I. A town has $8\,000$ residents, of whom $400$ are left-handed. A sample of $90$ residents is taken.

II. A company has $3\,000$ employees, of whom $1\,800$ cycle to work. A sample of $150$ employees is taken.

III. A school has $600$ students, of whom $360$ are girls. A sample of $40$ students is taken.

1. I only
2. II only
3. III only
4. I and II only
5. II and III only

**Correct:** 2

**Solution:**
**Step:** Here $p$ is not given directly: we find it as (members with the property) divided by (population size). Then test $n \le 0.05N$, $np > 5$ and $n(1 - p) > 5$.

**Step:** Situation I: $p = 400/8000 = 0.05$, so $np = 90 \times 0.05 = 4.5$, not above $5$. Not allowed.

**Step:** Situation II: $p = 1800/3000 = 0.6$. Then $0.05 \times 3000 = 150 \ge 150$, $np = 90 > 5$ and $n(1 - p) = 60 > 5$. Allowed.

**Step:** Situation III: $p = 360/600 = 0.6$, and $np = 24$, $n(1 - p) = 16$ are fine. But $0.05 \times 600 = 30 < 40$, so the sample is too large a share of the school. Not allowed.

**Step:** Only II passes all three conditions.

---

:: id=clt-proportions-06 kp=clt-proportions d=1 section=clt-proportions-sec2
? In a large population, $20\%$ of the items are defective. A random sample of $n = 100$ items is taken. Find the approximate probability that more than $28\%$ of the sample are defective. Use $\Phi(2) = 0.9772$.

**Answer:** 0.0228
**Tolerance:** 0.001

**Solution:**
**Step:** For a large population, $\hat p \approx N(p,\ p(1 - p)/n)$ when $np > 5$ and $n(1 - p) > 5$. Here $np = 20$ and $n(1 - p) = 80$, so the model applies.

**Step:** The variance is $\dfrac{0.2 \times 0.8}{100} = 0.0016$, so the standard error is $0.04$.

**Step:** Standardize the limit: $z = \dfrac{0.28 - 0.2}{0.04} = 2$.

**Step:** The event is an upper tail, so $P(\hat p > 0.28) \approx 1 - \Phi(2) = 1 - 0.9772 = 0.0228$.

---

:: id=clt-proportions-07 kp=clt-proportions d=1 section=clt-proportions-sec2
? In a large population, $50\%$ of the people support a proposal. A random sample of $n = 100$ people is taken. Find the approximate probability that between $40\%$ and $60\%$ of the sample support it. Use $\Phi(2) = 0.9772$.

**Answer:** 0.9544
**Tolerance:** 0.001

**Solution:**
**Step:** The model $\hat p \approx N(p,\ p(1 - p)/n)$ applies because $np = n(1 - p) = 50 > 5$ and the population is large. The variance is $\dfrac{0.5 \times 0.5}{100} = 0.0025$, so the standard error is $0.05$.

**Step:** Standardize both limits: $z = (0.4 - 0.5)/0.05 = -2$ and $z = (0.6 - 0.5)/0.05 = 2$.

**Step:** $P(0.4 < \hat p < 0.6) \approx \Phi(2) - \Phi(-2) = 2\Phi(2) - 1 = 2(0.9772) - 1 = 0.9544$.

---

:: id=clt-proportions-08 kp=clt-proportions d=2 section=clt-proportions-sec2
? In a large population, $20\%$ of the members have a certain property. A random sample of $n = 64$ members is taken. Find the approximate probability that less than $25\%$ of the sample have the property. Use $\Phi(1) = 0.8413$.

**Answer:** 0.8413
**Tolerance:** 0.001

**Solution:**
**Step:** The conditions hold: $np = 64 \times 0.2 = 12.8 > 5$ and $n(1 - p) = 51.2 > 5$. So $\hat p \approx N(p,\ p(1 - p)/n)$.

**Step:** The variance is $\dfrac{0.2 \times 0.8}{64} = 0.0025$, so the standard error is $0.05$.

**Step:** The limit standardizes to $z = (0.25 - 0.2)/0.05 = 1$.

**Step:** The event is a lower tail, so $P(\hat p < 0.25) \approx \Phi(1) = 0.8413$.

---

:: id=clt-proportions-09 kp=clt-proportions d=2 section=clt-proportions-sec2
? In a large population, $60\%$ of the members have a certain property. A random sample of $n = 96$ members is taken. The probability that between $50\%$ and $70\%$ of the sample have the property is approximately $\Phi(z) - \Phi(-z)$. Find $z$.

**Answer:** 2

**Solution:**
**Step:** The conditions hold: $np = 57.6 > 5$ and $n(1 - p) = 38.4 > 5$. So $\hat p \approx N(0.6,\ 0.6 \times 0.4/96)$.

**Step:** The variance is $0.24/96 = 0.0025$, so the standard error is $0.05$.

**Step:** The two limits are $0.5$ and $0.7$, each $0.1$ from the mean $0.6$. They standardize to $\pm\dfrac{0.1}{0.05} = \pm 2$.

**Step:** So $P(0.5 < \hat p < 0.7) \approx \Phi(2) - \Phi(-2)$, which means $z = 2$.

---

:: id=clt-proportions-10 kp=clt-proportions d=2 section=clt-proportions-sec2
? In a large population, $40\%$ of the members have a certain property. A random sample of $n = 96$ members is taken. Find the approximate probability that more than $35\%$ of the sample have the property. Use $\Phi(-1) = 0.1587$.

**Answer:** 0.8413
**Tolerance:** 0.001

**Solution:**
**Step:** The conditions hold: $np = 38.4 > 5$ and $n(1 - p) = 57.6 > 5$, so $\hat p \approx N(0.4,\ 0.4 \times 0.6/96) = N(0.4,\ 0.0025)$, with standard error $0.05$.

**Step:** The limit standardizes to $z = (0.35 - 0.4)/0.05 = -1$.

**Step:** The event is an upper tail: $P(\hat p > 0.35) \approx 1 - \Phi(-1) = 1 - 0.1587 = 0.8413$.

**Step:** Check: $0.35$ is below the mean $0.4$, so the probability of exceeding it should be more than $0.5$. It is.

---

:: id=clt-proportions-11 kp=clt-proportions d=3 section=clt-proportions-sec2
? In a large population, $30\%$ of the members have a certain property. A random sample of $n = 84$ members is taken. Find the approximate probability that between $25\%$ and $40\%$ of the sample have the property. Use $\Phi(2) = 0.9772$ and $\Phi(-1) = 0.1587$.

**Answer:** 0.8185
**Tolerance:** 0.001

**Solution:**
**Step:** The conditions hold: $np = 84 \times 0.3 = 25.2 > 5$ and $n(1 - p) = 58.8 > 5$. So $\hat p \approx N(p,\ p(1 - p)/n)$.

**Step:** The variance is $\dfrac{0.3 \times 0.7}{84} = \dfrac{0.21}{84} = 0.0025$, so the standard error is $0.05$.

**Step:** Standardize the two limits: $z = (0.25 - 0.3)/0.05 = -1$ and $z = (0.4 - 0.3)/0.05 = 2$.

**Step:** For an interval, subtract the lower cumulative probability from the upper: $P \approx \Phi(2) - \Phi(-1) = 0.9772 - 0.1587 = 0.8185$.

---

:: id=clt-proportions-12 kp=clt-proportions d=3 section=clt-proportions-sec2
? In a large population, $75\%$ of the members have a certain property. A random sample of $n = 75$ members is taken. Find the approximate probability that more than $80\%$ of the sample have the property. Use $\Phi(1) = 0.8413$.

**Answer:** 0.1587
**Tolerance:** 0.001

**Solution:**
**Step:** The conditions hold: $np = 75 \times 0.75 = 56.25 > 5$ and $n(1 - p) = 18.75 > 5$. So $\hat p \approx N(0.75,\ p(1 - p)/n)$.

**Step:** The variance is $\dfrac{0.75 \times 0.25}{75} = \dfrac{0.1875}{75} = 0.0025$, so the standard error is $0.05$.

**Step:** $z = (0.8 - 0.75)/0.05 = 1$.

**Step:** $P(\hat p > 0.8) \approx 1 - \Phi(1) = 1 - 0.8413 = 0.1587$. Note that $p$ is large here, but the conditions are still checked in the same way and the standard error is symmetric in $p$ and $1 - p$.

---

:: id=clt-proportions-13 kp=clt-proportions d=3 section=clt-proportions-sec2
? In a large population, $40\%$ of the members have a certain property. A random sample of $n = 96$ members is taken. Find the approximate probability that more than $47.5\%$ of the sample have the property. Use $\Phi(1.5) = 0.9332$.

**Answer:** 0.0668
**Tolerance:** 0.001

**Solution:**
**Step:** The conditions hold ($np = 38.4$ and $n(1 - p) = 57.6$, both above $5$), so $\hat p \approx N(0.4,\ 0.4 \times 0.6/96) = N(0.4,\ 0.0025)$, with standard error $0.05$.

**Step:** Write the percentage as a proportion: $47.5\% = 0.475$. Then

$$z = \frac{0.475 - 0.4}{0.05} = 1.5.$$

**Step:** $P(\hat p > 0.475) \approx 1 - \Phi(1.5) = 1 - 0.9332 = 0.0668$.

**Step:** Check: $0.475$ is one and a half standard errors above the mean, and the tail beyond that is a few per cent, as found.

---

:: id=clt-proportions-14 kp=clt-proportions d=4 section=clt-proportions-sec2
? In a large population, $10\%$ of the members have a certain property. A random sample of $n = 100$ members is taken. Find the value $c$ such that $P(\hat p > c) \approx 0.0228$. Use $\Phi(2) = 0.9772$.

**Answer:** 0.16

**Solution:**
**Step:** We are given a tail probability and must find the limit. Work backwards: first find the $z$ for that tail, then convert with $c = p + z \times \text{(standard error)}$.

**Step:** The conditions hold: $np = 10 > 5$ and $n(1 - p) = 90 > 5$. So $\hat p \approx N(0.1,\ 0.1 \times 0.9/100)$, with variance $0.0009$ and standard error $0.03$.

**Step:** The upper tail satisfies $1 - \Phi(z) = 0.0228$, so $\Phi(z) = 0.9772$ and $z = 2$.

**Step:** Convert back: $c = 0.1 + 2 \times 0.03 = 0.16$.

**Step:** Check: $0.16$ is two standard errors above $0.1$, and the tail beyond two standard errors is $0.0228$.

---

:: id=clt-proportions-15 kp=clt-proportions d=5 section=clt-proportions-sec2
? In a large population, half of the members have a certain property, so $p = 0.5$. A random sample of size $n$ is taken, and the probability that $\hat p$ lies between $0.45$ and $0.55$ is approximately $0.9544$. Find $n$. Use $\Phi(2) = 0.9772$.

**Answer:** 400

**Solution:**
**Step:** The standard error of $\hat p$ is $\sqrt{p(1 - p)/n} = \sqrt{0.25/n} = 0.5/\sqrt n$. We use the fact that a symmetric interval has probability $2\Phi(z) - 1$ where $z$ is the half-width in standard errors.

**Step:** Set $2\Phi(z) - 1 = 0.9544$. Then $\Phi(z) = 0.9772$, so $z = 2$: the half-width $0.05$ must equal two standard errors.

**Step:** So $\dfrac{0.5}{\sqrt n} = \dfrac{0.05}{2} = 0.025$.

**Step:** Solve: $\sqrt n = 0.5/0.025 = 20$, so $n = 400$.

**Step:** Check: with $n = 400$ the standard error is $0.5/20 = 0.025$, and $0.45$ to $0.55$ is exactly $\pm 2$ standard errors. Both $np = 200$ and $n(1 - p) = 200$ are far above $5$.

---

:: id=clt-proportions-16 kp=clt-proportions d=2 section=clt-proportions-sec3
? In a large city, $40\%$ of the residents ride a bicycle. A random sample of $150$ residents is taken. The probability that more than $69$ of them ride a bicycle is approximately $1 - \Phi(z)$. Find $z$.

**Answer:** 1.5

**Solution:**
**Step:** The conditions hold: $np = 60 > 5$ and $n(1 - p) = 90 > 5$. So $\hat p \approx N(0.4,\ 0.4 \times 0.6/150) = N(0.4,\ 0.0016)$, with standard error $0.04$.

**Step:** Convert the count to a proportion: more than $69$ residents means $\hat p > 69/150 = 0.46$.

**Step:** Standardize: $z = (0.46 - 0.4)/0.04 = 1.5$.

**Step:** An upper tail has the form $1 - \Phi(z)$, so $z = 1.5$.

---

:: id=clt-proportions-17 kp=clt-proportions d=2 section=clt-proportions-sec3
? In a large town, $25\%$ of the households have a pet. A random sample of $75$ households is taken. The probability that fewer than $15$ of them have a pet is approximately $\Phi(z)$. Find $z$.

**Answer:** -1

**Solution:**
**Step:** The conditions hold: $np = 18.75 > 5$ and $n(1 - p) = 56.25 > 5$. So $\hat p \approx N(0.25,\ 0.25 \times 0.75/75) = N(0.25,\ 0.0025)$, with standard error $0.05$.

**Step:** Convert the count to a proportion: fewer than $15$ households means $\hat p < 15/75 = 0.2$.

**Step:** Standardize: $z = (0.2 - 0.25)/0.05 = -1$.

**Step:** A lower tail has the form $\Phi(z)$, so $z = -1$. The $z$-value is negative because $0.2$ is below the mean $0.25$.

---

:: id=clt-proportions-18 kp=clt-proportions d=2 section=clt-proportions-sec3
? In a large population, $60\%$ of the people prefer tea. A random sample of $96$ people is taken. Find the approximate probability that at most $48$ of them prefer tea. Use $\Phi(2) = 0.9772$.

**Answer:** 0.0228
**Tolerance:** 0.001

**Solution:**
**Step:** The conditions hold: $np = 57.6 > 5$ and $n(1 - p) = 38.4 > 5$. So $\hat p \approx N(0.6,\ 0.6 \times 0.4/96) = N(0.6,\ 0.0025)$, with standard error $0.05$.

**Step:** Convert the count: at most $48$ people means $\hat p \le 48/96 = 0.5$.

**Step:** $z = (0.5 - 0.6)/0.05 = -2$.

**Step:** $P(\hat p \le 0.5) \approx \Phi(-2) = 1 - \Phi(2) = 1 - 0.9772 = 0.0228$.

---

:: id=clt-proportions-19 kp=clt-proportions d=3 section=clt-proportions-sec3
? In a large city, $40\%$ of the residents own a car. A random sample of $150$ residents is taken. Find the approximate probability that between $54$ and $66$ of them (inclusive) own a car. Use $\Phi(1) = 0.8413$.

**Answer:** 0.6826
**Tolerance:** 0.001

**Solution:**
**Step:** The conditions hold ($np = 60$ and $n(1 - p) = 90$, both above $5$), so $\hat p \approx N(0.4,\ 0.4 \times 0.6/150) = N(0.4,\ 0.0016)$, with standard error $0.04$.

**Step:** Convert both counts to proportions by dividing by $n = 150$: $54/150 = 0.36$ and $66/150 = 0.44$. We want $P(0.36 \le \hat p \le 0.44)$.

**Step:** The limits standardize to $z = (0.36 - 0.4)/0.04 = -1$ and $z = (0.44 - 0.4)/0.04 = 1$.

**Step:** $P \approx \Phi(1) - \Phi(-1) = 2\Phi(1) - 1 = 2(0.8413) - 1 = 0.6826$.

---

:: id=clt-proportions-20 kp=clt-proportions d=3 section=clt-proportions-sec3
? In a large population, $30\%$ of the members have a certain property. A random sample of $84$ members is taken. Find the approximate probability that at least $21$ of them have the property. Use $\Phi(-1) = 0.1587$.

**Answer:** 0.8413
**Tolerance:** 0.001

**Solution:**
**Step:** The conditions hold: $np = 25.2 > 5$ and $n(1 - p) = 58.8 > 5$. So $\hat p \approx N(0.3,\ 0.3 \times 0.7/84) = N(0.3,\ 0.0025)$, with standard error $0.05$.

**Step:** Convert the count: at least $21$ members means $\hat p \ge 21/84 = 0.25$.

**Step:** $z = (0.25 - 0.3)/0.05 = -1$.

**Step:** The event is an upper tail: $P(\hat p \ge 0.25) \approx 1 - \Phi(-1) = 1 - 0.1587 = 0.8413$.

---

:: id=clt-proportions-21 kp=clt-proportions d=3 section=clt-proportions-sec3
? In a large population, $20\%$ of the items are faulty. A random sample of $100$ items is taken. Find the approximate probability that between $12$ and $28$ of them (inclusive) are faulty. Use $\Phi(2) = 0.9772$.

**Answer:** 0.9544
**Tolerance:** 0.001

**Solution:**
**Step:** The conditions hold: $np = 20 > 5$ and $n(1 - p) = 80 > 5$. So $\hat p \approx N(0.2,\ 0.2 \times 0.8/100) = N(0.2,\ 0.0016)$, with standard error $0.04$.

**Step:** Convert the counts: $12/100 = 0.12$ and $28/100 = 0.28$.

**Step:** The limits standardize to $z = (0.12 - 0.2)/0.04 = -2$ and $z = (0.28 - 0.2)/0.04 = 2$.

**Step:** $P \approx \Phi(2) - \Phi(-2) = 2(0.9772) - 1 = 0.9544$.

---

:: id=clt-proportions-22 kp=clt-proportions d=4 section=clt-proportions-sec3
? In a large town, $25\%$ of the households have a pet. A random sample of $75$ households is taken. Find the approximate probability that between $15$ and $24$ of them (inclusive) have a pet. Use $\Phi(1.4) = 0.9192$ and $\Phi(-1) = 0.1587$.

**Answer:** 0.7605
**Tolerance:** 0.001

**Solution:**
**Step:** The conditions hold: $np = 18.75 > 5$ and $n(1 - p) = 56.25 > 5$. So $\hat p \approx N(0.25,\ 0.0025)$, with standard error $0.05$.

**Step:** Convert the counts by dividing by $n = 75$: $15/75 = 0.2$ and $24/75 = 0.32$. We want $P(0.2 \le \hat p \le 0.32)$.

**Step:** The limits standardize to $z = (0.2 - 0.25)/0.05 = -1$ and $z = (0.32 - 0.25)/0.05 = 1.4$. The two $z$-values are not symmetric, so we cannot use $2\Phi - 1$.

**Step:** $P \approx \Phi(1.4) - \Phi(-1) = 0.9192 - 0.1587 = 0.7605$.

**Step:** Check: the interval runs from one standard error below the mean to $1.4$ above it, so a probability near three quarters is sensible.

---

:: id=clt-proportions-23 kp=clt-proportions d=3 section=clt-proportions-sec2
? A pollster uses a sample of $n = 100$ people, and $\hat p \approx N\!\left(p,\ \dfrac{p(1 - p)}{n}\right)$ holds. She wants the standard deviation of $\hat p$ to be half as large. What sample size should she use, with the same $p$?

1. $200$
2. $400$
3. $150$
4. $300$
5. $500$

**Correct:** 2

**Solution:**
**Step:** The standard deviation of $\hat p$ is $\sqrt{p(1 - p)/n}$. The sample size sits under a square root, so changing $n$ by a factor $k$ changes the standard deviation by $1/\sqrt k$.

**Step:** To halve the standard deviation we need $1/\sqrt k = 1/2$, so $\sqrt k = 2$ and $k = 4$.

**Step:** The new sample size is $4 \times 100 = 400$. Check: the old standard deviation was $\sqrt{p(1 - p)/100}$ and the new one is $\sqrt{p(1 - p)/400} = \tfrac12\sqrt{p(1 - p)/100}$, exactly half.

**Step:** Why the others fail: doubling to $200$ divides the standard deviation by only $\sqrt 2 \approx 1.41$. The sizes $150$, $300$ and $500$ give factors of about $1.22$, $1.73$ and $2.24$. Only $400$ gives exactly $2$.

---

:: id=clt-proportions-24 kp=clt-proportions d=4 section=clt-proportions-sec2
? A first poll of $100$ people found that $10$ of them own a boat, so $\hat p = 0.1$. Treat $p = 0.1$ as the population proportion for a second, independent random poll of $100$ people. Find the approximate probability that less than $7\%$ of the second sample own a boat. Use $\Phi(1) = 0.8413$.

**Answer:** 0.1587
**Tolerance:** 0.001

**Solution:**
**Step:** The true $p$ is unknown, so we use the estimate $0.1$ in its place. The conditions are checked with that estimate: $np = 10 > 5$ and $n(1 - p) = 90 > 5$. So $\hat p \approx N(0.1,\ p(1 - p)/n)$ for the second poll.

**Step:** The variance is $\dfrac{0.1 \times 0.9}{100} = 0.0009$, so the standard error is $0.03$.

**Step:** The limit standardizes to $z = (0.07 - 0.1)/0.03 = -1$.

**Step:** $P(\hat p < 0.07) \approx \Phi(-1) = 1 - \Phi(1) = 1 - 0.8413 = 0.1587$.

**Step:** Check: the limit is one standard error below the estimate, so about $16\%$ of the probability lies below it.

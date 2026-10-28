:: id=bayesian-estimation-01 kp=bayesian-estimation d=1 section=bayesian-estimation-sec1
? A prior for a success probability $p$ is Beta$(4, 16)$. Find the prior mean of $p$.

**Answer:** 0.2

**Solution:**
**Step:** A Beta$(a, b)$ prior has mean $\dfrac{a}{a+b}$. You only need this mean, not the shape of the curve.
**Step:** Here $a = 4$ and $b = 16$, so $a + b = 20$.
**Step:** The mean is $\dfrac{4}{20} = 0.2$, which is the success rate in the $20$ imaginary trials the prior stands for.

---

:: id=bayesian-estimation-02 kp=bayesian-estimation d=1 section=bayesian-estimation-sec1
? A prior for a defect rate $p$ is Beta$(7, 93)$. Find the prior mean of $p$.

**Answer:** 0.07

**Solution:**
**Step:** A Beta$(a, b)$ prior has mean $\dfrac{a}{a+b}$, where $a$ counts prior successes and $b$ prior failures.
**Step:** With $a = 7$ and $b = 93$, the total is $a + b = 100$.
**Step:** The mean is $\dfrac{7}{100} = 0.07$, a prior belief of about $7\%$ defective.

---

:: id=bayesian-estimation-03 kp=bayesian-estimation d=1 section=bayesian-estimation-sec1
? A process engineer's historical data suggest a machine's defect rate $p$ is "probably around $0.05$". In the **frequentist** framework used in this lecture, how is $p$ treated?

1. As a random variable with a prior distribution
2. As a fixed, unknown constant
3. As the sample proportion of defective parts
4. As the posterior mean of the defect rate
5. As a statistic computed from the sample

**Correct:** 2

**Solution:**
**Step:** In the frequentist view the parameter $p$ is a fixed constant that we do not know. All the randomness comes from the sample.
**Step:** Option 1 describes the Bayesian view. Options 3 and 5 describe the estimator $\hat{p}$, which is a statistic and changes from sample to sample. Option 4 is a Bayesian point estimate.
**Step:** So the answer is option 2.

---

:: id=bayesian-estimation-04 kp=bayesian-estimation d=2 section=bayesian-estimation-sec1
? A Beta$(2, 38)$ prior is worth a number of trials "already seen". How many trials is that?

**Answer:** 40

**Solution:**
**Step:** A Beta$(a, b)$ prior is worth $a + b$ trials already seen, of which $a$ were successes.
**Step:** Add the two parameters: $a + b = 2 + 38 = 40$ trials, with $2$ successes.
**Step:** The prior mean is $\dfrac{2}{40} = 0.05$, the observed rate in those imaginary trials.

---

:: id=bayesian-estimation-05 kp=bayesian-estimation d=2 section=bayesian-estimation-sec1
? A Beta$(3, 27)$ prior can be read as having already seen some trials with some successes. Find both numbers.

**Input:** trials:
**Answer:** 30
**Input:** successes:
**Answer:** 3

**Solution:**
**Step:** For a Beta$(a, b)$ prior, the number of trials already seen is $a + b$ and the number of successes among them is $a$.
**Step:** Trials: $3 + 27 = 30$. Successes: $a = 3$. The other $27$ were failures.
**Step:** The matching prior mean is $\dfrac{3}{30} = 0.1$, so the prior believes in about a $10\%$ success rate.

---

:: id=bayesian-estimation-06 kp=bayesian-estimation d=2 section=bayesian-estimation-sec1
? An engineer believes a defect rate is about $0.05$ and wants a Beta$(a, b)$ prior worth $100$ trials. Find $a$ and $b$.

**Input:** $a$:
**Answer:** 5
**Input:** $b$:
**Answer:** 95

**Solution:**
**Step:** The prior is worth $a + b$ trials and has mean $\dfrac{a}{a+b}$. So $a + b = 100$ and $\dfrac{a}{100} = 0.05$.
**Step:** Then $a = 0.05 \cdot 100 = 5$.
**Step:** The failures make up the rest: $b = 100 - 5 = 95$. The prior is Beta$(5, 95)$.

---

:: id=bayesian-estimation-07 kp=bayesian-estimation d=3 section=bayesian-estimation-sec1
? A process engineer has historical data suggesting a machine's defect rate $p$ is "probably around $0.05$, but could be anywhere from $0.02$ to $0.08$". A new sample of parts is then tested. In the Bayesian framework, how is the historical belief used, and what is it called?

1. It is written as a prior distribution on $p$, then updated by Bayes' theorem with the sample
2. It is added to the sample as extra parts, and the MLE is computed as usual
3. It is the posterior distribution, found after the new sample is tested
4. It is the likelihood of the data given $p$
5. It is ignored, because $p$ must be estimated from the new sample alone

**Correct:** 1

**Solution:**
**Step:** The Bayesian view treats $p$ as a random variable. Belief held *before* the data is a **prior distribution** on $p$.
**Step:** Bayes' theorem then combines the prior with the likelihood of the new sample to give the **posterior**: posterior $\propto$ likelihood $\times$ prior.
**Step:** Option 3 swaps the roles of prior and posterior: the posterior is what we believe after the sample, not before.
**Step:** Option 4 confuses the prior with the likelihood, which is the probability of the data given $p$.
**Step:** Option 2 describes no standard method, and option 5 is the frequentist view. So the answer is option 1.

---

:: id=bayesian-estimation-08 kp=bayesian-estimation d=3 section=bayesian-estimation-sec1
? Which statements about Bayesian estimation are true?

1. The posterior is proportional to the likelihood times the prior.
2. The prior is chosen after the data have been seen.
3. A common Bayesian point estimate is the mean of the posterior.
4. In the Bayesian framework the parameter $p$ is a fixed constant with no distribution.
5. With a Beta prior and binomial data, the posterior is again a Beta curve.

**Correct:** 1, 3, 5

**Solution:**
**Step:** Statement 1 is true. This is Bayes' theorem for a parameter: $f(\theta \mid \text{data}) \propto L(\theta)\,\pi(\theta)$.
**Step:** Statement 2 is false. The prior is what we believe *before* seeing the data. That is the whole point of the word.
**Step:** Statement 3 is true. The posterior mean is the usual Bayesian estimate.
**Step:** Statement 4 is false. Giving $p$ a distribution is exactly what makes an analysis Bayesian.
**Step:** Statement 5 is true. The update is Beta$(a, b) \to$ Beta$(a + x,\, b + n - x)$.
**Step:** The true statements are 1, 3 and 5.

---

:: id=bayesian-estimation-09 kp=bayesian-estimation d=3 section=bayesian-estimation-sec1
? A baker believes the under-weight rate is $0.25$ and wants a Beta$(a, b)$ prior worth $80$ trials. Find $a$ and $b$.

**Input:** $a$:
**Answer:** 20
**Input:** $b$:
**Answer:** 60

**Solution:**
**Step:** The prior has mean $\dfrac{a}{a+b}$ and is worth $a + b$ trials, so the total is $a + b = 80$.
**Step:** The successes are the mean times the total: $a = 0.25 \cdot 80 = 20$.
**Step:** The failures are the rest: $b = 80 - 20 = 60$, so the prior is Beta$(20, 60)$.
**Step:** Check: $\dfrac{20}{80} = 0.25$, as wanted.

---

:: id=bayesian-estimation-10 kp=bayesian-estimation d=1 section=bayesian-estimation-sec2
? A prior for $p$ is Beta$(2, 8)$. A sample of $n = 10$ trials has $x = 3$ successes. Find the posterior parameters.

**Input:** $a$:
**Answer:** 5
**Input:** $b$:
**Answer:** 15

**Solution:**
**Step:** The posterior is Beta$(a + x,\; b + n - x)$: add the sample's successes to $a$ and its failures to $b$.
**Step:** Successes: $2 + 3 = 5$. Failures: $n - x = 10 - 3 = 7$, so $8 + 7 = 15$.
**Step:** The posterior is Beta$(5, 15)$, with mean $\dfrac{5}{20} = 0.25$.

---

:: id=bayesian-estimation-11 kp=bayesian-estimation d=1 section=bayesian-estimation-sec2
? A prior for $p$ is Beta$(5, 5)$. A sample of $n = 20$ trials has $x = 12$ successes. Find the posterior parameters.

**Input:** $a$:
**Answer:** 17
**Input:** $b$:
**Answer:** 13

**Solution:**
**Step:** The posterior is Beta$(a + x,\; b + n - x)$: successes join $a$ and failures join $b$.
**Step:** Successes: $5 + 12 = 17$. Failures: $20 - 12 = 8$, so $5 + 8 = 13$.
**Step:** The posterior is Beta$(17, 13)$. Check: $17 + 13 = 30 = 10 + 20$, the prior's trials plus the real ones.

---

:: id=bayesian-estimation-12 kp=bayesian-estimation d=2 section=bayesian-estimation-sec2
? A prior for a defect rate $p$ is Beta$(3, 47)$. In $n = 100$ parts, $x = 12$ are defective. Find the posterior mean of $p$.

**Answer:** 0.1

**Solution:**
**Step:** Add the counts: $a + x = 3 + 12 = 15$ and $b + n - x = 47 + 88 = 135$, so the posterior is Beta$(15, 135)$.
**Step:** Its mean is $\dfrac{a + x}{a + b + n} = \dfrac{15}{150} = 0.1$.
**Step:** The prior mean was $0.06$ and the sample proportion $0.12$, so $0.1$ lies between them, closer to the data because $100$ real parts outweigh $50$ imaginary ones.

---

:: id=bayesian-estimation-13 kp=bayesian-estimation d=2 section=bayesian-estimation-sec2
? A prior for $p$ is Beta$(4, 6)$. A sample of $n = 10$ trials has $x = 5$ successes. Find the posterior mean of $p$.

**Answer:** 0.45

**Solution:**
**Step:** The posterior mean is $\dfrac{a + x}{a + b + n}$.
**Step:** $\dfrac{4 + 5}{4 + 6 + 10} = \dfrac{9}{20} = 0.45$.
**Step:** The prior mean is $0.4$ and the sample proportion $0.5$, so $0.45$ is exactly halfway: the prior (worth $10$ trials) and the data (worth $10$ trials) count equally.

---

:: id=bayesian-estimation-14 kp=bayesian-estimation d=3 section=bayesian-estimation-sec2
? A prior for $p$ is Beta$(2, 18)$. A sample of $n = 30$ trials has $x = 3$ successes. Find the posterior mean of $p$.

**Answer:** 0.1

**Solution:**
**Step:** The posterior mean is $\dfrac{a + x}{a + b + n}$: successes over all trials, imaginary and real.
**Step:** The numerator is $a + x = 2 + 3 = 5$ and the denominator is $a + b + n = 20 + 30 = 50$.
**Step:** So the mean is $\dfrac{5}{50} = 0.1$.
**Step:** Now compare. The prior mean $\dfrac{2}{20}$ and the sample proportion $\dfrac{3}{30}$ are both $0.1$. When the prior and the data agree, the posterior mean agrees too, whatever the weights.

---

:: id=bayesian-estimation-15 kp=bayesian-estimation d=3 section=bayesian-estimation-sec2
? A prior for $p$ is Beta$(3, 17)$. A sample of $n = 20$ trials has $x = 6$ successes. Fill in the update.

**Template:** $\text{Beta}(3 + \blank{6},\ 17 + \blank{14}) = \text{Beta}(\blank{9},\ \blank{31})$

**Solution:**
**Step:** The posterior is Beta$(a + x,\; b + n - x)$.
**Step:** The successes added to $a$ are $x = 6$. The failures added to $b$ are $n - x = 20 - 6 = 14$.
**Step:** Then $3 + 6 = 9$ and $17 + 14 = 31$, so the posterior is Beta$(9, 31)$.
**Step:** Check: $9 + 31 = 40$, which is the prior's $20$ trials plus the sample's $20$.

---

:: id=bayesian-estimation-16 kp=bayesian-estimation d=4 section=bayesian-estimation-sec2
? A prior for $p$ is Beta$(1, 19)$. A sample of $n = 80$ trials has $x = 20$ successes. Find the posterior mean of $p$.

**Answer:** 0.21

**Solution:**
**Step:** First update the prior. There are $n - x = 60$ failures, so the posterior has $a + x = 1 + 20 = 21$ and $b + n - x = 19 + 60 = 79$, that is Beta$(21, 79)$.
**Step:** Its mean is $\dfrac{21}{21 + 79} = \dfrac{21}{100} = 0.21$.
**Step:** Shortcut: the formula $\dfrac{a + x}{a + b + n} = \dfrac{21}{100}$ gives the same value without naming $b$.
**Step:** Compare: prior mean $0.05$, sample proportion $\dfrac{20}{80} = 0.25$. The estimate $0.21$ is close to the sample proportion because $80$ real trials outweigh the prior's $20$.

---

:: id=bayesian-estimation-17 kp=bayesian-estimation d=4 section=bayesian-estimation-sec2
? A prior for $p$ is Beta$(2, 8)$. After a sample of $n = 40$ trials the posterior is Beta$(12, 38)$. How many successes $x$ were in the sample?

**Answer:** 10

**Solution:**
**Step:** The update adds the sample's successes to $a$, so the new first parameter is $a + x = 12$.
**Step:** The prior's first parameter is $a = 2$, so the sample added $x = 12 - 2$.
**Step:** That gives $x = 10$ successes in the sample.
**Step:** Check with the second parameter: $b + n - x = 8 + 40 - 10 = 38$, which matches the posterior, so $x = 10$ is right.

---

:: id=bayesian-estimation-18 kp=bayesian-estimation d=2 section=bayesian-estimation-sec3
? A prior for $p$ is Beta$(4, 16)$ and the sample has $n = 80$ trials. Find the weight the posterior mean puts on the prior mean.

**Answer:** 0.2

**Solution:**
**Step:** The prior weight is $\dfrac{a+b}{a+b+n}$, the share of all trials that are imaginary prior trials.
**Step:** $a + b = 20$ and $a + b + n = 20 + 80 = 100$, so the prior weight is $\dfrac{20}{100} = 0.2$.
**Step:** The data gets the remaining $0.8$.

---

:: id=bayesian-estimation-19 kp=bayesian-estimation d=2 section=bayesian-estimation-sec3
? A prior for $p$ is Beta$(6, 14)$ and the sample has $n = 30$ trials. Find the weight the posterior mean puts on the sample proportion.

**Answer:** 0.6

**Solution:**
**Step:** The data weight is $\dfrac{n}{a+b+n}$, the share of all trials that are real observations.
**Step:** Here $a + b = 20$, so the weight is $\dfrac{30}{20 + 30} = \dfrac{30}{50} = 0.6$.
**Step:** The prior weight is the other $0.4$, since the two weights add to $1$.

---

:: id=bayesian-estimation-20 kp=bayesian-estimation d=3 section=bayesian-estimation-sec3
? A prior for $p$ is Beta$(8, 12)$. A sample of $n = 60$ trials has $x = 15$ successes. Find the posterior mean of $p$.

**Answer:** 0.2875

**Solution:**
**Step:** The posterior mean is $\dfrac{a + x}{a + b + n}$: successes over all trials, imaginary and real.
**Step:** Substitute $a = 8$, $b = 12$, $n = 60$, $x = 15$: the numerator is $8 + 15 = 23$ and the denominator is $20 + 60 = 80$.
**Step:** So the mean is $\dfrac{23}{80} = 0.2875$.
**Step:** Check with weights. The prior mean is $0.4$ with weight $\dfrac{20}{80} = 0.25$, and the MLE is $\dfrac{15}{60} = 0.25$ with weight $0.75$: $0.25(0.4) + 0.75(0.25) = 0.10 + 0.1875 = 0.2875$.

---

:: id=bayesian-estimation-21 kp=bayesian-estimation d=3 section=bayesian-estimation-sec3
? A prior for a defect rate has mean $0.05$. Three samples all show an observed defect rate of exactly $0.10$, with $n = 10$, then $n = 60$, then $n = 600$ parts. What happens to the posterior mean as $n$ grows?

1. It stays at the prior mean $0.05$
2. It moves from near the prior mean toward $0.10$ and gets closer to it
3. It jumps to $0.10$ already at $n = 10$
4. It moves away from both $0.05$ and $0.10$
5. It oscillates between $0.05$ and $0.10$

**Correct:** 2

**Solution:**
**Step:** The posterior mean is a weighted average of the prior mean ($0.05$) and the MLE ($0.10$), with data weight $\dfrac{n}{a+b+n}$.
**Step:** As $n$ grows the data weight rises toward $1$, so the posterior mean climbs from just above $0.05$ toward $0.10$ without ever passing it.
**Step:** Option 1 would need the data to have no weight, and option 3 would need the prior to have no weight.
**Step:** Option 4 is impossible for a weighted average of two values, and option 5 fails because the weights change steadily with $n$. So the answer is option 2.

---

:: id=bayesian-estimation-22 kp=bayesian-estimation d=4 section=bayesian-estimation-sec3
? A prior for a defect rate has mean $0.05$ and is worth $40$ trials. A sample of $n = 160$ parts has a defect rate (MLE) of $0.10$. Use the weights to find the posterior mean.

**Answer:** 0.09

**Solution:**
**Step:** The posterior mean is (prior weight)(prior mean) $+$ (data weight)(MLE), with prior weight $\dfrac{40}{40 + 160}$ and data weight $\dfrac{160}{40 + 160}$.
**Step:** The weights are $\dfrac{40}{200} = 0.2$ and $\dfrac{160}{200} = 0.8$.
**Step:** $0.2(0.05) + 0.8(0.10) = 0.01 + 0.08 = 0.09$.
**Step:** Check by counts: the prior is Beta$(2, 38)$, the sample has $x = 16$ defects, and $\dfrac{2 + 16}{200} = 0.09$.

---

:: id=bayesian-estimation-23 kp=bayesian-estimation d=4 section=bayesian-estimation-sec3
? A prior for $p$ is worth $a + b = 20$ trials. How many trials $n$ must the sample have so that the data weight in the posterior mean is $0.75$?

**Answer:** 60

**Solution:**
**Step:** The data weight is $\dfrac{n}{a+b+n}$. Set it equal to $0.75$:
$$\frac{n}{20 + n} = 0.75.$$
**Step:** Multiply both sides by $20 + n$: $n = 0.75(20 + n) = 15 + 0.75n$.
**Step:** Then $0.25n = 15$, so $n = 60$.
**Step:** Check: $\dfrac{60}{80} = 0.75$. In general, a data weight of $0.75$ means the data is worth three times the prior.

---

:: id=bayesian-estimation-24 kp=bayesian-estimation d=4 section=bayesian-estimation-sec3
? Which statements about the posterior mean for a Beta$(a, b)$ prior and $x$ successes in $n$ trials are true?

1. It always lies between the prior mean and the sample proportion $x/n$.
2. A larger sample size $n$ gives the data more weight.
3. A larger $a + b$ pulls the posterior mean closer to the prior mean.
4. It equals the sample proportion $x/n$ for every $n > 0$.
5. The weight on the data is $\dfrac{a+b}{a+b+n}$.

**Correct:** 1, 2, 3

**Solution:**
**Step:** Statement 1 is true. The posterior mean is a weighted average with two positive weights that add to $1$, so it lies between the two values.
**Step:** Statement 2 is true. The data weight $\dfrac{n}{a+b+n}$ grows as $n$ grows.
**Step:** Statement 3 is true. A larger $a + b$ increases the prior weight $\dfrac{a+b}{a+b+n}$.
**Step:** Statement 4 is false. The posterior mean equals $x/n$ only in the limit of very large $n$ (or if the prior mean already equals $x/n$).
**Step:** Statement 5 is false. That expression is the weight on the **prior**; the data weight is $\dfrac{n}{a+b+n}$.
**Step:** The true statements are 1, 2 and 3.

---

:: id=bayesian-estimation-25 kp=bayesian-estimation d=5 section=bayesian-estimation-sec3
? A prior for $p$ is Beta$(3, 27)$. A sample of $n = 70$ trials gives a posterior mean of exactly $0.2$. How many successes $x$ were in the sample?

**Answer:** 17

**Solution:**
**Step:** The posterior mean is $\dfrac{a + x}{a + b + n}$. Here $a + b + n = 30 + 70 = 100$.
**Step:** Set $\dfrac{3 + x}{100} = 0.2$ and multiply both sides by $100$ to get $3 + x = 20$.
**Step:** Subtract the prior's $3$ successes from both sides: $x = 17$.
**Step:** Check the update: the posterior is Beta with $a + x = 20$ and $b + n - x = 27 + 53 = 80$, with mean $\dfrac{20}{100} = 0.2$.
**Step:** Sense check: the sample proportion is $\dfrac{17}{70} \approx 0.243$, the posterior mean is $0.2$ and the prior mean is $0.1$. The posterior mean sits between the other two, as a weighted average must.

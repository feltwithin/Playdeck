---
topic: hypergeometric-modeling
title: Modeling With the Hypergeometric Distribution
order: 224
kps:
  - key: hypergeometric-modeling
    title: Recognising hypergeometric situations and computing their probabilities in context
    prerequisites: [hypergeometric/hypergeometric-pmf, binomial-modeling/binomial-modeling]
    from: [hypergeometric-pmf]
  - key: hypergeometric-mean-variance
    title: Mean and variance of a hypergeometric variable
    prerequisites: [hypergeometric-modeling, binomial-mean-variance/binomial-mean-variance]
---

# Lesson: full
:: id=hypergeometric-modeling-lesson minutes=45 title="Modeling With the Hypergeometric Distribution"

## Is it hypergeometric? Modeling a situation
:: role=tutorial kp=hypergeometric-modeling

Before using the formula, make sure the story fits. A random variable is hypergeometric when

- there is a **finite population** of $N$ items, with exactly $K$ of them successes;
- we draw a **fixed number** $n$ of items **without replacement**;
- the variable **counts the successes** in the sample.

Telltale signs of something else: a count of events over time or space (misspellings in a book) has no fixed number of draws. Items drawn with replacement, or from an effectively endless source with a constant success probability, give a binomial. Waiting until the first success gives a geometric.

If there are several types of item, the "successes" are just the type we count. The other types are all failures. Add all the types to get $N$.

---

## Example: deciding whether a variable is hypergeometric
:: role=example kp=hypergeometric-modeling id=hypergeometric-modeling-sec1

Which of these can be modeled as hypergeometric?

I. The number of cracked tiles among $5$ tiles picked at random from a carton of $30$ tiles, $4$ of them cracked.

II. The number of tiles inspected up to and including the first cracked one.

III. The number of scratches found on a ceramic plate.

**Step 1: recall the conditions.** Finite population with $K$ successes, a fixed sample size drawn without replacement, and a count of successes in the sample.

**Step 2: statement I.** The carton is a finite population ($N = 30$, $K = 4$) and we take a fixed $n = 5$ tiles and count the cracked ones. All three conditions hold. It is hypergeometric.

**Step 3: statement II.** The number of tiles inspected is not fixed: we stop at the first cracked one. This is a waiting time (geometric), so it is not hypergeometric.

**Step 4: statement III.** Scratches on a plate are events in space with no fixed number of draws and no finite pool of items. Not hypergeometric.

**Step 5: combine.** Only I fits.

---

:: role=check kp=hypergeometric-modeling id=hypergeometric-pmf-lesson-check-6
? Which of the following can be modeled as a hypergeometric random variable?

I. The number of aces in a $5$-card hand dealt from a standard deck.

II. The number of heads in $12$ tosses of a fair coin.

III. The voltage reading of a sensor.

1. I only
2. II only
3. III only
4. I and II only
5. I and III only

**Correct:** 1

**Solution:**
**Step:** A hypergeometric variable counts successes in a fixed number of draws without replacement from a finite population.
**Step:** I fits: the deck has $N = 52$ cards, $K = 4$ aces, $n = 5$ cards dealt. II is a binomial count, because the tosses are independent with a fixed probability and nothing is removed from a finite population. III is a measurement, not a count of successes. So the answer is I only.

---

:: role=check kp=hypergeometric-modeling id=hypergeometric-pmf-lesson-check-6b
? Which of the following can be modeled as a hypergeometric random variable?

I. The number of red marbles among $4$ drawn at once from a bag with $5$ red and $8$ blue marbles.

II. The number of rolls of a die until the first six.

III. The number of spades in a $7$-card hand dealt from a standard deck.

1. I only
2. II only
3. III only
4. I and II only
5. I and III only

**Correct:** 5

**Solution:**
**Step:** Hypergeometric needs a finite population, a fixed sample size, no replacement, and a count of successes.
**Step:** I fits ($N = 13$, $K = 5$, $n = 4$). II is a waiting time, which is geometric. III fits ($N = 52$, $K = 13$, $n = 7$). So the answer is I and III only.

---

## Example: several types of item
:: role=example kp=hypergeometric-modeling id=hypergeometric-modeling-sec2

A crate holds $7$ steel bolts, $8$ brass bolts and $5$ nickel bolts. Six bolts are taken out at random, one after another, and none is put back. What is the probability that exactly $3$ of them are steel? Round to $4$ decimal places.

**Step 1: model it.** We count steel bolts, so "steel" is a success. The brass and nickel bolts are both failures. The population has $N = 7 + 8 + 5 = 20$ bolts with $K = 7$ successes, and the sample is $n = 6$. So $X \sim \text{Hypergeometric}(20, 7, 6)$.

**Step 2: write the PMF value.** Recall $f(x) = \dfrac{\binom{K}{x}\binom{N-K}{n-x}}{\binom{N}{n}}$. The failures number $20 - 7 = 13$ and the sample holds $6 - 3 = 3$ of them:

$$P(X = 3) = \frac{\binom{7}{3}\binom{13}{3}}{\binom{20}{6}}.$$

**Step 3: evaluate.** $\binom{7}{3} = 35$, $\binom{13}{3} = 286$, $\binom{20}{6} = 38760$:

$$P(X = 3) = \frac{35 \cdot 286}{38760} = \frac{10010}{38760} \approx 0.2583.$$

---

:: role=check kp=hypergeometric-modeling id=hypergeometric-pmf-lesson-check-7
? A tray has $10$ cherry, $9$ lemon and $5$ lime sweets. Five sweets are taken at random, one after another, with none put back. What is the probability that exactly $2$ are cherry? Round to $4$ decimal places.

**Answer:** 0.3854
**Tolerance:** 0.00005

**Solution:**
**Step:** Cherry is the success: $N = 10 + 9 + 5 = 24$, $K = 10$, $n = 5$. Lemon and lime are failures, $24 - 10 = 14$ of them.
**Step:** $P(X = 2) = \dfrac{\binom{10}{2}\binom{14}{3}}{\binom{24}{5}} = \dfrac{45 \cdot 364}{42504} = \dfrac{16380}{42504} \approx 0.3854$.

---

:: role=check kp=hypergeometric-modeling id=hypergeometric-pmf-lesson-check-7b
? A parts bin holds $9$ type-A, $12$ type-B and $9$ type-C resistors. Six are drawn at random, one after another, with none put back. What is the probability that exactly $3$ are type A? Round to $4$ decimal places.

**Answer:** 0.1882
**Tolerance:** 0.00005

**Solution:**
**Step:** Type A is the success: $N = 9 + 12 + 9 = 30$, $K = 9$, $n = 6$. There are $30 - 9 = 21$ failures.
**Step:** $P(X = 3) = \dfrac{\binom{9}{3}\binom{21}{3}}{\binom{30}{6}} = \dfrac{84 \cdot 1330}{593775} = \dfrac{111720}{593775} \approx 0.1882$.

---

## Mean and variance
:: role=tutorial kp=hypergeometric-mean-variance

Let $X \sim \text{Hypergeometric}(N, K, n)$ and write $p = \dfrac{K}{N}$ for the fraction of successes in the population. Then

$$E[X] = np = \frac{nK}{N}, \qquad \text{Var}[X] = np(1-p)\cdot\frac{N-n}{N-1}.$$

The mean is the same as for a binomial with $p = K/N$: each drawn item is a success with probability $p$, so we expect $np$ successes. In expanded form the variance is

$$\text{Var}[X] = \frac{nK(N-K)(N-n)}{N^2(N-1)},$$

and the standard deviation is its square root.

To use these, first find $N$, $K$ and $n$ from the story, as in the PMF. Then substitute.

---

## Example: the mean
:: role=example kp=hypergeometric-mean-variance id=hypergeometric-mean-variance-sec1

A shelf holds $28$ gadgets, $9$ of them from supplier X. Six gadgets are picked at random without replacement. Find the expected number from supplier X, to $1$ decimal place.

**Step 1: model it.** The supplier's gadgets are the successes: $N = 28$, $K = 9$, $n = 6$.

**Step 2: recall the mean.** $E[X] = \dfrac{nK}{N}$: the sample size times the fraction of successes in the population.

**Step 3: substitute.**

$$E[X] = \frac{6 \cdot 9}{28} = \frac{54}{28} \approx 1.9.$$

So on average about $1.9$ of the six come from supplier X. (Sanity check: $9/28$ is a bit under a third, and a third of $6$ is $2$.)

---

:: role=check kp=hypergeometric-mean-variance id=hypergeometric-mean-variance-lesson-check-1
? A lot has $30$ chips and $12$ of them are defective. Five chips are drawn without replacement. Find the expected number of defective chips in the sample.

**Answer:** 2

**Solution:**
**Step:** For a hypergeometric variable $E[X] = \dfrac{nK}{N}$, with $N = 30$ chips, $K = 12$ defective and a sample of $n = 5$.
**Step:** $E[X] = \dfrac{5 \cdot 12}{30} = \dfrac{60}{30} = 2$.

---

:: role=check kp=hypergeometric-mean-variance id=hypergeometric-mean-variance-lesson-check-1b
? A crate holds $35$ fasteners, $14$ of them stainless. Nine fasteners are picked at random without replacement. Find the expected number of stainless fasteners picked.

**Answer:** 3.6

**Solution:**
**Step:** Recall $E[X] = \dfrac{nK}{N}$ with $N = 35$, $K = 14$ and $n = 9$.
**Step:** $E[X] = \dfrac{9 \cdot 14}{35} = \dfrac{126}{35} = 3.6$.

---

## Example: the variance and standard deviation
:: role=example kp=hypergeometric-mean-variance id=hypergeometric-mean-variance-sec2

A box holds $26$ switches, $9$ of them faulty. Seven switches are drawn at random without replacement. Find the variance and the standard deviation of the number of faulty switches, to $4$ decimal places.

**Step 1: model it.** $N = 26$, $K = 9$, $n = 7$, so $N - K = 17$ and $N - n = 19$.

**Step 2: recall the variance.**

$$\text{Var}[X] = \frac{nK(N-K)(N-n)}{N^2(N-1)}.$$

**Step 3: substitute.**

$$\text{Var}[X] = \frac{7 \cdot 9 \cdot 17 \cdot 19}{26^2 \cdot 25} = \frac{20349}{16900} \approx 1.2041.$$

**Step 4: the standard deviation** is the square root of the variance: $\sqrt{1.2041} \approx 1.0973$.

---

:: role=check kp=hypergeometric-mean-variance id=hypergeometric-mean-variance-lesson-check-2
? A lot has $20$ units and $8$ of them are defective. Five units are drawn without replacement. Find the variance of the number of defective units drawn. Round to $4$ decimal places.

**Answer:** 0.9474
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $\text{Var}[X] = \dfrac{nK(N-K)(N-n)}{N^2(N-1)}$. Here $N = 20$, $K = 8$, $n = 5$, so $N - K = 12$ and $N - n = 15$.
**Step:** $\text{Var}[X] = \dfrac{5 \cdot 8 \cdot 12 \cdot 15}{400 \cdot 19} = \dfrac{7200}{7600} \approx 0.9474$.

---

:: role=check kp=hypergeometric-mean-variance id=hypergeometric-mean-variance-lesson-check-2b
? A drawer has $40$ items and $12$ of them are red. Eight are drawn without replacement. Find the standard deviation of the number of red items drawn. Round to $4$ decimal places.

**Answer:** 1.1741
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $\text{Var}[X] = \dfrac{nK(N-K)(N-n)}{N^2(N-1)}$ and $\text{SD}[X] = \sqrt{\text{Var}[X]}$. Here $N = 40$, $K = 12$, $n = 8$.
**Step:** $\text{Var}[X] = \dfrac{8 \cdot 12 \cdot 28 \cdot 32}{1600 \cdot 39} = \dfrac{86016}{62400} \approx 1.3785$.
**Step:** Take the square root: $\text{SD}[X] = \sqrt{1.3785} \approx 1.1741$.

---

## The finite population correction
:: role=tutorial kp=hypergeometric-mean-variance

Compare the hypergeometric variance with the binomial one, $np(1-p)$ with $p = K/N$:

$$\text{Var}[X] = np(1-p)\cdot\underbrace{\frac{N-n}{N-1}}_{\text{correction}}.$$

The factor $\dfrac{N-n}{N-1}$ is called the **finite population correction**. It is less than $1$ when $n > 1$, so sampling without replacement varies **less** than sampling with replacement. Intuitively, each item taken out of a finite lot gives information about what remains, which pulls the count towards its mean.

![Stem plots of the PMFs for x = 0 to 8: the hypergeometric (orange, Hypergeometric(20,10,8)) is taller at the centre and thinner in the tails than the binomial (blue, B(8,0.5))](https://posh-nightingale-269.convex.site/dojo/figures/b23ef3db17190ee8.svg)

Two limits show how it behaves. If $n = 1$ the factor is $1$: a single draw is just a Bernoulli trial. If $n = N$ the factor is $0$: we take the whole population, so $X = K$ with no variation. When the sample is a small part of a large population, $\frac{N-n}{N-1}$ is close to $1$ and the binomial is a good approximation.

---

## Example: comparing with the binomial
:: role=example kp=hypergeometric-mean-variance id=hypergeometric-mean-variance-sec3

A lot has $24$ parts, $9$ of them defective. Six parts are drawn. Find the variance of the number of defective parts (a) if the parts are drawn without replacement, and (b) if each part is returned before the next draw.

**Step 1: the shared pieces.** $p = \dfrac{9}{24} = 0.375$ and $n = 6$, so $np(1-p) = 6 \cdot 0.375 \cdot 0.625 = 1.40625$.

**Step 2: with replacement.** The draws are independent with $p = 0.375$, which is binomial: $\text{Var}[X] = np(1-p) = 1.40625$.

**Step 3: without replacement.** The correction factor is $\dfrac{N-n}{N-1} = \dfrac{18}{23}$, so

$$\text{Var}[X] = 1.40625 \cdot \frac{18}{23} \approx 1.1005.$$

**Step 4: compare.** $1.1005 < 1.4063$, as predicted by the correction factor being below $1$.

---

:: role=check kp=hypergeometric-mean-variance id=hypergeometric-mean-variance-lesson-check-3
? A lot has $50$ units and $20$ of them are defective. Ten units are drawn without replacement. Using the finite population correction, find the variance of the number of defective units. Round to $4$ decimal places.

**Answer:** 1.9592
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $\text{Var}[X] = np(1-p)\cdot\dfrac{N-n}{N-1}$ with $p = K/N$. Here $p = \dfrac{20}{50} = 0.4$, $n = 10$, $N = 50$.
**Step:** The binomial part is $10 \cdot 0.4 \cdot 0.6 = 2.4$ and the correction is $\dfrac{50 - 10}{50 - 1} = \dfrac{40}{49}$. So $\text{Var}[X] = 2.4 \cdot \dfrac{40}{49} \approx 1.9592$.

---

:: role=check kp=hypergeometric-mean-variance id=hypergeometric-mean-variance-lesson-check-3b
? A population has $N = 100$ items and a sample of $n = 10$ is drawn without replacement. Find the finite population correction factor $\dfrac{N-n}{N-1}$. Give an exact fraction in lowest terms.

**Answer:** \frac{10}{11}

**Solution:**
**Step:** The correction factor is $\dfrac{N-n}{N-1}$, and it multiplies the binomial variance to give the hypergeometric one.
**Step:** $\dfrac{100 - 10}{100 - 1} = \dfrac{90}{99} = \dfrac{10}{11}$, which is close to $1$, so the binomial is already a good approximation here.

---

# Lesson: recap
:: id=hypergeometric-modeling-recap minutes=6 title="Modeling with the hypergeometric distribution: recap"

## Spotting a hypergeometric variable
:: role=tutorial kp=hypergeometric-modeling

Hypergeometric: a **finite** population of $N$ items with $K$ successes, a **fixed** number $n$ drawn **without replacement**, and $X$ counts the successes drawn. Counts over time or space, draws with replacement, and waits for a first success are not hypergeometric.

With several types of item, the type we count is the success and every other type is a failure. Add all types to get $N$, then use $f(x) = \dfrac{\binom{K}{x}\binom{N-K}{n-x}}{\binom{N}{n}}$.

**Example.** A tray has $6$ apples, $4$ pears and $2$ plums, and $3$ fruits are taken. The chance of exactly $2$ pears is $\dfrac{\binom{4}{2}\binom{8}{1}}{\binom{12}{3}} = \dfrac{48}{220} \approx 0.2182$.

---

## Mean and variance
:: role=tutorial kp=hypergeometric-mean-variance

With $p = K/N$:

$$E[X] = np, \qquad \text{Var}[X] = np(1-p)\,\frac{N-n}{N-1}.$$

The factor $\frac{N-n}{N-1}$ is the finite population correction: the variance is the binomial one times a number below $1$.

**Example.** For $\text{Hypergeometric}(20, 8, 5)$: $E[X] = 5 \cdot 0.4 = 2$ and $\text{Var}[X] = 1.2 \cdot \dfrac{15}{19} \approx 0.9474$.

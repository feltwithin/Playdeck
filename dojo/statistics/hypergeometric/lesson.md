---
topic: hypergeometric
title: The Hypergeometric Distribution
order: 220
kps:
  - key: hypergeometric-pmf
    title: "The hypergeometric PMF: sampling without replacement"
    prerequisites: [counting/combinations, discrete-random-variables/pmf]
  - key: hypergeometric-mean-variance
    title: Mean and variance of a hypergeometric variable
    prerequisites: [hypergeometric-pmf, binomial-mean-variance/binomial-mean-variance]
---

# Lesson: full
:: id=hypergeometric-lesson minutes=75 title="The Hypergeometric Distribution"

## Sampling without replacement
:: role=tutorial kp=hypergeometric-pmf

The binomial distribution needs independent trials with the same success probability. That fails when we take items out of a small, finite lot and **do not put them back**. Each item we remove changes what is left, so the next draw has different odds.

Take a lot of $10$ gearboxes in which $4$ are faulty. We pick $3$ at random and let $X$ be the number of faulty ones among them. Every group of $3$ gearboxes is equally likely, so

$$P(X = 2) = \frac{\text{number of groups of 3 with exactly 2 faulty}}{\text{number of groups of 3}}.$$

To build a group with exactly $2$ faulty gearboxes, choose the $2$ faulty ones from the $4$ faulty, which can be done in $\binom{4}{2}$ ways. Then choose the other $1$ gearbox from the $6$ good ones, in $\binom{6}{1}$ ways. By the multiplication rule there are $\binom{4}{2}\binom{6}{1}$ such groups. All groups of $3$ number $\binom{10}{3}$. So

$$P(X = 2) = \frac{\binom{4}{2}\binom{6}{1}}{\binom{10}{3}} = \frac{6 \cdot 6}{120} = \frac{3}{10}.$$

Whenever a sample of size $n$ is drawn without replacement from $N$ items, of which $K$ are "successes", the count of successes follows a **hypergeometric distribution**, written $X \sim \text{Hypergeometric}(N, K, n)$. In the gearbox story, $X \sim \text{Hypergeometric}(10, 4, 3)$.

---

## Example: write the probability from a story
:: role=example kp=hypergeometric-pmf id=hypergeometric-pmf-sec1

A drawer holds $16$ fuses and $6$ of them are blown. Five fuses are pulled out at random. Let $X$ be the number of blown fuses in the sample. Write an expression for $P(X = 2)$.

**Step 1: say what is being counted.** The fuses are not returned, so this is sampling without replacement. Every set of $5$ fuses is equally likely, and

$$P(X = 2) = \frac{\text{sets of 5 fuses with exactly 2 blown}}{\text{sets of 5 fuses}}.$$

**Step 2: count the favourable sets.** Choose the $2$ blown fuses from the $6$ blown ones: $\binom{6}{2}$ ways. The other $5 - 2 = 3$ fuses in the sample must be good, and there are $16 - 6 = 10$ good fuses: $\binom{10}{3}$ ways. By the multiplication rule that is $\binom{6}{2}\binom{10}{3}$ sets.

**Step 3: count all sets.** Any $5$ fuses out of $16$: $\binom{16}{5}$.

**Step 4: divide.**

$$P(X = 2) = \frac{\binom{6}{2}\binom{10}{3}}{\binom{16}{5}}.$$

The two numbers on top of the successes' choices ($6$ and $2$) and the failures' choices ($10$ and $3$) always add to the matching numbers below: $6 + 10 = 16$ and $2 + 3 = 5$.

---

:: role=check kp=hypergeometric-pmf id=hypergeometric-pmf-lesson-check-1
? A box holds $13$ relays and $4$ of them are faulty. Five relays are drawn at random and $X$ counts the faulty ones in the sample. Fill in the working for $P(X = 1)$. Put the choice of faulty relays first on top.

**Template:** $P(X = 1) = \dfrac{\dbinom{\blank{4}}{\blank{1}}\dbinom{\blank{9}}{\blank{4}}}{\dbinom{\blank{13}}{\blank{5}}}$

**Solution:**
**Step:** Without replacement, $P(X = x)$ is the number of samples with exactly $x$ successes divided by the number of all samples. The successes are the faulty relays: $K = 4$ of the $N = 13$.
**Step:** Choose the $1$ faulty relay from $4$, then the other $5 - 1 = 4$ relays from the $13 - 4 = 9$ good ones. All samples are the $5$-relay subsets of $13$.

---

:: role=check kp=hypergeometric-pmf id=hypergeometric-pmf-lesson-check-1b
? A rack has $22$ circuit boards and $9$ of them are cracked. Six boards are chosen at random and $X$ counts the cracked ones in the sample. Fill in the working for $P(X = 3)$. Put the choice of cracked boards first on top.

**Template:** $P(X = 3) = \dfrac{\dbinom{\blank{9}}{\blank{3}}\dbinom{\blank{13}}{\blank{3}}}{\dbinom{\blank{22}}{\blank{6}}}$

**Solution:**
**Step:** The probability is the number of samples with exactly $3$ cracked boards divided by the number of all samples of $6$ boards. There are $9$ cracked and $22 - 9 = 13$ sound boards.
**Step:** Choose the $3$ cracked boards from $9$, then the other $6 - 3 = 3$ boards from the $13$ sound ones. The denominator is the number of ways to pick $6$ boards from $22$.

---

## The notation and a numerical answer
:: role=tutorial kp=hypergeometric-pmf

The shorthand $X \sim \text{Hypergeometric}(N, K, n)$ packs the whole story into three numbers: the **population** size $N$, the number of **successes** $K$ in it, and the **sample** size $n$. If a problem gives you the shorthand instead of a story, nothing changes: the successes are the $K$ special items and the failures are the other $N - K$.

For a single value $x$,

$$P(X = x) = \frac{\binom{K}{x}\binom{N-K}{n-x}}{\binom{N}{n}}.$$

Read it as: choose $x$ of the $K$ successes, choose the remaining $n - x$ of the $N - K$ failures, divide by all ways to choose the sample.

---

## Example: a probability from the notation
:: role=example kp=hypergeometric-pmf id=hypergeometric-pmf-sec2

Given $X \sim \text{Hypergeometric}(13, 6, 4)$, compute $P(X = 2)$. Round to $3$ decimal places.

**Step 1: read the three numbers.** $N = 13$ items, $K = 6$ successes, a sample of $n = 4$. We want $x = 2$ successes. Recall

$$P(X = x) = \frac{\binom{K}{x}\binom{N-K}{n-x}}{\binom{N}{n}}.$$

**Step 2: fill in the formula.** There are $N - K = 7$ failures and the sample holds $n - x = 2$ of them:

$$P(X = 2) = \frac{\binom{6}{2}\binom{7}{2}}{\binom{13}{4}}.$$

**Step 3: evaluate.** $\binom{6}{2} = 15$, $\binom{7}{2} = 21$ and $\binom{13}{4} = 715$, so

$$P(X = 2) = \frac{15 \cdot 21}{715} = \frac{315}{715} \approx 0.441.$$

---

:: role=check kp=hypergeometric-pmf id=hypergeometric-pmf-lesson-check-2
? Given $X \sim \text{Hypergeometric}(8, 3, 4)$, compute $P(X = 1)$. Give an exact fraction.

**Answer:** \frac{3}{7}

**Solution:**
**Step:** Recall $P(X = x) = \dfrac{\binom{K}{x}\binom{N-K}{n-x}}{\binom{N}{n}}$ with $N = 8$, $K = 3$, $n = 4$ and $x = 1$.
**Step:** $P(X = 1) = \dfrac{\binom{3}{1}\binom{5}{3}}{\binom{8}{4}} = \dfrac{3 \cdot 10}{70} = \dfrac{30}{70} = \dfrac{3}{7}$.

---

:: role=check kp=hypergeometric-pmf id=hypergeometric-pmf-lesson-check-2b
? Given $X \sim \text{Hypergeometric}(17, 9, 5)$, compute $P(X = 3)$. Round to $3$ decimal places.

**Answer:** 0.380
**Tolerance:** 0.0005

**Solution:**
**Step:** Recall $P(X = x) = \dfrac{\binom{K}{x}\binom{N-K}{n-x}}{\binom{N}{n}}$. Here $N = 17$, $K = 9$, $n = 5$, $x = 3$, and there are $17 - 9 = 8$ failures.
**Step:** $P(X = 3) = \dfrac{\binom{9}{3}\binom{8}{2}}{\binom{17}{5}} = \dfrac{84 \cdot 28}{6188} = \dfrac{2352}{6188} \approx 0.380$.

---

## Example: a probability over an interval
:: role=example kp=hypergeometric-pmf id=hypergeometric-pmf-sec3

For $X \sim \text{Hypergeometric}(19, 8, 6)$, find $P(X < 2)$. Round to $3$ decimal places.

**Step 1: list the values.** A sample of $6$ items can hold from $0$ up to $6$ successes. "Less than $2$" keeps $x = 0$ and $x = 1$. These cannot happen together, so we add:

$$P(X < 2) = P(X = 0) + P(X = 1).$$

**Step 2: compute each term.** Here $N - K = 11$, and each term is $\dfrac{\binom{8}{x}\binom{11}{6-x}}{\binom{19}{6}}$ with $\binom{19}{6} = 27132$.

$$P(X = 0) = \frac{\binom{8}{0}\binom{11}{6}}{\binom{19}{6}} = \frac{1 \cdot 462}{27132}, \qquad P(X = 1) = \frac{\binom{8}{1}\binom{11}{5}}{\binom{19}{6}} = \frac{8 \cdot 462}{27132}.$$

**Step 3: add.**

$$P(X < 2) = \frac{462 + 3696}{27132} = \frac{4158}{27132} \approx 0.153.$$

---

:: role=check kp=hypergeometric-pmf id=hypergeometric-pmf-lesson-check-3
? Given $X \sim \text{Hypergeometric}(12, 5, 4)$, compute $P(X \ge 3)$. Give an exact fraction.

**Answer:** \frac{5}{33}

**Solution:**
**Step:** A sample of $4$ items holds at most $4$ successes, so $X \ge 3$ means $X = 3$ or $X = 4$, and $P(X \ge 3) = P(X = 3) + P(X = 4)$.
**Step:** With $N = 12$, $K = 5$ and $n = 4$: $P(X = 3) = \dfrac{\binom{5}{3}\binom{7}{1}}{\binom{12}{4}} = \dfrac{70}{495}$ and $P(X = 4) = \dfrac{\binom{5}{4}\binom{7}{0}}{\binom{12}{4}} = \dfrac{5}{495}$.
**Step:** Add: $\dfrac{70 + 5}{495} = \dfrac{75}{495} = \dfrac{5}{33}$.

---

:: role=check kp=hypergeometric-pmf id=hypergeometric-pmf-lesson-check-3b
? Given $X \sim \text{Hypergeometric}(14, 6, 5)$, find $P(2 \le X \le 3)$. Round to $4$ decimal places.

**Answer:** 0.6993
**Tolerance:** 0.00005

**Solution:**
**Step:** The values allowed by $2 \le X \le 3$ are $2$ and $3$, so $P(2 \le X \le 3) = P(X = 2) + P(X = 3)$.
**Step:** With $N = 14$, $K = 6$, $n = 5$ and $\binom{14}{5} = 2002$: $P(X = 2) = \dfrac{\binom{6}{2}\binom{8}{3}}{2002} = \dfrac{15 \cdot 56}{2002}$ and $P(X = 3) = \dfrac{\binom{6}{3}\binom{8}{2}}{2002} = \dfrac{20 \cdot 28}{2002}$.
**Step:** Add: $\dfrac{840 + 560}{2002} = \dfrac{1400}{2002} \approx 0.6993$.

---

## The whole PMF, and which values are possible
:: role=tutorial kp=hypergeometric-pmf

When a problem asks for $P(X = x)$ for a general $x$, leave $x$ in the formula. For $X \sim \text{Hypergeometric}(N, K, n)$,

$$f(x) = \frac{\binom{K}{x}\binom{N-K}{n-x}}{\binom{N}{n}}.$$

Each part has a job: $\binom{K}{x}$ picks the successes, $\binom{N-K}{n-x}$ picks the failures to fill the rest of the sample, and $\binom{N}{n}$ counts every possible sample.

Not every $x$ is possible, and the formula is only valid on the **support**. There are two limits.

- **Upper limit.** The sample cannot hold more successes than it has room for, and it cannot hold more than exist. So $x \le \min(n, K)$.
- **Lower limit.** If there are fewer failures than sample places, the extra places must be filled with successes. At least $n - (N - K)$ successes are forced. Together with $x \ge 0$, this gives $x \ge \max\big(0,\ n - (N - K)\big)$.

---

## Example: constructing the PMF
:: role=example kp=hypergeometric-pmf id=hypergeometric-pmf-sec4

Given $X \sim \text{Hypergeometric}(21, 8, 6)$, find $P(X = x)$.

**Step 1: identify the parts.** $N = 21$, $K = 8$ successes, $n = 6$, so there are $N - K = 13$ failures. Recall

$$f(x) = \frac{\binom{K}{x}\binom{N-K}{n-x}}{\binom{N}{n}}.$$

**Step 2: substitute but keep $x$.** The successes give $\binom{8}{x}$. The sample has $6 - x$ failures, chosen from $13$, giving $\binom{13}{6-x}$. All samples: $\binom{21}{6}$.

**Step 3: write the result.**

$$P(X = x) = \frac{\binom{8}{x}\binom{13}{6-x}}{\binom{21}{6}}.$$

The support is $0 \le x \le 6$: the sample has $6$ places, and $13 \ge 6$ failures are available, so zero successes is possible.

---

:: role=check kp=hypergeometric-pmf id=hypergeometric-pmf-lesson-check-4
? A supplier ships $17$ parts and $6$ of them are faulty. Five parts are picked at random and $X$ counts the faulty ones. Fill in the working for $P(X = x)$.

**Template:** $P(X = x) = \dfrac{\dbinom{\blank{6}}{\blank{x}}\dbinom{\blank{11}}{\blank{5-x}}}{\dbinom{\blank{17}}{\blank{5}}}$

**Solution:**
**Step:** The PMF is $f(x) = \dfrac{\binom{K}{x}\binom{N-K}{n-x}}{\binom{N}{n}}$ with $N = 17$, $K = 6$, $n = 5$. There are $17 - 6 = 11$ sound parts.
**Step:** The successes give $\binom{6}{x}$, the failures $\binom{11}{5-x}$ and all samples $\binom{17}{5}$.

---

:: role=check kp=hypergeometric-pmf id=hypergeometric-pmf-lesson-check-4b
? Given $X \sim \text{Hypergeometric}(25, 10, 7)$, fill in the formula for $P(X = x)$.

**Template:** $P(X = x) = \dfrac{\dbinom{\blank{10}}{\blank{x}}\dbinom{\blank{15}}{\blank{7-x}}}{\dbinom{\blank{25}}{\blank{7}}}$

**Solution:**
**Step:** Recall $f(x) = \dfrac{\binom{K}{x}\binom{N-K}{n-x}}{\binom{N}{n}}$. Here $N = 25$, $K = 10$ and $n = 7$.
**Step:** The failures number $N - K = 25 - 10 = 15$, and the sample holds $7 - x$ of them. So the top is $\binom{10}{x}\binom{15}{7-x}$ and the bottom is $\binom{25}{7}$.

---

## Example: finding the support
:: role=example kp=hypergeometric-pmf id=hypergeometric-pmf-sec5

For $X \sim \text{Hypergeometric}(15, 11, 8)$, find the smallest and the largest value $X$ can take.

**Step 1: recall the limits.** The support is $\max\big(0,\ n - (N - K)\big) \le x \le \min(n, K)$.

**Step 2: the upper limit.** The sample has $n = 8$ places and the population has only $K = 11$ successes, so we can have at most $\min(8, 11) = 8$ successes.

**Step 3: the lower limit.** There are $N - K = 4$ failures but $8$ places in the sample. At best the sample takes all $4$ failures, and the other $8 - 4 = 4$ places must be successes. So $x \ge \max(0, 4) = 4$.

**Step 4: state the support.** $4 \le X \le 8$. (Check: $x = 3$ would need $5$ failures, but only $4$ exist, so $\binom{4}{5} = 0$.)

---

:: role=check kp=hypergeometric-pmf id=hypergeometric-pmf-lesson-check-5
? A bin holds $20$ bolts and $6$ are rusty. Seven bolts are drawn at random and $X$ counts the rusty ones. Find the smallest and the largest value $X$ can take.

**Input:** Smallest value:
**Answer:** 0

**Input:** Largest value:
**Answer:** 6

**Solution:**
**Step:** The support is $\max\big(0,\ n - (N - K)\big) \le x \le \min(n, K)$ with $N = 20$, $K = 6$ and $n = 7$.
**Step:** There are $20 - 6 = 14$ good bolts, more than the $7$ places, so all $7$ can be good and the smallest value is $0$. The sample cannot hold more than the $6$ rusty bolts that exist, so the largest value is $\min(7, 6) = 6$.

---

:: role=check kp=hypergeometric-pmf id=hypergeometric-pmf-lesson-check-5b
? Given $X \sim \text{Hypergeometric}(14, 12, 9)$, find the smallest and the largest value $X$ can take.

**Input:** Smallest value:
**Answer:** 7

**Input:** Largest value:
**Answer:** 9

**Solution:**
**Step:** The support is $\max\big(0,\ n - (N - K)\big) \le x \le \min(n, K)$ with $N = 14$, $K = 12$ and $n = 9$.
**Step:** There are only $N - K = 2$ failures, so at least $9 - 2 = 7$ sample places must be successes. The most the sample can hold is $\min(9, 12) = 9$. The support is $7 \le x \le 9$.

---

## Is it hypergeometric? Modeling a situation
:: role=tutorial kp=hypergeometric-pmf

Before using the formula, make sure the story fits. A random variable is hypergeometric when

- there is a **finite population** of $N$ items, with exactly $K$ of them successes;
- we draw a **fixed number** $n$ of items **without replacement**;
- the variable **counts the successes** in the sample.

Telltale signs of something else: a count of events over time or space (misspellings in a book) has no fixed number of draws. Items drawn with replacement, or from an effectively endless source with a constant success probability, give a binomial. Waiting until the first success gives a geometric.

If there are several types of item, the "successes" are just the type we count. The other types are all failures. Add all the types to get $N$.

---

## Example: deciding whether a variable is hypergeometric
:: role=example kp=hypergeometric-pmf id=hypergeometric-pmf-sec6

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

:: role=check kp=hypergeometric-pmf id=hypergeometric-pmf-lesson-check-6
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

:: role=check kp=hypergeometric-pmf id=hypergeometric-pmf-lesson-check-6b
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
:: role=example kp=hypergeometric-pmf id=hypergeometric-pmf-sec7

A crate holds $7$ steel bolts, $8$ brass bolts and $5$ nickel bolts. Six bolts are taken out at random, one after another, and none is put back. What is the probability that exactly $3$ of them are steel? Round to $4$ decimal places.

**Step 1: model it.** We count steel bolts, so "steel" is a success. The brass and nickel bolts are both failures. The population has $N = 7 + 8 + 5 = 20$ bolts with $K = 7$ successes, and the sample is $n = 6$. So $X \sim \text{Hypergeometric}(20, 7, 6)$.

**Step 2: write the PMF value.** Recall $f(x) = \dfrac{\binom{K}{x}\binom{N-K}{n-x}}{\binom{N}{n}}$. The failures number $20 - 7 = 13$ and the sample holds $6 - 3 = 3$ of them:

$$P(X = 3) = \frac{\binom{7}{3}\binom{13}{3}}{\binom{20}{6}}.$$

**Step 3: evaluate.** $\binom{7}{3} = 35$, $\binom{13}{3} = 286$, $\binom{20}{6} = 38760$:

$$P(X = 3) = \frac{35 \cdot 286}{38760} = \frac{10010}{38760} \approx 0.2583.$$

---

:: role=check kp=hypergeometric-pmf id=hypergeometric-pmf-lesson-check-7
? A tray has $10$ cherry, $9$ lemon and $5$ lime sweets. Five sweets are taken at random, one after another, with none put back. What is the probability that exactly $2$ are cherry? Round to $4$ decimal places.

**Answer:** 0.3854
**Tolerance:** 0.00005

**Solution:**
**Step:** Cherry is the success: $N = 10 + 9 + 5 = 24$, $K = 10$, $n = 5$. Lemon and lime are failures, $24 - 10 = 14$ of them.
**Step:** $P(X = 2) = \dfrac{\binom{10}{2}\binom{14}{3}}{\binom{24}{5}} = \dfrac{45 \cdot 364}{42504} = \dfrac{16380}{42504} \approx 0.3854$.

---

:: role=check kp=hypergeometric-pmf id=hypergeometric-pmf-lesson-check-7b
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
:: id=hypergeometric-recap minutes=8 title="The Hypergeometric Distribution: recap"

## The PMF
:: role=tutorial kp=hypergeometric-pmf

Sampling $n$ items **without replacement** from $N$ items with $K$ successes gives $X \sim \text{Hypergeometric}(N, K, n)$:

$$f(x) = \frac{\binom{K}{x}\binom{N-K}{n-x}}{\binom{N}{n}}, \qquad \max(0,\ n-(N-K)) \le x \le \min(n, K).$$

Choose the successes, choose the failures that fill the sample, divide by all samples. For several types of item, "failures" means everything that is not the type counted. Intervals are sums of $f(x)$ over the allowed integers.

**Example.** $X \sim \text{Hypergeometric}(10, 4, 3)$ gives $P(X = 2) = \dfrac{\binom{4}{2}\binom{6}{1}}{\binom{10}{3}} = \dfrac{3}{10}$.

---

## Mean and variance
:: role=tutorial kp=hypergeometric-mean-variance

With $p = K/N$:

$$E[X] = np, \qquad \text{Var}[X] = np(1-p)\,\frac{N-n}{N-1}.$$

The factor $\frac{N-n}{N-1}$ is the finite population correction: the variance is the binomial one times a number below $1$.

**Example.** For $\text{Hypergeometric}(20, 8, 5)$: $E[X] = 5 \cdot 0.4 = 2$ and $\text{Var}[X] = 1.2 \cdot \dfrac{15}{19} \approx 0.9474$.

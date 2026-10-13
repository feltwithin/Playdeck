---
topic: hypergeometric
title: The Hypergeometric Distribution
order: 220
kps:
  - key: hypergeometric-pmf
    title: "The hypergeometric PMF: sampling without replacement"
    prerequisites: [combinations/combinations, discrete-random-variables/pmf]
---

# Lesson: full
:: id=hypergeometric-lesson minutes=25 title="The Hypergeometric Distribution"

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

# Lesson: recap
:: id=hypergeometric-recap minutes=3 title="The Hypergeometric Distribution: recap"

## The PMF
:: role=tutorial kp=hypergeometric-pmf

Sampling $n$ items **without replacement** from $N$ items with $K$ successes gives $X \sim \text{Hypergeometric}(N, K, n)$:

$$f(x) = \frac{\binom{K}{x}\binom{N-K}{n-x}}{\binom{N}{n}}.$$

Choose the successes, choose the failures that fill the sample, divide by all samples. Intervals are sums of $f(x)$ over the allowed integers.

**Example.** $X \sim \text{Hypergeometric}(10, 4, 3)$ gives $P(X = 2) = \dfrac{\binom{4}{2}\binom{6}{1}}{\binom{10}{3}} = \dfrac{3}{10}$.


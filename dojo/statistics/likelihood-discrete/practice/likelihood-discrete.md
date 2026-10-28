:: id=likelihood-discrete-01 kp=likelihood-discrete d=1 section=likelihood-discrete-sec1
? Let $X_1, \dots, X_8$ be i.i.d. with $X_i \sim \text{Bernoulli}(\theta)$, where $\theta$ is the unknown probability of success. The sample has $\sum x_i = 3$. Find the likelihood function $L(\theta)$.

**Answer:** \theta^{3}(1-\theta)^{5}

**Solution:**
**Step:** The likelihood of an i.i.d. sample is $L(\theta) = \prod f(x_i;\theta)$. With the Bernoulli pmf $f(x;\theta) = \theta^{x}(1-\theta)^{1-x}$ this collapses to
$$L(\theta) = \theta^{S}(1-\theta)^{n-S}, \qquad S = \sum x_i.$$
**Step:** Here $n = 8$ and $S = 3$, so the number of failures is $n - S = 5$.
**Step:** Substituting gives $L(\theta) = \theta^{3}(1-\theta)^{5}$. The exponents add to $3 + 5 = 8 = n$, one factor per observation.

---

:: id=likelihood-discrete-02 kp=likelihood-discrete d=1 section=likelihood-discrete-sec1
? Let $X_1, \dots, X_9$ be i.i.d. with $X_i \sim \text{Bernoulli}(\theta)$ and unknown probability of success $\theta$. For the observed sample, $\sum x_i = 2$. Find $L(\theta)$.

**Answer:** \theta^{2}(1-\theta)^{7}

**Solution:**
**Step:** Recall that for Bernoulli data the likelihood is $L(\theta) = \theta^{S}(1-\theta)^{n-S}$. The exponent of $\theta$ counts the successes and the exponent of $1-\theta$ counts the failures.
**Step:** The sample has $n = 9$ values and $S = 2$ successes, so there are $9 - 2 = 7$ failures.
**Step:** Therefore $L(\theta) = \theta^{2}(1-\theta)^{7}$.

---

:: id=likelihood-discrete-03 kp=likelihood-discrete d=2 section=likelihood-discrete-sec1
? Let $X_1, \dots, X_6$ be i.i.d. with $X_i \sim \text{Bernoulli}(\theta)$. The observed sample is $0, 1, 1, 0, 0, 0$. Find $L(\theta)$.

**Answer:** \theta^{2}(1-\theta)^{4}

**Solution:**
**Step:** For Bernoulli data, $L(\theta) = \theta^{S}(1-\theta)^{n-S}$, where $S$ is the sum of the sample and $n$ is its size. We first read these two numbers off the data.
**Step:** The sample has $n = 6$ values, and $S = 0 + 1 + 1 + 0 + 0 + 0 = 2$.
**Step:** The number of failures is $n - S = 4$, so $L(\theta) = \theta^{2}(1-\theta)^{4}$.

---

:: id=likelihood-discrete-04 kp=likelihood-discrete d=2 section=likelihood-discrete-sec1
? Let $X_1, \dots, X_7$ be i.i.d. with $X_i \sim \text{Bernoulli}(\theta)$. The observed sample is $1, 1, 1, 0, 1, 1, 0$. Find $L(\theta)$.

**Answer:** \theta^{5}(1-\theta)^{2}

**Solution:**
**Step:** The likelihood of a Bernoulli sample is $L(\theta) = \theta^{S}(1-\theta)^{n-S}$: each $1$ in the data contributes a factor $\theta$ and each $0$ contributes a factor $1-\theta$.
**Step:** Count the entries. There are five $1$s and two $0$s, so $S = 5$ and $n - S = 2$ (and $n = 7$).
**Step:** So $L(\theta) = \theta^{5}(1-\theta)^{2}$.

---

:: id=likelihood-discrete-05 kp=likelihood-discrete d=3 section=likelihood-discrete-sec1
? A quality inspector checks $12$ independent parts. Each part passes with the same unknown probability $\theta$, and $9$ of the $12$ passed. Model each check as $X_i \sim \text{Bernoulli}(\theta)$, with $X_i = 1$ when the part passes. Find $L(\theta)$.

**Answer:** \theta^{9}(1-\theta)^{3}

**Solution:**
**Step:** Each part is one Bernoulli trial with success probability $\theta$, so we use $L(\theta) = \theta^{S}(1-\theta)^{n-S}$ with $S$ the number of passes.
**Step:** The sample size is $n = 12$ and the number of passes is $S = 9$. The sample is described by its count, which is all the formula needs. The order of passes and fails does not change $L(\theta)$.
**Step:** The number of failures is $12 - 9 = 3$, so $L(\theta) = \theta^{9}(1-\theta)^{3}$.
**Step:** Check: the exponents add to $12$, one factor per inspected part.

---

:: id=likelihood-discrete-06 kp=likelihood-discrete d=3 section=likelihood-discrete-sec1
? A factory tests $15$ bulbs. Let $\theta$ be the unknown probability that a bulb **fails**, and let $X_i = 1$ if bulb $i$ fails and $X_i = 0$ otherwise, so $X_i \sim \text{Bernoulli}(\theta)$. Exactly $4$ bulbs failed. Find $L(\theta)$.

**Answer:** \theta^{4}(1-\theta)^{11}

**Solution:**
**Step:** In the Bernoulli likelihood $L(\theta) = \theta^{S}(1-\theta)^{n-S}$, a "success" is whatever the value $1$ stands for. Here the value $1$ means *fails*, because $\theta$ is the probability of failing.
**Step:** So $S = 4$ (the number of failed bulbs) and the number of "non-successes" is $n - S = 15 - 4 = 11$ working bulbs.
**Step:** Hence $L(\theta) = \theta^{4}(1-\theta)^{11}$.
**Step:** Be careful not to swap the roles. If you wrongly counted working bulbs as $S$, you would get $\theta^{11}(1-\theta)^{4}$, which describes a different parameter.

---

:: id=likelihood-discrete-07 kp=likelihood-discrete d=3 section=likelihood-discrete-sec1
? Let $X_1, \dots, X_{14}$ be i.i.d. with $X_i \sim \text{Bernoulli}(\theta)$. The observed sample is

$$1,\ 0,\ 1,\ 1,\ 0,\ 0,\ 1,\ 0,\ 1,\ 1,\ 1,\ 0,\ 0,\ 1.$$

Find $L(\theta)$.

**Answer:** \theta^{8}(1-\theta)^{6}

**Solution:**
**Step:** For Bernoulli data the likelihood is $L(\theta) = \theta^{S}(1-\theta)^{n-S}$, so we only need the number of $1$s and the sample size.
**Step:** Count the $1$s in order: positions $1, 3, 4, 7, 9, 10, 11, 14$ hold a $1$, so $S = 8$. There are $n = 14$ values, so $n - S = 6$ of them are $0$.
**Step:** Substituting gives $L(\theta) = \theta^{8}(1-\theta)^{6}$.
**Step:** Check: the exponents $8 + 6 = 14$ add up to the sample size $n$.

---

:: id=likelihood-discrete-08 kp=likelihood-discrete d=4 section=likelihood-discrete-sec1
? Let $X_1, \dots, X_{20}$ be i.i.d. with $X_i \sim \text{Bernoulli}(\theta)$. The sample mean is $\bar{x} = 0.35$. Find $L(\theta)$.

**Answer:** \theta^{7}(1-\theta)^{13}

**Solution:**
**Step:** The Bernoulli likelihood $L(\theta) = \theta^{S}(1-\theta)^{n-S}$ needs the number of successes $S = \sum x_i$, but the problem gives the mean instead. Since $\bar{x} = \dfrac{S}{n}$, we recover $S = n\bar{x}$.
**Step:** Here $n = 20$ and $\bar{x} = 0.35$, so $S = 20 \cdot 0.35 = 7$ and $n - S = 13$.
**Step:** Therefore $L(\theta) = \theta^{7}(1-\theta)^{13}$.
**Step:** Check that $S$ is a whole number, as a count of successes must be: $7$ is. Then $7 + 13 = 20 = n$.

---

:: id=likelihood-discrete-09 kp=likelihood-discrete d=5 section=likelihood-discrete-sec1
? Two independent batches of Bernoulli trials share the same unknown success probability $\theta$. Batch 1 had $6$ successes in $10$ trials. Batch 2 had $3$ successes in $8$ trials. Treat all $18$ trials as one i.i.d. sample and find $L(\theta)$.

**Answer:** \theta^{9}(1-\theta)^{9}

**Solution:**
**Step:** All $18$ trials are independent and have the same pmf, so together they form one i.i.d. Bernoulli sample. The likelihood is $L(\theta) = \theta^{S}(1-\theta)^{n-S}$ with $S$ the total number of successes and $n$ the total number of trials.
**Step:** Add the batches: $n = 10 + 8 = 18$ trials and $S = 6 + 3 = 9$ successes.
**Step:** The total number of failures is $18 - 9 = 9$.
**Step:** So $L(\theta) = \theta^{9}(1-\theta)^{9}$.
**Step:** Check by multiplying the two batch likelihoods, $\theta^{6}(1-\theta)^{4}\cdot\theta^{3}(1-\theta)^{5}$. Adding the exponents gives the same $\theta^{9}(1-\theta)^{9}$, because the likelihood of independent data is a product.

---

:: id=likelihood-discrete-10 kp=likelihood-discrete d=3 section=likelihood-discrete-sec1
? Let $X_1, \dots, X_6$ be i.i.d. $\text{Bernoulli}(\theta)$ with observed sample $1, 1, 0, 1, 0, 1$, so $L(\theta) = \theta^{4}(1-\theta)^{2}$. Which statements are true?

I. $L(\theta)$ is the probability of observing exactly this sample when the parameter equals $\theta$.

II. $L(\theta)$ changes if the same six values are observed in a different order.

III. $L(\theta)$ treats the $x_i$ as fixed numbers and $\theta$ as the variable.

IV. Because the observations are independent, $L(\theta)$ is a product of six factors.

V. $L(0.5) = 0.5^{6}$.

1. I, III and IV only
2. I and II only
3. I, III, IV and V
4. III and IV only
5. I, II, IV and V

**Correct:** 3

**Solution:**
**Step:** Statement I is true. By definition, $L(\theta) = P(X_1 = x_1, \dots, X_n = x_n)$ is the probability of getting exactly the observed sample, for the parameter value $\theta$.
**Step:** Statement II is false. The likelihood is a product, and a product does not depend on the order of its factors. Any order of four $1$s and two $0$s gives $\theta^{4}(1-\theta)^{2}$.
**Step:** Statement III is true. Once the sample is collected the $x_i$ are known constants, and $L$ is studied as a function of the unknown $\theta$.
**Step:** Statement IV is true. Independence turns the joint probability into a product $\prod f(x_i;\theta)$, which has $n = 6$ factors.
**Step:** Statement V is true. At $\theta = 0.5$, $L(0.5) = 0.5^{4}\cdot 0.5^{2} = 0.5^{6}$, since $1 - 0.5 = 0.5$.
**Step:** The true statements are I, III, IV and V, which is option 3 (the answer is not "I, III and IV only", because V holds too).

---

:: id=likelihood-discrete-11 kp=likelihood-discrete d=1 section=likelihood-discrete-sec2
? Let $X_1, \dots, X_8$ be i.i.d. with $X_i \sim B(4, \theta)$, where $\theta$ is the unknown probability of success. The sample has $\sum x_i = 15$. Find $L(\theta)$ up to a constant $C$.

**Answer:** C\theta^{15}(1-\theta)^{17}

**Solution:**
**Step:** For a $B(N,\theta)$ sample, $f(x;\theta) = \binom{N}{x}\theta^{x}(1-\theta)^{N-x}$, and the likelihood is
$$L(\theta) = C\,\theta^{S}(1-\theta)^{Nn-S},$$
where $C = \prod\binom{N}{x_i}$ does not depend on $\theta$, $S = \sum x_i$, and $Nn$ is the total number of trials.
**Step:** Here $N = 4$ and $n = 8$, so $Nn = 32$. We are given $S = 15$, so the number of failures is $32 - 15 = 17$.
**Step:** Hence $L(\theta) = C\,\theta^{15}(1-\theta)^{17}$. The exponents add to $32$, the total number of trials.

---

:: id=likelihood-discrete-12 kp=likelihood-discrete d=1 section=likelihood-discrete-sec2
? Let $X_1, \dots, X_6$ be i.i.d. with $X_i \sim B(3, \theta)$ and unknown probability of success $\theta$. For the observed sample, $\sum x_i = 7$. Find $L(\theta)$ up to a constant $C$.

**Answer:** C\theta^{7}(1-\theta)^{11}

**Solution:**
**Step:** For binomial data $L(\theta) = C\,\theta^{S}(1-\theta)^{Nn-S}$. The binomial coefficients do not contain $\theta$, so they are gathered into the constant $C$.
**Step:** There are $n = 6$ variables with $N = 3$ trials each, so $Nn = 18$ trials in total. The total number of successes is $S = 7$.
**Step:** The total number of failures is $18 - 7 = 11$, so $L(\theta) = C\,\theta^{7}(1-\theta)^{11}$.

---

:: id=likelihood-discrete-13 kp=likelihood-discrete d=2 section=likelihood-discrete-sec2
? Let $X_1, X_2, X_3, X_4$ be i.i.d. with $X_i \sim B(5, \theta)$. The observed sample is $2, 4, 1, 3$. Find $L(\theta)$ up to a constant $C$.

**Answer:** C\theta^{10}(1-\theta)^{10}

**Solution:**
**Step:** The binomial likelihood is $L(\theta) = C\,\theta^{S}(1-\theta)^{Nn-S}$, so we need $S$, the sum of the sample, and $Nn$, the number of trials in total.
**Step:** The sum is $S = 2 + 4 + 1 + 3 = 10$. With $N = 5$ trials per variable and $n = 4$ variables, $Nn = 20$.
**Step:** The exponent of $1-\theta$ is $20 - 10 = 10$, so $L(\theta) = C\,\theta^{10}(1-\theta)^{10}$.
**Step:** Note that the exponent of $1-\theta$ uses $Nn = 20$, not just $n = 4$, because each $x_i$ is out of $5$ trials.

---

:: id=likelihood-discrete-14 kp=likelihood-discrete d=3 section=likelihood-discrete-sec2
? Let $X_1, \dots, X_5$ be i.i.d. with $X_i \sim B(3, \theta)$. The observed sample is $1, 3, 0, 2, 2$. Find $L(\theta)$ up to a constant $C$.

**Answer:** C\theta^{8}(1-\theta)^{7}

**Solution:**
**Step:** For a $B(N,\theta)$ sample, $L(\theta) = C\,\theta^{S}(1-\theta)^{Nn-S}$ where $C = \prod\binom{N}{x_i}$ is free of $\theta$.
**Step:** The total number of successes is $S = 1 + 3 + 0 + 2 + 2 = 8$.
**Step:** There are $n = 5$ variables with $N = 3$ trials each, so $Nn = 15$ and the number of failures is $15 - 8 = 7$.
**Step:** Therefore $L(\theta) = C\,\theta^{8}(1-\theta)^{7}$.
**Step:** Check: $8 + 7 = 15$, the total number of trials.

---

:: id=likelihood-discrete-15 kp=likelihood-discrete d=3 section=likelihood-discrete-sec2
? A lab inspects $20$ boxes of $10$ items each. The number of defective items in each box is modelled as $X_i \sim B(10, \theta)$, and altogether $38$ defective items were found. Find $L(\theta)$ up to a constant $C$.

**Answer:** C\theta^{38}(1-\theta)^{162}

**Solution:**
**Step:** Each box is one binomial observation with $N = 10$ trials (items), and there are $n = 20$ boxes. The likelihood is $L(\theta) = C\,\theta^{S}(1-\theta)^{Nn-S}$.
**Step:** The total number of items inspected is $Nn = 10 \cdot 20 = 200$. The total number of defective items is $S = 38$.
**Step:** So the number of non-defective items is $200 - 38 = 162$.
**Step:** Hence $L(\theta) = C\,\theta^{38}(1-\theta)^{162}$.
**Step:** The exponents add to $200$, the number of items. A common slip is to use $n = 20$ boxes instead of $200$ items in the second exponent.

---

:: id=likelihood-discrete-16 kp=likelihood-discrete d=3 section=likelihood-discrete-sec2
? Let $X_1, X_2, X_3$ be i.i.d. with $X_i \sim B(3, \theta)$ and observed sample $2, 0, 3$. Write the likelihood function $L(\theta)$ **with the constant evaluated**, so that it has the form $c\,\theta^{a}(1-\theta)^{b}$ for a number $c$.

**Answer:** 3\theta^{5}(1-\theta)^{4}

**Solution:**
**Step:** The binomial likelihood is $L(\theta) = C\,\theta^{S}(1-\theta)^{Nn-S}$ with $C = \prod\binom{N}{x_i}$. This time we evaluate $C$ instead of leaving it symbolic.
**Step:** The constant is $C = \dbinom{3}{2}\dbinom{3}{0}\dbinom{3}{3} = 3 \cdot 1 \cdot 1 = 3$.
**Step:** The sum is $S = 2 + 0 + 3 = 5$, and the total number of trials is $Nn = 3 \cdot 3 = 9$, so the exponent of $1-\theta$ is $9 - 5 = 4$.
**Step:** Hence $L(\theta) = 3\,\theta^{5}(1-\theta)^{4}$.
**Step:** The constant is a plain number that does not depend on $\theta$, which is why it can be dropped when we only care about the shape of $L$.

---

:: id=likelihood-discrete-17 kp=likelihood-discrete d=4 section=likelihood-discrete-sec2
? Let $X_1, \dots, X_{15}$ be i.i.d. with $X_i \sim B(8, \theta)$. The sample mean is $\bar{x} = 2.4$. Find $L(\theta)$ up to a constant $C$.

**Answer:** C\theta^{36}(1-\theta)^{84}

**Solution:**
**Step:** The binomial likelihood $L(\theta) = C\,\theta^{S}(1-\theta)^{Nn-S}$ needs the total $S = \sum x_i$, but here the mean is given. Since $\bar{x} = S/n$, we get $S = n\bar{x}$.
**Step:** With $n = 15$ and $\bar{x} = 2.4$, $S = 15 \cdot 2.4 = 36$.
**Step:** The total number of trials is $Nn = 8 \cdot 15 = 120$, so the exponent of $1-\theta$ is $120 - 36 = 84$.
**Step:** Therefore $L(\theta) = C\,\theta^{36}(1-\theta)^{84}$.
**Step:** Check that the exponents add to $120$.

---

:: id=likelihood-discrete-18 kp=likelihood-discrete d=5 section=likelihood-discrete-sec2
? Nine independent variables share the distribution $B(6, \theta)$. The first $5$ of them add up to $14$, and the other $4$ add up to $9$. Find $L(\theta)$ for the full sample, up to a constant $C$.

**Answer:** C\theta^{23}(1-\theta)^{31}

**Solution:**
**Step:** All nine variables are i.i.d. $B(6,\theta)$, so the likelihood is $L(\theta) = C\,\theta^{S}(1-\theta)^{Nn-S}$ with $S$ the sum of all nine values and $Nn$ the total number of trials. We only need these two totals, not the individual $x_i$.
**Step:** The total number of successes is $S = 14 + 9 = 23$.
**Step:** There are $n = 5 + 4 = 9$ variables with $N = 6$ trials each, so $Nn = 54$. The number of failures is $54 - 23 = 31$.
**Step:** So $L(\theta) = C\,\theta^{23}(1-\theta)^{31}$.
**Step:** Check by splitting: the two groups have likelihoods $\theta^{14}(1-\theta)^{16}$ and $\theta^{9}(1-\theta)^{15}$ (up to constants), since $30 - 14 = 16$ and $24 - 9 = 15$. Their product has exponents $23$ and $31$.

---

:: id=likelihood-discrete-19 kp=likelihood-discrete d=1 section=likelihood-discrete-sec3
? Let $X_1, \dots, X_{10}$ be i.i.d. with $X_i \sim \text{Po}(\theta)$, where $\theta$ is the unknown rate. For the observed sample, $\sum x_i = 14$ and $\prod x_i! = 24$. Find $L(\theta)$.

**Answer:** \frac{1}{24}\theta^{14}e^{-10\theta}

**Solution:**
**Step:** For a Poisson sample, $f(x;\theta) = \dfrac{\theta^{x}e^{-\theta}}{x!}$, and multiplying $n$ of them gives
$$L(\theta) = \frac{1}{C}\,\theta^{S}e^{-n\theta}, \qquad S = \sum x_i,\quad C = \prod x_i!.$$
**Step:** Read off the pieces: $n = 10$, $S = 14$ and $C = 24$.
**Step:** Substituting gives $L(\theta) = \dfrac{1}{24}\theta^{14}e^{-10\theta}$. The exponent of $e$ uses $n = 10$, while the exponent of $\theta$ uses the sum $14$.

---

:: id=likelihood-discrete-20 kp=likelihood-discrete d=2 section=likelihood-discrete-sec3
? Let $X_1, \dots, X_5$ be i.i.d. with $X_i \sim \text{Po}(\theta)$. For the observed sample, $\sum x_i = 9$ and $\prod x_i! = 8$. Find $L(\theta)$.

**Answer:** \frac{1}{8}\theta^{9}e^{-5\theta}

**Solution:**
**Step:** The Poisson likelihood is $L(\theta) = \dfrac{1}{C}\theta^{S}e^{-n\theta}$, where $S$ is the sample sum and $C = \prod x_i!$ is the product of the factorials of the values.
**Step:** The problem gives $S = 9$ and $C = 8$, and the sample size is $n = 5$.
**Step:** Hence $L(\theta) = \dfrac{1}{8}\theta^{9}e^{-5\theta}$.

---

:: id=likelihood-discrete-21 kp=likelihood-discrete d=2 section=likelihood-discrete-sec3
? Let $X_1, X_2, X_3, X_4$ be i.i.d. with $X_i \sim \text{Po}(\theta)$. The observed sample is $2, 0, 1, 3$. Find $L(\theta)$.

**Answer:** \frac{1}{12}\theta^{6}e^{-4\theta}

**Solution:**
**Step:** For a Poisson sample $L(\theta) = \dfrac{1}{C}\theta^{S}e^{-n\theta}$ with $S = \sum x_i$ and $C = \prod x_i!$. We compute $S$ and $C$ from the data.
**Step:** The sum is $S = 2 + 0 + 1 + 3 = 6$, and $n = 4$.
**Step:** The product of factorials is $C = 2!\cdot 0!\cdot 1!\cdot 3! = 2 \cdot 1 \cdot 1 \cdot 6 = 12$. Remember that $0! = 1$.
**Step:** So $L(\theta) = \dfrac{1}{12}\theta^{6}e^{-4\theta}$.

---

:: id=likelihood-discrete-22 kp=likelihood-discrete d=3 section=likelihood-discrete-sec3
? Let $X_1, X_2, X_3, X_4$ be i.i.d. with $X_i \sim \text{Po}(\theta)$. The observed sample is $3, 2, 0, 2$. Find $L(\theta)$.

**Answer:** \frac{1}{24}\theta^{7}e^{-4\theta}

**Solution:**
**Step:** The Poisson pmf is $f(x;\theta) = \dfrac{\theta^{x}e^{-\theta}}{x!}$, so $L(\theta) = \prod f(x_i;\theta) = \dfrac{1}{C}\theta^{S}e^{-n\theta}$ with $S = \sum x_i$ and $C = \prod x_i!$.
**Step:** The sample has $n = 4$ values with sum $S = 3 + 2 + 0 + 2 = 7$.
**Step:** The factorial product is $C = 3!\cdot 2!\cdot 0!\cdot 2! = 6 \cdot 2 \cdot 1 \cdot 2 = 24$.
**Step:** Hence $L(\theta) = \dfrac{1}{24}\theta^{7}e^{-4\theta}$.
**Step:** Check: the exponent of $\theta$ is the sum $7$, not the sample size, and the exponent of $e$ is $-n\theta = -4\theta$.

---

:: id=likelihood-discrete-23 kp=likelihood-discrete d=3 section=likelihood-discrete-sec3
? A help desk counts the calls received in each of $4$ randomly chosen hours: $3, 4, 2, 1$. Model the counts as i.i.d. $\text{Po}(\theta)$ with unknown hourly rate $\theta$. Find $L(\theta)$.

**Answer:** \frac{1}{288}\theta^{10}e^{-4\theta}

**Solution:**
**Step:** Counts of events per hour are modelled by a Poisson distribution, so $L(\theta) = \dfrac{1}{C}\theta^{S}e^{-n\theta}$ with $S = \sum x_i$ and $C = \prod x_i!$.
**Step:** There are $n = 4$ hours, and the total number of calls is $S = 3 + 4 + 2 + 1 = 10$.
**Step:** The factorial product is $C = 3!\cdot 4!\cdot 2!\cdot 1! = 6 \cdot 24 \cdot 2 \cdot 1 = 288$.
**Step:** Hence $L(\theta) = \dfrac{1}{288}\theta^{10}e^{-4\theta}$.
**Step:** Sanity check: $\theta$ is a rate per hour, and the data average $10/4 = 2.5$ calls per hour. A rate near $2.5$ should make this sample look likely.

---

:: id=likelihood-discrete-24 kp=likelihood-discrete d=4 section=likelihood-discrete-sec3
? Let $X_1, \dots, X_6$ be i.i.d. with $X_i \sim \text{Po}(\theta)$. The observed sample is $4, 0, 3, 2, 2, 1$. Find $L(\theta)$.

**Answer:** \frac{1}{576}\theta^{12}e^{-6\theta}

**Solution:**
**Step:** The Poisson likelihood is $L(\theta) = \dfrac{1}{C}\theta^{S}e^{-n\theta}$, where $S$ is the sample sum and $C$ is the product of the factorials of the sample values.
**Step:** The sample size is $n = 6$ and the sum is $S = 4 + 0 + 3 + 2 + 2 + 1 = 12$.
**Step:** Compute the factorials one at a time: $4! = 24$, $0! = 1$, $3! = 6$, $2! = 2$, $2! = 2$ and $1! = 1$. Their product is $C = 24 \cdot 1 \cdot 6 \cdot 2 \cdot 2 \cdot 1 = 576$.
**Step:** Hence $L(\theta) = \dfrac{1}{576}\theta^{12}e^{-6\theta}$.
**Step:** Check by recomputing $C$ in a different grouping: $24 \cdot 6 = 144$, then $144 \cdot 4 = 576$.

---

:: id=likelihood-discrete-25 kp=likelihood-discrete d=5 section=likelihood-discrete-sec3
? Let $X_1, \dots, X_8$ be i.i.d. with $X_i \sim \text{Po}(\theta)$. The sample mean is $\bar{x} = 2.5$, and the product of the factorials of the eight values is $\prod x_i! = 1440$. Find $L(\theta)$.

**Answer:** \frac{1}{1440}\theta^{20}e^{-8\theta}

**Solution:**
**Step:** The Poisson likelihood is $L(\theta) = \dfrac{1}{C}\theta^{S}e^{-n\theta}$, where $S = \sum x_i$ and $C = \prod x_i!$. Here the mean is given instead of the sum, so we recover $S$ first.
**Step:** Since $\bar{x} = S/n$, we get $S = n\bar{x} = 8 \cdot 2.5 = 20$. A sum of counts must be a whole number, and $20$ is.
**Step:** The constant is given: $C = 1440$. The sample size is $n = 8$.
**Step:** Substituting gives $L(\theta) = \dfrac{1}{1440}\theta^{20}e^{-8\theta}$.
**Step:** Note that the exponent of $e$ is $-n\theta = -8\theta$ and does not involve the mean $2.5$.

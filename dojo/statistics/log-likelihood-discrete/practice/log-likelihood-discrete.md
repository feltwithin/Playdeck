:: id=log-likelihood-discrete-01 kp=log-likelihood-discrete d=1 section=log-likelihood-discrete-sec1
? Let $X_1, \dots, X_{10}$ be i.i.d. $\text{Bernoulli}(\theta)$, where $\theta$ is the unknown probability of success. The sample contains $4$ successes. The log-likelihood function has the form $l(\theta) = a\ln\theta + b\ln(1-\theta)$. Find $a$ and $b$.

**Input:** a:
**Answer:** 4
**Input:** b:
**Answer:** 6

**Solution:**
**Step:** The log-likelihood is $l(\theta) = \ln L(\theta)$. For a Bernoulli sample $L(\theta) = \theta^{S}(1-\theta)^{n-S}$, and the log laws $\ln(ab) = \ln a + \ln b$ and $\ln a^{b} = b\ln a$ turn this into
$$l(\theta) = S\ln\theta + (n-S)\ln(1-\theta).$$
**Step:** Here $n = 10$ and $S = 4$, so the number of failures is $n - S = 6$.
**Step:** Substituting gives $l(\theta) = 4\ln\theta + 6\ln(1-\theta)$. The coefficients are the exponents of the likelihood $\theta^{4}(1-\theta)^{6}$.

---

:: id=log-likelihood-discrete-02 kp=log-likelihood-discrete d=1 section=log-likelihood-discrete-sec1
? Let $X_1, \dots, X_{15}$ be i.i.d. $\text{Bernoulli}(\theta)$ with unknown probability of success $\theta$. The sample contains $9$ successes. Write $l(\theta) = a\ln\theta + b\ln(1-\theta)$ and find $a$ and $b$.

**Input:** a:
**Answer:** 9
**Input:** b:
**Answer:** 6

**Solution:**
**Step:** For a Bernoulli sample, $l(\theta) = S\ln\theta + (n-S)\ln(1-\theta)$: the number of successes multiplies $\ln\theta$ and the number of failures multiplies $\ln(1-\theta)$.
**Step:** The sample size is $n = 15$ and $S = 9$, so there are $15 - 9 = 6$ failures.
**Step:** Hence $l(\theta) = 9\ln\theta + 6\ln(1-\theta)$.

---

:: id=log-likelihood-discrete-03 kp=log-likelihood-discrete d=2 section=log-likelihood-discrete-sec1
? Let $X_1, \dots, X_{16}$ be i.i.d. $\text{Bernoulli}(\theta)$ and suppose exactly $3$ of the $16$ values are successes. The log-likelihood is $l(\theta) = a\ln\theta + b\ln(1-\theta)$. Find $a$ and $b$.

**Input:** a:
**Answer:** 3
**Input:** b:
**Answer:** 13

**Solution:**
**Step:** The Bernoulli likelihood is $\theta^{S}(1-\theta)^{n-S}$. Its logarithm is $l(\theta) = S\ln\theta + (n-S)\ln(1-\theta)$, using the product law and the power law.
**Step:** Read the numbers: $n = 16$, $S = 3$, and so $n - S = 13$.
**Step:** Therefore $l(\theta) = 3\ln\theta + 13\ln(1-\theta)$. Few successes means a small coefficient on $\ln\theta$ and a large one on $\ln(1-\theta)$.

---

:: id=log-likelihood-discrete-04 kp=log-likelihood-discrete d=2 section=log-likelihood-discrete-sec1
? Let $X_1, \dots, X_8$ be i.i.d. $\text{Bernoulli}(\theta)$. The observed sample is $1, 0, 0, 1, 1, 0, 1, 0$. The log-likelihood is $l(\theta) = a\ln\theta + b\ln(1-\theta)$. Find $a$ and $b$.

**Input:** a:
**Answer:** 4
**Input:** b:
**Answer:** 4

**Solution:**
**Step:** For Bernoulli data, $l(\theta) = S\ln\theta + (n-S)\ln(1-\theta)$ with $S$ the number of $1$s and $n$ the sample size.
**Step:** Count in the data: there are four $1$s and four $0$s, so $S = 4$, $n - S = 4$ and $n = 8$.
**Step:** So $l(\theta) = 4\ln\theta + 4\ln(1-\theta)$.

---

:: id=log-likelihood-discrete-05 kp=log-likelihood-discrete d=2 section=log-likelihood-discrete-sec1
? Let $X_1, \dots, X_{12}$ be i.i.d. $\text{Bernoulli}(\theta)$ with $5$ successes in the sample. Fill in the blanks of the log-likelihood function.

**Template:** $l(\theta) = \blank{5}\ln\theta + \blank{7}\ln(1-\theta)$

**Solution:**
**Step:** The Bernoulli log-likelihood is $l(\theta) = S\ln\theta + (n-S)\ln(1-\theta)$. The first blank is the number of successes and the second is the number of failures.
**Step:** The number of successes is $S = 5$ (given).
**Step:** The number of failures is $n - S = 12 - 5 = 7$, so the blanks are $5$ and $7$.

---

:: id=log-likelihood-discrete-06 kp=log-likelihood-discrete d=3 section=log-likelihood-discrete-sec1
? A line of $25$ components is tested. Let $\theta$ be the unknown probability that a component is **defective**, and let $X_i = 1$ if component $i$ is defective, so $X_i \sim \text{Bernoulli}(\theta)$. Exactly $3$ components were defective. The log-likelihood is $l(\theta) = a\ln\theta + b\ln(1-\theta)$. Find $a$ and $b$.

**Input:** a:
**Answer:** 3
**Input:** b:
**Answer:** 22

**Solution:**
**Step:** In $l(\theta) = S\ln\theta + (n-S)\ln(1-\theta)$, the "successes" are the observations equal to $1$. Because $\theta$ is the probability of being defective, a defective component counts as a success here.
**Step:** So $S = 3$ and $n - S = 25 - 3 = 22$ components were not defective.
**Step:** Hence $l(\theta) = 3\ln\theta + 22\ln(1-\theta)$.
**Step:** Check the roles: $\ln\theta$ goes with the outcome whose probability is $\theta$. If you used the $22$ with $\ln\theta$, you would be modelling a different parameter.

---

:: id=log-likelihood-discrete-07 kp=log-likelihood-discrete d=3 section=log-likelihood-discrete-sec1
? The likelihood of a Bernoulli sample is $L(\theta) = \theta^{6}(1-\theta)^{3}$. Its log-likelihood function has the form $l(\theta) = a\ln\theta + b\ln(1-\theta)$. Find $a$ and $b$.

**Input:** a:
**Answer:** 6
**Input:** b:
**Answer:** 3

**Solution:**
**Step:** By definition $l(\theta) = \ln L(\theta)$. We have two log laws available: $\ln(ab) = \ln a + \ln b$ turns a product into a sum, and $\ln a^{b} = b\ln a$ moves an exponent in front.
**Step:** Apply the product law to the two factors: $\ln\left(\theta^{6}(1-\theta)^{3}\right) = \ln\left(\theta^{6}\right) + \ln\left((1-\theta)^{3}\right)$.
**Step:** Apply the power law to each term: $\ln\left(\theta^{6}\right) = 6\ln\theta$ and $\ln\left((1-\theta)^{3}\right) = 3\ln(1-\theta)$.
**Step:** So $l(\theta) = 6\ln\theta + 3\ln(1-\theta)$. A common slip is to write $6\ln\theta \cdot 3\ln(1-\theta)$, but a product inside the log becomes a **sum** outside it.

---

:: id=log-likelihood-discrete-08 kp=log-likelihood-discrete d=4 section=log-likelihood-discrete-sec1
? Let $X_1, \dots, X_{30}$ be i.i.d. $\text{Bernoulli}(\theta)$. The sample mean is $\bar{x} = 0.4$. The log-likelihood is $l(\theta) = a\ln\theta + b\ln(1-\theta)$. Find $a$ and $b$.

**Input:** a:
**Answer:** 12
**Input:** b:
**Answer:** 18

**Solution:**
**Step:** The Bernoulli log-likelihood is $l(\theta) = S\ln\theta + (n-S)\ln(1-\theta)$, and it needs the number of successes $S$. The problem gives the mean, and $\bar{x} = S/n$, so $S = n\bar{x}$.
**Step:** With $n = 30$ and $\bar{x} = 0.4$, we get $S = 30 \cdot 0.4 = 12$. The number of failures is $30 - 12 = 18$.
**Step:** Hence $l(\theta) = 12\ln\theta + 18\ln(1-\theta)$.
**Step:** Check that the coefficients add to $n$: $12 + 18 = 30$.

---

:: id=log-likelihood-discrete-09 kp=log-likelihood-discrete d=5 section=log-likelihood-discrete-sec1
? Two independent Bernoulli batches share the same unknown success probability $\theta$. Batch 1 had $7$ successes in $12$ trials and batch 2 had $2$ successes in $9$ trials. Treat all trials as one sample. The log-likelihood is $l(\theta) = a\ln\theta + b\ln(1-\theta)$. Find $a$ and $b$.

**Input:** a:
**Answer:** 9
**Input:** b:
**Answer:** 12

**Solution:**
**Step:** All $21$ trials are independent with the same pmf, so they form one i.i.d. Bernoulli sample. Its log-likelihood is $l(\theta) = S\ln\theta + (n-S)\ln(1-\theta)$ with the **total** $S$ and the **total** $n$.
**Step:** Add the successes: $S = 7 + 2 = 9$. Add the trials: $n = 12 + 9 = 21$.
**Step:** The total number of failures is $n - S = 21 - 9 = 12$.
**Step:** So $l(\theta) = 9\ln\theta + 12\ln(1-\theta)$.
**Step:** Check with a second route: the log-likelihoods of independent batches add, because likelihoods multiply. Batch 1 gives $7\ln\theta + 5\ln(1-\theta)$ and batch 2 gives $2\ln\theta + 7\ln(1-\theta)$. Their sum is $9\ln\theta + 12\ln(1-\theta)$.

---

:: id=log-likelihood-discrete-10 kp=log-likelihood-discrete d=2 section=log-likelihood-discrete-sec2
? Let $X_1, X_2, X_3$ be i.i.d. $B(4,\theta)$ with unknown probability of success $\theta$. The observed sample is $2, 0, 1$. The log-likelihood is
$$l(\theta) = \ln a + b\ln\theta + c\ln(1-\theta).$$
Find $a + b + c$.

**Answer:** 36

**Solution:**
**Step:** For a $B(N,\theta)$ sample, $l(\theta) = \ln C + S\ln\theta + (Nn-S)\ln(1-\theta)$ with $C = \prod\binom{N}{x_i}$. So $a = C$, $b = S$ and $c = Nn - S$.
**Step:** The constant is $a = \binom{4}{2}\binom{4}{0}\binom{4}{1} = 6 \cdot 1 \cdot 4 = 24$.
**Step:** The sample sum is $b = 2 + 0 + 1 = 3$. There are $Nn = 4\cdot 3 = 12$ trials in total, so $c = 12 - 3 = 9$.
**Step:** Therefore $a + b + c = 24 + 3 + 9 = 36$.

---

:: id=log-likelihood-discrete-11 kp=log-likelihood-discrete d=2 section=log-likelihood-discrete-sec2
? Let $X_1, \dots, X_5$ be i.i.d. $B(2,\theta)$. The observed sample is $1, 1, 2, 0, 1$. The log-likelihood is $l(\theta) = \ln a + b\ln\theta + c\ln(1-\theta)$. Find $a + b + c$.

**Answer:** 18

**Solution:**
**Step:** The binomial log-likelihood is $l(\theta) = \ln C + S\ln\theta + (Nn-S)\ln(1-\theta)$, with $C = \prod\binom{N}{x_i}$. We read $a = C$, $b = S$, $c = Nn - S$.
**Step:** With $N = 2$: $a = \binom{2}{1}\binom{2}{1}\binom{2}{2}\binom{2}{0}\binom{2}{1} = 2 \cdot 2 \cdot 1 \cdot 1 \cdot 2 = 8$.
**Step:** The sum is $b = 1 + 1 + 2 + 0 + 1 = 5$, and $Nn = 2 \cdot 5 = 10$, so $c = 10 - 5 = 5$.
**Step:** Hence $a + b + c = 8 + 5 + 5 = 18$.

---

:: id=log-likelihood-discrete-12 kp=log-likelihood-discrete d=3 section=log-likelihood-discrete-sec2
? Let $X_1, X_2, X_3$ be i.i.d. $B(5,\theta)$ with observed sample $3, 1, 4$. The log-likelihood is $l(\theta) = \ln a + b\ln\theta + c\ln(1-\theta)$. Find $a + b + c$.

**Answer:** 265

**Solution:**
**Step:** For a $B(N,\theta)$ sample, $l(\theta) = \ln C + S\ln\theta + (Nn-S)\ln(1-\theta)$, where $C = \prod\binom{N}{x_i}$ is the product of the binomial coefficients and sits **inside** the first logarithm. So $a = C$.
**Step:** Compute the coefficients one by one: $\binom{5}{3} = 10$, $\binom{5}{1} = 5$ and $\binom{5}{4} = 5$. Their product is $a = 10 \cdot 5 \cdot 5 = 250$.
**Step:** The sample sum is $b = 3 + 1 + 4 = 8$.
**Step:** There are $Nn = 5 \cdot 3 = 15$ trials, so $c = 15 - 8 = 7$.
**Step:** Add: $a + b + c = 250 + 8 + 7 = 265$. Note that $a$ is $250$, not $\ln 250$, because the form of the answer already has the $\ln$ in front.

---

:: id=log-likelihood-discrete-13 kp=log-likelihood-discrete d=3 section=log-likelihood-discrete-sec2
? Let $X_1, \dots, X_4$ be i.i.d. $B(5,\theta)$ with observed sample $2, 5, 1, 0$. The log-likelihood is $l(\theta) = \ln a + b\ln\theta + c\ln(1-\theta)$. Find $a + b + c$.

**Answer:** 70

**Solution:**
**Step:** The binomial log-likelihood is $l(\theta) = \ln C + S\ln\theta + (Nn-S)\ln(1-\theta)$, where $C = \prod\binom{N}{x_i}$, $S = \sum x_i$ and $Nn$ is the total number of trials.
**Step:** The binomial coefficients are $\binom{5}{2} = 10$, $\binom{5}{5} = 1$, $\binom{5}{1} = 5$ and $\binom{5}{0} = 1$. So $a = 10 \cdot 1 \cdot 5 \cdot 1 = 50$.
**Step:** The sum is $b = 2 + 5 + 1 + 0 = 8$.
**Step:** With $N = 5$ and $n = 4$ we have $Nn = 20$, so $c = 20 - 8 = 12$.
**Step:** Hence $a + b + c = 50 + 8 + 12 = 70$. Observations of $0$ or $N$ contribute a coefficient $1$, so they leave $a$ unchanged.

---

:: id=log-likelihood-discrete-14 kp=log-likelihood-discrete d=3 section=log-likelihood-discrete-sec2
? Let $X_1, X_2, X_3$ be i.i.d. $B(6,\theta)$ with observed sample $3, 2, 6$. The log-likelihood is $l(\theta) = \ln a + b\ln\theta + c\ln(1-\theta)$. Find $a + b + c$.

**Answer:** 318

**Solution:**
**Step:** Recall $l(\theta) = \ln C + S\ln\theta + (Nn-S)\ln(1-\theta)$ for a $B(N,\theta)$ sample, where $C = \prod\binom{N}{x_i}$. So $a = C$, $b = S$, $c = Nn - S$.
**Step:** The coefficients are $\binom{6}{3} = 20$, $\binom{6}{2} = 15$ and $\binom{6}{6} = 1$, so $a = 20 \cdot 15 \cdot 1 = 300$.
**Step:** The sum of the sample is $b = 3 + 2 + 6 = 11$.
**Step:** There are $Nn = 6 \cdot 3 = 18$ trials, so $c = 18 - 11 = 7$.
**Step:** Therefore $a + b + c = 300 + 11 + 7 = 318$.

---

:: id=log-likelihood-discrete-15 kp=log-likelihood-discrete d=4 section=log-likelihood-discrete-sec2
? Let $X_1, \dots, X_5$ be i.i.d. $B(4,\theta)$ with observed sample $2, 2, 3, 1, 0$. The log-likelihood is $l(\theta) = \ln a + b\ln\theta + c\ln(1-\theta)$. Find $a + b + c$.

**Answer:** 596

**Solution:**
**Step:** For a $B(N,\theta)$ sample $l(\theta) = \ln C + S\ln\theta + (Nn-S)\ln(1-\theta)$ with $C = \prod\binom{N}{x_i}$. We match $a = C$, $b = S$ and $c = Nn - S$.
**Step:** The coefficients for $N = 4$ are $\binom{4}{2} = 6$, $\binom{4}{2} = 6$, $\binom{4}{3} = 4$, $\binom{4}{1} = 4$ and $\binom{4}{0} = 1$. Their product is $a = 6 \cdot 6 \cdot 4 \cdot 4 \cdot 1 = 576$.
**Step:** The sum of the sample is $b = 2 + 2 + 3 + 1 + 0 = 8$.
**Step:** The total number of trials is $Nn = 4 \cdot 5 = 20$, so $c = 20 - 8 = 12$.
**Step:** Add: $a + b + c = 576 + 8 + 12 = 596$.

---

:: id=log-likelihood-discrete-16 kp=log-likelihood-discrete d=4 section=log-likelihood-discrete-sec2
? Let $X_1, X_2, X_3$ be i.i.d. $B(6,\theta)$ with observed sample $2, 1, 4$. The log-likelihood is $l(\theta) = \ln a + b\ln\theta + c\ln(1-\theta)$. Find $a + b + c$.

**Answer:** 1368

**Solution:**
**Step:** The binomial log-likelihood is $l(\theta) = \ln C + S\ln\theta + (Nn-S)\ln(1-\theta)$ with $C = \prod\binom{N}{x_i}$, which gives $a = C$, $b = S$ and $c = Nn - S$.
**Step:** The coefficients for $N = 6$ are $\binom{6}{2} = 15$, $\binom{6}{1} = 6$ and $\binom{6}{4} = 15$, so $a = 15 \cdot 6 \cdot 15 = 1350$.
**Step:** The sample sum is $b = 2 + 1 + 4 = 7$.
**Step:** The total number of trials is $Nn = 6 \cdot 3 = 18$, so $c = 18 - 7 = 11$.
**Step:** Hence $a + b + c = 1350 + 7 + 11 = 1368$. The constant $a$ dominates the sum, which is fine: it is the number inside the log.

---

:: id=log-likelihood-discrete-17 kp=log-likelihood-discrete d=5 section=log-likelihood-discrete-sec2
? Let $X_1, \dots, X_6$ be i.i.d. $B(4,\theta)$ with observed sample $2, 2, 2, 1, 1, 0$. The log-likelihood is $l(\theta) = \ln a + b\ln\theta + c\ln(1-\theta)$. Find $a + b + c$.

**Answer:** 3480

**Solution:**
**Step:** For a $B(N,\theta)$ sample, $l(\theta) = \ln C + S\ln\theta + (Nn-S)\ln(1-\theta)$, where $C = \prod\binom{N}{x_i}$. We match $a = C$, $b = S$ and $c = Nn - S$.
**Step:** For $N = 4$ the coefficients are $\binom{4}{2} = 6$, $\binom{4}{1} = 4$ and $\binom{4}{0} = 1$.
**Step:** Three of the observations equal $2$, two equal $1$ and one equals $0$, so the product is $a = 6^{3}\cdot 4^{2}\cdot 1 = 216 \cdot 16 = 3456$.
**Step:** The sample sum is $b = 2+2+2+1+1+0 = 8$. The total number of trials is $Nn = 4 \cdot 6 = 24$, so $c = 24 - 8 = 16$.
**Step:** Add: $a + b + c = 3456 + 8 + 16 = 3480$.
**Step:** Check: repeated values multiply the same coefficient repeatedly, which is why powers appear in $a$.

---

:: id=log-likelihood-discrete-18 kp=log-likelihood-discrete d=3 section=log-likelihood-discrete-sec2
? Let $X_1, X_2, X_3$ be i.i.d. $B(3,\theta)$ with observed sample $2, 2, 1$. Fill in the blanks of the log-likelihood function.

**Template:** $l(\theta) = \ln\blank{27} + \blank{5}\ln\theta + \blank{4}\ln(1-\theta)$

**Solution:**
**Step:** For a $B(N,\theta)$ sample, $l(\theta) = \ln C + S\ln\theta + (Nn-S)\ln(1-\theta)$ with $C = \prod\binom{N}{x_i}$. The three blanks are $C$, $S$ and $Nn - S$.
**Step:** The constant is $C = \binom{3}{2}\binom{3}{2}\binom{3}{1} = 3 \cdot 3 \cdot 3 = 27$.
**Step:** The sum of the sample is $S = 2 + 2 + 1 = 5$.
**Step:** The total number of trials is $Nn = 3 \cdot 3 = 9$, so the last blank is $9 - 5 = 4$.

---

:: id=log-likelihood-discrete-19 kp=log-likelihood-discrete d=1 section=log-likelihood-discrete-sec3
? Let $X_1, X_2, X_3$ be i.i.d. $\text{Po}(\theta)$ with observed sample $2, 2, 1$. The log-likelihood is
$$l(\theta) = a\theta + b\ln\theta - \ln c.$$
Find $a + b + c$.

**Answer:** 6

**Solution:**
**Step:** For a Poisson sample $l(\theta) = -n\theta + S\ln\theta - \ln\left(\prod x_i!\right)$. Matching terms gives $a = -n$, $b = S$ and $c = \prod x_i!$.
**Step:** The sample has $n = 3$ values, so $a = -3$. The sum is $b = 2 + 2 + 1 = 5$.
**Step:** The constant is $c = 2!\cdot 2!\cdot 1! = 2 \cdot 2 \cdot 1 = 4$, so $a + b + c = -3 + 5 + 4 = 6$.

---

:: id=log-likelihood-discrete-20 kp=log-likelihood-discrete d=2 section=log-likelihood-discrete-sec3
? Let $X_1, \dots, X_4$ be i.i.d. $\text{Po}(\theta)$ with observed sample $3, 1, 2, 2$. The log-likelihood is $l(\theta) = a\theta + b\ln\theta - \ln c$. Find $a + b + c$.

**Answer:** 28

**Solution:**
**Step:** The Poisson log-likelihood is $l(\theta) = -n\theta + S\ln\theta - \ln\left(\prod x_i!\right)$, so $a = -n$, $b = S$, $c = \prod x_i!$.
**Step:** There are $n = 4$ values, so $a = -4$. The sum is $b = 3 + 1 + 2 + 2 = 8$.
**Step:** The product of factorials is $c = 3!\cdot 1!\cdot 2!\cdot 2! = 6 \cdot 1 \cdot 2 \cdot 2 = 24$.
**Step:** Therefore $a + b + c = -4 + 8 + 24 = 28$.

---

:: id=log-likelihood-discrete-21 kp=log-likelihood-discrete d=2 section=log-likelihood-discrete-sec3
? Let $X_1, \dots, X_5$ be i.i.d. $\text{Po}(\theta)$ with observed sample $1, 0, 2, 4, 0$. The log-likelihood is $l(\theta) = a\theta + b\ln\theta - \ln c$. Find $a + b + c$.

**Answer:** 50

**Solution:**
**Step:** For a Poisson sample, $l(\theta) = -n\theta + S\ln\theta - \ln\left(\prod x_i!\right)$, so $a = -n$, $b = S$ and $c = \prod x_i!$.
**Step:** The sample has $n = 5$ values, so $a = -5$, and the sum is $b = 1 + 0 + 2 + 4 + 0 = 7$.
**Step:** The factorials are $1! = 1$, $0! = 1$, $2! = 2$, $4! = 24$ and $0! = 1$, so $c = 1 \cdot 1 \cdot 2 \cdot 24 \cdot 1 = 48$.
**Step:** Hence $a + b + c = -5 + 7 + 48 = 50$.

---

:: id=log-likelihood-discrete-22 kp=log-likelihood-discrete d=3 section=log-likelihood-discrete-sec3
? Let $X_1, X_2, X_3$ be i.i.d. $\text{Po}(\theta)$ with observed sample $5, 2, 1$. The log-likelihood is $l(\theta) = a\theta + b\ln\theta - \ln c$. Find $a + b + c$.

**Answer:** 245

**Solution:**
**Step:** The Poisson pmf is $\dfrac{\theta^{x}e^{-\theta}}{x!}$. Taking the log of the likelihood gives $l(\theta) = -n\theta + S\ln\theta - \ln\left(\prod x_i!\right)$, so $a = -n$, $b = S$ and $c = \prod x_i!$.
**Step:** The sample size is $n = 3$, so $a = -3$.
**Step:** The sum is $b = 5 + 2 + 1 = 8$.
**Step:** The factorial product is $c = 5!\cdot 2!\cdot 1! = 120 \cdot 2 \cdot 1 = 240$.
**Step:** So $a + b + c = -3 + 8 + 240 = 245$. The sign of $a$ is negative, because the term in the log-likelihood is $-n\theta$.

---

:: id=log-likelihood-discrete-23 kp=log-likelihood-discrete d=3 section=log-likelihood-discrete-sec3
? A help desk counts the calls in each of $4$ hours: $4, 2, 0, 3$. Model the counts as i.i.d. $\text{Po}(\theta)$. The log-likelihood is $l(\theta) = a\theta + b\ln\theta - \ln c$. Find $a + b + c$.

**Answer:** 293

**Solution:**
**Step:** Counts of events per hour follow a Poisson model, whose log-likelihood is $l(\theta) = -n\theta + S\ln\theta - \ln\left(\prod x_i!\right)$. So $a = -n$, $b = S$, $c = \prod x_i!$.
**Step:** There are $n = 4$ hours, so $a = -4$, and the total number of calls is $b = 4 + 2 + 0 + 3 = 9$.
**Step:** The factorials are $4! = 24$, $2! = 2$, $0! = 1$ and $3! = 6$, so $c = 24 \cdot 2 \cdot 1 \cdot 6 = 288$.
**Step:** Add: $a + b + c = -4 + 9 + 288 = 293$.

---

:: id=log-likelihood-discrete-24 kp=log-likelihood-discrete d=4 section=log-likelihood-discrete-sec3
? Let $X_1, \dots, X_{10}$ be i.i.d. $\text{Po}(\theta)$. For the observed sample, $\sum x_i = 17$ and $\prod x_i! = 360$. The log-likelihood is $l(\theta) = a\theta + b\ln\theta - \ln c$. Find $a + b + c$.

**Answer:** 367

**Solution:**
**Step:** The Poisson log-likelihood is $l(\theta) = -n\theta + S\ln\theta - \ln\left(\prod x_i!\right)$, so $a = -n$, $b = S$ and $c = \prod x_i!$. The totals are given, so there is no need for the individual values.
**Step:** The sample size is $n = 10$, so $a = -10$.
**Step:** The sum is $b = 17$ and the factorial product is $c = 360$.
**Step:** Therefore $a + b + c = -10 + 17 + 360 = 367$.
**Step:** The number $c = 360$ goes inside the logarithm. The final answer adds $360$, not $\ln 360$.

---

:: id=log-likelihood-discrete-25 kp=log-likelihood-discrete d=5 section=log-likelihood-discrete-sec3
? Let $X_1, \dots, X_5$ be i.i.d. $\text{Po}(\theta)$ with observed sample $2, 5, 0, 1, 3$. The log-likelihood is $l(\theta) = a\theta + b\ln\theta - \ln c$. Find $a + b + c$.

**Answer:** 1446

**Solution:**
**Step:** For a Poisson sample, each pmf is $\dfrac{\theta^{x}e^{-\theta}}{x!}$. Multiplying and taking the log gives $l(\theta) = -n\theta + S\ln\theta - \ln\left(\prod x_i!\right)$, so $a = -n$, $b = S$, $c = \prod x_i!$.
**Step:** The sample has $n = 5$ values, so $a = -5$. This comes from the $n$ copies of $e^{-\theta}$.
**Step:** The sum is $b = 2 + 5 + 0 + 1 + 3 = 11$.
**Step:** Compute the factorials separately: $2! = 2$, $5! = 120$, $0! = 1$, $1! = 1$ and $3! = 6$. Their product is $c = 2 \cdot 120 \cdot 1 \cdot 1 \cdot 6 = 1440$.
**Step:** Add: $a + b + c = -5 + 11 + 1440 = 1446$.
**Step:** Check the pieces: the sum of the counts ($11$) multiplies $\ln\theta$, the size ($5$) multiplies $\theta$, and the factorial product sits alone inside the subtracted log.

:: id=variance-of-sample-mean-01 kp=variance-of-sample-mean d=1 section=variance-of-sample-mean-sec1
? A random sample of size $n = 80$ is drawn from a population with mean $\mu = 50$ and variance $\sigma^2 = 20$. Find $\mathrm{Var}[\overline{X}]$.

**Answer:** 0.25

**Solution:**
**Step:** For a random sample of size $n$ from a population with variance $\sigma^2$, the sample mean has $\mathrm{Var}[\overline{X}] = \sigma^2/n$. The population mean $\mu = 50$ is not needed for the variance.

**Step:** Substitute: $\mathrm{Var}[\overline{X}] = 20/80$.

**Step:** The result is $0.25$. It is far smaller than the population variance $20$, because averaging $80$ independent observations cancels most of their spread.

---

:: id=variance-of-sample-mean-02 kp=variance-of-sample-mean d=1 section=variance-of-sample-mean-sec1
? A random sample of size $n = 9$ is drawn from a population with variance $\sigma^2 = 36$. Find $\mathrm{Var}[\overline{X}]$.

**Answer:** 4

**Solution:**
**Step:** The variance of the sample mean is the population variance divided by the sample size: $\mathrm{Var}[\overline{X}] = \sigma^2/n$.

**Step:** Substitute: $\mathrm{Var}[\overline{X}] = 36/9$.

**Step:** The result is $4$. Dividing by $n$ and not by $n^2$ is the key point: the variances of the $n$ observations add to $n\sigma^2$, and the factor $1/n^2$ from the average then leaves $\sigma^2/n$.

---

:: id=variance-of-sample-mean-03 kp=variance-of-sample-mean d=2 section=variance-of-sample-mean-sec1
? A random sample of size $n = 25$ is drawn from a population with standard deviation $\sigma = 5$. Find $\mathrm{Var}[\overline{X}]$.

**Answer:** 1

**Solution:**
**Step:** The rule uses the variance, not the standard deviation: $\mathrm{Var}[\overline{X}] = \sigma^2/n$. So first square the standard deviation: $\sigma^2 = 5^2 = 25$.

**Step:** Divide by the sample size: $\mathrm{Var}[\overline{X}] = 25/25$.

**Step:** The result is $1$. Dividing $\sigma = 5$ by $n$ directly would give $0.2$, which is wrong.

---

:: id=variance-of-sample-mean-04 kp=variance-of-sample-mean d=2 section=variance-of-sample-mean-sec1
? A sample of $n = 2$ rods is drawn from a population. Its rods are $5$ cm or $11$ cm long, in the ratio $2:1$. Find $\mathrm{Var}[\overline{X}]$.

**Answer:** 4

**Solution:**
**Step:** We need the population variance first. A ratio of $2:1$ means a pool of three rods with lengths $5, 5, 11$, so $\mu = 21/3 = 7$.

**Step:** $E[X^2] = (25 + 25 + 121)/3 = 57$, so $\sigma^2 = 57 - 7^2 = 8$.

**Step:** The sample has $n = 2$ rods, so $\mathrm{Var}[\overline{X}] = \sigma^2/n = 8/2 = 4$.

---

:: id=variance-of-sample-mean-05 kp=variance-of-sample-mean d=2 section=variance-of-sample-mean-sec1
? A sample of $n = 3$ boxes is drawn from a population. Its boxes weigh $1$ kg or $7$ kg, in the ratio $1:3$. Find $\mathrm{Var}[\overline{X}]$.

**Answer:** 2.25

**Solution:**
**Step:** Build the population pool from the ratio: one box of $1$ kg and three of $7$ kg, so $1, 7, 7, 7$. The mean is $\mu = 22/4 = 5.5$.

**Step:** $E[X^2] = (1 + 49 + 49 + 49)/4 = 37$, so $\sigma^2 = 37 - 5.5^2 = 37 - 30.25 = 6.75$.

**Step:** With $n = 3$, $\mathrm{Var}[\overline{X}] = 6.75/3 = 2.25$.

---

:: id=variance-of-sample-mean-06 kp=variance-of-sample-mean d=3 section=variance-of-sample-mean-sec1
? A population has the pmf below. A random sample of size $n = 4$ is drawn. Find $\mathrm{Var}[\overline{X}]$.

$$\begin{array}{c|ccc} x & 0 & 1 & 2 \\ \hline f(x) & 0.2 & 0.5 & 0.3 \end{array}$$

**Answer:** 0.1225

**Solution:**
**Step:** The rule is $\mathrm{Var}[\overline{X}] = \sigma^2/n$, so we need the variance of the population pmf, from $\sigma^2 = E[X^2] - \mu^2$.

**Step:** The mean is $\mu = 0(0.2) + 1(0.5) + 2(0.3) = 1.1$.

**Step:** $E[X^2] = 0(0.2) + 1(0.5) + 4(0.3) = 1.7$, so $\sigma^2 = 1.7 - 1.21 = 0.49$.

**Step:** Divide by the sample size: $\mathrm{Var}[\overline{X}] = 0.49/4 = 0.1225$.

---

:: id=variance-of-sample-mean-07 kp=variance-of-sample-mean d=3 section=variance-of-sample-mean-sec1
? A random sample is drawn from a population. The sample size is **quadrupled**. What happens to $\mathrm{Var}[\overline{X}]$?

1. It is multiplied by $4$
2. It is divided by $2$
3. It is divided by $4$
4. It does not change
5. It is divided by $16$

**Correct:** 3

**Solution:**
**Step:** The variance of the sample mean is $\sigma^2/n$. Replacing $n$ by $4n$ gives $\sigma^2/(4n) = \tfrac14\cdot\sigma^2/n$, so the variance is divided by $4$. This is option 3.

**Step:** Option 1 would make the mean less reliable as the sample grows, which is backwards.

**Step:** Option 4 forgets that the variance depends on $n$ at all.

**Step:** Option 2 is the effect on the standard error: $\sigma/\sqrt{4n}$ is half of $\sigma/\sqrt{n}$. The question asks about the variance, which changes by the square of that. Option 5 divides by $4^2$, which mixes up $n$ with the constant $\tfrac1n$ before squaring.

---

:: id=variance-of-sample-mean-08 kp=variance-of-sample-mean d=3 section=variance-of-sample-mean-sec1
? A random sample of size $n = 25$ is drawn from a population with variance $\sigma^2 = 4$. Find the variance of the **total** $T = X_1 + X_2 + \dots + X_{25}$.

**Answer:** 100

**Solution:**
**Step:** The observations are independent, so the variance of their sum is the sum of their variances: $\mathrm{Var}[T] = \mathrm{Var}[X_1] + \dots + \mathrm{Var}[X_{25}]$.

**Step:** Each term is $\sigma^2 = 4$, and there are $25$ of them, so $\mathrm{Var}[T] = 25(4) = 100$.

**Step:** The total grows with $n$, but the mean $\overline{X} = T/25$ shrinks: $\mathrm{Var}[\overline{X}] = 100/25^2 = 0.16 = \sigma^2/n$, which agrees with the sample-mean rule.

**Step:** Do not mix up the variance of a sum, $n\sigma^2$, with the variance of a mean, $\sigma^2/n$.

---

:: id=variance-of-sample-mean-09 kp=variance-of-sample-mean d=1 section=variance-of-sample-mean-sec2
? A random sample of size $n = 100$ is drawn from a population with variance $\sigma^2 = 25$. Find $\mathrm{SE}[\overline{X}]$.

**Answer:** 0.5

**Solution:**
**Step:** The standard error is $\mathrm{SE}[\overline{X}] = \sqrt{\mathrm{Var}[\overline{X}]} = \sigma/\sqrt{n}$. First find the variance of the mean: $\sigma^2/n = 25/100 = 0.25$.

**Step:** Take the square root: $\mathrm{SE}[\overline{X}] = \sqrt{0.25} = 0.5$.

**Step:** Check with the other form: $\sigma/\sqrt{n} = 5/10 = 0.5$.

---

:: id=variance-of-sample-mean-10 kp=variance-of-sample-mean d=1 section=variance-of-sample-mean-sec2
? A random sample of size $n = 25$ is drawn from a population with variance $\sigma^2 = 4$. Find $\mathrm{SE}[\overline{X}]$.

**Answer:** 0.4

**Solution:**
**Step:** The standard error is $\sigma/\sqrt{n}$. The population standard deviation is $\sigma = \sqrt{4} = 2$, taken from the variance.

**Step:** The square root of the sample size is $\sqrt{25} = 5$, which is the number we divide by.

**Step:** $\mathrm{SE}[\overline{X}] = 2/5 = 0.4$. This is below $\sigma = 2$, as an average of $25$ values should be.

---

:: id=variance-of-sample-mean-11 kp=variance-of-sample-mean d=2 section=variance-of-sample-mean-sec2
? A random sample of size $n = 36$ is drawn from a population with standard deviation $\sigma = 12$. Find $\mathrm{SE}[\overline{X}]$.

**Answer:** 2

**Solution:**
**Step:** The standard error is $\mathrm{SE}[\overline{X}] = \sigma/\sqrt{n}$. Here the standard deviation is given directly, so there is nothing to square.

**Step:** The square root of the sample size is $\sqrt{36} = 6$.

**Step:** $\mathrm{SE}[\overline{X}] = 12/6 = 2$. It is six times smaller than the standard deviation of a single observation.

---

:: id=variance-of-sample-mean-12 kp=variance-of-sample-mean d=2 section=variance-of-sample-mean-sec2
? A sample of $n = 4$ items is drawn from a population. Its items are worth $10$ or $20$ dollars, in the ratio $1:4$. Find $\mathrm{SE}[\overline{X}]$.

**Answer:** 2

**Solution:**
**Step:** The pool for the ratio $1:4$ is $10, 20, 20, 20, 20$, so $\mu = 90/5 = 18$.

**Step:** $E[X^2] = (100 + 4 \cdot 400)/5 = 340$, so $\sigma^2 = 340 - 18^2 = 340 - 324 = 16$ and $\sigma = 4$.

**Step:** $\mathrm{SE}[\overline{X}] = \sigma/\sqrt{n} = 4/\sqrt{4} = 2$.

---

:: id=variance-of-sample-mean-13 kp=variance-of-sample-mean d=2 section=variance-of-sample-mean-sec2
? A sample of $n = 3$ bags is drawn from a population. Its bags weigh $40$ g or $45$ g, in the ratio $3:2$. Find $\mathrm{SE}[\overline{X}]$. Round to $2$ decimal places.

**Answer:** 1.41
**Tolerance:** 0.005

**Solution:**
**Step:** The pool for the ratio $3:2$ has five bags, $40, 40, 40, 45, 45$, so $\mu = 210/5 = 42$.

**Step:** $E[X^2] = (3 \cdot 1600 + 2 \cdot 2025)/5 = 1770$, so $\sigma^2 = 1770 - 42^2 = 1770 - 1764 = 6$.

**Step:** $\mathrm{Var}[\overline{X}] = 6/3 = 2$, so $\mathrm{SE}[\overline{X}] = \sqrt{2} \approx 1.41$.

---

:: id=variance-of-sample-mean-14 kp=variance-of-sample-mean d=3 section=variance-of-sample-mean-sec2
? A sample of $n = 6$ parcels is drawn from a population. Its parcels weigh $2$ kg or $12$ kg, in the ratio $2:3$. Find $\mathrm{SE}[\overline{X}]$.

**Answer:** 2

**Solution:**
**Step:** The pool for the ratio $2:3$ has five parcels, $2, 2, 12, 12, 12$, so $\mu = 40/5 = 8$.

**Step:** $E[X^2] = (2 \cdot 4 + 3 \cdot 144)/5 = 440/5 = 88$, so $\sigma^2 = 88 - 64 = 24$.

**Step:** The variance of the sample mean is $\mathrm{Var}[\overline{X}] = 24/6 = 4$.

**Step:** The standard error is the square root: $\mathrm{SE}[\overline{X}] = \sqrt{4} = 2$ kg.

---

:: id=variance-of-sample-mean-15 kp=variance-of-sample-mean d=3 section=variance-of-sample-mean-sec3
? A researcher wants the standard error of the sample mean to be **half** of its present value. By what factor should the sample size be multiplied?

1. $2$
2. $\sqrt{2}$
3. $4$
4. $8$
5. $\tfrac12$

**Correct:** 3

**Solution:**
**Step:** The standard error is $\sigma/\sqrt{n}$. To halve it, $\sqrt{n}$ must double, so $n$ must be multiplied by $2^2 = 4$. This is option 3.

**Step:** Check: with $4n$ observations the standard error is $\sigma/\sqrt{4n} = \tfrac12\cdot\sigma/\sqrt{n}$.

**Step:** Now the wrong options. Option 1 forgets the square root and would only reduce the standard error to $1/\sqrt2$ of its value. Option 2 does not even reach half.

**Step:** Option 4 overshoots: $8$ times the sample would cut the standard error to $1/\sqrt8$ of its value. Option 5 would shrink the sample and make the estimate worse, not better.

---

:: id=variance-of-sample-mean-16 kp=variance-of-sample-mean d=3 section=variance-of-sample-mean-sec2
? A population has the pmf below. A random sample of size $n = 50$ is drawn. Find $\mathrm{SE}[\overline{X}]$.

$$\begin{array}{c|ccc} x & 1 & 2 & 3 \\ \hline f(x) & 0.25 & 0.5 & 0.25 \end{array}$$

**Answer:** 0.1

**Solution:**
**Step:** The standard error needs the population variance first. The mean of the pmf is $\mu = 1(0.25) + 2(0.5) + 3(0.25) = 2$.

**Step:** The second moment is $E[X^2] = 1(0.25) + 4(0.5) + 9(0.25) = 4.5$, so $\sigma^2 = 4.5 - 4 = 0.5$.

**Step:** Divide by the sample size to get the variance of the mean: $\mathrm{Var}[\overline{X}] = 0.5/50 = 0.01$.

**Step:** The standard error is the square root: $\mathrm{SE}[\overline{X}] = \sqrt{0.01} = 0.1$.

---

:: id=variance-of-sample-mean-17 kp=variance-of-sample-mean d=1 section=variance-of-sample-mean-sec3
? A population has variance $\sigma^2 = 4$. Find the smallest sample size for which the standard error of the mean is less than $0.1$.

**Answer:** 401

**Solution:**
**Step:** We need $\sqrt{4/n} < 0.1$. Squaring both sides gives $4/n < 0.01$, so $n > 4/0.01 = 400$.

**Step:** The sample size must be a whole number strictly greater than $400$.

**Step:** At $n = 400$ the standard error is exactly $0.1$, which is not less than $0.1$, so the smallest sample size is $n = 401$.

---

:: id=variance-of-sample-mean-18 kp=variance-of-sample-mean d=1 section=variance-of-sample-mean-sec3
? A population has variance $\sigma^2 = 9$. Find the smallest sample size for which the standard error of the mean is less than $0.3$.

**Answer:** 101

**Solution:**
**Step:** We need $\sqrt{9/n} < 0.3$. Squaring gives $9/n < 0.09$, so $n > 9/0.09 = 100$.

**Step:** The inequality is strict, so $n = 100$ is not enough: it gives a standard error of exactly $0.3$.

**Step:** The smallest sample size is $n = 101$.

---

:: id=variance-of-sample-mean-19 kp=variance-of-sample-mean d=2 section=variance-of-sample-mean-sec3
? A population has standard deviation $\sigma = 3$. Find the smallest sample size for which the standard error of the mean is less than $0.25$.

**Answer:** 145

**Solution:**
**Step:** We need $3/\sqrt{n} < 0.25$. Multiplying by $\sqrt{n}$ and dividing by $0.25$ gives $\sqrt{n} > 3/0.25 = 12$.

**Step:** Squaring both sides, $n > 144$.

**Step:** At $n = 144$ the standard error is exactly $0.25$, which fails the strict inequality, so the smallest sample size is $n = 145$.

---

:: id=variance-of-sample-mean-20 kp=variance-of-sample-mean d=2 section=variance-of-sample-mean-sec3
? A population has variance $\sigma^2 = 25$. Find the smallest sample size for which the standard error of the mean is **at most** $0.5$.

**Answer:** 100

**Solution:**
**Step:** We need $\sqrt{25/n} \le 0.5$. Squaring both sides gives $25/n \le 0.25$, so $n \ge 25/0.25 = 100$.

**Step:** This time the inequality is not strict, so equality is allowed. At $n = 100$ the standard error is $5/10 = 0.5$, exactly the limit.

**Step:** So the smallest sample size is $n = 100$. With "less than" it would have been $101$, so read the inequality carefully.

---

:: id=variance-of-sample-mean-21 kp=variance-of-sample-mean d=3 section=variance-of-sample-mean-sec3
? A population has values $6$ and $11$ in the ratio $1:4$. Find the smallest sample size for which the standard error of the mean is less than $0.05$.

**Answer:** 1601

**Solution:**
**Step:** The pool for the ratio $1:4$ is $6, 11, 11, 11, 11$, so $\mu = 50/5 = 10$.

**Step:** $E[X^2] = (36 + 4 \cdot 121)/5 = 520/5 = 104$, so $\sigma^2 = 104 - 100 = 4$.

**Step:** We need $\sqrt{4/n} < 0.05$, so $4/n < 0.0025$ and $n > 4/0.0025 = 1600$.

**Step:** The inequality is strict, so $n = 1600$ gives exactly $0.05$ and is not enough. The smallest sample size is $n = 1601$.

---

:: id=variance-of-sample-mean-22 kp=variance-of-sample-mean d=3 section=variance-of-sample-mean-sec3
? A population has values $30$ and $40$ in the ratio $3:2$. Find the smallest sample size for which the standard error of the mean is less than $0.3$.

**Answer:** 267

**Solution:**
**Step:** The pool for the ratio $3:2$ is $30, 30, 30, 40, 40$, so $\mu = 170/5 = 34$.

**Step:** $E[X^2] = (3 \cdot 900 + 2 \cdot 1600)/5 = 5900/5 = 1180$, so $\sigma^2 = 1180 - 34^2 = 1180 - 1156 = 24$.

**Step:** We need $\sqrt{24/n} < 0.3$, so $24/n < 0.09$ and $n > 24/0.09 \approx 266.67$.

**Step:** The sample size must be a whole number above $266.67$, so we round up to the smallest such integer, $n = 267$.

---

:: id=variance-of-sample-mean-23 kp=variance-of-sample-mean d=4 section=variance-of-sample-mean-sec3
? A population has values $0$ and $1$ in the ratio $1:3$. Find the smallest sample size for which the standard error of the mean is less than $0.01$.

**Answer:** 1876

**Solution:**
**Step:** The pool for the ratio $1:3$ is $0, 1, 1, 1$, so $\mu = 3/4 = 0.75$.

**Step:** Since $0^2 = 0$ and $1^2 = 1$, $E[X^2] = 3/4 = 0.75$. Then $\sigma^2 = 0.75 - 0.75^2 = 0.75 - 0.5625 = 0.1875$.

**Step:** We need $\sqrt{0.1875/n} < 0.01$, so $0.1875/n < 0.0001$ and $n > 0.1875/0.0001 = 1875$.

**Step:** The inequality is strict, so $n = 1875$ is exactly on the limit and is not enough. The smallest sample size is $n = 1876$.

---

:: id=variance-of-sample-mean-24 kp=variance-of-sample-mean d=4 section=variance-of-sample-mean-sec3
? A researcher wants the standard error of the sample mean to be at most one fifth of the population standard deviation $\sigma$. Find the smallest sample size that does this.

**Answer:** 25

**Solution:**
**Step:** We need $\mathrm{SE}[\overline{X}] \le \sigma/5$. Since $\mathrm{SE}[\overline{X}] = \sigma/\sqrt{n}$, the condition is $\sigma/\sqrt{n} \le \sigma/5$.

**Step:** The population standard deviation cancels, which is why the problem does not need it. Taking reciprocals of the two positive sides reverses the inequality: $\sqrt{n} \ge 5$.

**Step:** Squaring gives $n \ge 25$.

**Step:** Equality is allowed, and $n = 25$ gives $\sigma/5$ exactly. So the smallest sample size is $n = 25$.

---

:: id=variance-of-sample-mean-25 kp=variance-of-sample-mean d=5 section=variance-of-sample-mean-sec3
? A population has values $12$ and $17$ in the ratio $2:3$. Find the smallest sample size for which the standard error of the mean is less than $0.05$.

**Answer:** 2401

**Solution:**
**Step:** The standard error is $\sigma/\sqrt{n}$, so we first need the population variance. The ratio $2:3$ gives a pool of five items, $12, 12, 17, 17, 17$.

**Step:** The mean is $\mu = (24 + 51)/5 = 15$.

**Step:** $E[X^2] = (2 \cdot 144 + 3 \cdot 289)/5 = (288 + 867)/5 = 231$, so $\sigma^2 = 231 - 15^2 = 231 - 225 = 6$.

**Step:** The condition $\sqrt{6/n} < 0.05$ becomes $6/n < 0.0025$ after squaring, so $n > 6/0.0025 = 2400$.

**Step:** The inequality is strict, so $n = 2400$ gives a standard error of exactly $0.05$ and fails. The smallest sample size is $n = 2401$.

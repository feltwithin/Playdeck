:: id=expectation-of-sums-01 kp=expectation-of-sums d=1 section=expectation-of-sums-sec1
? $E[X] = 3$ and $E[Y] = 6$. Find $E[4X + 2Y]$.

**Answer:** 24

**Solution:**
**Step:** For any random variables $X$ and $Y$ and constants $a$ and $b$, $E[aX + bY] = aE[X] + bE[Y]$. Independence is not needed. Here $a = 4$ and $b = 2$.

**Step:** Substitute the two means: $E[4X + 2Y] = 4(3) + 2(6)$.

**Step:** Multiply and add: $12 + 12 = 24$.

---

:: id=expectation-of-sums-02 kp=expectation-of-sums d=1 section=expectation-of-sums-sec1
? $E[X] = 2$ and $E[Y] = 5$. Find $E[7X - 3Y]$.

**Answer:** -1

**Solution:**
**Step:** The rule $E[aX + bY] = aE[X] + bE[Y]$ holds for any $X$ and $Y$. A subtraction is an addition with a negative constant, so $7X - 3Y$ has $a = 7$ and $b = -3$.

**Step:** Substitute the means: $E[7X - 3Y] = 7(2) - 3(5)$.

**Step:** $14 - 15 = -1$. The result is negative because $Y$ carries the larger weighted mean, $15$ against $14$.

---

:: id=expectation-of-sums-03 kp=expectation-of-sums d=2 section=expectation-of-sums-sec1
? $E[X] = 1$, $E[Y] = 2$ and $E[Z] = 3$. Find $E[2X + 3Y - Z]$.

**Answer:** 5

**Solution:**
**Step:** The rule extends to any number of variables: $E[a_1X_1 + \dots + a_nX_n] = a_1E[X_1] + \dots + a_nE[X_n]$. The constants here are $2$, $3$ and $-1$.

**Step:** Substitute each mean beside its constant: $E[2X + 3Y - Z] = 2(1) + 3(2) - 3$.

**Step:** Evaluate left to right, keeping the minus sign on the last term: $2 + 6 - 3 = 5$.

---

:: id=expectation-of-sums-04 kp=expectation-of-sums d=2 section=expectation-of-sums-sec1
? The pmfs of $X$ and $Y$ are below. Find $E[4X + 5Y]$.

$$\begin{array}{c|ccc} x & 0 & 1 & 2 \\ \hline f(x) & 0.2 & 0.3 & 0.5 \end{array} \qquad \begin{array}{c|cc} y & 1 & 3 \\ \hline f(y) & 0.4 & 0.6 \end{array}$$

**Answer:** 16.2

**Solution:**
**Step:** The rule $E[aX + bY] = aE[X] + bE[Y]$ needs only the two means. We do not need to know how $X$ and $Y$ are related, and we do not need a joint pmf.

**Step:** The means come from $E[X] = \sum x\,f(x)$. First $E[X] = 0(0.2) + 1(0.3) + 2(0.5) = 1.3$, then $E[Y] = 1(0.4) + 3(0.6) = 2.2$.

**Step:** Combine: $E[4X + 5Y] = 4(1.3) + 5(2.2) = 5.2 + 11 = 16.2$.

---

:: id=expectation-of-sums-05 kp=expectation-of-sums d=2 section=expectation-of-sums-sec1
? $E[X] = 5$ and $E[Y] = 2$. Find $E[2X - 3Y + 4]$.

**Answer:** 8

**Solution:**
**Step:** Expectation is linear, so it splits over each term: $E[2X - 3Y + 4] = 2E[X] - 3E[Y] + E[4]$. The mean of a constant is that constant, so $E[4] = 4$.

**Step:** Substitute the means: $2(5) - 3(2) + 4$.

**Step:** $10 - 6 + 4 = 8$. The constant adds its full value once, and it is not multiplied by anything.

---

:: id=expectation-of-sums-06 kp=expectation-of-sums d=3 section=expectation-of-sums-sec1
? The pmfs of $X$ and $Y$ are below. Find $E[3X - 2Y]$.

$$\begin{array}{c|ccc} x & -2 & 0 & 3 \\ \hline f(x) & 0.3 & 0.2 & 0.5 \end{array} \qquad \begin{array}{c|ccc} y & 1 & 2 & 4 \\ \hline f(y) & 0.1 & 0.4 & 0.5 \end{array}$$

**Answer:** -3.1

**Solution:**
**Step:** The rule is $E[aX + bY] = aE[X] + bE[Y]$, here with $a = 3$ and $b = -2$. It needs only the two means, which come from the two separate pmfs.

**Step:** For $X$: $E[X] = (-2)(0.3) + 0(0.2) + 3(0.5) = -0.6 + 0 + 1.5 = 0.9$. Take care with the negative value, which pulls the mean down.

**Step:** For $Y$: $E[Y] = 1(0.1) + 2(0.4) + 4(0.5) = 0.1 + 0.8 + 2 = 2.9$.

**Step:** Combine: $E[3X - 2Y] = 3(0.9) - 2(2.9) = 2.7 - 5.8 = -3.1$.

---

:: id=expectation-of-sums-07 kp=expectation-of-sums d=3 section=expectation-of-sums-sec3
? $X$ and $Y$ are random variables with constants $a$ and $b$, and we are told nothing about their independence. Which of the following are always true?

I. $E[X + Y] = E[X] + E[Y]$
II. $E[XY] = E[X]E[Y]$
III. $E[aX - bY] = aE[X] - bE[Y]$

1. I only
2. II only
3. I and III only
4. I, II and III
5. II and III only

**Correct:** 3

**Solution:**
**Step:** Sums and constant multiples are always linear: $E[aX + bY] = aE[X] + bE[Y]$ for any $X$ and $Y$. Statements I and III are special cases of this ($a = b = 1$ for I, and $b$ replaced by $-b$ for III), so both are always true.

**Step:** The product rule $E[XY] = E[X]E[Y]$ needs independence. In general $E[XY] = E[X]E[Y] + \mathrm{Cov}(X, Y)$, and the covariance need not be $0$. For example, if $Y = X$ then $E[XY] = E[X^2]$, which exceeds $E[X]^2$ whenever $X$ varies. So II is not always true.

**Step:** So exactly I and III are always true, which is option 3.

**Step:** Option 4 wrongly keeps II. Options 1, 2 and 5 each drop a true statement or add a false one.

---

:: id=expectation-of-sums-08 kp=expectation-of-sums d=3 section=expectation-of-sums-sec1
? The random variables $X_1, \dots, X_5$ have $E[X_i] = i$ for $i = 1, \dots, 5$. Find $E[X_1 - 2X_2 + 3X_3 - 4X_4 + 5X_5]$.

**Answer:** 15

**Solution:**
**Step:** The linearity rule $E[\sum a_iX_i] = \sum a_iE[X_i]$ holds for any number of variables and needs no independence. The constants alternate in sign: $1, -2, 3, -4, 5$.

**Step:** Replace each $X_i$ by its mean $i$. The $i$th term becomes $a_i \cdot i$: $1(1)$, $-2(2)$, $3(3)$, $-4(4)$ and $5(5)$.

**Step:** The terms are $1$, $-4$, $9$, $-16$ and $25$.

**Step:** Add them: $1 - 4 + 9 - 16 + 25 = 15$.

---

:: id=expectation-of-sums-09 kp=expectation-of-sums d=4 section=expectation-of-sums-sec1
? $E[X] = 3$ and $E[Y] = 2$. Find $E\big[4X - 2(X - 3Y)\big]$.

**Answer:** 18

**Solution:**
**Step:** The linearity rule $E[aX + bY] = aE[X] + bE[Y]$ applies to a combination written as $aX + bY$, so first write the expression in that form. Expand the brackets: $4X - 2(X - 3Y) = 4X - 2X + 6Y$, since $-2 \times (-3Y) = +6Y$.

**Step:** Collect like terms: $4X - 2X = 2X$, so the expression is $2X + 6Y$. Now $a = 2$ and $b = 6$.

**Step:** Apply the rule: $E[2X + 6Y] = 2E[X] + 6E[Y]$.

**Step:** Substitute: $2(3) + 6(2) = 6 + 12 = 18$. The same answer comes from applying the rule to the original form, $4(3) - 2(3 - 3 \cdot 2) = 12 + 6 = 18$.

---

:: id=expectation-of-sums-10 kp=expectation-of-sums d=1 section=expectation-of-sums-sec2
? Two machines make the same part. The number of rejects per day from machine A is $X$ and from machine B is $Y$, with the pmfs below. Find the expected total number of rejects per day.

$$\begin{array}{c|ccc} x & 0 & 1 & 2 \\ \hline f(x) & 0.5 & 0.3 & 0.2 \end{array} \qquad \begin{array}{c|cccc} y & 0 & 1 & 2 & 3 \\ \hline f(y) & 0.4 & 0.4 & 0.1 & 0.1 \end{array}$$

**Answer:** 1.6

**Solution:**
**Step:** The total is $X + Y$, and $E[X + Y] = E[X] + E[Y]$ for any two random variables. So we need the two means.

**Step:** $E[X] = 0(0.5) + 1(0.3) + 2(0.2) = 0.7$ and $E[Y] = 0(0.4) + 1(0.4) + 2(0.1) + 3(0.1) = 0.9$.

**Step:** $E[X + Y] = 0.7 + 0.9 = 1.6$ rejects per day.

---

:: id=expectation-of-sums-11 kp=expectation-of-sums d=2 section=expectation-of-sums-sec2
? A factory has $6$ machines of type A and $2$ machines of type B. The number of rejects per day from one type A machine is $X$ and from one type B machine is $Y$, with the pmfs below. Find the expected total number of rejects per day.

$$\begin{array}{c|ccc} x & 0 & 1 & 2 \\ \hline f(x) & 0.5 & 0.3 & 0.2 \end{array} \qquad \begin{array}{c|cccc} y & 0 & 1 & 2 & 3 \\ \hline f(y) & 0.4 & 0.4 & 0.1 & 0.1 \end{array}$$

**Answer:** 6

**Solution:**
**Step:** The total is six copies of $X$ and two copies of $Y$. By linearity its mean is $6E[X] + 2E[Y]$, and this holds even if the machines affect each other.

**Step:** The means are $E[X] = 0(0.5) + 1(0.3) + 2(0.2) = 0.7$ and $E[Y] = 0(0.4) + 1(0.4) + 2(0.1) + 3(0.1) = 0.9$.

**Step:** $6(0.7) + 2(0.9) = 4.2 + 1.8 = 6$ rejects per day.

---

:: id=expectation-of-sums-12 kp=expectation-of-sums d=2 section=expectation-of-sums-sec2
? A game uses a fair six-sided die $X$ and a loaded die $Y$ with $P(Y = 1) = 0.4$, $P(Y = 6) = 0.2$ and $P(Y = k) = 0.1$ for $k = 2, 3, 4, 5$. The fair die is rolled $3$ times and the loaded die $5$ times. Find the expected sum of all $8$ rolls.

**Answer:** 25.5

**Solution:**
**Step:** The sum is three copies of $X$ plus five copies of $Y$, so its mean is $3E[X] + 5E[Y]$. Each roll has the same mean as its die, and no independence is needed.

**Step:** For the fair die, $E[X] = \frac{1 + 2 + 3 + 4 + 5 + 6}{6} = 3.5$.

**Step:** For the loaded die, $E[Y] = 1(0.4) + 2(0.1) + 3(0.1) + 4(0.1) + 5(0.1) + 6(0.2) = 0.4 + 0.2 + 0.3 + 0.4 + 0.5 + 1.2 = 3$.

**Step:** The expected sum is $3(3.5) + 5(3) = 10.5 + 15 = 25.5$.

---

:: id=expectation-of-sums-13 kp=expectation-of-sums d=3 section=expectation-of-sums-sec2
? A courier earns $12$ dollars per standard delivery and $20$ dollars per express delivery, plus a fixed $30$ dollar bonus per week. Each day she makes $X$ standard and $Y$ express deliveries, with the pmfs below. Find her expected earnings over a $5$-day week.

$$\begin{array}{c|ccc} x & 4 & 5 & 6 \\ \hline f(x) & 0.3 & 0.5 & 0.2 \end{array} \qquad \begin{array}{c|ccc} y & 0 & 1 & 2 \\ \hline f(y) & 0.5 & 0.3 & 0.2 \end{array}$$

**Answer:** 394

**Solution:**
**Step:** Earnings for one day are $12X + 20Y$. Over five days the total is five copies of that, plus the bonus: $W = \sum_{i=1}^5 (12X_i + 20Y_i) + 30$. By linearity, $E[W] = 5\big(12E[X] + 20E[Y]\big) + 30$.

**Step:** The means are $E[X] = 4(0.3) + 5(0.5) + 6(0.2) = 1.2 + 2.5 + 1.2 = 4.9$ and $E[Y] = 0(0.5) + 1(0.3) + 2(0.2) = 0.7$.

**Step:** One day has mean earnings $12(4.9) + 20(0.7) = 58.8 + 14 = 72.8$.

**Step:** The week has $5(72.8) + 30 = 364 + 30 = 394$ dollars.

---

:: id=expectation-of-sums-14 kp=expectation-of-sums d=4 section=expectation-of-sums-sec2
? A shop's daily profit is $8X - 3Y$ dollars, where $X$ is the number of items sold and $Y$ the number returned, with the pmfs below. Find the expected daily profit.

$$\begin{array}{c|ccc} x & 10 & 12 & 15 \\ \hline f(x) & 0.2 & 0.5 & 0.3 \end{array} \qquad \begin{array}{c|ccc} y & 0 & 1 & 3 \\ \hline f(y) & 0.6 & 0.3 & 0.1 \end{array}$$

**Answer:** 98.2

**Solution:**
**Step:** The profit is a linear combination $aX + bY$ with $a = 8$ and $b = -3$, so $E[8X - 3Y] = 8E[X] - 3E[Y]$. Returns and sales are likely related, but linearity does not need independence.

**Step:** $E[X] = 10(0.2) + 12(0.5) + 15(0.3) = 2 + 6 + 4.5 = 12.5$.

**Step:** $E[Y] = 0(0.6) + 1(0.3) + 3(0.1) = 0.6$.

**Step:** $E[\text{profit}] = 8(12.5) - 3(0.6) = 100 - 1.8 = 98.2$ dollars.

---

:: id=expectation-of-sums-15 kp=expectation-of-sums d=4 section=expectation-of-sums-sec2
? A basketball player takes $50$ free throws, each worth $1$ point and each made with probability $0.72$, and $12$ three-point attempts, each made with probability $0.35$. Find the expected total number of points.

**Answer:** 48.6

**Solution:**
**Step:** Give each attempt an indicator: $I_j = 1$ if it is made and $0$ if not, so $E[I_j] = P(\text{made})$. The points are $\sum_{j=1}^{50} 1 \cdot I_j + \sum_{k=1}^{12} 3 \cdot J_k$, where $J_k$ are the indicators of the three-point attempts. By linearity we can add the means, even if the attempts are not independent.

**Step:** The free throws contribute $50 \times 0.72 = 36$ points, since each of the $50$ indicators has mean $0.72$.

**Step:** The three-point attempts contribute $12 \times 3 \times 0.35 = 12.6$ points.

**Step:** The expected total is $36 + 12.6 = 48.6$ points.

---

:: id=expectation-of-sums-16 kp=expectation-of-sums d=4 section=expectation-of-sums-sec2
? $X$ has pmf $f(x) = kx$ for $x = 1, 2, 3, 4$ and $Y$ has the pmf below. Find $E[2X + 5Y]$.

$$\begin{array}{c|ccc} y & 0 & 1 & 2 \\ \hline f(y) & 0.4 & 0.4 & 0.2 \end{array}$$

**Answer:** 10

**Solution:**
**Step:** First find the constant $k$, since a pmf adds to $1$: $k(1 + 2 + 3 + 4) = 10k = 1$, so $k = 0.1$.

**Step:** The mean of $X$ is $E[X] = \sum x \cdot 0.1x = 0.1(1 + 4 + 9 + 16) = 0.1 \times 30 = 3$.

**Step:** The mean of $Y$ is $E[Y] = 0(0.4) + 1(0.4) + 2(0.2) = 0.8$.

**Step:** By linearity, $E[2X + 5Y] = 2(3) + 5(0.8) = 6 + 4 = 10$.

---

:: id=expectation-of-sums-17 kp=expectation-of-sums d=2 section=expectation-of-sums-sec1
? We know $E[X] = 2$ and $E[Y] = 3$, but not whether $X$ and $Y$ are independent. Find $E[3X - Y]$.

1. $3$
2. $9$
3. $7$
4. Impossible to determine, because we do not know whether $X$ and $Y$ are independent
5. $-3$

**Correct:** 1

**Solution:**
**Step:** The rule $E[aX + bY] = aE[X] + bE[Y]$ holds for any random variables, independent or not. So the missing information about independence does not matter, and option 4 is wrong.

**Step:** With $a = 3$ and $b = -1$: $E[3X - Y] = 3(2) - 3 = 6 - 3 = 3$, option 1.

**Step:** Option 2 comes from adding instead of subtracting the second term, $6 + 3$. Option 3 is $2 \times 3 + 1$, using the wrong constant. Option 5 is $3 - 6$, with the two terms swapped.

---

:: id=expectation-of-sums-18 kp=expectation-of-sums d=1 section=expectation-of-sums-sec3
? $X$ and $Y$ are independent with $E[X] = 3$ and $E[Y] = 7$. Find $E[XY]$.

**Answer:** 21

**Solution:**
**Step:** For independent random variables, $E[XY] = E[X]E[Y]$. The problem says $X$ and $Y$ are independent, so the rule applies, with no joint pmf needed.

**Step:** Substitute the two means into the product rule: $E[XY] = 3 \times 7$.

**Step:** Multiply to get $E[XY] = 21$. As a sanity check, a product of two positive means is positive and larger than either mean here.

---

:: id=expectation-of-sums-19 kp=expectation-of-sums d=1 section=expectation-of-sums-sec3
? $X$ and $Y$ are independent with $E[X] = -2$ and $E[Y] = 5$. Find $E[XY]$.

**Answer:** -10

**Solution:**
**Step:** Independence is given, so the product rule applies: $E[XY] = E[X]E[Y]$, with no joint pmf needed.

**Step:** Substitute the two means into the rule, keeping the negative sign: $E[XY] = (-2)(5)$.

**Step:** $E[XY] = -10$. The product of a negative and a positive number is negative, as the signs predict.

---

:: id=expectation-of-sums-20 kp=expectation-of-sums d=2 section=expectation-of-sums-sec3
? $X$ and $Y$ are independent with the pmfs below. Find $E[XY]$.

$$\begin{array}{c|ccc} x & 1 & 2 & 4 \\ \hline f(x) & 0.2 & 0.5 & 0.3 \end{array} \qquad \begin{array}{c|ccc} y & 0 & 1 & 2 \\ \hline f(y) & 0.3 & 0.3 & 0.4 \end{array}$$

**Answer:** 2.64

**Solution:**
**Step:** The variables are independent, so $E[XY] = E[X]E[Y]$, and we only need the two means, not the joint pmf.

**Step:** $E[X] = 1(0.2) + 2(0.5) + 4(0.3) = 0.2 + 1 + 1.2 = 2.4$ and $E[Y] = 0(0.3) + 1(0.3) + 2(0.4) = 1.1$.

**Step:** $E[XY] = 2.4 \times 1.1 = 2.64$.

---

:: id=expectation-of-sums-21 kp=expectation-of-sums d=2 section=expectation-of-sums-sec3
? $X$, $Y$ and $Z$ are mutually independent with $E[X] = 2$, $E[Y] = 3$ and $E[Z] = 0.5$. Find $E[XYZ]$.

**Answer:** 3

**Solution:**
**Step:** For mutually independent variables, the mean of a product is the product of the means: $E[X_1X_2\cdots X_n] = E[X_1]E[X_2]\cdots E[X_n]$.

**Step:** Substitute: $E[XYZ] = 2 \times 3 \times 0.5$.

**Step:** $2 \times 3 = 6$ and $6 \times 0.5 = 3$.

---

:: id=expectation-of-sums-22 kp=expectation-of-sums d=4 section=expectation-of-sums-sec3
? $X$ and $Y$ are independent with $E[X] = 2$ and $E[Y] = 4$. Find $E\big[(2X + 1)(Y - 3)\big]$.

**Answer:** 5

**Solution:**
**Step:** The mean of a product needs independence, and it applies to $X$ and $Y$ themselves, not to the expressions $2X + 1$ and $Y - 3$ directly. So expand first: $(2X + 1)(Y - 3) = 2XY - 6X + Y - 3$.

**Step:** Linearity splits the mean over the four terms: $E[2XY - 6X + Y - 3] = 2E[XY] - 6E[X] + E[Y] - 3$.

**Step:** The only product is $XY$. Since $X$ and $Y$ are independent, $E[XY] = E[X]E[Y] = 2 \times 4 = 8$.

**Step:** Substitute: $2(8) - 6(2) + 4 - 3 = 16 - 12 + 4 - 3 = 5$.

---

:: id=expectation-of-sums-23 kp=expectation-of-sums d=3 section=expectation-of-sums-sec3
? $E[X] = 2$ and $E[Y] = 5$, and nothing is said about whether $X$ and $Y$ are independent. What can we say about $E[XY]$?

1. It equals $10$
2. It equals $7$
3. It cannot be determined from the means alone, because $E[XY] = 10 + \mathrm{Cov}(X, Y)$
4. It equals $3$
5. It equals $2.5$

**Correct:** 3

**Solution:**
**Step:** The product rule $E[XY] = E[X]E[Y]$ needs independence. In general $E[XY] = E[X]E[Y] + \mathrm{Cov}(X, Y) = 10 + \mathrm{Cov}(X, Y)$, and the covariance is not fixed by the means.

**Step:** To see that the value really varies, let $X$ be $1$ or $3$ with probability $\tfrac12$ each, so $E[X] = 2$, and let $Y = X + 3$, so $E[Y] = 5$. Then $E[XY] = E[X^2 + 3X] = 5 + 6 = 11 \ne 10$. With an independent $Y$ of mean $5$, the answer would be $10$. The means alone allow both.

**Step:** Option 1 assumes independence, which the problem does not give.

**Step:** Option 2 adds the means and option 4 subtracts them, which confuses sums with products. Option 5 divides them, which has no basis.

---

:: id=expectation-of-sums-24 kp=expectation-of-sums d=4 section=expectation-of-sums-sec3
? $X$ and $Y$ are independent with $E[X] = 2$, $E[X^2] = 6$ and $E[Y] = 3$. Find $E\big[X(X + Y)\big]$.

**Answer:** 12

**Solution:**
**Step:** Expand the product first: $X(X + Y) = X^2 + XY$. Linearity then gives $E[X(X + Y)] = E[X^2] + E[XY]$.

**Step:** The first term is given: $E[X^2] = 6$. Notice that it is not $E[X]^2 = 4$. The mean of a square is not the square of the mean.

**Step:** For the second term, $X$ and $Y$ are independent, so $E[XY] = E[X]E[Y] = 2 \times 3 = 6$.

**Step:** Add: $E[X(X + Y)] = 6 + 6 = 12$.

---

:: id=expectation-of-sums-25 kp=expectation-of-sums d=3 section=expectation-of-sums-sec3
? A shop's revenue is $PQ$, where $P$ is the selling price and $Q$ the number sold. $P$ and $Q$ are independent, with the pmfs below. Find the expected revenue.

$$\begin{array}{c|cc} p & 10 & 12 \\ \hline f(p) & 0.5 & 0.5 \end{array} \qquad \begin{array}{c|cc} q & 100 & 150 \\ \hline f(q) & 0.4 & 0.6 \end{array}$$

**Answer:** 1430

**Solution:**
**Step:** Revenue is a product, so $E[PQ]$ needs independence. The problem says $P$ and $Q$ are independent, so $E[PQ] = E[P]E[Q]$.

**Step:** The mean price is $E[P] = 10(0.5) + 12(0.5) = 11$.

**Step:** The mean quantity is $E[Q] = 100(0.4) + 150(0.6) = 40 + 90 = 130$.

**Step:** Multiply: $E[PQ] = 11 \times 130 = 1430$ dollars.

:: id=convergence-parameters-01 kp=convergence-parameters d=1
? The series $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^{5q-1}}$ converges exactly for the values of $q$ on one side of a boundary number $c$, and not at $q = c$ itself. Find $c$. Give an exact fraction.

**Answer:** \frac{2}{5}

**Solution:**
**Step:** The series has the shape $\dfrac{1}{n^{e}}$ with the exponent $e = 5q - 1$, so it is a p-series. The p-series test says it converges exactly when the exponent is greater than $1$.
**Step:** Write that as an inequality in $q$: $5q - 1 > 1$. Add $1$ to both sides to get $5q > 2$.
**Step:** Divide by $5$, which is positive, so the direction stays: $q > \dfrac25$. The series converges exactly for $q > \tfrac25$, so the boundary is $c = \tfrac25$.

---

:: id=convergence-parameters-02 kp=convergence-parameters d=1
? The series $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^{4q+3}}$ converges exactly for the values of $q$ on one side of a boundary number $c$, and not at $q = c$ itself. Find $c$. Give an exact fraction.

**Answer:** -\frac{1}{2}

**Solution:**
**Step:** The exponent of $n$ is $e = 4q + 3$, so this is a p-series, and it converges exactly when the exponent is greater than $1$.
**Step:** Write the condition: $4q + 3 > 1$. Subtract $3$ from both sides to get $4q > -2$.
**Step:** Divide by the positive number $4$: $q > -\dfrac12$. So the series converges exactly for $q > -\tfrac12$, and the boundary is $c = -\tfrac12$.

---

:: id=convergence-parameters-03 kp=convergence-parameters d=2
? The series $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^{4-q}}$ converges exactly for the values of $q$ on one side of a boundary number $c$, and not at $q = c$ itself. Find $c$.

**Answer:** 3

**Solution:**
**Step:** This is a p-series with exponent $e = 4 - q$, so it converges exactly when $4 - q > 1$.
**Step:** Subtract $4$ from both sides: $-q > -3$.
**Step:** Multiply both sides by $-1$. Multiplying or dividing an inequality by a negative number reverses its direction, so this gives $q < 3$. The series converges exactly for $q < 3$, and the boundary is $c = 3$.
**Step:** A quick check: at $q = 2$ the exponent is $2$, which converges, and at $q = 4$ the exponent is $0$, so the terms are all $1$ and the series diverges.

---

:: id=convergence-parameters-04 kp=convergence-parameters d=2
? For which values of $q$ does the series $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^{5-2q}}$ converge?

1. $q > 2$
2. $q \le 2$
3. $q < 3$
4. $q > -2$
5. $q < 2$

**Correct:** 5

**Solution:**
**Step:** The series is a p-series with exponent $e = 5 - 2q$. By the p-series test it converges exactly when $5 - 2q > 1$.
**Step:** Subtract $5$ from both sides: $-2q > -4$.
**Step:** Divide both sides by $-2$. Dividing by a negative number reverses the inequality, so $q < 2$.
**Step:** The inequality is strict, because a p-series with exponent exactly $1$ is the harmonic series, which diverges. At $q = 2$ the exponent is exactly $1$, so $q = 2$ is not included, which rules out option 2. Option 1 is what we get by forgetting to reverse the inequality. The answer is option 5.

---

:: id=convergence-parameters-05 kp=convergence-parameters d=2
? The series $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^{(q+3)/2}}$ converges exactly for the values of $q$ on one side of a boundary number $c$, and not at $q = c$ itself. Find $c$.

**Answer:** -1

**Solution:**
**Step:** The exponent of $n$ is $e = \dfrac{q+3}{2}$, so this is a p-series, and it converges exactly when $\dfrac{q+3}{2} > 1$.
**Step:** Multiply both sides by $2$, which is positive: $q + 3 > 2$.
**Step:** Subtract $3$: $q > -1$. The series converges exactly for $q > -1$, so the boundary is $c = -1$.
**Step:** Check: at $q = 0$ the exponent is $\tfrac32 > 1$, so it converges; at $q = -2$ the exponent is $\tfrac12 \le 1$, so it diverges.

---

:: id=convergence-parameters-06 kp=convergence-parameters d=3
? The series $\displaystyle\sum_{n=1}^{\infty} \frac{1}{\sqrt[3]{n^{q}}}$ converges exactly for the values of $q$ on one side of a boundary number $c$, and not at $q = c$ itself. Find $c$.

**Answer:** 3

**Solution:**
**Step:** The p-series test needs the term as one power of $n$ in the denominator. Rewrite the root with the rule $\sqrt[k]{n^{m}} = n^{m/k}$: here $\sqrt[3]{n^{q}} = n^{q/3}$, so the term is $\dfrac{1}{n^{q/3}}$.
**Step:** This is a p-series with exponent $e = \dfrac{q}{3}$, so it converges exactly when $\dfrac q3 > 1$.
**Step:** Multiply both sides by $3$: $q > 3$. The series converges exactly for $q > 3$, so the boundary is $c = 3$.
**Step:** Check: at $q = 6$ the term is $\dfrac{1}{n^{2}}$, which converges, and at $q = 3$ it is $\dfrac{1}{n}$, the harmonic series, which diverges. That is why $q = 3$ itself is not included.

---

:: id=convergence-parameters-07 kp=convergence-parameters d=1
? The series $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^{2p-1}}$ and $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^{8-p}}$ converge together exactly for the values of $p$ with $a < p < b$. Find $a$ and $b$.

**Input:** $a =$
**Answer:** 1

**Input:** $b =$
**Answer:** 7

**Solution:**
**Step:** Both series are p-series, so each one converges exactly when its exponent is greater than $1$. We solve the two conditions separately and then keep the overlap.
**Step:** The first series needs $2p - 1 > 1$. Add $1$ to get $2p > 2$, then divide by $2$: $p > 1$.
**Step:** The second series needs $8 - p > 1$. Subtract $8$ to get $-p > -7$, then multiply by $-1$, which reverses the inequality: $p < 7$.
**Step:** Both must hold, so $p > 1$ and $p < 7$ together give $1 < p < 7$. So $a = 1$ and $b = 7$.

---

:: id=convergence-parameters-08 kp=convergence-parameters d=1
? The series $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^{2p+3}}$ and $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^{6-p}}$ converge together exactly for the values of $p$ with $a < p < b$. Find $a$ and $b$.

**Input:** $a =$
**Answer:** -1

**Input:** $b =$
**Answer:** 5

**Solution:**
**Step:** Both series are p-series, so each converges exactly when its exponent is greater than $1$. Solve the two conditions one at a time.
**Step:** The first needs $2p + 3 > 1$. Subtract $3$ to get $2p > -2$, then divide by $2$: $p > -1$.
**Step:** The second needs $6 - p > 1$. Subtract $6$ to get $-p > -5$, then multiply by $-1$ and reverse the inequality: $p < 5$.
**Step:** The overlap of $p > -1$ and $p < 5$ is $-1 < p < 5$, so $a = -1$ and $b = 5$.

---

:: id=convergence-parameters-09 kp=convergence-parameters d=2
? The series $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^{p+2}}$ and $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^{9-2p}}$ converge together exactly for the values of $p$ with $a < p < b$. Find $a$ and $b$.

**Input:** $a =$
**Answer:** -1

**Input:** $b =$
**Answer:** 4

**Solution:**
**Step:** Both series are p-series, so the exponents must both exceed $1$. We solve each condition and then take the overlap.
**Step:** The first needs $p + 2 > 1$, so $p > -1$.
**Step:** The second needs $9 - 2p > 1$. Subtract $9$: $-2p > -8$. Divide by $-2$ and reverse the inequality: $p < 4$.
**Step:** The overlap of $p > -1$ and $p < 4$ is $-1 < p < 4$, so $a = -1$ and $b = 4$. A check at $p = 0$: the exponents are $2$ and $9$, both above $1$.

---

:: id=convergence-parameters-10 kp=convergence-parameters d=2
? The series $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^{2p}}$ and $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^{p+1}}$ converge together exactly for the values of $p$ on one side of a boundary number $c$, and not at $p = c$ itself. Find $c$. Give an exact fraction.

**Answer:** \frac{1}{2}

**Solution:**
**Step:** Both series are p-series, so each exponent must be greater than $1$. The first needs $2p > 1$, which gives $p > \dfrac12$.
**Step:** The second needs $p + 1 > 1$, which gives $p > 0$.
**Step:** Both conditions must hold. The values with $p > \frac12$ already satisfy $p > 0$, so the overlap is just $p > \dfrac12$. The stricter condition wins.
**Step:** So the boundary is $c = \tfrac12$. Check: at $p = \tfrac14$ the second series converges (exponent $\tfrac54$) but the first does not (exponent $\tfrac12$), so $\tfrac14$ is rightly outside.

---

:: id=convergence-parameters-11 kp=convergence-parameters d=3
? The series $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^{3p-1}}$ and $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^{p+4}}$ converge together exactly for the values of $p$ on one side of a boundary number $c$, and not at $p = c$ itself. Find $c$. Give an exact fraction.

**Answer:** \frac{2}{3}

**Solution:**
**Step:** Both series are p-series, so each exponent must be greater than $1$. We solve the two inequalities and compare.
**Step:** The first needs $3p - 1 > 1$. Add $1$ to get $3p > 2$, then divide by $3$: $p > \dfrac23$.
**Step:** The second needs $p + 4 > 1$. Subtract $4$: $p > -3$.
**Step:** Both must hold. Any $p > \frac23$ is automatically greater than $-3$, so the overlap is $p > \dfrac23$.
**Step:** The boundary is $c = \tfrac23$. Check at $p = 1$: the exponents are $2$ and $5$, both above $1$. At $p = 0$ the first exponent is $-1$, so the first series diverges.

---

:: id=convergence-parameters-12 kp=convergence-parameters d=3
? For which values of $p$ do both $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^{4p-3}}$ and $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^{8-2p}}$ converge?

1. $p < 1$ or $p > \tfrac72$
2. $1 \le p \le \tfrac72$
3. $\tfrac34 < p < 4$
4. $1 < p < \tfrac72$
5. $p > 1$

**Correct:** 4

**Solution:**
**Step:** Both series are p-series, so each exponent must be greater than $1$. The first needs $4p - 3 > 1$, so $4p > 4$ and $p > 1$.
**Step:** The second needs $8 - 2p > 1$, so $-2p > -7$. Dividing by $-2$ reverses the inequality: $p < \dfrac72$.
**Step:** Both must hold, so the overlap is $1 < p < \tfrac72$, which is option 4.
**Step:** Option 3 comes from using the exponent condition "greater than $0$" instead of "greater than $1$". Option 2 includes the endpoints, but at $p = 1$ the first series has exponent $1$ (the harmonic series, which diverges). Option 5 forgets the second series, and option 1 is the set where both fail.

---

:: id=convergence-parameters-13 kp=convergence-parameters d=4
? The series $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^{(p+1)/2}}$ and $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^{10-3p}}$ converge together exactly for the values of $p$ with $a < p < b$. Find $a$ and $b$.

**Input:** $a =$
**Answer:** 1

**Input:** $b =$
**Answer:** 3

**Solution:**
**Step:** Both are p-series, so each exponent must be greater than $1$. The first exponent is a fraction, $\dfrac{p+1}{2}$, so multiply the inequality $\dfrac{p+1}{2} > 1$ by $2$, which is positive: $p + 1 > 2$, so $p > 1$.
**Step:** The second needs $10 - 3p > 1$. Subtract $10$ to get $-3p > -9$, then divide by $-3$ and reverse the inequality: $p < 3$.
**Step:** Keep the overlap of $p > 1$ and $p < 3$: the series converge together exactly for $1 < p < 3$, so $a = 1$ and $b = 3$.
**Step:** Check at $p = 2$: the exponents are $\tfrac32$ and $4$, both above $1$. At $p = 1$ the first exponent is exactly $1$ (harmonic series), so $p = 1$ is rightly excluded.

---

:: id=convergence-parameters-14 kp=convergence-parameters d=4
? For which values of $p$ do both $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^{p-2}}$ and $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^{3-p}}$ converge?

1. $p > 3$
2. $p < 2$
3. $2 < p < 3$
4. Both series converge for every value of $p$
5. No value of $p$ makes both series converge

**Correct:** 5

**Solution:**
**Step:** Both series are p-series, so each exponent must be greater than $1$. The first needs $p - 2 > 1$, which gives $p > 3$.
**Step:** The second needs $3 - p > 1$. Subtract $3$ to get $-p > -2$, then multiply by $-1$ and reverse the inequality: $p < 2$.
**Step:** Both must hold, so we need $p > 3$ and $p < 2$ at once. A number cannot be above $3$ and below $2$ at the same time, so the overlap is empty.
**Step:** The answer is option 5. Each series alone converges for some values (options 1 and 2 are the two separate solution sets), but they never converge together. Option 3 is the interval between the two bounds, which is where both series diverge.

---

:: id=convergence-parameters-15 kp=convergence-parameters d=1
? The series $\displaystyle\sum_{n=1}^{\infty} 4\left(\frac{p}{5}\right)^{n}$ and $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^{3p}}$ converge together exactly for the values of $p$ with $a < p < b$. Find $a$ and $b$. Give exact fractions where needed.

**Input:** $a =$
**Answer:** \frac{1}{3}

**Input:** $b =$
**Answer:** 5

**Solution:**
**Step:** The first series is geometric with ratio $r = \dfrac p5$ (the factor $4$ in front does not matter), so it converges exactly when $\left|\dfrac p5\right| < 1$. Multiply by $5$ to get $|p| < 5$, which means $-5 < p < 5$.
**Step:** The second series is a p-series with exponent $3p$, so it converges exactly when $3p > 1$, that is $p > \dfrac13$.
**Step:** Both must hold. The overlap of $-5 < p < 5$ and $p > \frac13$ starts at the larger lower bound, $\frac13$, and ends at the upper bound $5$: $\frac13 < p < 5$. So $a = \tfrac13$ and $b = 5$.

---

:: id=convergence-parameters-16 kp=convergence-parameters d=2
? The series $\displaystyle\sum_{n=1}^{\infty} \left(\frac{p}{7}\right)^{n}$ and $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^{p+1}}$ converge together exactly for the values of $p$ with $a < p < b$. Find $a$ and $b$.

**Input:** $a =$
**Answer:** 0

**Input:** $b =$
**Answer:** 7

**Solution:**
**Step:** The first series is geometric with ratio $r = \dfrac p7$, so it converges exactly when $\left|\dfrac p7\right| < 1$. Multiply by $7$: $|p| < 7$, so $-7 < p < 7$.
**Step:** The second series is a p-series with exponent $p + 1$, so it converges exactly when $p + 1 > 1$, that is $p > 0$.
**Step:** The overlap of $-7 < p < 7$ and $p > 0$ is $0 < p < 7$, so $a = 0$ and $b = 7$.
**Step:** Check at $p = 3$: the ratio is $\tfrac37$ and the exponent is $4$, so both converge. At $p = -3$ the ratio is fine, but the exponent is $-2$, so the p-series diverges.

---

:: id=convergence-parameters-17 kp=convergence-parameters d=3
? For what values of $p$ do both $\displaystyle\sum_{n=1}^{\infty} \left(\frac{p}{2}\right)^{n}$ and $\displaystyle\sum_{n=1}^{\infty} \left(\frac{2}{n}\right)^{p}$ converge?

1. $-2 < p < 2$
2. $p > 1$
3. $1 < p < 2$
4. $0 < p < 2$
5. $1 \le p < 2$

**Correct:** 3

**Solution:**
**Step:** The first series is geometric with ratio $\dfrac p2$, so it converges when $\left|\dfrac p2\right| < 1$, that is $|p| < 2$ and $-2 < p < 2$.
**Step:** For the second series, split the power: $\left(\dfrac2n\right)^{p} = 2^{p}\cdot\dfrac{1}{n^{p}}$. The factor $2^{p}$ does not depend on $n$, so this is a constant times a p-series with exponent $p$. It converges exactly when $p > 1$.
**Step:** Both must hold, so we overlap $-2 < p < 2$ with $p > 1$: the result is $1 < p < 2$, which is option 3.
**Step:** The endpoint $p = 1$ is excluded because the p-series is then the harmonic series. Option 5 includes it, option 1 forgets the p-series, and option 2 forgets the geometric series.

---

:: id=convergence-parameters-18 kp=convergence-parameters d=3
? The series $\displaystyle\sum_{n=1}^{\infty} (3p)^{n}$ and $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^{4p}}$ converge together exactly for the values of $p$ with $a < p < b$. Find $a$ and $b$. Give exact fractions.

**Input:** $a =$
**Answer:** \frac{1}{4}

**Input:** $b =$
**Answer:** \frac{1}{3}

**Solution:**
**Step:** The first series is geometric with ratio $r = 3p$, so it converges exactly when $|3p| < 1$. Divide by $3$: $|p| < \dfrac13$, so $-\dfrac13 < p < \dfrac13$.
**Step:** The second series is a p-series with exponent $4p$, so it converges exactly when $4p > 1$, that is $p > \dfrac14$.
**Step:** Keep the overlap of $-\frac13 < p < \frac13$ and $p > \frac14$. The lower bound is the larger of $-\frac13$ and $\frac14$, which is $\frac14$, and the upper bound is $\frac13$. So $\frac14 < p < \frac13$.
**Step:** The interval is narrow but not empty, since $\frac14 < \frac13$. Check at $p = 0.3$: the ratio is $0.9$ (below $1$) and the exponent is $1.2$ (above $1$), so both converge. So $a = \tfrac14$ and $b = \tfrac13$.

---

:: id=convergence-parameters-19 kp=convergence-parameters d=4
? The series $\displaystyle\sum_{n=1}^{\infty} \left(\frac{p-1}{2}\right)^{n}$ and $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^{2p-3}}$ converge together exactly for the values of $p$ with $a < p < b$. Find $a$ and $b$.

**Input:** $a =$
**Answer:** 2

**Input:** $b =$
**Answer:** 3

**Solution:**
**Step:** The first series is geometric with ratio $r = \dfrac{p-1}{2}$, so it converges exactly when $\left|\dfrac{p-1}{2}\right| < 1$. Multiply by $2$: $|p - 1| < 2$, which means $-2 < p - 1 < 2$. Adding $1$ to every part gives $-1 < p < 3$.
**Step:** The second series is a p-series with exponent $2p - 3$, so it converges exactly when $2p - 3 > 1$. Add $3$: $2p > 4$, so $p > 2$.
**Step:** Keep the overlap of $-1 < p < 3$ and $p > 2$. The lower bound is the larger of $-1$ and $2$, which is $2$, and the upper bound is $3$: $2 < p < 3$.
**Step:** Check at $p = 2.5$: the ratio is $0.75$ and the exponent is $2$, so both converge. At $p = 1$ the ratio is $0$ but the exponent is $-1$, so the p-series diverges. So $a = 2$ and $b = 3$.

---

:: id=convergence-parameters-20 kp=convergence-parameters d=5
? The series $\displaystyle\sum_{n=1}^{\infty} \left(\frac{2}{p}\right)^{n}$ and $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^{p-1}}$ converge together exactly for the values of $p$ on one side of a boundary number $c$, and not at $p = c$ itself. Find $c$.

**Answer:** 2

**Solution:**
**Step:** The first series is geometric with ratio $r = \dfrac2p$, so it converges exactly when $\left|\dfrac2p\right| < 1$. Since $\left|\dfrac2p\right| = \dfrac{2}{|p|}$, the condition is $\dfrac{2}{|p|} < 1$. Multiply by $|p|$, which is positive, to get $2 < |p|$.
**Step:** The inequality $|p| > 2$ means $p > 2$ or $p < -2$. This time the geometric series converges for the values far from $0$, because $p$ sits in the denominator of the ratio.
**Step:** The second series is a p-series with exponent $p - 1$, so it converges exactly when $p - 1 > 1$, that is $p > 2$.
**Step:** Overlap the two conditions. The set "$p > 2$ or $p < -2$" overlaps with $p > 2$ in exactly $p > 2$, because every $p < -2$ fails the p-series condition.
**Step:** The boundary is $c = 2$. Check at $p = 3$: the ratio is $\tfrac23$ and the exponent is $2$, so both converge. At $p = -3$ the ratio is $-\tfrac23$, which is fine, but the exponent is $-4$, so the p-series diverges.

---

:: id=convergence-parameters-21 kp=convergence-parameters d=2
? The series $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n+1}}{n^{3p+2}}$ and $\displaystyle\sum_{n=1}^{\infty} p^{\,2n}$ converge together exactly for the values of $p$ with $a < p < b$. Find $a$ and $b$. Give exact fractions where needed.

**Input:** $a =$
**Answer:** -\frac{2}{3}

**Input:** $b =$
**Answer:** 1

**Solution:**
**Step:** The first series is an alternating p-series with exponent $3p + 2$. It converges exactly when the exponent is greater than $0$: $3p + 2 > 0$, so $3p > -2$ and $p > -\dfrac23$.
**Step:** For the second series, rewrite $p^{2n} = \left(p^{2}\right)^{n}$. It is geometric with ratio $r = p^{2}$, so it converges exactly when $p^{2} < 1$, that is $|p| < 1$ and $-1 < p < 1$.
**Step:** The overlap of $p > -\frac23$ and $-1 < p < 1$ starts at the larger lower bound, $-\frac23$, and ends at $1$: $-\frac23 < p < 1$.
**Step:** So $a = -\tfrac23$ and $b = 1$. Check at $p = 0$: the exponent is $2 > 0$ and the ratio is $0$, so both converge.

---

:: id=convergence-parameters-22 kp=convergence-parameters d=3
? For which values of $p$ do both $\displaystyle\sum_{n=1}^{\infty} \left(\frac{p}{3}\right)^{n}$ and $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n}}{n^{4-p}}$ converge?

1. $-3 < p < 4$
2. $p < 4$
3. $0 < p < 3$
4. $-4 < p < 3$
5. $-3 < p < 3$

**Correct:** 5

**Solution:**
**Step:** The first series is geometric with ratio $\dfrac p3$, so it converges when $\left|\dfrac p3\right| < 1$, that is $|p| < 3$ and $-3 < p < 3$.
**Step:** The second series is an alternating p-series with exponent $4 - p$. It converges exactly when the exponent is greater than $0$: $4 - p > 0$, so $p < 4$.
**Step:** Both must hold, so we overlap $-3 < p < 3$ with $p < 4$. The upper bound is the smaller of $3$ and $4$, which is $3$, so the overlap is $-3 < p < 3$.
**Step:** The alternating condition is the weaker one here: it adds nothing beyond what the geometric series already requires. Option 1 uses the wrong upper bound, and option 2 forgets the geometric series. The answer is option 5.

---

:: id=convergence-parameters-23 kp=convergence-parameters d=4
? The series $\displaystyle\sum_{n=1}^{\infty} \left(\frac{3}{p}\right)^{n}$ and $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n}}{n^{p-5}}$ converge together exactly for the values of $p$ on one side of a boundary number $c$, and not at $p = c$ itself. Find $c$.

**Answer:** 5

**Solution:**
**Step:** The first series is geometric with ratio $\dfrac3p$, so it converges exactly when $\left|\dfrac3p\right| < 1$, that is $\dfrac{3}{|p|} < 1$. Multiply by $|p| > 0$ to get $|p| > 3$, which means $p > 3$ or $p < -3$.
**Step:** The second series is an alternating p-series with exponent $p - 5$. It converges exactly when the exponent is greater than $0$: $p - 5 > 0$, so $p > 5$.
**Step:** Overlap the conditions. The values $p < -3$ fail the second condition, and the values with $3 < p \le 5$ fail it too. What remains is $p > 5$.
**Step:** The boundary is $c = 5$. Check at $p = 6$: the ratio is $\tfrac12$ and the exponent is $1 > 0$, so both converge. At $p = 4$ the ratio is $\tfrac34$ but the exponent is $-1$, so the terms grow and the alternating series diverges.

---

:: id=convergence-parameters-24 kp=convergence-parameters d=5
? The series $\displaystyle\sum_{n=1}^{\infty} \left(\frac{-6}{p}\right)^{n}$ and $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n+1}}{n^{3p-12}}$ converge together exactly for the values of $p$ on one side of a boundary number $c$, and not at $p = c$ itself. Find $c$.

**Answer:** 6

**Solution:**
**Step:** The first series is geometric with ratio $\dfrac{-6}{p}$. It converges exactly when $\left|\dfrac{-6}{p}\right| < 1$. The absolute value removes the minus sign: $\dfrac{6}{|p|} < 1$, and multiplying by $|p| > 0$ gives $|p| > 6$. So $p > 6$ or $p < -6$.
**Step:** The second series is an alternating p-series with exponent $3p - 12$. It converges exactly when the exponent is greater than $0$: $3p - 12 > 0$, so $3p > 12$ and $p > 4$.
**Step:** Overlap the two conditions. The set "$p > 6$ or $p < -6$" meets $p > 4$ only in $p > 6$, because every $p < -6$ is far below $4$.
**Step:** The boundary is $c = 6$. The condition $p > 4$ from the alternating series turns out to be weaker than the one from the geometric series, so it adds nothing.
**Step:** Check at $p = 8$: the ratio is $-\tfrac34$ and the exponent is $12 > 0$, so both converge. At $p = 5$ the exponent is $3 > 0$ but the ratio is $-\tfrac65$ with size above $1$, so the geometric series diverges.

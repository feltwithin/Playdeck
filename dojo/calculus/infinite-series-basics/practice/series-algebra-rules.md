:: id=series-algebra-rules-01 kp=series-algebra-rules d=1
? Given $\displaystyle\sum_{n=1}^{\infty} a_n = 6$, find $\displaystyle\sum_{n=1}^{\infty} 4a_n$.

**Answer:** 24

**Solution:**
**Step:** The series $\sum a_n$ is given to converge to $6$, so the constant-multiple rule applies.
**Step:** That rule says $\displaystyle\sum_{n=1}^{\infty} 4a_n = 4\sum_{n=1}^{\infty} a_n$, because a fixed factor can be pulled out of every term.
**Step:** Substitute the known value: $4 \cdot 6 = 24$. So the new series converges to $24$.

---

:: id=series-algebra-rules-02 kp=series-algebra-rules d=1
? Given $\displaystyle\sum_{n=1}^{\infty} a_n = 4$ and $\displaystyle\sum_{n=1}^{\infty} b_n = 7$, find $\displaystyle\sum_{n=1}^{\infty} (a_n + b_n)$.

**Answer:** 11

**Solution:**
**Step:** Both series are given as convergent, so the sum rule for series is available.
**Step:** The rule says $\displaystyle\sum (a_n + b_n) = \sum a_n + \sum b_n$; the combined series converges and its value is the sum of the two values.
**Step:** Substitute: $4 + 7 = 11$. So the combined series converges to $11$.

---

:: id=series-algebra-rules-03 kp=series-algebra-rules d=1
? Suppose $\displaystyle\sum_{n=1}^{\infty} a_n$ converges, what happens to $\displaystyle\sum_{n=50}^{\infty} a_n$?

1. It diverges
2. It converges
3. It converges only if $a_n \to 0$
4. Cannot be decided
5. It converges to the same value

**Correct:** 2

**Solution:**
**Step:** Compare the two series: the tail $\sum_{n=50}^{\infty} a_n$ is the original series with the finite block $a_1 + \cdots + a_{49}$ removed.
**Step:** For any $N \ge 50$, $\sum_{n=50}^{N} a_n = \sum_{n=1}^{N} a_n - (a_1 + \cdots + a_{49})$, that is, the original partial sum minus a fixed number.
**Step:** As $N \to \infty$ the original partial sums approach a finite limit, and subtracting a fixed number keeps the result finite.
**Step:** So the tail converges too. Its value changes (it is smaller than the original sum), but convergence does not.

---

:: id=series-algebra-rules-04 kp=series-algebra-rules d=2
? Given $\displaystyle\sum_{n=1}^{\infty} a_n = 10$ and $\displaystyle\sum_{n=1}^{\infty} b_n = 3$, find $\displaystyle\sum_{n=1}^{\infty} (a_n - 2b_n)$.

**Answer:** 4

**Solution:**
**Step:** Both series converge, so we may apply the rules term by term rather than summing anything explicitly.
**Step:** Pull the constant out of the second piece: $\sum (a_n - 2b_n) = \sum a_n - 2\sum b_n$.
**Step:** Substitute the given values: $10 - 2(3) = 10 - 6 = 4$.
**Step:** So the combined series converges to $4$.

---

:: id=series-algebra-rules-06 kp=series-algebra-rules d=2
? $\displaystyle\sum_{n=1}^{\infty} a_n$ converges and $\displaystyle\sum_{n=1}^{\infty} b_n$ diverges. What is true of $\displaystyle\sum_{n=1}^{\infty} (a_n + b_n)$?

1. It converges
2. It diverges
3. It converges to $0$
4. It could converge or diverge
5. It converges only if $b_n \to 0$

**Correct:** 2

**Solution:**
**Step:** Argue by contradiction. Suppose the combined series $\sum (a_n + b_n)$ converged to some value.
**Step:** The series $\sum a_n$ converges by hypothesis, so its limit is a genuine number.
**Step:** Subtract: $\sum b_n = \sum (a_n + b_n) - \sum a_n$. A difference of two convergent series converges, so $\sum b_n$ would converge.
**Step:** But $\sum b_n$ is given as divergent. The contradiction shows the combined series cannot converge, so it **diverges**.

---

:: id=series-algebra-rules-07 kp=series-algebra-rules d=2
? Given $\displaystyle\sum_{n=1}^{\infty} \dfrac{1}{2^n} = 1$ and $\displaystyle\sum_{n=1}^{\infty} \dfrac{1}{3^n} = \dfrac12$, find $\displaystyle\sum_{n=1}^{\infty} \left(\dfrac{4}{2^n} + \dfrac{6}{3^n}\right)$.

**Answer:** 7

**Solution:**
**Step:** Both given series converge, so the sum and constant-multiple rules apply.
**Step:** Split the combined series into its two families of terms: $\sum\left(\frac{4}{2^n} + \frac{6}{3^n}\right) = 4\sum\frac{1}{2^n} + 6\sum\frac{1}{3^n}$.
**Step:** Substitute the two known sums: $4(1) + 6\left(\frac12\right)$.
**Step:** Compute: $4 + 3 = 7$. So the combined series converges to $7$.

---

:: id=series-algebra-rules-08 kp=series-algebra-rules d=3
? Suppose $\displaystyle\sum_{n=1}^{\infty} a_n$ and $\displaystyle\sum_{n=1}^{\infty} b_n$ both converge, which statements are true?

I. $\displaystyle\sum_{n=1}^{\infty} a_n + \sum_{n=1}^{\infty} b_n$ converges.

II. $\displaystyle\sum_{n=20}^{\infty} a_n$ converges.

III. $\displaystyle 10^{20}\sum_{n=1}^{\infty} b_n$ diverges.

1. I and II only
2. II and III only
3. I, II and III
4. I only
5. III only

**Correct:** 1

**Solution:**
**Step:** Statement I. Adding two convergent series converges, so I is **true**.
**Step:** Statement II. Removing the first $19$ terms is a finite change, which never affects convergence, so $\sum_{n=20}^{\infty} a_n$ converges and II is **true**.
**Step:** Statement III. Multiplying a convergent series by a constant leaves it convergent for every constant; the factor $10^{20}$ is just a large number, so the series converges, not diverges. III is **false**.
**Step:** Combining the verdicts, only I and II are true, so the answer is **I and II only**.

---

:: id=series-algebra-rules-09 kp=series-algebra-rules d=3
? Suppose $\displaystyle\sum_{n=1}^{\infty} a_n$ and $\displaystyle\sum_{n=1}^{\infty} b_n$ both converge, which statements are true?

I. $\displaystyle\sum_{n=12}^{\infty} a_n$ diverges.

II. $\displaystyle 3\sum_{n=1}^{\infty} b_n$ diverges.

III. $\displaystyle\sum_{n=12}^{\infty} a_n + 3\sum_{n=1}^{\infty} b_n$ converges.

1. I and III only
2. III only
3. I and II only
4. II only
5. I only

**Correct:** 2

**Solution:**
**Step:** Statement I. The tail $\sum_{n=12}^{\infty} a_n$ differs from the convergent series $\sum a_n$ by a finite block, so it converges. I is **false**.
**Step:** Statement II. Scaling a convergent series by $3$ gives a convergent series, so $3\sum b_n$ converges. II is **false**.
**Step:** Statement III. Both pieces in III are convergent — the finite tail of $\sum a_n$ and the multiple of $\sum b_n$ — and a sum of convergent series converges. III is **true**.
**Step:** Only statement III is true, so the answer is **III only**.

---

:: id=series-algebra-rules-12 kp=series-algebra-rules d=3
? Suppose $\displaystyle\sum_{n=1}^{\infty} a_n$ converges and $\displaystyle\sum_{n=1}^{\infty} b_n$ diverges, which statements are true?

I. $\displaystyle\sum_{n=12}^{\infty} b_n$ converges.

II. $\displaystyle\sum_{n=1}^{\infty} (a_n + b_n)$ converges.

III. $\displaystyle\sum_{n=1}^{\infty} a_n + \sum_{n=1}^{12} b_n$ converges.

1. I only
2. II only
3. III only
4. I, II and III
5. II and III only

**Correct:** 3

**Solution:**
**Step:** Statement I. The tail $\sum_{n=12}^{\infty} b_n$ is the divergent series $\sum b_n$ with a finite block removed, which never repairs divergence. I is **false**.
**Step:** Statement II. Convergent plus divergent is always divergent, so $\sum (a_n + b_n)$ diverges. II is **false**.
**Step:** Statement III. The symbol $\sum_{n=1}^{12} b_n$ means $b_1 + b_2 + \cdots + b_{12}$, a finite sum whose value is some number. Adding that number to the convergent series $\sum a_n$ shifts its value without changing convergence. III is **true**.
**Step:** Only statement III is true, so the answer is **III only**.

---

:: id=series-algebra-rules-15 kp=series-algebra-rules d=4
? Suppose $\displaystyle\sum_{n=1}^{\infty} a_n$ diverges. Find the value of $K$ for which $\displaystyle\sum_{n=1}^{\infty} (K - 5)a_n$ converges.

**Answer:** 5

**Solution:**
**Step:** The rule for a divergent series: multiplying every term by a constant $c$ gives a divergent series whenever $c \ne 0$.
**Step:** So the only hope for convergence is the single value of $K$ that makes the multiplier zero.
**Step:** Set the multiplier to zero: $K - 5 = 0$, so $K = 5$.
**Step:** Check that case: with $K = 5$ every term is $0 \cdot a_n = 0$, so the series is $0 + 0 + \cdots$, which converges to $0$. Thus $K = 5$ works, and no other value does.

---

:: id=series-algebra-rules-17 kp=series-algebra-rules d=1
? Given $\displaystyle\sum_{n=1}^{\infty} a_n = 5$, find $\displaystyle\sum_{n=1}^{\infty} 3a_n$.

**Answer:** 15

**Solution:**
**Step:** The series $\sum a_n$ converges to $5$, so the constant-multiple rule applies.
**Step:** Pull the constant $3$ out of every term: $\sum 3a_n = 3\sum a_n$.
**Step:** Substitute the value: $3 \cdot 5 = 15$. So the new series converges to $15$.

---

:: id=series-algebra-rules-18 kp=series-algebra-rules d=2
? Given $\displaystyle\sum_{n=1}^{\infty} a_n = -1$ and $\displaystyle\sum_{n=1}^{\infty} b_n = 4$, find $\displaystyle\sum_{n=1}^{\infty} (2a_n + 5b_n)$.

**Answer:** 18

**Solution:**
**Step:** Both given series converge, so the sum and constant-multiple rules apply to the combination.
**Step:** Separate the two families of terms and pull each constant outside its summation: $\sum (2a_n + 5b_n) = 2\sum a_n + 5\sum b_n$.
**Step:** Substitute the two known sums: $2(-1) + 5(4) = -2 + 20$.
**Step:** Add the pieces: $-2 + 20 = 18$, so the combined series converges to $18$.

---

:: id=series-algebra-rules-19 kp=series-algebra-rules d=1
? Suppose $\displaystyle\sum_{n=1}^{\infty} a_n$ diverges, which statement about $\displaystyle\sum_{n=200}^{\infty} a_n$ is true?

1. Cannot be decided
2. Always diverges
3. Converges only when $|a_n| < 1$ for $n \ge 200$
4. Always converges
5. Converges only when $|a_n| > 1$ for $n \ge 200$

**Correct:** 2

**Solution:**
**Step:** Compare the tail with the original: for $N \ge 200$, $\sum_{n=1}^{N} a_n = (a_1 + \cdots + a_{199}) + \sum_{n=200}^{N} a_n$.
**Step:** The first bracket is a fixed number. If the tail partial sums had a finite limit, adding that fixed number would give a finite limit for the original partial sums.
**Step:** But the original series diverges, so its partial sums do not have a finite limit. Therefore the tail partial sums cannot have one either.
**Step:** So the tail always diverges, whatever the terms after $n = 200$ look like.

---

:: id=series-algebra-rules-20 kp=series-algebra-rules d=2
? Suppose $\displaystyle\sum_{n=1}^{\infty} a_n$ converges, which statements about $\displaystyle\sum_{n=k}^{\infty} a_n$ (where $k$ is a positive integer) are true?

I. It converges for every $k$ with $10 < k < 100$.

II. It is divergent for every $k \ge 100$.

III. It is divergent for every $k$ with $1 < k < 100$.

1. I only
2. I and II only
3. III only
4. I, II and III
5. II only

**Correct:** 1

**Solution:**
**Step:** The tail $\sum_{n=k}^{\infty} a_n$ is the original convergent series with the finite block $a_1 + \cdots + a_{k-1}$ removed.
**Step:** Removing finitely many terms never changes convergence, whatever the value of $k$ is.
**Step:** So the tail converges for every positive integer $k$. That makes statement I true and both statements II and III (which claim divergence for some $k$) false.
**Step:** The answer is therefore **I only**.

---

:: id=series-algebra-rules-21 kp=series-algebra-rules d=2
? Suppose $\displaystyle\sum_{n=1}^{\infty} a_n$ diverges, which statements about $\displaystyle\sum_{n=k}^{\infty} a_n$ (where $k$ is a positive integer) are true?

I. It converges for every $k > 10$.

II. It converges for every $k > 10^{100}$.

III. It is divergent for every $k$.

1. I only
2. I, II and III
3. III only
4. II only
5. I and II only

**Correct:** 3

**Solution:**
**Step:** The tail $\sum_{n=k}^{\infty} a_n$ is the divergent series $\sum a_n$ with the finite block $a_1 + \cdots + a_{k-1}$ removed.
**Step:** A finite block can never repair divergence: if the tail converged, adding the finite block back would make the original series converge, a contradiction.
**Step:** This holds for every positive integer $k$, however large; starting late does not help.
**Step:** So the tail diverges for all $k$, making III true and I, II false. The answer is **III only**.

---

:: id=series-algebra-rules-22 kp=series-algebra-rules d=2
? Suppose $\displaystyle\sum_{n=1}^{\infty} a_n$ converges, for which real $K$ does $\displaystyle\sum_{n=1}^{\infty} (K-2)a_n$ converge?

1. Every real $K$ works
2. $K \ne 2$
3. $K > 2$
4. $K < 2$
5. $|K - 2| < 1$

**Correct:** 1

**Solution:**
**Step:** The rule for a convergent series: multiplying every term by any real constant gives a convergent series, with sum scaled by that constant.
**Step:** Here the constant is $K - 2$, a real number for every value of $K$; such a product is always defined.
**Step:** So the series $\sum (K-2)a_n$ converges for every real $K$.
**Step:** Therefore the answer is **the series converges for every $K$**. (Only when the multiplier itself can be undefined, such as $\frac{1}{K}$, do some $K$ drop out.)

---

:: id=series-algebra-rules-23 kp=series-algebra-rules d=3
? Suppose $\displaystyle\sum_{n=1}^{\infty} a_n$ converges, for which real $K$ does $\displaystyle\sum_{n=1}^{\infty} \frac{1}{K}\,a_n$ converge?

1. $K \ne 0$
2. Every real $K$ works
3. $K > 0$
4. $0 < K < 1$
5. $K < 1$

**Correct:** 1

**Solution:**
**Step:** The convergence of $\sum a_n$ guarantees that any constant multiple $\sum c\,a_n$ converges, so long as $c$ is a real number.
**Step:** Here $c = \frac1K$. This is undefined when $K = 0$, because division by zero has no value.
**Step:** For every $K \ne 0$, the constant $\frac1K$ is a genuine real number and the scaled series converges.
**Step:** So the series converges for every $K \ne 0$ and the value $K = 0$ is the only one excluded.

---

:: id=series-algebra-rules-24 kp=series-algebra-rules d=3
? Suppose $\displaystyle\sum_{n=1}^{\infty} a_n$ diverges, for which real $K$ is $\displaystyle\sum_{n=1}^{\infty} (K-3)a_n$ divergent?

1. $K \ne 3$
2. $K < 3$
3. $K > 3$
4. Diverges for every $K$
5. $K = 3$

**Correct:** 1

**Solution:**
**Step:** The rule for a divergent series: scaling by a constant $c$ keeps it divergent whenever $c \ne 0$.
**Step:** Here the constant is $c = K - 3$. For $K \ne 3$ we have $c \ne 0$, so the scaled series diverges.
**Step:** At $K = 3$ the constant is $0$, every term is $0 \cdot a_n = 0$, and the series becomes $0 + 0 + \cdots$, which converges to $0$.
**Step:** So the series is divergent for exactly the values $K \ne 3$, and $K = 3$ is the one value that rescues it.

---

:: id=series-algebra-rules-25 kp=series-algebra-rules d=4
? Suppose $\displaystyle\sum_{n=1}^{\infty} a_n$ converges and $\displaystyle\sum_{n=1}^{\infty} b_n$ diverges, which statements are true?

I. $\displaystyle\sum_{n=1}^{\infty} (a_n - b_n)$ diverges.

II. $\displaystyle 5\sum_{n=1}^{\infty} a_n + \sum_{n=1}^{40} b_n$ converges.

III. $\displaystyle\sum_{n=10}^{\infty} (a_n + b_n)$ converges.

1. I and II only
2. I only
3. II and III only
4. I, II and III
5. III only

**Correct:** 1

**Solution:**
**Step:** Statement I. Suppose $\sum (a_n - b_n)$ converged. Then $\sum b_n = \sum a_n - \sum (a_n - b_n)$ would be a difference of two convergent series, so it would converge, contradicting the hypothesis. So the combined series diverges and I is **true**.
**Step:** Statement II. The first piece, $5\sum a_n$, is a constant multiple of a convergent series, so it is a number. The second piece, $\sum_{n=1}^{40} b_n$, is a finite sum of forty numbers, so it is also just a number. A number plus a number is finite, so II is **true**.
**Step:** Statement III. By the same argument as in I, $\sum_{n=1}^{\infty} (a_n + b_n)$ diverges, because convergent plus divergent is divergent. Dropping the first nine terms is a finite change and cannot repair a divergence, so the tail starting at $n = 10$ still diverges. III is **false**.
**Step:** Combining the verdicts, I and II are true and III is false, so the answer is **I and II only**.

---

:: id=series-algebra-rules-26 kp=series-algebra-rules d=4
? Suppose $\displaystyle\sum_{n=1}^{\infty} a_n$ converges, for which real $K$ does $\dfrac{1}{K^2-4}\displaystyle\sum_{n=1}^{\infty} a_n$ converge?

1. $K \ne 2$ and $K \ne -2$
2. Every real $K$ works
3. $K > 2$
4. $K \ne 2$
5. $-2 < K < 2$

**Correct:** 1

**Solution:**
**Step:** Multiplying a convergent series by a real constant always gives a convergent series, so the only question is when the multiplier $\frac{1}{K^2-4}$ is a genuine real number.
**Step:** A fraction is defined exactly when its denominator is not $0$, so we need $K^2 - 4 \ne 0$.
**Step:** Solve the forbidden case: $K^2 - 4 = 0$ gives $K^2 = 4$, so $K = 2$ or $K = -2$. Both values must be excluded.
**Step:** For every other real $K$ the multiplier is a real number and the series converges, so the answer is $K \ne 2$ and $K \ne -2$. Excluding only one of the two roots would be a mistake, since the square makes both bad.

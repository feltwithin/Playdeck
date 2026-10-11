:: id=geometric-series-convergence-01 kp=geometric-series-convergence d=1
? What is true of the series $\displaystyle\sum_{n=1}^{\infty} 6\,(0.2)^{3n}$?

1. It converges, because $|r| = 0.008 < 1$
2. It diverges, because $|r| = 0.008 < 1$
3. It diverges, because the terms never reach $0$
4. It converges, because the first term is positive
5. It is inconclusive

**Correct:** 1

**Solution:**
**Step:** Decide convergence by finding the common ratio; only the size of $r$ matters.
**Step:** Two neighbouring terms differ by a factor of $0.2^{3} = 0.008$: the exponent $3n$ steps up by $3$ each time, multiplying by $0.2$ three times. So $r = 0.008$.
**Step:** Compare with $1$: $|r| = 0.008 < 1$, so the terms shrink quickly and the partial sums settle.
**Step:** Conclude: the series **converges** (with sum $\dfrac{a_1}{1-0.008}$). The verdict and its reason agree: a ratio of size below $1$ is exactly the convergence condition.

---

:: id=geometric-series-convergence-02 kp=geometric-series-convergence d=1
? What is true of the series $\displaystyle\sum_{n=1}^{\infty} 9\,(5)^{n}$?

1. It converges, because $|r| = 5 \ge 1$
2. It diverges, because $|r| = 5 \ge 1$
3. It converges, because the first term is positive
4. It is inconclusive
5. It diverges, because $9 > 1$

**Correct:** 2

**Solution:**
**Step:** Find the common ratio: the terms are $9 \cdot 5^{n}$, so going from one term to the next multiplies by $5$. Thus $r = 5$.
**Step:** Compare with $1$: $|r| = 5 \ge 1$, so the terms do not shrink.
**Step:** Indeed the partial sums are $S_n = 45\dfrac{1-5^{\,n}}{1-5} = \dfrac{45(5^{\,n}-1)}{4}$, which grows without bound because $5^{\,n} \to \infty$.
**Step:** The partial sums have no finite limit, so the series **diverges**. The right answer must give both the verdict (diverges) and the real reason ($|r| \ge 1$), not a reason like the size of the first term.

---

:: id=geometric-series-convergence-03 kp=geometric-series-convergence d=1
? What is true of the series $\displaystyle\sum_{n=0}^{\infty} 2^{\,n}$?

1. It converges, because $|r| = 2 \ge 1$
2. It converges, because the index starts at $0$
3. It is inconclusive, because $|r| = 1$
4. It diverges, because $|r| = 2 \ge 1$
5. It converges, because each term is bigger than the last

**Correct:** 4

**Solution:**
**Step:** Identify the ratio. The term $2^{\,n}$ doubles whenever $n$ steps up by $1$, so $r = 2$.
**Step:** Compare the size of $r$ with $1$: $|r| = 2 \ge 1$, so the terms do not shrink to $0$.
**Step:** Write the partial sums to see what happens: $S_n = \dfrac{1-2^{\,n}}{1-2} = 2^{\,n} - 1$.
**Step:** As $n \to \infty$, $S_n = 2^{\,n} - 1 \to +\infty$, so there is no finite limit and the series **diverges**.
**Step:** So the series diverges because $|r| = 2 \ge 1$. The starting index $0$ is irrelevant: the ratio alone decides.

---

:: id=geometric-series-convergence-04 kp=geometric-series-convergence d=1
? What is true of the series $\displaystyle\sum_{n=2}^{\infty} \left(\frac13\right)^{n}$?

1. It diverges, because $|r| = \frac13 < 1$
2. It is inconclusive
3. It converges, because $|r| = \frac13 < 1$
4. It diverges, because the series starts at $n = 2$
5. It converges, because the terms are all positive

**Correct:** 3

**Solution:**
**Step:** Find the ratio: the term is $\left(\frac13\right)^{n}$, which becomes three times smaller each step, so $r = \dfrac13$.
**Step:** Compare with $1$: $|r| = \frac13 < 1$, so the terms shrink to $0$ and the partial sums settle.
**Step:** The starting index only affects the first term, which here is $a_2 = \dfrac19$; the ratio, and therefore convergence, is unchanged.
**Step:** So the series **converges** (to $\dfrac{1/9}{2/3} = \dfrac16$). The reason is $|r| = \frac13 < 1$, not the starting index and not the sign of the terms.

---

:: id=geometric-series-convergence-05 kp=geometric-series-convergence d=2
? Which of the series below converge?

I. $\displaystyle\sum_{n=2}^{\infty} 5\left(\frac32\right)^{n}$

II. $\displaystyle\sum_{n=1}^{\infty} \frac15\left(\frac23\right)^{n}$

III. $\displaystyle\sum_{n=3}^{\infty} \frac{4^{\,n+2}}{2^{\,n-1}}$

1. I only
2. III only
3. II only
4. I and II only
5. II and III only

**Correct:** 3

**Solution:**
**Step:** For each series, find the ratio and compare its size with $1$.
**Step:** Statement I: the base is the ratio, $r = \dfrac32$, so $|r| = 1.5 \ge 1$; the terms grow and I **diverges**.
**Step:** Statement II: the base is $\dfrac23 < 1$, so the terms shrink and II **converges**.
**Step:** Statement III: combine the powers. $4^{\,n+2} = 16 \cdot 4^{\,n} = 16 \cdot 2^{2n}$ and $2^{n-1} = \dfrac{2^{n}}{2}$, so the term is $16 \cdot 2 \cdot 2^{\,n} = 32 \cdot 2^{\,n}$, giving $r = 2 \ge 1$; III **diverges**.
**Step:** Combining the verdicts, only II converges, so the answer is **II only**.

---

:: id=geometric-series-convergence-06 kp=geometric-series-convergence d=2
? Which of the series below converge?

I. $\displaystyle\sum_{n=5}^{\infty} (0.8)(-0.9)^{n}$

II. $\displaystyle\sum_{n=1}^{\infty} \frac14\left(\frac43\right)^{n}$

III. $\displaystyle\sum_{n=1}^{\infty} \frac{9^{\,n}}{3^{\,n+2}}$

1. II only
2. I only
3. I and III only
4. III only
5. I, II and III

**Correct:** 2

**Solution:**
**Step:** Each series is geometric, so compare the size of its ratio with $1$.
**Step:** Statement I: the power $(-0.9)^{n}$ has $r = -0.9$. Its sign flips each step but its size is $0.9 < 1$, so the partial sums settle and I **converges**.
**Step:** Statement II: the base $\dfrac43$ exceeds $1$, so $r = \dfrac43$ and the terms grow; II **diverges**.
**Step:** Statement III: combine the powers of $3$. Since $9^{\,n} = 3^{2n}$ and $3^{\,n+2} = 9 \cdot 3^{\,n}$, the term is $\dfrac{3^{2n}}{9 \cdot 3^{\,n}} = \dfrac{3^{\,n}}{9}$, which has $r = 3 \ge 1$; III **diverges**.
**Step:** Only statement I converges, so the answer is **I only**.

---

:: id=geometric-series-convergence-07 kp=geometric-series-convergence d=3
? Which of the series below converge?

I. $\displaystyle\sum_{n=1}^{\infty} 3(-1.5)^{n}$

II. $\displaystyle\sum_{n=4}^{\infty} 2\left(\frac12\right)^{2n}$

III. $\displaystyle\sum_{n=1}^{\infty} \frac{6^{\,n}}{2^{\,n+1}}$

1. I only
2. III only
3. II only
4. I and II only
5. II and III only

**Correct:** 3

**Solution:**
**Step:** Handle each statement separately, finding its ratio first.
**Step:** Statement I: the base is $-1.5$, so $r = -1.5$ and $|r| = 1.5 \ge 1$. The terms grow in size and I **diverges**.
**Step:** Statement II: the exponent $2n$ means each step multiplies by $\left(\frac12\right)^{2} = \dfrac14$, so $r = \dfrac14 < 1$ and II **converges**.
**Step:** Statement III: split the powers, $\dfrac{6^{\,n}}{2^{\,n+1}} = \dfrac{6^{\,n}}{2 \cdot 2^{\,n}} = \dfrac12\left(\dfrac{6}{2}\right)^{n} = \dfrac12 \cdot 3^{\,n}$, so $r = 3 \ge 1$ and III **diverges**.
**Step:** Only II converges, so the answer is **II only**. Note the trap in II: the ratio is $\frac14$, not $\frac12$.

---

:: id=geometric-series-convergence-08 kp=geometric-series-convergence d=3
? Which of the series below converge?

I. $\displaystyle\sum_{n=1}^{\infty} (0.3)^{n}$

II. $\displaystyle\sum_{n=3}^{\infty} \left(\frac74\right)^{n}$

III. $\displaystyle\sum_{n=1}^{\infty} \frac{2^{\,n}}{8^{\,n-1}}$

1. I and III only
2. II only
3. I only
4. I, II and III
5. III only

**Correct:** 1

**Solution:**
**Step:** Find each ratio and compare its size with $1$.
**Step:** Statement I: the base is $0.3$, so $r = 0.3 < 1$ and the terms shrink; I **converges**.
**Step:** Statement II: the base is $\dfrac74 = 1.75 \ge 1$, so the terms grow and II **diverges**.
**Step:** Statement III: write everything over one power. $8^{\,n-1} = \dfrac{8^{\,n}}{8} = \dfrac{2^{3n}}{8}$, so the term is $\dfrac{8 \cdot 2^{\,n}}{2^{3n}} = 8 \cdot 2^{-2n} = 8\left(\dfrac14\right)^{n}$. Thus $r = \dfrac14 < 1$ and III **converges**.
**Step:** The convergent statements are I and III, so the answer is **I and III only**.

---

:: id=geometric-series-convergence-09 kp=geometric-series-convergence d=3
? The series $\displaystyle\sum_{n=1}^{\infty} \frac{3^{\,2n+1}}{9^{\,kn}}$ converges exactly for the values of $k$ on one side of a boundary number $c$. Find $c$.

**Answer:** 1

**Solution:**
**Step:** The parameter $k$ sits in the exponent, so the first move is to write the term as a single power of $n$.
**Step:** Use $3^{2n+1} = 3 \cdot 3^{2n} = 3 \cdot 9^{n}$ and rewrite the denominator: $9^{\,kn} = \left(9^{\,k}\right)^{n}$. The term becomes $3\left(\dfrac{9^{\,n}}{9^{\,kn}}\right) = 3\left(9^{\,1-k}\right)^{n}$.
**Step:** Read off the ratio: $r = 9^{\,1-k}$. Convergence needs $|r| < 1$, and $9^{\,1-k}$ is positive, so the condition is $9^{\,1-k} < 1 = 9^{0}$.
**Step:** Since the base $9 > 1$, the inequality $9^{\,a} < 9^{\,0}$ is equivalent to $a < 0$: here $1 - k < 0$, so $k > 1$.
**Step:** The series converges for $k > 1$ and diverges for $k \le 1$, so the boundary is $c = 1$.

---

:: id=geometric-series-convergence-10 kp=geometric-series-convergence d=3
? The series $\displaystyle\sum_{n=1}^{\infty} \left(\frac{3^{\,k}}{27}\right)^{n}$ converges exactly for the values of $k$ on one side of a boundary number $c$. Find $c$.

**Answer:** 3

**Solution:**
**Step:** Read the ratio off the series: since the whole bracket is raised to the $n$th power, $r = \dfrac{3^{\,k}}{27}$.
**Step:** Convergence needs $|r| < 1$. Here $r$ is positive for every real $k$, so the condition is simply $\dfrac{3^{\,k}}{27} < 1$.
**Step:** Multiply both sides by the positive number $27$: $3^{\,k} < 27$. Write both sides with base $3$: $3^{\,k} < 3^{3}$.
**Step:** Because the base $3$ is greater than $1$, $3^{\,k} < 3^{3}$ holds exactly when $k < 3$ (and fails at $k = 3$, where $r = 1$ and the terms never shrink).
**Step:** So the series converges for $k < 3$ and diverges for $k \ge 3$; the boundary is $c = 3$.

---

:: id=geometric-series-convergence-11 kp=geometric-series-convergence d=4
? The series $\displaystyle\sum_{n=1}^{\infty} \left(\frac{5^{\,k}}{25}\right)^{n}$ converges exactly for the values of $k$ on one side of a boundary number $c$. Find $c$.

**Answer:** 2

**Solution:**
**Step:** The bracket raised to $n$ is the ratio: $r = \dfrac{5^{\,k}}{25}$.
**Step:** Convergence needs $|r| < 1$; the ratio is positive, so require $\dfrac{5^{\,k}}{25} < 1$.
**Step:** Multiply by $25$: $5^{\,k} < 25$. Both sides are powers of $5$, so write $25 = 5^{2}$ and compare exponents.
**Step:** Since the base $5 > 1$, the inequality $5^{\,k} < 5^{2}$ holds exactly for $k < 2$; at $k = 2$ the ratio is $1$ and the series diverges.
**Step:** The boundary value is $c = 2$: the series converges for $k < 2$ and diverges for $k \ge 2$.

---

:: id=geometric-series-convergence-12 kp=geometric-series-convergence d=4
? The series $\displaystyle\sum_{n=1}^{\infty} \frac{2^{\,kn}}{8^{\,n}}$ converges exactly for the values of $k$ on one side of a boundary number $c$. Find $c$.

**Answer:** 3

**Solution:**
**Step:** The exponent $kn$ hides the ratio, so rewrite the term as a single power of $n$.
**Step:** Since $2^{\,kn} = \left(2^{\,k}\right)^{n}$, the term is $\dfrac{\left(2^{\,k}\right)^{n}}{8^{\,n}} = \left(\dfrac{2^{\,k}}{8}\right)^{n}$.
**Step:** Read off the ratio, $r = \dfrac{2^{\,k}}{8}$, and apply the convergence condition $|r| < 1$.
**Step:** The ratio is positive, so require $2^{\,k} < 8 = 2^{3}$. With base $2 > 1$, this means $k < 3$.
**Step:** Check the boundary: at $k = 3$ the ratio is $\dfrac{8}{8} = 1$, so the terms are all $1$ and the series diverges, as required for a strict inequality. Hence $c = 3$.

---

:: id=geometric-series-convergence-13 kp=geometric-series-convergence d=4
? Which of the series below converge?

I. $\displaystyle\sum_{n=1}^{\infty} (0.99)^{n}$

II. $\displaystyle\sum_{n=1}^{\infty} (-1.01)^{n}$

III. $\displaystyle\sum_{n=1}^{\infty} 1^{\,n}$

1. II only
2. III only
3. II and III only
4. I only
5. I, II and III

**Correct:** 4

**Solution:**
**Step:** For each series compare the size of the ratio with $1$.
**Step:** Statement I: $r = 0.99$, whose size is less than $1$. The terms shrink slowly, but the geometric test only asks whether $|r| < 1$, and the partial sums $S_n = \dfrac{1-0.99^{\,n}}{0.01}$ settle as $0.99^{\,n} \to 0$. I **converges**.
**Step:** Statement II: the base is $-1.01$, so $|r| = 1.01 \ge 1$; the terms flip sign but grow in size, so II **diverges**.
**Step:** Statement III: the base is $1$, so the series is $1 + 1 + 1 + \cdots$ with partial sums $S_n = n$, which grow without bound; III **diverges**.
**Step:** So only I converges, and the answer is **I only**. The trap is II: an alternating sign does not rescue a ratio of size $1.01$.

---

:: id=geometric-series-convergence-14 kp=geometric-series-convergence d=2
? What is true of the series $\displaystyle\sum_{n=0}^{\infty} \left(\frac54\right)^{n}$?

1. It converges, because $|r| = \frac54 \ge 1$
2. It converges, because the first term is $1$
3. It diverges, because $|r| = \frac54 \ge 1$
4. It is inconclusive
5. It diverges, because the first term is not $0$

**Correct:** 3

**Solution:**
**Step:** Identify the ratio: the term is $\left(\frac54\right)^{n}$, so $r = \dfrac54$.
**Step:** Compare its size with $1$: $|r| = 1.25 \ge 1$, so the geometric test says the series does not converge.
**Step:** Confirm with the partial sums: $S_n = \dfrac{\left(\frac54\right)^n - 1}{\frac14}$, and $\left(\frac54\right)^n$ grows by a factor of $1.25$ each step, so $S_n$ has no finite limit.
**Step:** Therefore the series **diverges**, and the reason is the ratio, not the size of the first term.

---

:: id=geometric-series-convergence-15 kp=geometric-series-convergence d=2
? The series $\displaystyle\sum_{n=1}^{\infty} \left(\frac{4^{\,k}}{16}\right)^{n}$ converges exactly for the values of $k$ on one side of a boundary number $c$. Find $c$.

**Answer:** 2

**Solution:**
**Step:** Because the entire bracket is raised to the $n$th power, the ratio is $r = \dfrac{4^{\,k}}{16}$.
**Step:** The convergence condition is $|r| < 1$; here the ratio is positive for every $k$, so impose $\dfrac{4^{\,k}}{16} < 1$.
**Step:** Multiply by the positive number $16$: $4^{\,k} < 16$. Write $16 = 4^{2}$ to compare like bases.
**Step:** With base $4 > 1$, the inequality $4^{\,k} < 4^{2}$ means $k < 2$.
**Step:** At $k = 2$ the ratio is $1$ and the series diverges, so the convergent values are exactly $k < 2$: the boundary is $c = 2$.

---

:: id=geometric-series-convergence-16 kp=geometric-series-convergence d=4
? Which of the series below converge?

I. $\displaystyle\sum_{n=1}^{\infty} 2(0.5)^{4n}$

II. $\displaystyle\sum_{n=1}^{\infty} \left(\frac65\right)^{n}$

III. $\displaystyle\sum_{n=1}^{\infty} \frac{3^{\,2n}}{9^{\,n+1}}$

1. II only
2. III only
3. I only
4. I and II only
5. II and III only

**Correct:** 3

**Solution:**
**Step:** Find the ratio of each series before deciding.
**Step:** Statement I: the exponent $4n$ multiplies by $(0.5)^{4} = \dfrac{1}{16}$ each step, so $r = \dfrac{1}{16} < 1$ and I **converges**.
**Step:** Statement II: the base $\dfrac65$ exceeds $1$, so the terms grow and II **diverges**.
**Step:** Statement III: $3^{\,2n} = 9^{\,n}$ and $9^{\,n+1} = 9 \cdot 9^{\,n}$, so the term is $\dfrac{9^{\,n}}{9 \cdot 9^{\,n}} = \dfrac19$ for every $n$. The terms never tend to $0$ and the partial sums are $\dfrac{n}{9} \to \infty$, so III **diverges**.
**Step:** Only statement I converges, so the answer is **I only**.

---

:: id=geometric-series-convergence-17 kp=geometric-series-convergence d=5
? Which of the series below converge?

I. $\displaystyle\sum_{n=1}^{\infty} (0.7)^{n/2}$

II. $\displaystyle\sum_{n=1}^{\infty} (-1.2)^{n}$

III. $\displaystyle\sum_{n=1}^{\infty} \left(\frac14\right)^{n}\left(\frac34\right)^{n}$

1. I and III only
2. II only
3. I only
4. III only
5. I, II and III

**Correct:** 1

**Solution:**
**Step:** The ratio decides, so rewrite each term as a single power of $n$ first.
**Step:** Statement I: $a^{n/2} = \left(a^{1/2}\right)^{n}$, so $(0.7)^{n/2} = \left(\sqrt{0.7}\right)^{n}$ and $r = \sqrt{0.7} \approx 0.837$. Since $r < 1$ and the ratio is positive, I **converges**.
**Step:** Statement II: $r = -1.2$, so $|r| = 1.2 \ge 1$. The terms alternate but grow in size, so II **diverges**.
**Step:** Statement III: powers with the same exponent multiply, $\left(\frac14\right)^{n}\left(\frac34\right)^{n} = \left(\frac{3}{16}\right)^{n}$, so $r = \dfrac{3}{16} < 1$ and III **converges**.
**Step:** Combining the verdicts, I and III converge, so the answer is **I and III only**. A useful check: the ratios $0.837$ and $0.1875$ are both below $1$, while $1.2$ is not.

---

:: id=geometric-series-convergence-18 kp=geometric-series-convergence d=5
? The series $\displaystyle\sum_{n=1}^{\infty} \left(\frac{3^{\,k}}{81}\right)^{n}$ converges exactly for the values of $k$ on one side of a boundary number $c$. Find $c$.

**Answer:** 4

**Solution:**
**Step:** The bracket raised to $n$ is the ratio: $r = \dfrac{3^{\,k}}{81}$.
**Step:** Apply the convergence condition $|r| < 1$. The ratio is positive, so require $\dfrac{3^{\,k}}{81} < 1$.
**Step:** Multiply both sides by $81$: $3^{\,k} < 81$. Write the right side as a power of $3$: $81 = 3^{4}$.
**Step:** Because $3 > 1$, the inequality $3^{\,k} < 3^{4}$ is equivalent to $k < 4$; at $k = 4$ the ratio equals $1$ and the terms never shrink to $0$.
**Step:** So the convergent values are exactly $k < 4$, and the boundary is $c = 4$. Check $k = 3$: then $r = \dfrac{27}{81} = \dfrac13 < 1$, so it converges, consistent with $3 < 4$.

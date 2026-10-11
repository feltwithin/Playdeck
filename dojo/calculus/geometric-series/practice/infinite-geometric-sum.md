:: id=infinite-geometric-sum-01 kp=infinite-geometric-sum d=1
? Find the sum of $9 - 3 + 1 - \cdots$.

**Answer:** \frac{27}{4}

**Solution:**
**Step:** The series $9 - 3 + 1 - \cdots$ multiplies by the same number each step, so it is geometric, and its sum is the limit of its partial sums.
**Step:** Identify the first term $a_1 = 9$ and the ratio $r = \dfrac{a_2}{a_1} = \dfrac{-3}{9} = -\dfrac13$. Because $|r| = \frac13 < 1$, the series converges.
**Step:** The first $n$ terms add up to $S_n = a_1\dfrac{1-r^{\,n}}{1-r} = 9\,\dfrac{1-\left(-\frac13\right)^n}{1-\left(-\frac13\right)}$.
**Step:** Take the limit. Each step multiplies the size of $\left(-\frac13\right)^n$ by $\frac13$, so it shrinks to $0$: $\left(-\frac13\right)^n \to 0$. Hence $S_n \to \dfrac{9\left(1 - 0\right)}{1 + \frac13} = \dfrac{9}{\frac43}$.
**Step:** Simplifying, the sum is $9 \cdot \dfrac34 = \dfrac{27}{4} = 6.75$. Check the size: the negative second term pulls the total below the first term $9$, and the first three terms $9 - 3 + 1 = 7$ already sit just above $6.75$, so the totals are closing in on it as they should.

---

:: id=infinite-geometric-sum-02 kp=infinite-geometric-sum d=1
? Find the sum of $20 + 5 + \dfrac54 + \cdots$.

**Answer:** \frac{80}{3}

**Solution:**
**Step:** The terms keep the same multiplicative pattern, so this is a geometric series and its sum is $\lim_{n\to\infty} S_n$.
**Step:** Identify $a_1 = 20$ and $r = \dfrac{5}{20} = \dfrac14$. Since $|r| = \frac14 < 1$, the series converges.
**Step:** Write the partial sums: $S_n = 20\,\dfrac{1-\left(\frac14\right)^n}{1-\frac14}$.
**Step:** Take the limit: $\left(\frac14\right)^n \to 0$ because each step multiplies the size by $\frac14$, so $S_n \to \dfrac{20(1-0)}{\frac34} = \dfrac{20}{\frac34}$.
**Step:** Dividing by $\frac34$ multiplies by $\frac43$: the sum is $\dfrac{80}{3} \approx 26.7$, which is between $S_2 = 25$ and $S_3 = 26.25 \ldots$ — the totals climb towards it from below, as they should.

---

:: id=infinite-geometric-sum-03 kp=infinite-geometric-sum d=1
? Find the sum of $4 - 0.08 + 0.0016 - \cdots$.

**Answer:** \frac{200}{51}

**Solution:**
**Step:** Each term is the previous one times the same number, so the series is geometric and its sum is the limit of the partial sums.
**Step:** The first term is $a_1 = 4$, while the ratio is $r = \dfrac{-0.08}{4} = -0.02$; since $|r| < 1$, the series converges.
**Step:** Form the partial sums: $S_n = 4\,\dfrac{1-(-0.02)^n}{1-(-0.02)} = 4\,\dfrac{1-(-0.02)^n}{1.02}$.
**Step:** Take the limit: $(-0.02)^n \to 0$ because $0.02^n$ shrinks by a factor of $50$ each step, so $S_n \to \dfrac{4(1-0)}{1.02} = \dfrac{4}{1.02}$.
**Step:** Write this as a fraction of integers: $\dfrac{4}{1.02} = \dfrac{400}{102} = \dfrac{200}{51} \approx 3.92$. That is just under $4$, which makes sense: the first term is $4$, while the later terms are negative and positive in turn and pull the total slightly down.

---

:: id=infinite-geometric-sum-04 kp=infinite-geometric-sum d=1
? Find the sum of $2.4 + 1.2 + 0.6 + \cdots$.

**Answer:** \frac{24}{5}

**Solution:**
**Step:** A constant ratio between consecutive terms means the series is geometric, so its sum is the limit of its partial sums.
**Step:** Here $a_1 = 2.4$ and $r = \dfrac{1.2}{2.4} = 0.5$. Since $|r| < 1$, the series converges.
**Step:** The partial sums are $S_n = 2.4\,\dfrac{1-0.5^n}{1-0.5}$.
**Step:** Take the limit: $0.5^n \to 0$ as each step halves it, so $S_n \to \dfrac{2.4(1-0)}{0.5} = 4.8$.
**Step:** As a fraction this is $\dfrac{48}{10} = \dfrac{24}{5}$. Check the size: the total $4.8$ is double the first term, exactly what $r = \frac12$ gives since $\frac{a_1}{1-r} = 2a_1$.

---

:: id=infinite-geometric-sum-05 kp=infinite-geometric-sum d=2
? A sequence has $a_1 = -18$ and $\dfrac{a_{n+1}}{a_n} = -0.9$ for every $n \ge 1$. Find the sum to infinity of its terms.

**Answer:** -\frac{180}{19}

**Solution:**
**Step:** A constant ratio $\dfrac{a_{n+1}}{a_n}$ makes the sequence geometric, so the sum to infinity is $\lim_{n\to\infty} S_n$ with $a_1 = -18$ and $r = -0.9$.
**Step:** Check convergence: $|r| = 0.9 < 1$, so the partial sums have a finite limit.
**Step:** Write the partial sums: $S_n = a_1\dfrac{1-r^{\,n}}{1-r} = -18\,\dfrac{1-(-0.9)^n}{1 - (-0.9)}$.
**Step:** Take the limit. The power $(-0.9)^n$ flips sign but shrinks in size by a factor of $0.9$ each step, so $(-0.9)^n \to 0$; therefore $S_n \to \dfrac{-18\,(1-0)}{1.9}$.
**Step:** Compute: $\dfrac{-18}{1.9} = -\dfrac{180}{19} \approx -9.47$. The total is negative and roughly half the first term in size, matching an alternating series whose first term dominates.

---

:: id=infinite-geometric-sum-06 kp=infinite-geometric-sum d=2
? A sequence has $a_1 = 5$ and $\dfrac{a_{n+1}}{a_n} = \dfrac35$ for every $n \ge 1$. Find the sum to infinity of its terms.

**Answer:** \frac{25}{2}

**Solution:**
**Step:** The next-term ratio is constant, so the sequence is geometric; its sum to infinity is the limit of the partial sums, with $a_1 = 5$ and $r = \frac35$.
**Step:** Since $|r| = \frac35 < 1$, the partial sums settle on a finite number.
**Step:** Write them: $S_n = 5\,\dfrac{1-\left(\frac35\right)^n}{1-\frac35}$.
**Step:** Take the limit: each step multiplies $\left(\frac35\right)^n$ by $\frac35$, so it tends to $0$. Hence $S_n \to \dfrac{5(1-0)}{\frac25}$.
**Step:** Dividing by $\frac25$ multiplies by $\dfrac52$: $S_{\infty} = \dfrac{25}{2} = 12.5$. Check: the first term is $5$, while the multiplier is $0.6$, so the total is $5 \cdot \dfrac{1}{0.4} = 12.5$, consistent.

---

:: id=infinite-geometric-sum-07 kp=infinite-geometric-sum d=2
? Evaluate $\displaystyle\sum_{n=1}^{\infty} \frac14\,(0.6)^{\,n}$.

**Answer:** \frac{3}{8}

**Solution:**
**Step:** The task is to evaluate a geometric series, whose value is the limit of its partial sums.
**Step:** Identify $a_1$ as the $n = 1$ term: $a_1 = \frac14(0.6)^{1} = 0.15$. The ratio is the base, $r = 0.6$, and $|r| < 1$ so the series converges.
**Step:** The partial sums are $S_n = 0.15\,\dfrac{1-0.6^{\,n}}{1-0.6}$.
**Step:** Take the limit: $0.6^{\,n} \to 0$ because each step multiplies by $0.6$, so $S_n \to \dfrac{0.15(1-0)}{0.4} = 0.375$.
**Step:** As a fraction, $0.375 = \dfrac{375}{1000} = \dfrac{3}{8}$. Check: $0.15 + 0.09 + 0.054 = 0.294$ after three terms, below $0.375$, so the total is plausible.

---

:: id=infinite-geometric-sum-08 kp=infinite-geometric-sum d=2
? Evaluate $\displaystyle\sum_{n=1}^{\infty} 7\left(\frac13\right)^{n}$.

**Answer:** \frac{7}{2}

**Solution:**
**Step:** This is a geometric series, so evaluate it as the limit of its partial sums.
**Step:** The first term is $a_1 = 7\left(\frac13\right)^{1} = \dfrac73$; the ratio is $r = \frac13$, with $|r| < 1$.
**Step:** Write the partial sums: $S_n = \dfrac73 \cdot \dfrac{1-\left(\frac13\right)^n}{1-\frac13}$.
**Step:** Take the limit: $\left(\frac13\right)^n \to 0$ as each step multiplies by $\frac13$, so $S_n \to \dfrac{\frac73}{\frac23}$.
**Step:** Dividing by $\frac23$ multiplies by $\frac32$: the sum is $\dfrac73 \cdot \dfrac32 = \dfrac72 = 3.5$. Check: the opening term is about $2.33$ and the total $3.5$ is larger but finite, consistent with a shrinking tail.

---

:: id=infinite-geometric-sum-09 kp=infinite-geometric-sum d=2
? Evaluate $\displaystyle\sum_{n=3}^{\infty} \frac83\left(\frac12\right)^{n}$.

**Answer:** \frac{2}{3}

**Solution:**
**Step:** The series is geometric, so its sum is the limit of partial sums; take care that the index starts at $3$.
**Step:** The first term of the series is $a_3 = \dfrac83\left(\dfrac12\right)^{3} = \dfrac83 \cdot \dfrac18 = \dfrac13$, and the ratio is $r = \dfrac12$ with $|r| < 1$.
**Step:** The partial sums are $S_n = \dfrac13\,\dfrac{1-\left(\frac12\right)^n}{1-\frac12}$.
**Step:** Take the limit: $\left(\frac12\right)^n \to 0$, so $S_n \to \dfrac{\frac13}{\frac12} = \dfrac23$.
**Step:** Check with the first few terms: $\dfrac13 + \dfrac16 + \dfrac{1}{12} = \dfrac{7}{12} \approx 0.583$, climbing towards $\dfrac23 \approx 0.667$, as a convergent geometric series should.

---

:: id=infinite-geometric-sum-10 kp=infinite-geometric-sum d=2
? Evaluate $\displaystyle\sum_{n=2}^{\infty} \left(\frac15\right)^{n}$.

**Answer:** \frac{1}{20}

**Solution:**
**Step:** The series is geometric with ratio $\frac15$, and its sum is the limit of the partial sums.
**Step:** The first term of the sum is not $1$ but $a_2 = \left(\dfrac15\right)^{2} = \dfrac{1}{25}$, because the index starts at $n = 2$.
**Step:** Write the partial sums: $S_n = \dfrac{1}{25} \cdot \dfrac{1-\left(\frac15\right)^n}{1-\frac15}$.
**Step:** Take the limit: $\left(\frac15\right)^n \to 0$ since each step multiplies by $\frac15$, so $S_n \to \dfrac{1/25}{4/5}$.
**Step:** Compute: $\dfrac{1}{25} \cdot \dfrac54 = \dfrac{5}{100} = \dfrac{1}{20} = 0.05$. Check: the terms are $0.04 + 0.008 + 0.0016 + \cdots$, which sum to $0.05$, a little above the first term only — consistent with the fast shrinkage.

---

:: id=infinite-geometric-sum-11 kp=infinite-geometric-sum d=3
? Evaluate $\displaystyle\sum_{n=2}^{\infty} 12\left(-\frac23\right)^{n-1}$.

**Answer:** -\frac{24}{5}

**Solution:**
**Step:** The series is geometric with ratio $-\frac23$, and its value is the limit of its partial sums.
**Step:** The index starts at $n = 2$, so the first term is the $n = 2$ term: $a_2 = 12\left(-\dfrac23\right)^{2-1} = -8$.
**Step:** Since $|r| = \frac23 < 1$, the partial sums settle. They are $S_n = a_2\dfrac{1-r^{\,n}}{1-r} = -8\,\dfrac{1-\left(-\frac23\right)^n}{1+\frac23}$.
**Step:** Take the limit: $\left(-\frac23\right)^n \to 0$ in size, so $S_n \to \dfrac{-8\,(1-0)}{\frac53}$.
**Step:** Compute: $\dfrac{-8}{5/3} = -8 \cdot \dfrac35 = -\dfrac{24}{5} = -4.8$. Check the sign and size: the first term $-8$ is negative and the following terms are positive and smaller, so a total of $-4.8$ is reasonable.

---

:: id=infinite-geometric-sum-12 kp=infinite-geometric-sum d=3
? Evaluate $\displaystyle\sum_{n=1}^{\infty} 7\,(0.25)^{3n}$.

**Answer:** \frac{1}{9}

**Solution:**
**Step:** The series is geometric, but the exponent $3n$ controls the ratio, so identify $r$ carefully before taking the limit of the partial sums.
**Step:** Consecutive terms differ by $0.25^3 = \dfrac{1}{64}$, so $r = \dfrac{1}{64}$, while the first term is $a_1 = 7(0.25)^{3} = \dfrac{7}{64}$.
**Step:** Since $|r| < 1$, the partial sums settle: $S_n = \dfrac{7}{64}\,\dfrac{1-\left(\frac{1}{64}\right)^n}{1-\frac{1}{64}}$.
**Step:** Take the limit: $\left(\frac{1}{64}\right)^n \to 0$ because each step divides the size by $64$, so $S_n \to \dfrac{7/64}{63/64}$.
**Step:** The $64$s cancel: $\dfrac{7}{63} = \dfrac19 = 0.111\ldots$ Check: the first term alone is $\dfrac{7}{64} \approx 0.109$, and the total $0.111$ is only slightly larger, matching the extremely fast shrinkage.

---

:: id=infinite-geometric-sum-13 kp=infinite-geometric-sum d=3
? A geometric series has first term $12$ and third term $\dfrac34$ (its ratio is positive). Find its sum to infinity.

**Answer:** 16

**Solution:**
**Step:** The sum to infinity needs both $a_1$ and $r$; the first term is given and the third term pins down $r$.
**Step:** In a geometric sequence $a_3 = a_1r^{2}$, so $r^{2} = \dfrac{3/4}{12} = \dfrac{1}{16}$. A positive ratio therefore gives $r = \dfrac14$ (the other solution $-\frac14$ is excluded by the statement).
**Step:** Since $|r| < 1$, the partial sums settle; they are $S_n = 12\,\dfrac{1-\left(\frac14\right)^n}{1-\frac14}$.
**Step:** Take the limit: $\left(\frac14\right)^n \to 0$, so $S_n \to \dfrac{12(1-0)}{\frac34}$.
**Step:** Compute: $12 \cdot \dfrac43 = 16$. Check with the terms: $12 + 3 + 0.75 + \cdots$ already totals $15.75$ after three terms and creeps towards $16$, as expected.

---

:: id=infinite-geometric-sum-14 kp=infinite-geometric-sum d=3
? A positive geometric sequence has first term $50$ and third term $2$. Find the sum to infinity of its terms.

**Answer:** \frac{125}{2}

**Solution:**
**Step:** The sum to infinity is the limit of the partial sums, so find $a_1$ and $r$ first; $a_1 = 50$ is given.
**Step:** Since $a_3 = a_1r^{2}$, we have $r^{2} = \dfrac{2}{50} = \dfrac{1}{25}$. The sequence is positive, so $r = \dfrac15$; $|r| < 1$, so the series converges.
**Step:** Write the partial sums: $S_n = 50\,\dfrac{1-\left(\frac15\right)^n}{1-\frac15}$.
**Step:** Take the limit: $\left(\frac15\right)^n \to 0$ because each step multiplies by $\frac15$, so $S_n \to \dfrac{50}{\frac45}$.
**Step:** Compute: $50 \cdot \dfrac54 = \dfrac{250}{4} = \dfrac{125}{2} = 62.5$. Check: the terms $50 + 10 + 2 + 0.4 + \cdots$ already total $62.4$ after four terms, so $62.5$ is believable.

---

:: id=infinite-geometric-sum-15 kp=infinite-geometric-sum d=3
? Find the sum of $\dfrac35 + \dfrac{3}{10} + \dfrac{3}{20} + \cdots$.

**Answer:** \frac{6}{5}

**Solution:**
**Step:** The terms share a constant ratio, so the series is geometric and its sum is the limit of the partial sums.
**Step:** Identify $a_1 = \dfrac35$ and $r = \dfrac{3/10}{3/5} = \dfrac{3}{10}\cdot\dfrac53 = \dfrac12$; since $|r| < 1$, the series converges.
**Step:** Write the partial sums: $S_n = \dfrac35 \cdot \dfrac{1-\left(\frac12\right)^n}{1-\frac12}$.
**Step:** Take the limit: $\left(\frac12\right)^n \to 0$ because each step halves the size, so $S_n \to \dfrac{3/5}{1/2}$.
**Step:** Dividing by $\frac12$ doubles the value: $S_{\infty} = \dfrac65 = 1.2$. Check: the first two terms already give $0.9$, and the total $1.2$ is slightly larger, as the shrinking tail requires.

---

:: id=infinite-geometric-sum-16 kp=infinite-geometric-sum d=4
? Find the sum of $-7 + 2.8 - 1.12 + \cdots$.

**Answer:** -5

**Solution:**
**Step:** The terms alternate and shrink by the same factor, so the series is geometric; its sum is the limit of the partial sums.
**Step:** Identify $a_1 = -7$ and $r = \dfrac{2.8}{-7} = -0.4$. Since $|r| = 0.4 < 1$, the series converges.
**Step:** Write the partial sums: $S_n = -7\,\dfrac{1-(-0.4)^n}{1-(-0.4)} = -7\,\dfrac{1-(-0.4)^n}{1.4}$.
**Step:** Take the limit: $(-0.4)^n \to 0$ because each step keeps the sign but shrinks the size by a factor of $2.5$, so $S_n \to \dfrac{-7(1-0)}{1.4}$.
**Step:** Compute: $\dfrac{-7}{1.4} = -5$. Check the size: the first term $-7$ is partly cancelled by the following positive terms, and the second step adds $2.8$, so landing at $-5$ is reasonable.

---

:: id=infinite-geometric-sum-17 kp=infinite-geometric-sum d=4
? A geometric series has first term $24$ and fourth term $\dfrac38$. Find its sum to infinity.

**Answer:** 32

**Solution:**
**Step:** To use the sum formula we need $r$; the first and fourth terms determine it.
**Step:** Since $a_4 = a_1r^{3}$, we get $r^{3} = \dfrac{a_4}{a_1} = \dfrac{3/8}{24} = \dfrac{1}{64}$. Taking cube roots, $r = \dfrac14$ (this is the only real solution).
**Step:** Because $|r| < 1$, the partial sums converge: $S_n = 24\,\dfrac{1-\left(\frac14\right)^n}{1-\frac14}$.
**Step:** Take the limit: $\left(\frac14\right)^n \to 0$ as each step divides the size by $4$, so $S_n \to \dfrac{24}{\frac34}$.
**Step:** Compute: $24 \cdot \dfrac43 = 32$. Check with terms: $24 + 6 + 1.5 + 0.375 = 31.875$ after four terms, and the total creeps up to $32$, exactly the behaviour of a convergent series.

---

:: id=infinite-geometric-sum-18 kp=infinite-geometric-sum d=4
? Evaluate $\displaystyle\sum_{n=1}^{\infty} 8\left(\frac13\right)^{2n}$.

**Answer:** 1

**Solution:**
**Step:** The exponent $2n$ makes this geometric, so read off the ratio carefully before taking the limit of the partial sums.
**Step:** Consecutive terms differ by $\left(\frac13\right)^{2} = \dfrac19$, so $r = \dfrac19$; the first term is $a_1 = 8\left(\frac13\right)^{2} = \dfrac89$.
**Step:** Since $|r| < 1$, the partial sums converge: $S_n = \dfrac89\,\dfrac{1-\left(\frac19\right)^n}{1-\frac19}$.
**Step:** Take the limit: $\left(\frac19\right)^n \to 0$ because each step divides the size by $9$, so $S_n \to \dfrac{8/9}{8/9}$.
**Step:** A number divided by itself is $1$, so the sum is $1$. Check: the opening term is about $0.889$ and the sum $1$ is slightly larger, exactly as a fast-shrinking tail requires.

---

:: id=infinite-geometric-sum-19 kp=infinite-geometric-sum d=5
? A sequence has $a_1 = -6$ and $\dfrac{a_{n+1}}{a_n} = -0.8$ for every $n \ge 1$. Find the sum to infinity of its terms. Give an exact fraction.

**Answer:** -\frac{10}{3}

**Solution:**
**Step:** A constant next-term ratio makes the sequence geometric with $a_1 = -6$ and $r = -0.8$; the sum to infinity is the limit of the partial sums.
**Step:** Check convergence: $|r| = 0.8 < 1$, so the running totals settle instead of running off.
**Step:** Write them out: $S_n = a_1\dfrac{1-r^{\,n}}{1-r} = -6\,\dfrac{1-(-0.8)^n}{1.8}$.
**Step:** Take the limit. The power $(-0.8)^n$ alternates sign but its size drops by a factor of $0.8$ each step, so $(-0.8)^n \to 0$. Hence $S_n \to \dfrac{-6(1-0)}{1.8}$.
**Step:** Compute and simplify: $\dfrac{-6}{1.8} = -\dfrac{60}{18} = -\dfrac{10}{3} \approx -3.33$. Check: $S_1 = -6$, $S_2 = -6 + 4.8 = -1.2$, $S_3 = -1.2 - 3.84 = -5.04$, so the totals bounce around and close in on about $-3.3$, matching the limit computed.

---

:: id=infinite-geometric-sum-20 kp=infinite-geometric-sum d=5
? Evaluate $\displaystyle\sum_{n=4}^{\infty} 16\left(\frac12\right)^{n}$.

**Answer:** 2

**Solution:**
**Step:** The series is geometric with ratio $\frac12$; its sum is the limit of its partial sums, starting from the $n = 4$ term.
**Step:** The first term of the sum is $a_4 = 16\left(\dfrac12\right)^{4} = \dfrac{16}{16} = 1$, where the leading $16$ exactly cancels the first power of $\frac12$.
**Step:** Since $|r| = \frac12 < 1$, the partial sums settle: $S_n = 1 \cdot \dfrac{1-\left(\frac12\right)^n}{1-\frac12}$.
**Step:** Take the limit: $\left(\frac12\right)^n \to 0$ because each step halves the size, so $S_n \to \dfrac{1-0}{\frac12}$.
**Step:** Dividing by $\frac12$ doubles the value, so the sum is $2$. Check by listing: the terms are $1 + \dfrac12 + \dfrac14 + \cdots$, which is the classic series with sum $2$.

:: id=van-sar-01 kp=series-algebra-rules d=1
? Determine whether the series is convergent or divergent. If it is convergent, find its sum.

$$\frac12 + \frac14 + \frac16 + \frac18 + \cdots$$

1. Convergent, with sum $1$
2. Convergent, because the terms tend to $0$
3. Divergent, because it is $\frac12$ times the harmonic series
4. Convergent, because it is geometric with ratio $\frac12$
5. Divergent, because the terms tend to $\frac12$

**Correct:** 3

**Solution:**
**Step:** Look for a pattern in the denominators: $2, 4, 6, 8, \dots$ are $2n$. So the series is $\sum_{n=1}^{\infty} \frac{1}{2n}$. Check whether it is geometric: $\frac{1/4}{1/2} = \frac12$ but $\frac{1/6}{1/4} = \frac23$, so the ratio is not constant and option 4 is wrong.
**Step:** Pull out the constant: $\sum \frac{1}{2n} = \frac12\sum \frac1n$. The harmonic series $\sum \frac1n$ diverges, and multiplying a divergent series by a nonzero constant keeps it divergent (half of an unbounded total is still unbounded).
**Step:** So the series **diverges** (option 3). Option 2 is the trap: the terms do tend to $0$, but that never proves convergence.

---

:: id=van-sar-02 kp=series-algebra-rules d=2
? **From Stewart §11.2 #27.** Determine whether the series is convergent or divergent. If it is convergent, find its sum.

$$\frac13 + \frac16 + \frac19 + \frac{1}{12} + \frac{1}{15} + \cdots$$

1. Convergent, with sum $\frac12$
2. Divergent, because it is $\frac13$ times the harmonic series
3. Convergent, because it is geometric with ratio $\frac12$
4. Convergent, because the terms tend to $0$
5. Divergent, because the terms tend to $\frac13$

**Correct:** 2

**Solution:**
**Step:** The denominators $3, 6, 9, 12, 15, \dots$ are the multiples of $3$, so the $n$th term is $\frac{1}{3n}$ and the series is $\sum_{n=1}^{\infty} \frac{1}{3n}$.
**Step:** Is it geometric? The ratios $\frac{1/6}{1/3} = \frac12$ and $\frac{1/9}{1/6} = \frac23$ differ, so no. (Option 1 is what the geometric formula would give with $r = \frac12$, but the series is not geometric.)
**Step:** Pull out the constant: $\sum \frac{1}{3n} = \frac13\sum \frac1n$. A constant multiple of the divergent harmonic series diverges, because a third of an unbounded total is still unbounded. So the series **diverges** (option 2).
**Step:** A useful reflex: whenever the denominators go up in equal steps (an arithmetic pattern), you are looking at a multiple of the harmonic series, and it diverges.

---

:: id=van-sar-03 kp=series-algebra-rules d=2
? Find the sum of the series.

$$\sum_{n=1}^{\infty} \left(\frac{4}{3^n} - \frac{1}{2^n}\right)$$

**Answer:** 1

**Solution:**
**Step:** The term is a difference of two geometric terms. If both pieces converge, the series converges and its sum is the difference of the two sums, so find each sum separately.
**Step:** First piece: $\sum \frac{4}{3^n}$ has ratio $\frac13$ and first term $\frac43$, so its sum is $\dfrac{4/3}{1 - 1/3} = \dfrac{4/3}{2/3} = 2$.
**Step:** Second piece: $\sum \frac{1}{2^n}$ has ratio $\frac12$ and first term $\frac12$, so its sum is $\dfrac{1/2}{1/2} = 1$.
**Step:** Both converge, so the sum is $2 - 1 = 1$. Check the first term: $\frac43 - \frac12 = \frac56$, and the terms after it are positive and shrinking, so a total of $1$ is reasonable.

---

:: id=van-sar-04 kp=series-algebra-rules d=2
? **From Stewart Ch. 11 Review, True-False Quiz #21.** Is the statement true or false?

"If a finite number of terms are added to a convergent series, then the new series is still convergent."

1. True: adding finitely many terms changes each partial sum by the same fixed amount from some point on
2. False: adding terms can make the partial sums unbounded
3. True, but only if the added terms are positive
4. False: the sum changes, so the series is a different series
5. True, but only if the added terms tend to $0$

**Correct:** 1

**Solution:**
**Step:** Suppose $\sum a_n$ converges with sum $S$, and we add finitely many numbers whose total is $T$. Think about the partial sums of the new series: once all the added terms have appeared, each new partial sum is the matching old partial sum plus $T$.
**Step:** The old partial sums tend to $S$, so the new ones tend to $S + T$. A limit exists, so the new series converges (option 1). Its sum changes from $S$ to $S + T$, but convergence does not.
**Step:** Option 4 confuses "the sum changes" with "convergence changes". Options 3 and 5 add conditions that are not needed: finitely many terms of any sign or size cannot affect whether the partial sums settle.

---

:: id=van-sar-05 kp=series-algebra-rules d=2
? **From Stewart §11.7 #11.** Determine whether the series is convergent or divergent.

$$\sum_{n=1}^{\infty} \left(\frac{1}{n^3} + \frac{1}{3^n}\right)$$

1. Divergent, because $\sum \frac{1}{n^3}$ diverges
2. Convergent, because it is a sum of a convergent p-series and a convergent geometric series
3. Convergent, with sum $\frac12$
4. Divergent, because a sum of two series always diverges
5. Convergent, because it is geometric with ratio $\frac13$

**Correct:** 2

**Solution:**
**Step:** Split the series into its two pieces and decide each one with a test you already know.
**Step:** $\sum \frac{1}{n^3}$ is a p-series with $p = 3 > 1$, so it converges. $\sum \frac{1}{3^n}$ is geometric with ratio $\frac13$, so it converges (its sum is $\frac12$).
**Step:** The sum of two convergent series converges, so the series **converges** (option 2). Option 3 gives only the geometric piece's sum; the p-series piece adds about $1.20$ more, and its exact value is not something we can write down easily.

---

:: id=van-sar-06 kp=series-algebra-rules d=3
? **From Stewart §11.2 #40.** Determine whether the series is convergent or divergent. If it is convergent, find its sum.

$$\sum_{n=1}^{\infty} \left(\frac{3}{5^n} + \frac{2}{n}\right)$$

1. Convergent, with sum $\frac34$
2. Convergent, because both terms tend to $0$
3. Divergent, because $\sum \frac{3}{5^n}$ converges while $\sum \frac{2}{n}$ diverges
4. Divergent, because both pieces diverge
5. Convergent, with sum $\frac34 + 2$

**Correct:** 3

**Solution:**
**Step:** The term is a sum of two pieces of different kinds, so look at each series separately.
**Step:** $\sum \frac{3}{5^n}$ is geometric with ratio $\frac15$, so it converges (to $\frac{3/5}{4/5} = \frac34$). But $\sum \frac{2}{n} = 2\sum\frac1n$ is twice the harmonic series, so it diverges.
**Step:** Convergent plus divergent is divergent. Here is why: if $\sum\left(\frac{3}{5^n} + \frac2n\right)$ converged, then subtracting the convergent $\sum \frac{3}{5^n}$ would leave a convergent series, but that leftover is $\sum \frac{2}{n}$, which diverges. So the series **diverges** (option 3).
**Step:** Option 1 is the trap of summing only the piece you can sum. Option 2 treats "terms tend to $0$" as proof of convergence, which it never is.

---

:: id=van-sar-07 kp=series-algebra-rules d=3
? Determine whether the series is convergent or divergent.

$$\sum_{n=1}^{\infty} \left(\frac{1}{\sqrt n} - \frac{1}{n^2}\right)$$

1. Convergent, because the two pieces cancel
2. Convergent, because the terms tend to $0$
3. Divergent, because $\sum \frac{1}{\sqrt n}$ diverges while $\sum \frac{1}{n^2}$ converges
4. Convergent, because both pieces are p-series
5. Divergent, because both pieces diverge

**Correct:** 3

**Solution:**
**Step:** Split into two p-series and decide each one. $\sum \frac{1}{\sqrt n} = \sum \frac{1}{n^{1/2}}$ has $p = \frac12 \le 1$, so it diverges. $\sum \frac{1}{n^2}$ has $p = 2 > 1$, so it converges.
**Step:** A divergent series minus a convergent series diverges. (If the difference converged, adding back the convergent $\sum \frac{1}{n^2}$ would make $\sum \frac{1}{\sqrt n}$ converge, which is false.)
**Step:** So the series **diverges** (option 3). Option 4 is the trap: "both are p-series" says nothing until you check each $p$.
**Step:** A sense check: for large $n$, $\frac{1}{n^2}$ is tiny compared with $\frac{1}{\sqrt n}$, so the terms are essentially $\frac{1}{\sqrt n}$, and subtracting a little cannot stop a divergent sum.

---

:: id=van-sar-08 kp=series-algebra-rules d=3
? Given that $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^2} = \frac{\pi^2}{6}$, find $\displaystyle\sum_{n=4}^{\infty} \frac{1}{n^2}$.

**Answer:** \frac{\pi^2}{6}-\frac{49}{36}

**Solution:**
**Step:** Starting the sum at $n = 4$ just drops the first three terms. Dropping finitely many terms does not affect convergence, and it lowers the sum by exactly the dropped terms.
**Step:** The dropped terms are $n = 1, 2, 3$:

$$1 + \frac14 + \frac19 = \frac{36}{36} + \frac{9}{36} + \frac{4}{36} = \frac{49}{36}$$
**Step:** So

$$\sum_{n=4}^{\infty} \frac{1}{n^2} = \frac{\pi^2}{6} - \frac{49}{36}$$
**Step:** Check the size: $\frac{\pi^2}{6} \approx 1.645$ and $\frac{49}{36} \approx 1.361$, so the answer is about $0.284$. That is reasonable: the tail starts with $\frac{1}{16} + \frac{1}{25} + \cdots$, which add up slowly.

---

:: id=van-sar-09 kp=series-algebra-rules d=3
? Find the sum of the series.

$$\sum_{n=1}^{\infty} \left(\frac{5}{n(n+1)} - \frac{1}{2^n}\right)$$

**Answer:** 4

**Solution:**
**Step:** Split into a telescoping piece and a geometric piece. If both converge, the sum is $5$ times the first sum minus the second.
**Step:** Telescoping piece: $\frac{1}{n(n+1)} = \frac1n - \frac{1}{n+1}$, so its partial sums are $1 - \frac{1}{N+1}$, which tend to $1$. Pulling out the constant gives $\sum \frac{5}{n(n+1)} = 5\cdot 1 = 5$.
**Step:** Geometric piece: $\sum \frac{1}{2^n}$ has first term $\frac12$ and ratio $\frac12$, so its sum is $\frac{1/2}{1/2} = 1$.
**Step:** Both converge, so the sum is $5 - 1 = 4$. Check the first term: $\frac52 - \frac12 = 2$, then $\frac56 - \frac14 \approx 0.58$, so we are at $2.58$ after two terms, heading towards $4$.

---

:: id=van-sar-10 kp=series-algebra-rules d=4
? **From Stewart §11.2 #41.** The series below converges. Find its sum.

$$\sum_{n=1}^{\infty} \left(\frac{1}{e^n} + \frac{1}{n(n+1)}\right)$$

**Answer:** \frac{e}{e-1}

**Solution:**
**Step:** Split the series into a geometric piece and a telescoping piece. Each converges, so the total is the sum of their sums.
**Step:** Geometric piece: $\sum \frac{1}{e^n} = \sum \left(\frac1e\right)^n$ has ratio $\frac1e \approx 0.37$ and first term $\frac1e$. Its sum is

$$\frac{\frac1e}{1 - \frac1e} = \frac{1}{e - 1}$$

after multiplying the top and the bottom by $e$.
**Step:** Telescoping piece: $\frac{1}{n(n+1)} = \frac1n - \frac{1}{n+1}$, so the partial sums are $1 - \frac{1}{N+1} \to 1$.
**Step:** Add the two sums: $\dfrac{1}{e-1} + 1 = \dfrac{1 + (e - 1)}{e - 1} = \dfrac{e}{e - 1} \approx 1.582$.
**Step:** Check the size: the geometric piece is about $0.582$ and the telescoping piece is exactly $1$, which adds to $1.582$. The common slip is using $a = 1$ for the geometric piece, as if it started at $n = 0$. That gives $\frac{e}{e-1}$ for the geometric piece alone, and the wrong total $\frac{2e-1}{e-1}$.

---

:: id=van-sar-11 kp=series-algebra-rules d=4
? A student argues: "$\sum \frac1n$ and $\sum \frac{1}{n+1}$ both diverge, so $\displaystyle\sum_{n=1}^{\infty}\left(\frac1n - \frac{1}{n+1}\right)$ diverges." What is the truth?

1. The argument is right: the series diverges
2. The argument is wrong: the series converges, with sum $1$
3. The argument is wrong: the series converges, with sum $0$
4. The argument is right, because a difference of divergent series always diverges
5. The argument is wrong: the series converges, with sum $\frac12$

**Correct:** 2

**Solution:**
**Step:** The rule "convergent $\pm$ divergent diverges" is true, but the student used a different situation: divergent minus divergent. For that case there is **no** rule. The difference can converge or diverge, so we must look at this series directly.
**Step:** The term is $f(n) - f(n+1)$ with $f(n) = \frac1n$, so the series telescopes:

$$s_N = \left(1 - \tfrac12\right) + \left(\tfrac12 - \tfrac13\right) + \cdots + \left(\tfrac1N - \tfrac{1}{N+1}\right) = 1 - \frac{1}{N+1}$$
**Step:** As $N \to \infty$, $\frac{1}{N+1} \to 0$, so the series converges with sum $1$ (option 2).
**Step:** The lesson: you may split a series into pieces only when you can then say what each piece does *and* a rule applies. Two divergent pieces leave the question open. Here the divergences cancel, which is exactly what telescoping exploits.

---

:: id=van-sar-12 kp=series-algebra-rules d=4
? Determine whether the series is convergent or divergent.

$$\sum_{n=1}^{\infty} \frac{2^n + n}{n\,2^n}$$

1. Convergent, because $2^n$ dominates
2. Divergent, because it splits into $\sum \frac1n$ (divergent) plus $\sum \frac{1}{2^n}$ (convergent)
3. Convergent, with sum $1$
4. Divergent, because the terms tend to $1$
5. Convergent, because it splits into two convergent series

**Correct:** 2

**Solution:**
**Step:** The top is a sum, so split the fraction over the common denominator $n2^n$:

$$\frac{2^n + n}{n\,2^n} = \frac{2^n}{n\,2^n} + \frac{n}{n\,2^n} = \frac1n + \frac{1}{2^n}$$
**Step:** Now decide each piece. $\sum \frac1n$ is the harmonic series, which diverges. $\sum \frac{1}{2^n}$ is geometric with ratio $\frac12$, which converges.
**Step:** A divergent series plus a convergent one diverges, so the series **diverges** (option 2).
**Step:** Option 1 is the trap. $2^n$ dominates the *top*, but the bottom also contains $2^n$, so the exponentials cancel and leave $\frac1n$. Always simplify before judging by "what dominates". The terms tend to $0$ (option 4 is false), which is another reminder that small terms do not guarantee convergence.

---

:: id=van-sar-13 kp=series-algebra-rules d=4
? Which statements are true?

I. If $\sum a_n$ and $\sum b_n$ both converge, then $\sum (a_n - b_n)$ converges.

II. If $\sum a_n$ and $\sum b_n$ both diverge, then $\sum (a_n + b_n)$ diverges.

III. If $\sum a_n$ converges and $\sum b_n$ diverges, then $\sum (a_n + b_n)$ diverges.

1. I only
2. I and II only
3. I and III only
4. II and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** Statement I is the difference rule. If $\sum a_n = A$ and $\sum b_n = B$, then the partial sums of $\sum (a_n - b_n)$ are differences of partial sums, which tend to $A - B$. So I is **true**.
**Step:** Statement II fails with a simple example. Take $a_n = 1$ and $b_n = -1$: both $\sum 1$ and $\sum (-1)$ diverge, but $a_n + b_n = 0$ for every $n$, and $\sum 0 = 0$ converges. So II is **false**. (Telescoping series are another source of such examples.)
**Step:** Statement III is true by contradiction. If $\sum (a_n + b_n)$ converged, then by statement I, $\sum \left((a_n + b_n) - a_n\right) = \sum b_n$ would converge too. But $\sum b_n$ diverges. So $\sum (a_n + b_n)$ must diverge, and III is **true**.
**Step:** Combining: I and III are true, II is false, so the answer is **I and III only** (option 3).

:: id=van-psc-01 kp=partial-sums-and-convergence d=1
? The $n$th partial sum of a series $\sum a_n$ is

$$s_n = \frac{5n}{2n+3}$$

Find the sum of the series. Give an exact fraction.

**Answer:** \frac{5}{2}

**Solution:**
**Step:** By definition, the sum of a series is the limit of its partial sums: $\sum a_n = \lim_{n\to\infty} s_n$, when that limit exists. So we only need the limit of the given formula.
**Step:** Putting $n = \infty$ gives $\frac{\infty}{\infty}$, so divide the top and the bottom by $n$:

$$\frac{5n}{2n+3} = \frac{5}{2 + \frac3n}$$
**Step:** The piece $\frac3n$ tends to $0$, so $s_n \to \frac52$. The series converges with sum $\frac52$. Notice we never needed the individual terms $a_n$.

---

:: id=van-psc-02 kp=partial-sums-and-convergence d=2
? **From Stewart §11.2 #3.** The $n$th partial sum of a series $\sum_{n=1}^{\infty} a_n$ is

$$s_n = 2 - 3(0.8)^n$$

Find the sum of the series.

**Answer:** 2

**Solution:**
**Step:** The sum of a series is $\lim_{n\to\infty} s_n$, so take the limit of the given partial sums.
**Step:** The only part that changes is $(0.8)^n$. Its base has size less than $1$, so repeated multiplication by $0.8$ shrinks it towards $0$: $(0.8)^n \to 0$.
**Step:** Therefore $s_n \to 2 - 3\cdot 0 = 2$, and the series converges with sum $2$. Check: $s_1 = 2 - 2.4 = -0.4$, $s_{10} \approx 2 - 0.32 = 1.68$, $s_{30} \approx 1.997$, closing in on $2$.

---

:: id=van-psc-03 kp=partial-sums-and-convergence d=2
? **From Stewart §11.2 #4.** The $n$th partial sum of a series $\sum_{n=1}^{\infty} a_n$ is

$$s_n = \frac{n^2-1}{4n^2+1}$$

Find the sum of the series. Give an exact fraction.

**Answer:** \frac{1}{4}

**Solution:**
**Step:** The sum is the limit of the partial sums, so we need $\lim_{n\to\infty} \frac{n^2-1}{4n^2+1}$.
**Step:** Putting $n = \infty$ gives $\frac{\infty}{\infty}$, so divide the top and the bottom by $n^2$, the highest power:

$$\frac{n^2-1}{4n^2+1} = \frac{1 - \frac{1}{n^2}}{4 + \frac{1}{n^2}}$$
**Step:** Both $\frac{1}{n^2}$ pieces tend to $0$, so $s_n \to \frac{1}{4}$. The series converges with sum $\frac14$.
**Step:** Keep the two limits apart: here the *partial sums* tend to $\frac14$, which is what makes the series converge. If the *terms* $a_n$ tended to $\frac14$, the series would diverge.

---

:: id=van-psc-04 kp=partial-sums-and-convergence d=2
? **From Stewart §11.2 #67.** The $n$th partial sum of a series $\sum_{n=1}^{\infty} a_n$ is

$$s_n = \frac{n-1}{n+1}$$

Find $\displaystyle\sum_{n=1}^{\infty} a_n$.

**Answer:** 1

**Solution:**
**Step:** The sum of the series is the limit of its partial sums, so compute $\lim_{n\to\infty} \frac{n-1}{n+1}$.
**Step:** Putting $n = \infty$ gives $\frac{\infty}{\infty}$, so divide the top and the bottom by $n$: $\dfrac{1 - \frac1n}{1 + \frac1n}$.
**Step:** Since $\frac1n \to 0$, the limit is $\frac{1-0}{1+0} = 1$. So the series converges with sum $1$. Note that $s_1 = 0$: the first term is $a_1 = 0$, and the later terms add up to $1$.

---

:: id=van-psc-05 kp=partial-sums-and-convergence d=4
? **From Stewart §11.2 #67.** The $n$th partial sum of a series $\sum_{n=1}^{\infty} a_n$ is $s_n = \dfrac{n-1}{n+1}$. Find a formula for $a_n$ when $n \ge 2$.

**Answer:** \frac{2}{n(n+1)}

**Solution:**
**Step:** The key link between terms and partial sums: $s_n$ is $s_{n-1}$ plus one more term. So for $n \ge 2$,

$$a_n = s_n - s_{n-1}$$
**Step:** Find $s_{n-1}$ by replacing $n$ with $n - 1$ everywhere in the formula: $s_{n-1} = \dfrac{(n-1)-1}{(n-1)+1} = \dfrac{n-2}{n}$.
**Step:** Subtract over the common denominator $n(n+1)$:

$$a_n = \frac{n-1}{n+1} - \frac{n-2}{n} = \frac{n(n-1) - (n-2)(n+1)}{n(n+1)}$$
**Step:** Expand the top carefully: $n(n-1) = n^2 - n$ and $(n-2)(n+1) = n^2 - n - 2$. Their difference is $(n^2 - n) - (n^2 - n - 2) = 2$. So $a_n = \dfrac{2}{n(n+1)}$.
**Step:** Check with $n = 2$: $a_2 = s_2 - s_1 = \frac13 - 0 = \frac13$, and the formula gives $\frac{2}{6} = \frac13$. The formula needs $n \ge 2$ because $a_1 = s_1 = 0$, while the formula would give $1$.

---

:: id=van-psc-06 kp=partial-sums-and-convergence d=3
? **From Stewart §11.2 #68.** The $n$th partial sum of a series $\sum_{n=1}^{\infty} a_n$ is

$$s_n = 3 - n\,2^{-n}$$

Find $\displaystyle\sum_{n=1}^{\infty} a_n$.

**Answer:** 3

**Solution:**
**Step:** The sum is $\lim_{n\to\infty} s_n$, so the question is what $n\,2^{-n} = \frac{n}{2^n}$ does as $n$ grows.
**Step:** The top $n$ grows, but the bottom $2^n$ grows much faster, because exponentials beat powers. To see it, compare consecutive values: $\frac{(n+1)/2^{n+1}}{n/2^n} = \frac{n+1}{2n} \to \frac12$, so each value is eventually about half the previous one. Hence $\frac{n}{2^n} \to 0$.
**Step:** (By L'Hôpital on $\frac{x}{2^x}$: $\frac{1}{2^x \ln 2} \to 0$, the same conclusion.)
**Step:** So $s_n \to 3 - 0 = 3$, and the series converges with sum $3$. Check: $s_{10} = 3 - \frac{10}{1024} \approx 2.990$.

---

:: id=van-psc-07 kp=partial-sums-and-convergence d=5
? **From Stewart §11.2 #68.** The $n$th partial sum of a series $\sum_{n=1}^{\infty} a_n$ is $s_n = 3 - n\,2^{-n}$. Find a formula for $a_n$ when $n \ge 2$.

**Answer:** \frac{n-2}{2^n}

**Solution:**
**Step:** For $n \ge 2$, each term is the jump from one partial sum to the next: $a_n = s_n - s_{n-1}$.
**Step:** Replace $n$ by $n - 1$ to get $s_{n-1} = 3 - (n-1)\,2^{-(n-1)}$. Rewrite the power so it matches $2^{-n}$: $2^{-(n-1)} = 2\cdot 2^{-n}$, so $s_{n-1} = 3 - \dfrac{2(n-1)}{2^n}$.
**Step:** Subtract. The $3$s cancel:

$$a_n = \left(3 - \frac{n}{2^n}\right) - \left(3 - \frac{2(n-1)}{2^n}\right) = \frac{2(n-1) - n}{2^n}$$
**Step:** Simplify the top: $2n - 2 - n = n - 2$. So $a_n = \dfrac{n-2}{2^n}$ for $n \ge 2$.
**Step:** Check with $n = 3$: $s_3 = 3 - \frac38$ and $s_2 = 3 - \frac24$, so $a_3 = \frac24 - \frac38 = \frac18$, and the formula gives $\frac{1}{8}$.
**Step:** The formula gives $a_2 = 0$, which matches $s_2 - s_1 = \left(3 - \frac12\right) - \left(3 - \frac12\right) = 0$. But it does not hold for $n = 1$: there $a_1 = s_1 = \frac52$, while the formula gives $-\frac12$. That is why the question says $n \ge 2$.

---

:: id=van-psc-08 kp=partial-sums-and-convergence d=3
? The $n$th partial sum of a series $\sum_{n=1}^{\infty} a_n$ is $s_n = 4 - \dfrac1n$. Find a formula for $a_n$ when $n \ge 2$.

**Answer:** \frac{1}{n(n-1)}

**Solution:**
**Step:** For $n \ge 2$, a term is the difference of two consecutive partial sums: $a_n = s_n - s_{n-1}$.
**Step:** Replace $n$ by $n - 1$: $s_{n-1} = 4 - \dfrac{1}{n-1}$. Then the $4$s cancel:

$$a_n = \left(4 - \frac1n\right) - \left(4 - \frac{1}{n-1}\right) = \frac{1}{n-1} - \frac1n$$
**Step:** Combine over the common denominator $n(n-1)$: $\dfrac{n - (n-1)}{n(n-1)} = \dfrac{1}{n(n-1)}$.
**Step:** Check with $n = 2$: $a_2 = s_2 - s_1 = 3.5 - 3 = 0.5$, and the formula gives $\frac{1}{2}$. The first term is $a_1 = s_1 = 3$, which the formula does not cover. The sum of the series is $\lim s_n = 4$.

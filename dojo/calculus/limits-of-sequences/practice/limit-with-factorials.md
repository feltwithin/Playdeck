:: id=limit-with-factorials-01 kp=limit-with-factorials d=1
? Find $\displaystyle\lim_{n\to\infty} \dfrac{3\,n!}{(n+2)!}$.

**Answer:** 0

**Solution:**
**Step:** The fraction has two factorials, $n!$ and $(n+2)!$. The larger is $(n+2)!$, so write it in terms of the smaller: $(n+2)! = n!\,(n+1)(n+2)$.
**Step:** Substitute and cancel the common $n!$: $\dfrac{3\,n!}{n!\,(n+1)(n+2)} = \dfrac{3}{(n+1)(n+2)}$.
**Step:** The top is the fixed number $3$ and the bottom is a quadratic that grows without bound, so the quotient tends to $0$. The sequence converges to $0$.

---

:: id=limit-with-factorials-02 kp=limit-with-factorials d=1
? Find $\displaystyle\lim_{n\to\infty} \dfrac{(n+2)!}{(n+4)!}$.

**Answer:** 0

**Solution:**
**Step:** The two factorials are $(n+2)!$ and $(n+4)!$. The larger is $(n+4)!$, so write it in terms of the smaller: $(n+4)! = (n+2)!\,(n+3)(n+4)$.
**Step:** Substitute and cancel the common $(n+2)!$: $\dfrac{(n+2)!}{(n+2)!\,(n+3)(n+4)} = \dfrac{1}{(n+3)(n+4)}$.
**Step:** The top is the fixed number $1$ and the bottom grows without bound, so the quotient tends to $0$.

---

:: id=limit-with-factorials-03 kp=limit-with-factorials d=2
? Find $\displaystyle\lim_{n\to\infty} \dfrac{6\,n!}{(n+3)!}$.

**Answer:** 0

**Solution:**
**Step:** The larger factorial is $(n+3)!$, so write it in terms of the smaller one, $n!$. Going from $n$ up to $n+3$ adds the factors $n+1$, $n+2$, $n+3$: $(n+3)! = n!\,(n+1)(n+2)(n+3)$.
**Step:** Substitute and cancel $n!$: $\dfrac{6\,n!}{n!\,(n+1)(n+2)(n+3)} = \dfrac{6}{(n+1)(n+2)(n+3)}$.
**Step:** The top is the fixed number $6$ and the bottom is a cubic that grows without bound, so the quotient tends to $0$.
**Step:** The sequence converges to $0$.

---

:: id=limit-with-factorials-04 kp=limit-with-factorials d=2
? Find $\displaystyle\lim_{n\to\infty} \dfrac{(n-3)!}{n!}$.

**Answer:** 0

**Solution:**
**Step:** Here $n!$ is the larger factorial and $(n-3)!$ the smaller. Going from $n-3$ up to $n$ adds the factors $n-2$, $n-1$, $n$, so $n! = (n-3)!\,(n-2)(n-1)\,n$.
**Step:** Substitute and cancel $(n-3)!$: $\dfrac{(n-3)!}{(n-3)!\,(n-2)(n-1)\,n} = \dfrac{1}{(n-2)(n-1)\,n}$.
**Step:** The top is $1$ and the bottom is a cubic that grows without bound, so the quotient tends to $0$.
**Step:** The sequence converges to $0$.

---

:: id=limit-with-factorials-05 kp=limit-with-factorials d=2
? Find $\displaystyle\lim_{n\to\infty} \dfrac{5\,(n-1)!}{(n+2)!}$.

**Answer:** 0

**Solution:**
**Step:** The smaller factorial is $(n-1)!$ and the larger is $(n+2)!$. Going from $n-1$ up to $n+2$ adds the factors $n$, $n+1$, $n+2$, so $(n+2)! = (n-1)!\,n\,(n+1)(n+2)$.
**Step:** Substitute and cancel $(n-1)!$: $\dfrac{5\,(n-1)!}{(n-1)!\,n\,(n+1)(n+2)} = \dfrac{5}{n\,(n+1)(n+2)}$.
**Step:** The top is the fixed number $5$ and the bottom is a cubic that grows without bound, so the quotient tends to $0$.

---

:: id=limit-with-factorials-06 kp=limit-with-factorials d=3
? Find $\displaystyle\lim_{n\to\infty} \dfrac{2\,(n-4)!}{n!}$.

**Answer:** 0

**Solution:**
**Step:** The larger factorial is $n!$ and the smaller is $(n-4)!$. Going from $n-4$ up to $n$ adds four factors: $n! = (n-4)!\,(n-3)(n-2)(n-1)\,n$.
**Step:** Substitute and cancel $(n-4)!$: $\dfrac{2\,(n-4)!}{(n-4)!\,(n-3)(n-2)(n-1)\,n} = \dfrac{2}{(n-3)(n-2)(n-1)\,n}$.
**Step:** The top is the fixed number $2$ and the bottom is a degree-four polynomial that grows without bound, so the quotient tends to $0$.
**Step:** The sequence converges to $0$. Notice that the number of new factors equals the gap between the factorials, which is $4$ here.

---

:: id=limit-with-factorials-07 kp=limit-with-factorials d=3
? Find $\displaystyle\lim_{n\to\infty} \dfrac{(n+2)!}{n!\;n^{2}}$.

**Answer:** 1

**Solution:**
**Step:** The larger factorial is $(n+2)!$, so write it using $n!$: $(n+2)! = n!\,(n+1)(n+2)$. Cancel the common $n!$ to get $\dfrac{(n+1)(n+2)}{n^2}$.
**Step:** Multiply out the top: $(n+1)(n+2) = n^2 + 3n + 2$. The fraction is now the rational expression $\dfrac{n^2 + 3n + 2}{n^2}$.
**Step:** Divide every term of the top by $n^2$: $\dfrac{n^2}{n^2} + \dfrac{3n}{n^2} + \dfrac{2}{n^2} = 1 + \dfrac3n + \dfrac{2}{n^2}$.
**Step:** The pieces $\frac3n$ and $\frac{2}{n^2}$ are fixed numbers over growing denominators, so they tend to $0$. The limit is $1 + 0 + 0 = 1$.

---

:: id=limit-with-factorials-08 kp=limit-with-factorials d=3
? Find $\displaystyle\lim_{n\to\infty} \dfrac{(n+1)!}{(n-1)!\,(2n^{2} + 3)}$. Give an exact fraction.

**Answer:** \frac12

**Solution:**
**Step:** The larger factorial is $(n+1)!$ and the smaller is $(n-1)!$. Going from $n-1$ up to $n+1$ adds the factors $n$ and $n+1$, so $(n+1)! = (n-1)!\,n\,(n+1)$.
**Step:** Cancel the common $(n-1)!$: $\dfrac{n\,(n+1)}{2n^2 + 3} = \dfrac{n^2 + n}{2n^2 + 3}$.
**Step:** This is an ordinary rational sequence. The highest power in the denominator is $n^2$, so divide every term by $n^2$: $\dfrac{1 + \frac1n}{2 + \frac{3}{n^2}}$.
**Step:** The pieces $\frac1n$ and $\frac{3}{n^2}$ tend to $0$, so the limit is $\dfrac{1 + 0}{2 + 0} = \dfrac12$.

---

:: id=limit-with-factorials-09 kp=limit-with-factorials d=3
? Find $\displaystyle\lim_{n\to\infty} \dfrac{n^{3}\,(n-3)!}{n!}$.

**Answer:** 1

**Solution:**
**Step:** The larger factorial is $n!$, so write it in terms of $(n-3)!$: $n! = (n-3)!\,(n-2)(n-1)\,n$. Cancel the common $(n-3)!$ to get $\dfrac{n^3}{(n-2)(n-1)\,n}$.
**Step:** Cancel one factor of $n$ from the top and bottom: $\dfrac{n^2}{(n-2)(n-1)}$. Multiply out the bottom: $(n-2)(n-1) = n^2 - 3n + 2$.
**Step:** The highest power in the denominator is $n^2$, so divide every term by $n^2$: $\dfrac{1}{1 - \frac3n + \frac{2}{n^2}}$.
**Step:** The pieces $\frac3n$ and $\frac{2}{n^2}$ tend to $0$, so the limit is $\dfrac{1}{1 - 0 + 0} = 1$.

---

:: id=limit-with-factorials-10 kp=limit-with-factorials d=4
? Find $\displaystyle\lim_{n\to\infty} \dfrac{(n+3)!}{n!\,(n^{3} + 2)}$.

**Answer:** 1

**Solution:**
**Step:** The larger factorial is $(n+3)!$, so write it using $n!$: $(n+3)! = n!\,(n+1)(n+2)(n+3)$. Cancel the common $n!$ to get $\dfrac{(n+1)(n+2)(n+3)}{n^3 + 2}$.
**Step:** Multiply out the top: $(n+1)(n+2) = n^2 + 3n + 2$, and then $(n^2 + 3n + 2)(n+3) = n^3 + 6n^2 + 11n + 6$.
**Step:** The highest power in the denominator is $n^3$, so divide every term by $n^3$: $\dfrac{1 + \frac6n + \frac{11}{n^2} + \frac{6}{n^3}}{1 + \frac{2}{n^3}}$.
**Step:** Every leftover piece is a fixed number over a growing power of $n$, so it tends to $0$. The limit is $\dfrac{1}{1} = 1$.

---

:: id=limit-with-factorials-11 kp=limit-with-factorials d=4
? Find $\displaystyle\lim_{n\to\infty} \dfrac{4n^{2}\,(n-3)!}{n!}$.

**Answer:** 0

**Solution:**
**Step:** The larger factorial is $n!$, so write it using $(n-3)!$: $n! = (n-3)!\,(n-2)(n-1)\,n$. Cancel the common $(n-3)!$ to get $\dfrac{4n^2}{(n-2)(n-1)\,n}$.
**Step:** Cancel one factor of $n$: $\dfrac{4n}{(n-2)(n-1)} = \dfrac{4n}{n^2 - 3n + 2}$.
**Step:** The highest power in the denominator is $n^2$, so divide every term by $n^2$: $\dfrac{\frac4n}{1 - \frac3n + \frac{2}{n^2}}$.
**Step:** The top $\frac4n$ tends to $0$ and the bottom tends to $1$, so the limit is $\dfrac{0}{1} = 0$. The extra power $n^2$ in front was not enough to beat the cubic produced by the factorials.

---

:: id=limit-with-factorials-12 kp=limit-with-factorials d=4
? Find $\displaystyle\lim_{n\to\infty} \dfrac{3n^{2}\,(n+1)!}{(n+3)!}$.

**Answer:** 3

**Solution:**
**Step:** The larger factorial is $(n+3)!$, so write it using $(n+1)!$: $(n+3)! = (n+1)!\,(n+2)(n+3)$. Cancel the common $(n+1)!$ to get $\dfrac{3n^2}{(n+2)(n+3)}$.
**Step:** Multiply out the bottom: $(n+2)(n+3) = n^2 + 5n + 6$.
**Step:** The highest power in the denominator is $n^2$, so divide every term by $n^2$: $\dfrac{3}{1 + \frac5n + \frac{6}{n^2}}$.
**Step:** The pieces $\frac5n$ and $\frac{6}{n^2}$ tend to $0$, so the limit is $\dfrac{3}{1 + 0 + 0} = 3$.

---

:: id=limit-with-factorials-13 kp=limit-with-factorials d=5
? Find $\displaystyle\lim_{n\to\infty} \dfrac{(n+2)! + n!}{n!\;n^{2}}$.

**Answer:** 1

**Solution:**
**Step:** Both terms on top contain $n!$, so factor it out of the top: $(n+2)! + n! = n!\,\bigl[(n+1)(n+2) + 1\bigr]$, using $(n+2)! = n!\,(n+1)(n+2)$.
**Step:** Cancel the common $n!$ with the bottom: $\dfrac{(n+1)(n+2) + 1}{n^2}$.
**Step:** Multiply out the top: $(n+1)(n+2) + 1 = n^2 + 3n + 2 + 1 = n^2 + 3n + 3$. The fraction is now the rational expression $\dfrac{n^2 + 3n + 3}{n^2}$.
**Step:** Divide every term by $n^2$: $1 + \dfrac3n + \dfrac{3}{n^2}$. The pieces $\frac3n$ and $\frac{3}{n^2}$ tend to $0$.
**Step:** The limit is $1 + 0 + 0 = 1$. The extra $+n!$ on top mattered for the exact values but not for the limit.

---

:: id=limit-with-factorials-14 kp=limit-with-factorials d=1
? Determine whether the sequence $a_n = \dfrac{(n+3)!}{n!}$ converges or diverges. If it converges, find its limit.

1. The sequence converges, and its limit is $0$
2. The sequence converges, and its limit is $1$
3. The sequence converges, and its limit is $3$
4. The sequence converges, and its limit is $6$
5. The sequence diverges

**Correct:** 5

**Solution:**
**Step:** The smaller factorial is $n!$. Write the larger in terms of it: $(n+3)! = n!\,(n+1)(n+2)(n+3)$.
**Step:** Cancel the common $n!$: $a_n = (n+1)(n+2)(n+3)$.
**Step:** This is a cubic polynomial, and each factor grows without bound, so $a_n \to \infty$. The limit does not exist, so the sequence diverges.

---

:: id=limit-with-factorials-15 kp=limit-with-factorials d=1
? Determine whether the sequence $a_n = \dfrac{n!}{4\,(n-2)!}$ for $n \ge 2$ converges or diverges. If it converges, find its limit.

1. The sequence converges, and its limit is $0$
2. The sequence converges, and its limit is $\frac14$
3. The sequence converges, and its limit is $4$
4. The sequence converges, and its limit is $1$
5. The sequence diverges

**Correct:** 5

**Solution:**
**Step:** The larger factorial is $n!$ and the smaller is $(n-2)!$. Write $n! = (n-2)!\,(n-1)\,n$.
**Step:** Cancel the common $(n-2)!$: $a_n = \dfrac{(n-1)\,n}{4}$.
**Step:** This is a quadratic polynomial divided by a constant, so it grows without bound. The limit does not exist, so the sequence diverges.

---

:: id=limit-with-factorials-16 kp=limit-with-factorials d=2
? Determine whether the sequence $a_n = \dfrac{(n+6)!}{(n+3)!}$ converges or diverges. If it converges, find its limit.

1. The sequence converges, and its limit is $0$
2. The sequence converges, and its limit is $1$
3. The sequence converges, and its limit is $3$
4. The sequence converges, and its limit is $6$
5. The sequence diverges

**Correct:** 5

**Solution:**
**Step:** The smaller factorial is $(n+3)!$. Going from $n+3$ up to $n+6$ adds the factors $n+4$, $n+5$, $n+6$, so $(n+6)! = (n+3)!\,(n+4)(n+5)(n+6)$.
**Step:** Cancel the common $(n+3)!$: $a_n = (n+4)(n+5)(n+6)$.
**Step:** This is a cubic polynomial and each factor grows without bound, so $a_n \to \infty$. The sequence diverges.

---

:: id=limit-with-factorials-17 kp=limit-with-factorials d=3
? Determine whether the sequence $a_n = \dfrac{(n+2)!}{(n-1)!\,(n^{3} + 1)}$ for $n \ge 1$ converges or diverges. If it converges, find its limit.

1. The sequence converges, and its limit is $0$
2. The sequence converges, and its limit is $1$
3. The sequence converges, and its limit is $2$
4. The sequence converges, and its limit is $3$
5. The sequence diverges

**Correct:** 2

**Solution:**
**Step:** The larger factorial is $(n+2)!$ and the smaller is $(n-1)!$. Going from $n-1$ up to $n+2$ adds the factors $n$, $n+1$, $n+2$, so $(n+2)! = (n-1)!\,n\,(n+1)(n+2)$. Cancel the common $(n-1)!$.
**Step:** That leaves $a_n = \dfrac{n\,(n+1)(n+2)}{n^3 + 1}$. Multiply out the top: $n(n+1)(n+2) = n^3 + 3n^2 + 2n$.
**Step:** The highest power in the denominator is $n^3$, so divide every term by $n^3$: $\dfrac{1 + \frac3n + \frac{2}{n^2}}{1 + \frac{1}{n^3}}$.
**Step:** Every leftover piece tends to $0$, so the limit is $\dfrac{1}{1} = 1$. The sequence converges, and its limit is $1$.

---

:: id=limit-with-factorials-18 kp=limit-with-factorials d=3
? Determine whether the sequence $a_n = \dfrac{(n+2)!}{3\,(n-1)!}$ for $n \ge 1$ converges or diverges. If it converges, find its limit.

1. The sequence converges, and its limit is $0$
2. The sequence converges, and its limit is $\frac13$
3. The sequence converges, and its limit is $1$
4. The sequence converges, and its limit is $3$
5. The sequence diverges

**Correct:** 5

**Solution:**
**Step:** The larger factorial is $(n+2)!$ and the smaller is $(n-1)!$. Going from $n-1$ up to $n+2$ adds the factors $n$, $n+1$, $n+2$, so $(n+2)! = (n-1)!\,n\,(n+1)(n+2)$.
**Step:** Cancel the common $(n-1)!$: $a_n = \dfrac{n\,(n+1)(n+2)}{3}$.
**Step:** Multiplying out gives a cubic, $\dfrac{n^3 + 3n^2 + 2n}{3}$, divided by a constant, which grows without bound.
**Step:** The limit does not exist, so the sequence diverges. Had there been another cubic in the denominator, the degrees would have matched and the limit would have been finite.

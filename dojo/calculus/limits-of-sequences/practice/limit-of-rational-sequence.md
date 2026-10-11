:: id=limit-of-rational-sequence-01 kp=limit-of-rational-sequence d=1
? Find $\displaystyle\lim_{n\to\infty} \dfrac{6n + 5}{3n}$.

**Answer:** 2

**Solution:**
**Step:** Putting $n = \infty$ into the fraction gives $\frac{\infty}{\infty}$, which is meaningless. So we divide the top and the bottom by $n$, the highest power of $n$ in the denominator.
**Step:** Divide every term separately: $\dfrac{\frac{6n}{n} + \frac{5}{n}}{\frac{3n}{n}} = \dfrac{6 + \frac{5}{n}}{3}$.
**Step:** Now take the limit. The piece $\frac5n$ is a fixed number over a growing denominator, so $\frac5n \to 0$. Therefore the limit is $\dfrac{6 + 0}{3} = 2$.
**Step:** The sequence converges to $2$. This agrees with the degree rule: equal degrees give the ratio of the leading coefficients, $\frac63 = 2$.

---

:: id=limit-of-rational-sequence-02 kp=limit-of-rational-sequence d=1
? Find $\displaystyle\lim_{n\to\infty} \dfrac{5n + 1}{15n}$. Give an exact fraction.

**Answer:** \frac13

**Solution:**
**Step:** Substituting $n = \infty$ gives $\frac{\infty}{\infty}$, so divide the top and the bottom by $n$, the highest power in the denominator.
**Step:** Divide every term: $\dfrac{\frac{5n}{n} + \frac{1}{n}}{\frac{15n}{n}} = \dfrac{5 + \frac1n}{15}$.
**Step:** The piece $\frac1n$ is a fixed number over a growing denominator, so it tends to $0$, and the limit is $\dfrac{5 + 0}{15} = \dfrac13$.
**Step:** The sequence converges to $\frac13$, the ratio of the leading coefficients $5$ and $15$.

---

:: id=limit-of-rational-sequence-03 kp=limit-of-rational-sequence d=1
? Find $\displaystyle\lim_{n\to\infty} \dfrac{4n^2 + 7}{8n^2 + n}$. Give an exact fraction.

**Answer:** \frac12

**Solution:**
**Step:** Substituting $n = \infty$ gives $\frac{\infty}{\infty}$. The highest power of $n$ in the denominator is $n^2$, so divide the top and the bottom by $n^2$.
**Step:** Divide every term: $\dfrac{\frac{4n^2}{n^2} + \frac{7}{n^2}}{\frac{8n^2}{n^2} + \frac{n}{n^2}} = \dfrac{4 + \frac{7}{n^2}}{8 + \frac1n}$.
**Step:** Both $\frac{7}{n^2}$ and $\frac1n$ are fixed numbers over growing denominators, so they tend to $0$. The limit is $\dfrac{4 + 0}{8 + 0} = \dfrac12$.
**Step:** The sequence converges to $\frac12$.

---

:: id=limit-of-rational-sequence-04 kp=limit-of-rational-sequence d=2
? Find $\displaystyle\lim_{n\to\infty} \dfrac{9n^3 + 2}{6n^3 - n^2}$. Give an exact fraction.

**Answer:** \frac32

**Solution:**
**Step:** Substituting $n = \infty$ gives $\frac{\infty}{\infty}$, so divide the top and bottom by $n^3$, the highest power of $n$ in the denominator.
**Step:** Divide every term separately: $\dfrac{\frac{9n^3}{n^3} + \frac{2}{n^3}}{\frac{6n^3}{n^3} - \frac{n^2}{n^3}} = \dfrac{9 + \frac{2}{n^3}}{6 - \frac1n}$.
**Step:** The pieces $\frac{2}{n^3}$ and $\frac1n$ each shrink to $0$ because a fixed number over a growing denominator shrinks. So the limit is $\dfrac{9 + 0}{6 - 0} = \dfrac96$.
**Step:** Simplify: $\frac96 = \frac32$. The sequence converges to $\frac32$.

---

:: id=limit-of-rational-sequence-05 kp=limit-of-rational-sequence d=2
? Find $\displaystyle\lim_{n\to\infty} \dfrac{n^4 - 3n}{5n^4 + 2n^2}$. Give an exact fraction.

**Answer:** \frac15

**Solution:**
**Step:** Substituting $n = \infty$ gives $\frac{\infty}{\infty}$. The highest power in the denominator is $n^4$, so divide the top and the bottom by $n^4$.
**Step:** Divide every term: $\dfrac{\frac{n^4}{n^4} - \frac{3n}{n^4}}{\frac{5n^4}{n^4} + \frac{2n^2}{n^4}} = \dfrac{1 - \frac{3}{n^3}}{5 + \frac{2}{n^2}}$.
**Step:** Both $\frac{3}{n^3}$ and $\frac{2}{n^2}$ tend to $0$, so the limit is $\dfrac{1 - 0}{5 + 0} = \dfrac15$.
**Step:** The sequence converges to $\frac15$. The leading coefficients are $1$ and $5$, which is the same ratio.

---

:: id=limit-of-rational-sequence-06 kp=limit-of-rational-sequence d=2
? Find $\displaystyle\lim_{n\to\infty} \dfrac{8n^2 - 3}{n^3 + 5n}$.

**Answer:** 0

**Solution:**
**Step:** Substituting $n = \infty$ gives $\frac{\infty}{\infty}$, so divide the top and bottom by $n^3$, the highest power of $n$ in the denominator.
**Step:** Divide every term: $\dfrac{\frac{8n^2}{n^3} - \frac{3}{n^3}}{\frac{n^3}{n^3} + \frac{5n}{n^3}} = \dfrac{\frac8n - \frac{3}{n^3}}{1 + \frac{5}{n^2}}$.
**Step:** Each of $\frac8n$, $\frac{3}{n^3}$ and $\frac{5}{n^2}$ is a fixed number over a growing denominator, so each tends to $0$. The limit is $\dfrac{0 - 0}{1 + 0} = 0$.
**Step:** The sequence converges to $0$, as the degree rule predicts: the top has degree $2$, lower than the bottom's degree $3$.

---

:: id=limit-of-rational-sequence-07 kp=limit-of-rational-sequence d=2
? Find $\displaystyle\lim_{n\to\infty} \dfrac{-5n^3 + 2}{2n^3 + n}$. Give an exact fraction.

**Answer:** -\frac52

**Solution:**
**Step:** Substituting $n = \infty$ gives $\frac{\infty}{\infty}$, so divide the top and bottom by $n^3$, the highest power in the denominator.
**Step:** Divide every term: $\dfrac{\frac{-5n^3}{n^3} + \frac{2}{n^3}}{\frac{2n^3}{n^3} + \frac{n}{n^3}} = \dfrac{-5 + \frac{2}{n^3}}{2 + \frac{1}{n^2}}$.
**Step:** The pieces $\frac{2}{n^3}$ and $\frac{1}{n^2}$ tend to $0$, so the limit is $\dfrac{-5 + 0}{2 + 0} = -\dfrac52$.
**Step:** The limit is negative because the leading coefficients have opposite signs. The sequence converges to $-\frac52$.

---

:: id=limit-of-rational-sequence-08 kp=limit-of-rational-sequence d=3
? Find $\displaystyle\lim_{n\to\infty} \dfrac{n^2 + 6n}{-3n^2 + 1}$. Give an exact fraction.

**Answer:** -\frac13

**Solution:**
**Step:** Substituting $n = \infty$ gives $\frac{\infty}{\infty}$. The highest power in the denominator is $n^2$, so divide the top and the bottom by $n^2$.
**Step:** Divide every term: $\dfrac{\frac{n^2}{n^2} + \frac{6n}{n^2}}{\frac{-3n^2}{n^2} + \frac{1}{n^2}} = \dfrac{1 + \frac6n}{-3 + \frac{1}{n^2}}$.
**Step:** The pieces $\frac6n$ and $\frac{1}{n^2}$ tend to $0$, so the limit is $\dfrac{1 + 0}{-3 + 0} = -\dfrac13$.
**Step:** The denominator's leading coefficient is negative, which makes the whole limit negative even though the top is positive. The sequence converges to $-\frac13$.

---

:: id=limit-of-rational-sequence-09 kp=limit-of-rational-sequence d=3
? Find $\displaystyle\lim_{n\to\infty} \dfrac{2n\,(3n - 1)}{(n + 2)(4n - 3)}$. Give an exact fraction.

**Answer:** \frac32

**Solution:**
**Step:** The sequence is given in factored form, which hides its degrees, so multiply out the top and the bottom first. The top is $2n(3n-1) = 6n^2 - 2n$.
**Step:** The bottom is $(n+2)(4n-3) = 4n^2 - 3n + 8n - 6 = 4n^2 + 5n - 6$.
**Step:** The highest power in the denominator is $n^2$, so divide every term by $n^2$: $\dfrac{6 - \frac2n}{4 + \frac5n - \frac{6}{n^2}}$.
**Step:** The pieces $\frac2n$, $\frac5n$ and $\frac{6}{n^2}$ all tend to $0$, so the limit is $\dfrac{6 - 0}{4 + 0 - 0} = \dfrac64 = \dfrac32$.

---

:: id=limit-of-rational-sequence-10 kp=limit-of-rational-sequence d=3
? Find $\displaystyle\lim_{n\to\infty} \dfrac{(n + 1)(n - 5)}{(2n - 1)(3n + 2)}$. Give an exact fraction.

**Answer:** \frac16

**Solution:**
**Step:** The factored form hides the degrees, so multiply out first. The top is $(n+1)(n-5) = n^2 - 4n - 5$.
**Step:** The bottom is $(2n-1)(3n+2) = 6n^2 + 4n - 3n - 2 = 6n^2 + n - 2$.
**Step:** The highest power in the denominator is $n^2$, so divide every term by $n^2$: $\dfrac{1 - \frac4n - \frac{5}{n^2}}{6 + \frac1n - \frac{2}{n^2}}$.
**Step:** The pieces $\frac4n$, $\frac{5}{n^2}$, $\frac1n$ and $\frac{2}{n^2}$ all tend to $0$, so the limit is $\dfrac{1}{6}$.

---

:: id=limit-of-rational-sequence-11 kp=limit-of-rational-sequence d=3
? Find $\displaystyle\lim_{n\to\infty} \dfrac{(5n^2 + 2)(5n^2 - 2)}{n^3\,(n^2 + 7)}$.

**Answer:** 0

**Solution:**
**Step:** Multiply out to see the degrees. The top is a difference of squares, $(5n^2+2)(5n^2-2) = 25n^4 - 4$, and the bottom is $n^3(n^2+7) = n^5 + 7n^3$.
**Step:** The highest power in the denominator is $n^5$, so divide every term by $n^5$: $\dfrac{\frac{25}{n} - \frac{4}{n^5}}{1 + \frac{7}{n^2}}$.
**Step:** The pieces $\frac{25}{n}$, $\frac{4}{n^5}$ and $\frac{7}{n^2}$ all tend to $0$, so the limit is $\dfrac{0 - 0}{1 + 0} = 0$.
**Step:** The sequence converges to $0$, matching the degree rule: the top has degree $4$, below the bottom's degree $5$.

---

:: id=limit-of-rational-sequence-12 kp=limit-of-rational-sequence d=3
? Find $\displaystyle\lim_{n\to\infty} \dfrac{4n^2\,(n^3 - 2)}{(2n^2 + 1)(n^3 + 5)}$.

**Answer:** 2

**Solution:**
**Step:** Multiply out. The top is $4n^2(n^3-2) = 4n^5 - 8n^2$. The bottom is $(2n^2+1)(n^3+5) = 2n^5 + 10n^2 + n^3 + 5$.
**Step:** The highest power in the denominator is $n^5$, so divide every term by $n^5$: $\dfrac{4 - \frac{8}{n^3}}{2 + \frac{10}{n^3} + \frac{1}{n^2} + \frac{5}{n^5}}$.
**Step:** Every leftover piece is a fixed number over a growing power of $n$, so each tends to $0$. The limit is $\dfrac{4 - 0}{2 + 0 + 0 + 0} = 2$.
**Step:** Shortcut check: the leading terms of the product are $4n^2 \cdot n^3 = 4n^5$ and $2n^2 \cdot n^3 = 2n^5$, and $\frac42 = 2$.

---

:: id=limit-of-rational-sequence-13 kp=limit-of-rational-sequence d=4
? Find $\displaystyle\lim_{n\to\infty} \dfrac{(3n - 1)^2}{(n + 4)(9n - 2)}$.

**Answer:** 1

**Solution:**
**Step:** Multiply out. The top is $(3n-1)^2 = 9n^2 - 6n + 1$. The bottom is $(n+4)(9n-2) = 9n^2 - 2n + 36n - 8 = 9n^2 + 34n - 8$.
**Step:** The highest power in the denominator is $n^2$, so divide every term by $n^2$: $\dfrac{9 - \frac6n + \frac{1}{n^2}}{9 + \frac{34}{n} - \frac{8}{n^2}}$.
**Step:** Each leftover piece is a fixed number over a growing power of $n$, so it tends to $0$. The limit is $\dfrac{9 - 0 + 0}{9 + 0 - 0} = \dfrac99 = 1$.
**Step:** The sequence converges to $1$. Notice that the terms are never exactly $1$ (for example at $n = 1$ the value is $\frac{4}{35}$), the sequence only approaches it.

---

:: id=limit-of-rational-sequence-14 kp=limit-of-rational-sequence d=4
? Find $\displaystyle\lim_{n\to\infty} \dfrac{n^3\,(5 - n)}{(2n^2 + 1)(n^2 - 3)}$. Give an exact fraction.

**Answer:** -\frac12

**Solution:**
**Step:** Multiply out. The top is $n^3(5-n) = 5n^3 - n^4 = -n^4 + 5n^3$. The bottom is $(2n^2+1)(n^2-3) = 2n^4 - 6n^2 + n^2 - 3 = 2n^4 - 5n^2 - 3$.
**Step:** The highest power in the denominator is $n^4$, so divide every term by $n^4$: $\dfrac{-1 + \frac5n}{2 - \frac{5}{n^2} - \frac{3}{n^4}}$.
**Step:** The pieces $\frac5n$, $\frac{5}{n^2}$ and $\frac{3}{n^4}$ tend to $0$, so the limit is $\dfrac{-1 + 0}{2 - 0 - 0} = -\dfrac12$.
**Step:** The sign comes from the top: its leading term is $-n^4$, because $5 - n$ becomes negative for large $n$. The sequence converges to $-\frac12$.

---

:: id=limit-of-rational-sequence-15 kp=limit-of-rational-sequence d=4
? Find $\displaystyle\lim_{n\to\infty} \dfrac{(4n^3 - 1)(n^2 + n)}{n^2\,(8n^3 + n)}$. Give an exact fraction.

**Answer:** \frac12

**Solution:**
**Step:** Multiply out. The top is $(4n^3-1)(n^2+n) = 4n^5 + 4n^4 - n^2 - n$. The bottom is $n^2(8n^3+n) = 8n^5 + n^3$.
**Step:** The highest power in the denominator is $n^5$, so divide every term by $n^5$: $\dfrac{4 + \frac4n - \frac{1}{n^3} - \frac{1}{n^4}}{8 + \frac{1}{n^2}}$.
**Step:** Every leftover piece is a fixed number over a growing power of $n$, so it tends to $0$. The limit is $\dfrac{4}{8} = \dfrac12$.
**Step:** The sequence converges to $\frac12$. A quick check: the leading terms $4n^3 \cdot n^2 = 4n^5$ and $n^2 \cdot 8n^3 = 8n^5$ also give $\frac48 = \frac12$.

---

:: id=limit-of-rational-sequence-16 kp=limit-of-rational-sequence d=5
? Find $\displaystyle\lim_{n\to\infty} \dfrac{(n + 3)(5n - 1)(2n + 7)}{n\,(n + 2)(4n - 3)}$. Give an exact fraction.

**Answer:** \frac52

**Solution:**
**Step:** Three factors on each side hide the degrees, so multiply out. The first two factors of the top give $(n+3)(5n-1) = 5n^2 + 14n - 3$, and then $(5n^2 + 14n - 3)(2n+7) = 10n^3 + 63n^2 + 92n - 21$.
**Step:** The bottom is $n(n+2) = n^2 + 2n$, and then $(n^2 + 2n)(4n - 3) = 4n^3 + 5n^2 - 6n$.
**Step:** The highest power in the denominator is $n^3$, so divide every term by $n^3$: $\dfrac{10 + \frac{63}{n} + \frac{92}{n^2} - \frac{21}{n^3}}{4 + \frac5n - \frac{6}{n^2}}$.
**Step:** Every leftover piece is a fixed number over a growing power of $n$, so it tends to $0$. The limit is $\dfrac{10}{4} = \dfrac52$.
**Step:** Check by leading terms: the top starts with $n \cdot 5n \cdot 2n = 10n^3$ and the bottom with $n \cdot n \cdot 4n = 4n^3$, which gives $\frac{10}{4}$ as well.

---

:: id=limit-of-rational-sequence-17 kp=limit-of-rational-sequence d=1
? Which of the following sequences diverge?

I. $a_n = \dfrac{n^2 + 3}{n + 1}$

II. $a_n = \dfrac{2n + 1}{n + 4}$

III. $a_n = \dfrac{6}{n^2 + 2}$

1. I only
2. II only
3. III only
4. I and II only
5. II and III only

**Correct:** 1

**Solution:**
**Step:** For I, divide the top and bottom by $n$, the highest power in the denominator: $\dfrac{n + \frac3n}{1 + \frac1n}$. The bottom tends to $1$ and the top grows without bound, so the limit is $\infty$ and I diverges.
**Step:** For II, divide by $n$: $\dfrac{2 + \frac1n}{1 + \frac4n} \to \dfrac{2}{1} = 2$. The limit is finite, so II converges.
**Step:** For III, the top is the fixed number $6$ and the bottom $n^2 + 2$ grows without bound, so the quotient tends to $0$ and III converges.
**Step:** Only I diverges, so the answer is "I only".

---

:: id=limit-of-rational-sequence-18 kp=limit-of-rational-sequence d=2
? Which of the following sequences diverge?

I. $a_n = \dfrac{4}{n^3 + 1}$

II. $a_n = \dfrac{n^3 - 1}{2n^2 + 5}$

III. $a_n = \dfrac{3n^2}{n^2 - 1}$

1. I only
2. II only
3. III only
4. I and II only
5. II and III only

**Correct:** 2

**Solution:**
**Step:** For I, the top is the fixed number $4$ and the bottom grows without bound, so the quotient tends to $0$ and I converges.
**Step:** For II, divide the top and bottom by $n^2$: $\dfrac{n - \frac{1}{n^2}}{2 + \frac{5}{n^2}}$. The bottom tends to $2$ and the top grows without bound, so the limit is $\infty$ and II diverges.
**Step:** For III, divide by $n^2$: $\dfrac{3}{1 - \frac{1}{n^2}} \to \dfrac{3}{1 - 0} = 3$. The limit is finite, so III converges.
**Step:** Only II diverges, so the answer is "II only".

---

:: id=limit-of-rational-sequence-19 kp=limit-of-rational-sequence d=2
? Which of the following sequences diverge?

I. $a_n = \dfrac{5n + 2}{n^2 + 3}$

II. $a_n = \dfrac{n^4 - n}{n^3 + 7}$

III. $a_n = \dfrac{n^3 + 2n}{n^2}$

1. I only
2. II only
3. I and II only
4. II and III only
5. I, II and III

**Correct:** 4

**Solution:**
**Step:** For I, divide the top and bottom by $n^2$: $\dfrac{\frac5n + \frac{2}{n^2}}{1 + \frac{3}{n^2}} \to \dfrac{0}{1} = 0$. The limit is finite, so I converges.
**Step:** For II, divide by $n^3$: $\dfrac{n - \frac{1}{n^2}}{1 + \frac{7}{n^3}}$. The bottom tends to $1$ while the top grows without bound, so II diverges.
**Step:** For III, divide by $n^2$: $\dfrac{n + \frac{2}{n}}{1}$, which grows without bound, so III diverges.
**Step:** II and III diverge, so the answer is "II and III only".

---

:: id=limit-of-rational-sequence-20 kp=limit-of-rational-sequence d=3
? Which of the following sequences diverge?

I. $a_n = \dfrac{n^3 - 2n}{n + 1}$

II. $a_n = \dfrac{n^4 + 1}{n^2 + n}$

III. $a_n = \dfrac{7n + 1}{n + 2}$

1. I only
2. III only
3. I and II only
4. I and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** For I, divide the top and bottom by $n$: $\dfrac{n^2 - 2}{1 + \frac1n}$. The top grows without bound over a bottom near $1$, so I diverges.
**Step:** For II, divide by $n^2$: $\dfrac{n^2 + \frac{1}{n^2}}{1 + \frac1n}$. Again the top grows without bound over a bottom near $1$, so II diverges.
**Step:** For III, divide by $n$: $\dfrac{7 + \frac1n}{1 + \frac2n} \to \dfrac71 = 7$. The limit is finite, so III converges.
**Step:** I and II diverge, so the answer is "I and II only".

---

:: id=limit-of-rational-sequence-21 kp=limit-of-rational-sequence d=4
? Which of the following sequences diverge?

I. $a_n = \dfrac{n^2 + n}{n^2 - n + 1}$

II. $a_n = \dfrac{2n^5 + 1}{3n^5 - 2n}$

III. $a_n = \dfrac{n + 1}{n^2 + n + 1}$

1. I only
2. II and III only
3. I and III only
4. I, II and III
5. None of them

**Correct:** 5

**Solution:**
**Step:** For I, the degrees match, so divide by $n^2$: $\dfrac{1 + \frac1n}{1 - \frac1n + \frac{1}{n^2}} \to \dfrac{1}{1} = 1$. It converges.
**Step:** For II, divide by $n^5$: $\dfrac{2 + \frac{1}{n^5}}{3 - \frac{2}{n^4}} \to \dfrac23$. It converges.
**Step:** For III, divide by $n^2$: $\dfrac{\frac1n + \frac{1}{n^2}}{1 + \frac1n + \frac{1}{n^2}} \to \dfrac{0}{1} = 0$. It converges.
**Step:** All three limits are finite, so none of the sequences diverges. Look for a top whose degree exceeds the bottom's before deciding that a sequence diverges, and here none does.

---

:: id=limit-of-rational-sequence-22 kp=limit-of-rational-sequence d=4
? Which of the following sequences diverge?

I. $a_n = \dfrac{n^3 + n}{n^2 + 1}$

II. $a_n = \dfrac{2n^4}{5n^4 + n}$

III. $a_n = \dfrac{n^2 - 1}{n + 1}$

1. I only
2. III only
3. I and II only
4. I and III only
5. II and III only

**Correct:** 4

**Solution:**
**Step:** For I, divide the top and bottom by $n^2$: $\dfrac{n + \frac1n}{1 + \frac{1}{n^2}}$. The top grows without bound over a bottom near $1$, so I diverges. (Factoring helps: $n^3 + n = n(n^2+1)$, so the sequence is exactly $a_n = n$.)
**Step:** For II, divide by $n^4$: $\dfrac{2}{5 + \frac{1}{n^3}} \to \dfrac25$. The limit is finite, so II converges.
**Step:** For III, divide by $n$: $\dfrac{n - \frac1n}{1 + \frac1n}$. The top grows without bound over a bottom near $1$, so III diverges. (Factoring helps again: $\frac{n^2-1}{n+1} = n - 1$.)
**Step:** I and III diverge, so the answer is "I and III only".

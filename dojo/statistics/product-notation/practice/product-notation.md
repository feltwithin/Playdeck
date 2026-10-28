:: id=product-notation-01 kp=product-notation d=1 section=product-notation-sec1
? Evaluate $\displaystyle\prod_{i=1}^{4} (i + 2)$.

**Answer:** 360

**Solution:**
**Step:** Product notation multiplies the general term over every value of the index: $\displaystyle\prod_{i=a}^{b} f(i) = f(a) \cdot f(a+1) \cdots f(b)$. Here the index $i$ runs from $1$ to $4$ and the general term is $i + 2$.
**Step:** Substituting $i = 1, 2, 3, 4$ gives the factors $3$, $4$, $5$ and $6$.
**Step:** Multiply them in pairs: $3 \cdot 4 = 12$ and $5 \cdot 6 = 30$, so the product is $12 \cdot 30 = 360$.

---

:: id=product-notation-02 kp=product-notation d=1 section=product-notation-sec1
? Evaluate $\displaystyle\prod_{k=2}^{5} 2k$.

**Answer:** 1920

**Solution:**
**Step:** The product multiplies the general term $f(k) = 2k$ over every whole number $k$ from the lower limit to the upper limit, both included. Here the lower limit is $2$, not $1$.
**Step:** For $k = 2, 3, 4, 5$ the factors are $4$, $6$, $8$ and $10$. There are four factors, because $5 - 2 + 1 = 4$.
**Step:** Multiply: $4 \cdot 6 = 24$ and $8 \cdot 10 = 80$, so the product is $24 \cdot 80 = 1920$.

---

:: id=product-notation-03 kp=product-notation d=1 section=product-notation-sec2
? Write $(1 + 2^2)(1 + 3^2)(1 + 4^2) \cdots (1 + 9^2)$ in product notation. The general term is given, so fill in the first and last value of the index.

**Template:** $(1 + 2^2)(1 + 3^2)(1 + 4^2) \cdots (1 + 9^2) = \displaystyle\prod_{k=\blank{2}}^{\blank{9}} \left(1 + k^2\right)$

**Solution:**
**Step:** To write a list of factors in product notation, find the rule that gives every factor (the general term), then choose limits so that the first and last values of the index give the first and last factors.
**Step:** In each factor, $1$ is added to the square of a number, and that number is $2, 3, 4, \dots, 9$. So the general term is $1 + k^2$, as printed.
**Step:** The first factor $1 + 2^2$ comes from $k = 2$, so the lower limit is $2$. The last factor $1 + 9^2$ comes from $k = 9$, so the upper limit is $9$. Starting at $1$ would add a factor $1 + 1^2$ that is not in the list.

---

:: id=product-notation-04 kp=product-notation d=1 section=product-notation-sec2
? Write $\dfrac{1}{2} \cdot \dfrac{2}{3} \cdot \dfrac{3}{4} \cdots \dfrac{n}{n+1}$ in product notation with the index $k$ starting at $1$. Fill in the upper limit and the numerator and denominator of the general term.

**Template:** $\dfrac{1}{2} \cdot \dfrac{2}{3} \cdot \dfrac{3}{4} \cdots \dfrac{n}{n+1} = \displaystyle\prod_{k=1}^{\blank{n}} \dfrac{\blank{k}}{\blank{k+1}}$

**Solution:**
**Step:** Find the rule for the factors. Each factor is a fraction whose denominator is one more than its numerator, so if the numerator is the index $k$, the denominator is $k + 1$. The general term is $\dfrac{k}{k+1}$.
**Step:** The first factor $\dfrac{1}{2}$ comes from $k = 1$, which is the lower limit we were given.
**Step:** The last factor $\dfrac{n}{n+1}$ comes from $k = n$, so the upper limit is $n$. The value $n + 1$ appears only as the denominator of that last factor, it is not the last value of the index.

---

:: id=product-notation-05 kp=product-notation d=2 section=product-notation-sec1
? Evaluate $\displaystyle\prod_{i=3}^{6} (2i - 1)$.

**Answer:** 3465

**Solution:**
**Step:** Recall that $\displaystyle\prod_{i=a}^{b} f(i)$ is the product of $f(i)$ for each whole number $i$ from $a$ to $b$. Here $f(i) = 2i - 1$ and the index runs from $3$ to $6$.
**Step:** Substituting $i = 3, 4, 5, 6$ gives $5$, $7$, $9$ and $11$.
**Step:** Multiply step by step: $5 \cdot 7 = 35$, then $35 \cdot 9 = 315$, then $315 \cdot 11 = 3465$.
**Step:** Sanity check on size: four factors between $5$ and $11$ should give a product between $5^4 = 625$ and $11^4 = 14641$, and $3465$ is in that range.

---

:: id=product-notation-06 kp=product-notation d=2 section=product-notation-sec1
? Evaluate $\displaystyle\prod_{k=1}^{4} \dfrac{k}{k + 1}$. Give an exact fraction.

**Answer:** \frac{1}{5}

**Solution:**
**Step:** Substitute the index values $k = 1, 2, 3, 4$ into the general term $\dfrac{k}{k+1}$ and multiply the results:
$$\frac{1}{2} \cdot \frac{2}{3} \cdot \frac{3}{4} \cdot \frac{4}{5}.$$
**Step:** Each numerator equals the denominator of the factor before it, so we can cancel in a chain: the $2$ cancels, then the $3$, then the $4$.
**Step:** Only the first numerator $1$ and the last denominator $5$ are left, so the product is $\dfrac{1}{5}$.

---

:: id=product-notation-07 kp=product-notation d=2 section=product-notation-sec1
? Evaluate $\displaystyle\prod_{i=1}^{3} (i^2 + 1)$.

**Answer:** 100

**Solution:**
**Step:** The general term is $i^2 + 1$. We square the index first and then add $1$, and we do this separately for each factor.
**Step:** For $i = 1$ the factor is $1 + 1 = 2$. For $i = 2$ it is $4 + 1 = 5$. For $i = 3$ it is $9 + 1 = 10$.
**Step:** Multiply: $2 \cdot 5 \cdot 10 = 100$. A common slip is to compute $(1 + 2 + 3)^2 + 1$; that is not the same, because the product multiplies the factors, it does not square a sum.

---

:: id=product-notation-08 kp=product-notation d=2 section=product-notation-sec1
? Evaluate $\displaystyle\prod_{k=2}^{6} (k - 4)$.

**Answer:** 0

**Solution:**
**Step:** Write the factors for $k = 2, 3, 4, 5, 6$: they are $-2$, $-1$, $0$, $1$ and $2$.
**Step:** One of the factors, the one for $k = 4$, is $0$. A product that contains the factor $0$ is $0$, whatever the other factors are.
**Step:** So the product is $0$, and we did not need to multiply the other factors. Always scan the factors for a zero before doing any arithmetic.

---

:: id=product-notation-09 kp=product-notation d=2 section=product-notation-sec1
? Evaluate $\displaystyle\prod_{i=1}^{6} 2$.

**Answer:** 64

**Solution:**
**Step:** The general term is the constant $2$, with no index in it. A product still has one factor for each value of the index, so there are $6$ factors, one for each of $i = 1, 2, \dots, 6$.
**Step:** Each factor is $2$, so the product is $2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 = 2^6 = 64$.
**Step:** Do not confuse this with $6 \cdot 2 = 12$, which is what the sum $\displaystyle\sum_{i=1}^{6} 2$ would give. A sum of a constant gives a multiple, a product of a constant gives a power.

---

:: id=product-notation-10 kp=product-notation d=2 section=product-notation-sec1
? Which of the following products equal $120$?

I. $\displaystyle\prod_{i=1}^{5} i$

II. $\displaystyle\prod_{i=2}^{6} (i - 1)$

III. $\displaystyle\prod_{i=0}^{5} (i + 1)$

1. I only
2. II only
3. I and II only
4. I and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** Expand each product by substituting the first and last values of the index.
**Step:** Statement I: the factors are $1, 2, 3, 4, 5$, so the product is $120$. True.
**Step:** Statement II: for $i = 2, \dots, 6$ the factors $i - 1$ are $1, 2, 3, 4, 5$. This is the same list as in I, so the product is $120$. True.
**Step:** Statement III: for $i = 0, \dots, 5$ the factors $i + 1$ are $1, 2, 3, 4, 5, 6$. There is one more factor, and the product is $720$. False.
**Step:** I and II are true and III is false, so the answer is option 3.

---

:: id=product-notation-11 kp=product-notation d=2 section=product-notation-sec3
? Express $\displaystyle\prod_{k=2}^{m} \dfrac{k + 1}{k}$ as a function of $m$ only.

**Answer:** \frac{m+1}{2}

**Solution:**
**Step:** Write the first and last factors:
$$\frac{3}{2} \cdot \frac{4}{3} \cdot \frac{5}{4} \cdots \frac{m}{m-1} \cdot \frac{m+1}{m}.$$
**Step:** Each numerator equals the denominator of the next factor, so everything cancels in a chain except the first denominator $2$ and the last numerator $m + 1$.
**Step:** The product is $\dfrac{m+1}{2}$. Test with $m = 2$: the product is the single factor $\dfrac{3}{2}$, and the formula gives $\dfrac{3}{2}$. Test with $m = 3$: $\dfrac32 \cdot \dfrac43 = 2$, and the formula gives $\dfrac{4}{2} = 2$.

---

:: id=product-notation-12 kp=product-notation d=2 section=product-notation-sec3
? Express $\displaystyle\prod_{k=1}^{n} \dfrac{k + 1}{k}$ as a function of $n$ only.

**Answer:** n+1

**Solution:**
**Step:** A product with a letter as upper limit cannot be multiplied out, so we write the first and last factors and look for cancellation:
$$\frac{2}{1} \cdot \frac{3}{2} \cdot \frac{4}{3} \cdots \frac{n}{n-1} \cdot \frac{n+1}{n}.$$
**Step:** The numerators are $2, 3, \dots, n+1$ and the denominators are $1, 2, \dots, n$. Every number from $2$ to $n$ is in both lists and cancels.
**Step:** The only numerator left is $n + 1$ and the only denominator left is $1$, so the product is $n + 1$. Check with $n = 3$: $\dfrac21 \cdot \dfrac32 \cdot \dfrac43 = 4 = 3 + 1$.

---

:: id=product-notation-13 kp=product-notation d=3 section=product-notation-sec1
? Evaluate $\displaystyle\prod_{k=1}^{4} \dfrac{k + 3}{k + 5}$. Give an exact fraction in lowest terms.

**Answer:** \frac{5}{18}

**Solution:**
**Step:** Substitute $k = 1, 2, 3, 4$ into $\dfrac{k+3}{k+5}$ and write the factors as fractions:
$$\frac{4}{6} \cdot \frac{5}{7} \cdot \frac{6}{8} \cdot \frac{7}{9}.$$
**Step:** Look for cancellation before multiplying. The $6$ in the third numerator cancels the $6$ in the first denominator, and the $7$ in the last numerator cancels the $7$ in the second denominator:
$$\frac{4}{\cancel{6}} \cdot \frac{5}{\cancel{7}} \cdot \frac{\cancel{6}}{8} \cdot \frac{\cancel{7}}{9} = \frac{4 \cdot 5}{8 \cdot 9}.$$
**Step:** Multiply what is left and reduce: $\dfrac{20}{72} = \dfrac{5}{18}$, since both are divisible by $4$.
**Step:** Sanity check: the factors are about $0.67$, $0.71$, $0.75$ and $0.78$, so the product should be about $0.28$, and $\dfrac{5}{18} \approx 0.278$.

---

:: id=product-notation-14 kp=product-notation d=3 section=product-notation-sec1
? Evaluate $\displaystyle\prod_{i=1}^{4} (-1)^i \, i$.

**Answer:** 24

**Solution:**
**Step:** The general term is $(-1)^i \, i$. It has a sign that alternates with $i$, and the size $i$. We compute each factor with its sign.
**Step:** For $i = 1, 2, 3, 4$ the factors are $-1$, $2$, $-3$ and $4$. The sign is negative when $i$ is odd and positive when $i$ is even.
**Step:** Count the minus signs: there are two, so the product is positive. Its size is $1 \cdot 2 \cdot 3 \cdot 4 = 24$.
**Step:** Multiplying directly gives the same: $(-1)(2) = -2$, then $(-2)(-3) = 6$, then $6 \cdot 4 = 24$.

---

:: id=product-notation-15 kp=product-notation d=3 section=product-notation-sec1
? Evaluate $\displaystyle\prod_{k=4}^{7} \dfrac{3k - 2}{6k - 5}$. Give an exact fraction in lowest terms.

**Answer:** \frac{416}{5735}

**Solution:**
**Step:** The index runs over $k = 4, 5, 6, 7$, so we substitute these four values into $\dfrac{3k-2}{6k-5}$:
$$\frac{10}{19} \cdot \frac{13}{25} \cdot \frac{16}{31} \cdot \frac{19}{37}.$$
**Step:** The $19$ in the last numerator cancels the $19$ in the first denominator. Also the $10$ in the first numerator and the $25$ in the second denominator have the common factor $5$, so $\dfrac{10}{25}$ reduces to $\dfrac{2}{5}$.
**Step:** The numerators left are $2 \cdot 13 \cdot 16 = 416$ and the denominators left are $5 \cdot 31 \cdot 37 = 5735$.
**Step:** The product is $\dfrac{416}{5735}$. This is in lowest terms, because $416 = 2^5 \cdot 13$ and $5735 = 5 \cdot 31 \cdot 37$ have no prime factor in common.

---

:: id=product-notation-16 kp=product-notation d=3 section=product-notation-sec2
? Write the product $5 \cdot 7 \cdot 9 \cdot 11 \cdot 13$ in product notation with the index $k$ starting at $1$. Fill in the upper limit and the general term.

**Template:** $5 \cdot 7 \cdot 9 \cdot 11 \cdot 13 = \displaystyle\prod_{k=1}^{\blank{5}} \left(\blank{2k+3}\right)$

**Solution:**
**Step:** To write a list of factors in product notation we need the rule for the factors and the number of factors. The factors go up by $2$ each time, so the general term has the form $2k + c$.
**Step:** The index starts at $k = 1$ and the first factor is $5$, so $2(1) + c = 5$, which gives $c = 3$. The general term is $2k + 3$.
**Step:** The last factor is $13$. Solving $2k + 3 = 13$ gives $k = 5$, so the upper limit is $5$.
**Step:** Check by counting: the index $k = 1, 2, 3, 4, 5$ gives five factors, and $5, 7, 9, 11, 13$ is a list of five factors.

---

:: id=product-notation-17 kp=product-notation d=3 section=product-notation-sec2
? Write the product $\dfrac{2}{3} \cdot \dfrac{3}{4} \cdot \dfrac{4}{5} \cdots \dfrac{9}{10}$ in product notation with the index $k$ starting at $2$. Fill in the upper limit and the numerator and denominator of the general term.

**Template:** $\dfrac{2}{3} \cdot \dfrac{3}{4} \cdot \dfrac{4}{5} \cdots \dfrac{9}{10} = \displaystyle\prod_{k=2}^{\blank{9}} \dfrac{\blank{k}}{\blank{k+1}}$

**Solution:**
**Step:** Look at the pattern of a single factor. The numerator is the index and the denominator is one more, so the general term is $\dfrac{k}{k+1}$.
**Step:** The index starts at $k = 2$, which gives the first factor $\dfrac{2}{3}$.
**Step:** The last factor is $\dfrac{9}{10}$, which comes from $k = 9$. So the upper limit is $9$, not $10$: the $10$ appears only as the denominator $k + 1$ of the last factor.
**Step:** Check both ends: $k = 2$ gives $\dfrac{2}{3}$ and $k = 9$ gives $\dfrac{9}{10}$, the first and last factors of the list.

---

:: id=product-notation-18 kp=product-notation d=3 section=product-notation-sec2
? Write the product $4 \cdot 9 \cdot 16 \cdot 25 \cdot 36$ in product notation. Fill in the limits and the general term, with the index $k$.

**Template:** $4 \cdot 9 \cdot 16 \cdot 25 \cdot 36 = \displaystyle\prod_{k=\blank{2}}^{\blank{6}} \left(\blank{k^2}\right)$

**Solution:**
**Step:** First recognise the pattern in the factors. They are $4 = 2^2$, $9 = 3^2$, $16 = 4^2$, $25 = 5^2$ and $36 = 6^2$, so each one is the square of a whole number.
**Step:** The general term is therefore $k^2$, and the numbers being squared are $2, 3, 4, 5, 6$.
**Step:** The first factor $4 = 2^2$ comes from $k = 2$ and the last factor $36 = 6^2$ from $k = 6$, so the index runs from $2$ to $6$.
**Step:** Check by expanding: $k = 2, 3, 4, 5, 6$ gives $4, 9, 16, 25, 36$. Starting at $k = 1$ would add an extra factor $1$, and the list would no longer match.

---

:: id=product-notation-19 kp=product-notation d=3 section=product-notation-sec2
? Write $\displaystyle\prod_{m=2}^{n-1} (3m + 1)$ as a list of factors. Fill in the first three factors and the last factor.

**Template:** $\displaystyle\prod_{m=2}^{n-1} (3m + 1) = \blank{7} \cdot \blank{10} \cdot \blank{13} \cdots \left(\blank{3n-2}\right)$

**Solution:**
**Step:** To expand a product, substitute the first and last values of the index into the general term. The general term is $3m + 1$.
**Step:** The first value is $m = 2$, giving $3(2) + 1 = 7$. The next is $m = 3$, giving $10$, then $13$, so the list starts $7 \cdot 10 \cdot 13 \cdots$.
**Step:** The last value of the index is $m = n - 1$, not $n$. It gives $3(n-1) + 1 = 3n - 2$.
**Step:** So the product is $7 \cdot 10 \cdot 13 \cdots (3n - 2)$. A common slip is to write $3n + 1$ as the last factor, which is what we would get by running the index to $n$ instead of $n - 1$.

---

:: id=product-notation-20 kp=product-notation d=3 section=product-notation-sec3
? Express $\displaystyle\prod_{n=2}^{m} \dfrac{n - 1}{n}$ as a function of $m$ only.

**Answer:** \frac{1}{m}

**Solution:**
**Step:** Write the first and last factors. For $n = 2, 3, 4, \dots, m$ they are:
$$\frac{1}{2} \cdot \frac{2}{3} \cdot \frac{3}{4} \cdots \frac{m-2}{m-1} \cdot \frac{m-1}{m}.$$
**Step:** The numerators are $1, 2, \dots, m-1$ and the denominators are $2, 3, \dots, m$. All numbers from $2$ to $m - 1$ appear in both lists and cancel.
**Step:** Only the numerator $1$ and the denominator $m$ are left, so the product is $\dfrac{1}{m}$.
**Step:** Check with $m = 4$: the product is $\dfrac12 \cdot \dfrac23 \cdot \dfrac34 = \dfrac14$, which is $\dfrac1m$.

---

:: id=product-notation-21 kp=product-notation d=3 section=product-notation-sec3
? Express $\displaystyle\prod_{n=2}^{m} \dfrac{n + 2}{n}$ as a function of $m$ only.

**Answer:** \frac{(m+1)(m+2)}{6}

**Solution:**
**Step:** Write the first and last factors:
$$\frac{4}{2} \cdot \frac{5}{3} \cdot \frac{6}{4} \cdot \frac{7}{5} \cdots \frac{m+1}{m-1} \cdot \frac{m+2}{m}.$$
**Step:** The numerators are $4, 5, 6, \dots, m+2$ and the denominators are $2, 3, 4, \dots, m$. The numbers from $4$ to $m$ appear in both and cancel.
**Step:** The numerators left are $m + 1$ and $m + 2$. The denominators left are $2$ and $3$. So the product is $\dfrac{(m+1)(m+2)}{2 \cdot 3} = \dfrac{(m+1)(m+2)}{6}$.
**Step:** Check with $m = 3$: the product is $\dfrac42 \cdot \dfrac53 = \dfrac{10}{3}$, and the formula gives $\dfrac{4 \cdot 5}{6} = \dfrac{10}{3}$.

---

:: id=product-notation-22 kp=product-notation d=4 section=product-notation-sec1
? Evaluate $\displaystyle\prod_{k=1}^{5} \left(1 - \dfrac{1}{k + 1}\right)$. Give an exact fraction.

**Answer:** \frac{1}{6}

**Solution:**
**Step:** The general term is $1 - \dfrac{1}{k+1}$. Before substituting, combine it into one fraction, which makes the cancellation visible: $1 - \dfrac{1}{k+1} = \dfrac{k + 1}{k + 1} - \dfrac{1}{k + 1} = \dfrac{k}{k+1}$.
**Step:** The product is then $\displaystyle\prod_{k=1}^{5} \dfrac{k}{k+1} = \dfrac{1}{2} \cdot \dfrac{2}{3} \cdot \dfrac{3}{4} \cdot \dfrac{4}{5} \cdot \dfrac{5}{6}$.
**Step:** Each numerator cancels the denominator of the factor before it. Only the first numerator $1$ and the last denominator $6$ are left, so the product is $\dfrac{1}{6}$.
**Step:** Check: the factors are $\dfrac12$, $\dfrac23$, $\dfrac34$, $\dfrac45$, $\dfrac56$, so the product must be smaller than $\dfrac12$, and $\dfrac16$ is.

---

:: id=product-notation-23 kp=product-notation d=4 section=product-notation-sec3
? Express $\displaystyle\prod_{r=2}^{m} \dfrac{r^2 - 1}{r^2}$ as a function of $m$ only.

**Answer:** \frac{m+1}{2m}

**Solution:**
**Step:** The general term is not yet in a form that cancels. Factor the numerator as a difference of squares, $r^2 - 1 = (r-1)(r+1)$, and split the fraction into two factors:
$$\frac{r^2 - 1}{r^2} = \frac{r - 1}{r} \cdot \frac{r + 1}{r}.$$
**Step:** A product of products is the product of the two separate products, so we can handle each one alone.
**Step:** The first: $\displaystyle\prod_{r=2}^{m} \dfrac{r-1}{r} = \dfrac12 \cdot \dfrac23 \cdots \dfrac{m-1}{m} = \dfrac{1}{m}$.
**Step:** The second: $\displaystyle\prod_{r=2}^{m} \dfrac{r+1}{r} = \dfrac32 \cdot \dfrac43 \cdots \dfrac{m+1}{m} = \dfrac{m+1}{2}$.
**Step:** Multiply the two results: $\dfrac1m \cdot \dfrac{m+1}{2} = \dfrac{m+1}{2m}$. Check with $m = 3$: $\dfrac34 \cdot \dfrac89 = \dfrac23$, and the formula gives $\dfrac{4}{6} = \dfrac23$.

---

:: id=product-notation-24 kp=product-notation d=4 section=product-notation-sec3
? Express $\displaystyle\prod_{k=2}^{m} \dfrac{k(k + 2)}{k + 1}$ as a function of $m$ only.

**Answer:** \frac{(m+2)!}{3(m+1)}

**Solution:**
**Step:** Split the general term into the two factors $\dfrac{k}{k+1}$ and $(k + 2)$, and take the product of each part separately.
**Step:** The first part telescopes: $\displaystyle\prod_{k=2}^{m} \dfrac{k}{k+1} = \dfrac23 \cdot \dfrac34 \cdots \dfrac{m}{m+1} = \dfrac{2}{m+1}$.
**Step:** The second part does not cancel, but it is a run of consecutive whole numbers: $\displaystyle\prod_{k=2}^{m} (k+2) = 4 \cdot 5 \cdot 6 \cdots (m+2)$. This is the factorial $(m+2)!$ with the factors $1 \cdot 2 \cdot 3$ removed, so it equals $\dfrac{(m+2)!}{6}$.
**Step:** Multiply: $\dfrac{2}{m+1} \cdot \dfrac{(m+2)!}{6} = \dfrac{(m+2)!}{3(m+1)}$.
**Step:** Check with $m = 3$: the product is $\dfrac{2 \cdot 4}{3} \cdot \dfrac{3 \cdot 5}{4} = 10$, and the formula gives $\dfrac{5!}{3 \cdot 4} = \dfrac{120}{12} = 10$.

---

:: id=product-notation-25 kp=product-notation d=5 section=product-notation-sec3
? Express $\displaystyle\prod_{j=2}^{m} \dfrac{j^3 - 1}{j^3 + 1}$ as a function of $m$ only.

**Answer:** \frac{2(m^2+m+1)}{3m(m+1)}

**Solution:**
**Step:** The terms $j^3 - 1$ and $j^3 + 1$ are a difference and a sum of cubes, so factor them:
$$j^3 - 1 = (j-1)(j^2 + j + 1), \qquad j^3 + 1 = (j+1)(j^2 - j + 1).$$
**Step:** The general term splits into two fractions:
$$\frac{j^3-1}{j^3+1} = \frac{j-1}{j+1} \cdot \frac{j^2 + j + 1}{j^2 - j + 1}.$$
**Step:** The first fraction telescopes. Its product over $j = 2, \dots, m$ is $\dfrac13 \cdot \dfrac24 \cdot \dfrac35 \cdots \dfrac{m-1}{m+1} = \dfrac{1 \cdot 2}{m(m+1)} = \dfrac{2}{m(m+1)}$.
**Step:** For the second, notice that if $g(j) = j^2 - j + 1$ then $g(j+1) = (j+1)^2 - (j+1) + 1 = j^2 + j + 1$. So the second fraction is $\dfrac{g(j+1)}{g(j)}$, and the product telescopes: $\dfrac{g(3)}{g(2)} \cdot \dfrac{g(4)}{g(3)} \cdots \dfrac{g(m+1)}{g(m)} = \dfrac{g(m+1)}{g(2)}$.
**Step:** With $g(2) = 3$ and $g(m+1) = m^2 + m + 1$, this product equals $\dfrac{m^2 + m + 1}{3}$.
**Step:** Multiply the two results: $\dfrac{2}{m(m+1)} \cdot \dfrac{m^2+m+1}{3} = \dfrac{2(m^2+m+1)}{3m(m+1)}$.
**Step:** Check with $m = 2$: the product is the single factor $\dfrac{7}{9}$, and the formula gives $\dfrac{2 \cdot 7}{3 \cdot 2 \cdot 3} = \dfrac{14}{18} = \dfrac{7}{9}$.

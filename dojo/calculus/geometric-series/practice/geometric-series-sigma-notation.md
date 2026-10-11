:: id=geometric-series-sigma-notation-01 kp=geometric-series-sigma-notation d=1
? The sum $5 - 10 + 20 - \cdots$ is geometric and can be written as $\displaystyle\sum_{n=1}^{\infty} c\,r^{\,n}$ with $r = -2$. Find $c$.

**Answer:** -\frac{5}{2}

**Solution:**
**Step:** We must write the series with the exponent on $n$ alone, as $\sum c\,r^{\,n}$; the ratio $r = -2$ is given, so $c$ is the only unknown.
**Step:** Read off the first term: $a_1 = 5$. Verify the ratio with the first two terms: $\dfrac{-10}{5} = -2$, as stated.
**Step:** Relate the two forms. Since $a_1 r^{\,n-1} = \left(\dfrac{a_1}{r}\right)r^{\,n}$, the constant is $c = \dfrac{a_1}{r}$.
**Step:** Substitute: $c = \dfrac{5}{-2} = -\dfrac52$. Check: at $n = 1$ the term is $-\frac52(-2) = 5$ and at $n = 2$ it is $-\frac52(4) = -10$, the first two terms of the series.

---

:: id=geometric-series-sigma-notation-02 kp=geometric-series-sigma-notation d=1
? The geometric series $12 - 3 + \dfrac34 - \cdots$ can be written as $\displaystyle\sum_{n=1}^{\infty} c\,r^{\,n}$ with $r = -\dfrac14$. Find $c$.

**Answer:** -48

**Solution:**
**Step:** The ask is the constant $c$ in $\sum c\,r^{\,n}$; the ratio is $r = -\frac14$, so only $c$ is missing.
**Step:** Identify the first term: $a_1 = 12$. Check the ratio: $\dfrac{-3}{12} = -\dfrac14$, matching.
**Step:** Because $r^{\,n-1} = r^{-1}r^{\,n}$, we have $a_1r^{\,n-1} = \dfrac{a_1}{r}\,r^{\,n}$, so $c = \dfrac{a_1}{r}$.
**Step:** Compute: $c = \dfrac{12}{-1/4} = 12 \cdot (-4) = -48$. Check with $n = 1$: $-48\left(-\frac14\right) = 12$, as required.

---

:: id=geometric-series-sigma-notation-03 kp=geometric-series-sigma-notation d=1
? A sequence starts at $a_1 = -18$ and satisfies $\dfrac{a_{n+1}}{a_n} = \dfrac34$ for every $n \ge 1$. Its sum to infinity is written as $\displaystyle\sum_{n=1}^{\infty} c\,r^{\,n}$. Find $c$.

**Answer:** -24

**Solution:**
**Step:** The given ratio between consecutive terms is constant, so the sequence is geometric with $r = \frac34$; the series is $\sum c\,r^{\,n}$ and we need $c$.
**Step:** Name the first term: $a_1 = -18$.
**Step:** Since $a_1r^{\,n-1} = \dfrac{a_1}{r}\,r^{\,n}$, the constant is $c = \dfrac{a_1}{r} = \dfrac{-18}{3/4}$.
**Step:** Dividing by $\frac34$ is the same as multiplying by $\frac43$: $c = -18 \cdot \dfrac43 = -24$. Check: the first term is $-24 \cdot \frac34 = -18$, correct.

---

:: id=geometric-series-sigma-notation-04 kp=geometric-series-sigma-notation d=1
? A sequence has $a_1 = 20$ and $\dfrac{a_{n+1}}{a_n} = \dfrac15$ for every $n \ge 1$. Its sum to infinity is $\displaystyle\sum_{n=1}^{\infty} c\,r^{\,n}$. Find $c$.

**Answer:** 100

**Solution:**
**Step:** The series has a constant ratio, so it is geometric with $r = \frac15$; the task is to find $c$ in $\sum c\,r^{\,n}$.
**Step:** The first term is $a_1 = 20$.
**Step:** Because $r^{\,n-1} = r^{-1}r^{\,n}$, we have $c = \dfrac{a_1}{r} = \dfrac{20}{1/5}$.
**Step:** Dividing by $\frac15$ multiplies by $5$: $c = 100$. Check: $100\left(\frac15\right) = 20$ when $n = 1$.

---

:: id=geometric-series-sigma-notation-05 kp=geometric-series-sigma-notation d=2
? The decimal series $0.6 - 0.12 + 0.024 - \cdots$ is geometric and equals $\displaystyle\sum_{n=1}^{\infty} c\,r^{\,n}$ with $r = -0.2$. Find $c$.

**Answer:** -3

**Solution:**
**Step:** We need the constant in $\sum c\,r^{\,n}$ with $r = -0.2$; the ratio is already stated, so find $a_1$ and convert.
**Step:** The first term is $a_1 = 0.6$ (the $n = 1$ term, not the shown leading number alone), while the ratio check $\frac{-0.12}{0.6} = -0.2$ agrees.
**Step:** Then $c = \dfrac{a_1}{r} = \dfrac{0.6}{-0.2}$. Dividing by $0.2$ multiplies by $5$, so $c = -3$.
**Step:** Check: the first term of $\sum -3(-0.2)^{n}$ is $-3(-0.2) = 0.6$ and the second is $-3(0.04) = -0.12$, exactly the series.

---

:: id=geometric-series-sigma-notation-06 kp=geometric-series-sigma-notation d=2
? The series $24 - 8 + \dfrac83 - \cdots$ is geometric and can be written as $\displaystyle\sum_{n=1}^{\infty} c\,r^{\,n}$ with $r = -\dfrac13$. Find $c$.

**Answer:** -72

**Solution:**
**Step:** The ask is $c$ in $\sum c\,r^{\,n}$ with $r = -\frac13$; only the first term has to be read off.
**Step:** The first term is $a_1 = 24$, while the ratio check $\dfrac{-8}{24} = -\dfrac13$ confirms the given $r$.
**Step:** Match the forms: $a_1r^{\,n-1} = \dfrac{a_1}{r}\,r^{\,n}$, so $c = \dfrac{24}{-1/3}$.
**Step:** Dividing by $-\frac13$ multiplies by $-3$: $c = -72$. Check: $-72\left(-\frac13\right) = 24$, the first term.

---

:: id=geometric-series-sigma-notation-07 kp=geometric-series-sigma-notation d=2
? A sequence starts at $a_1 = -45$ with $\dfrac{a_{n+1}}{a_n} = \dfrac29$ for every $n \ge 1$. Its sum to infinity is $\displaystyle\sum_{n=1}^{\infty} c\,r^{\,n}$. Find $c$.

**Answer:** -\frac{405}{2}

**Solution:**
**Step:** A constant ratio between consecutive terms means the sequence is geometric, with $r = \frac29$; the series is written as $\sum c\,r^{\,n}$ and we want $c$.
**Step:** The first term is $a_1 = -45$.
**Step:** Since $r^{\,n-1} = r^{-1}r^{\,n}$, the constant is $c = \dfrac{a_1}{r} = \dfrac{-45}{2/9}$.
**Step:** Dividing by $\frac29$ multiplies by $\frac92$, so $c = -45 \cdot \dfrac92 = -\dfrac{405}{2}$.
**Step:** Check at $n = 1$: $-\dfrac{405}{2} \cdot \dfrac29 = -\dfrac{810}{18} = -45$, the given first term.

---

:: id=geometric-series-sigma-notation-08 kp=geometric-series-sigma-notation d=2
? A sequence has $a_1 = 21$ and $\dfrac{a_{n+1}}{a_n} = \dfrac37$ for every $n \ge 1$. Its sum to infinity is $\displaystyle\sum_{n=1}^{\infty} c\,r^{\,n}$. Find $c$.

**Answer:** 49

**Solution:**
**Step:** The given relation fixes a constant ratio, so the sequence is geometric with $r = \frac37$; find $c$ in $\sum c\,r^{\,n}$.
**Step:** The first term is $a_1 = 21$.
**Step:** Because $a_1r^{\,n-1} = \dfrac{a_1}{r}\,r^{\,n}$, the constant is $c = \dfrac{21}{3/7}$.
**Step:** Dividing by $\frac37$ multiplies by $\frac73$: $c = 21 \cdot \dfrac73 = 49$. Check: $49 \cdot \frac37 = 21$, as required.

---

:: id=geometric-series-sigma-notation-09 kp=geometric-series-sigma-notation d=3
? The series $3 - \dfrac92 + \dfrac{27}{4} - \cdots$ is geometric and equals $\displaystyle\sum_{n=1}^{\infty} c\,r^{\,n}$ with $r = -\dfrac32$. Find $c$.

**Answer:** -2

**Solution:**
**Step:** We need the constant $c$ in $\sum c\,r^{\,n}$; the ratio $r = -\frac32$ is given, so read off the first term.
**Step:** The first term is $a_1 = 3$, while the ratio check $\dfrac{-9/2}{3} = -\dfrac32$ confirms the given value.
**Step:** Relate the forms: $a_1r^{\,n-1} = \left(\dfrac{a_1}{r}\right)r^{\,n}$, so $c = \dfrac{a_1}{r}$.
**Step:** Substitute: $c = \dfrac{3}{-3/2} = 3 \cdot \left(-\dfrac23\right) = -2$. Note the sign: dividing a positive by a negative gives a negative.
**Step:** Check: the $n = 1$ term is $-2\left(-\frac32\right) = 3$ and the $n = 2$ term is $-2\left(\frac94\right) = -\dfrac92$, matching the series.

---

:: id=geometric-series-sigma-notation-10 kp=geometric-series-sigma-notation d=3
? The series $\dfrac85 - \dfrac{8}{15} + \dfrac{8}{45} - \cdots$ is geometric and can be written as $\displaystyle\sum_{n=1}^{\infty} c\,r^{\,n}$ with $r = -\dfrac13$. Find $c$.

**Answer:** -\frac{24}{5}

**Solution:**
**Step:** The ask is the constant $c$ in $\sum c\,r^{\,n}$; the ratio is $r = -\frac13$, so only $a_1$ is needed.
**Step:** The first term is $a_1 = \dfrac85$, while the ratio check $\dfrac{-8/15}{8/5} = -\dfrac13$ agrees.
**Step:** Since $a_1r^{\,n-1} = \dfrac{a_1}{r}\,r^{\,n}$, we get $c = \dfrac{a_1}{r} = \dfrac{8/5}{-1/3}$.
**Step:** Dividing by $-\frac13$ multiplies by $-3$: $c = \dfrac85 \cdot (-3) = -\dfrac{24}{5}$.
**Step:** Check: $-\dfrac{24}{5}\left(-\dfrac13\right) = \dfrac{24}{15} = \dfrac85$, the first term of the series.

---

:: id=geometric-series-sigma-notation-11 kp=geometric-series-sigma-notation d=3
? A sequence starts at $a_1 = -6$ with $\dfrac{a_{n+1}}{a_n} = \dfrac53$ for every $n \ge 1$. Its sum to infinity is $\displaystyle\sum_{n=1}^{\infty} c\,r^{\,n}$. Find $c$.

**Answer:** -\frac{18}{5}

**Solution:**
**Step:** A constant ratio $\dfrac{a_{n+1}}{a_n}$ makes the sequence geometric with $r = \frac53$; we need $c$ in $\sum c\,r^{\,n}$.
**Step:** The first term is $a_1 = -6$.
**Step:** Match the forms using $r^{\,n-1} = r^{-1}r^{\,n}$: $c = \dfrac{a_1}{r} = \dfrac{-6}{5/3}$.
**Step:** Dividing by $\frac53$ multiplies by $\frac35$: $c = -6 \cdot \dfrac35 = -\dfrac{18}{5}$.
**Step:** Check: $-\dfrac{18}{5} \cdot \dfrac53 = -\dfrac{90}{15} = -6$, the given first term, and the ratio is positive throughout.

---

:: id=geometric-series-sigma-notation-12 kp=geometric-series-sigma-notation d=3
? A sequence has $a_1 = 30$ and $\dfrac{a_{n+1}}{a_n} = \dfrac{1}{10}$ for every $n \ge 1$. Its sum to infinity is $\displaystyle\sum_{n=1}^{\infty} c\,r^{\,n}$. Find $c$.

**Answer:** 300

**Solution:**
**Step:** The sequence is geometric with $r = \frac{1}{10}$; the series is written as $\sum c\,r^{\,n}$ and we need $c$.
**Step:** The first term is $a_1 = 30$.
**Step:** Since $a_1r^{\,n-1} = \left(\dfrac{a_1}{r}\right)r^{\,n}$, the constant is $c = \dfrac{30}{1/10}$.
**Step:** Dividing by $\dfrac{1}{10}$ multiplies by $10$: $c = 300$.
**Step:** Check: $300 \cdot \dfrac{1}{10} = 30$ at $n = 1$, and $300 \cdot \dfrac{1}{100} = 3$ at $n = 2$, matching the shrinking sequence.

---

:: id=geometric-series-sigma-notation-13 kp=geometric-series-sigma-notation d=3
? The series $1 - \dfrac12 + \dfrac14 - \cdots$ is geometric and equals $\displaystyle\sum_{n=1}^{\infty} c\,r^{\,n}$ with $r = -\dfrac12$. Find $c$.

**Answer:** -2

**Solution:**
**Step:** We must match the series to $\sum c\,r^{\,n}$ with $r = -\frac12$; the first term alone gives $c$.
**Step:** The first term is $a_1 = 1$, while the ratio check $\dfrac{-1/2}{1} = -\dfrac12$ agrees.
**Step:** Because $a_1r^{\,n-1} = \dfrac{a_1}{r}\,r^{\,n}$, the constant is $c = \dfrac{1}{-1/2} = -2$.
**Step:** Check: $-2\left(-\dfrac12\right) = 1$ at $n = 1$ and $-2\left(\dfrac14\right) = -\dfrac12$ at $n = 2$, matching the series.
**Step:** A useful warning: writing $\sum_{n=1}^{\infty} 1\left(-\frac12\right)^{n}$ would give $\left(-\frac12\right)^{1} = -\frac12$ as its first term, not $1$; the constant must fix that offset.

---

:: id=geometric-series-sigma-notation-14 kp=geometric-series-sigma-notation d=4
? The series $\dfrac23 - \dfrac49 + \dfrac{8}{27} - \cdots$ is geometric and can be written as $\displaystyle\sum_{n=1}^{\infty} c\,r^{\,n}$ with $r = -\dfrac23$. Find $c$.

**Answer:** -1

**Solution:**
**Step:** The task is to find the constant $c$ in $\sum c\,r^{\,n}$; the ratio $r = -\frac23$ is supplied, so find $a_1$ and divide.
**Step:** The first term is $a_1 = \dfrac23$; the ratio check $\dfrac{-4/9}{2/3} = -\dfrac{4}{9}\cdot\dfrac32 = -\dfrac23$ confirms it.
**Step:** Since $a_1r^{\,n-1} = \left(\dfrac{a_1}{r}\right)r^{\,n}$, we get $c = \dfrac{a_1}{r} = \dfrac{2/3}{-2/3}$.
**Step:** A fraction divided by its own negative is $-1$, so $c = -1$.
**Step:** Check: $(-1)\left(-\dfrac23\right) = \dfrac23$ at $n = 1$, and $(-1)\left(\dfrac49\right) = -\dfrac49$ at $n = 2$, exactly the given series.

---

:: id=geometric-series-sigma-notation-15 kp=geometric-series-sigma-notation d=4
? A sequence starts at $a_1 = -7$ and satisfies $\dfrac{a_{n+1}}{a_n} = \dfrac45$ for every $n \ge 1$. Its sum to infinity is $\displaystyle\sum_{n=1}^{\infty} c\,r^{\,n}$. Find $c$.

**Answer:** -\frac{35}{4}

**Solution:**
**Step:** The next-term ratio is constant, so the sequence is geometric with $r = \frac45$; we need $c$ in $\sum c\,r^{\,n}$.
**Step:** The first term is $a_1 = -7$, so the general term is $-7\left(\dfrac45\right)^{n-1}$.
**Step:** Rewrite the general term with the exponent on $n$: $-7\left(\dfrac45\right)^{n-1} = \left(-7 \cdot \dfrac54\right)\left(\dfrac45\right)^{n}$.
**Step:** Read off the constant: $c = -7 \cdot \dfrac54 = -\dfrac{35}{4}$.
**Step:** Check at $n = 1$: $-\dfrac{35}{4} \cdot \dfrac45 = -\dfrac{140}{20} = -7$, matching the first term.

---

:: id=geometric-series-sigma-notation-16 kp=geometric-series-sigma-notation d=4
? A sequence has $a_1 = 9$ and $\dfrac{a_{n+1}}{a_n} = \dfrac23$ for every $n \ge 1$. Its sum to infinity is $\displaystyle\sum_{n=1}^{\infty} c\,r^{\,n}$. Find $c$.

**Answer:** \frac{27}{2}

**Solution:**
**Step:** The sequence is geometric with $r = \frac23$; the series is written as $\sum c\,r^{\,n}$, so find $c$.
**Step:** The first term is $a_1 = 9$, so the general term is $9\left(\dfrac23\right)^{n-1}$.
**Step:** Put the exponent on $n$ alone: $9\left(\dfrac23\right)^{n-1} = \left(9 \cdot \dfrac32\right)\left(\dfrac23\right)^{n}$.
**Step:** So $c = 9 \cdot \dfrac32 = \dfrac{27}{2}$.
**Step:** Check: at $n = 1$ the term is $\dfrac{27}{2} \cdot \dfrac23 = \dfrac{54}{6} = 9$, and at $n = 2$ it is $\dfrac{27}{2}\cdot\dfrac49 = 6 = 9 \cdot \dfrac23$, as expected.

---

:: id=geometric-series-sigma-notation-17 kp=geometric-series-sigma-notation d=5
? The series $\dfrac16 - \dfrac{1}{18} + \dfrac{1}{54} - \cdots$ is geometric and equals $\displaystyle\sum_{n=1}^{\infty} c\,r^{\,n}$ with $r = -\dfrac13$. Find $c$.

**Answer:** -\frac{1}{2}

**Solution:**
**Step:** The ask is the constant $c$ in $\sum c\,r^{\,n}$; the ratio is given as $r = -\frac13$, so find the first term and divide.
**Step:** The first term is $a_1 = \dfrac16$, while the ratio check $\dfrac{-1/18}{1/6} = -\dfrac{6}{18} = -\dfrac13$ agrees.
**Step:** Use $a_1r^{\,n-1} = \dfrac{a_1}{r}\,r^{\,n}$, so $c = \dfrac{a_1}{r} = \dfrac{1/6}{-1/3}$.
**Step:** Dividing by $-\frac13$ multiplies by $-3$, so $c = \dfrac16 \cdot (-3) = -\dfrac12$.
**Step:** Check by expanding the first two terms of $\sum -\dfrac12\left(-\dfrac13\right)^{n}$: $n = 1$ gives $\dfrac16$ and $n = 2$ gives $-\dfrac12 \cdot \dfrac19 = -\dfrac{1}{18}$, exactly the series.

---

:: id=geometric-series-sigma-notation-18 kp=geometric-series-sigma-notation d=5
? A sequence has $a_1 = 6$ and $\dfrac{a_{n+1}}{a_n} = -\dfrac25$ for every $n \ge 1$. Its sum to infinity is $\displaystyle\sum_{n=1}^{\infty} c\,r^{\,n}$. Find $c$.

**Answer:** -15

**Solution:**
**Step:** The next-term ratio is constant, so the sequence is geometric with $r = -\frac25$; find $c$ in $\sum c\,r^{\,n}$.
**Step:** The first term is $a_1 = 6$, so the general term is $6\left(-\dfrac25\right)^{n-1}$.
**Step:** Move one factor of $r$ across: $-\dfrac25$ appears in $r^{n}$ rather than $r^{n-1}$, so divide the front by $r$: $6\left(-\dfrac25\right)^{n-1} = \dfrac{6}{-2/5}\left(-\dfrac25\right)^{n}$.
**Step:** Compute the constant: $\dfrac{6}{-2/5} = 6 \cdot \left(-\dfrac52\right) = -15$.
**Step:** Check the signs: $c$ is negative, $r$ is negative, so the first term $c\,r = (-15)\left(-\dfrac25\right) = 6$ is positive, and the second term $-15\left(\dfrac{4}{25}\right) = -\dfrac{12}{5}$ is negative, matching an alternating series.

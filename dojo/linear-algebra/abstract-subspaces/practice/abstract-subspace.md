:: id=abstract-subspace-01 kp=abstract-subspace d=1 section=abstract-subspace-sec1
? Consider the vector space $\mathbb{R}_3[t]$ of polynomials of degree at most $3$, and its subset $H = \{a(t^3 + t) : a \in \mathbb{R}\}$. Which statements are true?

I. $H$ is closed under polynomial addition.

II. $H$ is closed under scalar multiplication.

III. $H$ is a subspace of $\mathbb{R}_3[t]$.

IV. $H$ is not a subspace of $\mathbb{R}_3[t]$.

1. I only
2. IV only
3. I, II and III only
4. II and IV only
5. I and IV only

**Correct:** 3

**Solution:**
**Step:** A subset is a subspace exactly when it is closed under addition and under scalar multiplication. So we test statements I and II, and then III and IV follow.
**Step:** Two elements of $H$ are $a_1(t^3 + t)$ and $a_2(t^3 + t)$. Their sum is $(a_1 + a_2)(t^3 + t)$, which has the form $a(t^3 + t)$. So $H$ is closed under addition, and I is true.
**Step:** For $k \in \mathbb{R}$, $k \cdot a_1(t^3 + t) = (ka_1)(t^3 + t)$ has the same form, so II is true.
**Step:** Both conditions hold, so $H$ is a subspace: III is true and IV is false. The answer is "I, II and III only" (option 3).

---

:: id=abstract-subspace-02 kp=abstract-subspace d=2 section=abstract-subspace-sec1
? Consider the vector space $\mathbb{R}_2[t]$ of polynomials of degree at most $2$, and its subset $H$ of polynomials $a + bt + ct^2$ whose coefficients $a, b, c$ are all $\ge 0$. Which statements are true?

I. $H$ is closed under polynomial addition.

II. $H$ is closed under scalar multiplication.

III. $H$ is a subspace of $\mathbb{R}_2[t]$.

IV. $H$ is not a subspace of $\mathbb{R}_2[t]$.

1. I, II and III only
2. IV only
3. II and IV only
4. II only
5. I and IV only

**Correct:** 5

**Solution:**
**Step:** The subspace criterion needs closure under addition and under scalar multiplication. We test each.
**Step:** Addition: the coefficients of a sum are sums of coefficients, and a sum of two numbers $\ge 0$ is $\ge 0$. So $H$ is closed under addition, and I is true.
**Step:** Scalar multiplication: the scalar $k = -1$ is allowed. The polynomial $1 + t + t^2$ is in $H$, but $(-1)(1 + t + t^2) = -1 - t - t^2$ has negative coefficients, so it is not in $H$. So II is false.
**Step:** One closure condition fails, so $H$ is not a subspace. III is false and IV is true. The answer is "I and IV only" (option 5).

---

:: id=abstract-subspace-03 kp=abstract-subspace d=1 section=abstract-subspace-sec2
? Consider the vector space $M_2(\mathbb{R})$ of $2 \times 2$ real matrices and its subset $H = \left\{ \begin{bmatrix} 0 & a \\ a & 0 \end{bmatrix} : a \in \mathbb{R} \right\}$. Which statements are true?

I. $H$ is closed under matrix addition.

II. $H$ is closed under scalar multiplication.

III. $H$ is a subspace of $M_2(\mathbb{R})$.

IV. $H$ is not a subspace of $M_2(\mathbb{R})$.

1. I and IV only
2. I, II and III only
3. I only
4. IV only
5. II and IV only

**Correct:** 2

**Solution:**
**Step:** A subset is a subspace exactly when both closure conditions hold. We take general elements of $H$ and test the sum and a multiple.
**Step:** Addition: $\begin{bmatrix} 0 & a \\ a & 0 \end{bmatrix} + \begin{bmatrix} 0 & b \\ b & 0 \end{bmatrix} = \begin{bmatrix} 0 & a + b \\ a + b & 0 \end{bmatrix}$, which is again of the form in $H$. So I is true.
**Step:** Scalar multiplication: $k\begin{bmatrix} 0 & a \\ a & 0 \end{bmatrix} = \begin{bmatrix} 0 & ka \\ ka & 0 \end{bmatrix}$, again in $H$. So II is true.
**Step:** Both conditions hold, so III is true and IV is false (option 2).

---

:: id=abstract-subspace-04 kp=abstract-subspace d=2 section=abstract-subspace-sec2
? Consider the vector space $M_2(\mathbb{R})$ and its subset $H$ of all matrices $A$ with $a_{12} = a_{21} + 1$. Which statements are true?

I. $H$ is closed under matrix addition.

II. $H$ is closed under scalar multiplication.

III. $H$ is a subspace of $M_2(\mathbb{R})$.

IV. $H$ is not a subspace of $M_2(\mathbb{R})$.

1. II and IV only
2. I only
3. I, II and III only
4. IV only
5. I and IV only

**Correct:** 4

**Solution:**
**Step:** The subspace criterion needs both closure conditions. A good first test is the zero matrix, which any subspace must contain: it has $a_{12} = 0$ and $a_{21} + 1 = 1$, so $\mathbf{0} \notin H$. That already shows $H$ is not a subspace, but we still decide I and II.
**Step:** Addition: if $A, B \in H$, then $a_{12} + b_{12} = (a_{21} + 1) + (b_{21} + 1) = (a_{21} + b_{21}) + 2$. For $A + B$ to be in $H$ this would need to be $(a_{21} + b_{21}) + 1$. It is not, so $A + B \notin H$ and I is false.
**Step:** Scalar multiplication: $(kA)_{12} = k(a_{21} + 1) = (kA)_{21} + k$, and this equals $(kA)_{21} + 1$ only for $k = 1$. So with $k = 2$ the multiple leaves $H$, and II is false.
**Step:** Neither condition holds, so III is false and IV is true. The answer is "IV only" (option 4).

---

:: id=abstract-subspace-05 kp=abstract-subspace d=2 section=abstract-subspace-sec3
? Consider the vector space $\mathcal{C}[0, 1]$ of continuous functions $f : [0, 1] \to \mathbb{R}$ and its subset $H = \{f \in \mathcal{C}[0, 1] : f(0) = f(1)\}$. Which statements are true?

I. $H$ is closed under function addition.

II. $H$ is closed under scalar multiplication.

III. $H$ is a subspace of $\mathcal{C}[0, 1]$.

IV. $H$ is not a subspace of $\mathcal{C}[0, 1]$.

1. I, II and III only
2. IV only
3. II and IV only
4. I and IV only
5. II only

**Correct:** 1

**Solution:**
**Step:** Functions are added and scaled pointwise, so $(f + g)(x) = f(x) + g(x)$ and $(kf)(x) = k\,f(x)$. We evaluate at $0$ and $1$ to test the defining condition $f(0) = f(1)$.
**Step:** Addition: for $f, g \in H$, $(f + g)(0) = f(0) + g(0) = f(1) + g(1) = (f + g)(1)$. So $f + g \in H$ and I is true.
**Step:** Scalar multiplication: $(kf)(0) = k\,f(0) = k\,f(1) = (kf)(1)$. So $kf \in H$ and II is true.
**Step:** Both conditions hold, so $H$ is a subspace: III is true and IV is false (option 1).

---

:: id=abstract-subspace-06 kp=abstract-subspace d=4 section=abstract-subspace-sec3
? Consider the vector space $\mathcal{C}[0, 1]$ of continuous functions $f : [0, 1] \to \mathbb{R}$ and its subset $H = \{f \in \mathcal{C}[0, 1] : f(0)\,f(1) = 0\}$. Which statements are true?

I. $H$ is closed under function addition.

II. $H$ is closed under scalar multiplication.

III. $H$ is a subspace of $\mathcal{C}[0, 1]$.

IV. $H$ is not a subspace of $\mathcal{C}[0, 1]$.

1. IV only
2. I and IV only
3. I, II and III only
4. II only
5. II and IV only

**Correct:** 5

**Solution:**
**Step:** The condition is a product, so it is easy to be fooled: a product being $0$ means one of the factors is $0$. We test each closure property, using pointwise operations.
**Step:** Scalar multiplication: if $f(0)f(1) = 0$, then $(kf)(0)\,(kf)(1) = k^2 f(0)f(1) = 0$. So II is true.
**Step:** Addition: let $f(x) = 1 - x$ and $g(x) = x$. Then $f(1) = 0$ so $f(0)f(1) = 0$, and $g(0) = 0$ so $g(0)g(1) = 0$. Both are in $H$. But $f + g$ is the constant function $1$, and $(f + g)(0)\,(f + g)(1) = 1 \cdot 1 = 1 \ne 0$. So $f + g \notin H$, and I is false.
**Step:** One closure condition fails, so $H$ is not a subspace: III is false and IV is true. The answer is "II and IV only" (option 5).
**Step:** Notice that a set can be closed under scalar multiplication and still fail the test. Checking only the scalars, which looks fine here, would have given the wrong verdict.

---

:: id=abstract-subspace-07 kp=abstract-subspace d=3 section=abstract-subspace-sec4
? **From Algebra Exercise Sheet "Linear Algebra" #38(a).** Let $H$ be the set of sequences in $\mathbb{R}^\infty$ that have infinitely many terms equal to $0$. Which statement is correct?

1. $H$ is a subspace, because sums and multiples of such sequences again have infinitely many zeros.
2. $H$ is not a subspace, because the sum of two sequences in $H$ may have no zero terms at all.
3. $H$ is not a subspace, because a scalar multiple of a sequence in $H$ may leave $H$.
4. $H$ is not a subspace, because the zero sequence is not in $H$.
5. $H$ is a subspace, because it contains the zero sequence.

**Correct:** 2

**Solution:**
**Step:** The operations on $\mathbb{R}^\infty$ are termwise, and a subset is a subspace exactly when it is closed under addition and scalar multiplication. We look for a failure.
**Step:** Scalar multiples: a multiple $k(a_n)$ has zeros exactly where $(a_n)$ has zeros, if $k \ne 0$, and it is all zeros when $k = 0$. So $H$ is closed under scalar multiplication, and option 3 is false. The zero sequence has infinitely many zeros, so it is in $H$ and option 4 is false.
**Step:** Addition: take $\mathbf{a} = (1, 0, 1, 0, 1, 0, \dots)$ and $\mathbf{b} = (0, 1, 0, 1, 0, 1, \dots)$. Each has infinitely many zeros. Their sum is $(1, 1, 1, 1, \dots)$, which has no zero terms. So $H$ is not closed under addition (option 2).
**Step:** Contains zero is a necessary condition, not a sufficient one, so option 5 is false. Option 1 claims closure under addition, and the example above is the counterexample.

---

:: id=abstract-subspace-08 kp=abstract-subspace d=2 section=abstract-subspace-sec4
? **From Algebra Exercise Sheet "Linear Algebra" #38(b).** Let $H$ be the set of sequences in $\mathbb{R}^\infty$ that are **eventually zero**: for each sequence there is an $N$ with $a_n = 0$ for all $n \ge N$. Which statement is correct?

1. $H$ is a subspace: the sum of two such sequences is zero beyond the larger of their two $N$s, and a multiple stays zero beyond $N$.
2. $H$ is not a subspace, because the sum of two such sequences may not be eventually zero.
3. $H$ is not a subspace, because it does not contain the zero sequence.
4. $H$ is not a subspace, because it is not closed under scalar multiplication.
5. $H$ is a subspace, but only because it contains the zero sequence.

**Correct:** 1

**Solution:**
**Step:** We test the two closure conditions with general members. Let $(a_n)$ be zero for $n \ge N$ and $(b_n)$ be zero for $n \ge M$.
**Step:** Addition: for $n \ge \max(N, M)$ both $a_n$ and $b_n$ are $0$, so $a_n + b_n = 0$. The sum is eventually zero, so option 2 is false.
**Step:** Scalar multiplication: for $n \ge N$, $ka_n = k \cdot 0 = 0$, so the multiple is eventually zero, and option 4 is false. The zero sequence is zero from the start, so it is in $H$ and option 3 is false.
**Step:** Both conditions hold, so $H$ is a subspace (option 1). Option 5 mixes up a necessary condition with a sufficient one.

---

:: id=abstract-subspace-09 kp=abstract-subspace d=3 section=abstract-subspace-sec4
? **From Algebra Exercise Sheet "Linear Algebra" #38(c).** Let $H$ be the set of non-increasing sequences in $\mathbb{R}^\infty$, that is, sequences with $a_1 \ge a_2 \ge a_3 \ge \cdots$. Which statement is correct?

1. $H$ is a subspace: sums and multiples of non-increasing sequences are non-increasing.
2. $H$ is not a subspace, because the sum of two non-increasing sequences may not be non-increasing.
3. $H$ is not a subspace, because it is not closed under scalar multiplication by negative numbers.
4. $H$ is not a subspace, because the zero sequence is not in $H$.
5. $H$ is not a subspace, because it contains no sequence other than the zero sequence.

**Correct:** 3

**Solution:**
**Step:** We test each closure condition for non-increasing sequences. Addition first: if $a_n \ge a_{n+1}$ and $b_n \ge b_{n+1}$, then adding the two inequalities gives $a_n + b_n \ge a_{n+1} + b_{n+1}$. So the sum is non-increasing, and option 2 is false.
**Step:** The zero sequence satisfies $0 \ge 0 \ge \cdots$, so it is in $H$, and option 4 is false. The sequence $(1, 0, 0, 0, \dots)$ is in $H$, so option 5 is false.
**Step:** Scalar multiplication: multiplying an inequality by a negative number reverses it. Take $\mathbf{a} = (1, 0, 0, 0, \dots) \in H$ and $k = -1$. Then $k\mathbf{a} = (-1, 0, 0, 0, \dots)$ has $-1 \le 0$, so it is increasing at the first step and is not in $H$.
**Step:** So $H$ is closed under addition but not under scalar multiplication, and is not a subspace (option 3). Option 1 overlooks the negative scalars.

---

:: id=abstract-subspace-10 kp=abstract-subspace d=2 section=abstract-subspace-sec4
? **From Algebra Exercise Sheet "Linear Algebra" #38(d).** Let $H$ be the set of **convergent** sequences in $\mathbb{R}^\infty$. Which statement is correct?

1. $H$ is a subspace, because the sum of convergent sequences converges and a multiple of a convergent sequence converges.
2. $H$ is not a subspace, because the sum of two convergent sequences may diverge.
3. $H$ is not a subspace, because a multiple of a convergent sequence may diverge.
4. $H$ is not a subspace, because the zero sequence does not converge.
5. $H$ is a subspace, but only because it contains the zero sequence.

**Correct:** 1

**Solution:**
**Step:** We test both closure conditions, using the limit laws. If $a_n \to L$ and $b_n \to L'$, then $a_n + b_n \to L + L'$. So the sum of two convergent sequences converges, and option 2 is false.
**Step:** For a multiple, $ka_n \to kL$, so it converges for every $k$ and option 3 is false. The zero sequence converges to $0$, so option 4 is false.
**Step:** Both closure conditions hold, so $H$ is a subspace (option 1). Option 5 is wrong since containing the zero vector is not enough.

---

:: id=abstract-subspace-11 kp=abstract-subspace d=3 section=abstract-subspace-sec4
? **From Algebra Exercise Sheet "Linear Algebra" #38(e).** Let $H$ be the set of **arithmetic** sequences in $\mathbb{R}^\infty$, that is, sequences of the form $a_n = a + (n - 1)d$ for some numbers $a$ and $d$. Which statement is correct?

1. $H$ is a subspace: the sum of two arithmetic sequences is arithmetic, and so is a multiple.
2. $H$ is not a subspace, because the sum of two arithmetic sequences with different $d$ is not arithmetic.
3. $H$ is not a subspace, because the zero sequence is not arithmetic.
4. $H$ is not a subspace, because a multiple of an arithmetic sequence may not be arithmetic.
5. $H$ is not a subspace, because the sum has to have the same difference $d$ as both sequences.

**Correct:** 1

**Solution:**
**Step:** A sequence is arithmetic when consecutive terms differ by a constant $d$. We write general members as $a_n = a + (n-1)d$ and $b_n = b + (n-1)e$ and test the closure conditions.
**Step:** Addition: $a_n + b_n = (a + b) + (n - 1)(d + e)$. This has the arithmetic form with first term $a + b$ and difference $d + e$, even when $d \ne e$. So options 2 and 5 are false.
**Step:** Scalar multiplication: $ka_n = ka + (n - 1)(kd)$, again arithmetic. So option 4 is false. The zero sequence has $a = 0$ and $d = 0$, so it is arithmetic and option 3 is false.
**Step:** Both conditions hold, so $H$ is a subspace (option 1). It equals the span of the sequences $(1, 1, 1, \dots)$ and $(0, 1, 2, \dots)$.

---

:: id=abstract-subspace-12 kp=abstract-subspace d=4 section=abstract-subspace-sec4
? **From Algebra Exercise Sheet "Linear Algebra" #38(f).** Let $H$ be the set of **geometric** sequences in $\mathbb{R}^\infty$, that is, sequences of the form $(a, ar, ar^2, ar^3, \dots)$ for some numbers $a$ and $r$. Which statement is correct?

1. $H$ is a subspace: the sum of two geometric sequences is geometric.
2. $H$ is not a subspace, because the sum $(1, 2, 4, 8, \dots) + (1, 3, 9, 27, \dots)$ is not geometric.
3. $H$ is not a subspace, because the zero sequence is not geometric.
4. $H$ is not a subspace, because a multiple of a geometric sequence is not geometric.
5. $H$ is a subspace, because the sum of two geometric sequences with the same $r$ is geometric.

**Correct:** 2

**Solution:**
**Step:** A sequence is geometric when each term is a fixed multiple $r$ of the term before. We test the two closure conditions. A multiple $k(a, ar, ar^2, \dots) = (ka, kar, kar^2, \dots)$ is geometric with the same $r$, and the zero sequence is geometric ($a = 0$). So options 3 and 4 are false.
**Step:** For addition, a sum of geometric sequences with different ratios is the problem. Take $\mathbf{a} = (1, 2, 4, 8, \dots)$ with $r = 2$ and $\mathbf{b} = (1, 3, 9, 27, \dots)$ with $r = 3$.
**Step:** The sum is $(2, 5, 13, 35, \dots)$. The ratio of the first two terms is $\tfrac52$, and the ratio of the next two is $\tfrac{13}{5}$. These differ, so the sum is not geometric.
**Step:** So $H$ is not closed under addition and is not a subspace (option 2). Option 5 is true as a statement, but it does not make $H$ a subspace, because the criterion needs closure for **all** pairs of members.

---

:: id=abstract-subspace-13 kp=abstract-subspace d=3 section=abstract-subspace-sec5
? **From Algebra Exercise Sheet "Linear Algebra" #42(a).** Which set is the smallest subspace of $M_2(\mathbb{R})$ that contains $E_{11} = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$ and $E_{12} = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}$?

1. $\left\{ \begin{bmatrix} a & b \\ 0 & 0 \end{bmatrix} : a, b \in \mathbb{R} \right\}$
2. $\left\{ \begin{bmatrix} a & 0 \\ 0 & b \end{bmatrix} : a, b \in \mathbb{R} \right\}$
3. $\left\{ \begin{bmatrix} a & b \\ b & a \end{bmatrix} : a, b \in \mathbb{R} \right\}$
4. $\left\{ \begin{bmatrix} a & 0 \\ 0 & 0 \end{bmatrix} : a \in \mathbb{R} \right\}$
5. all of $M_2(\mathbb{R})$

**Correct:** 1

**Solution:**
**Step:** The smallest subspace containing some vectors is their span, because every subspace containing them contains all their combinations, and the combinations form a subspace.
**Step:** The general combination is $aE_{11} + bE_{12} = \begin{bmatrix} a & b \\ 0 & 0 \end{bmatrix}$, with $a, b$ any real numbers.
**Step:** So the smallest subspace is the set of matrices with a zero second row (option 1).
**Step:** The other options fail. Option 4 is too small, since it does not contain $E_{12}$. Option 2 does not contain $E_{12}$ either. Option 3 contains $E_{11}$ but not $E_{12}$. Option 5 is a subspace containing both, but not the smallest.

---

:: id=abstract-subspace-14 kp=abstract-subspace d=3 section=abstract-subspace-sec5
? **From Algebra Exercise Sheet "Linear Algebra" #42(b).** Which set is the smallest subspace of $M_2(\mathbb{R})$ that contains $\begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$ and $\begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$?

1. $\left\{ \begin{bmatrix} a & -b \\ b & 0 \end{bmatrix} : a, b \in \mathbb{R} \right\}$
2. $\left\{ \begin{bmatrix} a & b \\ b & 0 \end{bmatrix} : a, b \in \mathbb{R} \right\}$
3. $\left\{ \begin{bmatrix} a & -b \\ -b & 0 \end{bmatrix} : a, b \in \mathbb{R} \right\}$
4. $\left\{ \begin{bmatrix} a & -b \\ b & a \end{bmatrix} : a, b \in \mathbb{R} \right\}$
5. $\left\{ \begin{bmatrix} a & b \\ 0 & 0 \end{bmatrix} : a, b \in \mathbb{R} \right\}$

**Correct:** 1

**Solution:**
**Step:** The smallest subspace containing the two matrices is their span. We write the general combination with numbers $a$ and $b$.
**Step:** $a\begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix} + b\begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix} = \begin{bmatrix} a & -b \\ b & 0 \end{bmatrix}$.
**Step:** The top-right entry is the negative of the bottom-left entry, and the bottom-right entry is $0$ (option 1). Option 2 has the wrong sign pattern: it would need the top-right entry to equal the bottom-left. Option 3 has the entries $-b$ and $-b$, which is not what the combination gives.
**Step:** Option 4 puts $a$ in the bottom-right corner, but both matrices have $0$ there. Option 5 forces the bottom row to $0$, which the second matrix contradicts, since its bottom row is $(1, 0)$.

---

:: id=abstract-subspace-15 kp=abstract-subspace d=2 section=abstract-subspace-sec5
? **From Algebra Exercise Sheet "Linear Algebra" #42(c).** Which set is the smallest subspace of $M_2(\mathbb{R})$ that contains $\begin{bmatrix} 1 & -1 \\ 1 & 0 \end{bmatrix}$?

1. $\left\{ k\begin{bmatrix} 1 & -1 \\ 1 & 0 \end{bmatrix} : k \in \mathbb{R} \right\}$
2. $\left\{ \begin{bmatrix} a & -1 \\ 1 & 0 \end{bmatrix} : a \in \mathbb{R} \right\}$
3. $\left\{ \begin{bmatrix} a & -b \\ b & 0 \end{bmatrix} : a, b \in \mathbb{R} \right\}$
4. $\left\{ \begin{bmatrix} 1 & -1 \\ 1 & 0 \end{bmatrix} \right\}$
5. $\left\{ \begin{bmatrix} a & -a \\ a & a \end{bmatrix} : a \in \mathbb{R} \right\}$

**Correct:** 1

**Solution:**
**Step:** A subspace containing a matrix $M$ must contain every multiple $kM$, because it is closed under scalar multiplication. And the set of all multiples is already a subspace, since $kM + k'M = (k + k')M$ and $c(kM) = (ck)M$.
**Step:** So the smallest subspace is the span of the single matrix: all multiples $kM$ (option 1), which is a line through the origin in the space of matrices.
**Step:** Option 4 is just one matrix, so it is not closed under scalar multiplication. Option 2 fixes the entries $-1$ and $1$, so it misses $2M$. Option 3 is a plane and is larger than needed. Option 5 has $a$ in the bottom-right corner, but $M$ has $0$ there.

---

:: id=abstract-subspace-16 kp=abstract-subspace d=4 section=abstract-subspace-sec5
? **From Algebra Exercise Sheet "Linear Algebra" #42(d).** Which set is the smallest subspace of $M_2(\mathbb{R})$ that contains $\begin{bmatrix} 1 & 2 \\ 0 & 0 \end{bmatrix}$, $\begin{bmatrix} 0 & -1 \\ 0 & 2 \end{bmatrix}$ and $\begin{bmatrix} -1 & 0 \\ 0 & 1 \end{bmatrix}$?

1. all upper-triangular matrices $\begin{bmatrix} a & b \\ 0 & c \end{bmatrix}$
2. all matrices with zero second row $\begin{bmatrix} a & b \\ 0 & 0 \end{bmatrix}$
3. all diagonal matrices $\begin{bmatrix} a & 0 \\ 0 & c \end{bmatrix}$
4. all symmetric matrices $\begin{bmatrix} a & b \\ b & c \end{bmatrix}$
5. all of $M_2(\mathbb{R})$

**Correct:** 1

**Solution:**
**Step:** The smallest subspace is the span of the three matrices. All three have a $0$ in the bottom-left corner, so every combination has a $0$ there. So the span lies inside the upper-triangular matrices, and options 4 and 5 are too large to be the smallest, because those contain matrices with non-zero bottom-left entry.
**Step:** The upper-triangular matrices form a $3$-dimensional space, with coordinates $(a, b, c)$ for $\begin{bmatrix} a & b \\ 0 & c \end{bmatrix}$. The three matrices have coordinates $(1, 2, 0)$, $(0, -1, 2)$ and $(-1, 0, 1)$.
**Step:** They are independent if the determinant of these three rows is not $0$. Expanding along the first row, $\det = 1\,(-1 \cdot 1 - 2 \cdot 0) - 2\,(0 \cdot 1 - 2 \cdot (-1)) + 0 = -1 - 4 = -5 \ne 0$.
**Step:** Three independent vectors in a $3$-dimensional space span it, so the span is all upper-triangular matrices (option 1). Option 2 and option 3 are only $2$-dimensional, so they cannot contain three independent matrices.

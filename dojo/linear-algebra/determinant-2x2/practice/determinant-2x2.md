:: id=determinant-2x2-01 kp=determinant-2x2 d=2 section=determinant-2x2-sec1
? **From Algebra Final Exam WS22/23 Q1.** A $2 \times 2$ matrix is invertible exactly when its determinant is not zero (we will prove this later in the course). Decide whether the statement is true:

$$\begin{bmatrix} -2 & 8 \\ 1 & 2 \end{bmatrix} \text{ is invertible.}$$

1. True, because its determinant is $-12$, which is not zero
2. False, because its determinant is $-12$, which is negative
3. False, because its determinant is $0$
4. True, because its determinant is $4$, which is not zero
5. False, because the matrix is not symmetric

**Correct:** 1

**Solution:**
**Step:** For a $2 \times 2$ matrix, $\begin{vmatrix} a & b \\ c & d \end{vmatrix} = ad - bc$, and the matrix is invertible exactly when this number is not $0$. So we compute the determinant and compare it with zero.
**Step:** Here $a = -2$, $b = 8$, $c = 1$, $d = 2$, so $ad - bc = (-2)(2) - 8 \cdot 1 = -4 - 8 = -12$.
**Step:** The determinant is $-12 \ne 0$, so the matrix is invertible and the statement is true. The sign of a determinant does not matter here, only whether it is zero, which rules out option 2.
**Step:** Option 4 comes from adding the two products ($-4 + 8$) instead of subtracting. Option 5 confuses invertible with symmetric: neither property implies the other.

---

:: id=determinant-2x2-02 kp=determinant-2x2 d=1 section=determinant-2x2-sec1
? Find $\det(A)$, where

$$A = \begin{bmatrix} 4 & 3 \\ 5 & 0 \end{bmatrix}.$$

**Answer:** -15

**Solution:**
**Step:** For a $2 \times 2$ matrix the determinant is $\begin{vmatrix} a & b \\ c & d \end{vmatrix} = ad - bc$: the main-diagonal product minus the other-diagonal product.
**Step:** Here $a = 4$, $b = 3$, $c = 5$, $d = 0$, so $\det(A) = 4 \cdot 0 - 3 \cdot 5$.
**Step:** The main diagonal contains a zero, so $ad = 0$ and the determinant is $0 - 15 = -15$.

---

:: id=determinant-2x2-03 kp=determinant-2x2 d=2 section=determinant-2x2-sec1
? Calculate

$$\begin{vmatrix} 3 & -5 \\ -2 & 6 \end{vmatrix}.$$

**Answer:** 8

**Solution:**
**Step:** The determinant of $\begin{bmatrix} a & b \\ c & d \end{bmatrix}$ is $ad - bc$. We read the entries $a = 3$, $b = -5$, $c = -2$, $d = 6$ and substitute, keeping brackets round the negatives.
**Step:** The main diagonal gives $3 \cdot 6 = 18$. The other diagonal gives $(-5)(-2) = 10$, because a negative times a negative is positive.
**Step:** Subtract the other-diagonal product from the main-diagonal product: $18 - 10 = 8$.

---

:: id=determinant-2x2-04 kp=determinant-2x2 d=2 section=determinant-2x2-sec1
? Calculate

$$\begin{vmatrix} -4 & 7 \\ -3 & -2 \end{vmatrix}.$$

**Answer:** 29

**Solution:**
**Step:** Use $\begin{vmatrix} a & b \\ c & d \end{vmatrix} = ad - bc$ with $a = -4$, $b = 7$, $c = -3$, $d = -2$.
**Step:** The main-diagonal product is $(-4)(-2) = 8$. The other-diagonal product is $7 \cdot (-3) = -21$.
**Step:** Subtracting a negative number adds it: $8 - (-21) = 29$. A common slip is to subtract $21$ instead of adding it, which would give $-13$.

---

:: id=determinant-2x2-05 kp=determinant-2x2 d=1 section=determinant-2x2-sec1
? Calculate

$$\begin{vmatrix} 0 & -3 \\ 4 & 6 \end{vmatrix}.$$

**Answer:** 12

**Solution:**
**Step:** The determinant of a $2 \times 2$ matrix is $ad - bc$, where $a, b$ are the top row and $c, d$ the bottom row.
**Step:** Here $a = 0$, $b = -3$, $c = 4$, $d = 6$. The main diagonal gives $0 \cdot 6 = 0$, and the other diagonal gives $(-3) \cdot 4 = -12$.
**Step:** So the determinant is $0 - (-12) = 12$.

---

:: id=determinant-2x2-06 kp=determinant-2x2 d=1 section=determinant-2x2-sec2
? Calculate

$$\begin{vmatrix} \sqrt{3} & 4 \\ 2 & \sqrt{3} \end{vmatrix}.$$

**Answer:** -5

**Solution:**
**Step:** The formula is $\begin{vmatrix} a & b \\ c & d \end{vmatrix} = ad - bc$. The entries may be roots, but the formula does not change.
**Step:** The main diagonal gives $\sqrt{3}\cdot\sqrt{3} = 3$, because a square root times itself gives back the number. The other diagonal gives $4 \cdot 2 = 8$.
**Step:** So the determinant is $3 - 8 = -5$.

---

:: id=determinant-2x2-07 kp=determinant-2x2 d=2 section=determinant-2x2-sec2
? Calculate

$$\begin{vmatrix} \sqrt{3} & 4 \\ 1 & 5 \end{vmatrix}.$$

Enter the exact value.

**Answer:** 5\sqrt{3}-4

**Solution:**
**Step:** Use $\begin{vmatrix} a & b \\ c & d \end{vmatrix} = ad - bc$ with $a = \sqrt{3}$, $b = 4$, $c = 1$, $d = 5$.
**Step:** The main diagonal gives $\sqrt{3}\cdot 5 = 5\sqrt{3}$ and the other diagonal gives $4 \cdot 1 = 4$.
**Step:** The determinant is $5\sqrt{3} - 4$. The two terms are not like terms (one has a root, one does not), so the expression cannot be simplified further.

---

:: id=determinant-2x2-08 kp=determinant-2x2 d=2 section=determinant-2x2-sec2
? Let

$$Z = \begin{bmatrix} \sqrt{m} & 2n \\ n^2 & \sqrt{m} \end{bmatrix},$$

with $m \ge 0$. Find $\det(Z)$ as an expression in $m$ and $n$.

**Answer:** m-2n^3

**Solution:**
**Step:** The determinant is $ad - bc$. When the entries are letters, the answer is an expression instead of a number, and we simplify it as far as we can.
**Step:** The main diagonal gives $\sqrt{m}\cdot\sqrt{m} = m$ (since $m \ge 0$). The other diagonal gives $2n \cdot n^2 = 2n^3$, because the powers of $n$ combine as $n \cdot n^2 = n^3$.
**Step:** Subtracting the second product from the first gives $\det(Z) = m - 2n^3$. The two terms have different letters, so they cannot be combined.

---

:: id=determinant-2x2-09 kp=determinant-2x2 d=3 section=determinant-2x2-sec2
? Calculate

$$\begin{vmatrix} \tfrac12 & 3 \\ -4 & \tfrac23 \end{vmatrix}.$$

Enter the exact value as a fraction.

**Answer:** \frac{37}{3}

**Solution:**
**Step:** The determinant is $ad - bc$. With fractions we multiply across and then subtract using a common denominator.
**Step:** The main diagonal gives $\tfrac12 \cdot \tfrac23 = \tfrac{2}{6} = \tfrac13$. The other diagonal gives $3 \cdot (-4) = -12$.
**Step:** Subtract: $\tfrac13 - (-12) = \tfrac13 + 12 = \tfrac13 + \tfrac{36}{3}$.
**Step:** So the determinant is $\tfrac{37}{3}$. Check by size: $12$ plus a little less than $\tfrac12$ is about $12.3$, and $\tfrac{37}{3} \approx 12.33$ ✓.

---

:: id=determinant-2x2-10 kp=determinant-2x2 d=1 section=determinant-2x2-sec3
? If

$$C = \begin{bmatrix} 3 & -2 \\ 5 & k \end{bmatrix} \quad \text{and} \quad \det(C) = 4,$$

what is the value of $k$?

**Answer:** -2

**Solution:**
**Step:** The determinant is $ad - bc$. We write it for this matrix as an expression in $k$, set it equal to the given value, and solve for $k$.
**Step:** Here $a = 3$, $b = -2$, $c = 5$, $d = k$, so $\det(C) = 3k - (-2)\cdot 5 = 3k + 10$.
**Step:** Set $3k + 10 = 4$. Subtract $10$ to get $3k = -6$, so $k = -2$. Check: $3(-2) + 10 = 4$ ✓.

---

:: id=determinant-2x2-11 kp=determinant-2x2 d=2 section=determinant-2x2-sec3
? If

$$A = \begin{bmatrix} 2k & 3 \\ k+1 & 4 \end{bmatrix} \quad \text{and} \quad \det(A) = 12,$$

what is the value of $k$?

**Answer:** 3

**Solution:**
**Step:** The determinant is $ad - bc$. Here an entry has an expression in $k$, so we expand with brackets: $a = 2k$, $b = 3$, $c = k + 1$, $d = 4$.
**Step:** $\det(A) = 2k \cdot 4 - 3(k+1) = 8k - 3k - 3 = 5k - 3$. The bracket must be distributed to both terms, including the sign.
**Step:** Set $5k - 3 = 12$, so $5k = 15$ and $k = 3$. Check: $5 \cdot 3 - 3 = 12$ ✓.

---

:: id=determinant-2x2-12 kp=determinant-2x2 d=3 section=determinant-2x2-sec3
? If

$$A = \begin{bmatrix} 1-t & 3 \\ t & 2+t \end{bmatrix} \quad \text{and} \quad \det(A) = 6,$$

what is the value of $t$?

**Answer:** -2

**Solution:**
**Step:** The determinant is $ad - bc$, with $a = 1 - t$, $b = 3$, $c = t$, $d = 2 + t$. This time the unknown appears in several entries, so we expect a quadratic.
**Step:** Expand the main diagonal: $(1-t)(2+t) = 2 + t - 2t - t^2 = 2 - t - t^2$. The other diagonal is $3t$.
**Step:** $\det(A) = 2 - t - t^2 - 3t = 2 - 4t - t^2$. Setting it equal to $6$ gives $-t^2 - 4t - 4 = 0$, that is $t^2 + 4t + 4 = 0$.
**Step:** This factors as $(t + 2)^2 = 0$, so the only solution is $t = -2$. Check: $(1+2)(2-2) - 3(-2) = 0 + 6 = 6$ ✓.

---

:: id=determinant-2x2-13 kp=determinant-2x2 d=4 section=determinant-2x2-sec3
? If

$$A = \begin{bmatrix} k & 4 \\ 1 & k-6 \end{bmatrix} \quad \text{and} \quad \det(A) = -13,$$

what is the value of $k$?

**Answer:** 3

**Solution:**
**Step:** The determinant is $ad - bc$. With $a = k$, $b = 4$, $c = 1$, $d = k - 6$, the unknown sits in two entries, so the equation will be quadratic.
**Step:** $\det(A) = k(k-6) - 4 \cdot 1 = k^2 - 6k - 4$.
**Step:** Set $k^2 - 6k - 4 = -13$ and move everything to one side: $k^2 - 6k + 9 = 0$.
**Step:** This is a perfect square, $(k-3)^2 = 0$, so $k = 3$ is the only solution.
**Step:** Check: with $k = 3$ the matrix is $\begin{bmatrix} 3 & 4 \\ 1 & -3 \end{bmatrix}$ and $3(-3) - 4 \cdot 1 = -13$ ✓.

---

:: id=determinant-2x2-14 kp=determinant-2x2 d=4 section=determinant-2x2-sec2
? Let

$$M = \begin{bmatrix} a+b & a \\ b & a-b \end{bmatrix}.$$

Find $\det(M)$ as an expression in $a$ and $b$.

**Answer:** a^2-b^2-ab

**Solution:**
**Step:** The determinant is $ad - bc$. Here the four entries are themselves expressions: the top-left entry is $a + b$, the top-right is $a$, the bottom-left is $b$, the bottom-right is $a - b$.
**Step:** The main diagonal gives $(a+b)(a-b) = a^2 - b^2$ (the middle terms $-ab$ and $+ab$ cancel).
**Step:** The other diagonal gives $a \cdot b = ab$.
**Step:** So $\det(M) = (a^2 - b^2) - ab = a^2 - b^2 - ab$. Check with $a = 2$, $b = 1$: the matrix is $\begin{bmatrix} 3 & 2 \\ 1 & 1 \end{bmatrix}$ with determinant $3 - 2 = 1$, and $4 - 1 - 2 = 1$ ✓.

---

:: id=determinant-2x2-15 kp=determinant-2x2 d=4 section=determinant-2x2-sec2
? Calculate

$$\begin{vmatrix} \sqrt{6} & \sqrt{2} \\ \sqrt{3} & 1 \end{vmatrix}.$$

**Answer:** 0

**Solution:**
**Step:** The determinant is $ad - bc$, with $a = \sqrt{6}$, $b = \sqrt{2}$, $c = \sqrt{3}$, $d = 1$. Both products involve roots, so we must simplify them before subtracting.
**Step:** The main diagonal gives $\sqrt{6}\cdot 1 = \sqrt{6}$.
**Step:** The other diagonal gives $\sqrt{2}\cdot\sqrt{3} = \sqrt{6}$, using $\sqrt{p}\sqrt{q} = \sqrt{pq}$.
**Step:** The two products are equal, so $\det = \sqrt{6} - \sqrt{6} = 0$. Check: row 1 is $\sqrt{2}$ times row 2, since $\sqrt{2}\cdot\sqrt{3} = \sqrt{6}$ and $\sqrt{2}\cdot 1 = \sqrt{2}$. Rows that are multiples of each other are exactly the case where the cross products cancel.

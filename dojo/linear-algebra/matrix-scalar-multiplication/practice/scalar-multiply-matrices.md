:: id=scalar-multiply-matrices-01 kp=scalar-multiply-matrices d=1 section=scalar-multiply-matrices-sec1
? Calculate $-3A$, where

$$A = \begin{bmatrix} 2 & -4 \\ 1 & 0 \end{bmatrix}.$$

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} -6 & 12 \\ -3 & 0 \end{pmatrix}

**Solution:**
**Step:** To multiply a matrix by a scalar $c$, multiply every entry by $c$: $(cA)_{ij} = c\,a_{ij}$. The result has the same size as $A$, here $2 \times 2$.
**Step:** Top row: $(-3)(2) = -6$ and $(-3)(-4) = 12$. A negative times a negative is positive.
**Step:** Bottom row: $(-3)(1) = -3$ and $(-3)(0) = 0$. The zero entry stays zero whatever the scalar is.

---

:: id=scalar-multiply-matrices-02 kp=scalar-multiply-matrices d=1 section=scalar-multiply-matrices-sec1
? Calculate $7A$, where

$$A = \begin{bmatrix} 1 & 2 & 0 \\ -1 & 3 & 4 \end{bmatrix}.$$

Enter a $2 \times 3$ matrix.

**Answer:** \begin{pmatrix} 7 & 14 & 0 \\ -7 & 21 & 28 \end{pmatrix}

**Solution:**
**Step:** The scalar multiple $cA$ has entries $c\,a_{ij}$: every entry of $A$ is multiplied by $c$, and the size stays the same. Here $c = 7$ and $A$ is $2 \times 3$.
**Step:** Row 1: $7 \cdot 1 = 7$, $7 \cdot 2 = 14$ and $7 \cdot 0 = 0$.
**Step:** Row 2: $7 \cdot (-1) = -7$, $7 \cdot 3 = 21$ and $7 \cdot 4 = 28$. The scalar must multiply all six entries, so none is left unchanged.

---

:: id=scalar-multiply-matrices-03 kp=scalar-multiply-matrices d=2 section=scalar-multiply-matrices-sec1
? Calculate $12E$, where

$$E = \begin{bmatrix} \tfrac12 & -\tfrac13 \\ \tfrac34 & 2 \\ 0 & -\tfrac56 \end{bmatrix}.$$

Enter a $3 \times 2$ matrix.

**Answer:** \begin{pmatrix} 6 & -4 \\ 9 & 24 \\ 0 & -10 \end{pmatrix}

**Solution:**
**Step:** The rule is $(cE)_{ij} = c\,e_{ij}$: every entry is multiplied by $c = 12$, and the size of $E$, $3 \times 2$, is kept. The scalar $12$ is a common multiple of the denominators $2$, $3$, $4$ and $6$, so each product is a whole number.
**Step:** Row 1: $12 \cdot \tfrac12 = 6$ and $12 \cdot \left(-\tfrac13\right) = -4$. Row 2: $12 \cdot \tfrac34 = 9$ and $12 \cdot 2 = 24$.
**Step:** Row 3: $12 \cdot 0 = 0$ and $12 \cdot \left(-\tfrac56\right) = -10$. Each fraction was multiplied by $12$ by dividing $12$ by the denominator first, then multiplying by the numerator.

---

:: id=scalar-multiply-matrices-04 kp=scalar-multiply-matrices d=1 section=scalar-multiply-matrices-sec2
? If $kA = B$, where $A = \begin{bmatrix} -2 & 0 & 6 \end{bmatrix}$ and $B = \begin{bmatrix} -14 & 0 & 42 \end{bmatrix}$, find $k$.

**Answer:** 7

**Solution:**
**Step:** The entries of $kA$ are $k\,a_{ij}$, and these must equal the entries of $B$ in every position. So $k\,a_{ij} = b_{ij}$ for each $i, j$, and we may solve it at any position where $a_{ij} \ne 0$.
**Step:** The first entry of $A$ is $-2$, which is nonzero, so $-2k = -14$ and $k = 7$. We avoid the middle entry, because $k \cdot 0 = 0$ holds for every $k$.
**Step:** Check with the last position: $6 \cdot 7 = 42$, which is the last entry of $B$. So $k = 7$.

---

:: id=scalar-multiply-matrices-05 kp=scalar-multiply-matrices d=2 section=scalar-multiply-matrices-sec2
? If $kA = B$, where

$$A = \begin{bmatrix} 4 & -8 \\ 12 & 20 \end{bmatrix}, \qquad B = \begin{bmatrix} 1 & -2 \\ 3 & 5 \end{bmatrix},$$

find $k$.

**Answer:** \frac{1}{4}

**Solution:**
**Step:** The matrix equation $kA = B$ says $k\,a_{ij} = b_{ij}$ at every position. So we solve one position with $a_{ij} \ne 0$ and then confirm the others.
**Step:** The top-left entries give $4k = 1$, so $k = \tfrac14$.
**Step:** Check the other three positions: $-8 \cdot \tfrac14 = -2$, $12 \cdot \tfrac14 = 3$ and $20 \cdot \tfrac14 = 5$. All three match $B$, so $k = \tfrac14$.

---

:: id=scalar-multiply-matrices-06 kp=scalar-multiply-matrices d=3 section=scalar-multiply-matrices-sec2
? If $kA = B$, where

$$A = \begin{bmatrix} 3 & -6 \\ 9 & 15 \end{bmatrix}, \qquad B = \begin{bmatrix} -1 & 2 \\ -3 & -5 \end{bmatrix},$$

find $k$.

**Answer:** -\frac{1}{3}

**Solution:**
**Step:** From $kA = B$ we get $k\,a_{ij} = b_{ij}$ at each position. We choose a position where $a_{ij} \ne 0$, and every entry of $A$ is nonzero here.
**Step:** The top-left entries give $3k = -1$, so $k = -\tfrac13$. The scalar is negative, because the entries of $B$ have the opposite signs to those of $A$.
**Step:** Check another position: $-6 \cdot \left(-\tfrac13\right) = 2$, and $15 \cdot \left(-\tfrac13\right) = -5$. Both match $B$.
**Step:** A shortcut that also works here: every entry of $B$ is $-\tfrac13$ times the entry of $A$ above it, so one ratio $b_{ij}/a_{ij}$ gives the whole answer.

---

:: id=scalar-multiply-matrices-07 kp=scalar-multiply-matrices d=4 section=scalar-multiply-matrices-sec2
? If $kA = B$, where

$$A = \begin{bmatrix} 0 & 6 & -4 \\ 10 & 0 & 2 \end{bmatrix}, \qquad B = \begin{bmatrix} 0 & -9 & 6 \\ -15 & 0 & -3 \end{bmatrix},$$

find $k$.

**Answer:** -\frac{3}{2}

**Solution:**
**Step:** The equation $kA = B$ means $k\,a_{ij} = b_{ij}$ at every position. This time $A$ has zeros, and at a zero entry the equation is $k \cdot 0 = 0$, which holds for every $k$ and gives no information. So we must choose a nonzero entry of $A$.
**Step:** The top-left entries are $0$ and $0$, so we skip that position. The next entry of the top row is $6$ in $A$ and $-9$ in $B$, so $6k = -9$ and $k = -\tfrac96 = -\tfrac32$.
**Step:** Check with every other nonzero position: $-4 \cdot \left(-\tfrac32\right) = 6$, $10 \cdot \left(-\tfrac32\right) = -15$ and $2 \cdot \left(-\tfrac32\right) = -3$. All match $B$.
**Step:** The zeros of $B$ are in the same positions as the zeros of $A$, which is what a scalar multiple must do, since $k \cdot 0 = 0$. If the zeros had been in different places, no scalar $k$ could work.

---

:: id=scalar-multiply-matrices-08 kp=scalar-multiply-matrices d=2 section=scalar-multiply-matrices-sec3
? Calculate $3P - 2Q$, where

$$P = \begin{bmatrix} 2 & -1 \\ 0 & 4 \end{bmatrix}, \qquad Q = \begin{bmatrix} 5 & 1 \\ -3 & 2 \end{bmatrix}.$$

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} -4 & -5 \\ 6 & 8 \end{pmatrix}

**Solution:**
**Step:** A combination $c_1 P - c_2 Q$ is worked out by scaling each matrix first and then subtracting the scaled matrices entry by entry. Both matrices are $2 \times 2$, so the result is defined.
**Step:** Scale: $3P = \begin{bmatrix} 6 & -3 \\ 0 & 12 \end{bmatrix}$ and $2Q = \begin{bmatrix} 10 & 2 \\ -6 & 4 \end{bmatrix}$.
**Step:** Subtract entry by entry: $6 - 10 = -4$, $-3 - 2 = -5$, $0 - (-6) = 6$ and $12 - 4 = 8$.

---

:: id=scalar-multiply-matrices-09 kp=scalar-multiply-matrices d=2 section=scalar-multiply-matrices-sec3
? Calculate $\tfrac12 A + 4B$, where

$$A = \begin{bmatrix} 6 & -2 \\ 8 & 10 \end{bmatrix}, \qquad B = \begin{bmatrix} \tfrac14 & 0 \\ -\tfrac12 & 1 \end{bmatrix}.$$

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} 4 & -1 \\ 2 & 9 \end{pmatrix}

**Solution:**
**Step:** To find a linear combination, scale each matrix by its scalar and add the results entry by entry. Both matrices are $2 \times 2$, so the sum is defined and is $2 \times 2$.
**Step:** $\tfrac12 A = \begin{bmatrix} 3 & -1 \\ 4 & 5 \end{bmatrix}$ (halve every entry) and $4B = \begin{bmatrix} 1 & 0 \\ -2 & 4 \end{bmatrix}$.
**Step:** Add: $3 + 1 = 4$, $-1 + 0 = -1$, $4 + (-2) = 2$ and $5 + 4 = 9$.

---

:: id=scalar-multiply-matrices-10 kp=scalar-multiply-matrices d=2 section=scalar-multiply-matrices-sec3
? **From Algebra Exercise Sheet "Matrices" #1.** Calculate

$$\begin{bmatrix} 1 & 0 \\ 2 & 1 \\ 2 & 3 \end{bmatrix} + 3\begin{bmatrix} 1 & 1 \\ 2 & 5 \\ 1 & 6 \end{bmatrix}.$$

Enter a $3 \times 2$ matrix.

**Answer:** \begin{pmatrix} 4 & 3 \\ 8 & 16 \\ 5 & 21 \end{pmatrix}

**Solution:**
**Step:** The expression is a sum of a matrix and a scalar multiple of a matrix. Scalar multiplication is done first, then the matrices are added entry by entry. Both are $3 \times 2$ (and the scalar keeps the size), so the sum exists.
**Step:** Scale: $3\begin{bmatrix} 1 & 1 \\ 2 & 5 \\ 1 & 6 \end{bmatrix} = \begin{bmatrix} 3 & 3 \\ 6 & 15 \\ 3 & 18 \end{bmatrix}$. Only the second matrix is scaled; the first is not multiplied by $3$.
**Step:** Add: row 1: $1 + 3 = 4$ and $0 + 3 = 3$; row 2: $2 + 6 = 8$ and $1 + 15 = 16$; row 3: $2 + 3 = 5$ and $3 + 18 = 21$.

---

:: id=scalar-multiply-matrices-11 kp=scalar-multiply-matrices d=3 section=scalar-multiply-matrices-sec3
? **From Algebra Exercise Sheet "Linear Algebra" #8(b).** Let

$$D = \begin{bmatrix} 1 & 5 & 2 \\ -1 & 0 & 1 \\ 3 & 2 & 4 \end{bmatrix}, \qquad E = \begin{bmatrix} 6 & 1 & 3 \\ -1 & 1 & 2 \\ 4 & 1 & 3 \end{bmatrix}.$$

Calculate $3D - 2E$.

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} -9 & 13 & 0 \\ -1 & -2 & -1 \\ 1 & 4 & 6 \end{pmatrix}

**Solution:**
**Step:** For a combination $c_1 D - c_2 E$ we scale each matrix and then subtract entry by entry. Both are $3 \times 3$, so $3D - 2E$ is defined and is $3 \times 3$.
**Step:** Scale $D$ by $3$: $3D = \begin{bmatrix} 3 & 15 & 6 \\ -3 & 0 & 3 \\ 9 & 6 & 12 \end{bmatrix}$. Scale $E$ by $2$: $2E = \begin{bmatrix} 12 & 2 & 6 \\ -2 & 2 & 4 \\ 8 & 2 & 6 \end{bmatrix}$.
**Step:** Subtract entry by entry. Row 1: $3 - 12 = -9$, $15 - 2 = 13$, $6 - 6 = 0$. Row 2: $-3 - (-2) = -1$, $0 - 2 = -2$, $3 - 4 = -1$.
**Step:** Row 3: $9 - 8 = 1$, $6 - 2 = 4$, $12 - 6 = 6$. Check one entry from the original definition: top-left is $3 \cdot 1 - 2 \cdot 6 = -9$.

---

:: id=scalar-multiply-matrices-12 kp=scalar-multiply-matrices d=4 section=scalar-multiply-matrices-sec3
? Calculate $2A - 3B + 4C$, where

$$A = \begin{bmatrix} 1 & -2 & 0 \\ 3 & 1 & -1 \end{bmatrix}, \quad B = \begin{bmatrix} 0 & 1 & -4 \\ 2 & -2 & 1 \end{bmatrix}, \quad C = \begin{bmatrix} -1 & 3 & 2 \\ 0 & -1 & 5 \end{bmatrix}.$$

Enter a $2 \times 3$ matrix.

**Answer:** \begin{pmatrix} -2 & 5 & 20 \\ 0 & 4 & 15 \end{pmatrix}

**Solution:**
**Step:** A combination of three matrices of the same size is found by scaling each one and then adding and subtracting entry by entry. All three are $2 \times 3$, so the result is $2 \times 3$.
**Step:** Scale each matrix. $2A = \begin{bmatrix} 2 & -4 & 0 \\ 6 & 2 & -2 \end{bmatrix}$, $3B = \begin{bmatrix} 0 & 3 & -12 \\ 6 & -6 & 3 \end{bmatrix}$ and $4C = \begin{bmatrix} -4 & 12 & 8 \\ 0 & -4 & 20 \end{bmatrix}$.
**Step:** Combine entry by entry, $2A - 3B + 4C$. Top row: $2 - 0 + (-4) = -2$, $-4 - 3 + 12 = 5$, $0 - (-12) + 8 = 20$.
**Step:** Bottom row: $6 - 6 + 0 = 0$, $2 - (-6) + (-4) = 4$, $-2 - 3 + 20 = 15$. The sign of $3B$ is easy to lose: its negative entries become additions.

---

:: id=scalar-multiply-matrices-13 kp=scalar-multiply-matrices d=4 section=scalar-multiply-matrices-sec3
? Calculate $\tfrac23 A - \tfrac12 B$, where

$$A = \begin{bmatrix} 3 & -6 \\ 9 & 0 \end{bmatrix}, \qquad B = \begin{bmatrix} 4 & -2 \\ -6 & 8 \end{bmatrix}.$$

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} 0 & -3 \\ 9 & -4 \end{pmatrix}

**Solution:**
**Step:** We scale each matrix by its fraction and then subtract. Both are $2 \times 2$, so the combination is defined. Because $A$'s entries are multiples of $3$ and $B$'s are even, the fractions will clear.
**Step:** $\tfrac23 A$: multiply each entry by $\tfrac23$. $\tfrac23 \cdot 3 = 2$, $\tfrac23 \cdot (-6) = -4$, $\tfrac23 \cdot 9 = 6$ and $\tfrac23 \cdot 0 = 0$, so $\tfrac23 A = \begin{bmatrix} 2 & -4 \\ 6 & 0 \end{bmatrix}$.
**Step:** $\tfrac12 B = \begin{bmatrix} 2 & -1 \\ -3 & 4 \end{bmatrix}$. Subtract entry by entry: $2 - 2 = 0$, $-4 - (-1) = -3$, $6 - (-3) = 9$ and $0 - 4 = -4$.
**Step:** The answer has the same size as $A$ and $B$. A quick check: bottom-left is $\tfrac23 \cdot 9 - \tfrac12 \cdot (-6) = 6 + 3 = 9$, which matches.

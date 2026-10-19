:: id=determinant-by-elimination-01 kp=determinant-by-elimination d=4 section=determinant-by-elimination-sec3
? **From Algebra Exercise Sheet "Matrices" #18(f).** Let $D_n$ be the determinant of the $n\times n$ matrix with $1$ on the diagonal, $1$ directly above the diagonal and $-1$ directly below it, and $0$ elsewhere. For $n = 4$ it is

$$\begin{bmatrix} 1 & 1 & 0 & 0 \\ -1 & 1 & 1 & 0 \\ 0 & -1 & 1 & 1 \\ 0 & 0 & -1 & 1 \end{bmatrix}.$$

Find $D_6$.

**Answer:** 13

**Solution:**
**Step:** Look for a relation between $D_n$ and smaller determinants. Expand along row $1$, which has only two nonzero entries, the $1$ in column $1$ and the $1$ in column $2$. The first term is $1\cdot D_{n-1}$, because deleting row $1$ and column $1$ leaves the same pattern of size $n-1$.
**Step:** The second term uses the entry in position $(1,2)$, with sign $-1$, times the determinant $N$ left after deleting row $1$ and column $2$. The first column of $N$ is $(-1,\ 0,\ \dots,\ 0)$, so expanding $N$ along that column gives $N = (-1)\cdot D_{n-2}$.
**Step:** Putting the two terms together, $D_n = D_{n-1} - (1)(-D_{n-2}) = D_{n-1} + D_{n-2}$. The start values are $D_1 = 1$ and $D_2 = 1\cdot 1 - 1\cdot(-1) = 2$.
**Step:** Now step up with the relation: $D_3 = 2 + 1 = 3$, $D_4 = 3 + 2 = 5$, $D_5 = 5 + 3 = 8$ and $D_6 = 8 + 5 = 13$. These are Fibonacci numbers, so $D_n = F_{n+1}$.

---

:: id=determinant-by-elimination-02 kp=determinant-by-elimination d=3 section=determinant-by-elimination-sec3
? **From Algebra Exercise Sheet "Matrices" #18(f).** Let $D_n$ be the determinant of the $n\times n$ matrix with $1$ on the diagonal, $1$ directly above the diagonal and $-1$ directly below it, and $0$ elsewhere. Expanding along the first row, which relation holds for $n \ge 3$?

1. $D_n = D_{n-1} + D_{n-2}$
2. $D_n = D_{n-1} - D_{n-2}$
3. $D_n = 2D_{n-1}$
4. $D_n = D_{n-1}\,D_{n-2}$
5. $D_n = D_{n-1} + 1$

**Correct:** 1

**Solution:**
**Step:** Row $1$ has two nonzero entries, in columns $1$ and $2$, so the expansion has two terms: $D_n = 1\cdot(\text{minor}_{11}) - 1\cdot(\text{minor}_{12})$, where the signs come from $(-1)^{1+1}$ and $(-1)^{1+2}$.
**Step:** Deleting row $1$ and column $1$ leaves the same pattern with one fewer row and column, so $\text{minor}_{11} = D_{n-1}$.
**Step:** Deleting row $1$ and column $2$ leaves a matrix whose first column is $(-1,\ 0,\ \dots,\ 0)$. Expanding along that column gives $(-1)\cdot D_{n-2}$, so $\text{minor}_{12} = -D_{n-2}$.
**Step:** So $D_n = D_{n-1} - (-D_{n-2}) = D_{n-1} + D_{n-2}$, which is option 1. Option 2 comes from losing the minus sign of the second minor. Option 3 would need the two minors equal, which they are not.

---

:: id=determinant-by-elimination-03 kp=determinant-by-elimination d=4 section=determinant-by-elimination-sec3
? **From Algebra Exercise Sheet "Matrices" #18(g).** The Vandermonde determinant has rows $(1,\ x_i,\ x_i^2,\ \dots)$. Find its value for $x_1 = 1$, $x_2 = 2$, $x_3 = 3$, $x_4 = 5$:

$$\begin{vmatrix} 1 & 1 & 1 & 1 \\ 1 & 2 & 4 & 8 \\ 1 & 3 & 9 & 27 \\ 1 & 5 & 25 & 125 \end{vmatrix}$$

**Answer:** 48

**Solution:**
**Step:** Column $1$ is all ones, so $a_{11} = 1$ is a good pivot. Clear the entries below it with $R_2 := R_2 - R_1$, $R_3 := R_3 - R_1$ and $R_4 := R_4 - R_1$. Rows $2$ to $4$ become $(0,\ 1,\ 3,\ 7)$, $(0,\ 2,\ 8,\ 26)$ and $(0,\ 4,\ 24,\ 124)$.
**Step:** Expand along column $1$: the entry $1$ has sign $+1$, so the determinant equals $\begin{vmatrix} 1 & 3 & 7 \\ 2 & 8 & 26 \\ 4 & 24 & 124 \end{vmatrix}$.
**Step:** Repeat with the pivot $1$ in the top left: $R_2 := R_2 - 2R_1$ and $R_3 := R_3 - 4R_1$ turn rows $2$ and $3$ into $(0,\ 2,\ 12)$ and $(0,\ 12,\ 96)$. Expanding along column $1$ leaves $\begin{vmatrix} 2 & 12 \\ 12 & 96 \end{vmatrix} = 192 - 144 = 48$.
**Step:** Check with the product formula $\prod_{i>j}(x_i - x_j)$: $(2-1)(3-1)(5-1)(3-2)(5-2)(5-3) = 1\cdot 2\cdot 4\cdot 1\cdot 3\cdot 2 = 48$. It matches.

---

:: id=determinant-by-elimination-04 kp=determinant-by-elimination d=3 section=determinant-by-elimination-sec3
? **From Algebra Exercise Sheet "Matrices" #18(g).** For numbers $x_1$, $x_2$, $x_3$, the Vandermonde determinant

$$\begin{vmatrix} 1 & x_1 & x_1^2 \\ 1 & x_2 & x_2^2 \\ 1 & x_3 & x_3^2 \end{vmatrix}$$

equals which expression?

1. $(x_2 - x_1)(x_3 - x_1)(x_3 - x_2)$
2. $(x_1 - x_2)(x_1 - x_3)(x_2 - x_3)$
3. $x_1x_2x_3$
4. $(x_1 + x_2)(x_1 + x_3)(x_2 + x_3)$
5. $(x_2 - x_1)(x_3 - x_2)$

**Correct:** 1

**Solution:**
**Step:** Column $1$ is all ones, so use $R_2 := R_2 - R_1$ and $R_3 := R_3 - R_1$ to clear it. Rows $2$ and $3$ become $(0,\ x_2 - x_1,\ x_2^2 - x_1^2)$ and $(0,\ x_3 - x_1,\ x_3^2 - x_1^2)$. Expanding along column $1$ leaves a $2\times 2$ determinant.
**Step:** Factor $x_2^2 - x_1^2 = (x_2 - x_1)(x_2 + x_1)$ and $x_3^2 - x_1^2 = (x_3 - x_1)(x_3 + x_1)$. Pull $(x_2 - x_1)$ out of row $1$ and $(x_3 - x_1)$ out of row $2$ of the $2\times 2$ determinant, which leaves $\begin{vmatrix} 1 & x_2 + x_1 \\ 1 & x_3 + x_1 \end{vmatrix} = x_3 - x_2$.
**Step:** So the value is $(x_2 - x_1)(x_3 - x_1)(x_3 - x_2)$, option 1.
**Step:** Option 2 has all three factors reversed, which flips the sign (three sign flips), so it is the negative of the answer. Option 5 drops a factor, and options 3 and 4 do not vanish when two $x$ values are equal, but the determinant must, since two equal rows give $0$.

---

:: id=determinant-by-elimination-05 kp=determinant-by-elimination d=1 section=determinant-by-elimination-sec1
? Row operations $R_j := R_j + kR_1$ clear the entries below $a_{12}$ in the matrix $A$ below. Expanding along column $2$ then gives $\det(A) = c\cdot\det(M)$ for a $3\times 3$ matrix $M$. Find $M$.

$$A = \begin{bmatrix} 3 & 2 & -1 & 4 \\ 1 & 4 & 2 & -3 \\ -2 & -6 & 5 & 1 \\ 4 & 2 & 3 & 0 \end{bmatrix}$$

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} -5 & 4 & -11 \\ 7 & 2 & 13 \\ 1 & 4 & -4 \end{pmatrix}

**Solution:**
**Step:** Adding a multiple of a row to another row keeps the determinant. The pivot is $a_{12} = 2$ and the entries below it, $4$, $-6$ and $2$, are multiples of $2$, so we use $R_2 := R_2 - 2R_1$, $R_3 := R_3 + 3R_1$ and $R_4 := R_4 - R_1$.
**Step:** Row $2$ becomes $(1-6,\ 0,\ 2+2,\ -3-8) = (-5,\ 0,\ 4,\ -11)$. Row $3$ becomes $(7,\ 0,\ 2,\ 13)$ and row $4$ becomes $(1,\ 0,\ 4,\ -4)$. Column $2$ is now $(2,\ 0,\ 0,\ 0)$.
**Step:** Expanding along column $2$, the entry $2$ in position $(1,2)$ has sign $(-1)^{1+2} = -1$, so $c = -2$. The matrix $M$ is rows $2$ to $4$ with column $2$ deleted.
**Step:** $M$ has rows $(-5,\ 4,\ -11)$, $(7,\ 2,\ 13)$ and $(1,\ 4,\ -4)$.

---

:: id=determinant-by-elimination-06 kp=determinant-by-elimination d=1 section=determinant-by-elimination-sec1
? Row operations $R_j := R_j + kR_4$ clear the entries above $a_{43}$ in the matrix $A$ below. Expanding along column $3$ then gives $\det(A) = c\cdot\det(M)$ for a $3\times 3$ matrix $M$. Find $M$.

$$A = \begin{bmatrix} 2 & -1 & 3 & 5 \\ 1 & -4 & -2 & 3 \\ -3 & 2 & 4 & -1 \\ 5 & 3 & 1 & 2 \end{bmatrix}$$

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} -13 & -10 & -1 \\ 11 & 2 & 7 \\ -23 & -10 & -9 \end{pmatrix}

**Solution:**
**Step:** The pivot is $a_{43} = 1$, so all multipliers are whole numbers. Row operations keep the determinant, and each multiplier is the negative of the entry to clear: $R_1 := R_1 - 3R_4$, $R_2 := R_2 + 2R_4$ and $R_3 := R_3 - 4R_4$.
**Step:** Row $1$ becomes $(2-15,\ -1-9,\ 0,\ 5-6) = (-13,\ -10,\ 0,\ -1)$. Row $2$ becomes $(11,\ 2,\ 0,\ 7)$ and row $3$ becomes $(-23,\ -10,\ 0,\ -9)$. Column $3$ is now $(0,\ 0,\ 0,\ 1)$.
**Step:** The entry $1$ is in position $(4,3)$, so its sign is $(-1)^{4+3} = -1$ and $c = -1$. Delete row $4$ and column $3$ to get $M$.
**Step:** $M$ has rows $(-13,\ -10,\ -1)$, $(11,\ 2,\ 7)$ and $(-23,\ -10,\ -9)$.

---

:: id=determinant-by-elimination-07 kp=determinant-by-elimination d=1 section=determinant-by-elimination-sec2
? Column operations $C_j := C_j + kC_4$ clear the entries of row $2$ to the left of $a_{24}$ in the matrix $A$ below. Expanding along row $2$ then gives $\det(A) = c\cdot\det(M)$ for a $3\times 3$ matrix $M$. Find $M$.

$$A = \begin{bmatrix} 2 & 3 & 5 & 1 \\ 6 & -3 & 9 & 3 \\ 3 & -2 & 1 & 5 \\ 4 & 0 & -3 & 2 \end{bmatrix}$$

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} 0 & 4 & 2 \\ -7 & 3 & -14 \\ 0 & 2 & -9 \end{pmatrix}

**Solution:**
**Step:** The pivot is $a_{24} = 3$. The entries of row $2$ to its left, $6$, $-3$ and $9$, are multiples of $3$, so the multipliers are $-2$, $1$ and $-3$: $C_1 := C_1 - 2C_4$, $C_2 := C_2 + C_4$ and $C_3 := C_3 - 3C_4$. Column operations of this kind keep the determinant.
**Step:** Column $1$ becomes $(2-2,\ 6-6,\ 3-10,\ 4-4) = (0,\ 0,\ -7,\ 0)$. Column $2$ becomes $(4,\ 0,\ 3,\ 2)$ and column $3$ becomes $(2,\ 0,\ -14,\ -9)$. Row $2$ is now $(0,\ 0,\ 0,\ 3)$.
**Step:** The sign of position $(2,4)$ is $(-1)^{2+4} = +1$, so $c = 3$. Delete row $2$ and column $4$.
**Step:** $M$ has rows $(0,\ 4,\ 2)$, $(-7,\ 3,\ -14)$ and $(0,\ 2,\ -9)$.

---

:: id=determinant-by-elimination-08 kp=determinant-by-elimination d=1 section=determinant-by-elimination-sec2
? Column operations $C_j := C_j + kC_2$ clear the entries of row $3$ on both sides of $a_{32}$ in the matrix $A$ below. Expanding along row $3$ then gives $\det(A) = c\cdot\det(M)$ for a $3\times 3$ matrix $M$. Find $M$.

$$A = \begin{bmatrix} 3 & -2 & 1 & 4 \\ 1 & 5 & -3 & 2 \\ 4 & -2 & 2 & -6 \\ 2 & 1 & 4 & 3 \end{bmatrix}$$

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} -1 & -1 & 10 \\ 11 & 2 & -13 \\ 4 & 5 & 0 \end{pmatrix}

**Solution:**
**Step:** The pivot is $a_{32} = -2$, and the rest of row $3$ is $4$, $2$ and $-6$. Each is a multiple of $-2$, so we can clear them with whole multipliers: $C_1 := C_1 + 2C_2$, $C_3 := C_3 + C_2$ and $C_4 := C_4 - 3C_2$.
**Step:** Column $1$ becomes $(3-4,\ 1+10,\ 4-4,\ 2+2) = (-1,\ 11,\ 0,\ 4)$. Column $3$ becomes $(-1,\ 2,\ 0,\ 5)$ and column $4$ becomes $(10,\ -13,\ 0,\ 0)$. Row $3$ is now $(0,\ -2,\ 0,\ 0)$.
**Step:** The sign of position $(3,2)$ is $(-1)^{3+2} = -1$, so $\det(A) = -1\cdot(-2)\det(M) = 2\det(M)$ and $c = 2$.
**Step:** Delete row $3$ and column $2$. $M$ has rows $(-1,\ -1,\ 10)$, $(11,\ 2,\ -13)$ and $(4,\ 5,\ 0)$.

---

:: id=determinant-by-elimination-09 kp=determinant-by-elimination d=2 section=determinant-by-elimination-sec3
? Find

$$\begin{vmatrix} 4 & 2 & 0 & -1 \\ 13 & -5 & 5 & 17 \\ 2 & -1 & 1 & 3 \\ 1 & -3 & 0 & 2 \end{vmatrix}.$$

*Hint: use column operations to clear row $3$ next to $a_{33} = 1$, then expand.*

**Answer:** 25

**Solution:**
**Step:** Column operations $C_j := C_j + kC_3$ keep the determinant. Row $3$ is $(2,\ -1,\ 1,\ 3)$ and the pivot is $a_{33} = 1$, so we use $C_1 := C_1 - 2C_3$, $C_2 := C_2 + C_3$ and $C_4 := C_4 - 3C_3$.
**Step:** The new columns are $(4,\ 3,\ 0,\ 1)$, $(2,\ 0,\ 0,\ -3)$ and $(-1,\ 2,\ 0,\ 2)$, and column $3$ stays $(0,\ 5,\ 1,\ 0)$. Row $3$ is now $(0,\ 0,\ 1,\ 0)$.
**Step:** Expand along row $3$. The sign of position $(3,3)$ is $+1$, so the determinant equals $\begin{vmatrix} 4 & 2 & -1 \\ 3 & 0 & 2 \\ 1 & -3 & 2 \end{vmatrix}$.
**Step:** Expanding that along row $1$: $4(0 + 6) - 2(6 - 2) + (-1)(-9 - 0) = 24 - 8 + 9 = 25$.

---

:: id=determinant-by-elimination-10 kp=determinant-by-elimination d=2 section=determinant-by-elimination-sec3
? Find

$$\begin{vmatrix} 2 & 11 & 3 & -4 \\ 1 & 4 & 2 & -3 \\ -3 & -10 & -6 & 14 \\ 1 & 3 & 2 & 1 \end{vmatrix}.$$

*Hint: use row operations to clear column $1$ below and above $a_{21} = 1$, then expand. You should be able to expand once more.*

**Answer:** -13

**Solution:**
**Step:** Row operations $R_j := R_j + kR_2$ keep the determinant. Column $1$ is $(2,\ 1,\ -3,\ 1)$ and the pivot is $a_{21} = 1$, so we use $R_1 := R_1 - 2R_2$, $R_3 := R_3 + 3R_2$ and $R_4 := R_4 - R_2$.
**Step:** The matrix becomes rows $(0,\ 3,\ -1,\ 2)$, $(1,\ 4,\ 2,\ -3)$, $(0,\ 2,\ 0,\ 5)$ and $(0,\ -1,\ 0,\ 4)$. Expanding along column $1$, the entry $1$ in position $(2,1)$ has sign $-1$, so the determinant is $-\begin{vmatrix} 3 & -1 & 2 \\ 2 & 0 & 5 \\ -1 & 0 & 4 \end{vmatrix}$.
**Step:** In the $3\times 3$ determinant, column $2$ is $(-1,\ 0,\ 0)$, with one nonzero entry in position $(1,2)$ and sign $-1$. It equals $(-1)(-1)\begin{vmatrix} 2 & 5 \\ -1 & 4 \end{vmatrix} = 8 + 5 = 13$.
**Step:** Combine the two expansions: the first gave the sign $-1$ and the second gave $13$, so the answer is $-13$.

---

:: id=determinant-by-elimination-11 kp=determinant-by-elimination d=2 section=determinant-by-elimination-sec1
? Row operations $R_j := R_j + kR_3$ clear the entries of column $1$ around $a_{31}$ in the matrix $A$ below. Expanding along column $1$ then gives $\det(A) = c\cdot\det(M)$ for a $3\times 3$ matrix $M$. Find $M$.

$$A = \begin{bmatrix} 2 & -3 & 1 & 4 \\ 3 & 2 & -2 & 1 \\ 1 & 4 & 5 & -2 \\ -2 & 1 & 3 & 3 \end{bmatrix}$$

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} -11 & -9 & 8 \\ -10 & -17 & 7 \\ 9 & 13 & -1 \end{pmatrix}

**Solution:**
**Step:** The pivot is $a_{31} = 1$, with entries $2$, $3$ and $-2$ to clear above and below it. The operations are $R_1 := R_1 - 2R_3$, $R_2 := R_2 - 3R_3$ and $R_4 := R_4 + 2R_3$. They keep the determinant.
**Step:** Row $1$ becomes $(0,\ -3-8,\ 1-10,\ 4+4) = (0,\ -11,\ -9,\ 8)$. Row $2$ becomes $(0,\ -10,\ -17,\ 7)$ and row $4$ becomes $(0,\ 9,\ 13,\ -1)$. Column $1$ is now $(0,\ 0,\ 1,\ 0)$.
**Step:** The sign of position $(3,1)$ is $(-1)^{3+1} = +1$, so $c = 1$. Delete row $3$ and column $1$.
**Step:** $M$ has rows $(-11,\ -9,\ 8)$, $(-10,\ -17,\ 7)$ and $(9,\ 13,\ -1)$.

---

:: id=determinant-by-elimination-12 kp=determinant-by-elimination d=3 section=determinant-by-elimination-sec3
? Find

$$\begin{vmatrix} 2 & -1 & 3 & 1 \\ 4 & 2 & -5 & 3 \\ 1 & 3 & -2 & -4 \\ -3 & 5 & 1 & 2 \end{vmatrix}.$$

*Hint: use row operations to clear column $4$ below $a_{14} = 1$, then expand.*

**Answer:** 779

**Solution:**
**Step:** Row operations $R_j := R_j + kR_1$ keep the determinant. Column $4$ is $(1,\ 3,\ -4,\ 2)$ and the pivot is $a_{14} = 1$, so we use $R_2 := R_2 - 3R_1$, $R_3 := R_3 + 4R_1$ and $R_4 := R_4 - 2R_1$.
**Step:** The new rows are $(-2,\ 5,\ -14,\ 0)$, $(9,\ -1,\ 10,\ 0)$ and $(-7,\ 7,\ -5,\ 0)$ below the unchanged row $1$. Expanding along column $4$, the entry $1$ is in position $(1,4)$ with sign $(-1)^{1+4} = -1$, so the determinant is $-\begin{vmatrix} -2 & 5 & -14 \\ 9 & -1 & 10 \\ -7 & 7 & -5 \end{vmatrix}$.
**Step:** The $3\times 3$ determinant has no zero left, so expand along row $1$: $-2\,(5 - 70) - 5\,(-45 + 70) + (-14)(63 - 7) = 130 - 125 - 784 = -779$.
**Step:** So the answer is $-(-779) = 779$.

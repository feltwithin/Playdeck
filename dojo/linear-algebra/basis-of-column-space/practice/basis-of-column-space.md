:: id=basis-of-column-space-01 kp=basis-of-column-space d=2 section=basis-of-column-space-sec1
? **From Algebra Exercise Sheet "Linear Algebra" #73(c).** Find a basis of $\operatorname{col}(A)$ for $A = \begin{bmatrix} 1 & 2 & 0 & 3 \\ 0 & 0 & 0 & 0 \\ 2 & 4 & 0 & 1 \end{bmatrix}$. Enter the basis vectors, taken from $A$, as the columns of one matrix.

**Answer:** \begin{pmatrix} 1 & 3 \\ 0 & 0 \\ 2 & 1 \end{pmatrix}

**Solution:**
**Step:** The column space is spanned by the four columns, and a basis is the set of pivot columns of $A$. To find them, reduce $A$. The second row is already zero, and $R_3 := R_3 - 2R_1$ gives $[0\ \ 0\ \ 0\ \ -5]$.
**Step:** The echelon form has rows $[1\ \ 2\ \ 0\ \ 3]$ and $[0\ \ 0\ \ 0\ \ -5]$ (and a zero row). The pivots are in column $1$ and column $4$.
**Step:** Columns $2$ and $3$ have no pivot: column $2$ is twice column $1$, and column $3$ is the zero vector. Take columns $1$ and $4$ of the original $A$: $(1, 0, 2)$ and $(3, 0, 1)$. So $\dim \operatorname{col}(A) = 2$.

---

:: id=basis-of-column-space-02 kp=basis-of-column-space d=1 section=basis-of-column-space-sec1
? **From Algebra Exercise Sheet "Vector Spaces" #13(d) (also "Linear Algebra" #61(d)).** Find a basis of the column space of $U = \begin{bmatrix} 1 & 0 & 1 & 0 & 1 \\ 0 & 1 & 0 & 1 & 0 \end{bmatrix}$ (a subspace of $\mathbb{R}^2$). Enter the basis vectors as the columns of one matrix.

**Answer:** \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}

**Solution:**
**Step:** $U$ is already in reduced row echelon form, so we can read the pivots directly. The leading $1$ of row $1$ is in column $1$, and the leading $1$ of row $2$ is in column $2$.
**Step:** So the pivot columns are columns $1$ and $2$. Columns $3$, $4$, $5$ have no pivot, so they are combinations of the pivot columns and are not needed.
**Step:** Take columns $1$ and $2$ of $U$: $(1, 0)$ and $(0, 1)$. They form a basis of the column space, which is all of $\mathbb{R}^2$.

---

:: id=basis-of-column-space-03 kp=basis-of-column-space d=1 section=basis-of-column-space-sec1
? **From Algebra Exercise Sheet "Vector Spaces" #13(d) (also "Linear Algebra" #61(d)).** What is the dimension of the column space of $U = \begin{bmatrix} 1 & 0 & 1 & 0 & 1 \\ 0 & 1 & 0 & 1 & 0 \end{bmatrix}$?

**Answer:** 2

**Solution:**
**Step:** The dimension of a column space is the number of vectors in a basis, and a basis is given by the pivot columns. So the dimension is the number of pivots.
**Step:** $U$ is in reduced row echelon form and has a leading $1$ in each of its two rows, in columns $1$ and $2$. That is two pivots.
**Step:** So $\dim \operatorname{col}(U) = 2$. This is also the largest possible value, since the columns have only two entries.

---

:: id=basis-of-column-space-04 kp=basis-of-column-space d=2 section=basis-of-column-space-sec1
? Find a basis $\mathcal{B}$ of $\operatorname{Col}(A)$ for $A = \begin{bmatrix} 1 & -2 & 3 \\ 2 & 1 & 4 \\ 0 & 5 & -2 \end{bmatrix}$. Enter the basis vectors, taken from $A$, as the columns of one matrix.

**Answer:** \begin{pmatrix} 1 & -2 \\ 2 & 1 \\ 0 & 5 \end{pmatrix}

**Solution:**
**Step:** The basis is made of the pivot columns of $A$, so we row-reduce. $R_2 := R_2 - 2R_1$ gives $[0\ \ 5\ \ -2]$.
**Step:** Now rows $2$ and $3$ are the same, $[0\ \ 5\ \ -2]$, so $R_3 := R_3 - R_2$ gives a zero row. The echelon form is $\begin{bmatrix} 1 & -2 & 3 \\ 0 & 5 & -2 \\ 0 & 0 & 0 \end{bmatrix}$.
**Step:** The pivots are in columns $1$ and $2$, and column $3$ has none. Take columns $1$ and $2$ of the original $A$: $(1, 2, 0)$ and $(-2, 1, 5)$.

---

:: id=basis-of-column-space-05 kp=basis-of-column-space d=1 section=basis-of-column-space-sec1
? Find a basis $\mathcal{B}$ of $\operatorname{Col}(A)$ for $A = \begin{bmatrix} 0 & 0 & 0 \\ 2 & 0 & 4 \\ 0 & 3 & 1 \end{bmatrix}$. Enter the basis vectors, taken from $A$, as the columns of one matrix.

**Answer:** \begin{pmatrix} 0 & 0 \\ 2 & 0 \\ 0 & 3 \end{pmatrix}

**Solution:**
**Step:** The first row is zero, so reorder the rows to put the non-zero rows first: $[2\ \ 0\ \ 4]$, $[0\ \ 3\ \ 1]$, $[0\ \ 0\ \ 0]$. This is already an echelon form.
**Step:** The leading entries are in column $1$ (the $2$) and column $2$ (the $3$). So the pivot columns are columns $1$ and $2$, and column $3$ has no pivot.
**Step:** Take columns $1$ and $2$ of the original $A$: $(0, 2, 0)$ and $(0, 0, 3)$.

---

:: id=basis-of-column-space-06 kp=basis-of-column-space d=2 section=basis-of-column-space-sec2
? Let $A = \begin{bmatrix} 1 & 2 & 0 \\ 2 & 4 & 1 \\ 0 & 0 & 5 \end{bmatrix}$ with columns $\mathbf{a}_1, \mathbf{a}_2, \mathbf{a}_3$. The set $\{\mathbf{a}_1, \mathbf{a}_3\}$ is a basis of $\operatorname{Col}(A)$. Find $x_1 \cdot x_3$ where $\mathbf{a}_2 = x_1\mathbf{a}_1 + x_3\mathbf{a}_3$.

**Answer:** 0

**Solution:**
**Step:** Reduce to RREF. $R_2 := R_2 - 2R_1$ gives $[0\ \ 0\ \ 1]$. Then $R_3 := R_3 - 5R_2$ gives $[0\ \ 0\ \ 0]$, and the matrix is $\begin{bmatrix} 1 & 2 & 0 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{bmatrix}$.
**Step:** The pivots are in columns $1$ and $3$, which confirms that $\{\mathbf{a}_1, \mathbf{a}_3\}$ is the basis. Column $2$ of the RREF is $(2, 0, 0)$.
**Step:** So $\mathbf{a}_2 = 2\mathbf{a}_1 + 0\,\mathbf{a}_3$. Check: $2(1, 2, 0) = (2, 4, 0)$ ✓. Then $x_1 \cdot x_3 = 2 \cdot 0 = 0$.

---

:: id=basis-of-column-space-07 kp=basis-of-column-space d=2 section=basis-of-column-space-sec2
? Let $A = \begin{bmatrix} 2 & 0 & -4 \\ 0 & 5 & 15 \end{bmatrix}$ with columns $\mathbf{a}_1, \mathbf{a}_2, \mathbf{a}_3$. The set $\{\mathbf{a}_1, \mathbf{a}_2\}$ is a basis of $\operatorname{Col}(A)$. Find $x_1 \cdot x_2$ where $\mathbf{a}_3 = x_1\mathbf{a}_1 + x_2\mathbf{a}_2$.

**Answer:** -6

**Solution:**
**Step:** The coefficients come from the RREF. Scale $R_1 := \tfrac{1}{2}R_1$ to get $[1\ \ 0\ \ -2]$, and $R_2 := \tfrac{1}{5}R_2$ to get $[0\ \ 1\ \ 3]$.
**Step:** The RREF is $\begin{bmatrix} 1 & 0 & -2 \\ 0 & 1 & 3 \end{bmatrix}$. The pivots are in columns $1$ and $2$, so $\{\mathbf{a}_1, \mathbf{a}_2\}$ is a basis, and column $3$ reads $(-2, 3)$.
**Step:** So $\mathbf{a}_3 = -2\mathbf{a}_1 + 3\mathbf{a}_2$. Check: $-2(2, 0) + 3(0, 5) = (-4, 15)$ ✓. Then $x_1 \cdot x_2 = (-2)(3) = -6$.

---

:: id=basis-of-column-space-08 kp=basis-of-column-space d=3 section=basis-of-column-space-sec3
? Let $A = \begin{bmatrix} 2 & 0 & 4 & 2 \\ 0 & 1 & 1 & -2 \\ 1 & 3 & 5 & -5 \end{bmatrix}$ with columns $\mathbf{a}_1, \dots, \mathbf{a}_4$. The set $\{\mathbf{a}_1, \mathbf{a}_2\}$ is a basis of $\operatorname{Col}(A)$. Find $x_1 \cdot x_2$ where $\mathbf{a}_4 = x_1\mathbf{a}_1 + x_2\mathbf{a}_2$.

**Answer:** -2

**Solution:**
**Step:** Start by making the first pivot $1$. Swap $R_1$ and $R_3$ to get $[1\ \ 3\ \ 5\ \ -5]$ on top, then $R_3 := R_3 - 2R_1$ (the old $R_1$) gives $[0\ \ -6\ \ -6\ \ 12]$.
**Step:** Now the rows are $[1\ \ 3\ \ 5\ \ -5]$, $[0\ \ 1\ \ 1\ \ -2]$, $[0\ \ -6\ \ -6\ \ 12]$. Then $R_3 := R_3 + 6R_2$ gives a zero row, and $R_1 := R_1 - 3R_2$ gives $[1\ \ 0\ \ 2\ \ 1]$.
**Step:** The RREF is $\begin{bmatrix} 1 & 0 & 2 & 1 \\ 0 & 1 & 1 & -2 \\ 0 & 0 & 0 & 0 \end{bmatrix}$, with pivots only in columns $1$ and $2$, so the set is a basis. Column $4$ reads $(1, -2)$, so $\mathbf{a}_4 = \mathbf{a}_1 - 2\mathbf{a}_2$.
**Step:** Check the first entry: $1 \cdot 2 - 2 \cdot 0 = 2$ ✓. Then $x_1 \cdot x_2 = 1 \cdot (-2) = -2$.

---

:: id=basis-of-column-space-09 kp=basis-of-column-space d=3 section=basis-of-column-space-sec3
? Let $A = \begin{bmatrix} 1 & 2 & 3 & 6 \\ 0 & 1 & 1 & 4 \\ 3 & 0 & 3 & -6 \end{bmatrix}$ with columns $\mathbf{a}_1, \dots, \mathbf{a}_4$. The set $\{\mathbf{a}_1, \mathbf{a}_2\}$ is a basis of $\operatorname{Col}(A)$. Find $x_1 \cdot x_2$ where $\mathbf{a}_4 = x_1\mathbf{a}_1 + x_2\mathbf{a}_2$.

**Answer:** -8

**Solution:**
**Step:** Clear column $1$ below the pivot: $R_3 := R_3 - 3R_1$ gives $[0\ \ -6\ \ -6\ \ -24]$. Row $2$ is $[0\ \ 1\ \ 1\ \ 4]$.
**Step:** Clear column $2$: $R_3 := R_3 + 6R_2$ gives $[0\ \ 0\ \ 0\ \ 0]$, a zero row. Then clear above the second pivot with $R_1 := R_1 - 2R_2$, which gives $[1\ \ 0\ \ 1\ \ -2]$.
**Step:** The RREF is $\begin{bmatrix} 1 & 0 & 1 & -2 \\ 0 & 1 & 1 & 4 \\ 0 & 0 & 0 & 0 \end{bmatrix}$. Pivots only in columns $1$ and $2$, so the set is a basis, and column $4$ reads $(-2, 4)$.
**Step:** So $\mathbf{a}_4 = -2\mathbf{a}_1 + 4\mathbf{a}_2$. Check the third entry: $-2(3) + 4(0) = -6$ ✓. Then $x_1 \cdot x_2 = (-2)(4) = -8$.

---

:: id=basis-of-column-space-10 kp=basis-of-column-space d=3 section=basis-of-column-space-sec3
? Let $A = \begin{bmatrix} 1 & 1 & 0 & 2 \\ 0 & 0 & 1 & 3 \\ 1 & 1 & 1 & 5 \end{bmatrix}$ with columns $\mathbf{a}_1, \dots, \mathbf{a}_4$. Is $\{\mathbf{a}_1, \mathbf{a}_2\}$ a basis of $\operatorname{Col}(A)$?

1. Yes, because $\mathbf{a}_1$ and $\mathbf{a}_2$ are both pivot columns.
2. No, because $\mathbf{a}_2 = \mathbf{a}_1$, so the set is linearly dependent.
3. No, because $\mathbf{a}_4$ is not a combination of $\mathbf{a}_1$ and $\mathbf{a}_2$.
4. Yes, because the first two columns are never redundant.
5. No, because a column space of a $3 \times 4$ matrix always has dimension $3$.

**Correct:** 2

**Solution:**
**Step:** Reduce. $R_3 := R_3 - R_1$ gives $[0\ \ 0\ \ 1\ \ 3]$, and then $R_3 := R_3 - R_2$ (with $R_2 = [0\ \ 0\ \ 1\ \ 3]$) gives a zero row.
**Step:** The echelon form $\begin{bmatrix} 1 & 1 & 0 & 2 \\ 0 & 0 & 1 & 3 \\ 0 & 0 & 0 & 0 \end{bmatrix}$ has pivots in columns $1$ and $3$. Column $2$ has no pivot, because $\mathbf{a}_2$ equals $\mathbf{a}_1$.
**Step:** A set containing a column without a pivot is dependent, so it cannot be a basis: option 2. The basis is $\{\mathbf{a}_1, \mathbf{a}_3\}$, and $\mathbf{a}_4 = 2\mathbf{a}_1 + 3\mathbf{a}_3$.
**Step:** Option 1 is false (column $2$ has no pivot). Option 3 gives a wrong reason: $\mathbf{a}_4 = 2\mathbf{a}_1 + 3\mathbf{a}_3$ really is outside the span of $\mathbf{a}_1, \mathbf{a}_2$, but that is not why the set fails to be a basis. Option 5 is false because the dimension is the number of pivots, here $2$.

---

:: id=basis-of-column-space-11 kp=basis-of-column-space d=4 section=basis-of-column-space-sec1
? Find a basis of $\operatorname{Col}(A)$ for $A = \begin{bmatrix} 1 & 2 & 0 & 1 & 3 \\ 0 & 0 & 1 & 2 & 1 \\ 2 & 4 & 1 & 4 & 7 \\ 1 & 2 & 1 & 3 & 4 \end{bmatrix}$. Enter the basis vectors, taken from $A$, as the columns of one matrix.

**Answer:** \begin{pmatrix} 1 & 0 \\ 0 & 1 \\ 2 & 1 \\ 1 & 1 \end{pmatrix}

**Solution:**
**Step:** The basis is the set of pivot columns of $A$. Clear column $1$: $R_3 := R_3 - 2R_1$ gives $[0\ \ 0\ \ 1\ \ 2\ \ 1]$ and $R_4 := R_4 - R_1$ gives $[0\ \ 0\ \ 1\ \ 2\ \ 1]$.
**Step:** Row $2$ is $[0\ \ 0\ \ 1\ \ 2\ \ 1]$ as well, so $R_3 := R_3 - R_2$ and $R_4 := R_4 - R_2$ both give zero rows. The echelon form is $\begin{bmatrix} 1 & 2 & 0 & 1 & 3 \\ 0 & 0 & 1 & 2 & 1 \\ 0 & 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 & 0 \end{bmatrix}$.
**Step:** The pivots are in columns $1$ and $3$. Columns $2$, $4$ and $5$ are combinations of them, so they are left out. For example column $2$ is $2 \cdot$ column $1$.
**Step:** Take columns $1$ and $3$ of the original $A$, not of the reduced matrix: $(1, 0, 2, 1)$ and $(0, 1, 1, 1)$. The column space is a plane inside $\mathbb{R}^4$.

---

:: id=basis-of-column-space-12 kp=basis-of-column-space d=3 section=basis-of-column-space-sec3
? Let $A = \begin{bmatrix} 1 & 1 & 0 & 1 \\ 0 & 1 & 1 & -1 \\ 2 & 0 & 1 & 7 \end{bmatrix}$ with columns $\mathbf{a}_1, \dots, \mathbf{a}_4$. The set $\{\mathbf{a}_1, \mathbf{a}_2, \mathbf{a}_3\}$ is a basis of $\operatorname{Col}(A)$. Find $x_1 + x_2 + x_3$ where $\mathbf{a}_4 = x_1\mathbf{a}_1 + x_2\mathbf{a}_2 + x_3\mathbf{a}_3$.

**Answer:** 2

**Solution:**
**Step:** Reduce $A$ to RREF. Clear column $1$: $R_3 := R_3 - 2R_1$ gives $[0\ \ -2\ \ 1\ \ 5]$. Then clear column $2$: $R_3 := R_3 + 2R_2$ gives $[0\ \ 0\ \ 3\ \ 3]$, and $R_1 := R_1 - R_2$ gives $[1\ \ 0\ \ -1\ \ 2]$.
**Step:** Scale $R_3 := \tfrac{1}{3}R_3$ to get $[0\ \ 0\ \ 1\ \ 1]$. Then clear column $3$: $R_1 := R_1 + R_3$ gives $[1\ \ 0\ \ 0\ \ 3]$ and $R_2 := R_2 - R_3$ gives $[0\ \ 1\ \ 0\ \ -2]$.
**Step:** The RREF has pivots in columns $1$, $2$, $3$ only, so the set is a basis, and column $4$ reads $(3, -2, 1)$. So $\mathbf{a}_4 = 3\mathbf{a}_1 - 2\mathbf{a}_2 + \mathbf{a}_3$.
**Step:** Check the third entry: $3(2) - 2(0) + 1(1) = 7$ ✓. Then $x_1 + x_2 + x_3 = 3 - 2 + 1 = 2$.

---

:: id=basis-of-column-space-13 kp=basis-of-column-space d=4 section=basis-of-column-space-sec1
? Find a basis of $\operatorname{Col}(A)$ for $A = \begin{bmatrix} 0 & 1 & 2 & 1 \\ 0 & 2 & 4 & 0 \\ 0 & 1 & 2 & 3 \end{bmatrix}$. Enter the basis vectors, taken from $A$, as the columns of one matrix.

**Answer:** \begin{pmatrix} 1 & 1 \\ 2 & 0 \\ 1 & 3 \end{pmatrix}

**Solution:**
**Step:** Column $1$ is the zero vector, so it never holds a pivot. Use row $1$, $[0\ \ 1\ \ 2\ \ 1]$, for the pivot in column $2$. Clear below it: $R_2 := R_2 - 2R_1$ gives $[0\ \ 0\ \ 0\ \ -2]$ and $R_3 := R_3 - R_1$ gives $[0\ \ 0\ \ 0\ \ 2]$.
**Step:** The two new rows have their first non-zero entry in column $4$. Using $R_3 := R_3 + R_2$ leaves a zero row. The echelon form has pivots in column $2$ and column $4$.
**Step:** Column $3$ has no pivot, because it is twice column $2$, and column $1$ has none because it is zero. Take columns $2$ and $4$ of the original $A$: $(1, 2, 1)$ and $(1, 0, 3)$.
**Step:** Be careful to copy the columns from $A$. The reduced columns $(1, 0, 0)$ and $(1, -2, 0)$ are not even in $\operatorname{Col}(A)$.

---

:: id=basis-of-column-space-14 kp=basis-of-column-space d=2 section=basis-of-column-space-sec1
? What is the dimension of $\operatorname{Col}(A)$ for $A = \begin{bmatrix} 1 & 2 & 1 & 0 \\ 2 & 4 & 3 & 1 \\ 3 & 6 & 4 & 1 \end{bmatrix}$?

**Answer:** 2

**Solution:**
**Step:** The dimension of the column space is the number of pivots, which is the number of vectors in a basis of $\operatorname{Col}(A)$. So we count the pivots.
**Step:** Reduce: $R_2 := R_2 - 2R_1$ gives $[0\ \ 0\ \ 1\ \ 1]$ and $R_3 := R_3 - 3R_1$ gives $[0\ \ 0\ \ 1\ \ 1]$. Then $R_3 := R_3 - R_2$ gives a zero row.
**Step:** The echelon form has pivots in columns $1$ and $3$. Two pivots, so $\dim \operatorname{Col}(A) = 2$ (columns $2$ and $4$ are combinations of columns $1$ and $3$).

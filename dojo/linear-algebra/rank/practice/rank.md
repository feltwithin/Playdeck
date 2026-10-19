:: id=rank-01 kp=rank d=2 section=rank-sec1
? A $9 \times 13$ matrix $A$ has $10$ non-pivot columns. Find $\operatorname{rank}(A)$.

**Answer:** 3

**Solution:**
**Step:** The rank of a matrix is the number of its pivot columns. Every column either has a pivot or does not, so the number of pivot columns is the total number of columns minus the number of non-pivot columns.
**Step:** The matrix has $13$ columns, and $10$ of them are non-pivot columns. So the number of pivot columns is $13 - 10 = 3$.
**Step:** Therefore $\operatorname{rank}(A) = 3$. The number of rows, $9$, is a distraction here. It only says the rank cannot exceed $9$, and $3 \le 9$.

---

:: id=rank-02 kp=rank d=1 section=rank-sec1
? A $4 \times 8$ matrix $P$ has $4$ pivot columns. Find $\operatorname{rank}(P)$.

**Answer:** 4

**Solution:**
**Step:** The rank of a matrix is defined as the dimension of its column space, and that equals the number of pivot columns of the matrix.
**Step:** The question says directly that $P$ has $4$ pivot columns, so $\operatorname{rank}(P) = 4$. There is nothing to compute.
**Step:** Check: a matrix with $4$ rows can have at most $4$ pivots, one per row. So $4$ is the largest rank possible here, and the matrix has a pivot in every row.

---

:: id=rank-03 kp=rank d=2 section=rank-sec1
? **From Algebra Exercise Sheet "Linear Algebra" #69.** A matrix $A$ of size $6 \times 8$ has $4$ pivot columns. Find the rank $r(A)$.

**Answer:** 4

**Solution:**
**Step:** The rank $r(A)$ is the number of pivot columns of $A$, because the pivot columns form a basis of the column space and the rank is the dimension of the column space.
**Step:** The matrix is stated to have $4$ pivot columns. The size $6 \times 8$ is extra information: it only limits the rank to at most $6$ (rows) and at most $8$ (columns).
**Step:** So $r(A) = 4$, which respects both limits.

---

:: id=rank-04 kp=rank d=1 section=rank-sec2
? Which of the following matrices has rank $4$?

1. $\begin{bmatrix} 2 & 1 & 0 \\ 0 & 3 & 5 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{bmatrix}$
2. $\begin{bmatrix} 1 & 0 & 2 & 4 \\ 0 & 1 & 1 & 0 \\ 0 & 0 & 3 & 1 \end{bmatrix}$
3. $\begin{bmatrix} 1 & 2 & 0 & 1 \\ 0 & 0 & 2 & 3 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{bmatrix}$
4. $\begin{bmatrix} 3 & 0 & 1 & 2 & 5 \\ 0 & 1 & 4 & 0 & 1 \\ 0 & 0 & 0 & 2 & 3 \\ 0 & 0 & 0 & 0 & 7 \end{bmatrix}$
5. $\begin{bmatrix} 1 & 3 & 0 & 1 \\ 0 & 2 & 1 & 0 \\ 0 & 0 & 6 & 0 \\ 0 & 0 & 0 & 0 \end{bmatrix}$

**Correct:** 4

**Solution:**
**Step:** Every matrix here is in echelon form, so its rank is the number of non-zero rows, which is also the number of pivots. A matrix of rank $4$ needs at least $4$ rows and at least $4$ columns.
**Step:** Option 1 has $3$ columns, and option 2 has $3$ rows, so neither can reach rank $4$. They have rank $3$.
**Step:** Option 3 has two zero rows, so its rank is $2$. Option 5 has a zero last row, so its rank is $3$.
**Step:** Option 4 has four non-zero rows, with pivots $3$, $1$, $2$ and $7$ in columns $1$, $2$, $4$ and $5$. So its rank is $4$: option 4.

---

:: id=rank-05 kp=rank d=2 section=rank-sec2
? Which of the following matrices have rank $3$?

$$A = \begin{bmatrix} 1 & 2 & 0 & 4 \\ 0 & 3 & 1 & 0 \\ 0 & 0 & 0 & 5 \end{bmatrix}$$

$$B = \begin{bmatrix} 1 & 3 & 0 & 2 \\ 0 & 0 & 5 & 1 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{bmatrix}$$

$$C = \begin{bmatrix} 1 & 0 & 2 & 1 & 0 \\ 0 & 0 & 1 & 2 & 3 \\ 0 & 0 & 0 & 0 & 4 \\ 0 & 0 & 0 & 0 & 0 \end{bmatrix}$$

1. None
2. $A$ only
3. $A$ and $C$ only
4. $B$ and $C$ only
5. $A$, $B$ and $C$

**Correct:** 3

**Solution:**
**Step:** All three matrices are in echelon form, so the rank is the number of pivots: the first non-zero entry of each non-zero row.
**Step:** $A$ has three non-zero rows, with pivots in columns $1$, $2$ and $4$, so $\operatorname{rank}(A) = 3$.
**Step:** $B$ is $4 \times 4$, but its last two rows are zero. It has two pivots, in columns $1$ and $3$, so $\operatorname{rank}(B) = 2$. Being a large square matrix does not make the rank large.
**Step:** $C$ has three non-zero rows, with pivots in columns $1$, $3$ and $5$, so $\operatorname{rank}(C) = 3$.
**Step:** The matrices with rank $3$ are $A$ and $C$: option 3.

---

:: id=rank-06 kp=rank d=2 section=rank-sec2
? What is the largest possible rank of a $5 \times 8$ matrix?

**Answer:** 5

**Solution:**
**Step:** The rank is the number of pivots in an echelon form. Each pivot sits in its own row and in its own column.
**Step:** The matrix has $5$ rows, so there can be at most $5$ pivots. It has $8$ columns, so there can be at most $8$ pivots. Both limits must hold, so the rank is at most the smaller one: $\min(5, 8) = 5$.
**Step:** The value $5$ is reached, for example by a matrix with a pivot in each of its five rows. So the largest possible rank is $5$.

---

:: id=rank-07 kp=rank d=3 section=rank-sec3
? Find the rank of $A = \begin{bmatrix} 1 & 2 & -1 & 3 \\ 2 & 5 & 0 & 4 \\ -1 & -1 & -3 & 5 \\ 0 & 1 & 2 & -2 \end{bmatrix}$.

**Answer:** 3

**Solution:**
**Step:** The rank is the number of pivots in an echelon form of $A$, so we reduce $A$. The matrix is $4 \times 4$, so the rank could be as large as $4$.
**Step:** Clear column $1$ with the $1$ in row $1$. $R_2 := R_2 - 2R_1$ gives $[0\ \ 1\ \ 2\ \ -2]$ and $R_3 := R_3 + R_1$ gives $[0\ \ 1\ \ -4\ \ 8]$. Row $4$ is $[0\ \ 1\ \ 2\ \ -2]$ already, and it is equal to the new row $2$.
**Step:** Clear column $2$ with the $1$ in row $2$. $R_3 := R_3 - R_2$ gives $[0\ \ 0\ \ -6\ \ 10]$, and $R_4 := R_4 - R_2$ gives $[0\ \ 0\ \ 0\ \ 0]$, a zero row.
**Step:** The echelon form has three non-zero rows, with pivots in columns $1$, $2$ and $3$. So $\operatorname{rank}(A) = 3$. The check is that rows $2$ and $4$ were equal, so one of them had to cancel, and the rank is below $4$.

---

:: id=rank-08 kp=rank d=1 section=rank-sec3
? Find the rank of $H = \begin{bmatrix} 3 & -6 \\ 0 & 2 \\ -1 & 2 \end{bmatrix}$.

**Answer:** 2

**Solution:**
**Step:** The matrix has $2$ columns, so its rank is at most $2$. We reduce to count the pivots.
**Step:** The first pivot is the $3$ in the top left. $R_3 := R_3 + \tfrac13 R_1$ gives $[0\ \ 0]$, since $-1 + 1 = 0$ and $2 - 2 = 0$.
**Step:** The echelon form is $\begin{bmatrix} 3 & -6 \\ 0 & 2 \\ 0 & 0 \end{bmatrix}$. It has a pivot in each column, so $\operatorname{rank}(H) = 2$.

---

:: id=rank-09 kp=rank d=2 section=rank-sec3
? **From Algebra Exercise Sheet "Linear Algebra" #45(a).** Find the rank of $A = \begin{bmatrix} 1 & 2 & 0 & 1 \\ 0 & 1 & 1 & 0 \\ 1 & 2 & 0 & 0 \end{bmatrix}$.

**Answer:** 3

**Solution:**
**Step:** The rank is the number of pivots of an echelon form. Rows $1$ and $2$ already have their pivots in columns $1$ and $2$, so only row $3$ needs work.
**Step:** $R_3 := R_3 - R_1$ gives $[0\ \ 0\ \ 0\ \ -1]$. The matrix is now $\begin{bmatrix} 1 & 2 & 0 & 1 \\ 0 & 1 & 1 & 0 \\ 0 & 0 & 0 & -1 \end{bmatrix}$, which is in echelon form.
**Step:** The pivots are in columns $1$, $2$ and $4$, so $\operatorname{rank}(A) = 3$. Column $3$ has no pivot.

---

:: id=rank-10 kp=rank d=2 section=rank-sec3
? **From Algebra Exercise Sheet "Linear Algebra" #45(b).** Find the rank of $A = \begin{bmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \\ 7 & 8 & 9 \end{bmatrix}$.

**Answer:** 2

**Solution:**
**Step:** The rank is the number of pivots in an echelon form, so we reduce. The pivot of column $1$ is the $1$ in row $1$.
**Step:** $R_2 := R_2 - 4R_1$ gives $[0\ \ -3\ \ -6]$ and $R_3 := R_3 - 7R_1$ gives $[0\ \ -6\ \ -12]$.
**Step:** The pivot of column $2$ is the $-3$ in row $2$. $R_3 := R_3 - 2R_2$ gives $[0\ \ 0\ \ 0]$.
**Step:** There are two pivots, in columns $1$ and $2$, so $\operatorname{rank}(A) = 2$. A familiar matrix, but not an invertible one: its rows satisfy $R_3 = 2R_2 - R_1$.

---

:: id=rank-11 kp=rank d=3 section=rank-sec3
? **From Algebra Exercise Sheet "Linear Algebra" #45(c).** Find the rank of $A = \begin{bmatrix} 1 & 3 & -2 & 2 \\ -1 & -2 & -1 & -1 \\ -1 & -5 & 8 & -3 \end{bmatrix}$.

**Answer:** 3

**Solution:**
**Step:** The rank is the number of pivots in an echelon form. The matrix is $3 \times 4$, so the rank is at most $3$. We reduce it.
**Step:** Clear column $1$ with the $1$ in row $1$. $R_2 := R_2 + R_1$ gives $[0\ \ 1\ \ -3\ \ 1]$ and $R_3 := R_3 + R_1$ gives $[0\ \ -2\ \ 6\ \ -1]$.
**Step:** Clear column $2$ with the $1$ in row $2$. $R_3 := R_3 + 2R_2$ gives $[0\ \ 0\ \ 0\ \ 1]$.
**Step:** The echelon form $\begin{bmatrix} 1 & 3 & -2 & 2 \\ 0 & 1 & -3 & 1 \\ 0 & 0 & 0 & 1 \end{bmatrix}$ has pivots in columns $1$, $2$ and $4$. So $\operatorname{rank}(A) = 3$. Column $3$ has no pivot, but the rank still reaches its maximum, the number of rows.

---

:: id=rank-12 kp=rank d=3 section=rank-sec3
? **From Algebra Exercise Sheet "Linear Algebra" #45(d).** Find the rank of $A = \begin{bmatrix} 1 & 2 & 1 & 2 \\ 1 & 1 & 4 & 0 \\ -1 & -1 & -4 & 1 \end{bmatrix}$.

**Answer:** 3

**Solution:**
**Step:** The rank is the number of pivots in an echelon form. The matrix has $3$ rows, so the rank is at most $3$.
**Step:** Clear column $1$ with the $1$ in row $1$. $R_2 := R_2 - R_1$ gives $[0\ \ -1\ \ 3\ \ -2]$ and $R_3 := R_3 + R_1$ gives $[0\ \ 1\ \ -3\ \ 3]$.
**Step:** Clear column $2$ with the $-1$ in row $2$. $R_3 := R_3 + R_2$ gives $[0\ \ 0\ \ 0\ \ 1]$.
**Step:** The echelon form has pivots in columns $1$, $2$ and $4$, so $\operatorname{rank}(A) = 3$. The two rows below the first would have cancelled in column $3$, but the last column still gives the third pivot.

---

:: id=rank-13 kp=rank d=5 section=rank-sec3
? **From Algebra Exercise Sheet "Linear Algebra" #60.** Let $A = \begin{bmatrix} 1 & 2 & 5 & 0 & 5 \\ 0 & 0 & c & 2 & 2 \\ 0 & 0 & 0 & d & 2 \end{bmatrix}$. For which values of $c$ and $d$ is $\operatorname{rank}(A) = 2$? (There is exactly one such pair.)

**Input:** $c =$
**Answer:** 0
**Input:** $d =$
**Answer:** 2

**Solution:**
**Step:** The rank is the number of non-zero rows left after reduction to echelon form. Row $1$ has its pivot in column $1$ for every $c$ and $d$, so it always counts.
**Step:** Row $2$ is $[0\ \ 0\ \ c\ \ 2\ \ 2]$. Whatever $c$ is, it contains the entry $2$, so it is never zero. So the rank is at least $2$, and the rank is exactly $2$ when row $3$ is cancelled completely.
**Step:** Row $3$ is $[0\ \ 0\ \ 0\ \ d\ \ 2]$. If $c \ne 0$, row $2$ has its pivot in column $3$, and row $3$ is not zero (it contains the $2$), so it adds a pivot in column $4$ or $5$. That would give rank $3$. So we need $c = 0$.
**Step:** With $c = 0$, row $2$ is $[0\ \ 0\ \ 0\ \ 2\ \ 2]$, with its pivot in column $4$. Eliminate: $R_3 := R_3 - \tfrac d2 R_2$ gives $[0\ \ 0\ \ 0\ \ 0\ \ 2 - d]$. This is a zero row exactly when $d = 2$. For any other $d$ it has a pivot in column $5$ and the rank is $3$.
**Step:** So the rank is $2$ only for $c = 0$ and $d = 2$. Check: then rows $2$ and $3$ are the same, $[0\ \ 0\ \ 0\ \ 2\ \ 2]$, so one of them cancels.

---

:: id=rank-14 kp=rank d=4 section=rank-sec3
? **From Algebra Exercise Sheet "Linear Algebra" #60.** For which values of $c$ and $d$ does $U = \begin{bmatrix} c & d \\ d & c \end{bmatrix}$ have rank $2$?

1. $c \ne d$
2. $c \ne -d$
3. $c \ne d$ and $c \ne -d$
4. $c \ne 0$ and $d \ne 0$
5. $c = d$ or $c = -d$

**Correct:** 3

**Solution:**
**Step:** The matrix is $2 \times 2$, so the rank is at most $2$. It equals $2$ exactly when an echelon form has two pivots.
**Step:** Suppose $c \ne 0$. Then the first pivot is $c$, and $R_2 := R_2 - \tfrac dc R_1$ gives $\left[0\ \ c - \tfrac{d^2}{c}\right] = \left[0\ \ \tfrac{c^2 - d^2}{c}\right]$. This is non-zero exactly when $c^2 \ne d^2$.
**Step:** Suppose $c = 0$. The matrix is $\begin{bmatrix} 0 & d \\ d & 0 \end{bmatrix}$, which has rank $2$ exactly when $d \ne 0$. Since $c = 0$, this is again the condition $c^2 \ne d^2$.
**Step:** So the rank is $2$ exactly when $c^2 \ne d^2$, that is, $c \ne d$ **and** $c \ne -d$: option 3.
**Step:** The traps: options 1 and 2 each allow one of the bad cases. Option 4 would wrongly exclude $c = 0$, $d \ne 0$, where the rank is $2$. Option 5 is the opposite of the right condition.

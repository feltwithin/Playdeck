:: id=basis-of-null-space-01 kp=basis-of-null-space d=2 section=basis-of-null-space-sec1
? **From Algebra Exercise Sheet "Vector Spaces" #10(a).** Find a basis for the set of points of $\mathbb{R}^3$ on the line $y = -3x$, that is, all $(x, y, z)$ with $y = -3x$. Enter the basis vectors, in the order $x, z$, as the columns of one matrix.

**Answer:** \begin{pmatrix} 1 & 0 \\ -3 & 0 \\ 0 & 1 \end{pmatrix}

**Solution:**
**Step:** A point of the set is any $(x, y, z)$ with $y = -3x$. The coordinates $x$ and $z$ can be chosen freely, and $y$ is then forced. So $x$ and $z$ are the free variables.
**Step:** Write the general point: $(x, -3x, z) = (x, -3x, 0) + (0, 0, z) = x\,(1, -3, 0) + z\,(0, 0, 1)$.
**Step:** The vectors $(1, -3, 0)$ and $(0, 0, 1)$ span the set and are independent (only the first has a non-zero $x$ entry, only the second has a non-zero $z$ entry). They are the columns of the matrix above.
**Step:** The set has two free variables, so it is a plane through the origin in $\mathbb{R}^3$ with dimension $2$, even though the equation looks like "a line".

---

:: id=basis-of-null-space-02 kp=basis-of-null-space d=1 section=basis-of-null-space-sec1
? **From Algebra Exercise Sheet "Linear Algebra" #55(a).** Find a basis for the line $y = -3x$ in $\mathbb{R}^2$. Enter the single basis vector, with first entry $1$, as a column.

**Answer:** \begin{pmatrix} 1 \\ -3 \end{pmatrix}

**Solution:**
**Step:** A point of the line has the form $(x, y)$ with $y = -3x$, so $x$ is the only free variable.
**Step:** Write the general point: $(x, -3x) = x\,(1, -3)$.
**Step:** One non-zero vector is independent, and it spans the line. So $\{(1, -3)\}$ is a basis, and the line has dimension $1$.

---

:: id=basis-of-null-space-03 kp=basis-of-null-space d=2 section=basis-of-null-space-sec2
? **From Algebra Exercise Sheet "Vector Spaces" #10(b).** Find a basis for the space of solutions of $x - 3y + 2z = 0$ in $\mathbb{R}^3$. Enter the basis vectors, in the order $y, z$, as the columns of one matrix.

**Answer:** \begin{pmatrix} 3 & -2 \\ 1 & 0 \\ 0 & 1 \end{pmatrix}

**Solution:**
**Step:** The equation is $A\mathbf{x} = \mathbf{0}$ for the one-row matrix $A = [1\ \ -3\ \ 2]$. It is already in RREF, with its pivot in column $1$, so $y$ and $z$ are free and $x$ is basic.
**Step:** Solve for the basic variable: $x = 3y - 2z$. The general solution is $(3y - 2z,\ y,\ z)$.
**Step:** Split by the free variables: $y\,(3, 1, 0) + z\,(-2, 0, 1)$. These two vectors are the columns of the matrix above.
**Step:** Check with the shortcut: the entries of the free columns in the pivot row are $-3$ and $2$, so the pivot positions of the two vectors are $3$ and $-2$ ✓.

---

:: id=basis-of-null-space-04 kp=basis-of-null-space d=3 section=basis-of-null-space-sec4
? **From Algebra Exercise Sheet "Vector Spaces" #11(b).** Let $A = \begin{bmatrix} 3 & 1 & 0 \\ 1 & -3 & 2 \\ 4 & -2 & 2 \end{bmatrix}$. Find a basis of $\operatorname{Null}(A)$. Enter the single basis vector, with third entry $1$, as a column.

**Answer:** \begin{pmatrix} -\frac{1}{5} \\ \frac{3}{5} \\ 1 \end{pmatrix}

**Solution:**
**Step:** Reduce $A$. Swap $R_1$ and $R_2$ so that the first pivot is $1$. Then $R_2 := R_2 - 3R_1$ gives $[0\ \ 10\ \ -6]$ and $R_3 := R_3 - 4R_1$ gives $[0\ \ 10\ \ -6]$.
**Step:** The last two rows are equal, so $R_3 := R_3 - R_2$ gives a zero row. Scale $R_2 := \tfrac{1}{10}R_2$ to get $[0\ \ 1\ \ -\tfrac{3}{5}]$ and clear above with $R_1 := R_1 + 3R_2$, which gives $[1\ \ 0\ \ \tfrac{1}{5}]$.
**Step:** The RREF has pivots in columns $1$ and $2$, so $x_3$ is free. The rows give $x_1 = -\tfrac{1}{5}x_3$ and $x_2 = \tfrac{3}{5}x_3$.
**Step:** Hence $\mathbf{x} = x_3\left(-\tfrac{1}{5},\ \tfrac{3}{5},\ 1\right)$, and the basis is that one vector. Check with the first row of $A$: $3\left(-\tfrac{1}{5}\right) + \tfrac{3}{5} + 0 = 0$ ✓.

---

:: id=basis-of-null-space-05 kp=basis-of-null-space d=2 section=basis-of-null-space-sec4
? **From Algebra Exercise Sheet "Vector Spaces" #11(b).** What is the dimension of $\operatorname{Null}(A)$ for $A = \begin{bmatrix} 3 & 1 & 0 \\ 1 & -3 & 2 \\ 4 & -2 & 2 \end{bmatrix}$?

**Answer:** 1

**Solution:**
**Step:** The dimension of the null space is the number of free variables, which is the number of columns without a pivot. $A$ has $3$ columns.
**Step:** Row reduction (swap $R_1, R_2$; $R_2 := R_2 - 3R_1$; $R_3 := R_3 - 4R_1$; $R_3 := R_3 - R_2$) leaves two non-zero rows, with pivots in columns $1$ and $2$.
**Step:** Two pivots among three columns leave one free variable, so $\dim \operatorname{Null}(A) = 3 - 2 = 1$.

---

:: id=basis-of-null-space-06 kp=basis-of-null-space d=2 section=basis-of-null-space-sec1
? **From Algebra Exercise Sheet "Vector Spaces" #13(a) (also "Linear Algebra" #61(a)).** Find a basis for the subspace of $\mathbb{R}^4$ of all vectors whose components are equal. Enter the single basis vector, with first entry $1$, as a column.

**Answer:** \begin{pmatrix} 1 \\ 1 \\ 1 \\ 1 \end{pmatrix}

**Solution:**
**Step:** A vector with all components equal looks like $(a, a, a, a)$ for a single number $a$. So there is one free parameter.
**Step:** Pull it out: $(a, a, a, a) = a\,(1, 1, 1, 1)$.
**Step:** The vector $(1, 1, 1, 1)$ spans the subspace and, being non-zero, is independent. So $\{(1, 1, 1, 1)\}$ is a basis, and the subspace has dimension $1$.

---

:: id=basis-of-null-space-07 kp=basis-of-null-space d=3 section=basis-of-null-space-sec2
? **From Algebra Exercise Sheet "Vector Spaces" #13(b) (also "Linear Algebra" #61(b)).** Find a basis for the subspace of $\mathbb{R}^4$ of all vectors whose components add to zero. Enter the basis vectors, in the order $x_1, x_2, x_3$, as the columns of one matrix.

**Answer:** \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \\ -1 & -1 & -1 \end{pmatrix}

**Solution:**
**Step:** The condition $x_1 + x_2 + x_3 + x_4 = 0$ is $A\mathbf{x} = \mathbf{0}$ for $A = [1\ \ 1\ \ 1\ \ 1]$. This is in RREF with its pivot in column $1$, so $x_1$ is basic and $x_2, x_3, x_4$ are free.
**Step:** Any one variable can play the basic role. Here we choose $x_4$ as the basic variable, so $x_4 = -x_1 - x_2 - x_3$ and $x_1, x_2, x_3$ are free. (Choosing $x_1$ instead would give a different but equally valid basis.)
**Step:** The general vector is $(x_1, x_2, x_3, -x_1 - x_2 - x_3) = x_1 (1, 0, 0, -1) + x_2 (0, 1, 0, -1) + x_3 (0, 0, 1, -1)$.
**Step:** These three vectors span the subspace and are independent, because each has its own single $1$ among the first three entries. They are the columns of the matrix above, and the dimension is $3$.

---

:: id=basis-of-null-space-08 kp=basis-of-null-space d=4 section=basis-of-null-space-sec2
? **From Algebra Exercise Sheet "Vector Spaces" #13(c) (also "Linear Algebra" #61(c)).** Find a basis for the subspace of $\mathbb{R}^4$ of all vectors perpendicular to $(1, 1, 0, 1)$ and $(1, 0, 1, 1)$. Enter the basis vectors, in the order $x_3, x_4$, as the columns of one matrix.

**Answer:** \begin{pmatrix} -1 & -1 \\ 1 & 0 \\ 1 & 0 \\ 0 & 1 \end{pmatrix}

**Solution:**
**Step:** A vector $\mathbf{x}$ is perpendicular to a vector when their dot product is $0$. So we need $x_1 + x_2 + x_4 = 0$ and $x_1 + x_3 + x_4 = 0$. This is $A\mathbf{x} = \mathbf{0}$ with $A = \begin{bmatrix} 1 & 1 & 0 & 1 \\ 1 & 0 & 1 & 1 \end{bmatrix}$.
**Step:** Reduce. $R_2 := R_2 - R_1$ gives $[0\ \ -1\ \ 1\ \ 0]$, so $R_2 := -R_2$ gives $[0\ \ 1\ \ -1\ \ 0]$. Then $R_1 := R_1 - R_2$ gives $[1\ \ 0\ \ 1\ \ 1]$.
**Step:** The RREF has pivots in columns $1$ and $2$, so $x_3, x_4$ are free. The rows give $x_1 = -x_3 - x_4$ and $x_2 = x_3$.
**Step:** The general vector is $(-x_3 - x_4,\ x_3,\ x_3,\ x_4) = x_3 (-1, 1, 1, 0) + x_4 (-1, 0, 0, 1)$. Check the first perpendicularity condition on $(-1, 1, 1, 0)$: $-1 + 1 + 0 + 0 = 0$ ✓.

---

:: id=basis-of-null-space-09 kp=basis-of-null-space d=3 section=basis-of-null-space-sec2
? **From Algebra Exercise Sheet "Vector Spaces" #13(d) (also "Linear Algebra" #61(d)).** Find a basis of the null space (in $\mathbb{R}^5$) of $U = \begin{bmatrix} 1 & 0 & 1 & 0 & 1 \\ 0 & 1 & 0 & 1 & 0 \end{bmatrix}$. Enter the basis vectors, in the order $x_3, x_4, x_5$, as the columns of one matrix.

**Answer:** \begin{pmatrix} -1 & 0 & -1 \\ 0 & -1 & 0 \\ 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}

**Solution:**
**Step:** $U$ is already in RREF, with pivots in columns $1$ and $2$. So $x_1, x_2$ are basic and $x_3, x_4, x_5$ are free. The equations are $x_1 + x_3 + x_5 = 0$ and $x_2 + x_4 = 0$.
**Step:** Solve for the basic variables: $x_1 = -x_3 - x_5$ and $x_2 = -x_4$.
**Step:** The general solution is $(-x_3 - x_5,\ -x_4,\ x_3,\ x_4,\ x_5) = x_3 (-1, 0, 1, 0, 0) + x_4 (0, -1, 0, 1, 0) + x_5 (-1, 0, 0, 0, 1)$.
**Step:** The three vectors each have a single $1$ in their own free position, so they are independent and span the null space. They are the columns of the matrix above.

---

:: id=basis-of-null-space-10 kp=basis-of-null-space d=1 section=basis-of-null-space-sec2
? **From Algebra Exercise Sheet "Vector Spaces" #13(d) (also "Linear Algebra" #61(d)).** What is the dimension of the null space of $U = \begin{bmatrix} 1 & 0 & 1 & 0 & 1 \\ 0 & 1 & 0 & 1 & 0 \end{bmatrix}$?

**Answer:** 3

**Solution:**
**Step:** The dimension of the null space is the number of free variables, which is the number of columns without a pivot.
**Step:** $U$ is in RREF with pivots in columns $1$ and $2$. It has $5$ columns, so columns $3$, $4$, $5$ have no pivot.
**Step:** Three free variables mean $\dim \operatorname{Null}(U) = 5 - 2 = 3$.

---

:: id=basis-of-null-space-11 kp=basis-of-null-space d=3 section=basis-of-null-space-sec4
? **From Algebra Final Exam WS20/21 Q3(c).** Let $W$ be the solution set of the system $x + 2y - z + 2t = 0$, $2x + 4y + z - 2t = 0$, $3x + 6y + 2z - 6t = 0$. Find a basis of $W$. Enter the single basis vector, with $y$-entry $1$, as a column in the order $(x, y, z, t)$.

**Answer:** \begin{pmatrix} -2 \\ 1 \\ 0 \\ 0 \end{pmatrix}

**Solution:**
**Step:** The coefficient matrix is $\begin{bmatrix} 1 & 2 & -1 & 2 \\ 2 & 4 & 1 & -2 \\ 3 & 6 & 2 & -6 \end{bmatrix}$, and $W = \operatorname{Null}$ of this matrix. Reduce: $R_2 := R_2 - 2R_1$ gives $[0\ \ 0\ \ 3\ \ -6]$ and $R_3 := R_3 - 3R_1$ gives $[0\ \ 0\ \ 5\ \ -12]$.
**Step:** Scale $R_2 := \tfrac{1}{3}R_2$ to get $[0\ \ 0\ \ 1\ \ -2]$. Then $R_3 := R_3 - 5R_2$ gives $[0\ \ 0\ \ 0\ \ -2]$, so $R_3 := -\tfrac{1}{2}R_3$ gives $[0\ \ 0\ \ 0\ \ 1]$.
**Step:** Clear above: $R_2 := R_2 + 2R_3$ and $R_1 := R_1 - 2R_3$ and then $R_1 := R_1 + R_2$. The RREF is $\begin{bmatrix} 1 & 2 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}$. The pivots are in columns $1$, $3$, $4$, so $y$ is the only free variable.
**Step:** The rows give $x = -2y$, $z = 0$, $t = 0$. So $(x, y, z, t) = y\,(-2, 1, 0, 0)$, and $\{(-2, 1, 0, 0)\}$ is a basis of $W$. Check in the first equation: $-2 + 2 = 0$ ✓.

---

:: id=basis-of-null-space-12 kp=basis-of-null-space d=2 section=basis-of-null-space-sec4
? **From Algebra Final Exam WS20/21 Q3(c).** What is the dimension of the solution set $W$ of $x + 2y - z + 2t = 0$, $2x + 4y + z - 2t = 0$, $3x + 6y + 2z - 6t = 0$?

**Answer:** 1

**Solution:**
**Step:** $W$ is the null space of the coefficient matrix, which has $4$ columns (one for each of $x, y, z, t$). Its dimension is the number of free variables.
**Step:** Row reduction gives pivots in the columns of $x$, $z$ and $t$: three pivots. Only the column of $y$ has no pivot.
**Step:** One free variable, so $\dim W = 4 - 3 = 1$. The null space is a line.

---

:: id=basis-of-null-space-13 kp=basis-of-null-space d=3 section=basis-of-null-space-sec4
? **From Algebra Final Exam WS22/23 Q3(a).** Let $A = \begin{bmatrix} 1 & 0 & 2 & 0 & -1 \\ 0 & 1 & 3 & 0 & 2 \\ 0 & 0 & 0 & 3 & 9 \\ 1 & 0 & 2 & 0 & -1 \end{bmatrix}$. Solve $A\mathbf{x} = \mathbf{0}$. The free variables are $x_3 = s$ and $x_5 = t$. Find $x_1$, $x_2$ and $x_4$ in terms of $s$ and $t$.

**Input:** $x_1 =$
**Answer:** -2s+t
**Input:** $x_2 =$
**Answer:** -3s-2t
**Input:** $x_4 =$
**Answer:** -3t

**Solution:**
**Step:** Reduce. Row $4$ equals row $1$, so $R_4 := R_4 - R_1$ gives a zero row. Scale $R_3 := \tfrac{1}{3}R_3$ to get $[0\ \ 0\ \ 0\ \ 1\ \ 3]$.
**Step:** The matrix is now $\begin{bmatrix} 1 & 0 & 2 & 0 & -1 \\ 0 & 1 & 3 & 0 & 2 \\ 0 & 0 & 0 & 1 & 3 \\ 0 & 0 & 0 & 0 & 0 \end{bmatrix}$, already in RREF, with pivots in columns $1$, $2$ and $4$. So $x_3$ and $x_5$ are free.
**Step:** The rows say $x_1 + 2x_3 - x_5 = 0$, $x_2 + 3x_3 + 2x_5 = 0$ and $x_4 + 3x_5 = 0$.
**Step:** With $x_3 = s$ and $x_5 = t$: $x_1 = -2s + t$, $x_2 = -3s - 2t$ and $x_4 = -3t$. Check row $3$ of the original: $3x_4 + 9x_5 = -9t + 9t = 0$ ✓.

---

:: id=basis-of-null-space-14 kp=basis-of-null-space d=4 section=basis-of-null-space-sec4
? **From Algebra Final Exam WS22/23 Q3(b).** Let $A = \begin{bmatrix} 1 & 0 & 2 & 0 & -1 \\ 0 & 1 & 3 & 0 & 2 \\ 0 & 0 & 0 & 3 & 9 \\ 1 & 0 & 2 & 0 & -1 \end{bmatrix}$. Find a basis of $\operatorname{Null}(A)$. Enter the basis vectors, in the order $x_3, x_5$, as the columns of one matrix.

**Answer:** \begin{pmatrix} -2 & 1 \\ -3 & -2 \\ 1 & 0 \\ 0 & -3 \\ 0 & 1 \end{pmatrix}

**Solution:**
**Step:** Row reduction (shown in the previous exercise) gives the RREF $\begin{bmatrix} 1 & 0 & 2 & 0 & -1 \\ 0 & 1 & 3 & 0 & 2 \\ 0 & 0 & 0 & 1 & 3 \\ 0 & 0 & 0 & 0 & 0 \end{bmatrix}$, with pivots in columns $1$, $2$, $4$ and free variables $x_3, x_5$.
**Step:** The solution is $x_1 = -2x_3 + x_5$, $x_2 = -3x_3 - 2x_5$, $x_4 = -3x_5$. As a vector, $\mathbf{x} = (-2x_3 + x_5,\ -3x_3 - 2x_5,\ x_3,\ -3x_5,\ x_5)$.
**Step:** Split by the free variables: $\mathbf{x} = x_3 (-2, -3, 1, 0, 0) + x_5 (1, -2, 0, -3, 1)$.
**Step:** These two vectors span the null space and are independent, because only the first has a non-zero third entry and only the second has a non-zero fifth entry. They are the columns of the matrix above.

---

:: id=basis-of-null-space-15 kp=basis-of-null-space d=1 section=basis-of-null-space-sec4
? **From Algebra Final Exam WS22/23 Q3(b).** What is the dimension of $\operatorname{Null}(A)$ for $A = \begin{bmatrix} 1 & 0 & 2 & 0 & -1 \\ 0 & 1 & 3 & 0 & 2 \\ 0 & 0 & 0 & 3 & 9 \\ 1 & 0 & 2 & 0 & -1 \end{bmatrix}$?

**Answer:** 2

**Solution:**
**Step:** The dimension of the null space is the number of columns without a pivot. $A$ has $5$ columns.
**Step:** Its RREF has pivots in columns $1$, $2$ and $4$ (row $4$ is a copy of row $1$ and disappears).
**Step:** Columns $3$ and $5$ have no pivot, so there are $2$ free variables and $\dim \operatorname{Null}(A) = 5 - 3 = 2$.

---

:: id=basis-of-null-space-16 kp=basis-of-null-space d=4 section=basis-of-null-space-sec4
? **From Algebra Practice Test WS19/20 Q3(c).** Let $A = \begin{bmatrix} 0 & 0 & 0 & 3 & 1 \\ 2 & 1 & -2 & 0 & 0 \\ -4 & -2 & 4 & 0 & 0 \\ 0 & 0 & 2 & -3 & 0 \end{bmatrix}$. Find a basis of $\operatorname{Null}(A)$. Enter the basis vectors, in the order $x_2, x_5$, as the columns of one matrix.

**Answer:** \begin{pmatrix} -\frac{1}{2} & -\frac{1}{2} \\ 1 & 0 \\ 0 & -\frac{1}{2} \\ 0 & -\frac{1}{3} \\ 0 & 1 \end{pmatrix}

**Solution:**
**Step:** Row $3$ is $-2$ times row $2$, so $R_3 := R_3 + 2R_2$ gives a zero row. Reorder the other rows so the leading entries move right: $[2\ \ 1\ \ -2\ \ 0\ \ 0]$, $[0\ \ 0\ \ 2\ \ -3\ \ 0]$, $[0\ \ 0\ \ 0\ \ 3\ \ 1]$.
**Step:** The pivots are in columns $1$, $3$ and $4$, so $x_2$ and $x_5$ are free. The equations are $2x_1 + x_2 - 2x_3 = 0$, $2x_3 - 3x_4 = 0$ and $3x_4 + x_5 = 0$.
**Step:** Solve from the bottom up: $x_4 = -\tfrac{1}{3}x_5$. Then $x_3 = \tfrac{3}{2}x_4 = -\tfrac{1}{2}x_5$. Then $x_1 = \tfrac{1}{2}(2x_3 - x_2) = x_3 - \tfrac{1}{2}x_2 = -\tfrac{1}{2}x_5 - \tfrac{1}{2}x_2$.
**Step:** Split by the free variables: $\mathbf{x} = x_2\left(-\tfrac{1}{2}, 1, 0, 0, 0\right) + x_5\left(-\tfrac{1}{2}, 0, -\tfrac{1}{2}, -\tfrac{1}{3}, 1\right)$. These two vectors are the columns of the matrix above, and $\dim \operatorname{Null}(A) = 2$.

---

:: id=basis-of-null-space-17 kp=basis-of-null-space d=3 section=basis-of-null-space-sec4
? **From Algebra Exercise Sheet "Linear Algebra" #73(b).** Let $A = \begin{bmatrix} 1 & 2 & 0 & 3 \\ 0 & 0 & 0 & 0 \\ 2 & 4 & 0 & 1 \end{bmatrix}$. Find a basis of $\operatorname{null}(A)$. Enter the basis vectors, in the order of the free variables, as the columns of one matrix.

**Answer:** \begin{pmatrix} -2 & 0 \\ 1 & 0 \\ 0 & 1 \\ 0 & 0 \end{pmatrix}

**Solution:**
**Step:** Reduce. $R_3 := R_3 - 2R_1$ gives $[0\ \ 0\ \ 0\ \ -5]$, so $R_3 := -\tfrac{1}{5}R_3$ gives $[0\ \ 0\ \ 0\ \ 1]$. Swap $R_2$ and $R_3$, then clear above with $R_1 := R_1 - 3R_2$.
**Step:** The RREF is $\begin{bmatrix} 1 & 2 & 0 & 0 \\ 0 & 0 & 0 & 1 \\ 0 & 0 & 0 & 0 \end{bmatrix}$, with pivots in columns $1$ and $4$. So $x_2$ and $x_3$ are free.
**Step:** The rows say $x_1 + 2x_2 = 0$ and $x_4 = 0$. So $x_1 = -2x_2$, $x_4 = 0$, and $\mathbf{x} = (-2x_2,\ x_2,\ x_3,\ 0)$.
**Step:** Split: $\mathbf{x} = x_2 (-2, 1, 0, 0) + x_3 (0, 0, 1, 0)$. Notice that $x_3$ is free because column $3$ is the zero column, so any value of $x_3$ is allowed.

---

:: id=basis-of-null-space-18 kp=basis-of-null-space d=1 section=basis-of-null-space-sec1
? Given that $\operatorname{Null}(A) = \left\{ \begin{pmatrix} -x_3 + 4x_4 \\ 3x_3 - 2x_4 \\ x_3 \\ x_4 \end{pmatrix} : x_3, x_4 \in \mathbb{R} \right\}$, find a basis. Enter the basis vectors, in the order $x_3, x_4$, as the columns of one matrix.

**Answer:** \begin{pmatrix} -1 & 4 \\ 3 & -2 \\ 1 & 0 \\ 0 & 1 \end{pmatrix}

**Solution:**
**Step:** The free variables are $x_3$ and $x_4$. Split the vector by them: $\begin{pmatrix} -x_3 \\ 3x_3 \\ x_3 \\ 0 \end{pmatrix} + \begin{pmatrix} 4x_4 \\ -2x_4 \\ 0 \\ x_4 \end{pmatrix}$.
**Step:** Pull out the variables: $x_3 \begin{pmatrix} -1 \\ 3 \\ 1 \\ 0 \end{pmatrix} + x_4 \begin{pmatrix} 4 \\ -2 \\ 0 \\ 1 \end{pmatrix}$.
**Step:** The two vectors span the null space and are independent, so they form a basis. They are the columns of the matrix above.

---

:: id=basis-of-null-space-19 kp=basis-of-null-space d=1 section=basis-of-null-space-sec1
? Given that $\operatorname{Null}(A) = \left\{ \begin{pmatrix} 2x_3 \\ -5x_3 \\ x_3 \end{pmatrix} : x_3 \in \mathbb{R} \right\}$, find a basis. Enter the single basis vector as a column.

**Answer:** \begin{pmatrix} 2 \\ -5 \\ 1 \end{pmatrix}

**Solution:**
**Step:** There is one free variable, $x_3$, and every entry is a multiple of it.
**Step:** Pull it out: $\begin{pmatrix} 2x_3 \\ -5x_3 \\ x_3 \end{pmatrix} = x_3 \begin{pmatrix} 2 \\ -5 \\ 1 \end{pmatrix}$.
**Step:** The single non-zero vector $(2, -5, 1)$ spans the null space and is independent, so $\{(2, -5, 1)\}$ is a basis.

---

:: id=basis-of-null-space-20 kp=basis-of-null-space d=1 section=basis-of-null-space-sec2
? Find a basis of $\operatorname{Null}(A)$ for $A = \begin{bmatrix} 1 & 0 & 0 & 2 \\ 0 & 1 & 0 & -3 \\ 0 & 0 & 1 & 0 \end{bmatrix}$. Enter the single basis vector as a column.

**Answer:** \begin{pmatrix} -2 \\ 3 \\ 0 \\ 1 \end{pmatrix}

**Solution:**
**Step:** The matrix is in RREF with pivots in columns $1$, $2$, $3$, so $x_4$ is the only free variable. The equations are $x_1 + 2x_4 = 0$, $x_2 - 3x_4 = 0$ and $x_3 = 0$.
**Step:** Solve: $x_1 = -2x_4$, $x_2 = 3x_4$, $x_3 = 0$. So $\mathbf{x} = x_4(-2, 3, 0, 1)$.
**Step:** The basis is $\{(-2, 3, 0, 1)\}$. The pivot entries $2$ and $-3$ changed sign, and the pivot column with a $0$ gave a $0$.

---

:: id=basis-of-null-space-21 kp=basis-of-null-space d=1 section=basis-of-null-space-sec2
? Find a basis of $\operatorname{Null}(A)$ for $A = \begin{bmatrix} 1 & 2 & 0 & 0 \\ 0 & 0 & 1 & 3 \end{bmatrix}$. Enter the basis vectors, in the order of the free variables, as the columns of one matrix.

**Answer:** \begin{pmatrix} -2 & 0 \\ 1 & 0 \\ 0 & -3 \\ 0 & 1 \end{pmatrix}

**Solution:**
**Step:** The matrix is in RREF with pivots in columns $1$ and $3$, so $x_2$ and $x_4$ are free. The equations are $x_1 + 2x_2 = 0$ and $x_3 + 3x_4 = 0$.
**Step:** Solve: $x_1 = -2x_2$ and $x_3 = -3x_4$. So $\mathbf{x} = (-2x_2,\ x_2,\ -3x_4,\ x_4)$.
**Step:** Split: $\mathbf{x} = x_2 (-2, 1, 0, 0) + x_4 (0, 0, -3, 1)$. These are the columns of the matrix above, in the order $x_2, x_4$.

---

:: id=basis-of-null-space-22 kp=basis-of-null-space d=1 section=basis-of-null-space-sec3
? The matrices $A = \begin{bmatrix} 1 & 1 & 1 \\ 2 & 1 & 3 \\ 1 & -1 & 3 \end{bmatrix}$ and $B = \begin{bmatrix} 1 & 0 & 2 \\ 0 & 1 & -1 \\ 0 & 0 & 0 \end{bmatrix}$ are row equivalent. Find a basis of $\operatorname{Null}(A)$. Enter the single basis vector, with last entry $1$, as a column.

**Answer:** \begin{pmatrix} -2 \\ 1 \\ 1 \end{pmatrix}

**Solution:**
**Step:** Row equivalent matrices have the same solution set for the equation "matrix times $\mathbf{x}$ equals $\mathbf{0}$", so we solve with $B$, which is in RREF.
**Step:** $B$ has pivots in columns $1$ and $2$, so $x_3$ is free. The rows give $x_1 = -2x_3$ and $x_2 = x_3$.
**Step:** So $\mathbf{x} = x_3(-2, 1, 1)$, and the basis is $\{(-2, 1, 1)\}$.

---

:: id=basis-of-null-space-23 kp=basis-of-null-space d=1 section=basis-of-null-space-sec3
? The matrices $A = \begin{bmatrix} 1 & 2 & 0 & 1 \\ 0 & 1 & 1 & 0 \\ 1 & 3 & 1 & 1 \end{bmatrix}$ and $B = \begin{bmatrix} 1 & 0 & -2 & 1 \\ 0 & 1 & 1 & 0 \\ 0 & 0 & 0 & 0 \end{bmatrix}$ are row equivalent. Find a basis of $\operatorname{Null}(A)$. Enter the basis vectors, in the order of the free variables, as the columns of one matrix.

**Answer:** \begin{pmatrix} 2 & -1 \\ -1 & 0 \\ 1 & 0 \\ 0 & 1 \end{pmatrix}

**Solution:**
**Step:** Solve with $B$, which has the same solutions and is in RREF. Its pivots are in columns $1$ and $2$, so $x_3$ and $x_4$ are free.
**Step:** The rows give $x_1 - 2x_3 + x_4 = 0$ and $x_2 + x_3 = 0$. So $x_1 = 2x_3 - x_4$ and $x_2 = -x_3$.
**Step:** Split: $\mathbf{x} = x_3 (2, -1, 1, 0) + x_4 (-1, 0, 0, 1)$. In the order $x_3, x_4$ these are the columns of the matrix above.

---

:: id=basis-of-null-space-24 kp=basis-of-null-space d=2 section=basis-of-null-space-sec4
? Find a basis of $\operatorname{Null}(A)$ for $A = \begin{bmatrix} 1 & 3 & -2 \\ 0 & 0 & 4 \\ 2 & 6 & 1 \end{bmatrix}$. Enter the single basis vector, with second entry $1$, as a column.

**Answer:** \begin{pmatrix} -3 \\ 1 \\ 0 \end{pmatrix}

**Solution:**
**Step:** Reduce. $R_3 := R_3 - 2R_1$ gives $[0\ \ 0\ \ 5]$. Row $2$ is $[0\ \ 0\ \ 4]$, so scale $R_2 := \tfrac{1}{4}R_2$ to get $[0\ \ 0\ \ 1]$.
**Step:** Then $R_3 := R_3 - 5R_2$ gives a zero row, and $R_1 := R_1 + 2R_2$ gives $[1\ \ 3\ \ 0]$. The RREF is $\begin{bmatrix} 1 & 3 & 0 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{bmatrix}$.
**Step:** The pivots are in columns $1$ and $3$, so $x_2$ is free. The rows give $x_1 = -3x_2$ and $x_3 = 0$.
**Step:** So $\mathbf{x} = x_2(-3, 1, 0)$, and the basis is $\{(-3, 1, 0)\}$.

---

:: id=basis-of-null-space-25 kp=basis-of-null-space d=2 section=basis-of-null-space-sec4
? Find a basis of $\operatorname{Null}(A)$ for $A = \begin{bmatrix} 1 & 1 & -1 \\ 0 & 2 & 2 \\ 3 & 1 & -5 \end{bmatrix}$. Enter the single basis vector, with third entry $1$, as a column.

**Answer:** \begin{pmatrix} 2 \\ -1 \\ 1 \end{pmatrix}

**Solution:**
**Step:** Reduce. $R_3 := R_3 - 3R_1$ gives $[0\ \ -2\ \ -2]$. Scale $R_2 := \tfrac{1}{2}R_2$ to get $[0\ \ 1\ \ 1]$.
**Step:** Then $R_3 := R_3 + 2R_2$ gives a zero row, and $R_1 := R_1 - R_2$ gives $[1\ \ 0\ \ -2]$. The RREF is $\begin{bmatrix} 1 & 0 & -2 \\ 0 & 1 & 1 \\ 0 & 0 & 0 \end{bmatrix}$.
**Step:** The pivots are in columns $1$ and $2$, so $x_3$ is free. The rows give $x_1 = 2x_3$ and $x_2 = -x_3$.
**Step:** So $\mathbf{x} = x_3(2, -1, 1)$, and the basis is $\{(2, -1, 1)\}$.

---

:: id=basis-of-null-space-26 kp=basis-of-null-space d=2 section=basis-of-null-space-sec4
? How many vectors are in a basis of $\operatorname{Null}(A)$ for $A = \begin{bmatrix} 1 & 4 & 2 \\ 2 & 9 & 5 \\ 3 & 14 & 9 \end{bmatrix}$?

**Answer:** 0

**Solution:**
**Step:** The number of basis vectors is the number of free variables, so we count the pivots of $A$. There are three columns.
**Step:** Reduce. $R_2 := R_2 - 2R_1$ gives $[0\ \ 1\ \ 1]$ and $R_3 := R_3 - 3R_1$ gives $[0\ \ 2\ \ 3]$. Then $R_3 := R_3 - 2R_2$ gives $[0\ \ 0\ \ 1]$.
**Step:** There is a pivot in every column, so no variable is free and the only solution is $\mathbf{x} = \mathbf{0}$. Then $\operatorname{Null}(A) = \{\mathbf{0}\}$, whose basis is the empty set with $0$ vectors.

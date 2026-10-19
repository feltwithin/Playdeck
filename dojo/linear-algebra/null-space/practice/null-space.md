:: id=null-space-01 kp=null-space d=3 section=null-space-sec3
? **From Algebra Exercise Sheet "Vector Spaces" #3 (also "Linear Algebra" #41).** Let $A = \begin{bmatrix} 1 & 1 & 1 \\ 1 & 0 & 2 \end{bmatrix}$. The solutions of $A\mathbf{x} = \mathbf{0}$ form which of the following?

1. A plane
2. A line
3. A subspace of $\mathbb{R}^3$
4. The null space of $A$
5. The column space of $A$

**Correct:** 2, 3, 4

**Solution:**
**Step:** The set of solutions of $A\mathbf{x} = \mathbf{0}$ is by definition the null space of $A$, so option 4 is true. The null space is always a subspace of $\mathbb{R}^n$, here $\mathbb{R}^3$ because $A$ has three columns, so option 3 is true.
**Step:** To see its shape, solve. The equations are $x_1 + x_2 + x_3 = 0$ and $x_1 + 2x_3 = 0$. The second gives $x_1 = -2x_3$. Substituting into the first gives $x_2 = -x_1 - x_3 = 2x_3 - x_3 = x_3$.
**Step:** With $x_3 = t$ free, the solutions are $(-2t, t, t) = t(-2, 1, 1)$. That is a line through the origin, so option 2 is true and option 1 is false (a plane would need two free variables).
**Step:** Option 5 is false for a simple reason: the column space of $A$ lives in $\mathbb{R}^2$, since the columns of $A$ have two entries, while the solutions have three entries.

---

:: id=null-space-02 kp=null-space d=3 section=null-space-sec1
? **From Algebra Exercise Sheet "Vector Spaces" #11(a).** Let $A = \begin{bmatrix} 3 & 1 & 0 \\ 1 & -3 & 2 \\ 4 & -2 & 2 \end{bmatrix}$. Which argument shows that the solutions of $A\mathbf{x} = \mathbf{0}$ form a subspace of $\mathbb{R}^3$?

1. $A(\mathbf{u} + \mathbf{v}) = A\mathbf{u} + A\mathbf{v} = \mathbf{0}$ and $A(c\mathbf{u}) = c\,A\mathbf{u} = \mathbf{0}$ for solutions $\mathbf{u}, \mathbf{v}$.
2. $\mathbf{x} = \mathbf{0}$ is a solution, so the set is not empty and is therefore a subspace.
3. $A$ is a square matrix, and the solutions of a square system always form a subspace.
4. $A(\mathbf{u} + \mathbf{v}) = (A\mathbf{u})(A\mathbf{v}) = \mathbf{0}$ for solutions $\mathbf{u}, \mathbf{v}$.
5. The system has infinitely many solutions, so the set is closed under addition.

**Correct:** 1

**Solution:**
**Step:** A set is a subspace when it is closed under addition and under scalar multiplication. So we must start from two arbitrary solutions $\mathbf{u}$ and $\mathbf{v}$, that is, $A\mathbf{u} = \mathbf{0}$ and $A\mathbf{v} = \mathbf{0}$.
**Step:** Matrix-vector multiplication distributes over addition and pulls out scalars. Hence $A(\mathbf{u} + \mathbf{v}) = A\mathbf{u} + A\mathbf{v} = \mathbf{0} + \mathbf{0} = \mathbf{0}$, so $\mathbf{u} + \mathbf{v}$ is a solution too.
**Step:** For a scalar $c$, $A(c\mathbf{u}) = c(A\mathbf{u}) = c\mathbf{0} = \mathbf{0}$, so $c\mathbf{u}$ is a solution. This is option 1, and it works for any matrix $A$, whatever its size.
**Step:** Option 2 only checks the zero vector. Option 3 is false as a general claim: the square matrix is not what matters. Option 4 multiplies two vectors, which is not defined here. Option 5 gives a count of solutions but no reason for closure.

---

:: id=null-space-03 kp=null-space d=2 section=null-space-sec3
? **From Algebra Exercise Sheet "Linear Algebra" #43(a).** Describe the null space of $A = \begin{bmatrix} 1 & -1 \\ 0 & 0 \end{bmatrix}$.

1. $\{\mathbf{0}\}$
2. The line through the origin and $(1, 1)$
3. The line through the origin and $(1, -1)$
4. All of $\mathbb{R}^2$
5. The line through the origin and $(1, 0)$

**Correct:** 2

**Solution:**
**Step:** $A\mathbf{x} = \mathbf{0}$ has two equations, $x_1 - x_2 = 0$ and $0 = 0$. The second row is already zero, so the only real equation is $x_1 = x_2$.
**Step:** The matrix has a pivot only in column $1$, so $x_1$ is basic and $x_2$ is free. Let $x_2 = s$. Then $x_1 = s$ and $\mathbf{x} = (s, s) = s(1, 1)$.
**Step:** So the null space is the line through the origin with direction $(1, 1)$, option 2. Check: $A(1, 1) = (1 - 1,\ 0) = (0, 0)$ ✓. Option 3 is the line $x_1 = -x_2$, which comes from the sign slip $x_1 + x_2 = 0$. Option 1 and option 4 are the two extreme cases (no free variable, or all free), and neither is the situation here.

---

:: id=null-space-04 kp=null-space d=3 section=null-space-sec3
? **From Algebra Exercise Sheet "Linear Algebra" #43(b).** Describe the null space of $B = \begin{bmatrix} 0 & 0 & 3 \\ 1 & 2 & 3 \end{bmatrix}$.

1. A plane through the origin in $\mathbb{R}^3$
2. $\{\mathbf{0}\}$
3. The line through the origin and $(-2, 1, 0)$
4. The line through the origin and $(2, 1, 0)$
5. The line through the origin and $(-3, 0, 1)$

**Correct:** 3

**Solution:**
**Step:** $B\mathbf{x} = \mathbf{0}$ gives $3x_3 = 0$ and $x_1 + 2x_2 + 3x_3 = 0$. The vector $\mathbf{x}$ has $3$ entries, so the null space is in $\mathbb{R}^3$.
**Step:** The first equation gives $x_3 = 0$. Substituting into the second leaves $x_1 + 2x_2 = 0$, so $x_1 = -2x_2$.
**Step:** Swap the rows to see the pivots: they are in columns $1$ and $3$, so $x_2$ is the one free variable. With $x_2 = s$ we get $\mathbf{x} = (-2s,\ s,\ 0) = s(-2, 1, 0)$.
**Step:** That is a line, option 3, and a plane (option 1) would need two free variables. Option 4 has the wrong sign: $B(2, 1, 0) = (0,\ 4) \neq \mathbf{0}$. Option 5 would need $x_3 \neq 0$, which the first equation forbids.

---

:: id=null-space-05 kp=null-space d=1 section=null-space-sec3
? **From Algebra Exercise Sheet "Linear Algebra" #43(c).** Describe the null space of the zero matrix $C = \begin{bmatrix} 0 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix}$.

1. $\{\mathbf{0}\}$
2. A line through the origin in $\mathbb{R}^3$
3. A plane through the origin in $\mathbb{R}^3$
4. All of $\mathbb{R}^3$
5. All of $\mathbb{R}^2$

**Correct:** 4

**Solution:**
**Step:** $C$ has $3$ columns, so the vectors of $\operatorname{Null}(C)$ have $3$ entries. That already rules out option 5.
**Step:** For any $\mathbf{x} = (x_1, x_2, x_3)$ we have $C\mathbf{x} = (0, 0)$, because every row of $C$ is zero. So every vector of $\mathbb{R}^3$ satisfies the equation.
**Step:** There are no pivots, so all three variables are free. The null space is all of $\mathbb{R}^3$: option 4. A line or a plane would need only one or two free variables.

---

:: id=null-space-06 kp=null-space d=3 section=null-space-sec3
? **From Algebra Exercise Sheet "Linear Algebra" #43(d).** Describe the null space of $D = \begin{bmatrix} 1 & 1 & -2 \\ 1 & 1 & -2 \\ 1 & 1 & -2 \\ 1 & 1 & -2 \end{bmatrix}$.

1. The plane $x_1 + x_2 - 2x_3 = 0$
2. The line through the origin and $(1, 1, -2)$
3. $\{\mathbf{0}\}$
4. All of $\mathbb{R}^3$
5. The plane $x_1 + x_2 + 2x_3 = 0$

**Correct:** 1

**Solution:**
**Step:** All four rows of $D$ are the same, so row reduction ($R_2 := R_2 - R_1$, $R_3 := R_3 - R_1$, $R_4 := R_4 - R_1$) leaves one nonzero row $[1\ \ 1\ \ -2]$ and three zero rows.
**Step:** The only equation is $x_1 + x_2 - 2x_3 = 0$. There is a pivot in column $1$ only, so $x_2$ and $x_3$ are free, which means two free variables.
**Step:** With $x_2 = s$ and $x_3 = t$ we get $x_1 = -s + 2t$, so $\mathbf{x} = s(-1, 1, 0) + t(2, 0, 1)$. That is a plane through the origin, option 1.
**Step:** Option 2 is the line spanned by the *row* of $D$, which is perpendicular to the plane of solutions, not the solutions. Option 5 has a sign error in the coefficient of $x_3$.

---

:: id=null-space-07 kp=null-space d=4 section=null-space-sec4
? **From Algebra Exercise Sheet "Linear Algebra" #43(e).** Describe the null space of $E = \begin{bmatrix} -4 & 6 & 1 \\ -1 & 4 & 1 \\ 5 & 6 & 7 \\ 4 & 7 & 1 \end{bmatrix}$.

1. A line through the origin in $\mathbb{R}^3$
2. $\{\mathbf{0}\}$
3. A plane through the origin in $\mathbb{R}^3$
4. All of $\mathbb{R}^3$
5. A line through the origin in $\mathbb{R}^4$

**Correct:** 2

**Solution:**
**Step:** $E$ has $3$ columns, so the null space lives in $\mathbb{R}^3$, which already rules out option 5. We solve $E\mathbf{x} = \mathbf{0}$. Use the row $[-1\ \ 4\ \ 1]$ as the first pivot row.
**Step:** Clear the first column with the other three rows: $R_1 - 4R_2$ gives $[0\ \ -10\ \ -3]$, $R_3 + 5R_2$ gives $[0\ \ 26\ \ 12]$ and $R_4 + 4R_2$ gives $[0\ \ 23\ \ 5]$. These say $-10x_2 - 3x_3 = 0$, $26x_2 + 12x_3 = 0$ and $23x_2 + 5x_3 = 0$.
**Step:** From the first, $x_2 = -\tfrac{3}{10}x_3$. Put this into the second: $26\left(-\tfrac{3}{10}\right)x_3 + 12x_3 = 4.2\,x_3 = 0$, so $x_3 = 0$. Then $x_2 = 0$, and from $-x_1 + 4x_2 + x_3 = 0$ we get $x_1 = 0$.
**Step:** The only solution is $\mathbf{0}$, so $\operatorname{Null}(E) = \{\mathbf{0}\}$, option 2. There are four equations but only three unknowns, and the equations are strong enough to force every unknown to $0$: a pivot sits in every column.

---

:: id=null-space-08 kp=null-space d=2 section=null-space-sec1
? **From Algebra Exercise Sheet "Linear Algebra" #70 (null space part).** Let $A = \begin{bmatrix} 2 & 4 & -2 & 1 \\ -2 & -5 & 7 & 3 \\ 3 & 7 & -8 & 6 \end{bmatrix}$ and $\mathbf{u} = (3, -2, -1, 0)$. Is $\mathbf{u}$ in $\operatorname{Null}(A)$?

1. Yes, because the first entry of $A\mathbf{u}$ is $0$.
2. Yes, because $\mathbf{u}$ has $4$ entries, matching the $4$ columns of $A$.
3. No, because $\mathbf{u}$ has the wrong number of entries.
4. No, because $A\mathbf{u} = (0, -3, 3) \neq \mathbf{0}$.
5. No, because $\mathbf{u}$ is not a column of $A$.

**Correct:** 4

**Solution:**
**Step:** $\mathbf{u}$ is in $\operatorname{Null}(A)$ if and only if $A\mathbf{u} = \mathbf{0}$. $A$ has $4$ columns, so a vector with $4$ entries can be multiplied by it, and the size is right (this rules out option 3).
**Step:** Compute row by row: $2(3) + 4(-2) - 2(-1) + 1(0) = 6 - 8 + 2 = 0$, then $-2(3) - 5(-2) + 7(-1) + 3(0) = -6 + 10 - 7 = -3$, then $3(3) + 7(-2) - 8(-1) + 6(0) = 9 - 14 + 8 = 3$.
**Step:** So $A\mathbf{u} = (0, -3, 3)$. Zero in one entry is not enough: all entries must vanish. Hence $\mathbf{u} \notin \operatorname{Null}(A)$, which is option 4.
**Step:** Option 1 stops after the first row. Option 2 correctly notes the sizes match, but matching size does not make a vector a solution. Option 5 confuses membership in the null space with being a column.

---

:: id=null-space-09 kp=null-space d=1 section=null-space-sec1
? **From Algebra Exercise Sheet "Linear Algebra" #70 (null space part).** Let $A = \begin{bmatrix} 2 & 4 & -2 & 1 \\ -2 & -5 & 7 & 3 \\ 3 & 7 & -8 & 6 \end{bmatrix}$ and $\mathbf{v} = (3, -1, 3)$. Could $\mathbf{v}$ be in $\operatorname{Null}(A)$?

1. Yes, because $A$ has $3$ rows and $\mathbf{v}$ has $3$ entries.
2. No, because $\operatorname{Null}(A)$ is a subspace of $\mathbb{R}^4$ and $\mathbf{v}$ is in $\mathbb{R}^3$.
3. Yes, because the null space contains every vector of the right shape.
4. No, because the null space never contains vectors with a negative entry.
5. Only if $A\mathbf{v} = \mathbf{v}$.

**Correct:** 2

**Solution:**
**Step:** The equation $A\mathbf{x} = \mathbf{0}$ multiplies $A$ by a vector $\mathbf{x}$. $A$ is $3 \times 4$, so the product only exists when $\mathbf{x}$ has $4$ entries, one for each column.
**Step:** So the vectors of $\operatorname{Null}(A)$ are in $\mathbb{R}^4$. The vector $\mathbf{v} = (3, -1, 3)$ has $3$ entries, so $A\mathbf{v}$ is not even defined, and $\mathbf{v}$ cannot be in $\operatorname{Null}(A)$.
**Step:** That is option 2. Option 1 counts the rows: the number of rows matters for the *column* space, not the null space. Options 3 and 5 invent conditions that have nothing to do with the definition.

---

:: id=null-space-10 kp=null-space d=1 section=null-space-sec1
? Let $A = \begin{bmatrix} 1 & -3 \\ 2 & -6 \\ -1 & 3 \end{bmatrix}$, $\mathbf{b}_1 = \begin{pmatrix} 2 \\ -1 \end{pmatrix}$, $\mathbf{b}_2 = \begin{pmatrix} 6 \\ 2 \end{pmatrix}$ and $\mathbf{b}_3 = \begin{pmatrix} -3 \\ 1 \end{pmatrix}$. Which of these vectors lie in $\operatorname{Null}(A)$?

1. $\mathbf{b}_1$ only
2. $\mathbf{b}_2$ only
3. $\mathbf{b}_3$ only
4. $\mathbf{b}_2$ and $\mathbf{b}_3$ only
5. None

**Correct:** 2

**Solution:**
**Step:** A vector $\mathbf{b}$ lies in $\operatorname{Null}(A)$ exactly when $A\mathbf{b} = \mathbf{0}$. $A$ has $2$ columns, so each $\mathbf{b}$ has the right size, and we multiply.
**Step:** $A\mathbf{b}_1 = (2 + 3,\ 4 + 6,\ -2 - 3) = (5, 10, -5) \neq \mathbf{0}$. And $A\mathbf{b}_3 = (-3 - 3,\ -6 - 6,\ 3 + 3) = (-6, -12, 6) \neq \mathbf{0}$.
**Step:** $A\mathbf{b}_2 = (6 - 6,\ 12 - 12,\ -6 + 6) = (0, 0, 0)$, so $\mathbf{b}_2 \in \operatorname{Null}(A)$. Only $\mathbf{b}_2$ qualifies: option 2. A shortcut is that every row of $A$ is a multiple of $(1, -3)$, so a vector is in the null space exactly when $x_1 = 3x_2$, and only $(6, 2)$ fits.

---

:: id=null-space-11 kp=null-space d=1 section=null-space-sec1
? Let $A = \begin{bmatrix} 2 & 3 \\ 1 & -2 \end{bmatrix}$, $\mathbf{b}_1 = \begin{pmatrix} 3 \\ -2 \end{pmatrix}$, $\mathbf{b}_2 = \begin{pmatrix} 2 \\ 1 \end{pmatrix}$ and $\mathbf{b}_3 = \begin{pmatrix} -3 \\ 2 \end{pmatrix}$. Which of these vectors lie in $\operatorname{Null}(A)$?

1. $\mathbf{b}_1$ only
2. $\mathbf{b}_1$ and $\mathbf{b}_3$ only
3. $\mathbf{b}_2$ only
4. $\mathbf{b}_3$ only
5. None

**Correct:** 5

**Solution:**
**Step:** We test each vector by computing $A\mathbf{b}$ and checking whether the result is $\mathbf{0}$.
**Step:** $A\mathbf{b}_1 = (6 - 6,\ 3 + 4) = (0, 7)$, which has a nonzero second entry. $A\mathbf{b}_2 = (4 + 3,\ 2 - 2) = (7, 0)$, nonzero in the first entry. $A\mathbf{b}_3 = (-6 + 6,\ -3 - 4) = (0, -7)$, nonzero again.
**Step:** None of the three products is the zero vector, so none of the vectors lies in the null space: option 5. Each vector zeroes only one of the two equations, which is not enough. (In fact $\det A = -7 \neq 0$, so $\mathbf{0}$ is the only vector in the null space of $A$.)

---

:: id=null-space-12 kp=null-space d=1 section=null-space-sec2
? Find $k$ such that $\mathbf{b} = \begin{pmatrix} k \\ 6 \end{pmatrix}$ lies in $\operatorname{Null}(A)$, where $A = \begin{bmatrix} 2 & -1 \\ -6 & 3 \\ 4 & -2 \end{bmatrix}$.

**Answer:** 3

**Solution:**
**Step:** $\mathbf{b} \in \operatorname{Null}(A)$ means $A\mathbf{b} = \mathbf{0}$. Multiplying row by row gives $(2k - 6,\ -6k + 18,\ 4k - 12)$.
**Step:** Each entry must be $0$. The first gives $2k = 6$, so $k = 3$. The second gives $-6k = -18$, so $k = 3$. The third gives $4k = 12$, so $k = 3$.
**Step:** The three equations agree, which is a good sign. So $k = 3$.

---

:: id=null-space-13 kp=null-space d=1 section=null-space-sec2
? Find $k$ such that $\mathbf{b} = \begin{pmatrix} 6 \\ k \\ 1 \end{pmatrix}$ lies in $\operatorname{Null}(A)$, where $A = \begin{bmatrix} 1 & -3 & 6 \\ 0 & 2 & -8 \end{bmatrix}$.

**Answer:** 4

**Solution:**
**Step:** We need $A\mathbf{b} = \mathbf{0}$. The first row gives $1(6) - 3k + 6(1) = 12 - 3k$. The second row gives $0(6) + 2k - 8(1) = 2k - 8$.
**Step:** The first entry must vanish: $12 - 3k = 0$, so $k = 4$. The second entry must vanish too: $2k - 8 = 0$, so $k = 4$.
**Step:** Both equations give $k = 4$, so this is the answer.

---

:: id=null-space-14 kp=null-space d=2 section=null-space-sec2
? Find $k$ such that $\mathbf{b} = \begin{pmatrix} -3 \\ 7 \\ k \end{pmatrix}$ lies in $\operatorname{Null}(A)$, where $A = \begin{bmatrix} 3 & 2 & -1 \\ 1 & -1 & 2 \\ 4 & 1 & 1 \end{bmatrix}$.

**Answer:** 5

**Solution:**
**Step:** The condition is $A\mathbf{b} = \mathbf{0}$. Multiply row by row: $3(-3) + 2(7) - k = 5 - k$, then $1(-3) - 7 + 2k = 2k - 10$, then $4(-3) + 7 + k = k - 5$.
**Step:** The first entry gives $5 - k = 0$, so $k = 5$. The second gives $2k = 10$, so $k = 5$. The third gives $k = 5$.
**Step:** All three agree, so $k = 5$. (They must agree here, because row 3 of $A$ is the sum of rows 1 and 2, so the third equation is the sum of the first two.)

---

:: id=null-space-15 kp=null-space d=3 section=null-space-sec3
? Let $A = \begin{bmatrix} 1 & -4 & 2 \\ -3 & 12 & -6 \\ 2 & -8 & 4 \end{bmatrix}$. Every vector of $\operatorname{Null}(A)$ has the form $(x_1, s, t)$ with $x_2 = s$ and $x_3 = t$ free. Find $x_1$ in terms of $s$ and $t$.

**Input:** $x_1 =$
**Answer:** 4s-2t

**Solution:**
**Step:** Row 2 is $-3$ times row 1, and row 3 is $2$ times row 1. So $R_2 := R_2 + 3R_1$ and $R_3 := R_3 - 2R_1$ turn rows 2 and 3 into zero rows, and the echelon form is a single row $[1\ \ -4\ \ 2]$.
**Step:** The only equation is $x_1 - 4x_2 + 2x_3 = 0$. The pivot is in column $1$, so $x_1$ is basic, and $x_2$ and $x_3$ are free.
**Step:** Substitute $x_2 = s$ and $x_3 = t$: $x_1 = 4s - 2t$. So $\operatorname{Null}(A) = \{(4s - 2t,\ s,\ t) : s, t \in \mathbb{R}\}$, a plane.
**Step:** Check with $s = 0$, $t = 1$: the vector $(-2, 0, 1)$ gives $-2 - 0 + 2 = 0$ in row 1 and therefore also zero in the other rows, which are multiples of it.

---

:: id=null-space-16 kp=null-space d=2 section=null-space-sec3
? Let $A = \begin{bmatrix} 2 & -6 \\ -1 & 3 \end{bmatrix}$. Every vector of $\operatorname{Null}(A)$ has the form $(x_1, s)$ with $x_2 = s$ free. Find $x_1$ in terms of $s$.

**Input:** $x_1 =$
**Answer:** 3s

**Solution:**
**Step:** The second row is $-\tfrac12$ times the first, so $R_2 := R_2 + \tfrac12R_1$ makes row 2 zero. The echelon form has one nonzero row $[2\ \ -6]$, and the only equation is $2x_1 - 6x_2 = 0$.
**Step:** The pivot is in column $1$, so $x_2$ is free. Put $x_2 = s$. Then $2x_1 = 6s$ and $x_1 = 3s$.
**Step:** So $\operatorname{Null}(A) = \{(3s, s) : s \in \mathbb{R}\}$, the line through the origin with direction $(3, 1)$. Check: $A(3, 1) = (6 - 6,\ -3 + 3) = (0, 0)$ ✓.

---

:: id=null-space-17 kp=null-space d=3 section=null-space-sec3
? Let $A = \begin{bmatrix} 1 & 2 & -1 \\ 2 & 5 & -3 \\ 1 & 3 & -2 \end{bmatrix}$. Every vector of $\operatorname{Null}(A)$ has the form $(x_1, x_2, t)$ with $x_3 = t$ free. Find $x_1$ and $x_2$ in terms of $t$.

**Input:** $x_1 =$
**Answer:** -t
**Input:** $x_2 =$
**Answer:** t

**Solution:**
**Step:** Row-reduce $A$. $R_2 := R_2 - 2R_1$ gives $[0\ \ 1\ \ -1]$ and $R_3 := R_3 - R_1$ gives $[0\ \ 1\ \ -1]$. Then $R_3 := R_3 - R_2$ makes row 3 zero.
**Step:** The pivots are in columns $1$ and $2$, so $x_1$ and $x_2$ are basic and $x_3$ is free. The equations are $x_1 + 2x_2 - x_3 = 0$ and $x_2 - x_3 = 0$.
**Step:** Put $x_3 = t$. The second equation gives $x_2 = t$. The first gives $x_1 = x_3 - 2x_2 = t - 2t = -t$.
**Step:** So $\operatorname{Null}(A) = \{(-t,\ t,\ t) : t \in \mathbb{R}\}$. Check with $t = 1$: $A(-1, 1, 1) = (-1 + 2 - 1,\ -2 + 5 - 3,\ -1 + 3 - 2) = (0, 0, 0)$ ✓.

---

:: id=null-space-18 kp=null-space d=4 section=null-space-sec3
? Let $A = \begin{bmatrix} 1 & 2 & 1 & -1 \\ 2 & 4 & 3 & 0 \\ 1 & 2 & 2 & 1 \end{bmatrix}$. Every vector of $\operatorname{Null}(A)$ has the form $(x_1, s, x_3, t)$ with $x_2 = s$ and $x_4 = t$ free. Find $x_1$ and $x_3$ in terms of $s$ and $t$.

**Input:** $x_1 =$
**Answer:** -2s+3t
**Input:** $x_3 =$
**Answer:** -2t

**Solution:**
**Step:** Row-reduce $A$. $R_2 := R_2 - 2R_1$ gives $[0\ \ 0\ \ 1\ \ 2]$ and $R_3 := R_3 - R_1$ gives $[0\ \ 0\ \ 1\ \ 2]$. Then $R_3 := R_3 - R_2$ makes row 3 zero.
**Step:** The pivots are in columns $1$ and $3$. So $x_1$ and $x_3$ are basic, and $x_2$ and $x_4$ are free, which agrees with the names $s$ and $t$ in the problem. The equations are $x_1 + 2x_2 + x_3 - x_4 = 0$ and $x_3 + 2x_4 = 0$.
**Step:** Back-substitute from the second equation: $x_3 = -2x_4 = -2t$.
**Step:** The first equation then gives $x_1 = -2x_2 - x_3 + x_4 = -2s + 2t + t = -2s + 3t$.
**Step:** So $\operatorname{Null}(A) = \{(-2s + 3t,\ s,\ -2t,\ t)\}$. Check with $s = 0$, $t = 1$: $A(3, 0, -2, 1) = (3 - 2 - 1,\ 6 - 6 + 0,\ 3 - 4 + 1) = (0, 0, 0)$ ✓.

---

:: id=null-space-19 kp=null-space d=2 section=null-space-sec4
? Let $A = \begin{bmatrix} 1 & 3 \\ 2 & 5 \\ -1 & 4 \end{bmatrix}$. What is $\operatorname{Null}(A)$?

1. $\left\{ \begin{pmatrix} -3s \\ s \end{pmatrix} : s \in \mathbb{R} \right\}$
2. $\left\{ \begin{pmatrix} s \\ -3s \end{pmatrix} : s \in \mathbb{R} \right\}$
3. $\left\{ \mathbf{0} \right\}$
4. $\left\{ \begin{pmatrix} 5s \\ -2s \end{pmatrix} : s \in \mathbb{R} \right\}$
5. $\mathbb{R}^2$

**Correct:** 3

**Solution:**
**Step:** $A$ has $2$ columns, so the null space is in $\mathbb{R}^2$. Row-reduce: $R_2 := R_2 - 2R_1$ gives $[0\ \ -1]$, and $R_3 := R_3 + R_1$ gives $[0\ \ 7]$.
**Step:** Then $R_3 := R_3 + 7R_2$ makes row 3 zero. The echelon form has a pivot in each of the two columns, so there is no free variable.
**Step:** The system is $x_1 + 3x_2 = 0$ and $-x_2 = 0$. So $x_2 = 0$ and then $x_1 = 0$. The null space is $\{\mathbf{0}\}$, option 3.
**Step:** Options 1, 2 and 4 are lines, which need a free variable. Option 1 comes from using only the first row and treating $x_2$ as free. That is wrong because the other rows force $x_2 = 0$.

---

:: id=null-space-20 kp=null-space d=3 section=null-space-sec2
? Find $k$ and $m$ such that $\mathbf{b} = \begin{pmatrix} k \\ m \\ 1 \end{pmatrix}$ lies in $\operatorname{Null}(A)$, where $A = \begin{bmatrix} 1 & 2 & 1 \\ 2 & 3 & 0 \\ 1 & 0 & -3 \end{bmatrix}$.

**Input:** $k =$
**Answer:** 3
**Input:** $m =$
**Answer:** -2

**Solution:**
**Step:** The condition is $A\mathbf{b} = \mathbf{0}$. Multiplying gives $(k + 2m + 1,\ 2k + 3m,\ k - 3)$, and all three entries must be $0$. That is a system of three equations in the two unknowns $k$ and $m$.
**Step:** The third equation involves only $k$: $k - 3 = 0$, so $k = 3$.
**Step:** The second equation then gives $6 + 3m = 0$, so $m = -2$.
**Step:** Check with the first equation: $k + 2m + 1 = 3 - 4 + 1 = 0$ ✓. All three equations hold, so $k = 3$ and $m = -2$.

:: id=column-space-01 kp=column-space d=2 section=column-space-sec4
? **From Algebra Exercise Sheet "Vector Spaces" #4(a) (also "Linear Algebra" #44).** Let $A = \begin{bmatrix} 1 & 2 & 4 \\ 0 & 3 & 6 \\ 0 & 0 & 0 \end{bmatrix}$. For which $\mathbf{b} = (b_1, b_2, b_3)$ is $A\mathbf{x} = \mathbf{b}$ consistent?

1. Every $\mathbf{b}$
2. $b_1 = b_2 = b_3 = 0$
3. $b_3 = 0$
4. $b_2 = 3b_1$
5. $b_1 + b_2 + b_3 = 0$

**Correct:** 3

**Solution:**
**Step:** $A\mathbf{x} = \mathbf{b}$ is consistent exactly when $\mathbf{b} \in \operatorname{Col}(A)$. The matrix is already in echelon form, so we can read the conditions from $[A \mid \mathbf{b}]$ directly: rows $[1\ \ 2\ \ 4 \mid b_1]$, $[0\ \ 3\ \ 6 \mid b_2]$ and $[0\ \ 0\ \ 0 \mid b_3]$.
**Step:** The first two rows have pivots in columns $1$ and $2$. They can always be solved, for example $x_3 = 0$, then $x_2 = b_2/3$ and $x_1 = b_1 - 2b_2/3$. They impose no condition on $\mathbf{b}$.
**Step:** The last row says $0 = b_3$. That is the only condition, so $\mathbf{b} \in \operatorname{Col}(A)$ exactly when $b_3 = 0$ (option 3). The column space is the plane $b_3 = 0$. Option 1 ignores the zero row, and options 2, 4 and 5 describe conditions that no row produces.

---

:: id=column-space-02 kp=column-space d=3 section=column-space-sec4
? **From Algebra Exercise Sheet "Vector Spaces" #4(b) (also "Linear Algebra" #44).** Let $A = \begin{bmatrix} 1 & 4 & 2 \\ 2 & 8 & 4 \\ -1 & -4 & -2 \end{bmatrix}$. For which $\mathbf{b} = (b_1, b_2, b_3)$ is $A\mathbf{x} = \mathbf{b}$ consistent?

1. $b_2 = 2b_1$
2. $b_2 = 2b_1$ and $b_3 = -b_1$
3. $b_3 = -b_1$
4. $b_1 + b_2 + b_3 = 0$
5. Every $\mathbf{b}$

**Correct:** 2

**Solution:**
**Step:** We keep $\mathbf{b}$ symbolic and row-reduce $[A \mid \mathbf{b}]$ with rows $[1\ \ 4\ \ 2 \mid b_1]$, $[2\ \ 8\ \ 4 \mid b_2]$, $[-1\ \ -4\ \ -2 \mid b_3]$.
**Step:** Row 2 is twice row 1 and row 3 is $-1$ times row 1 on the left side. So $R_2 := R_2 - 2R_1$ gives $[0\ \ 0\ \ 0 \mid b_2 - 2b_1]$ and $R_3 := R_3 + R_1$ gives $[0\ \ 0\ \ 0 \mid b_3 + b_1]$.
**Step:** Both zero rows must read $0 = 0$, so $b_2 - 2b_1 = 0$ and $b_3 + b_1 = 0$. Together this is option 2: $b_2 = 2b_1$ and $b_3 = -b_1$. Options 1 and 3 each keep only one of the two conditions, so they let in vectors that are not reachable.
**Step:** Geometrically, all columns of $A$ are multiples of $(1, 2, -1)$, so $\operatorname{Col}(A)$ is the line through that vector, and a line in $\mathbb{R}^3$ needs two conditions.

---

:: id=column-space-03 kp=column-space d=3 section=column-space-sec4
? **From Algebra Exercise Sheet "Vector Spaces" #4(c) (also "Linear Algebra" #44).** Let $A = \begin{bmatrix} 1 & 4 \\ 2 & 9 \\ -1 & -4 \end{bmatrix}$. For which $\mathbf{b} = (b_1, b_2, b_3)$ is $A\mathbf{x} = \mathbf{b}$ consistent?

1. $b_2 = 2b_1$
2. $b_3 = b_1$
3. $b_3 = -b_1$
4. $b_2 = 2b_1$ and $b_3 = -b_1$
5. Every $\mathbf{b}$

**Correct:** 3

**Solution:**
**Step:** Row-reduce $[A \mid \mathbf{b}]$ with rows $[1\ \ 4 \mid b_1]$, $[2\ \ 9 \mid b_2]$ and $[-1\ \ -4 \mid b_3]$.
**Step:** Clear the first column: $R_2 := R_2 - 2R_1$ gives $[0\ \ 1 \mid b_2 - 2b_1]$ and $R_3 := R_3 + R_1$ gives $[0\ \ 0 \mid b_3 + b_1]$.
**Step:** Row 2 has a pivot in column $2$, so it is always solvable: $x_2 = b_2 - 2b_1$. Row 3 is the zero row $[0\ \ 0 \mid b_3 + b_1]$, which demands $b_3 = -b_1$ (option 3).
**Step:** Option 1 would be the condition if the second row were the dependent one, but here the second row is independent of the first. Option 4 adds a condition that is not produced. So $\operatorname{Col}(A)$ is the plane $b_3 = -b_1$.

---

:: id=column-space-04 kp=column-space d=4 section=column-space-sec4
? **From Algebra Exercise Sheet "Linear Algebra" #46(a).** Let $A = \begin{bmatrix} 1 & 2 \\ 2 & 4 \\ 2 & 5 \\ 3 & 9 \end{bmatrix}$. For which $\mathbf{b} = (b_1, b_2, b_3, b_4)$ is $A\mathbf{x} = \mathbf{b}$ consistent?

1. $b_2 = 2b_1$ only
2. $b_2 = 2b_1$ and $b_4 = 3b_3 - 3b_1$
3. $b_2 = 2b_1$ and $b_4 = 3b_3 - b_1$
4. $b_4 = 3b_3 - 3b_1$ only
5. Every $\mathbf{b}$

**Correct:** 2

**Solution:**
**Step:** Row-reduce $[A \mid \mathbf{b}]$ with rows $[1\ \ 2 \mid b_1]$, $[2\ \ 4 \mid b_2]$, $[2\ \ 5 \mid b_3]$ and $[3\ \ 9 \mid b_4]$. Start by clearing column $1$: $R_2 := R_2 - 2R_1$, $R_3 := R_3 - 2R_1$ and $R_4 := R_4 - 3R_1$.
**Step:** The rows become $[0\ \ 0 \mid b_2 - 2b_1]$, $[0\ \ 1 \mid b_3 - 2b_1]$ and $[0\ \ 3 \mid b_4 - 3b_1]$. The row with the pivot is $R_3$, so use it to clear $R_4$: $R_4 := R_4 - 3R_3$ gives $[0\ \ 0 \mid b_4 - 3b_1 - 3(b_3 - 2b_1)]$.
**Step:** Simplify the last entry: $b_4 - 3b_1 - 3b_3 + 6b_1 = b_4 + 3b_1 - 3b_3$. So we have two zero rows, with the conditions $b_2 - 2b_1 = 0$ and $b_4 + 3b_1 - 3b_3 = 0$.
**Step:** The second condition is $b_4 = 3b_3 - 3b_1$, so the answer is option 2. Option 3 makes an error in the coefficient of $b_1$, option 1 and option 4 each drop a condition. There are two conditions because $4 \times 2$ with two pivots leaves two zero rows.

---

:: id=column-space-05 kp=column-space d=4 section=column-space-sec4
? **From Algebra Exercise Sheet "Linear Algebra" #46(b).** Let $A = \begin{bmatrix} 1 & 2 & 3 \\ 2 & 4 & 6 \\ 2 & 5 & 7 \\ 3 & 9 & 12 \end{bmatrix}$. For which $\mathbf{b} = (b_1, b_2, b_3, b_4)$ is $A\mathbf{x} = \mathbf{b}$ consistent?

1. $b_2 = 2b_1$ and $b_4 = 3b_3 - 3b_1$ (the same two conditions as for the matrix without the third column)
2. $b_2 = 2b_1$ only, because the extra column adds a free variable
3. Every $\mathbf{b}$, because there are now more columns than needed
4. $b_2 = 2b_1$, $b_4 = 3b_3 - 3b_1$ and one more condition from the third column
5. $b_4 = 3b_3 - 3b_1$ only

**Correct:** 1

**Solution:**
**Step:** The third column is $(3, 6, 7, 12)$, and $(1, 2, 2, 3) + (2, 4, 5, 9) = (3, 6, 7, 12)$. So column $3$ is the sum of columns $1$ and $2$.
**Step:** A combination with the extra column adds nothing new, because $x_3\mathbf{a}_3 = x_3\mathbf{a}_1 + x_3\mathbf{a}_2$ can be absorbed into the first two coefficients. So $\operatorname{Col}(A)$ is the same set as for the $4 \times 2$ matrix of the previous exercise.
**Step:** Row-reduction agrees. The third column becomes $[3,\ 0,\ 1,\ 0]^T$ after the same row operations as before, and the pivots stay in columns $1$ and $2$. The two zero rows are still $0 = b_2 - 2b_1$ and $0 = b_4 + 3b_1 - 3b_3$.
**Step:** The answer is option 1. Option 4 expects the new column to create a condition, but a column can only add conditions if it is the way to leave the span, and this one lies inside it. Option 3 confuses extra columns with extra freedom: they only add free variables, not new reachable vectors.

---

:: id=column-space-06 kp=column-space d=3 section=column-space-sec1
? **From Algebra Exercise Sheet "Linear Algebra" #70 (column space part).** Let $A = \begin{bmatrix} 2 & 4 & -2 & 1 \\ -2 & -5 & 7 & 3 \\ 3 & 7 & -8 & 6 \end{bmatrix}$ and $\mathbf{v} = (3, -1, 3)$. Which statement is correct?

1. $\mathbf{v} \notin \operatorname{Col}(A)$, because $A$ has $4$ columns and $\mathbf{v}$ has $3$ entries.
2. $\mathbf{v} \in \operatorname{Col}(A)$, because the echelon form of $A$ has a pivot in every row, so $A\mathbf{x} = \mathbf{b}$ is consistent for every $\mathbf{b}$.
3. $\mathbf{v} \notin \operatorname{Col}(A)$, because the echelon form of $A$ has a free column.
4. $\mathbf{v} \in \operatorname{Col}(A)$, only if the first three columns are independent.
5. $\mathbf{v} \notin \operatorname{Col}(A)$, because $\mathbf{v}$ is not one of the columns.

**Correct:** 2

**Solution:**
**Step:** $\mathbf{v} \in \operatorname{Col}(A)$ means $A\mathbf{x} = \mathbf{v}$ is consistent. The columns of $A$ have $3$ entries, so $\mathbf{v} \in \mathbb{R}^3$ is the right size, which rules out option 1.
**Step:** Row-reduce $A$: $R_2 := R_2 + R_1$ gives $[0\ \ -1\ \ 5\ \ 4]$ and $R_3 := R_3 - \tfrac32R_1$ gives $[0\ \ 1\ \ -5\ \ \tfrac92]$. Then $R_3 := R_3 + R_2$ gives $[0\ \ 0\ \ 0\ \ \tfrac{17}{2}]$.
**Step:** The echelon form has pivots in columns $1$, $2$ and $4$: a pivot in each of the three rows. So there is no zero row, and no equation $0 = c$ can appear, whatever $\mathbf{b}$ is. Every vector of $\mathbb{R}^3$ is in $\operatorname{Col}(A)$, including $\mathbf{v}$.
**Step:** That is option 2. Option 3 says the free column blocks consistency, but free variables only add solutions. Option 5 is a wrong test: a vector can be in the column space without being a column. Option 4 invents a condition that is not needed.

---

:: id=column-space-07 kp=column-space d=2 section=column-space-sec3
? **From Algebra Exercise Sheet "Linear Algebra" #70 (column space part).** Let $A = \begin{bmatrix} 2 & 4 & -2 & 1 \\ -2 & -5 & 7 & 3 \\ 3 & 7 & -8 & 6 \end{bmatrix}$ and $\mathbf{u} = (3, -2, -1, 0)$. Could $\mathbf{u}$ be in $\operatorname{Col}(A)$?

1. Yes, because $A$ has $4$ columns and $\mathbf{u}$ has $4$ entries.
2. No, because $\operatorname{Col}(A)$ is a subspace of $\mathbb{R}^3$ and $\mathbf{u}$ is in $\mathbb{R}^4$.
3. Yes, because the last entry of $\mathbf{u}$ is $0$.
4. No, because $\mathbf{u}$ is not one of the columns of $A$.
5. Only if $A\mathbf{u} = \mathbf{0}$.

**Correct:** 2

**Solution:**
**Step:** $\operatorname{Col}(A)$ is the span of the columns of $A$. Each column of $A$ has as many entries as $A$ has rows, here $3$. So every combination of columns is a vector in $\mathbb{R}^3$.
**Step:** The vector $\mathbf{u} = (3, -2, -1, 0)$ has $4$ entries, so it lives in $\mathbb{R}^4$, a different space. No equation can make a vector with $4$ entries equal a vector with $3$ entries, so $\mathbf{u} \notin \operatorname{Col}(A)$ without any row reduction.
**Step:** That is option 2. Option 1 counts columns instead of rows, which is the usual slip. Option 4 gives a wrong reason, because membership never requires being a column. Option 5 mixes up the null space (vectors with $A\mathbf{x} = \mathbf{0}$) with the column space.

---

:: id=column-space-08 kp=column-space d=1 section=column-space-sec1
? Let $B = \begin{bmatrix} 3 & 1 \\ 2 & -1 \end{bmatrix}$ and $\mathbf{b} = \begin{pmatrix} 1 \\ 4 \end{pmatrix}$. The vector $\mathbf{b}$ is in $\operatorname{Col}(B)$. Find $x_1 x_2$, where $\mathbf{b} = x_1\mathbf{b}_1 + x_2\mathbf{b}_2$ and $\mathbf{b}_1, \mathbf{b}_2$ are the columns of $B$.

**Answer:** -2

**Solution:**
**Step:** $\mathbf{b} \in \operatorname{Col}(B)$ means $B\mathbf{x} = \mathbf{b}$ has a solution, where $\mathbf{x} = (x_1, x_2)$ holds the coefficients. Row by row: $3x_1 + x_2 = 1$ and $2x_1 - x_2 = 4$.
**Step:** Adding the two equations eliminates $x_2$: $5x_1 = 5$, so $x_1 = 1$. Then $x_2 = 1 - 3x_1 = -2$. Check in the second equation: $2(1) - (-2) = 4$ ✓.
**Step:** So $\mathbf{b} = 1\mathbf{b}_1 - 2\mathbf{b}_2$ and $x_1 x_2 = 1 \cdot (-2) = -2$.

---

:: id=column-space-09 kp=column-space d=1 section=column-space-sec1
? Let $H = \begin{bmatrix} 1 & 3 \\ 0 & 1 \\ 0 & -2 \end{bmatrix}$ and $\mathbf{b} = \begin{pmatrix} 4 \\ 2 \\ -4 \end{pmatrix}$. The vector $\mathbf{b}$ is in $\operatorname{Col}(H)$. Find $x_1 x_2$, where $\mathbf{b} = x_1\mathbf{h}_1 + x_2\mathbf{h}_2$ and $\mathbf{h}_1, \mathbf{h}_2$ are the columns of $H$.

**Answer:** -4

**Solution:**
**Step:** We solve $H\mathbf{x} = \mathbf{b}$. The rows give $x_1 + 3x_2 = 4$, then $x_2 = 2$, then $-2x_2 = -4$. The second and third equations both involve only $x_2$.
**Step:** The second equation gives $x_2 = 2$, and the third agrees: $-2(2) = -4$ ✓. The first equation then gives $x_1 = 4 - 3(2) = -2$.
**Step:** So $\mathbf{b} = -2\mathbf{h}_1 + 2\mathbf{h}_2$ and $x_1 x_2 = (-2)(2) = -4$.

---

:: id=column-space-10 kp=column-space d=2 section=column-space-sec1
? Let $H = \begin{bmatrix} 1 & 2 \\ 0 & 1 \\ 1 & -1 \end{bmatrix}$ and $\mathbf{b} = \begin{pmatrix} 3 \\ 2 \\ 2 \end{pmatrix}$. Determine whether $\mathbf{b} \in \operatorname{Col}(H)$. If so, what is $x_1 x_2$, where $\mathbf{b} = x_1\mathbf{h}_1 + x_2\mathbf{h}_2$?

1. $-2$
2. $6$
3. $0$
4. $2$
5. $\mathbf{b}$ is not in $\operatorname{Col}(H)$

**Correct:** 5

**Solution:**
**Step:** $\mathbf{b} \in \operatorname{Col}(H)$ exactly when $H\mathbf{x} = \mathbf{b}$ has a solution. The rows read $x_1 + 2x_2 = 3$, then $x_2 = 2$, then $x_1 - x_2 = 2$.
**Step:** The second equation gives $x_2 = 2$, and the first then gives $x_1 = 3 - 4 = -1$. Using only these two, $x_1 x_2 = -2$, which is option 1 and the trap.
**Step:** The third equation needs $x_1 - x_2 = -1 - 2 = -3$, but the right side is $2$. The system is inconsistent, so $\mathbf{b} \notin \operatorname{Col}(H)$, which is option 5.

---

:: id=column-space-11 kp=column-space d=1 section=column-space-sec2
? Find $k$ such that $\mathbf{b} = \begin{pmatrix} 4 \\ 5 \\ k \end{pmatrix}$ lies in $\operatorname{Col}(A)$, where $A = \begin{bmatrix} 2 & 1 \\ 1 & 2 \\ 3 & -1 \end{bmatrix}$.

**Answer:** 1

**Solution:**
**Step:** $\mathbf{b} \in \operatorname{Col}(A)$ means $A\mathbf{x} = \mathbf{b}$ is consistent. The rows give $2x_1 + x_2 = 4$, then $x_1 + 2x_2 = 5$, then $3x_1 - x_2 = k$. Only the third equation contains $k$.
**Step:** Solve the first two. From the first, $x_2 = 4 - 2x_1$. Substituting into the second: $x_1 + 8 - 4x_1 = 5$, so $x_1 = 1$ and $x_2 = 2$.
**Step:** The third equation then gives $k = 3(1) - 2 = 1$.

---

:: id=column-space-12 kp=column-space d=2 section=column-space-sec2
? Find $k$ such that $\mathbf{b} = \begin{pmatrix} 0 \\ k + 2 \\ 1 \end{pmatrix}$ lies in $\operatorname{Col}(A)$, where $A = \begin{bmatrix} 1 & 2 \\ 3 & -1 \\ 2 & 3 \end{bmatrix}$.

**Answer:** 5

**Solution:**
**Step:** We need $A\mathbf{x} = \mathbf{b}$ to be consistent. The rows give $x_1 + 2x_2 = 0$, then $3x_1 - x_2 = k + 2$, then $2x_1 + 3x_2 = 1$. The unknown $k$ is in the middle row, so the first and third rows fix the coefficients.
**Step:** From the first row $x_1 = -2x_2$. The third row becomes $-4x_2 + 3x_2 = 1$, so $x_2 = -1$ and $x_1 = 2$.
**Step:** The second row then says $k + 2 = 3(2) - (-1) = 7$, so $k = 5$.

---

:: id=column-space-13 kp=column-space d=3 section=column-space-sec2
? Find $k$ such that $\mathbf{b} = \begin{pmatrix} 2k - 1 \\ -1 \\ 6 \end{pmatrix}$ lies in $\operatorname{Col}(A)$, where $A = \begin{bmatrix} 4 & 1 \\ 1 & 3 \\ 2 & -2 \end{bmatrix}$.

**Answer:** 4

**Solution:**
**Step:** The condition is that $A\mathbf{x} = \mathbf{b}$ is consistent. The rows give $4x_1 + x_2 = 2k - 1$, then $x_1 + 3x_2 = -1$, then $2x_1 - 2x_2 = 6$. The unknown is in the first row, so the second and third rows fix the coefficients.
**Step:** The third row gives $x_1 - x_2 = 3$, so $x_1 = 3 + x_2$. Substituting into the second: $3 + x_2 + 3x_2 = -1$, so $x_2 = -1$ and $x_1 = 2$.
**Step:** The first row now reads $4(2) + (-1) = 7$, and it must equal the entry $2k - 1$. So $2k - 1 = 7$.
**Step:** Solve for $k$: $2k = 8$, so $k = 4$. The unknown appears as $2k - 1$, so we solve for the whole expression first and divide by $2$ afterwards.

---

:: id=column-space-14 kp=column-space d=3 section=column-space-sec3
? Let $E = \begin{bmatrix} 1 & -3 & 2 & 1 \\ 2 & -6 & 4 & 2 \\ 1 & -2 & 0 & -1 \end{bmatrix}$ and $\mathbf{b} = \begin{pmatrix} 1 \\ 5 \\ 3 \end{pmatrix}$. Determine whether $\mathbf{b} \in \operatorname{Col}(E)$. If so, find $x_1 x_2 x_3 x_4$ for one set of coefficients.

1. $0$
2. $1$
3. $-6$
4. $6$
5. $\mathbf{b}$ is not in $\operatorname{Col}(E)$

**Correct:** 5

**Solution:**
**Step:** We need $E\mathbf{x} = \mathbf{b}$ to be consistent. Reduce the augmented matrix. The second row of $E$ is exactly twice the first row.
**Step:** Apply $R_2 := R_2 - 2R_1$. The left part of row 2 becomes $[0\ \ 0\ \ 0\ \ 0]$, and the right side becomes $5 - 2(1) = 3$. So row 2 is $[0\ \ 0\ \ 0\ \ 0 \mid 3]$.
**Step:** This row says $0 = 3$, which is impossible. The system is inconsistent, so $\mathbf{b} \notin \operatorname{Col}(E)$, which is option 5.
**Step:** With four columns the product $x_1 x_2 x_3 x_4$ would not even be determined, because a free variable would let the coefficients vary. That is why options 1 to 4 cannot be right here, and why inconsistency has to be detected before asking for coefficients.

---

:: id=column-space-15 kp=column-space d=2 section=column-space-sec3
? Let $C = \begin{bmatrix} 1 & -1 & 2 \\ 2 & 0 & 3 \\ 1 & -3 & 1 \end{bmatrix}$ and $\mathbf{b} = \begin{pmatrix} 1 \\ 7 \\ -6 \end{pmatrix}$. The vector $\mathbf{b}$ is in $\operatorname{Col}(C)$. Find $x_1 x_2 x_3$, where $\mathbf{b} = x_1\mathbf{c}_1 + x_2\mathbf{c}_2 + x_3\mathbf{c}_3$.

**Answer:** 6

**Solution:**
**Step:** Solve $C\mathbf{x} = \mathbf{b}$ by row reduction. The augmented matrix has rows $[1\ \ -1\ \ 2 \mid 1]$, $[2\ \ 0\ \ 3 \mid 7]$ and $[1\ \ -3\ \ 1 \mid -6]$.
**Step:** Clear the first column with $R_2 := R_2 - 2R_1$ and $R_3 := R_3 - R_1$. Row 2 becomes $[0\ \ 2\ \ -1 \mid 5]$ and row 3 becomes $[0\ \ -2\ \ -1 \mid -7]$.
**Step:** Then $R_3 := R_3 + R_2$ gives $[0\ \ 0\ \ -2 \mid -2]$, so $x_3 = 1$. Row 2: $2x_2 - 1 = 5$, so $x_2 = 3$. Row 1: $x_1 - 3 + 2 = 1$, so $x_1 = 2$.
**Step:** So $\mathbf{b} = 2\mathbf{c}_1 + 3\mathbf{c}_2 + \mathbf{c}_3$ and $x_1 x_2 x_3 = 2 \cdot 3 \cdot 1 = 6$.

---

:: id=column-space-16 kp=column-space d=3 section=column-space-sec3
? Let $C = \begin{bmatrix} 2 & 1 & -1 \\ 1 & -2 & 3 \\ 0 & 3 & 1 \end{bmatrix}$ and $\mathbf{b} = \begin{pmatrix} 5 \\ -2 \\ -5 \end{pmatrix}$. The vector $\mathbf{b}$ is in $\operatorname{Col}(C)$. Find $x_1 x_2 x_3$, where $\mathbf{b} = x_1\mathbf{c}_1 + x_2\mathbf{c}_2 + x_3\mathbf{c}_3$.

**Answer:** 4

**Solution:**
**Step:** We solve $C\mathbf{x} = \mathbf{b}$. The rows give $2x_1 + x_2 - x_3 = 5$, then $x_1 - 2x_2 + 3x_3 = -2$, then $3x_2 + x_3 = -5$. The third row has no $x_1$, so it will serve as the last equation.
**Step:** Eliminate $x_1$ from the first two rows. From the second, $x_1 = -2 + 2x_2 - 3x_3$. Substituting into the first: $-4 + 4x_2 - 6x_3 + x_2 - x_3 = 5$, so $5x_2 - 7x_3 = 9$.
**Step:** Now combine with the third equation. From $3x_2 + x_3 = -5$ we get $x_3 = -5 - 3x_2$. Then $5x_2 + 35 + 21x_2 = 9$, so $26x_2 = -26$ and $x_2 = -1$. So $x_3 = -5 + 3 = -2$.
**Step:** Back in the expression for $x_1$: $x_1 = -2 + 2(-1) - 3(-2) = 2$. Check the first row: $2(2) + (-1) - (-2) = 5$ ✓. So $x_1 x_2 x_3 = 2 \cdot (-1) \cdot (-2) = 4$.

---

:: id=column-space-17 kp=column-space d=4 section=column-space-sec2
? Find $k$ such that $\mathbf{b} = \begin{pmatrix} 1 \\ k \\ 2 \end{pmatrix}$ lies in $\operatorname{Col}(A)$, where $A = \begin{bmatrix} 1 & 2 & 3 \\ 2 & 4 & 6 \\ 1 & 0 & 1 \end{bmatrix}$.

**Answer:** 2

**Solution:**
**Step:** We need $A\mathbf{x} = \mathbf{b}$ to be consistent. Write $[A \mid \mathbf{b}]$ with rows $[1\ \ 2\ \ 3 \mid 1]$, $[2\ \ 4\ \ 6 \mid k]$ and $[1\ \ 0\ \ 1 \mid 2]$. This time the matrix has dependent rows, so we expect a zero row to appear.
**Step:** Clear the first column: $R_2 := R_2 - 2R_1$ gives $[0\ \ 0\ \ 0 \mid k - 2]$, and $R_3 := R_3 - R_1$ gives $[0\ \ -2\ \ -2 \mid 1]$.
**Step:** Row 3 has a pivot in column $2$, so it is solvable (for example $x_3 = 0$ and $x_2 = -\tfrac12$). Row 2 is the zero row $[0\ \ 0\ \ 0 \mid k - 2]$, and it demands $k - 2 = 0$.
**Step:** So $k = 2$. For this value the system has infinitely many solutions, because column $3$ is the sum of columns $1$ and $2$ and gives a free variable.

---

:: id=column-space-19 kp=column-space d=3 section=column-space-sec3
? Let $E = \begin{bmatrix} 1 & 0 & 0 & 0 \\ 1 & 2 & 0 & 0 \\ 0 & 1 & 1 & 0 \\ 2 & 0 & 1 & 1 \end{bmatrix}$ and $\mathbf{b} = \begin{pmatrix} 2 \\ 6 \\ 1 \\ 6 \end{pmatrix}$. The vector $\mathbf{b}$ is in $\operatorname{Col}(E)$. Find $x_1 x_2 x_3 x_4$, where $\mathbf{b} = x_1\mathbf{e}_1 + x_2\mathbf{e}_2 + x_3\mathbf{e}_3 + x_4\mathbf{e}_4$ and $\mathbf{e}_1, \dots, \mathbf{e}_4$ are the columns of $E$.

**Answer:** -12

**Solution:**
**Step:** $\mathbf{b} \in \operatorname{Col}(E)$ means $E\mathbf{x} = \mathbf{b}$ has a solution, and the solution holds the coefficients. Row by row: $x_1 = 2$, then $x_1 + 2x_2 = 6$, then $x_2 + x_3 = 1$, then $2x_1 + x_3 + x_4 = 6$.
**Step:** The matrix is lower triangular, so each equation brings in one new unknown. The first row gives $x_1 = 2$. The second gives $2x_2 = 6 - 2 = 4$, so $x_2 = 2$.
**Step:** The third row gives $x_3 = 1 - x_2 = -1$. The fourth row gives $x_4 = 6 - 2x_1 - x_3 = 6 - 4 + 1 = 3$.
**Step:** So $\mathbf{b} = 2\mathbf{e}_1 + 2\mathbf{e}_2 - \mathbf{e}_3 + 3\mathbf{e}_4$, and the product is $2 \cdot 2 \cdot (-1) \cdot 3 = -12$.

---

:: id=column-space-18 kp=column-space d=4 section=column-space-sec2
? Find $k$ such that $\mathbf{b} = \begin{pmatrix} 2 \\ 3 \\ k \end{pmatrix}$ lies in $\operatorname{Col}(A)$, where $A = \begin{bmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \\ 1 & 2 & 1 \end{bmatrix}$.

**Answer:** 5

**Solution:**
**Step:** The vector $\mathbf{b}$ is in $\operatorname{Col}(A)$ exactly when $A\mathbf{x} = \mathbf{b}$ is consistent. Write the augmented matrix with rows $[1\ \ 1\ \ 0 \mid 2]$, $[0\ \ 1\ \ 1 \mid 3]$ and $[1\ \ 2\ \ 1 \mid k]$.
**Step:** Clear the first column: $R_3 := R_3 - R_1$ gives $[0\ \ 1\ \ 1 \mid k - 2]$.
**Step:** Now row 3 and row 2 have the same left side $[0\ \ 1\ \ 1]$. Apply $R_3 := R_3 - R_2$, which gives $[0\ \ 0\ \ 0 \mid k - 2 - 3] = [0\ \ 0\ \ 0 \mid k - 5]$.
**Step:** The zero row demands $k - 5 = 0$, so $k = 5$. This matches the pattern of $A$: the third row is the sum of the first two rows, so every vector in $\operatorname{Col}(A)$ has $b_3 = b_1 + b_2 = 2 + 3 = 5$.

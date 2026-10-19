:: id=solution-structure-01 kp=solution-structure d=2 section=solution-structure-sec1
? **From Algebra Exercise Sheet "Linear Algebra" #45(a).** Solve $A\mathbf{x} = \mathbf{b}$ for

$$A = \begin{bmatrix} 1 & 2 & 0 & 1 \\ 0 & 1 & 1 & 0 \\ 1 & 2 & 0 & 0 \end{bmatrix}, \qquad \mathbf{b} = \begin{bmatrix} 1 \\ 0 \\ 3 \end{bmatrix}.$$

Write the complete solution as $\mathbf{x} = \mathbf{x}_p + t\,\mathbf{n}$, where $t$ is the free variable and $\mathbf{x}_p$ has the free variable $0$. Enter the matrix whose columns are $\mathbf{x}_p$ and $\mathbf{n}$.

**Answer:** \begin{pmatrix} 3 & 2 \\ 0 & -1 \\ 0 & 1 \\ -2 & 0 \end{pmatrix}

**Solution:**
**Step:** Every solution of $A\mathbf{x} = \mathbf{b}$ has the form $\mathbf{x}_p + \mathbf{n}$ with $\mathbf{n} \in \operatorname{Null}(A)$, so we row reduce $[A \mid \mathbf{b}]$ to find $\mathbf{x}_p$ and the special solutions. Subtracting $R_1$ from $R_3$ gives $[0\ \ 0\ \ 0\ \ -1 \mid 2]$, so $x_4 = -2$. The system is consistent, because no row says $0 = c$ with $c \ne 0$.
**Step:** Now $R_2$ reads $x_2 + x_3 = 0$ and $R_1$ reads $x_1 + 2x_2 + x_4 = 1$. The pivots are in columns $1$, $2$ and $4$, so $x_3$ is the only free variable. Call it $t$.
**Step:** Then $x_2 = -t$, and $x_1 = 1 - 2x_2 - x_4 = 1 + 2t + 2 = 3 + 2t$. So $\mathbf{x} = (3 + 2t,\ -t,\ t,\ -2)$.
**Step:** Split by the parameter: $\mathbf{x} = (3, 0, 0, -2) + t\,(2, -1, 1, 0)$. Check $\mathbf{x}_p$ in the third row of $A$: $3 + 0 + 0 + 0 = 3$ ✓. Check $\mathbf{n}$ in the first row with right side $0$: $2 - 2 + 0 + 0 = 0$ ✓.

---

:: id=solution-structure-02 kp=solution-structure d=3 section=solution-structure-sec1
? **From Algebra Exercise Sheet "Linear Algebra" #45(b).** Let

$$A = \begin{bmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \\ 7 & 8 & 9 \end{bmatrix}, \qquad \mathbf{b} = \begin{bmatrix} 1 \\ 0 \\ 3 \end{bmatrix}.$$

Which statement about $A\mathbf{x} = \mathbf{b}$ is correct?

1. There is no solution, because $b_3 \ne 2b_2 - b_1$ while row $3$ of $A$ equals $2 \cdot \text{row } 2 - \text{row } 1$.
2. There is exactly one solution, because $A$ is a $3 \times 3$ matrix.
3. There are infinitely many solutions, because the homogeneous system $A\mathbf{x} = \mathbf{0}$ has some.
4. There is no solution, because $\mathbf{b}$ has a zero entry.
5. There are infinitely many solutions, because $A$ has a pivot in every row.

**Correct:** 1

**Solution:**
**Step:** The recipe starts by reducing $[A \mid \mathbf{b}]$ and looking for a row $0 = c$ with $c \ne 0$. We have $R_2 := R_2 - 4R_1$, which gives $[0\ \ -3\ \ -6 \mid -4]$, and $R_3 := R_3 - 7R_1$, which gives $[0\ \ -6\ \ -12 \mid -4]$.
**Step:** Then $R_3 := R_3 - 2R_2$ gives $[0\ \ 0\ \ 0 \mid 4]$. This says $0 = 4$, so the system has no solution. 
**Step:** In general row $3$ of $A$ equals $2 R_2 - R_1$, and so a solution needs $b_3 = 2b_2 - b_1$. Here $2 \cdot 0 - 1 = -1$, which is not $3$. That is the same condition in words: the combination of the equations has to hold for the right-hand sides too.
**Step:** The other options fail. Having $A\mathbf{x} = \mathbf{0}$ with infinitely many solutions (option 3) says nothing when $\mathbf{b}$ is not in $\operatorname{Col}(A)$: the solution set $\mathbf{x}_p + \operatorname{Null}(A)$ needs an $\mathbf{x}_p$ first. A square matrix (option 2) does not give uniqueness unless it is invertible. A zero entry in $\mathbf{b}$ (option 4) is irrelevant. $A$ has rank $2$, so it has no pivot in the third row (option 5).

---

:: id=solution-structure-03 kp=solution-structure d=3 section=solution-structure-sec1
? **From Algebra Exercise Sheet "Linear Algebra" #45(c).** Solve $A\mathbf{x} = \mathbf{b}$ for

$$A = \begin{bmatrix} 1 & 3 & -2 & 2 \\ -1 & -2 & -1 & -1 \\ -1 & -5 & 8 & -3 \end{bmatrix}, \qquad \mathbf{b} = \begin{bmatrix} 1 \\ 0 \\ 3 \end{bmatrix}.$$

Write the complete solution as $\mathbf{x} = \mathbf{x}_p + t\,\mathbf{n}$, where $t$ is the free variable and $\mathbf{x}_p$ has the free variable $0$. Enter the matrix whose columns are $\mathbf{x}_p$ and $\mathbf{n}$.

**Answer:** \begin{pmatrix} 4 & -7 \\ -5 & 3 \\ 0 & 1 \\ 6 & 0 \end{pmatrix}

**Solution:**
**Step:** Row reduce $[A \mid \mathbf{b}]$. Add $R_1$ to $R_2$: $[0\ \ 1\ \ -3\ \ 1 \mid 1]$. Add $R_1$ to $R_3$: $[0\ \ -2\ \ 6\ \ -1 \mid 4]$. Then add $2R_2$ to that last row: $[0\ \ 0\ \ 0\ \ 1 \mid 6]$. No row says $0 = c$ with $c \ne 0$, so the system is consistent, and $x_4 = 6$.
**Step:** Back-substitute. The second row is $x_2 - 3x_3 + x_4 = 1$, so $x_2 = 1 + 3x_3 - 6 = -5 + 3x_3$. The first row is $x_1 + 3x_2 - 2x_3 + 2x_4 = 1$, so $x_1 = 1 - 3(-5 + 3x_3) + 2x_3 - 12 = 4 - 7x_3$.
**Step:** The pivots are in columns $1$, $2$ and $4$, so $x_3$ is free. Call it $t$: $\mathbf{x} = (4 - 7t,\ -5 + 3t,\ t,\ 6) = (4, -5, 0, 6) + t\,(-7, 3, 1, 0)$.
**Step:** Check the second equation of the original system on $\mathbf{x}_p$: $-4 + 10 - 0 - 6 = 0 = b_2$ ✓. The special solution $(-7, 3, 1, 0)$ gives $7 - 6 - 1 - 0 = 0$ in that row ✓.

---

:: id=solution-structure-04 kp=solution-structure d=3 section=solution-structure-sec1
? **From Algebra Exercise Sheet "Linear Algebra" #45(d).** Solve $A\mathbf{x} = \mathbf{b}$ for

$$A = \begin{bmatrix} 1 & 2 & 1 & 2 \\ 1 & 1 & 4 & 0 \\ -1 & -1 & -4 & 1 \end{bmatrix}, \qquad \mathbf{b} = \begin{bmatrix} 1 \\ 0 \\ 3 \end{bmatrix}.$$

Write the complete solution as $\mathbf{x} = \mathbf{x}_p + t\,\mathbf{n}$, where $t$ is the free variable and $\mathbf{x}_p$ has the free variable $0$. Enter the matrix whose columns are $\mathbf{x}_p$ and $\mathbf{n}$.

**Answer:** \begin{pmatrix} 5 & -7 \\ -5 & 3 \\ 0 & 1 \\ 3 & 0 \end{pmatrix}

**Solution:**
**Step:** Row reduce $[A \mid \mathbf{b}]$. $R_2 := R_2 - R_1$ gives $[0\ \ -1\ \ 3\ \ -2 \mid -1]$. $R_3 := R_3 + R_1$ gives $[0\ \ 1\ \ -3\ \ 3 \mid 4]$. Adding these two new rows gives $[0\ \ 0\ \ 0\ \ 1 \mid 3]$, so $x_4 = 3$ and there is no contradiction.
**Step:** From the row $-x_2 + 3x_3 - 2x_4 = -1$ we get $x_2 = 3x_3 - 2 \cdot 3 + 1 = 3x_3 - 5$. From the first row, $x_1 = 1 - 2x_2 - x_3 - 2x_4 = 1 - 6x_3 + 10 - x_3 - 6 = 5 - 7x_3$.
**Step:** The pivots are in columns $1$, $2$ and $4$, so $x_3 = t$ is free. Then $\mathbf{x} = (5, -5, 0, 3) + t\,(-7, 3, 1, 0)$.
**Step:** Check the second row of $A$ on $\mathbf{x}_p$: $5 - 5 + 0 + 0 = 0 = b_2$ ✓. Check the third row: $-5 + 5 - 0 + 3 = 3 = b_3$ ✓.
---

:: id=solution-structure-05 kp=solution-structure d=4 section=solution-structure-sec1
? **From Algebra Exercise Sheet "Linear Algebra" #73(e).** Let

$$A = \begin{bmatrix} 1 & 2 & 0 & 3 \\ 0 & 0 & 0 & 0 \\ 2 & 4 & 0 & 1 \end{bmatrix}, \qquad \mathbf{b} = \begin{bmatrix} 1 \\ 0 \\ 3 \end{bmatrix}.$$

The system $A\mathbf{x} = \mathbf{b}$ is consistent. Write its complete solution as $\mathbf{x} = \mathbf{x}_p + s\,\mathbf{n}_1 + t\,\mathbf{n}_2$, where $s = x_2$, $t = x_3$, and $\mathbf{x}_p$ has both free variables $0$. Enter the matrix whose columns are $\mathbf{x}_p$, $\mathbf{n}_1$, $\mathbf{n}_2$.

**Answer:** \begin{pmatrix} \frac{8}{5} & -2 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \\ -\frac{1}{5} & 0 & 0 \end{pmatrix}

**Solution:**
**Step:** The solution set is $\mathbf{x}_p + \operatorname{Null}(A)$, so we row reduce $[A \mid \mathbf{b}]$. The second row of $A$ is zero and $b_2 = 0$, so it gives $0 = 0$: that is exactly the condition $b_2 = 0$ for the system to be solvable. Next $R_3 := R_3 - 2R_1$ gives $[0\ \ 0\ \ 0\ \ -5 \mid 1]$, so $x_4 = -\tfrac15$.
**Step:** The first row is $x_1 + 2x_2 + 3x_4 = 1$, so $x_1 = 1 - 2x_2 + \tfrac35 = \tfrac85 - 2x_2$. The pivots are in columns $1$ and $4$, so $x_2$ and $x_3$ are free, and $x_3$ does not appear in any equation, since column $3$ of $A$ is zero.
**Step:** With $x_2 = s$ and $x_3 = t$ we get $\mathbf{x} = (\tfrac85 - 2s,\ s,\ t,\ -\tfrac15)$. Splitting by the parameters, $\mathbf{x}_p = (\tfrac85, 0, 0, -\tfrac15)$, $\mathbf{n}_1 = (-2, 1, 0, 0)$ and $\mathbf{n}_2 = (0, 0, 1, 0)$.
**Step:** Check $\mathbf{x}_p$: row $1$ gives $\tfrac85 - \tfrac35 = 1$ ✓ and row $3$ gives $2 \cdot \tfrac85 + 1 \cdot (-\tfrac15) = \tfrac{16}{5} - \tfrac15 = 3$ ✓. The vector $\mathbf{n}_2 = (0,0,1,0)$ is in $\operatorname{Null}(A)$ because column $3$ of $A$ is zero.

---

:: id=solution-structure-06 kp=solution-structure d=1 section=solution-structure-sec1
? $A\mathbf{x}_p = \mathbf{b}$ for $\mathbf{x}_p = (3, 0, 2)$, and $\operatorname{Null}(A)$ is the line spanned by $\mathbf{n} = (-2, 1, 0)$. The vector $\mathbf{x} = (-1, 2, 2)$ also solves $A\mathbf{x} = \mathbf{b}$, so $\mathbf{x} = \mathbf{x}_p + t\,\mathbf{n}$ for some $t$. Find $t$.

**Answer:** 2

**Solution:**
**Step:** Every solution is a particular solution plus a null-space vector, so $\mathbf{x} - \mathbf{x}_p$ must lie in $\operatorname{Null}(A) = \operatorname{span}\{\mathbf{n}\}$. That is, $\mathbf{x} - \mathbf{x}_p = t\,\mathbf{n}$ for a number $t$.
**Step:** Subtract: $\mathbf{x} - \mathbf{x}_p = (-1 - 3,\ 2 - 0,\ 2 - 2) = (-4, 2, 0)$. This equals $t(-2, 1, 0)$ when $t = 2$, and all three entries agree: $-4 = -2t$, $2 = t$, $0 = 0$.
**Step:** So $t = 2$. If the entries had given different values of $t$, then $\mathbf{x}$ would not have been a solution at all.

---

:: id=solution-structure-07 kp=solution-structure d=2 section=solution-structure-sec2
? **From Algebra Exercise Sheet "Linear Algebra" #47.** The vectors $\mathbf{x}_1 \ne \mathbf{x}_2$ both solve $A\mathbf{x} = \mathbf{b}$. Which of the following vectors must also solve $A\mathbf{x} = \mathbf{0}$?

1. $\mathbf{x}_1 - \mathbf{x}_2$
2. $\mathbf{x}_2 - \mathbf{x}_1$
3. $\mathbf{0}$
4. $\mathbf{x}_1 + \mathbf{x}_2$
5. $2\mathbf{x}_1 - \mathbf{x}_2$

**Correct:** 1, 2, 3

**Solution:**
**Step:** For a combination $c_1\mathbf{x}_1 + c_2\mathbf{x}_2$ of the two solutions, $A(c_1\mathbf{x}_1 + c_2\mathbf{x}_2) = (c_1 + c_2)\mathbf{b}$. It solves $A\mathbf{x} = \mathbf{0}$ when $(c_1 + c_2)\mathbf{b} = \mathbf{0}$, and we can only guarantee that when $c_1 + c_2 = 0$.
**Step:** Options 1 and 2 have coefficients $(1, -1)$ and $(-1, 1)$, with sum $0$. Option 3 is $0\mathbf{x}_1 + 0\mathbf{x}_2$ with sum $0$, and also $A\mathbf{0} = \mathbf{0}$ directly. So these three work.
**Step:** Option 4 has sum $2$, so $A(\mathbf{x}_1 + \mathbf{x}_2) = 2\mathbf{b}$, which is not $\mathbf{0}$ unless $\mathbf{b} = \mathbf{0}$. Option 5 has sum $1$, so it solves $A\mathbf{x} = \mathbf{b}$, not $A\mathbf{x} = \mathbf{0}$. The answer is options 1, 2 and 3.

---

:: id=solution-structure-08 kp=solution-structure d=3 section=solution-structure-sec2
? **From Algebra Exercise Sheet "Linear Algebra" #47.** The vectors $\mathbf{x}_1 \ne \mathbf{x}_2$ both solve $A\mathbf{x} = \mathbf{b}$, where $\mathbf{b} \ne \mathbf{0}$. Which of the following vectors must also solve $A\mathbf{x} = \mathbf{b}$?

1. $2\mathbf{x}_1 - \mathbf{x}_2$
2. $\tfrac12(\mathbf{x}_1 + \mathbf{x}_2)$
3. $\mathbf{x}_1 + \mathbf{x}_2$
4. $\mathbf{x}_1 - \mathbf{x}_2$
5. $3\mathbf{x}_1 - 2\mathbf{x}_2$

**Correct:** 1, 2, 5

**Solution:**
**Step:** $A(c_1\mathbf{x}_1 + c_2\mathbf{x}_2) = (c_1 + c_2)\mathbf{b}$, and since $\mathbf{b} \ne \mathbf{0}$ this equals $\mathbf{b}$ exactly when $c_1 + c_2 = 1$. So we test the sum of the coefficients in each option.
**Step:** Option 1: $2 - 1 = 1$, a solution. Option 2: $\tfrac12 + \tfrac12 = 1$, a solution (the midpoint of two solutions). Option 5: $3 - 2 = 1$, a solution.
**Step:** Option 3 has coefficient sum $2$, so $A(\mathbf{x}_1 + \mathbf{x}_2) = 2\mathbf{b}$, and that is not $\mathbf{b}$ when $\mathbf{b} \ne \mathbf{0}$.
**Step:** Option 4 has sum $0$, so it solves $A\mathbf{x} = \mathbf{0}$ instead.
**Step:** The answer is options 1, 2 and 5. These solutions all lie on the line through $\mathbf{x}_1$ and $\mathbf{x}_2$, which is parallel to the null-space direction $\mathbf{x}_1 - \mathbf{x}_2$.

---

:: id=solution-structure-09 kp=solution-structure d=2 section=solution-structure-sec2
? The vectors $\mathbf{x}_1$ and $\mathbf{x}_2$ both solve $A\mathbf{x} = \mathbf{b}$, where $\mathbf{b} \ne \mathbf{0}$. For some number $k$ we have $A(7\mathbf{x}_1 - 3\mathbf{x}_2) = k\,\mathbf{b}$. Find $k$.

**Answer:** 4

**Solution:**
**Step:** By linearity, $A(7\mathbf{x}_1 - 3\mathbf{x}_2) = 7A\mathbf{x}_1 - 3A\mathbf{x}_2$. Each of $A\mathbf{x}_1$ and $A\mathbf{x}_2$ equals $\mathbf{b}$.
**Step:** So the result is $7\mathbf{b} - 3\mathbf{b} = 4\mathbf{b}$, and $k = 4$.
**Step:** The general rule is that $k$ is the sum of the coefficients, $7 + (-3) = 4$. This vector is a solution of $A\mathbf{x} = 4\mathbf{b}$, not of $A\mathbf{x} = \mathbf{b}$, because the coefficients do not add to $1$.

---

:: id=solution-structure-10 kp=solution-structure d=2 section=solution-structure-sec3
? **From Algebra Exercise Sheet "Linear Algebra" #48.** The complete solution of $A\mathbf{x} = \mathbf{b}$ is $\mathbf{x} = \mathbf{x}_p + t\,\mathbf{n}$ with $\mathbf{x}_p = (4, -1, 2)$ and $\mathbf{n} = (1, 3, 0)$. Find the complete solution of $A\mathbf{y} = 2\mathbf{b}$, written as $\mathbf{y} = \mathbf{y}_p + t\,\mathbf{n}$. Enter the matrix whose columns are $\mathbf{y}_p$ and $\mathbf{n}$.

**Answer:** \begin{pmatrix} 8 & 1 \\ -2 & 3 \\ 4 & 0 \end{pmatrix}

**Solution:**
**Step:** From $A\mathbf{x}_p = \mathbf{b}$ we get $A(2\mathbf{x}_p) = 2\mathbf{b}$, so $\mathbf{y}_p = 2\mathbf{x}_p = (8, -2, 4)$ is a particular solution of the new system.
**Step:** The matrix is still $A$, so the homogeneous system $A\mathbf{y} = \mathbf{0}$ is unchanged, and the special solution is still $\mathbf{n} = (1, 3, 0)$.
**Step:** The complete solution is $(8, -2, 4) + t(1, 3, 0)$. Only the particular part was scaled. Scaling $\mathbf{n}$ too would be harmless, since $t$ runs over all numbers, but it is not needed.

---

:: id=solution-structure-11 kp=solution-structure d=4 section=solution-structure-sec3
? **From Algebra Exercise Sheet "Linear Algebra" #48.** The complete solution of $A\mathbf{x} = \mathbf{b}$ is $\mathbf{x} = \mathbf{x}_p + t\,\mathbf{n}$ with $\mathbf{x}_p = (4, -2, 6)$ and $\mathbf{n} = (1, 0, -1)$. Find the complete solution of $[A\ \ A]\begin{bmatrix}\mathbf{y} \\ \mathbf{y}\end{bmatrix} = \mathbf{b}$, written as $\mathbf{y} = \mathbf{y}_p + t\,\mathbf{n}'$. Enter the matrix whose columns are $\mathbf{y}_p$ and $\mathbf{n}'$.

**Answer:** \begin{pmatrix} 2 & 1 \\ -1 & 0 \\ 3 & -1 \end{pmatrix}

**Solution:**
**Step:** Multiply out the block product: $[A\ \ A]\begin{bmatrix}\mathbf{y} \\ \mathbf{y}\end{bmatrix} = A\mathbf{y} + A\mathbf{y} = 2A\mathbf{y}$. So the system is $2A\mathbf{y} = \mathbf{b}$, that is, $A\mathbf{y} = \tfrac12\mathbf{b}$.
**Step:** Scaling the right side by $\tfrac12$ scales the particular solution by $\tfrac12$: $\mathbf{y}_p = \tfrac12\mathbf{x}_p = (2, -1, 3)$.
**Step:** The null-space part comes from $A\mathbf{y} = \mathbf{0}$, which is unchanged, so $\mathbf{n}' = \mathbf{n} = (1, 0, -1)$.
**Step:** Check: $2A\mathbf{y}_p = A(2\mathbf{y}_p) = A\mathbf{x}_p = \mathbf{b}$ ✓. A mistake to avoid is to keep $\mathbf{x}_p$ unchanged, which would solve $2A\mathbf{y} = 2\mathbf{b}$ instead.

---

:: id=solution-structure-12 kp=solution-structure d=3 section=solution-structure-sec3
? **From Algebra Exercise Sheet "Linear Algebra" #48.** The complete solution of $A\mathbf{x} = \mathbf{b}$ is $\mathbf{x} = (2, 0, 1) + t\,(1, -1, 0)$. Which describes the complete solution of $\begin{bmatrix}A \\ A\end{bmatrix}\mathbf{y} = \begin{bmatrix}\mathbf{b} \\ \mathbf{b}\end{bmatrix}$?

1. $\mathbf{y} = (2, 0, 1) + t(1, -1, 0)$, the same as for $A\mathbf{x} = \mathbf{b}$
2. $\mathbf{y} = (4, 0, 2) + t(1, -1, 0)$
3. $\mathbf{y} = (1, 0, \tfrac12) + t(1, -1, 0)$
4. $\mathbf{y} = (2, 0, 1) + t(1, 0, -1)$
5. There is no solution, because $\mathbf{b}$ has been repeated

**Correct:** 1

**Solution:**
**Step:** The block system $\begin{bmatrix}A \\ A\end{bmatrix}\mathbf{y} = \begin{bmatrix}\mathbf{b} \\ \mathbf{b}\end{bmatrix}$ stacks two copies of the same equations: the top block says $A\mathbf{y} = \mathbf{b}$ and the bottom block says $A\mathbf{y} = \mathbf{b}$ again.
**Step:** The second copy adds no condition, so $\mathbf{y}$ solves the stacked system exactly when it solves $A\mathbf{y} = \mathbf{b}$.
**Step:** The solution set is therefore the original one, $(2, 0, 1) + t(1, -1, 0)$ (option 1).
**Step:** Option 2 would solve $A\mathbf{y} = 2\mathbf{b}$, the system you get by adding the two blocks, which is not what is asked. Option 3 mixes up this system with $[A\ \ A]$. Option 4 changes the direction of the line, but the null space of $A$ is spanned by $(1, -1, 0)$, and $(1, 0, -1)$ is not in it. Option 5 is false, because a repeated equation is no obstruction.

---

:: id=solution-structure-13 kp=solution-structure d=3 section=solution-structure-sec4
? **From Algebra Practice Test WS19/20 Q5.** Is the following statement true or false?

"It is false that the solution set of an inhomogeneous linear system always has at least one element."

1. True: an inhomogeneous system can be inconsistent, for example $x + y = 1$ and $x + y = 2$.
2. False: every linear system has at least the solution $\mathbf{x} = \mathbf{0}$.
3. False: a particular solution $\mathbf{x}_p$ always exists, since $\operatorname{Null}(A)$ is never empty.
4. True: every inhomogeneous system has infinitely many solutions, so never exactly one.
5. False: the solution set always contains $\mathbf{b}$ itself.

**Correct:** 1

**Solution:**
**Step:** The statement says "it is false that every inhomogeneous system has a solution", which is the same as saying that some inhomogeneous system has none. We test it with an example.
**Step:** The system $x + y = 1$, $x + y = 2$ is inhomogeneous, since the right sides are not all $0$. Subtracting the equations gives $0 = 1$, so it has no solution. So the statement is true (option 1).
**Step:** The statement is about **inhomogeneous** systems, so the right side matters: a consistent system needs $\mathbf{b} \in \operatorname{Col}(A)$, and nothing forces that.
**Step:** Option 2 only holds for **homogeneous** systems, where $\mathbf{x} = \mathbf{0}$ works. For $A\mathbf{x} = \mathbf{b}$ with $\mathbf{b} \ne \mathbf{0}$, $\mathbf{0}$ is not a solution. Option 3 confuses the null space (always non-empty) with the solution set of $A\mathbf{x} = \mathbf{b}$, which is empty when $\mathbf{b} \notin \operatorname{Col}(A)$. Option 4 forgets the unique-solution case. Option 5 mixes up $\mathbf{x}$ and $\mathbf{b}$, which live in different spaces if $A$ is not square.

---

:: id=solution-structure-14 kp=solution-structure d=2 section=solution-structure-sec4
? The complete solution of $A\mathbf{x} = \mathbf{b}$ in $\mathbb{R}^6$ is $\mathbf{x}_p + s\,\mathbf{n}_1 + t\,\mathbf{n}_2 + u\,\mathbf{n}_3$, where $\mathbf{n}_1, \mathbf{n}_2, \mathbf{n}_3$ are independent. The matrix $A$ has $4$ rows. Find $\operatorname{rank}(A)$.

**Answer:** 3

**Solution:**
**Step:** The complete solution is $\mathbf{x}_p + \operatorname{Null}(A)$, and the number of independent special solutions is $\dim\operatorname{Null}(A)$. Three independent vectors $\mathbf{n}_i$ give $\operatorname{nullity}(A) = 3$.
**Step:** The solutions live in $\mathbb{R}^6$, so $A$ has $n = 6$ columns. By the rank-nullity theorem, $\operatorname{rank}(A) = 6 - 3 = 3$.
**Step:** The $4$ rows tell us only that the rank is at most $4$, and $3 \le 4$, so the data are consistent.

---

:: id=solution-structure-15 kp=solution-structure d=5 section=solution-structure-sec4
? Let

$$A = \begin{bmatrix} 1 & -1 & 2 \\ 2 & -2 & 5 \\ 3 & -3 & k \end{bmatrix}, \qquad \mathbf{b} = \begin{bmatrix} 1 \\ 3 \\ 5 \end{bmatrix}.$$

For exactly one value $k = c$, the solution set of $A\mathbf{x} = \mathbf{b}$ is a line in $\mathbb{R}^3$. Find $c$.

**Answer:** 8

**Solution:**
**Step:** The solution set is a line when the system is consistent and $\operatorname{Null}(A)$ is one-dimensional. So we row reduce $[A \mid \mathbf{b}]$ with $k$ in it, and look for the value of $k$ that makes the last row $0 = 0$.
**Step:** $R_2 := R_2 - 2R_1$ gives $[0\ \ 0\ \ 1 \mid 1]$. $R_3 := R_3 - 3R_1$ gives $[0\ \ 0\ \ k - 6 \mid 2]$. Then $R_3 := R_3 - (k - 6)R_2$ gives $[0\ \ 0\ \ 0 \mid 2 - (k - 6)] = [0\ \ 0\ \ 0 \mid 8 - k]$.
**Step:** The system is consistent exactly when $8 - k = 0$, that is, $k = 8$. For every other $k$ the last row says $0 = 8 - k \ne 0$, so there is no solution.
**Step:** For $k = 8$ the pivots are in columns $1$ and $3$, so $x_2$ is the only free variable. The rows give $x_3 = 1$ and $x_1 - x_2 + 2 = 1$, so $x_1 = x_2 - 1$.
**Step:** The solution set is $(-1, 0, 1) + t(1, 1, 0)$, one parameter, so it is a line, as required.
**Step:** For $k \ne 8$ the set is empty, and it is never a single point, because column $2$ is $-1$ times column $1$ and so can never hold a pivot.

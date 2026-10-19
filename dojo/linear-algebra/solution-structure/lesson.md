---
topic: solution-structure
title: The structure of the solutions of Ax = b
order: 660
kps:
  - key: solution-structure
    title: "Writing every solution of Ax = b as one particular solution plus a null-space vector, and using that to count and transform solution sets"
    prerequisites: [null-space/null-space, gaussian-elimination-nxm/gaussian-nxm, systems-as-matrix-equations/system-as-matrix-equation, rank-nullity/rank-nullity]
---

# Lesson: full
:: id=solution-structure-lesson minutes=22 title="The structure of the solutions of Ax = b"

## Every solution is one solution plus a null-space vector
:: role=tutorial kp=solution-structure

Take a system $A\mathbf{x} = \mathbf{b}$. Its **homogeneous** partner is $A\mathbf{x} = \mathbf{0}$, whose solutions form the null space $\operatorname{Null}(A)$. The two systems are tied together by one fact.

Suppose $\mathbf{x}_p$ is **one** solution of $A\mathbf{x} = \mathbf{b}$. We call it a **particular solution**. Then:

- If $\mathbf{n}$ is in $\operatorname{Null}(A)$, then $\mathbf{x}_p + \mathbf{n}$ is also a solution, because $A(\mathbf{x}_p + \mathbf{n}) = A\mathbf{x}_p + A\mathbf{n} = \mathbf{b} + \mathbf{0} = \mathbf{b}$.
- If $\mathbf{x}$ is any solution, then $\mathbf{x} - \mathbf{x}_p$ is in $\operatorname{Null}(A)$, because $A(\mathbf{x} - \mathbf{x}_p) = \mathbf{b} - \mathbf{b} = \mathbf{0}$.

Together these say that the solution set is

$$\{\mathbf{x}_p + \mathbf{n} : \mathbf{n} \in \operatorname{Null}(A)\}.$$

It is the null space, **shifted** so that it passes through $\mathbf{x}_p$ instead of the origin. If $\operatorname{Null}(A)$ is a line, the solutions form a parallel line. If it is a plane, they form a parallel plane. If $\operatorname{Null}(A) = \{\mathbf{0}\}$, there is exactly one solution.

This gives a recipe for the **complete solution** of a consistent system:

1. Row reduce the augmented matrix $[A \mid \mathbf{b}]$. If a row reads $0 = c$ with $c \ne 0$, the system has no solution, and you stop.
2. Set every free variable to $0$ and solve for the basic variables. This gives $\mathbf{x}_p$.
3. Find the **special solutions** of $A\mathbf{x} = \mathbf{0}$: one for each free variable, which is set to $1$ while the other free variables are $0$. They span $\operatorname{Null}(A)$.
4. Write $\mathbf{x} = \mathbf{x}_p + t_1\mathbf{n}_1 + t_2\mathbf{n}_2 + \cdots$, one parameter for each free variable.

---

## Example: the complete solution of a system
:: role=example kp=solution-structure id=solution-structure-sec1

Find the complete solution of $A\mathbf{x} = \mathbf{b}$, where

$$A = \begin{bmatrix} 1 & 2 & 0 & 3 \\ 0 & 0 & 1 & -1 \\ 2 & 4 & 1 & 5 \end{bmatrix}, \qquad \mathbf{b} = \begin{bmatrix} 4 \\ 1 \\ 9 \end{bmatrix}.$$

**Step 1: the recipe.** Every solution has the form $\mathbf{x}_p + \mathbf{n}$ with $\mathbf{n} \in \operatorname{Null}(A)$. So we need one particular solution, and a spanning set of the null space. Both come from row reducing $[A \mid \mathbf{b}]$.

**Step 2: row reduce.** Subtract $2R_1$ from $R_3$ to get $[0\ \ 0\ \ 1\ \ -1 \mid 1]$. Subtract $R_2$ from that row, and it becomes $[0\ \ 0\ \ 0\ \ 0 \mid 0]$. A zero row with a zero right side does not contradict anything, so the system is consistent. What is left is

$$\left[\begin{array}{cccc|c} 1 & 2 & 0 & 3 & 4 \\ 0 & 0 & 1 & -1 & 1 \end{array}\right].$$

The pivots sit in columns $1$ and $3$, so $x_2$ and $x_4$ are free.

**Step 3: the particular solution.** Set $x_2 = x_4 = 0$. The rows give $x_1 = 4$ and $x_3 = 1$. So $\mathbf{x}_p = (4, 0, 1, 0)$.

**Step 4: the special solutions.** Now solve $A\mathbf{x} = \mathbf{0}$, which means the same rows with right side $0$: $x_1 = -2x_2 - 3x_4$ and $x_3 = x_4$. Take $x_2 = 1, x_4 = 0$ to get $\mathbf{n}_1 = (-2, 1, 0, 0)$. Take $x_2 = 0, x_4 = 1$ to get $\mathbf{n}_2 = (-3, 0, 1, 1)$.

**Step 5: assemble and check.** The complete solution is

$$\mathbf{x} = \begin{bmatrix} 4 \\ 0 \\ 1 \\ 0 \end{bmatrix} + s\begin{bmatrix} -2 \\ 1 \\ 0 \\ 0 \end{bmatrix} + t\begin{bmatrix} -3 \\ 0 \\ 1 \\ 1 \end{bmatrix}.$$

A quick check: the third equation of the original system on $\mathbf{x}_p$ gives $2 \cdot 4 + 0 + 1 + 0 = 9$, which is $b_3$. And $A\mathbf{n}_2$ in the third row gives $-6 + 0 + 1 + 5 = 0$.

---

:: role=check kp=solution-structure id=solution-structure-check-1a
? Solve $A\mathbf{x} = \mathbf{b}$ for

$$A = \begin{bmatrix} 1 & 1 & 0 & 2 \\ 0 & 1 & 1 & 1 \\ 1 & 2 & 1 & 3 \end{bmatrix}, \qquad \mathbf{b} = \begin{bmatrix} 3 \\ 2 \\ 5 \end{bmatrix}.$$

Write the complete solution as $\mathbf{x} = \mathbf{x}_p + s\,\mathbf{n}_1 + t\,\mathbf{n}_2$, where $s = x_3$ and $t = x_4$ and $\mathbf{x}_p$ has both free variables $0$. Enter the matrix whose columns are $\mathbf{x}_p$, $\mathbf{n}_1$, $\mathbf{n}_2$, in that order.

**Answer:** \begin{pmatrix} 1 & 1 & -1 \\ 2 & -1 & -1 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}

**Solution:**
**Step:** Every solution is $\mathbf{x}_p$ plus a null-space vector, so we row reduce $[A \mid \mathbf{b}]$. Subtracting $R_1$ from $R_3$ gives $[0\ \ 1\ \ 1\ \ 1 \mid 2]$, and subtracting $R_2$ from that gives a zero row, so the system is consistent. Then $R_1 := R_1 - R_2$ gives $[1\ \ 0\ \ -1\ \ 1 \mid 1]$.
**Step:** The pivots are in columns $1$ and $2$, so $x_3, x_4$ are free. Setting both to $0$ gives $x_1 = 1$ and $x_2 = 2$, so $\mathbf{x}_p = (1, 2, 0, 0)$. The special solutions come from $x_1 = x_3 - x_4$ and $x_2 = -x_3 - x_4$: with $(x_3, x_4) = (1, 0)$ we get $\mathbf{n}_1 = (1, -1, 1, 0)$, and with $(0, 1)$ we get $\mathbf{n}_2 = (-1, -1, 0, 1)$.

---

:: role=check kp=solution-structure id=solution-structure-check-1b
? Let

$$A = \begin{bmatrix} 1 & 1 & 2 \\ 2 & 3 & 5 \\ 3 & 4 & 7 \end{bmatrix}, \qquad \mathbf{b} = \begin{bmatrix} 1 \\ 2 \\ 4 \end{bmatrix}.$$

How many solutions does $A\mathbf{x} = \mathbf{b}$ have?

1. None
2. Exactly one
3. Infinitely many, forming a line
4. Infinitely many, forming a plane
5. Infinitely many, forming all of $\mathbb{R}^3$

**Correct:** 1

**Solution:**
**Step:** Step 1 of the recipe is to row reduce $[A \mid \mathbf{b}]$ and look for a row $0 = c$ with $c \ne 0$. Here $R_2 := R_2 - 2R_1$ gives $[0\ \ 1\ \ 1 \mid 0]$ and $R_3 := R_3 - 3R_1$ gives $[0\ \ 1\ \ 1 \mid 1]$. Then $R_3 := R_3 - R_2$ gives $[0\ \ 0\ \ 0 \mid 1]$, which says $0 = 1$. The system has no solution (option 1). The third row of $A$ is the sum of the first two, but $b_3 = 4$ is not $b_1 + b_2 = 3$.

---

## Two solutions give a null-space vector
:: role=tutorial kp=solution-structure

The key fact $\mathbf{x} = \mathbf{x}_p + \mathbf{n}$ also works backwards. We do not need to know $A$ to say things about solutions.

Suppose $A\mathbf{x}_1 = \mathbf{b}$ and $A\mathbf{x}_2 = \mathbf{b}$. Then $A(\mathbf{x}_1 - \mathbf{x}_2) = \mathbf{b} - \mathbf{b} = \mathbf{0}$. So **the difference of two solutions of $A\mathbf{x} = \mathbf{b}$ is a solution of $A\mathbf{x} = \mathbf{0}$.**

More generally, for any combination $c_1\mathbf{x}_1 + c_2\mathbf{x}_2$ of the two solutions,

$$A(c_1\mathbf{x}_1 + c_2\mathbf{x}_2) = c_1\mathbf{b} + c_2\mathbf{b} = (c_1 + c_2)\,\mathbf{b}.$$

If $\mathbf{b} \ne \mathbf{0}$, this equals $\mathbf{b}$ exactly when the coefficients add to $1$. When the coefficients add to $0$, we get $\mathbf{0}$, a null-space vector.

---

## Example: building new solutions from known ones
:: role=example kp=solution-structure id=solution-structure-sec2

The vectors $\mathbf{x}_1$ and $\mathbf{x}_2$ are two different solutions of $A\mathbf{x} = \mathbf{b}$, where $\mathbf{b} \ne \mathbf{0}$. For each of $\mathbf{x}_1 - \mathbf{x}_2$, $\mathbf{x}_1 + \mathbf{x}_2$ and $3\mathbf{x}_1 - 2\mathbf{x}_2$, decide whether it solves $A\mathbf{x} = \mathbf{0}$, solves $A\mathbf{x} = \mathbf{b}$, or neither.

**Step 1: the rule.** For a combination $c_1\mathbf{x}_1 + c_2\mathbf{x}_2$ we have $A(c_1\mathbf{x}_1 + c_2\mathbf{x}_2) = (c_1 + c_2)\mathbf{b}$. So the only thing that matters is the sum of the coefficients.

**Step 2: $\mathbf{x}_1 - \mathbf{x}_2$.** The coefficients are $1$ and $-1$, with sum $0$. So $A(\mathbf{x}_1 - \mathbf{x}_2) = 0 \cdot \mathbf{b} = \mathbf{0}$, and this vector solves $A\mathbf{x} = \mathbf{0}$. It is not zero, because the two solutions are different. So it is a genuine null-space vector.

**Step 3: $\mathbf{x}_1 + \mathbf{x}_2$.** The sum of the coefficients is $2$, so $A(\mathbf{x}_1 + \mathbf{x}_2) = 2\mathbf{b}$. Since $\mathbf{b} \ne \mathbf{0}$, we have $2\mathbf{b} \ne \mathbf{b}$ and $2\mathbf{b} \ne \mathbf{0}$. So it solves neither system. It solves $A\mathbf{x} = 2\mathbf{b}$.

**Step 4: $3\mathbf{x}_1 - 2\mathbf{x}_2$.** The coefficients add to $3 - 2 = 1$, so $A(3\mathbf{x}_1 - 2\mathbf{x}_2) = \mathbf{b}$. This is a new solution of $A\mathbf{x} = \mathbf{b}$. You can also see it as $\mathbf{x}_1 + 2(\mathbf{x}_1 - \mathbf{x}_2)$, which is a solution plus a null-space vector.

---

:: role=check kp=solution-structure id=solution-structure-check-2a
? The vectors $\mathbf{x}_1$ and $\mathbf{x}_2$ both solve $A\mathbf{x} = \mathbf{b}$ with $\mathbf{b} \ne \mathbf{0}$. For some number $k$ we have $A(5\mathbf{x}_1 - 4\mathbf{x}_2) = k\,\mathbf{b}$. Find $k$.

**Answer:** 1

**Solution:**
**Step:** By linearity $A(5\mathbf{x}_1 - 4\mathbf{x}_2) = 5A\mathbf{x}_1 - 4A\mathbf{x}_2 = 5\mathbf{b} - 4\mathbf{b} = (5 - 4)\mathbf{b} = \mathbf{b}$, so $k = 1$. The coefficients $5$ and $-4$ add to $1$, so $5\mathbf{x}_1 - 4\mathbf{x}_2$ is itself a solution of $A\mathbf{x} = \mathbf{b}$.

---

:: role=check kp=solution-structure id=solution-structure-check-2b
? The vectors $\mathbf{x}_1$, $\mathbf{x}_2$, $\mathbf{x}_3$ are three solutions of $A\mathbf{x} = \mathbf{b}$, where $\mathbf{b} \ne \mathbf{0}$. Which of the following are also solutions of $A\mathbf{x} = \mathbf{b}$?

1. $\mathbf{x}_1 + \mathbf{x}_2 - \mathbf{x}_3$
2. $2\mathbf{x}_1 - \mathbf{x}_3$
3. $\mathbf{x}_1 + \mathbf{x}_2 + \mathbf{x}_3$
4. $\mathbf{x}_1 - \mathbf{x}_2$
5. $\mathbf{x}_1 + \mathbf{x}_2$

**Correct:** 1, 2

**Solution:**
**Step:** For a combination of solutions, $A(c_1\mathbf{x}_1 + c_2\mathbf{x}_2 + c_3\mathbf{x}_3) = (c_1 + c_2 + c_3)\mathbf{b}$. The combination is a solution of $A\mathbf{x} = \mathbf{b}$ exactly when the coefficients add to $1$ (as $\mathbf{b} \ne \mathbf{0}$).
**Step:** Option 1 has coefficients $1 + 1 - 1 = 1$ and option 2 has $2 - 1 = 1$, so both are solutions. Option 3 adds to $3$, so it solves $A\mathbf{x} = 3\mathbf{b}$. Option 4 adds to $0$ and solves $A\mathbf{x} = \mathbf{0}$. Option 5 adds to $2$ and solves $A\mathbf{x} = 2\mathbf{b}$. The answer is options 1 and 2.

---

## Changing the right-hand side or the matrix
:: role=tutorial kp=solution-structure

Often a new system is built from an old one, and we can read its solutions off without solving again. Suppose the complete solution of $A\mathbf{x} = \mathbf{b}$ is $\mathbf{x}_p + \operatorname{Null}(A)$.

- **Scaling the right side.** For $A\mathbf{y} = c\,\mathbf{b}$ with $c \ne 0$, the particular solution is $c\,\mathbf{x}_p$, because $A(c\,\mathbf{x}_p) = c\,\mathbf{b}$. The null space has not changed, so the special solutions stay the same.
- **A repeated variable.** In $[A\ \ A]\begin{bmatrix}\mathbf{y} \\ \mathbf{y}\end{bmatrix}$, the product is $A\mathbf{y} + A\mathbf{y} = 2A\mathbf{y}$. So $[A\ \ A]\begin{bmatrix}\mathbf{y} \\ \mathbf{y}\end{bmatrix} = \mathbf{b}$ means $A\mathbf{y} = \tfrac12\mathbf{b}$, and the particular solution is $\tfrac12\mathbf{x}_p$.
- **A repeated equation.** The system $\begin{bmatrix}A \\ A\end{bmatrix}\mathbf{y} = \begin{bmatrix}\mathbf{b} \\ \mathbf{b}\end{bmatrix}$ says $A\mathbf{y} = \mathbf{b}$ twice. The second copy adds no new condition, so the solutions are exactly the same as those of $A\mathbf{x} = \mathbf{b}$.

The method is always the same: write the new system as $A\mathbf{y} = (\text{something})\,\mathbf{b}$, then scale $\mathbf{x}_p$ to match. The null-space part comes from $A$ itself.

---

## Example: solutions of related systems
:: role=example kp=solution-structure id=solution-structure-sec3

The complete solution of $A\mathbf{x} = \mathbf{b}$ is

$$\mathbf{x} = \begin{bmatrix} 1 \\ 2 \\ 0 \end{bmatrix} + t\begin{bmatrix} 2 \\ -1 \\ 1 \end{bmatrix}.$$

Find the complete solution of (i) $A\mathbf{y} = 3\mathbf{b}$, and (ii) $[A\ \ A]\begin{bmatrix}\mathbf{y} \\ \mathbf{y}\end{bmatrix} = \mathbf{b}$.

**Step 1: read off the pieces.** The first vector is a particular solution, $\mathbf{x}_p = (1, 2, 0)$. The second is a special solution, so $\operatorname{Null}(A)$ is the line spanned by $\mathbf{n} = (2, -1, 1)$.

**Step 2: system (i).** Multiplying the equation $A\mathbf{x}_p = \mathbf{b}$ by $3$ gives $A(3\mathbf{x}_p) = 3\mathbf{b}$. So $3\mathbf{x}_p = (3, 6, 0)$ is a particular solution. The matrix is still $A$, so the null space is the same line. The complete solution is $\mathbf{y} = (3, 6, 0) + t(2, -1, 1)$.

**Step 3: system (ii).** The product $[A\ \ A]\begin{bmatrix}\mathbf{y} \\ \mathbf{y}\end{bmatrix}$ equals $2A\mathbf{y}$, so the system is $A\mathbf{y} = \tfrac12\mathbf{b}$. A particular solution is $\tfrac12\mathbf{x}_p = (\tfrac12, 1, 0)$, and the null-space part is the same. The complete solution is $\mathbf{y} = (\tfrac12, 1, 0) + t(2, -1, 1)$.

**Step 4: check.** In (ii), put $t = 0$. Then $2A\mathbf{y} = 2 \cdot \tfrac12 A\mathbf{x}_p = A\mathbf{x}_p = \mathbf{b}$, as required.

---

:: role=check kp=solution-structure id=solution-structure-check-3a
? The complete solution of $A\mathbf{x} = \mathbf{b}$ is $\mathbf{x} = \mathbf{x}_p + t\,\mathbf{n}$ with $\mathbf{x}_p = (1, 3, -1)$ and $\mathbf{n} = (1, 0, 2)$. Find the complete solution of $A\mathbf{y} = -2\mathbf{b}$, written as $\mathbf{y} = \mathbf{y}_p + t\,\mathbf{n}$. Enter the matrix whose columns are $\mathbf{y}_p$ and $\mathbf{n}$.

**Answer:** \begin{pmatrix} -2 & 1 \\ -6 & 0 \\ 2 & 2 \end{pmatrix}

**Solution:**
**Step:** For $A\mathbf{y} = c\,\mathbf{b}$ the particular solution is $c\,\mathbf{x}_p$, and the null-space part does not change. Here $c = -2$, so $\mathbf{y}_p = -2(1, 3, -1) = (-2, -6, 2)$, and $\mathbf{n} = (1, 0, 2)$ stays the same.

---

:: role=check kp=solution-structure id=solution-structure-check-3b
? The complete solution of $A\mathbf{x} = \mathbf{b}$ is $\mathbf{x} = \mathbf{x}_p + t\,\mathbf{n}$ with $\mathbf{x}_p = (6, -2, 4)$ and $\mathbf{n} = (1, 1, 0)$. Find the complete solution of $[A\ \ A]\begin{bmatrix}\mathbf{y} \\ \mathbf{y}\end{bmatrix} = \mathbf{b}$, written as $\mathbf{y} = \mathbf{y}_p + t\,\mathbf{n}$. Enter the matrix whose columns are $\mathbf{y}_p$ and $\mathbf{n}$.

**Answer:** \begin{pmatrix} 3 & 1 \\ -1 & 1 \\ 2 & 0 \end{pmatrix}

**Solution:**
**Step:** The product $[A\ \ A]\begin{bmatrix}\mathbf{y} \\ \mathbf{y}\end{bmatrix}$ equals $A\mathbf{y} + A\mathbf{y} = 2A\mathbf{y}$, so the system is $A\mathbf{y} = \tfrac12\mathbf{b}$.
**Step:** The particular solution is therefore $\tfrac12\mathbf{x}_p = (3, -1, 2)$. The null space of $A$ has not changed, so $\mathbf{n} = (1, 1, 0)$ stays the same.

---

## How many solutions are there?
:: role=tutorial kp=solution-structure

The shape $\mathbf{x}_p + \operatorname{Null}(A)$ settles every counting question about $A\mathbf{x} = \mathbf{b}$, for an $m \times n$ matrix $A$ of rank $r$.

- **Existence.** The system has a solution exactly when $\mathbf{b}$ is in $\operatorname{Col}(A)$, that is, when row reduction produces no row $0 = c$ with $c \ne 0$. An inhomogeneous system ($\mathbf{b} \ne \mathbf{0}$) can therefore have **no** solution. A homogeneous system always has at least $\mathbf{x} = \mathbf{0}$.
- **Uniqueness.** If a solution exists, the number of free parameters is $\dim\operatorname{Null}(A) = n - r$. There is exactly one solution when $r = n$, and infinitely many when $r < n$.
- **So there are only three outcomes:** none, exactly one, or infinitely many. Never exactly two.

When the system depends on a parameter $k$, row reduce with $k$ in the matrix. The value of $k$ that makes a row $[0\ \ 0\ \ 0 \mid c]$ is where the count changes.

---

## Example: counting solutions with a parameter
:: role=example kp=solution-structure id=solution-structure-sec4

For which values of $k$ does $A\mathbf{x} = \mathbf{b}$ have no solution, exactly one, or infinitely many, where

$$A = \begin{bmatrix} 1 & 2 & 1 \\ 2 & 5 & 3 \\ 3 & 7 & k \end{bmatrix}, \qquad \mathbf{b} = \begin{bmatrix} 1 \\ 3 \\ 5 \end{bmatrix}?$$

**Step 1: the plan.** A solution exists exactly when no row of the reduced $[A \mid \mathbf{b}]$ reads $0 = c$ with $c \ne 0$. If one exists, it is unique exactly when every column has a pivot. So we reduce with $k$ in the matrix and look at the last row.

**Step 2: reduce.** $R_2 := R_2 - 2R_1$ gives $[0\ \ 1\ \ 1 \mid 1]$. $R_3 := R_3 - 3R_1$ gives $[0\ \ 1\ \ k - 3 \mid 2]$. Then $R_3 := R_3 - R_2$ gives $[0\ \ 0\ \ k - 4 \mid 1]$.

**Step 3: read the last row.** It says $(k - 4)x_3 = 1$.

- If $k \ne 4$, we can divide by $k - 4$: $x_3 = \dfrac{1}{k - 4}$. All three columns have pivots, so there is **exactly one** solution.
- If $k = 4$, the row becomes $0 = 1$. There is **no solution**.

**Step 4: infinitely many?** Never, for this $\mathbf{b}$. Infinitely many solutions would need a column without a pivot together with a consistent system, which happens only when the last row is $[0\ \ 0\ \ 0 \mid 0]$, and the right side here is $1$, not $0$.

---

:: role=check kp=solution-structure id=solution-structure-check-4a
? A $5 \times 7$ matrix $A$ has rank $3$, and $\mathbf{b}$ is a vector in $\operatorname{Col}(A)$. How many free parameters does the complete solution of $A\mathbf{x} = \mathbf{b}$ have?

**Answer:** 4

**Solution:**
**Step:** Since $\mathbf{b}$ is in $\operatorname{Col}(A)$, the system is consistent and the solution set is $\mathbf{x}_p + \operatorname{Null}(A)$. The number of free parameters is $\dim\operatorname{Null}(A) = n - r = 7 - 3 = 4$, by the rank-nullity theorem. The number of rows plays no role.

---

:: role=check kp=solution-structure id=solution-structure-check-4b
? $A$ is a $6 \times 4$ matrix of rank $4$. Which statement about the number of solutions of $A\mathbf{x} = \mathbf{b}$ is true for every $\mathbf{b}$?

1. There is exactly one solution
2. There are infinitely many solutions
3. There is no solution, or exactly one solution
4. There is no solution, or infinitely many solutions
5. There are exactly two solutions

**Correct:** 3

**Solution:**
**Step:** The rank is $4$ and there are $n = 4$ columns, so the nullity is $4 - 4 = 0$ and $\operatorname{Null}(A) = \{\mathbf{0}\}$. If $\mathbf{x}_p$ exists, it is the only solution. But $A$ has $6$ rows and only rank $4$, so $\operatorname{Col}(A)$ is a $4$-dimensional subspace of $\mathbb{R}^6$ and most $\mathbf{b}$ lie outside it. Then there are no solutions. So the count is $0$ or $1$ (option 3).

---

# Lesson: recap
:: id=solution-structure-recap minutes=4 title="Recap: the structure of the solutions of Ax = b"

## Solutions of Ax = b in one minute
:: role=tutorial kp=solution-structure

If $A\mathbf{x}_p = \mathbf{b}$, the solution set of $A\mathbf{x} = \mathbf{b}$ is $\mathbf{x}_p + \operatorname{Null}(A)$.

- **Recipe.** Reduce $[A \mid \mathbf{b}]$. A row $0 = c \ne 0$ means no solution. Otherwise set the free variables to $0$ for $\mathbf{x}_p$, take one special solution per free variable, and write $\mathbf{x} = \mathbf{x}_p + t_1\mathbf{n}_1 + \cdots$.
- **Differences.** Two solutions of $A\mathbf{x} = \mathbf{b}$ differ by a null-space vector. A combination $\sum c_i\mathbf{x}_i$ of solutions solves $A\mathbf{x} = (\sum c_i)\mathbf{b}$.
- **New systems.** For $A\mathbf{y} = c\,\mathbf{b}$, use $c\,\mathbf{x}_p$ and the same null space. A repeated equation changes nothing.
- **Counting.** None, one or infinitely many. If solvable, the number of free parameters is $n - \operatorname{rank}(A)$.

**Fresh example.** If $A\mathbf{x} = \mathbf{b}$ has complete solution $(2, 0, 1) + t(1, 1, 0)$, then $A\mathbf{y} = 4\mathbf{b}$ has complete solution $(8, 0, 4) + t(1, 1, 0)$, and $\operatorname{Null}(A)$ is a line, so $\operatorname{nullity}(A) = 1$.

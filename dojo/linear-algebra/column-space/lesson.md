---
topic: column-space
title: The column space of a matrix
order: 550
kps:
  - key: column-space
    title: "Deciding whether a vector lies in the column space of a matrix, finding an unknown that puts it there, and describing the column space by conditions"
    prerequisites: [span/span, gaussian-elimination-nxm/gaussian-nxm]
---

# Lesson: full
:: id=column-space-lesson minutes=22 title="The column space of a matrix"

## Columns as generators
:: role=tutorial kp=column-space

Every matrix hands us a list of vectors for free: its columns. The **column space** of a matrix $A$, written $\operatorname{Col}(A)$, is the span of those columns, that is, the set of all linear combinations of them.

For $A = \begin{bmatrix} \mathbf{a}_1 & \mathbf{a}_2 \end{bmatrix}$ with columns $\mathbf{a}_1$ and $\mathbf{a}_2$,

$$\operatorname{Col}(A) = \operatorname{Span}\{\mathbf{a}_1, \mathbf{a}_2\} = \{x_1\mathbf{a}_1 + x_2\mathbf{a}_2 : x_1, x_2 \in \mathbb{R}\}.$$

Now recall that $A\mathbf{x}$ *is* the combination $x_1\mathbf{a}_1 + x_2\mathbf{a}_2$ with the entries of $\mathbf{x}$ as coefficients. So

$$\mathbf{b} \in \operatorname{Col}(A) \iff A\mathbf{x} = \mathbf{b} \text{ has a solution.}$$

This turns a question about a span into a question we already know how to solve. Row-reduce the augmented matrix $[A \mid \mathbf{b}]$:

- If the system is consistent, $\mathbf{b}$ is in $\operatorname{Col}(A)$, and the solution is the list of coefficients $x_1, x_2, \dots$ that build $\mathbf{b}$ from the columns.
- If a row $[0\ \cdots\ 0 \mid c]$ with $c \neq 0$ appears, there is no solution and $\mathbf{b} \notin \operatorname{Col}(A)$.

---

## Example: is a vector in the column space?
:: role=example kp=column-space id=column-space-sec1

Let $A = \begin{bmatrix} 1 & 2 \\ 2 & 1 \\ 0 & 3 \end{bmatrix}$ and $\mathbf{b} = \begin{pmatrix} 1 \\ 5 \\ -3 \end{pmatrix}$. Decide whether $\mathbf{b} \in \operatorname{Col}(A)$. If so, find $x_1 x_2$, where $\mathbf{b} = x_1\mathbf{a}_1 + x_2\mathbf{a}_2$.

**Step 1: turn the question into a system.** $\mathbf{b}$ is in $\operatorname{Col}(A)$ exactly when $A\mathbf{x} = \mathbf{b}$ is consistent. Write the augmented matrix.

$$\left[\begin{array}{cc|c} 1 & 2 & 1 \\ 2 & 1 & 5 \\ 0 & 3 & -3 \end{array}\right]$$

**Step 2: row-reduce.** Clear the first column with $R_2 := R_2 - 2R_1$. Row 2 becomes $[0\ \ -3 \mid 3]$. Then $R_3 := R_3 + R_2$ turns row 3 into $[0\ \ 0 \mid 0]$.

**Step 3: read the system.** We are left with $x_1 + 2x_2 = 1$ and $-3x_2 = 3$, plus a row $0 = 0$ that tells us nothing new. The system is consistent. From the second equation $x_2 = -1$, and then $x_1 = 1 - 2(-1) = 3$.

**Step 4: conclude.** $\mathbf{b} \in \operatorname{Col}(A)$, with $\mathbf{b} = 3\mathbf{a}_1 - \mathbf{a}_2$. Check with the third entry: $0 \cdot 3 + 3 \cdot (-1) = -3$ ✓. So $x_1 x_2 = 3 \cdot (-1) = -3$.

---

:: role=check kp=column-space id=column-space-check-1a
? Let $A = \begin{bmatrix} 1 & -1 \\ 2 & 3 \\ 0 & 5 \end{bmatrix}$ and $\mathbf{b} = \begin{pmatrix} 1 \\ 7 \\ 5 \end{pmatrix}$. The vector $\mathbf{b}$ is in $\operatorname{Col}(A)$. Find $x_1 x_2$, where $\mathbf{b} = x_1\mathbf{a}_1 + x_2\mathbf{a}_2$.

**Answer:** 2

**Solution:**
**Step:** $\mathbf{b} \in \operatorname{Col}(A)$ means $A\mathbf{x} = \mathbf{b}$ has a solution. Row by row: $x_1 - x_2 = 1$, then $2x_1 + 3x_2 = 7$, then $5x_2 = 5$.
**Step:** The third equation gives $x_2 = 1$. The first then gives $x_1 = 1 + x_2 = 2$. Check the second: $2(2) + 3(1) = 7$ ✓.
**Step:** So $\mathbf{b} = 2\mathbf{a}_1 + 1\mathbf{a}_2$ and $x_1 x_2 = 2 \cdot 1 = 2$.

---

:: role=check kp=column-space id=column-space-check-1b
? Let $A = \begin{bmatrix} 1 & 0 \\ 2 & 1 \\ 3 & 1 \end{bmatrix}$ and $\mathbf{b} = \begin{pmatrix} 1 \\ 3 \\ 5 \end{pmatrix}$. Determine whether $\mathbf{b} \in \operatorname{Col}(A)$. If so, what is $x_1 x_2$ in $\mathbf{b} = x_1\mathbf{a}_1 + x_2\mathbf{a}_2$?

1. $1$
2. $3$
3. $0$
4. $-1$
5. $\mathbf{b}$ is not in $\operatorname{Col}(A)$

**Correct:** 5

**Solution:**
**Step:** We need $A\mathbf{x} = \mathbf{b}$, which reads $x_1 = 1$, then $2x_1 + x_2 = 3$, then $3x_1 + x_2 = 5$.
**Step:** The first equation gives $x_1 = 1$ and the second gives $x_2 = 1$. Using only those two, $x_1 x_2 = 1$ (option 1), which is the trap.
**Step:** The third equation needs $3(1) + 1 = 4$, but the right side is $5$. The system is inconsistent, so $\mathbf{b} \notin \operatorname{Col}(A)$, option 5.

---

## Finding the unknown that puts a vector in the column space
:: role=tutorial kp=column-space

Often one entry of $\mathbf{b}$ is written with an unknown $k$, and we are asked for the $k$ that makes $\mathbf{b} \in \operatorname{Col}(A)$. The condition is the same: $A\mathbf{x} = \mathbf{b}$ must be consistent.

Put $k$ into the augmented matrix and row-reduce. The row operations treat $k$ like any other number. Near the end, the bottom row will look like $[0\ \ 0 \mid k - c]$ for some number $c$. A row $[0\ 0 \mid \text{something}]$ is harmless only when the something is $0$, so we demand $k - c = 0$.

---

## Example: the unknown that makes it fit
:: role=example kp=column-space id=column-space-sec2

Find $k$ such that $\mathbf{b} = \begin{pmatrix} 7 \\ -1 \\ k + 3 \end{pmatrix}$ lies in $\operatorname{Col}(A)$, where $A = \begin{bmatrix} 2 & 1 \\ 1 & -1 \\ 4 & 3 \end{bmatrix}$.

**Step 1: set up $[A \mid \mathbf{b}]$ with $k$ inside.**

$$\left[\begin{array}{cc|c} 2 & 1 & 7 \\ 1 & -1 & -1 \\ 4 & 3 & k + 3 \end{array}\right]$$

**Step 2: row-reduce.** Swap the first two rows so the pivot is $1$. Then $R_2 := R_2 - 2R_1$ gives $[0\ \ 3 \mid 9]$ and $R_3 := R_3 - 4R_1$ gives $[0\ \ 7 \mid k + 7]$. Divide $R_2$ by $3$: $[0\ \ 1 \mid 3]$.

**Step 3: clear below the second pivot.** $R_3 := R_3 - 7R_2$ gives $[0\ \ 0 \mid k + 7 - 21] = [0\ \ 0 \mid k - 14]$.

**Step 4: demand consistency.** The last row says $0 = k - 14$, so $k = 14$. For any other $k$ the system has no solution and $\mathbf{b} \notin \operatorname{Col}(A)$. (With $k = 14$ we get $x_2 = 3$ and $x_1 = 2$.)

---

:: role=check kp=column-space id=column-space-check-2a
? Find $k$ such that $\mathbf{b} = \begin{pmatrix} 5 \\ 3 \\ k \end{pmatrix}$ lies in $\operatorname{Col}(A)$, where $A = \begin{bmatrix} 1 & 3 \\ 2 & -1 \\ 3 & 2 \end{bmatrix}$.

**Answer:** 8

**Solution:**
**Step:** We need $A\mathbf{x} = \mathbf{b}$. Row by row: $x_1 + 3x_2 = 5$, then $2x_1 - x_2 = 3$, then $3x_1 + 2x_2 = k$. The first two equations do not contain $k$, so they fix $x_1$ and $x_2$.
**Step:** From the second equation $x_2 = 2x_1 - 3$. Substituting into the first: $x_1 + 6x_1 - 9 = 5$, so $x_1 = 2$ and $x_2 = 1$.
**Step:** The third equation then gives $k = 3(2) + 2(1) = 8$.

---

:: role=check kp=column-space id=column-space-check-2b
? Find $k$ such that $\mathbf{b} = \begin{pmatrix} k \\ 7 \\ 6 \end{pmatrix}$ lies in $\operatorname{Col}(A)$, where $A = \begin{bmatrix} 2 & -1 \\ 1 & 2 \\ 3 & 1 \end{bmatrix}$.

**Answer:** -1

**Solution:**
**Step:** This time $k$ sits in the first row, so the second and third equations decide the coefficients: $x_1 + 2x_2 = 7$ and $3x_1 + x_2 = 6$.
**Step:** From the second, $x_2 = 6 - 3x_1$. Substituting into the first: $x_1 + 12 - 6x_1 = 7$, so $x_1 = 1$ and $x_2 = 3$.
**Step:** The first equation is $2x_1 - x_2 = k$, so $k = 2(1) - 3 = -1$.

---

## Larger matrices and the size of the column space
:: role=tutorial kp=column-space

Nothing above needs a $2$-column matrix. If $A$ is $m \times n$ with columns $\mathbf{a}_1, \dots, \mathbf{a}_n$, then $\operatorname{Col}(A) = \operatorname{Span}\{\mathbf{a}_1, \dots, \mathbf{a}_n\}$, and $\mathbf{b} \in \operatorname{Col}(A)$ exactly when $A\mathbf{x} = \mathbf{b}$ is consistent.

Two facts are worth keeping in mind:

- Each column has $m$ entries, so $\operatorname{Col}(A)$ lives in $\mathbb{R}^m$ (the number of **rows**). A vector with a different number of entries cannot be in it, and no computation is needed to say so.
- A span is a subspace, so $\operatorname{Col}(A)$ is a subspace of $\mathbb{R}^m$.

---

## Example: a bigger matrix
:: role=example kp=column-space id=column-space-sec3

Let $C = \begin{bmatrix} 1 & 1 & 2 \\ 0 & 2 & -1 \\ 3 & 0 & 1 \end{bmatrix}$ and $\mathbf{b} = \begin{pmatrix} 7 \\ -5 \\ 9 \end{pmatrix}$. Decide whether $\mathbf{b} \in \operatorname{Col}(C)$. If so, find $x_1 x_2 x_3$, where $\mathbf{b} = x_1\mathbf{c}_1 + x_2\mathbf{c}_2 + x_3\mathbf{c}_3$.

**Step 1: augmented matrix.** $C$ is $3 \times 3$ and $\mathbf{b}$ has $3$ entries, so the sizes match.

$$\left[\begin{array}{ccc|c} 1 & 1 & 2 & 7 \\ 0 & 2 & -1 & -5 \\ 3 & 0 & 1 & 9 \end{array}\right]$$

**Step 2: clear the first column.** $R_3 := R_3 - 3R_1$ gives row 3 as $[0\ \ -3\ \ -5 \mid -12]$.

**Step 3: clear the second column.** To avoid fractions, replace $R_3$ by $2R_3 + 3R_2$. Row 3 becomes $[0\ \ 0\ \ -13 \mid -39]$.

**Step 4: back-substitute.** The last row gives $-13x_3 = -39$, so $x_3 = 3$. Row 2: $2x_2 - 3 = -5$, so $x_2 = -1$. Row 1: $x_1 - 1 + 6 = 7$, so $x_1 = 2$.

**Step 5: conclude.** The system is consistent, so $\mathbf{b} \in \operatorname{Col}(C)$, and the coefficients are unique. $x_1 x_2 x_3 = 2 \cdot (-1) \cdot 3 = -6$.

---

:: role=check kp=column-space id=column-space-check-3a
? Let $C = \begin{bmatrix} 2 & 1 & 0 \\ 1 & 0 & 1 \\ 0 & 3 & 1 \end{bmatrix}$ and $\mathbf{b} = \begin{pmatrix} 4 \\ 0 \\ 5 \end{pmatrix}$. The vector $\mathbf{b}$ is in $\operatorname{Col}(C)$. Find $x_1 x_2 x_3$, where $\mathbf{b} = x_1\mathbf{c}_1 + x_2\mathbf{c}_2 + x_3\mathbf{c}_3$.

**Answer:** -2

**Solution:**
**Step:** The equation $C\mathbf{x} = \mathbf{b}$ reads $2x_1 + x_2 = 4$, then $x_1 + x_3 = 0$, then $3x_2 + x_3 = 5$.
**Step:** From the second equation $x_3 = -x_1$. Substituting into the third: $3x_2 - x_1 = 5$. With the first equation, $x_2 = 4 - 2x_1$, this becomes $12 - 6x_1 - x_1 = 5$, so $x_1 = 1$.
**Step:** Then $x_2 = 4 - 2 = 2$ and $x_3 = -1$. Check the third equation: $3(2) + (-1) = 5$ ✓. So $x_1 x_2 x_3 = 1 \cdot 2 \cdot (-1) = -2$.

---

:: role=check kp=column-space id=column-space-check-3b
? Let $E = \begin{bmatrix} 1 & 2 & -1 & 3 \\ 2 & 4 & -2 & 6 \\ 0 & 1 & 1 & 1 \end{bmatrix}$ and $\mathbf{b} = \begin{pmatrix} 1 \\ 3 \\ 2 \end{pmatrix}$. Which statement is correct?

1. $\mathbf{b} \in \operatorname{Col}(E)$, because $E$ has more columns than rows.
2. $\mathbf{b} \in \operatorname{Col}(E)$, because the third entry of $\mathbf{b}$ is a combination of the others.
3. $\mathbf{b} \notin \operatorname{Col}(E)$: the first two rows of $E$ are proportional but the first two entries of $\mathbf{b}$ are not.
4. $\mathbf{b} \notin \operatorname{Col}(E)$, because $\mathbf{b}$ has $3$ entries and $E$ has $4$ columns.
5. $\mathbf{b} \in \operatorname{Col}(E)$, because the system has a free variable.

**Correct:** 3

**Solution:**
**Step:** $\mathbf{b} \in \operatorname{Col}(E)$ exactly when $E\mathbf{x} = \mathbf{b}$ is consistent. Row 2 of $E$ is twice row 1, so row 2 of $E\mathbf{x}$ is always twice row 1 of $E\mathbf{x}$.
**Step:** In the augmented matrix, $R_2 := R_2 - 2R_1$ gives $[0\ \ 0\ \ 0\ \ 0 \mid 3 - 2(1)] = [0\ \ 0\ \ 0\ \ 0 \mid 1]$. That is the equation $0 = 1$, which is impossible, so the system is inconsistent.
**Step:** So $\mathbf{b} \notin \operatorname{Col}(E)$, which is option 3. Having more columns than rows (option 1) does not guarantee consistency, and free variables (option 5) only appear when a solution exists. Option 4 confuses the number of columns with the size of the vectors: the vectors of $\operatorname{Col}(E)$ have $3$ entries, as $\mathbf{b}$ does.

---

## Describing the column space by conditions
:: role=tutorial kp=column-space

Instead of one given $\mathbf{b}$, we can ask for **all** the $\mathbf{b}$ in $\operatorname{Col}(A)$: for which $(b_1, b_2, b_3)$ is $A\mathbf{x} = \mathbf{b}$ consistent? Keep $\mathbf{b}$ symbolic, row-reduce $[A \mid \mathbf{b}]$, and look at every row of the form $[0\ \cdots\ 0 \mid \text{expression in } b_i]$. Each such expression must equal $0$, and those equations **describe** $\operatorname{Col}(A)$.

If no such row appears, there are no conditions: $\operatorname{Col}(A)$ is all of $\mathbb{R}^m$. If one condition appears, $\operatorname{Col}(A)$ is a plane in $\mathbb{R}^3$.

---

## Example: which $\mathbf{b}$ are reachable?
:: role=example kp=column-space id=column-space-sec4

For which $\mathbf{b} = (b_1, b_2, b_3)$ is $A\mathbf{x} = \mathbf{b}$ consistent, where $A = \begin{bmatrix} 1 & 3 \\ 2 & 6 \\ 0 & 1 \end{bmatrix}$?

**Step 1: augmented matrix with symbols.**

$$\left[\begin{array}{cc|c} 1 & 3 & b_1 \\ 2 & 6 & b_2 \\ 0 & 1 & b_3 \end{array}\right]$$

**Step 2: eliminate.** $R_2 := R_2 - 2R_1$ gives row 2 as $[0\ \ 0 \mid b_2 - 2b_1]$. Row 3 is already $[0\ \ 1 \mid b_3]$.

**Step 3: read the conditions.** The pivots are in columns $1$ and $2$, so rows 1 and 3 can always be solved: $x_2 = b_3$, then $x_1 = b_1 - 3b_3$. Row 2 says $0 = b_2 - 2b_1$, which is a real condition.

**Step 4: conclude.** $A\mathbf{x} = \mathbf{b}$ is consistent exactly when $b_2 = 2b_1$. So $\operatorname{Col}(A)$ is the plane $b_2 = 2b_1$ in $\mathbb{R}^3$, not all of it.

---

:: role=check kp=column-space id=column-space-check-4a
? For which $\mathbf{b} = (b_1, b_2, b_3)$ is $A\mathbf{x} = \mathbf{b}$ consistent, where $A = \begin{bmatrix} 2 & 1 \\ 0 & 0 \\ 1 & 3 \end{bmatrix}$?

1. $b_2 = 0$
2. $b_1 = 2b_3$
3. $b_1 = b_3 = 0$
4. $b_2 = b_1 + b_3$
5. Every $\mathbf{b}$

**Correct:** 1

**Solution:**
**Step:** Row 2 of $A$ is all zeros, so row 2 of $A\mathbf{x}$ is $0$ for every $\mathbf{x}$. The equation in row 2 is $0 = b_2$.
**Step:** Rows 1 and 3 have independent rows $(2, 1)$ and $(1, 3)$, so for any $b_1, b_3$ we can solve for $x_1, x_2$: no further condition appears. In the reduced matrix, the only zero row is $[0\ \ 0 \mid b_2]$.
**Step:** So the condition is $b_2 = 0$, option 1. Option 5 forgets the zero row. The other options impose relations that no row of the reduction produces.

---

:: role=check kp=column-space id=column-space-check-4b
? For which $\mathbf{b} = (b_1, b_2, b_3)$ is $A\mathbf{x} = \mathbf{b}$ consistent, where $A = \begin{bmatrix} 1 & 0 \\ 0 & 1 \\ 1 & 1 \end{bmatrix}$?

1. $b_3 = 0$
2. $b_3 = b_1 + b_2$
3. $b_1 = b_2 = b_3$
4. $b_1 + b_2 + b_3 = 0$
5. Every $\mathbf{b}$

**Correct:** 2

**Solution:**
**Step:** Write $[A \mid \mathbf{b}]$ with rows $[1\ \ 0 \mid b_1]$, $[0\ \ 1 \mid b_2]$ and $[1\ \ 1 \mid b_3]$. The first two rows already give $x_1 = b_1$ and $x_2 = b_2$.
**Step:** Clear the third row: $R_3 := R_3 - R_1$ gives $[0\ \ 1 \mid b_3 - b_1]$, and then $R_3 := R_3 - R_2$ gives $[0\ \ 0 \mid b_3 - b_1 - b_2]$.
**Step:** This zero row demands $b_3 - b_1 - b_2 = 0$, that is $b_3 = b_1 + b_2$, option 2. A quick check: the columns are $(1, 0, 1)$ and $(0, 1, 1)$, and any combination $x_1(1, 0, 1) + x_2(0, 1, 1)$ has third entry $x_1 + x_2 = b_1 + b_2$.

---

# Lesson: recap
:: id=column-space-recap minutes=5 title="Recap: the column space"

## The column space in one minute
:: role=tutorial kp=column-space

$\operatorname{Col}(A)$ is the span of the columns of $A$, a subspace of $\mathbb{R}^m$ for an $m \times n$ matrix. A vector $\mathbf{b}$ is in it exactly when $A\mathbf{x} = \mathbf{b}$ is consistent, so row-reduce $[A \mid \mathbf{b}]$: a solution gives the coefficients, and a row $[0\ \cdots\ 0 \mid c]$ with $c \neq 0$ means $\mathbf{b} \notin \operatorname{Col}(A)$. With an unknown $k$ in $\mathbf{b}$, the zero row demands the right value of $k$. A vector with the wrong number of entries cannot be in the column space. To describe all of $\operatorname{Col}(A)$, row-reduce with symbolic $b_1, b_2, \dots$ and read the conditions from the zero rows.

**Fresh example.** Is $(2, 4, 3)$ in $\operatorname{Col}\begin{bmatrix} 1 & 0 \\ 2 & 0 \\ 0 & 1 \end{bmatrix}$? We need $x_1 = 2$, $2x_1 = 4$ and $x_2 = 3$, which all hold with $x = (2, 3)$. Yes.

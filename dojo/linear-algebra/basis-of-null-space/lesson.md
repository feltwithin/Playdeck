---
topic: basis-of-null-space
title: A basis of the null space
order: 590
kps:
  - key: basis-of-null-space
    title: "Finding a basis of the null space of a matrix by writing the solutions of Ax = 0 as a combination of one vector per free variable"
    prerequisites: [null-space/null-space, basis-of-span/basis-of-span, reduced-row-echelon-form/rref]
---

# Lesson: full
:: id=basis-of-null-space-lesson minutes=24 title="A basis of the null space"

## One basis vector per free variable
:: role=tutorial kp=basis-of-null-space

The null space $\operatorname{Null}(A)$ is the set of all solutions of $A\mathbf{x} = \mathbf{0}$. You already know how to write it with free variables. To get a **basis** we write the general solution as a combination of fixed vectors, one for each free variable:

$$\mathbf{x} = s\,\mathbf{v}_1 + t\,\mathbf{v}_2 + \cdots$$

The vectors $\mathbf{v}_1, \mathbf{v}_2, \dots$ then **span** the null space, because every solution has this form. They are also **independent**, for a simple reason. The vector $\mathbf{v}_1$ is the only one with a non-zero entry in the position of the first free variable, $\mathbf{v}_2$ is the only one with a non-zero entry in the position of the second free variable, and so on. So no combination can cancel to $\mathbf{0}$ unless every scalar is $0$.

So a basis of $\operatorname{Null}(A)$ has **one vector for each free variable**, and the number of free variables is the dimension of the null space.

To write the answer as a matrix, put the vectors in the columns **in the order of the free variables**: the vector for the leftmost free variable first. Taking each free variable to be $1$ in turn (and the others $0$) gives these vectors directly.

---

## Example: a basis for a null space given in parametric form
:: role=example kp=basis-of-null-space id=basis-of-null-space-sec1

Given that $\operatorname{Null}(A) = \left\{ \begin{pmatrix} 4x_3 + x_4 \\ -3x_3 \\ x_3 \\ x_4 \end{pmatrix} : x_3, x_4 \in \mathbb{R} \right\}$, find a basis.

**Step 1: split by the free variables.** The free variables are $x_3$ and $x_4$ (they appear on their own in the last two entries). Separate the terms that contain $x_3$ from those that contain $x_4$:

$$\begin{pmatrix} 4x_3 + x_4 \\ -3x_3 \\ x_3 \\ x_4 \end{pmatrix} = \begin{pmatrix} 4x_3 \\ -3x_3 \\ x_3 \\ 0 \end{pmatrix} + \begin{pmatrix} x_4 \\ 0 \\ 0 \\ x_4 \end{pmatrix}.$$

**Step 2: pull out the variables.**

$$= x_3 \begin{pmatrix} 4 \\ -3 \\ 1 \\ 0 \end{pmatrix} + x_4 \begin{pmatrix} 1 \\ 0 \\ 0 \\ 1 \end{pmatrix}.$$

**Step 3: write the basis.** The two vectors span the null space and are independent (one has a $1$ in position $3$ and a $0$ in position $4$, the other the reverse). A basis is

$$\begin{pmatrix} 4 & 1 \\ -3 & 0 \\ 1 & 0 \\ 0 & 1 \end{pmatrix}$$

as a matrix of columns, and $\dim \operatorname{Null}(A) = 2$.

---

:: role=check kp=basis-of-null-space id=basis-of-null-space-check-1a
? Given that $\operatorname{Null}(A) = \left\{ \begin{pmatrix} -2x_2 + x_3 \\ x_2 \\ x_3 \end{pmatrix} : x_2, x_3 \in \mathbb{R} \right\}$, find a basis. Enter the basis vectors, in the order $x_2, x_3$, as the columns of one matrix.

**Answer:** \begin{pmatrix} -2 & 1 \\ 1 & 0 \\ 0 & 1 \end{pmatrix}

**Solution:**
**Step:** The free variables are $x_2$ and $x_3$. Split the vector by them: $\begin{pmatrix} -2x_2 \\ x_2 \\ 0 \end{pmatrix} + \begin{pmatrix} x_3 \\ 0 \\ x_3 \end{pmatrix}$.
**Step:** Pull out the variables: $x_2 \begin{pmatrix} -2 \\ 1 \\ 0 \end{pmatrix} + x_3 \begin{pmatrix} 1 \\ 0 \\ 1 \end{pmatrix}$.
**Step:** The two vectors span the null space and are independent, since only the first has a non-zero second entry and only the second has a non-zero third entry. They are the columns of the matrix above.

---

:: role=check kp=basis-of-null-space id=basis-of-null-space-check-1b
? Given that $\operatorname{Null}(A) = \left\{ \begin{pmatrix} 3x_3 \\ -x_3 \\ x_3 \end{pmatrix} : x_3 \in \mathbb{R} \right\}$, find a basis. Enter the single basis vector as a column.

**Answer:** \begin{pmatrix} 3 \\ -1 \\ 1 \end{pmatrix}

**Solution:**
**Step:** There is one free variable, $x_3$, and every entry is a multiple of it. Pull it out: $\begin{pmatrix} 3x_3 \\ -x_3 \\ x_3 \end{pmatrix} = x_3 \begin{pmatrix} 3 \\ -1 \\ 1 \end{pmatrix}$.
**Step:** So the null space is the span of the single non-zero vector $(3, -1, 1)$. One non-zero vector is always independent.
**Step:** The basis is $\{(3, -1, 1)\}$, and the null space is a line through the origin: $\dim \operatorname{Null}(A) = 1$.

---

## Starting from a matrix in reduced row echelon form
:: role=tutorial kp=basis-of-null-space

When the matrix is given, we first have to find the parametric form.

1. Row-reduce $A$ to **RREF**. (Row operations do not change the solutions of $A\mathbf{x} = \mathbf{0}$, and the zero right-hand side stays zero.)
2. The pivot columns are the **basic** variables. The other columns are the **free** variables.
3. Each non-zero row gives an equation. Solve it for its basic variable in terms of the free ones.
4. Write the general solution as in the last example, one vector per free variable.

In an RREF there is a shortcut: for each free variable, the vector has $1$ in that variable's position, $0$ in the other free positions, and **minus the entries of that column** in the pivot positions.

---

## Example: from an RREF matrix
:: role=example kp=basis-of-null-space id=basis-of-null-space-sec2

Find a basis of $\operatorname{Null}(A)$ for $A = \begin{bmatrix} 1 & 2 & 0 & -3 \\ 0 & 0 & 1 & 5 \\ 0 & 0 & 0 & 0 \end{bmatrix}$.

**Step 1: read the system.** The matrix is already in RREF, with pivots in columns $1$ and $3$. The equations are $x_1 + 2x_2 - 3x_4 = 0$ and $x_3 + 5x_4 = 0$. The basic variables are $x_1, x_3$ and the free variables are $x_2, x_4$.

**Step 2: solve for the basic variables.** $x_1 = -2x_2 + 3x_4$ and $x_3 = -5x_4$.

**Step 3: write the general solution.**

$$\begin{pmatrix} x_1 \\ x_2 \\ x_3 \\ x_4 \end{pmatrix} = \begin{pmatrix} -2x_2 + 3x_4 \\ x_2 \\ -5x_4 \\ x_4 \end{pmatrix} = x_2 \begin{pmatrix} -2 \\ 1 \\ 0 \\ 0 \end{pmatrix} + x_4 \begin{pmatrix} 3 \\ 0 \\ -5 \\ 1 \end{pmatrix}.$$

**Step 4: the basis.** The two vectors, in the order $x_2, x_4$, are

$$\begin{pmatrix} -2 & 3 \\ 1 & 0 \\ 0 & -5 \\ 0 & 1 \end{pmatrix}.$$

Compare with the shortcut: for $x_2$, the pivot entries of column $2$ are $2$ (row 1) and $0$ (row 2), so the vector has $-2$ and $0$ in the pivot positions ✓.

---

:: role=check kp=basis-of-null-space id=basis-of-null-space-check-2a
? Find a basis of $\operatorname{Null}(A)$ for $A = \begin{bmatrix} 1 & 0 & 0 & 3 \\ 0 & 1 & 0 & -2 \\ 0 & 0 & 1 & 4 \end{bmatrix}$. Enter the single basis vector as a column.

**Answer:** \begin{pmatrix} -3 \\ 2 \\ -4 \\ 1 \end{pmatrix}

**Solution:**
**Step:** The matrix is in RREF with pivots in columns $1$, $2$, $3$, so $x_1, x_2, x_3$ are basic and $x_4$ is the only free variable. The equations are $x_1 + 3x_4 = 0$, $x_2 - 2x_4 = 0$, $x_3 + 4x_4 = 0$.
**Step:** Solve: $x_1 = -3x_4$, $x_2 = 2x_4$, $x_3 = -4x_4$. So $\mathbf{x} = x_4\,(-3, 2, -4, 1)$.
**Step:** The basis has one vector, $(-3, 2, -4, 1)$, and $\dim \operatorname{Null}(A) = 1$. Note how each pivot entry changed sign: $3 \to -3$, $-2 \to 2$, $4 \to -4$.

---

:: role=check kp=basis-of-null-space id=basis-of-null-space-check-2b
? Find a basis of $\operatorname{Null}(A)$ for $A = \begin{bmatrix} 1 & -1 & 0 & 2 \\ 0 & 0 & 1 & -1 \end{bmatrix}$. Enter the basis vectors, in the order of the free variables, as the columns of one matrix.

**Answer:** \begin{pmatrix} 1 & -2 \\ 1 & 0 \\ 0 & 1 \\ 0 & 1 \end{pmatrix}

**Solution:**
**Step:** The matrix is in RREF with pivots in columns $1$ and $3$, so $x_1, x_3$ are basic and $x_2, x_4$ are free. The equations are $x_1 - x_2 + 2x_4 = 0$ and $x_3 - x_4 = 0$.
**Step:** Solve: $x_1 = x_2 - 2x_4$ and $x_3 = x_4$. Then $\mathbf{x} = (x_2 - 2x_4,\ x_2,\ x_4,\ x_4)$.
**Step:** Split by the free variables: $\mathbf{x} = x_2 (1, 1, 0, 0) + x_4 (-2, 0, 1, 1)$. The two vectors are the columns of the matrix above, in the order $x_2, x_4$.

---

## When the RREF is not given
:: role=tutorial kp=basis-of-null-space

Sometimes you are told that $A$ is **row equivalent** to a matrix $B$ that is already in RREF. Then $A\mathbf{x} = \mathbf{0}$ and $B\mathbf{x} = \mathbf{0}$ have exactly the same solutions, because row operations never change the solution set. So you can skip the row reduction and solve $B\mathbf{x} = \mathbf{0}$ directly, but the answer is the null space of $A$.

If neither is given, reduce $A$ yourself. If the RREF has a pivot in **every** column, there are no free variables, so the only solution is $\mathbf{x} = \mathbf{0}$. Then $\operatorname{Null}(A) = \{\mathbf{0}\}$, which has dimension $0$, and its basis is the **empty set**: there are no vectors to list.

---

## Example: $A$ row equivalent to $B$
:: role=example kp=basis-of-null-space id=basis-of-null-space-sec3

Matrices $A$ and $B$ are row equivalent:

$$A = \begin{bmatrix} 1 & 1 & 1 & 3 \\ 1 & -1 & 3 & -3 \\ 2 & 1 & 3 & 3 \end{bmatrix}, \qquad B = \begin{bmatrix} 1 & 0 & 2 & 0 \\ 0 & 1 & -1 & 3 \\ 0 & 0 & 0 & 0 \end{bmatrix}.$$

Find a basis of $\operatorname{Null}(A)$.

**Step 1: use $B$.** Since $A \sim B$, the equations $A\mathbf{x} = \mathbf{0}$ and $B\mathbf{x} = \mathbf{0}$ have the same solutions. $B$ is in RREF, with pivots in columns $1$ and $2$. So $x_3, x_4$ are free.

**Step 2: solve.** The rows of $B$ say $x_1 + 2x_3 = 0$ and $x_2 - x_3 + 3x_4 = 0$. So $x_1 = -2x_3$ and $x_2 = x_3 - 3x_4$.

**Step 3: write the general solution.**

$$\mathbf{x} = \begin{pmatrix} -2x_3 \\ x_3 - 3x_4 \\ x_3 \\ x_4 \end{pmatrix} = x_3 \begin{pmatrix} -2 \\ 1 \\ 1 \\ 0 \end{pmatrix} + x_4 \begin{pmatrix} 0 \\ -3 \\ 0 \\ 1 \end{pmatrix}.$$

**Step 4: the basis.** In the order $x_3, x_4$:

$$\begin{pmatrix} -2 & 0 \\ 1 & -3 \\ 1 & 0 \\ 0 & 1 \end{pmatrix}.$$

We never touched $A$. (Check: the first row of $A$ applied to $(-2, 1, 1, 0)$ gives $-2 + 1 + 1 = 0$ ✓.)

---

:: role=check kp=basis-of-null-space id=basis-of-null-space-check-3a
? The matrices $A = \begin{bmatrix} 1 & 1 & 1 \\ 2 & 1 & 3 \\ 1 & -1 & 3 \end{bmatrix}$ and $B = \begin{bmatrix} 1 & 0 & 2 \\ 0 & 1 & -1 \\ 0 & 0 & 0 \end{bmatrix}$ are row equivalent. Find a basis of $\operatorname{Null}(A)$. Enter the single basis vector as a column.

**Answer:** \begin{pmatrix} -2 \\ 1 \\ 1 \end{pmatrix}

**Solution:**
**Step:** Row equivalent matrices have the same solutions of the equation "matrix times $\mathbf{x}$ equals $\mathbf{0}$", so we solve $B\mathbf{x} = \mathbf{0}$. $B$ is in RREF with pivots in columns $1$ and $2$, so $x_3$ is the only free variable.
**Step:** The rows give $x_1 + 2x_3 = 0$ and $x_2 - x_3 = 0$, so $x_1 = -2x_3$ and $x_2 = x_3$.
**Step:** Hence $\mathbf{x} = x_3(-2, 1, 1)$, and the basis is $\{(-2, 1, 1)\}$. Check in $A$: $A(-2, 1, 1) = (-2 + 1 + 1,\ -4 + 1 + 3,\ -2 - 1 + 3) = (0, 0, 0)$ ✓.

---

:: role=check kp=basis-of-null-space id=basis-of-null-space-check-3b
? The matrices $A = \begin{bmatrix} 1 & 1 & 2 & 3 \\ 1 & 2 & 4 & 3 \\ 2 & 1 & 2 & 6 \end{bmatrix}$ and $B = \begin{bmatrix} 1 & 0 & 0 & 3 \\ 0 & 1 & 2 & 0 \\ 0 & 0 & 0 & 0 \end{bmatrix}$ are row equivalent. Find a basis of $\operatorname{Null}(A)$. Enter the basis vectors, in the order of the free variables, as the columns of one matrix.

**Answer:** \begin{pmatrix} 0 & -3 \\ -2 & 0 \\ 1 & 0 \\ 0 & 1 \end{pmatrix}

**Solution:**
**Step:** Solve $B\mathbf{x} = \mathbf{0}$ in place of $A\mathbf{x} = \mathbf{0}$. $B$ has pivots in columns $1$ and $2$, so $x_3$ and $x_4$ are free.
**Step:** The rows give $x_1 + 3x_4 = 0$ and $x_2 + 2x_3 = 0$, so $x_1 = -3x_4$ and $x_2 = -2x_3$. Then $\mathbf{x} = (-3x_4,\ -2x_3,\ x_3,\ x_4)$.
**Step:** Split: $\mathbf{x} = x_3 (0, -2, 1, 0) + x_4 (-3, 0, 0, 1)$. In the order $x_3, x_4$ these are the columns of the matrix above.

---

## A matrix that is not in RREF, and the zero null space
:: role=tutorial kp=basis-of-null-space

With a general matrix, do all the steps yourself: reduce to RREF, mark the pivots, solve, split by the free variables.

Always check how many pivots there are. If every column has a pivot, there are no free variables and there is nothing to split: $\operatorname{Null}(A) = \{\mathbf{0}\}$. Its basis is the **empty set**, and $\dim \operatorname{Null}(A) = 0$. The set $\{\mathbf{0}\}$ itself is *not* a basis, because a set containing the zero vector is never linearly independent.

---

## Example: reducing first, and finding no free variable
:: role=example kp=basis-of-null-space id=basis-of-null-space-sec4

Find a basis of $\operatorname{Null}(A)$ for $A = \begin{bmatrix} 1 & 2 & 3 \\ 2 & 5 & 7 \\ 1 & 3 & 5 \end{bmatrix}$.

**Step 1: reduce.** $R_2 := R_2 - 2R_1$ gives $[0\ \ 1\ \ 1]$ and $R_3 := R_3 - R_1$ gives $[0\ \ 1\ \ 2]$. Then $R_3 := R_3 - R_2$ gives $[0\ \ 0\ \ 1]$:

$$\begin{bmatrix} 1 & 2 & 3 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{bmatrix}.$$

**Step 2: count the pivots.** There is a pivot in each of the three columns. So no variable is free.

**Step 3: solve.** The last row gives $x_3 = 0$. The second then gives $x_2 = 0$, and the first gives $x_1 = 0$. The only solution is $\mathbf{x} = \mathbf{0}$.

**Step 4: the basis.** $\operatorname{Null}(A) = \{\mathbf{0}\}$, so its basis is the empty set and $\dim \operatorname{Null}(A) = 0$.

---

:: role=check kp=basis-of-null-space id=basis-of-null-space-check-4a
? Find a basis of $\operatorname{Null}(A)$ for $A = \begin{bmatrix} 1 & -1 & 2 \\ 2 & -1 & 5 \\ 1 & 0 & 3 \end{bmatrix}$. Enter the single basis vector as a column.

**Answer:** \begin{pmatrix} -3 \\ -1 \\ 1 \end{pmatrix}

**Solution:**
**Step:** Reduce. $R_2 := R_2 - 2R_1$ gives $[0\ \ 1\ \ 1]$ and $R_3 := R_3 - R_1$ gives $[0\ \ 1\ \ 1]$. Then $R_3 := R_3 - R_2$ gives a zero row, and $R_1 := R_1 + R_2$ gives $[1\ \ 0\ \ 3]$.
**Step:** The RREF is $\begin{bmatrix} 1 & 0 & 3 \\ 0 & 1 & 1 \\ 0 & 0 & 0 \end{bmatrix}$, with pivots in columns $1$ and $2$, so $x_3$ is free. The rows give $x_1 = -3x_3$ and $x_2 = -x_3$.
**Step:** So $\mathbf{x} = x_3(-3, -1, 1)$. The basis is $\{(-3, -1, 1)\}$. Check: $A(-3, -1, 1) = (-3 + 1 + 2,\ -6 + 1 + 5,\ -3 + 3) = (0, 0, 0)$ ✓.

---

:: role=check kp=basis-of-null-space id=basis-of-null-space-check-4b
? How many vectors are in a basis of $\operatorname{Null}(A)$ for $A = \begin{bmatrix} 2 & 1 \\ 5 & 3 \\ 1 & 1 \end{bmatrix}$?

**Answer:** 0

**Solution:**
**Step:** The number of vectors in a basis equals the number of free variables, so we count the pivots of $A$. There are two columns, so there are at most two pivots.
**Step:** Reduce. Swap to put $[1\ \ 1]$ first, then $R_2 := R_2 - 5R_1$ gives $[0\ \ -2]$ and $R_3 := R_3 - 2R_1$ gives $[0\ \ -1]$, which is a multiple of the previous row. After $R_3 := R_3 - \tfrac{1}{2}R_2$ the third row is zero.
**Step:** Both columns have pivots, so there are no free variables and $\operatorname{Null}(A) = \{\mathbf{0}\}$. Its basis is the empty set, which has $0$ vectors.

---

# Lesson: recap
:: id=basis-of-null-space-recap minutes=5 title="Recap: a basis of the null space"

## A basis of $\operatorname{Null}(A)$ in one minute
:: role=tutorial kp=basis-of-null-space

Solve $A\mathbf{x} = \mathbf{0}$: row-reduce to RREF (or use the row-equivalent matrix you are given), call the non-pivot variables free, solve each basic variable, and split the solution into one vector for each free variable. Those vectors, in the order of the free variables, are a basis, and their number is $\dim \operatorname{Null}(A)$. If every column has a pivot, $\operatorname{Null}(A) = \{\mathbf{0}\}$ and the basis is the empty set.

**Fresh example.** For $A = \begin{bmatrix} 1 & 0 & -2 \\ 0 & 1 & 3 \end{bmatrix}$ the free variable is $x_3$, with $x_1 = 2x_3$ and $x_2 = -3x_3$. A basis is $\{(2, -3, 1)\}$.

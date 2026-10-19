---
topic: kernel
title: The kernel of a linear transformation
order: 740
kps:
  - key: kernel
    title: "The kernel of a linear map: testing vectors, finding an unknown entry, writing the whole kernel, and its nullity"
    prerequisites: [standard-matrix/standard-matrix, null-space/null-space, basis-of-null-space/basis-of-null-space, nullity/nullity]
---

# Lesson: full
:: id=kernel-lesson minutes=24 title="The kernel of a linear transformation"

## What the kernel is
:: role=tutorial kp=kernel

A linear map $T$ sends some vectors to the zero vector. The **kernel** of $T$ is the set of all of them:

$$\operatorname{Ker}(T) = \{\mathbf{u} : T(\mathbf{u}) = \mathbf{0}\}.$$

So a vector $\mathbf{u}$ is in the kernel exactly when $T(\mathbf{u}) = \mathbf{0}$. To test one, apply the map and look at the output: all entries zero means "in the kernel", any non-zero entry means "not in".

The zero vector is always in the kernel, because linearity gives $T(\mathbf{0}) = T(0\cdot\mathbf{v}) = 0\cdot T(\mathbf{v}) = \mathbf{0}$. Beyond that, a kernel can be tiny (only $\mathbf{0}$) or large (a line, a plane, even the whole space).

---

## Example: which vectors are in the kernel?
:: role=example kp=kernel id=kernel-sec1

The map $T(x, y) = (6x - 3y,\ -4x + 2y)$ and the vectors $\mathbf{v}_1 = (1, 2)$, $\mathbf{v}_2 = (2, 1)$, $\mathbf{v}_3 = (-2, -4)$ are given. Which of the vectors are in $\operatorname{Ker}(T)$?

**Step 1: recall the test.** $\mathbf{u}$ is in $\operatorname{Ker}(T)$ exactly when $T(\mathbf{u}) = \mathbf{0}$, so we apply $T$ to each vector and look for the zero vector.

**Step 2: $\mathbf{v}_1 = (1, 2)$.** $T(1, 2) = (6\cdot 1 - 3\cdot 2,\ -4\cdot 1 + 2\cdot 2) = (0, 0)$. Both entries vanish, so $\mathbf{v}_1$ is in the kernel.

**Step 3: $\mathbf{v}_2 = (2, 1)$.** $T(2, 1) = (12 - 3,\ -8 + 2) = (9, -6)$. This is not the zero vector, so $\mathbf{v}_2$ is not in the kernel.

**Step 4: $\mathbf{v}_3 = (-2, -4)$.** $T(-2, -4) = (-12 + 12,\ 8 - 8) = (0, 0)$, so $\mathbf{v}_3$ is in the kernel.

**Step 5: conclude, and notice a pattern.** The vectors in the kernel are $\mathbf{v}_1$ and $\mathbf{v}_3$. Note that $\mathbf{v}_3 = -2\mathbf{v}_1$. That is no accident: if $T(\mathbf{v}_1) = \mathbf{0}$ then $T(-2\mathbf{v}_1) = -2\,T(\mathbf{v}_1) = \mathbf{0}$, so multiples of a kernel vector are in the kernel too.

---

:: role=check kp=kernel id=kernel-check-1a
? The map is $T(x, y) = (3x + 6y,\ -x - 2y)$, and the vectors are $\mathbf{v}_1 = (1, 2)$, $\mathbf{v}_2 = (-4, 2)$, $\mathbf{v}_3 = (2, 1)$. Which of them are in $\operatorname{Ker}(T)$?

1. $\mathbf{v}_1$ only
2. $\mathbf{v}_2$ only
3. $\mathbf{v}_3$ only
4. $\mathbf{v}_1$ and $\mathbf{v}_2$ only
5. None of the three

**Correct:** 2

**Solution:**
**Step:** A vector is in the kernel when $T$ sends it to $\mathbf{0}$. Compute $T(1, 2) = (15, -5)$, $T(-4, 2) = (-12 + 12,\ 4 - 4) = (0, 0)$ and $T(2, 1) = (12, -4)$. Only $\mathbf{v}_2$ gives the zero vector, so the answer is "$\mathbf{v}_2$ only".

---

:: role=check kp=kernel id=kernel-check-1b
? The map is $T(x, y, z) = (x - y + 2z,\ 2x + y - z,\ 0)$, and the vectors are $\mathbf{v}_1 = (1, -5, -3)$, $\mathbf{v}_2 = (2, 1, 0)$, $\mathbf{v}_3 = (0, 0, 0)$. Which of them are in $\operatorname{Ker}(T)$?

1. $\mathbf{v}_1$ only
2. $\mathbf{v}_2$ and $\mathbf{v}_3$ only
3. $\mathbf{v}_3$ only
4. $\mathbf{v}_1$ and $\mathbf{v}_3$ only
5. All three

**Correct:** 4

**Solution:**
**Step:** Apply $T$ to each vector. $T(1, -5, -3) = (1 + 5 - 6,\ 2 - 5 + 3,\ 0) = (0, 0, 0)$, so $\mathbf{v}_1$ is in the kernel. $T(2, 1, 0) = (2 - 1,\ 4 + 1,\ 0) = (1, 5, 0)$, so $\mathbf{v}_2$ is not. And $T(\mathbf{0}) = \mathbf{0}$ always, so $\mathbf{v}_3$ is in. The answer is "$\mathbf{v}_1$ and $\mathbf{v}_3$ only". The third output entry is always $0$, so only the first two entries can rule a vector out.

---

## Finding an unknown entry
:: role=tutorial kp=kernel

Sometimes one entry of a vector is unknown, and the question is which value puts the vector in the kernel. Write $\mathbf{u}$ with the unknown $k$ in it, apply the map, and set **every** entry of $T(\mathbf{u})$ equal to $0$. Each entry gives an equation in $k$. The equations should agree on one value; that value is the answer, and a second equation is a free check.

---

## Example: the unknown entry $k$
:: role=example kp=kernel id=kernel-sec2

Let $T(x, y, z) = (x + y + 5z,\ 2x - 3y,\ -4x + 3y - 6z)$ and $\mathbf{u} = (k, 2, -1)$. Find $k$ so that $\mathbf{u} \in \operatorname{Ker}(T)$.

**Step 1: the condition.** We need $T(\mathbf{u}) = \mathbf{0}$, which means all three entries of $T(\mathbf{u})$ are zero.

**Step 2: apply $T$ with $x = k$, $y = 2$, $z = -1$.**

$$T(\mathbf{u}) = (k + 2 - 5,\ 2k - 6,\ -4k + 6 + 6) = (k - 3,\ 2k - 6,\ -4k + 12).$$

**Step 3: set each entry to zero.** The three equations are $k - 3 = 0$, $2k - 6 = 0$ and $-4k + 12 = 0$.

**Step 4: solve and compare.** The first gives $k = 3$, the second $k = 3$ and the third $k = 3$. All three agree, so $k = 3$.

**Step 5: a check.** With $k = 3$ the vector is $(3, 2, -1)$, and $T(3, 2, -1) = (3 + 2 - 5,\ 6 - 6,\ -12 + 6 + 6) = (0, 0, 0)$.

---

:: role=check kp=kernel id=kernel-check-2a
? Let $T(x, y) = (10x - 5y,\ -6x + 3y)$ and $\mathbf{u} = (k, 4)$. Find $k$ such that $\mathbf{u} \in \operatorname{Ker}(T)$.

**Answer:** 2

**Solution:**
**Step:** We need $T(k, 4) = \mathbf{0}$. Substituting gives $(10k - 20,\ -6k + 12)$. The first entry is zero when $k = 2$, and the second is zero when $-6k = -12$, which is also $k = 2$. The two equations agree, so $k = 2$.

---

:: role=check kp=kernel id=kernel-check-2b
? Let $T(x, y, z) = (x - 4y,\ 2y + z,\ 2x + 2y + 5z)$ and $\mathbf{u} = (4, k, -2)$. Find $k$ such that $\mathbf{u} \in \operatorname{Ker}(T)$.

**Answer:** 1

**Solution:**
**Step:** Substitute $x = 4$, $y = k$, $z = -2$: $T(\mathbf{u}) = (4 - 4k,\ 2k - 2,\ 8 + 2k - 10) = (4 - 4k,\ 2k - 2,\ 2k - 2)$. Each entry is zero exactly when $k = 1$, so $k = 1$ and the three equations agree.

---

## Finding the whole kernel
:: role=tutorial kp=kernel

To find **all** the vectors in the kernel, use the standard matrix $A$ of $T$ (its columns are $T(\mathbf{e}_1), T(\mathbf{e}_2), \dots$). Since $T(\mathbf{x}) = A\mathbf{x}$,

$$\operatorname{Ker}(T) = \{\mathbf{x} : A\mathbf{x} = \mathbf{0}\} = \operatorname{Null}(A).$$

So the kernel of a map is the null space of its standard matrix, and we find it as before: row-reduce $A$, name the free variables, and write the basic variables in terms of them. A basis of the kernel is one vector per free variable.

---

## Example: the kernel of a map
:: role=example kp=kernel id=kernel-sec3

Find $\operatorname{Ker}(T)$ for $T(x, y) = (2x - 6y,\ -x + 3y)$.

**Step 1: the standard matrix.** The rows of $A$ hold the coefficients of $x$ and $y$ in each output entry:

$$A = \begin{bmatrix} 2 & -6 \\ -1 & 3 \end{bmatrix}.$$

Then $\operatorname{Ker}(T) = \operatorname{Null}(A)$, the solutions of $A\mathbf{x} = \mathbf{0}$.

**Step 2: row-reduce.** The second row is $-\tfrac12$ of the first, so $R_2 := R_2 + \tfrac12 R_1$ makes it zero:

$$\begin{bmatrix} 2 & -6 \\ -1 & 3 \end{bmatrix} \sim \begin{bmatrix} 2 & -6 \\ 0 & 0 \end{bmatrix}.$$

**Step 3: pivots and free variables.** There is one pivot, in column $1$, so $x$ is a basic variable and $y$ is free. Put $y = s$.

**Step 4: solve.** The only equation is $2x - 6y = 0$, so $x = 3y = 3s$.

**Step 5: write the answer.** The kernel is

$$\operatorname{Ker}(T) = \left\{ \begin{bmatrix} 3s \\ s \end{bmatrix} : s \in \mathbb{R} \right\},$$

the line through the origin with direction $(3, 1)$. One free variable gives one basis vector, so a basis of the kernel is $\{(3, 1)\}$. Check: $T(3, 1) = (6 - 6,\ -3 + 3) = (0, 0)$.

---

:: role=check kp=kernel id=kernel-check-3a
? Let $T(x, y) = (3x + 12y,\ -x - 4y)$. Every vector of $\operatorname{Ker}(T)$ has the form $(x, s)$ with $y = s$ free. Find $x$ in terms of $s$.

**Input:** $x =$
**Answer:** -4s

**Solution:**
**Step:** The standard matrix is $A = \begin{bmatrix} 3 & 12 \\ -1 & -4 \end{bmatrix}$, and $\operatorname{Ker}(T) = \operatorname{Null}(A)$. The second row is $-\tfrac13$ of the first, so the only equation is $3x + 12y = 0$, which gives $x = -4y = -4s$. Check: $T(-4, 1) = (-12 + 12,\ 4 - 4) = (0, 0)$.

---

:: role=check kp=kernel id=kernel-check-3b
? Let $T(x, y) = (6x - 2y,\ -9x + 3y)$. Find a basis of $\operatorname{Ker}(T)$. Enter the single basis vector, with first entry $1$, as a column.

Enter a $2 \times 1$ matrix.

**Answer:** \begin{pmatrix} 1 \\ 3 \end{pmatrix}

**Solution:**
**Step:** The standard matrix is $\begin{bmatrix} 6 & -2 \\ -9 & 3 \end{bmatrix}$. The second row is $-\tfrac32$ of the first, so the only equation is $6x - 2y = 0$, and $y = 3x$. With $x$ free, the kernel is $\{(x, 3x)\} = \{x(1, 3)\}$, so a basis is $\{(1, 3)\}$. Check: $T(1, 3) = (6 - 6,\ -9 + 9) = (0, 0)$.

---

## The nullity of a map
:: role=tutorial kp=kernel

The **nullity** of $T$ is the dimension of its kernel:

$$\operatorname{nullity}(T) = \dim \operatorname{Ker}(T) = \operatorname{nullity}(A).$$

It counts how many free directions the kernel has. To find it, row-reduce the standard matrix $A$ and **count the non-pivot columns**: each one is a free variable and adds one basis vector. A nullity of $0$ means the kernel is just $\{\mathbf{0}\}$.

---

## Example: the nullity of a map
:: role=example kp=kernel id=kernel-sec4

Find $\operatorname{nullity}(T)$ for $T(x, y, z) = (x + 2y + 3z,\ 2x + 5y + 4z,\ 3x + 7y + 7z)$.

**Step 1: the standard matrix.**

$$A = \begin{bmatrix} 1 & 2 & 3 \\ 2 & 5 & 4 \\ 3 & 7 & 7 \end{bmatrix}, \qquad \operatorname{nullity}(T) = \operatorname{nullity}(A) = \text{number of non-pivot columns of } A.$$

**Step 2: clear column 1.** $R_2 := R_2 - 2R_1$ gives $[0\ \ 1\ \ -2]$ and $R_3 := R_3 - 3R_1$ gives $[0\ \ 1\ \ -2]$.

**Step 3: clear column 2.** $R_3 := R_3 - R_2$ turns the third row into $[0\ \ 0\ \ 0]$:

$$A \sim \begin{bmatrix} 1 & 2 & 3 \\ 0 & 1 & -2 \\ 0 & 0 & 0 \end{bmatrix}.$$

**Step 4: count.** The pivots are in columns $1$ and $2$, so column $3$ is the only non-pivot column. There is one free variable, so $\operatorname{nullity}(T) = 1$.

**Step 5: a sanity check.** The kernel is a line through the origin in $\mathbb{R}^3$: $z$ is free, $y = 2z$ and $x = -2y - 3z = -7z$, giving $\{z(-7, 2, 1)\}$, which has dimension $1$.

---

:: role=check kp=kernel id=kernel-check-4a
? Find $\operatorname{nullity}(T)$ for $T(x, y) = (4x - 2y,\ -6x + 3y)$.

**Answer:** 1

**Solution:**
**Step:** The standard matrix is $\begin{bmatrix} 4 & -2 \\ -6 & 3 \end{bmatrix}$. Row $2$ is $-\tfrac32$ times row $1$, so $R_2 := R_2 + \tfrac32 R_1$ makes it zero and there is only one pivot, in column $1$. Column $2$ is the one non-pivot column, so $\operatorname{nullity}(T) = 1$.

---

:: role=check kp=kernel id=kernel-check-4b
? Find $\operatorname{nullity}(T)$ for $T(x, y, z) = (x + y + z,\ 2x + 2y + 2z,\ 3x + 3y + 3z)$.

**Answer:** 2

**Solution:**
**Step:** The standard matrix has every row a multiple of $[1\ \ 1\ \ 1]$, so after $R_2 := R_2 - 2R_1$ and $R_3 := R_3 - 3R_1$ it becomes $[1\ \ 1\ \ 1]$ over two zero rows. There is one pivot, in column $1$, so columns $2$ and $3$ are non-pivot columns and $\operatorname{nullity}(T) = 2$: the kernel is the plane $x + y + z = 0$.

---

# Lesson: recap
:: id=kernel-recap minutes=4 title="Recap: the kernel of a linear transformation"

## The kernel in one minute
:: role=tutorial kp=kernel

$\operatorname{Ker}(T) = \{\mathbf{u} : T(\mathbf{u}) = \mathbf{0}\}$, and it always contains $\mathbf{0}$. To test a vector, apply $T$ and look for the zero vector. To find an unknown entry $k$, apply $T$ to the vector with $k$ in it and set every output entry to $0$ (the equations should agree). To find the whole kernel, solve $A\mathbf{x} = \mathbf{0}$ for the standard matrix $A$, so $\operatorname{Ker}(T) = \operatorname{Null}(A)$, with one basis vector per free variable. The nullity is the number of non-pivot columns of $A$.

**Fresh example.** $T(x, y) = (x + 4y,\ 2x + 8y)$ has $A \sim \begin{bmatrix} 1 & 4 \\ 0 & 0 \end{bmatrix}$, one free variable $y$, so $\operatorname{Ker}(T) = \{y(-4, 1)\}$ and $\operatorname{nullity}(T) = 1$.

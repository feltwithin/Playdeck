---
topic: null-space
title: The null space of a matrix
order: 560
kps:
  - key: null-space
    title: "Testing whether a vector lies in the null space, finding an unknown that puts it there, and writing the whole null space with free variables"
    prerequisites: [matrix-times-vector/matrix-times-vector, gaussian-elimination-nxm/gaussian-nxm, subspaces/subspace]
---

# Lesson: full
:: id=null-space-lesson minutes=22 title="The null space of a matrix"

## Solutions of $A\mathbf{x} = \mathbf{0}$
:: role=tutorial kp=null-space

The column space asks which right-hand sides $\mathbf{b}$ can be reached. The **null space** asks a different question: which inputs $\mathbf{x}$ are sent to the zero vector? It is the set of all solutions of the homogeneous equation $A\mathbf{x} = \mathbf{0}$:

$$\operatorname{Null}(A) = \{\mathbf{x} \in \mathbb{R}^n : A\mathbf{x} = \mathbf{0}\}.$$

Three things to keep in mind:

- If $A$ is $m \times n$, the vector $\mathbf{x}$ has $n$ entries (one per **column**), so $\operatorname{Null}(A)$ lives in $\mathbb{R}^n$. The column space lived in $\mathbb{R}^m$.
- The zero vector is always in $\operatorname{Null}(A)$, because $A\mathbf{0} = \mathbf{0}$.
- It is a subspace: if $A\mathbf{u} = \mathbf{0}$ and $A\mathbf{v} = \mathbf{0}$, then $A(\mathbf{u} + \mathbf{v}) = \mathbf{0}$ and $A(c\mathbf{u}) = c\mathbf{0} = \mathbf{0}$.

To test whether a given vector $\mathbf{x}$ is in the null space, we do not need to solve anything: multiply $A\mathbf{x}$ and see whether every entry of the result is $0$.

---

## Example: which vectors are in the null space?
:: role=example kp=null-space id=null-space-sec1

Let $A = \begin{bmatrix} 4 & -2 \\ -6 & 3 \\ 2 & -1 \end{bmatrix}$ with $\mathbf{b}_1 = \begin{pmatrix} 1 \\ 2 \end{pmatrix}$, $\mathbf{b}_2 = \begin{pmatrix} 2 \\ 1 \end{pmatrix}$ and $\mathbf{b}_3 = \begin{pmatrix} -3 \\ -6 \end{pmatrix}$. Which of them lie in $\operatorname{Null}(A)$?

**Step 1: check the sizes.** $A$ has $2$ columns, so vectors of $\operatorname{Null}(A)$ have $2$ entries. All three vectors qualify.

**Step 2: multiply $A$ by each vector.** Row by row, a vector is in the null space only if all three entries are $0$.

$$A\mathbf{b}_1 = \begin{pmatrix} 4 - 4 \\ -6 + 6 \\ 2 - 2 \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \\ 0 \end{pmatrix}, \qquad A\mathbf{b}_2 = \begin{pmatrix} 8 - 2 \\ -12 + 3 \\ 4 - 1 \end{pmatrix} = \begin{pmatrix} 6 \\ -9 \\ 3 \end{pmatrix}, \qquad A\mathbf{b}_3 = \begin{pmatrix} -12 + 12 \\ 18 - 18 \\ -6 + 6 \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \\ 0 \end{pmatrix}.$$

**Step 3: conclude.** $\mathbf{b}_1$ and $\mathbf{b}_3$ are sent to $\mathbf{0}$, and $\mathbf{b}_2$ is not. So $\mathbf{b}_1$ and $\mathbf{b}_3$ lie in $\operatorname{Null}(A)$. (They are multiples of each other, $\mathbf{b}_3 = -3\mathbf{b}_1$, as they must be if they lie on one line of solutions.)

---

:: role=check kp=null-space id=null-space-check-1a
? Let $A = \begin{bmatrix} 3 & 1 & -2 \\ 1 & -1 & 2 \end{bmatrix}$, $\mathbf{c}_1 = \begin{pmatrix} 1 \\ 1 \\ 1 \end{pmatrix}$, $\mathbf{c}_2 = \begin{pmatrix} 0 \\ 2 \\ 1 \end{pmatrix}$ and $\mathbf{c}_3 = \begin{pmatrix} 2 \\ -4 \\ -1 \end{pmatrix}$. Which of these vectors lie in $\operatorname{Null}(A)$?

1. $\mathbf{c}_1$ only
2. $\mathbf{c}_2$ only
3. $\mathbf{c}_1$ and $\mathbf{c}_3$ only
4. $\mathbf{c}_2$ and $\mathbf{c}_3$ only
5. None

**Correct:** 2

**Solution:**
**Step:** $A$ is $2 \times 3$, so the vectors of the null space have $3$ entries, and all three given vectors have the right size. We compute $A\mathbf{c}$ for each and look for $\mathbf{0}$.
**Step:** $A\mathbf{c}_1 = (3 + 1 - 2,\ 1 - 1 + 2) = (2, 2) \neq \mathbf{0}$. $A\mathbf{c}_3 = (6 - 4 + 2,\ 2 + 4 - 2) = (4, 4) \neq \mathbf{0}$.
**Step:** $A\mathbf{c}_2 = (0 + 2 - 2,\ 0 - 2 + 2) = (0, 0)$, so $\mathbf{c}_2 \in \operatorname{Null}(A)$. Only $\mathbf{c}_2$ qualifies: option 2.

---

:: role=check kp=null-space id=null-space-check-1b
? Let $A = \begin{bmatrix} 1 & 2 \\ 3 & -1 \end{bmatrix}$, $\mathbf{c}_1 = \begin{pmatrix} 2 \\ 1 \end{pmatrix}$, $\mathbf{c}_2 = \begin{pmatrix} 1 \\ -3 \end{pmatrix}$ and $\mathbf{c}_3 = \begin{pmatrix} -1 \\ 2 \end{pmatrix}$. Which of these vectors lie in $\operatorname{Null}(A)$?

1. $\mathbf{c}_1$ only
2. $\mathbf{c}_2$ only
3. $\mathbf{c}_1$ and $\mathbf{c}_3$ only
4. $\mathbf{c}_3$ only
5. None

**Correct:** 5

**Solution:**
**Step:** A vector $\mathbf{c}$ is in $\operatorname{Null}(A)$ when $A\mathbf{c} = \mathbf{0}$, so we multiply each one.
**Step:** $A\mathbf{c}_1 = (2 + 2,\ 6 - 1) = (4, 5)$, and $A\mathbf{c}_2 = (1 - 6,\ 3 + 3) = (-5, 6)$, and $A\mathbf{c}_3 = (-1 + 4,\ -3 - 2) = (3, -5)$.
**Step:** None of the results is the zero vector, so no vector lies in the null space: option 5. (This is no accident: $\det A = -7 \neq 0$, so $A$ is invertible and $\mathbf{0}$ is its only solution of $A\mathbf{x} = \mathbf{0}$.)

---

## Finding an unknown entry that lies in the null space
:: role=tutorial kp=null-space

When a vector is given with an unknown entry, say $\mathbf{b} = (3, k, 2)$, and we want $k$ so that $\mathbf{b} \in \operatorname{Null}(A)$, we simply demand $A\mathbf{b} = \mathbf{0}$. Multiplying gives a vector whose entries contain $k$. Each entry must be $0$, so each entry becomes an equation in $k$.

If the problem is well posed, all the equations that contain $k$ give the **same** value. Some entries may not contain $k$ at all, and then they only need to be $0$ on their own, a good check on the arithmetic.

---

## Example: the unknown that places a vector in the null space
:: role=example kp=null-space id=null-space-sec2

Find $k$ such that $\mathbf{b} = \begin{pmatrix} 3 \\ k \\ 2 \end{pmatrix}$ lies in $\operatorname{Null}(A)$, where $A = \begin{bmatrix} 2 & -1 & -1 \\ 0 & 1 & -2 \\ 2 & 0 & -3 \end{bmatrix}$.

**Step 1: write $A\mathbf{b} = \mathbf{0}$.** Multiply row by row.

$$A\mathbf{b} = \begin{pmatrix} 2(3) - k - 2 \\ 0 + k - 4 \\ 2(3) + 0 - 6 \end{pmatrix} = \begin{pmatrix} 4 - k \\ k - 4 \\ 0 \end{pmatrix}.$$

**Step 2: demand zero in each entry.** The first entry gives $4 - k = 0$, so $k = 4$. The second gives $k - 4 = 0$, so $k = 4$ again. The third entry is already $0$ and does not involve $k$.

**Step 3: conclude.** $k = 4$. The equations agree, which confirms the answer.

---

:: role=check kp=null-space id=null-space-check-2a
? Find $k$ such that $\mathbf{b} = \begin{pmatrix} k \\ 3 \end{pmatrix}$ lies in $\operatorname{Null}(A)$, where $A = \begin{bmatrix} 1 & -2 \\ -3 & 6 \\ 2 & -4 \end{bmatrix}$.

**Answer:** 6

**Solution:**
**Step:** We need $A\mathbf{b} = \mathbf{0}$. Multiplying row by row gives $(k - 6,\ -3k + 18,\ 2k - 12)$.
**Step:** The first entry gives $k - 6 = 0$, so $k = 6$. The second gives $-3k = -18$, so $k = 6$. The third gives $2k = 12$, so $k = 6$.
**Step:** All three equations agree, so $k = 6$.

---

:: role=check kp=null-space id=null-space-check-2b
? Find $k$ such that $\mathbf{b} = \begin{pmatrix} k \\ 3 \\ 1 \end{pmatrix}$ lies in $\operatorname{Null}(A)$, where $A = \begin{bmatrix} 0 & 2 & -6 \\ -1 & 1 & -2 \end{bmatrix}$.

**Answer:** 1

**Solution:**
**Step:** The condition is $A\mathbf{b} = \mathbf{0}$. The first row gives $0 \cdot k + 2(3) - 6(1) = 0$. That entry does not contain $k$, and it is $0$, as it should be.
**Step:** The second row gives $-k + 3 - 2 = 1 - k$.
**Step:** Setting $1 - k = 0$ gives $k = 1$.

---

## The whole null space, with free variables
:: role=tutorial kp=null-space

To list **every** vector of $\operatorname{Null}(A)$ we solve $A\mathbf{x} = \mathbf{0}$. The right-hand side is all zeros, and row operations never change a column of zeros, so we only need to row-reduce $A$ itself.

1. Row-reduce $A$ to echelon form and read the system.
2. Variables in pivot columns are **basic**. Variables in the other columns are **free**: they can be anything. Name each free variable with a letter, such as $s$ and $t$.
3. Solve each basic variable in terms of the free ones.
4. Write the general solution as a vector. The result, with $s, t$ ranging over $\mathbb{R}$, is the whole null space.

If there are no free variables, the only solution is $\mathbf{x} = \mathbf{0}$, and $\operatorname{Null}(A) = \{\mathbf{0}\}$.

---

## Example: a null space with a free variable
:: role=example kp=null-space id=null-space-sec3

Find $\operatorname{Null}(A)$ for $A = \begin{bmatrix} 1 & 1 & 2 \\ 2 & 3 & 5 \\ 1 & 2 & 3 \end{bmatrix}$.

**Step 1: row-reduce $A$.** $R_2 := R_2 - 2R_1$ gives $[0\ \ 1\ \ 1]$ and $R_3 := R_3 - R_1$ gives $[0\ \ 1\ \ 1]$. Then $R_3 := R_3 - R_2$ makes row 3 all zeros. Finally $R_1 := R_1 - R_2$ gives $[1\ \ 0\ \ 1]$.

**Step 2: read the system.** $x_1 + x_3 = 0$ and $x_2 + x_3 = 0$. The pivots are in columns $1$ and $2$, so $x_1$ and $x_2$ are basic, and $x_3$ is free.

**Step 3: solve.** Let $x_3 = t$. Then $x_1 = -t$ and $x_2 = -t$.

**Step 4: write the set.**

$$\operatorname{Null}(A) = \left\{ \begin{pmatrix} -t \\ -t \\ t \end{pmatrix} : t \in \mathbb{R} \right\}.$$

It is a line through the origin with direction $(-1, -1, 1)$. Check: $A(-1, -1, 1) = (-1 - 1 + 2,\ -2 - 3 + 5,\ -1 - 2 + 3) = (0, 0, 0)$ ✓.

---

:: role=check kp=null-space id=null-space-check-3a
? Let $A = \begin{bmatrix} 1 & -2 & 3 \\ -2 & 4 & -6 \\ 3 & -6 & 9 \end{bmatrix}$. Every vector of $\operatorname{Null}(A)$ has the form $(x_1, s, t)$ with $x_2 = s$ and $x_3 = t$ free. Find $x_1$ in terms of $s$ and $t$.

**Input:** $x_1 =$
**Answer:** 2s-3t

**Solution:**
**Step:** Rows 2 and 3 are multiples of row 1 ($-2$ times and $3$ times), so row reduction leaves one nonzero row $[1\ \ -2\ \ 3]$ and two zero rows. The only equation is $x_1 - 2x_2 + 3x_3 = 0$.
**Step:** The pivot is in column $1$, so $x_1$ is basic and $x_2, x_3$ are free. With $x_2 = s$ and $x_3 = t$, the equation says $x_1 = 2s - 3t$.
**Step:** So $\operatorname{Null}(A) = \{(2s - 3t,\ s,\ t) : s, t \in \mathbb{R}\}$, a plane. Check with $s = 1$, $t = 0$: $(2, 1, 0)$ gives $2 - 2 + 0 = 0$ ✓.

---

:: role=check kp=null-space id=null-space-check-3b
? Let $A = \begin{bmatrix} 1 & 0 & -2 \\ 0 & 1 & 3 \\ 1 & 1 & 1 \end{bmatrix}$. Every vector of $\operatorname{Null}(A)$ has the form $(x_1, x_2, t)$ with $x_3 = t$ free. Find $x_1$ and $x_2$ in terms of $t$.

**Input:** $x_1 =$
**Answer:** 2t
**Input:** $x_2 =$
**Answer:** -3t

**Solution:**
**Step:** Row-reduce: $R_3 := R_3 - R_1$ gives $[0\ \ 1\ \ 3]$, and then $R_3 := R_3 - R_2$ gives $[0\ \ 0\ \ 0]$. The echelon form has pivots in columns $1$ and $2$, so $x_3$ is free.
**Step:** The two nonzero rows say $x_1 - 2x_3 = 0$ and $x_2 + 3x_3 = 0$. With $x_3 = t$: $x_1 = 2t$ and $x_2 = -3t$.
**Step:** So $\operatorname{Null}(A) = \{(2t,\ -3t,\ t) : t \in \mathbb{R}\}$, a line. Check the original third row: $2t - 3t + t = 0$ ✓.

---

## When the null space is just the zero vector
:: role=tutorial kp=null-space

The opposite case is a matrix with a pivot in **every column**. Then every variable is basic, nothing is free, and back-substitution forces each unknown to be $0$. The null space is $\{\mathbf{0}\}$. A square matrix has this property exactly when it is invertible, which is why $A\mathbf{x} = \mathbf{0}$ forces $\mathbf{x} = \mathbf{0}$ in that case.

---

## Example: only the zero vector
:: role=example kp=null-space id=null-space-sec4

Find $\operatorname{Null}(A)$ for $A = \begin{bmatrix} 2 & 5 \\ 1 & 3 \end{bmatrix}$.

**Step 1: row-reduce.** Swap the rows so the pivot is $1$: $\begin{bmatrix} 1 & 3 \\ 2 & 5 \end{bmatrix}$. Then $R_2 := R_2 - 2R_1$ gives $[0\ \ -1]$.

**Step 2: read the system.** $x_1 + 3x_2 = 0$ and $-x_2 = 0$. There is a pivot in each column, so no free variable.

**Step 3: solve.** The second equation gives $x_2 = 0$, and the first gives $x_1 = 0$.

**Step 4: conclude.** $\operatorname{Null}(A) = \{\mathbf{0}\}$.

---

:: role=check kp=null-space id=null-space-check-4a
? Let $A = \begin{bmatrix} 1 & 2 \\ 3 & 7 \\ 2 & 5 \end{bmatrix}$. What is $\operatorname{Null}(A)$?

1. $\{\mathbf{0}\}$
2. $\left\{ \begin{pmatrix} -2s \\ s \end{pmatrix} : s \in \mathbb{R} \right\}$
3. $\left\{ \begin{pmatrix} s \\ 2s \end{pmatrix} : s \in \mathbb{R} \right\}$
4. $\left\{ \begin{pmatrix} 2s \\ s \end{pmatrix} : s \in \mathbb{R} \right\}$
5. All of $\mathbb{R}^2$

**Correct:** 1

**Solution:**
**Step:** $A$ is $3 \times 2$, so $\operatorname{Null}(A)$ lives in $\mathbb{R}^2$. Row-reduce: $R_2 := R_2 - 3R_1$ gives $[0\ \ 1]$ and $R_3 := R_3 - 2R_1$ gives $[0\ \ 1]$.
**Step:** Then $R_3 := R_3 - R_2$ makes row 3 zero. The echelon form has a pivot in each of the two columns, so there is no free variable.
**Step:** The system is $x_1 + 2x_2 = 0$ and $x_2 = 0$, which gives $x_2 = 0$ and $x_1 = 0$. So $\operatorname{Null}(A) = \{\mathbf{0}\}$: option 1. Options 2, 3 and 4 are lines, and a line would need a free variable. Option 5 would need $A$ to be the zero matrix.

---

:: role=check kp=null-space id=null-space-check-4b
? Let $A = \begin{bmatrix} 1 & -1 \\ 2 & -2 \end{bmatrix}$. What is $\operatorname{Null}(A)$?

1. $\{\mathbf{0}\}$
2. $\left\{ \begin{pmatrix} s \\ -s \end{pmatrix} : s \in \mathbb{R} \right\}$
3. $\left\{ \begin{pmatrix} s \\ s \end{pmatrix} : s \in \mathbb{R} \right\}$
4. $\left\{ \begin{pmatrix} s \\ 2s \end{pmatrix} : s \in \mathbb{R} \right\}$
5. All of $\mathbb{R}^2$

**Correct:** 3

**Solution:**
**Step:** Row 2 is twice row 1, so $R_2 := R_2 - 2R_1$ makes row 2 all zeros. The echelon form is $[1\ \ -1]$ with one zero row.
**Step:** There is a pivot only in column $1$, so $x_2$ is free. The single equation is $x_1 - x_2 = 0$, so $x_1 = x_2$.
**Step:** With $x_2 = s$ we get $(s, s)$, option 3. Check: $A(1, 1) = (1 - 1,\ 2 - 2) = (0, 0)$ ✓. Option 2 comes from the sign slip $x_1 + x_2 = 0$, and option 4 from mixing up which row gives the equation.

---

# Lesson: recap
:: id=null-space-recap minutes=5 title="Recap: the null space"

## The null space in one minute
:: role=tutorial kp=null-space

$\operatorname{Null}(A)$ is the set of solutions of $A\mathbf{x} = \mathbf{0}$. For an $m \times n$ matrix it is a subspace of $\mathbb{R}^n$ and always contains $\mathbf{0}$. To test a vector, multiply: it is in the null space exactly when $A\mathbf{x} = \mathbf{0}$. With an unknown $k$ in the vector, every entry of $A\mathbf{x}$ must be $0$, and all the equations give the same $k$. To find the whole null space, row-reduce $A$, call the free variables $s, t, \dots$, solve the basic ones in terms of them, and write the general solution as a vector. No free variables means $\operatorname{Null}(A) = \{\mathbf{0}\}$.

**Fresh example.** $A = \begin{bmatrix} 1 & 4 \end{bmatrix}$ has one equation $x_1 + 4x_2 = 0$, with $x_2 = s$ free and $x_1 = -4s$. So $\operatorname{Null}(A) = \{(-4s, s) : s \in \mathbb{R}\}$.

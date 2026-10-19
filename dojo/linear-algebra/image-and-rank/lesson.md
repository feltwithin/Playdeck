---
topic: image-and-rank
title: The image and rank of a linear transformation
order: 750
kps:
  - key: image
    title: "The image of a linear map: finding an unknown entry, testing and solving T(x) = b, and the rank of the map"
    prerequisites: [standard-matrix/standard-matrix, column-space/column-space, rank/rank, systems-as-matrix-equations/system-as-matrix-equation]
---

# Lesson: full
:: id=image-and-rank-lesson minutes=22 title="The image and rank of a linear transformation"

## What the image is
:: role=tutorial kp=image

The kernel collects the inputs that $T$ sends to $\mathbf{0}$. The **image** (also called the **range**) asks the opposite question about outputs: which vectors does $T$ actually produce?

$$\operatorname{Im}(T) = \{\mathbf{b} : T(\mathbf{u}) = \mathbf{b} \text{ for at least one } \mathbf{u}\}.$$

So a vector $\mathbf{b}$ is in the image when some input hits it. The zero vector is always in the image, because $T(\mathbf{0}) = \mathbf{0}$.

For example, take $S(x, y) = (2x + 4y,\ 3x + 6y)$. The vector $\mathbf{b} = (6, 9)$ is in the image, because the input $\mathbf{u} = (1, 1)$ gives $S(1, 1) = (6, 9)$. The vector $(1, 0)$ is not in the image: every output has second entry $\tfrac32$ times its first entry, which $(1, 0)$ does not.

---

## Example: an unknown entry in the image
:: role=example kp=image id=image-and-rank-sec1

Let $T(x, y) = (x + y,\ x - y,\ 2x + 3y)$. Find $k$ so that $\mathbf{v} = (5, 1, k)$ belongs to $\operatorname{Im}(T)$.

**Step 1: the condition.** $\mathbf{v}$ is in the image exactly when some input $(x, y)$ satisfies $T(x, y) = \mathbf{v}$. So we set the three output entries equal to the entries of $\mathbf{v}$:

$$x + y = 5, \qquad x - y = 1, \qquad 2x + 3y = k.$$

**Step 2: use the equations with no unknown $k$.** The first two equations involve only $x$ and $y$. Adding them gives $2x = 6$, so $x = 3$. Then $y = 5 - 3 = 2$.

**Step 3: the third equation gives $k$.** The input is forced to be $(3, 2)$, so $k = 2\cdot 3 + 3\cdot 2 = 12$.

**Step 4: check.** $T(3, 2) = (5, 1, 12)$, which is $\mathbf{v}$ with $k = 12$. For any other value of $k$ no input would work, because the first two equations leave only one possible input.

---

:: role=check kp=image id=image-and-rank-check-1a
? Let $T(x, y) = (2x + y,\ x - y,\ 3x + 4y)$. Find $k$ such that $\mathbf{v} = (7, -1, k)$ belongs to $\operatorname{Im}(T)$.

**Answer:** 18

**Solution:**
**Step:** We need $(x, y)$ with $2x + y = 7$ and $x - y = -1$ and $3x + 4y = k$. Adding the first two gives $3x = 6$, so $x = 2$ and $y = 3$. The third entry is then $k = 3\cdot 2 + 4\cdot 3 = 18$. Check: $T(2, 3) = (7, -1, 18)$.

---

:: role=check kp=image id=image-and-rank-check-1b
? The map $T$ has standard matrix $\begin{bmatrix} 1 & 2 & 0 \\ 3 & -1 & 0 \\ -2 & 4 & 0 \end{bmatrix}$. Find $k$ such that $\mathbf{v} = (5, 1, k)$ belongs to $\operatorname{Im}(T)$.

**Answer:** 6

**Solution:**
**Step:** For an input $(x, y, z)$ the output is $(x + 2y,\ 3x - y,\ -2x + 4y)$, and $z$ plays no role. Solve $x + 2y = 5$ and $3x - y = 1$: from the second, $y = 3x - 1$, so $x + 6x - 2 = 5$ and $x = 1$, $y = 2$. Then $k = -2\cdot 1 + 4\cdot 2 = 6$. Check: $T(1, 2, 0) = (5, 1, 6)$.

---

## Testing a vector against the image
:: role=tutorial kp=image

The output $T(\mathbf{u})$ is a combination of the columns of the standard matrix $A$, with the entries of $\mathbf{u}$ as the weights. So the image is exactly the column space:

$$\operatorname{Im}(T) = \operatorname{Col}(A) = \operatorname{Span}\{\text{columns of } A\}.$$

To decide whether $\mathbf{b}$ is in the image, ask whether $A\mathbf{x} = \mathbf{b}$ is **consistent**. Row-reduce the augmented matrix $[A \mid \mathbf{b}]$. If a row becomes $[0\ \ 0\ \ \cdots\ \ 0 \mid c]$ with $c \neq 0$, the system has no solution and $\mathbf{b}$ is not in the image. Otherwise it is, and back-substitution gives an input $\mathbf{x}$ that maps to $\mathbf{b}$.

---

## Example: is $\mathbf{b}$ in the image, and which input reaches it?
:: role=example kp=image id=image-and-rank-sec2

The standard matrix of $T$ and a vector $\mathbf{b}$ are

$$A = \begin{bmatrix} 1 & -1 & 2 \\ 2 & -1 & 5 \\ 3 & -2 & 7 \end{bmatrix}, \qquad \mathbf{b} = \begin{bmatrix} 1 \\ 4 \\ 5 \end{bmatrix}.$$

Decide whether $\mathbf{b} \in \operatorname{Im}(T)$, and if so find an $\mathbf{x}$ with $T(\mathbf{x}) = \mathbf{b}$.

**Step 1: set up the test.** Since $\operatorname{Im}(T) = \operatorname{Col}(A)$, we ask whether $A\mathbf{x} = \mathbf{b}$ is consistent, and row-reduce $[A \mid \mathbf{b}]$.

**Step 2: clear column 1.** $R_2 := R_2 - 2R_1$ and $R_3 := R_3 - 3R_1$ give

$$\left[\begin{array}{ccc|c} 1 & -1 & 2 & 1 \\ 0 & 1 & 1 & 2 \\ 0 & 1 & 1 & 2 \end{array}\right].$$

**Step 3: clear column 2.** $R_3 := R_3 - R_2$ gives the last row $[0\ \ 0\ \ 0 \mid 0]$. A zero row with a zero on the right is harmless, so the system is **consistent** and $\mathbf{b}$ is in the image.

**Step 4: find an input.** The pivots are in columns $1$ and $2$, so $x_3$ is free. The second row gives $x_2 = 2 - x_3$, and the first gives $x_1 = 1 + x_2 - 2x_3 = 3 - 3x_3$. Choosing $x_3 = 0$ gives $\mathbf{x} = (3, 2, 0)$.

**Step 5: check, and what would have failed.** $A(3, 2, 0) = (3 - 2,\ 6 - 2,\ 9 - 4) = (1, 4, 5) = \mathbf{b}$. Had the right-hand side been $(1, 4, 6)$ instead, the last row would have become $[0\ \ 0\ \ 0 \mid 1]$, which says $0 = 1$, so that vector would not be in the image.

---

:: role=check kp=image id=image-and-rank-check-2a
? The standard matrix of $T$ and a vector $\mathbf{b}$ are $A = \begin{bmatrix} 1 & 2 & 0 \\ 0 & 1 & 1 \\ 2 & 0 & 1 \end{bmatrix}$ and $\mathbf{b} = (5, 1, 1)$. There is exactly one $\mathbf{x}$ with $T(\mathbf{x}) = \mathbf{b}$. Find $x_1 - x_3$.

**Answer:** 2

**Solution:**
**Step:** Solve $A\mathbf{x} = \mathbf{b}$. From row $2$, $x_2 = 1 - x_3$. Row $3$ gives $x_3 = 1 - 2x_1$. Row $1$ gives $x_1 + 2x_2 = 5$, so $x_1 + 2 - 2x_3 = 5$, and with $x_3 = 1 - 2x_1$ this is $x_1 + 2 - 2 + 4x_1 = 5$, so $x_1 = 1$. Then $x_3 = -1$ and $x_2 = 2$, and $x_1 - x_3 = 1 - (-1) = 2$. Check: $A(1, 2, -1) = (5, 1, 1)$.

---

:: role=check kp=image id=image-and-rank-check-2b
? The standard matrix of $T$ and a vector $\mathbf{b}$ are $A = \begin{bmatrix} 3 & 1 & -2 \\ 0 & 2 & 1 \\ 1 & -1 & 4 \end{bmatrix}$ and $\mathbf{b} = (-5, -1, 15)$. There is exactly one $\mathbf{x}$ with $T(\mathbf{x}) = \mathbf{b}$. Find $x_1 + x_2$.

**Answer:** -1

**Solution:**
**Step:** Solve $A\mathbf{x} = \mathbf{b}$ by elimination. Row $2$ gives $x_3 = -1 - 2x_2$. Row $3$ gives $x_1 = 15 + x_2 - 4x_3 = 15 + x_2 + 4 + 8x_2 = 19 + 9x_2$. Row $1$ then reads $3(19 + 9x_2) + x_2 - 2(-1 - 2x_2) = -5$, which is $57 + 27x_2 + x_2 + 2 + 4x_2 = -5$, so $32x_2 = -64$ and $x_2 = -2$. Then $x_1 = 19 - 18 = 1$ and $x_3 = 3$, and $x_1 + x_2 = -1$. Check: $A(1, -2, 3) = (3 - 2 - 6,\ -4 + 3,\ 1 + 2 + 12) = (-5, -1, 15)$.

---

## The rank of a map
:: role=tutorial kp=image

The **rank** of $T$ is the dimension of its image:

$$\operatorname{rank}(T) = \dim \operatorname{Im}(T) = \dim\operatorname{Col}(A) = \operatorname{rank}(A).$$

It counts how many independent directions the outputs fill. To compute it, row-reduce the standard matrix $A$ and **count the pivots**. A zero row (or a zero output entry) cannot add a pivot, so a map with fewer than $n$ useful rows has rank below $n$.

---

## Example: the rank of a map
:: role=example kp=image id=image-and-rank-sec3

Find $\operatorname{rank}(T)$ when the standard matrix of $T$ is

$$A = \begin{bmatrix} 1 & 2 & 3 & 0 \\ 2 & 4 & 7 & 1 \\ 3 & 6 & 10 & 1 \\ 0 & 0 & 0 & 0 \end{bmatrix}.$$

**Step 1: the rule.** $\operatorname{rank}(T) = \operatorname{rank}(A)$ = the number of pivots in an echelon form of $A$.

**Step 2: clear column 1.** $R_2 := R_2 - 2R_1$ gives $[0\ \ 0\ \ 1\ \ 1]$, and $R_3 := R_3 - 3R_1$ gives $[0\ \ 0\ \ 1\ \ 1]$. The fourth row is already zero.

**Step 3: clear the next pivot column.** The next pivot is the $1$ in column $3$ of row $2$. $R_3 := R_3 - R_2$ gives a zero row:

$$A \sim \begin{bmatrix} 1 & 2 & 3 & 0 \\ 0 & 0 & 1 & 1 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{bmatrix}.$$

**Step 4: count.** The pivots are in columns $1$ and $3$, so $\operatorname{rank}(T) = 2$. The image is a plane inside $\mathbb{R}^4$.

---

:: role=check kp=image id=image-and-rank-check-3a
? Find $\operatorname{rank}(T)$ for $T(x, y, z) = (x + y,\ y + z,\ x - z)$.

**Answer:** 2

**Solution:**
**Step:** The standard matrix is $\begin{bmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \\ 1 & 0 & -1 \end{bmatrix}$. $R_3 := R_3 - R_1$ gives $[0\ \ -1\ \ -1]$, and $R_3 := R_3 + R_2$ gives a zero row. Two pivots remain, so $\operatorname{rank}(T) = 2$.

---

:: role=check kp=image id=image-and-rank-check-3b
? The standard matrix of $T$ is $\begin{bmatrix} 2 & -4 & 6 \\ -1 & 2 & -3 \\ 3 & -6 & 9 \end{bmatrix}$. Find $\operatorname{rank}(T)$.

**Answer:** 1

**Solution:**
**Step:** Every row is a multiple of $[1\ \ -2\ \ 3]$: row $1$ is $2$ times it, row $2$ is $-1$ times it, row $3$ is $3$ times it. Row reduction leaves one non-zero row and two zero rows, so there is one pivot and $\operatorname{rank}(T) = 1$. The image is a line.

---

# Lesson: recap
:: id=image-and-rank-recap minutes=4 title="Recap: the image and rank of a linear transformation"

## The image in one minute
:: role=tutorial kp=image

$\operatorname{Im}(T) = \{\mathbf{b} : T(\mathbf{u}) = \mathbf{b}\text{ for some }\mathbf{u}\}$, and it equals $\operatorname{Col}(A)$ for the standard matrix $A$. To find an unknown entry $k$ of $\mathbf{v}$, solve the equations that do not contain $k$ for the input, then read off $k$. To test $\mathbf{b}$, row-reduce $[A \mid \mathbf{b}]$: a row $[0\ \cdots\ 0 \mid c]$ with $c \neq 0$ means $\mathbf{b}$ is **not** in the image, otherwise back-substitute to find an input. The rank of $T$ is the number of pivots of $A$, the dimension of the image.

**Fresh example.** $T(x, y) = (x, 2x, y)$ has $\operatorname{Im}(T) = \{(a, 2a, c)\}$, so $(1, 2, 7)$ is in the image and $(1, 3, 7)$ is not. Its matrix has two pivots, so $\operatorname{rank}(T) = 2$.

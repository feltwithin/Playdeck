## Welcome

We can use matrices to solve systems of linear equations. In the first lesson of this two-part series, we built the **augmented matrix**, recognized **row echelon form**, and solved systems by **back substitution**. In this lesson we will transform matrices into row echelon form ourselves.

In this TakeAway you will learn to:

- apply **elementary row operations** and **elementary column operations**,
- create zeros below a pivot,
- use **Gaussian elimination** to reduce an augmented matrix to row echelon form,
- solve systems by Gaussian elimination and back substitution,
- describe systems with **infinitely many solutions** or **no solution**.

Read each card, then test yourself on the checks. After you submit an answer, the explanation appears.

---

## Elementary Row Operations

Suppose we are given a system and its augmented matrix:

$$
\left\{
\begin{array}{l}
x_1 + 3x_2 - x_3 = 0 \\
2x_1 - x_2 + 4x_3 = -2 \\
5x_1 + x_2 + x_3 = 1
\end{array}
\right.
\qquad
M =
\left[
\begin{array}{ccc|c}
1 & 3 & -1 & 0 \\
2 & -1 & 4 & -2 \\
5 & 1 & 1 & 1
\end{array}
\right]
$$

We can apply operations to the augmented matrix that do not change the set of solutions of the system. These are called **elementary row operations.** After applying an elementary row operation, the new system has the same solutions as the old one.

There are three types:

- switching any two rows: $R_i \leftrightarrow R_j$
- multiplying (each element of) a row by a nonzero number: $R_i := kR_i, \qquad k \neq 0$
- adding a multiple of one row to another row: $R_j := R_j + kR_i, \qquad j \neq i$

The symbol $:=$ is the **assignment operator**: $R_1 := 2R_1$ means "create a new row 1 by taking the old row 1 and multiplying it by $2.$"

For example:

$$
M \sim
\left[
\begin{array}{ccc|c}
{\color{red}2} & {\color{red}6} & {\color{red}-2} & {\color{red}0} \\
2 & -1 & 4 & -2 \\
5 & 1 & 1 & 1
\end{array}
\right]
\qquad R_1 := 2R_1
$$

We use the similarity symbol $\sim$ to indicate that one matrix is transformed into another using elementary row operations.

---

## Check: Elementary Row Operations

? Consider the matrix $M,$ given by

$$
M =
\begin{bmatrix}
-1 & 2 & 4 \\
8 & 3 & 1 \\
3 & -1 & 9
\end{bmatrix}.
$$

What matrix results from carrying out the row operation $R_3 := R_3 + 3R_1$ on $M?$

1. $\begin{bmatrix} -1 & 2 & 4 \\ 8 & 3 & 1 \\ 0 & 5 & 21 \end{bmatrix}$
2. $\begin{bmatrix} -1 & 2 & 4 \\ 8 & 3 & 1 \\ 3 & -1 & 9 \end{bmatrix}$
3. $\begin{bmatrix} 3 & -1 & 9 \\ 8 & 3 & 1 \\ -1 & 2 & 4 \end{bmatrix}$
4. $\begin{bmatrix} -3 & 1 & -9 \\ 8 & 3 & 1 \\ -1 & 2 & 4 \end{bmatrix}$
5. $\begin{bmatrix} -1 & 2 & 4 \\ 8 & 3 & 1 \\ 0 & -1 & 9 \end{bmatrix}$

**Correct:** 1
**Explain:** Add $3$ times row 1 to row 3: $3 + 3(-1) = 0,$ $-1 + 3(2) = 5,$ and $9 + 3(4) = 21.$ Rows 1 and 2 are unchanged.

---

## Check: Elementary Row Operations

? Consider the matrix $A,$ given by

$$
A =
\begin{bmatrix}
0 & 8 & 1 \\
3 & 3 & 6 \\
4 & -1 & 3
\end{bmatrix}.
$$

What matrix results from carrying out the row operation $R_1 \leftrightarrow R_2$ on $A?$

1. $\begin{bmatrix} 3 & 3 & 6 \\ 4 & -1 & 3 \\ 0 & 8 & 1 \end{bmatrix}$
2. $\begin{bmatrix} 4 & -1 & 3 \\ 3 & 3 & 6 \\ 0 & 8 & 1 \end{bmatrix}$
3. $\begin{bmatrix} 3 & 3 & 6 \\ 0 & 8 & 1 \\ 4 & -1 & 3 \end{bmatrix}$
4. $\begin{bmatrix} 4 & -1 & 3 \\ 0 & 8 & 1 \\ 3 & 3 & 6 \end{bmatrix}$
5. $\begin{bmatrix} 0 & 8 & 1 \\ 3 & 3 & 6 \\ 4 & -1 & 3 \end{bmatrix}$

**Correct:** 3
**Explain:** The operation $R_1 \leftrightarrow R_2$ swaps the first and second rows. The third row stays where it is, so the result is $\begin{bmatrix} 3 & 3 & 6 \\ 0 & 8 & 1 \\ 4 & -1 & 3 \end{bmatrix}.$

---

## Swapping Rows

Consider the augmented matrix

$$
A =
\left[
\begin{array}{ccc|c}
-1 & 5 & 4 & 1 \\
1 & 0 & 5 & 2 \\
3 & 7 & 1 & 9
\end{array}
\right].
$$

The operation $R_1 \leftrightarrow R_2$ swaps the first and second rows:

$$
A \sim
\left[
\begin{array}{ccc|c}
{\color{blue}1} & {\color{blue}0} & {\color{blue}5} & {\color{blue}2} \\
{\color{red}-1} & {\color{red}5} & {\color{red}4} & {\color{red}1} \\
3 & 7 & 1 & 9
\end{array}
\right]
$$

Swapping two rows just reorders the equations, so the solution set does not change.

---

## Check: Swapping Rows

? Consider the augmented matrix $M,$ given by

$$
M =
\left[
\begin{array}{ccc|c}
1 & 3 & 9 & 1 \\
5 & -1 & 2 & 1 \\
5 & 2 & -1 & 1
\end{array}
\right].
$$

What matrix results from carrying out the row operation $R_2 := R_2 + (-1)R_3$ on $M?$

1. $\left[\begin{array}{ccc|c} 1 & 3 & 9 & 1 \\ 5 & 2 & -1 & 1 \\ 0 & -3 & 3 & 0 \end{array}\right]$
2. $\left[\begin{array}{ccc|c} 1 & 3 & 9 & 1 \\ 5 & -1 & 2 & 1 \\ 5 & 2 & -1 & 1 \end{array}\right]$
3. $\left[\begin{array}{ccc|c} 0 & -3 & 3 & 0 \\ 5 & 2 & -1 & 1 \\ 1 & 3 & 9 & 1 \end{array}\right]$
4. $\left[\begin{array}{ccc|c} 5 & 2 & -1 & 1 \\ 5 & -1 & 2 & 1 \\ 1 & 3 & 9 & 1 \end{array}\right]$
5. $\left[\begin{array}{ccc|c} 1 & 3 & 9 & 1 \\ 0 & -3 & 3 & 0 \\ 5 & 2 & -1 & 1 \end{array}\right]$

**Correct:** 5
**Explain:** Subtract row 3 from row 2: $(5-5, -1-2, 2-(-1), 1-1) = (0, -3, 3, 0).$ Rows 1 and 3 are unchanged.

---

## Check: Swapping Rows

? Consider the augmented matrix $A,$ given by

$$
A =
\left[
\begin{array}{cc|c}
1 & 2 & 3 \\
3 & 4 & 5 \\
4 & 6 & 7
\end{array}
\right].
$$

What matrix results from carrying out the row operation $R_1 := 2R_1$ on $A?$

1. $\left[\begin{array}{cc|c} 2 & 2 & 3 \\ 6 & 4 & 5 \\ 8 & 6 & 7 \end{array}\right]$
2. $\left[\begin{array}{cc|c} 2 & 4 & 6 \\ 3 & 4 & 5 \\ 4 & 6 & 7 \end{array}\right]$
3. $\left[\begin{array}{cc|c} 2 & 2 & 3 \\ 3 & 4 & 5 \\ 4 & 6 & 7 \end{array}\right]$
4. $\left[\begin{array}{cc|c} 1 & 4 & 6 \\ 1 & 12 & 15 \\ 1 & 24 & 28 \end{array}\right]$
5. $\left[\begin{array}{cc|c} 1 & 4 & 6 \\ 6 & 8 & 10 \\ 8 & 12 & 14 \end{array}\right]$

**Correct:** 2
**Explain:** Multiply every entry of row 1 by $2$: the first row becomes $(2, 4 \mid 6).$ The other rows are unchanged.

---

## Finding the Operation

Which elementary row operation could transform $A$ into $B,$ where

$$
A =
\begin{bmatrix}
-4 & -2 & 4 \\
4 & 1 & 2 \\
1 & 2 & 3
\end{bmatrix},
\qquad
B =
\begin{bmatrix}
-4 & -2 & 4 \\
0 & -1 & 6 \\
1 & 2 & 3
\end{bmatrix}?
$$

The first and third rows are the same in both matrices, so only row 2 changed. Adding $1$ times row 1 to row 2 gives

$$
(4 + (-4), \ 1 + (-2), \ 2 + 4) = (0, -1, 6).
$$

So the operation could be

$$
R_2 := R_2 + 1 \cdot R_1
\qquad \text{or simply} \qquad
R_2 := R_2 + R_1.
$$

---

## Check: Finding the Operation

? Which of the following elementary row operations transforms the matrix $X$ into the matrix $Y$, where

$$
X =
\begin{bmatrix}
7 & 3 & 2 \\
4 & 5 & 2 \\
9 & 3 & 5
\end{bmatrix},
\quad
Y =
\begin{bmatrix}
9 & 3 & 5 \\
4 & 5 & 2 \\
7 & 3 & 2
\end{bmatrix}?
$$

1. $R_1 \leftrightarrow R_3$
2. $R_3 := R_3 + (-3)R_1$
3. $R_1 \leftrightarrow R_2$
4. $R_3 := \frac 1 3 R_3$
5. $R_2 := R_2 + 3R_1$

**Correct:** 1
**Explain:** The first and third rows trade places while the middle row stays fixed. That is exactly the swap $R_1 \leftrightarrow R_3.$

---

## Check: Finding the Operation

? Which of the following elementary row operations transforms the matrix $A$ into the matrix $B$, where

$$
A =
\begin{bmatrix}
1 & 2 & 4 \\
4 & 1 & 2 \\
0 & -7 & -14
\end{bmatrix},
\qquad
B =
\begin{bmatrix}
1 & 2 & 4 \\
1 & -5 & -10 \\
0 & -7 & -14
\end{bmatrix}?
$$

1. $R_1 \leftrightarrow R_2$
2. $R_1 := R_1 + \frac{1}{4}R_2$
3. $R_2 := R_2 + (-3)R_1$
4. $R_2 := R_2 + R_3$
5. $R_2 := \frac{1}{4}R_2$

**Correct:** 3
**Explain:** Only row 2 changed. Row 1 has a $1$ in the first column, so subtract $3$ times row 1 from row 2: $(4-3, 1-6, 2-12) = (1, -5, -10).$

---

## Creating Zeros

Given

$$
A =
\begin{bmatrix}
3 & 1 & -2 \\
-1 & 5 & 6 \\
0 & 2 & 4
\end{bmatrix},
$$

which elementary row operation could make $a_{22} = 0?$

- We cannot make $a_{22} = 0$ by switching two rows, because no other row has $0$ as its second entry.
- We cannot multiply the second row by $0,$ because we may only multiply rows by **nonzero** constants.
- However, we can add a multiple of another row to the second row.

Here $a_{12} = 1.$ Adding $-5$ times row 1 to row 2 makes $a_{22}$ zero:

$$
R_2 := R_2 + (-5)R_1
\quad\Longrightarrow\quad
( -1 - 15, \ 5 - 5, \ 6 + 10 ) = (-16, 0, 16).
$$

So the operation is $R_2 := R_2 - 5R_1.$

---

## Check: Creating Zeros

? Given that

$$
X =
\begin{bmatrix}
1 & -2 & 1 \\
-1 & 5 & 4 \\
2 & 8 & 3
\end{bmatrix},
$$

which of the following elementary row operations makes $a_{21} = 0?$

1. $R_2 := (-1)R_2$
2. $R_2 := R_2 + R_1$
3. $R_2 := \frac 1 3 R_2$
4. $R_2 := R_2 + (-1)R_1$
5. $R_3 \leftrightarrow R_1$

**Correct:** 2
**Explain:** Adding row 1 to row 2 gives $a_{21} = -1 + 1 = 0.$ (Subtracting row 1 would give $-2,$ and negating a row never changes a nonzero entry to $0.$)

---

## Check: Creating Zeros

? Given that

$$
C =
\begin{bmatrix}
4 & 6 & 2 \\
3 & 6 & 4 \\
2 & 3 & 1
\end{bmatrix},
$$

which of the following elementary row operations makes $a_{22} = 0?$

1. $R_2 \leftrightarrow R_3$
2. $R_2 := R_2 + (-3)R_1$
3. $R_1 \leftrightarrow R_3$
4. $R_2 := (-2)R_2$
5. $R_2 := R_2 + (-2)R_3$

**Correct:** 5
**Explain:** Row 3 has $a_{32} = 3.$ Adding $-2$ times row 3 to row 2 gives $a_{22} = 6 + (-2)(3) = 0.$

---

## Creating Zeros Below a Pivot

When reducing a matrix, it is common to use elementary row operations to create zeros below a chosen pivot. Consider

$$
A =
\begin{bmatrix}
{\color{blue}\bbox[lightgray,2pt]{1}} & {\color{blue}1} & {\color{blue}-4} \\
3 & 2 & -2 \\
-5 & -3 & 6
\end{bmatrix}.
$$

The entry $a_{11} = 1$ in the top-left corner is the pivot. First subtract $3$ times the first row from the second row:

$$
A \sim
\begin{bmatrix}
{\color{blue}\bbox[lightgray,2pt]{1}} & {\color{blue}1} & {\color{blue}-4} \\
{\color{red}0} & -1 & 10 \\
-5 & -3 & 6
\end{bmatrix}
\qquad R_2 := R_2 - 3R_1
$$

Then add $5$ times the first row to the third row:

$$
A \sim
\begin{bmatrix}
{\color{blue}\bbox[lightgray,2pt]{1}} & {\color{blue}1} & {\color{blue}-4} \\
{\color{red}0} & -1 & 10 \\
{\color{red}0} & 2 & -14
\end{bmatrix}
\qquad R_3 := R_3 + 5R_1
$$

Now every entry below the pivot is zero.

---

## Finding the Row Operations

Let

$$
A =
\begin{bmatrix}
{\color{blue}\bbox[lightgray,2pt]{1}} & 4 & -7 \\
2 & 2 & -8 \\
-3 & -2 & 1
\end{bmatrix},
\qquad
B =
\begin{bmatrix}
{\color{blue}\bbox[lightgray,2pt]{1}} & 4 & -7 \\
{\color{red}0} & -6 & 6 \\
{\color{red}0} & 10 & -20
\end{bmatrix}.
$$

Which operations of the form $R_i := R_i + kR_1$ transform $A$ into $B?$

For row 2: $(2 - 2(1), \ 2 - 2(4), \ -8 - 2(-7)) = (0, -6, 6),$ so $R_2 := R_2 - 2R_1.$

For row 3: $(-3 + 3(1), \ -2 + 3(4), \ 1 + 3(-7)) = (0, 10, -20),$ so $R_3 := R_3 + 3R_1.$

The operations are

$$
R_2 := R_2 - 2R_1
\qquad \text{and} \qquad
R_3 := R_3 + 3R_1.
$$

---

## Check: Finding the Row Operations

? Consider the matrices $A$ and $B$ below.

$$
A =
\begin{bmatrix}
-1 & 1 & 6 \\
{\color{blue}2} & {\color{blue}-5} & {\color{blue}\bbox[lightgray,2pt]{-3}} \\
-3 & -6 & -9
\end{bmatrix},
\qquad
B =
\begin{bmatrix}
3 & -9 & {\color{red}0} \\
{\color{blue}2} & {\color{blue}-5} & {\color{blue}\bbox[lightgray,2pt]{-3}} \\
-9 & 9 & {\color{red}0}
\end{bmatrix}
$$

By applying elementary row operations of the form $R_i := R_i + kR_2,$ the matrix $A$ can be transformed into the matrix $B.$ What are the elementary row operations?

1. $R_1 := R_1 - 2R_2$ and $R_3 := R_3 - 3R_2$
2. $R_1 := R_1 + 2R_2$ and $R_3 := R_3 + 3R_2$
3. $R_1 := R_1 + 3R_2$ and $R_3 := R_3 - 2R_2$
4. $R_1 := R_1 - 2R_2$ and $R_3 := R_3 + 3R_2$
5. $R_1 := R_1 + 2R_2$ and $R_3 := R_3 - 3R_2$

**Correct:** 5
**Explain:** Row 2 is the pivot row. For row 1: add $2$ times row 2, since $-1 + 2(2) = 3,$ $1 + 2(-5) = -9,$ and $6 + 2(-3) = 0.$ For row 3: subtract $3$ times row 2, since $-3 - 3(2) = -9,$ $-6 - 3(-5) = 9,$ and $-9 - 3(-3) = 0.$

---

## Check: Finding the Row Operations

? Consider the matrices $A$ and $B$ below.

$$
A =
\begin{bmatrix}
-3 & 2 & -1 \\
1 & 2 & 1 \\
{\color{blue}0} & {\color{blue}\bbox[lightgray,2pt]{1}} & {\color{blue}2}
\end{bmatrix},
\qquad
B =
\begin{bmatrix}
-3 & {\color{red}0} & -5 \\
1 & {\color{red}0} & -3 \\
{\color{blue}0} & {\color{blue}\bbox[lightgray,2pt]{1}} & {\color{blue}2}
\end{bmatrix}
$$

By applying elementary row operations of the form $R_i := R_i + kR_3,$ the matrix $A$ can be transformed into the matrix $B.$ What are the elementary row operations?

1. $R_1 := R_1 - 2R_3$ and $R_2 := R_2 - 2R_3$
2. $R_1 := R_1 - 2R_3$ and $R_2 := R_2 + 2R_3$
3. $R_1 := R_1 + 2R_3$ and $R_2 := R_2 + 2R_3$
4. $R_1 := R_1 + 2R_3$ and $R_2 := R_2 - 2R_3$
5. $R_1 := R_1 - 2R_3$ and $R_2 := R_2 + R_3$

**Correct:** 1
**Explain:** Row 3 is the pivot row with $a_{32} = 1.$ For row 1: subtract $2$ times row 3, since $2 - 2(1) = 0$ in column 2. For row 2: subtract $2$ times row 3, since $2 - 2(1) = 0$ as well.

---

## A Bigger Example

Consider

$$
A =
\begin{bmatrix}
-1 & 2 & 1 & 5 \\
{\color{blue}1} & {\color{blue}\bbox[lightgray,2pt]{1}} & {\color{blue}2} & {\color{blue}-1} \\
-1 & 3 & 1 & 1 \\
0 & -2 & 1 & 5
\end{bmatrix},
\qquad
B =
\begin{bmatrix}
-3 & {\color{red}0} & -3 & 7 \\
{\color{blue}1} & {\color{blue}\bbox[lightgray,2pt]{1}} & {\color{blue}2} & {\color{blue}-1} \\
-4 & {\color{red}0} & -5 & 4 \\
2 & {\color{red}0} & 5 & 3
\end{bmatrix}
$$

Three operations of the form $R_i := R_i + kR_2$ transform $A$ into $B$:

$$
R_1 := R_1 - 2R_2
\qquad
R_3 := R_3 - 3R_2
\qquad
R_4 := R_4 + 2R_2
$$

Check row 1: $(-1 - 2(1), \ 2 - 2(1), \ 1 - 2(2), \ 5 - 2(-1)) = (-3, 0, -3, 7).$

Check row 4: $(0 + 2(1), \ -2 + 2(1), \ 1 + 2(2), \ 5 + 2(-1)) = (2, 0, 5, 3).$

---

## Check: A Bigger Example

? Consider the matrices $A$ and $B$ below.

$$
A =
\begin{bmatrix}
-2 & 3 & -4 & 5 \\
{\color{blue}5} & {\color{blue}\bbox[lightgray,2pt]{-1}} & {\color{blue}3} & {\color{blue}0} \\
0 & 4 & 7 & 2 \\
0 & 5 & 4 & -3
\end{bmatrix},
\qquad
B =
\begin{bmatrix}
13 & {\color{red}0} & 5 & 5 \\
{\color{blue}5} & {\color{blue}\bbox[lightgray,2pt]{-1}} & {\color{blue}3} & {\color{blue}0} \\
20 & {\color{red}0} & 19 & 2 \\
25 & {\color{red}0} & 19 & -3
\end{bmatrix}
$$

Consider the matrices $A$ and $B$ above. By applying three elementary row operations

- $R_1 := \ldots$
- $R_3 := R_3 + 4R_2$
- $R_4 := \ldots$

each of the form $R_i := R_i + kR_2,$ the matrix $A$ can be transformed into $B.$ What are the missing elementary row operations?

1. $R_1 := R_1 + 3R_2$ and $R_4 := R_4 + 4R_2$
2. $R_1 := R_1 - 3R_2$ and $R_4 := R_4 - 5R_2$
3. $R_1 := R_1 + 3R_2$ and $R_4 := R_4 - 4R_2$
4. $R_1 := R_1 + 3R_2$ and $R_4 := R_4 + 5R_2$
5. $R_1 := R_1 - 4R_2$ and $R_4 := R_4 - 5R_2$

**Correct:** 4
**Explain:** For row 1: add $3$ times row 2, since $-2 + 3(5) = 13$ and $3 + 3(-1) = 0.$ For row 4: add $5$ times row 2, since $0 + 5(5) = 25$ and $5 + 5(-1) = 0.$

---

## Check: A Bigger Example

? Consider the matrices $A$ and $B$ below.

$$
A =
\begin{bmatrix}
{\color{blue}\bbox[lightgray,2pt]{1}} & {\color{blue}-3} & {\color{blue}-7} & {\color{blue}-5} \\
1 & 10 & 7 & 2 \\
-1 & 0 & 8 & 7 \\
-2 & 1 & 0 & 9
\end{bmatrix},
\qquad
B =
\begin{bmatrix}
{\color{blue}\bbox[lightgray,2pt]{1}} & {\color{blue}-3} & {\color{blue}-7} & {\color{blue}-5} \\
{\color{red}0} & 13 & 14 & 7 \\
{\color{red}0} & -3 & 1 & 2 \\
{\color{red}0} & -5 & -14 & -1
\end{bmatrix}
$$

Consider the matrices $A$ and $B$ above. By applying three elementary row operations

- $R_2 := \ldots$
- $R_3 := R_3 + R_1$
- $R_4 := \ldots$

each of the form $R_i := R_i + kR_1,$ the matrix $A$ can be transformed into $B.$ What are the missing elementary row operations?

1. $R_2 := R_2 - R_1$ and $R_4 := R_4 + R_1$
2. $R_2 := R_2 + R_1$ and $R_4 := R_4 - 2R_1$
3. $R_2 := R_2 + R_1$ and $R_4 := R_4 + 2R_1$
4. $R_2 := R_2 - R_1$ and $R_4 := R_4 + 2R_1$
5. $R_2 := R_2 - R_1$ and $R_4 := R_4 - 2R_1$

**Correct:** 4
**Explain:** For row 2: subtract row 1, since $1 - 1 = 0.$ For row 4: add $2$ times row 1, since $-2 + 2(1) = 0.$ Check: $1 + 2(-3) = -5$ and $0 + 2(-7) = -14$ match row 4 of $B.$

---

## Elementary Column Operations

We can do the same trick using **elementary column operations** instead of row operations. There are three types, entirely analogous to the row operations:

- switching any two columns: $C_i \leftrightarrow C_j$
- multiplying (each element of) a column by a nonzero number: $C_i := kC_i, \qquad k \neq 0$
- adding a multiple of one column to another column: $C_j := C_j + kC_i, \qquad j \neq i$

**Watch out!** Unlike elementary row operations, elementary **column** operations change the solutions of a system of linear equations, because column operations alter the coefficients associated with each variable across the system.

The exception is swapping two columns: this does not alter the solutions *provided that* we swap the corresponding variables in the solution vector.

---

## Column Operations in Action

For

$$
A =
\begin{bmatrix}
-6 & -5 & {\color{blue}\bbox[lightgray,2pt]{1}} \\
8 & 3 & {\color{blue}-4} \\
9 & 7 & {\color{blue}-2}
\end{bmatrix},
\qquad
B =
\begin{bmatrix}
{\color{red}0} & {\color{red}0} & {\color{blue}\bbox[lightgray,2pt]{1}} \\
-16 & -17 & {\color{blue}-4} \\
-3 & -3 & {\color{blue}-2}
\end{bmatrix},
$$

we can transform $A$ into $B$ using operations of the form $C_i := C_i + kC_3.$

First, add $6$ times column 3 to column 1: $(-6 + 6(1), \ 8 + 6(-4), \ 9 + 6(-2)) = (0, -16, -3).$

Then add $5$ times column 3 to column 2: $(-5 + 5(1), \ 3 + 5(-4), \ 7 + 5(-2)) = (0, -17, -3).$

The operations are

$$
C_1 := C_1 + 6C_3
\qquad \text{and} \qquad
C_2 := C_2 + 5C_3.
$$

---

## Check: Column Operations

? Consider the matrices $A$ and $B$ below.

$$
A =
\begin{bmatrix}
10 & {\color{blue}\bbox[lightgray,2pt]{5}} & -5 \\
-1 & {\color{blue}3} & -4 \\
8 & {\color{blue}8} & 0
\end{bmatrix},
\qquad
B =
\begin{bmatrix}
{\color{red}0} & {\color{blue}\bbox[lightgray,2pt]{5}} & {\color{red}0} \\
-7 & {\color{blue}3} & -1 \\
-8 & {\color{blue}8} & 8
\end{bmatrix}
$$

By applying elementary column operations of the form $C_i := C_i + kC_2,$ the matrix $A$ can be transformed into the matrix $B.$ What are the elementary column operations?

1. $C_1 := C_1 + 2C_2$ and $C_3 := C_3 + C_2$
2. $C_1 := C_1 - C_2$ and $C_3 := C_3 + 2C_2$
3. $C_1 := C_1 - C_2$ and $C_3 := C_3 + C_2$
4. $C_1 := C_1 - 2C_2$ and $C_3 := C_3 - C_2$
5. $C_1 := C_1 - 2C_2$ and $C_3 := C_3 + C_2$

**Correct:** 5
**Explain:** Subtract $2$ times column 2 from column 1: $(10 - 10, \ -1 - 6, \ 8 - 16) = (0, -7, -8).$ Add column 2 to column 3: $(-5 + 5, \ -4 + 3, \ 0 + 8) = (0, -1, 8).$

---

## Check: Column Operations

? Consider the matrices $A$ and $B$ below.

$$
A =
\begin{bmatrix}
-1 & 2 & {\color{blue}2} \\
1 & 3 & {\color{blue}1} \\
3 & 4 & {\color{blue}\bbox[lightgray,2pt]{1}}
\end{bmatrix},
\qquad
B =
\begin{bmatrix}
-7 & -6 & {\color{blue}2} \\
-2 & -1 & {\color{blue}1} \\
{\color{red}0} & {\color{red}0} & {\color{blue}\bbox[lightgray,2pt]{1}}
\end{bmatrix}
$$

By applying elementary column operations of the form $C_i := C_i + kC_3,$ the matrix $A$ can be transformed into the matrix $B.$ What are the elementary column operations?

1. $C_1 := C_1 - 3C_3$ and $C_2 := C_2 - 4C_3$
2. $C_1 := C_1 - 3C_3$ and $C_2 := C_2 + 4C_3$
3. $C_1 := C_1 - 4C_3$ and $C_2 := C_2 - 3C_3$
4. $C_1 := C_1 + 4C_3$ and $C_2 := C_2 - 3C_3$
5. $C_1 := C_1 - 3C_3$ and $C_2 := C_2 + C_3$

**Correct:** 1
**Explain:** Subtract $3$ times column 3 from column 1: $(-1 - 6, \ 1 - 3, \ 3 - 3) = (-7, -2, 0).$ Subtract $4$ times column 3 from column 2: $(2 - 8, \ 3 - 4, \ 4 - 4) = (-6, -1, 0).$

---

## Gaussian Elimination

Consider the system and its augmented matrix:

$$
\left\{
\begin{array}{l}
2x + 6y = -2 \\
3x - y = 2
\end{array}
\right.
\qquad
M =
\left[
\begin{array}{cc|c}
{\color{red}2} & 6 & -2 \\
3 & -1 & 2
\end{array}
\right]
$$

The procedure for reducing $M$ to row echelon form using elementary row operations is called **Gaussian elimination.** For a $2 \times 2$ matrix, we use this procedure.

**Step 1.** Make the pivot $a_{11} = 2$ equal to $1$ with $R_1 := \frac{1}{2}R_1$:

$$
M \sim
\left[
\begin{array}{cc|c}
{\color{red}1} & 3 & -1 \\
3 & -1 & 2
\end{array}
\right]
$$

**Step 2.** Clear the entry below the pivot with $R_2 := R_2 + (-3)R_1$:

$$
M \sim
\left[
\begin{array}{cc|c}
{\color{red}1} & 3 & -1 \\
{\color{blue}0} & -10 & 5
\end{array}
\right]
$$

**Step 3.** Make the second pivot $a_{22} = -10$ equal to $1$ with $R_2 := -\frac{1}{10}R_2$:

$$
M \sim
\left[
\begin{array}{cc|c}
1 & 3 & -1 \\
0 & {\color{red}1} & -\frac{1}{2}
\end{array}
\right]
$$

The system is now

$$
\left\{
\begin{array}{l}
x + 3y = -1 \\
y = -\frac{1}{2}
\end{array}
\right.
$$

Back substitution gives $y = -\frac{1}{2}$ and

$$
x + 3\left(-\frac{1}{2}\right) = -1
\quad\Longrightarrow\quad
x = \frac{1}{2}.
$$

The solution is $\left\langle \frac{1}{2}, -\frac{1}{2} \right\rangle.$

---

## A Note on Row Echelon Form

The row echelon form of a matrix is **not unique.** In the previous example, after the first row operation we arrived at

$$
\left[
\begin{array}{cc|c}
{\color{red}1} & 3 & -1 \\
{\color{blue}0} & {\color{red}-10} & 5
\end{array}
\right].
$$

This augmented matrix is already in row echelon form! However, it is useful to take the extra step and obtain $1$'s along the main diagonal:

$$
\left[
\begin{array}{cc|c}
{\color{red}1} & 3 & -1 \\
{\color{blue}0} & {\color{red}1} & -\frac{1}{2}
\end{array}
\right].
$$

Having $1$'s along the main diagonal makes back substitution easier.

---

## Worked Example: Gaussian Elimination

Reduce

$$
M =
\left[
\begin{array}{cc|c}
1 & 2 & 0 \\
3 & -2 & -8
\end{array}
\right]
$$

to row echelon form, then solve the system.

$$
M \sim
\left[
\begin{array}{cc|c}
1 & 2 & 0 \\
{\color{blue}0} & -8 & -8
\end{array}
\right]
\qquad
R_2 := R_2 + (-3)R_1
$$

$$
M \sim
\left[
\begin{array}{cc|c}
1 & 2 & 0 \\
0 & {\color{red}1} & 1
\end{array}
\right]
\qquad
R_2 := -\frac{1}{8}R_2
$$

The system is

$$
\left\{
\begin{array}{l}
x + 2y = 0 \\
y = 1
\end{array}
\right.
$$

Back substitution: $y = 1,$ then $x + 2(1) = 0,$ so $x = -2.$ The solution is $\langle -2, 1 \rangle.$

---

## Check: Gaussian Elimination

? Consider the augmented matrix $M$ given by

$$
M =
\left[\begin{array}{cc|c}
3 & -9 & -21 \\
1 & 1 & 5
\end{array}\right].
$$

Use the standard method of Gaussian elimination to reduce $M$ to row echelon form.

1. $M \sim \left[\begin{array}{cc|c} 1 & -9 & -1 \\ 0 & 1 & 1 \end{array}\right]$
2. $M \sim \left[\begin{array}{cc|c} 1 & -3 & -7 \\ 0 & 1 & 2 \end{array}\right]$
3. $M \sim \left[\begin{array}{cc|c} 1 & -3 & -7 \\ 0 & 1 & 1 \end{array}\right]$
4. $M \sim \left[\begin{array}{cc|c} 1 & -9 & -5 \\ 0 & 1 & 3 \end{array}\right]$
5. $M \sim \left[\begin{array}{cc|c} 1 & -3 & -7 \\ 0 & 1 & 3 \end{array}\right]$

**Correct:** 5
**Explain:** First $R_1 := \frac{1}{3}R_1$ gives the row $(1, -3 \mid -7).$ Then $R_2 := R_2 - R_1$ gives $(1 - 1, \ 1 + 3, \ 5 + 7) = (0, 4 \mid 12).$ Finally $R_2 := \frac{1}{4}R_2$ gives $(0, 1 \mid 3).$

---

## Check: Gaussian Elimination

? Consider the augmented matrix $M$ given by

$$
M =
\left[\begin{array}{cc|c}
1 & 4 & 3 \\
2 & 9 & 5
\end{array}\right].
$$

Use the standard method of Gaussian elimination to reduce $M$ to row echelon form, and then solve the linear system represented by the matrix.

1. $M \sim \left[\begin{array}{cc|c} 1 & 4 & 3 \\ 0 & 1 & -1 \end{array}\right],$ $x = 7$ and $y = -1$
2. $M \sim \left[\begin{array}{cc|c} 1 & 4 & 2 \\ 0 & 1 & -1 \end{array}\right],$ $x = 1$ and $y = -1$
3. $M \sim \left[\begin{array}{cc|c} 1 & 4 & 1 \\ 0 & 1 & 1 \end{array}\right],$ $x = -3$ and $y = 1$
4. $M \sim \left[\begin{array}{cc|c} 1 & 4 & 1 \\ 0 & 1 & -1 \end{array}\right],$ $x = 1$ and $y = -1$
5. $M \sim \left[\begin{array}{cc|c} 1 & 4 & 3 \\ 0 & 1 & 1 \end{array}\right],$ $x = 7$ and $y = -1$

**Correct:** 1
**Explain:** $R_2 := R_2 - 2R_1$ gives $(2 - 2, \ 9 - 8, \ 5 - 6) = (0, 1 \mid -1).$ So $y = -1,$ and $x + 4(-1) = 3$ gives $x = 7.$

---

## Another Gaussian Elimination Example

Solve the system

$$
\left\{
\begin{array}{l}
-x + 5y = 5 \\
x - 6y = 5
\end{array}
\right.
$$

using Gaussian elimination.

The augmented matrix is

$$
M =
\left[
\begin{array}{cc|c}
-1 & 5 & 5 \\
1 & -6 & 5
\end{array}
\right].
$$

Reduce to row echelon form:

$$
M \sim
\left[
\begin{array}{cc|c}
1 & -5 & -5 \\
1 & -6 & 5
\end{array}
\right]
\qquad R_1 := -R_1
$$

$$
M \sim
\left[
\begin{array}{cc|c}
1 & -5 & -5 \\
{\color{blue}0} & -1 & 10
\end{array}
\right]
\qquad R_2 := R_2 + (-1)R_1
$$

$$
M \sim
\left[
\begin{array}{cc|c}
1 & -5 & -5 \\
0 & {\color{red}1} & -10
\end{array}
\right]
\qquad R_2 := -R_2
$$

The system is $x - 5y = -5$ and $y = -10.$ Back substitution: $x - 5(-10) = -5,$ so $x = -55.$ The solution is $\langle -55, -10 \rangle.$

---

## Check: Another Gaussian Elimination Example

? Consider the system of linear equations

$$
\left\{
\begin{array}{l}
2x + 7y = -5 \\
7x + 11y = -4
\end{array}
\right.
$$

Use the standard method of Gaussian elimination to reduce the augmented matrix $M$ of the system to row echelon form.

1. $M \sim \left[\begin{array}{cc|c} 1 & 7 & -5 \\ 0 & 1 & -2 \end{array}\right]$
2. $M \sim \left[\begin{array}{cc|c} 1 & \frac 7 2 & -\frac 5 2 \\ 0 & 1 & -3 \end{array}\right]$
3. $M \sim \left[\begin{array}{cc|c} 1 & 7 & -5 \\ 0 & 1 & 0 \end{array}\right]$
4. $M \sim \left[\begin{array}{cc|c} 1 & \frac 7 2 & -\frac 5 2 \\ 0 & 1 & -1 \end{array}\right]$
5. $M \sim \left[\begin{array}{cc|c} 1 & \frac 7 2 & -\frac 5 2 \\ 0 & 1 & 1 \end{array}\right]$

**Correct:** 4
**Explain:** $R_1 := \frac{1}{2}R_1$ gives $(1, \frac 7 2 \mid -\frac 5 2).$ Then $R_2 := R_2 - 7R_1$ gives $(0, 11 - \frac{49}{2} \mid -4 + \frac{35}{2}) = (0, -\frac{27}{2} \mid \frac{27}{2}).$ Finally $R_2 := -\frac{2}{27}R_2$ gives $(0, 1 \mid -1).$

---

## Check: Another Gaussian Elimination Example

? Consider the system of linear equations

$$
\left\{
\begin{array}{l}
x - 3y = -8 \\
2x + 4y = 4
\end{array}
\right.
$$

Use the standard method of Gaussian elimination to reduce the augmented matrix $M$ of the system to row echelon form, and then solve the linear system.

1. $M \sim \left[\begin{array}{cc|c} 1 & -3 & -8 \\ 0 & 1 & 1 \end{array}\right],$ $x = -4$ and $y = 1$
2. $M \sim \left[\begin{array}{cc|c} 1 & -3 & -8 \\ 0 & 1 & -2 \end{array}\right],$ $x = -4$ and $y = 1$
3. $M \sim \left[\begin{array}{cc|c} 1 & 0 & -8 \\ 0 & 1 & 2 \end{array}\right],$ $x = -8$ and $y = 2$
4. $M \sim \left[\begin{array}{cc|c} 1 & -3 & -8 \\ 0 & 1 & 5 \end{array}\right],$ $x = -2$ and $y = 2$
5. $M \sim \left[\begin{array}{cc|c} 1 & -3 & -8 \\ 0 & 1 & 2 \end{array}\right],$ $x = -2$ and $y = 2$

**Correct:** 5
**Explain:** $R_2 := R_2 - 2R_1$ gives $(0, 4 + 6 \mid 4 + 16) = (0, 10 \mid 20).$ Then $R_2 := \frac{1}{10}R_2$ gives $(0, 1 \mid 2).$ So $y = 2,$ and $x - 6 = -8$ gives $x = -2.$

---

## Systems with Infinitely Many Solutions

Sometimes the coefficient matrix is **singular** and the system has infinitely many solutions. Consider

$$
\left\{
\begin{array}{l}
x - 2y = -5 \\
-3x + 6y = 15
\end{array}
\right.
\qquad
M =
\left[
\begin{array}{cc|c}
1 & -2 & -5 \\
-3 & 6 & 15
\end{array}
\right].
$$

Gaussian elimination gives

$$
M \sim
\left[
\begin{array}{cc|c}
1 & -2 & -5 \\
{\color{blue}0} & 0 & 0
\end{array}
\right]
\qquad R_2 := R_2 + 3R_1
$$

The corresponding system is

$$
\left\{
\begin{array}{l}
x - 2y = -5 \\
0x + 0y = 0.
\end{array}
\right.
$$

Since any pair $x, y$ satisfies $0x + 0y = 0,$ we drop that equation, leaving the single equation $x - 2y = -5.$

- $x$ is a **basic variable** (it leads an equation).
- $y$ is a **free variable** (it can be any number).

Solving for the basic variable in terms of the free variable gives $x = -5 + 2y,$ so the **general solution** is

$$
\left\{
\begin{array}{l}
x = -5 + 2y \\
y = y
\end{array}
\right.
$$

where $y$ is any number. In vector form,

$$
\begin{bmatrix} x \\ y \end{bmatrix}
=
\begin{bmatrix} -5 + 2y \\ y \end{bmatrix}
=
\begin{bmatrix} -5 \\ 0 \end{bmatrix}
+
y
\begin{bmatrix} 2 \\ 1 \end{bmatrix},
\qquad
y \in (-\infty, \infty).
$$

This is the equation of a straight line: every point on it satisfies the system. Choosing a particular value of $y$ gives a **particular solution**; for instance, $y = 0$ gives $x = -5.$

---

## Check: Infinitely Many Solutions

? Consider the augmented matrix $M$ given by

$$
M =
\left[\begin{array}{cc|c}
1 & -1 & 3 \\
-3 & 3 & -9
\end{array}\right].
$$

Use the standard method of Gaussian elimination to reduce $M$ to row echelon form, and then find the general solution of the linear system represented by the matrix.

1. $\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} -3 - y \\ y \end{bmatrix}, \quad y \in (-\infty,\infty)$
2. $\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} 3 - y \\ y \end{bmatrix}, \quad y \in (-\infty,\infty)$
3. $\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} -3 + y \\ y \end{bmatrix}, \quad y \in (-\infty,\infty)$
4. $\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} 1 + y \\ y \end{bmatrix}, \quad y \in (-\infty,\infty)$
5. $\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} 3 + y \\ y \end{bmatrix}, \quad y \in (-\infty,\infty)$

**Correct:** 5
**Explain:** $R_2 := R_2 + 3R_1$ gives $(0, 0 \mid 0),$ so the second equation disappears. The remaining equation is $x - y = 3,$ i.e. $x = 3 + y$ with $y$ free.

---

## Check: Infinitely Many Solutions

? Consider the augmented matrix $M$ given by

$$
M =
\left[\begin{array}{cc|c}
1 & -2 & 1 \\
0 & 0 & 0
\end{array}\right].
$$

Find the general solution of the linear system represented by the matrix.

1. $\langle 1 + 2y, \, y \rangle, \quad y \in (-\infty,\infty)$
2. $\langle 1, -2 \rangle$
3. $\langle -1 + 2y, \, y \rangle, \quad y \in (-\infty,\infty)$
4. $\langle 1, \, 0 \rangle$
5. $\langle 1 - 2y, \, y \rangle, \quad y \in (-\infty,\infty)$

**Correct:** 1
**Explain:** The matrix is already in row echelon form. The only equation is $x - 2y = 1,$ so $x = 1 + 2y$ with $y$ free.

---

## Systems with No Solution

Sometimes a system has no solutions at all. Consider the augmented matrix

$$
M =
\left[
\begin{array}{cc|c}
1 & -2 & 3 \\
0 & 0 & 10
\end{array}
\right].
$$

The corresponding system is

$$
\left\{
\begin{array}{l}
x - 2y = 3 \\
0x + 0y = 10.
\end{array}
\right.
$$

The last equation simplifies to $0 = 10,$ which is false. So no pair $(x, y)$ satisfies both equations, and the system has **no solution.**

A useful rule: if the augmented matrix in row echelon form has a row of the form $(0 \ 0 \mid c)$ with $c \neq 0,$ the system is inconsistent.

---

## Worked Example: No Solution

Consider

$$
\left\{
\begin{array}{l}
2x + 5y = 4 \\
4x + 10y = 0
\end{array}
\right.
$$

The augmented matrix is

$$
M =
\left[
\begin{array}{cc|c}
2 & 5 & 4 \\
4 & 10 & 0
\end{array}
\right].
$$

Reduce to row echelon form:

$$
M \sim
\left[
\begin{array}{cc|c}
1 & \frac{5}{2} & 2 \\
4 & 10 & 0
\end{array}
\right]
\qquad R_1 := \frac{1}{2}R_1
$$

$$
M \sim
\left[
\begin{array}{cc|c}
1 & \frac{5}{2} & 2 \\
{\color{blue}0} & 0 & -8
\end{array}
\right]
\qquad R_2 := R_2 + (-4)R_1
$$

The corresponding system is

$$
\left\{
\begin{array}{l}
x + \frac{5}{2}y = 2 \\
0x + 0y = -8.
\end{array}
\right.
$$

But $0 = -8$ is false. The two original equations describe parallel lines that never meet, so the system has no solution.

---

## Check: No Solution

? Consider the system of linear equations

$$
\begin{cases}
7x + 14y = 21 \\
3x + 6y = 9.
\end{cases}
$$

Use the standard method of Gaussian elimination to reduce the augmented matrix $M$ of the system to row echelon form, and then find the general solution of the linear system.

1. $\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} -3 - 2y \\ y \end{bmatrix}, \quad y \in (-\infty,\infty)$
2. $\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} -3 + 2y \\ y \end{bmatrix}, \quad y \in (-\infty,\infty)$
3. $\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} 3 - 2y \\ y \end{bmatrix}, \quad y \in (-\infty,\infty)$
4. No solution
5. $\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} 3 + 2y \\ y \end{bmatrix}, \quad y \in (-\infty,\infty)$

**Correct:** 3
**Explain:** $R_1 := \frac{1}{7}R_1$ gives $(1, 2 \mid 3).$ Then $R_2 := R_2 - 3R_1$ gives $(0, 0 \mid 0),$ so the second equation disappears. The remaining equation $x + 2y = 3$ gives $x = 3 - 2y$ with $y$ free.

---

## Check: No Solution

? Consider the system of linear equations

$$
\begin{cases}
x - 6y = 2 \\
-4x + 24y = -10.
\end{cases}
$$

Use the standard method of Gaussian elimination to reduce the augmented matrix $M$ of the system to row echelon form, and then find the general solution of the linear system.

1. $\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} 2 - 6y \\ y \end{bmatrix}, \quad y \in (-\infty,\infty)$
2. $\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} -2 - 6y \\ y \end{bmatrix}, \quad y \in (-\infty,\infty)$
3. $\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} 2 + 6y \\ y \end{bmatrix}, \quad y \in (-\infty,\infty)$
4. No solution
5. $\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} -2 + 6y \\ y \end{bmatrix}, \quad y \in (-\infty,\infty)$

**Correct:** 4
**Explain:** $R_2 := R_2 + 4R_1$ gives $(0, 0 \mid -2),$ i.e. $0 = -2,$ which is false. The system is inconsistent, so there is no solution.

---

## Battle Royale: Gaussian Elimination

Final round. These questions combine row operations, column operations, back substitution, and Gaussian elimination across a wide mix of systems. Take your time with the arithmetic.

---

## Check: Battle Royale

? Consider the augmented matrix $M$ given by

$$
M =
\left[\begin{array}{cc|c}
1 & 2 & 3 \\
0 & 0 & 0
\end{array}\right].
$$

Find the general solution of the linear system represented by the matrix.

1. $\langle -3 - 2y, \, y \rangle, \quad y \in (-\infty,\infty)$
2. $\langle 3 + 2y, \, y \rangle, \quad y \in (-\infty,\infty)$
3. $\langle -3 + 2y, \, y \rangle, \quad y \in (-\infty,\infty)$
4. $\langle 3 - 2y, \, y \rangle, \quad y \in (-\infty,\infty)$
5. $\langle 2 - 3y, \, y \rangle, \quad y \in (-\infty,\infty)$

**Correct:** 4
**Explain:** The second row is all zeros, so only $x + 2y = 3$ remains. Solving for $x$ gives $x = 3 - 2y$ with $y$ free.

---

## Check: Battle Royale

? Consider the matrices $A$ and $B$ below.

$$
A =
\begin{bmatrix}
-7 & 4 & 3 \\
{\color{blue}\bbox[lightgray,2pt]{-1}} & {\color{blue}2} & {\color{blue}2} \\
-8 & 6 & 4
\end{bmatrix},
\qquad
B =
\begin{bmatrix}
{\color{red}0} & -10 & -11 \\
{\color{blue}\bbox[lightgray,2pt]{-1}} & {\color{blue}2} & {\color{blue}2} \\
{\color{red}0} & -10 & -12
\end{bmatrix}
$$

By applying elementary row operations of the form $R_i := R_i + kR_2,$ the matrix $A$ can be transformed into the matrix $B.$ What are the elementary row operations?

1. $R_1 := R_1 + 7R_2$ and $R_3 := R_3 + 8R_2$
2. $R_1 := R_1 - 7R_2$ and $R_3 := R_3 + 8R_2$
3. $R_1 := R_1 - 8R_2$ and $R_3 := R_3 - 7R_2$
4. $R_1 := R_1 + 7R_2$ and $R_3 := R_3 - 8R_2$
5. $R_1 := R_1 - 7R_2$ and $R_3 := R_3 - 8R_2$

**Correct:** 5
**Explain:** For row 1: subtract $7$ times row 2, since $-7 - 7(-1) = 0.$ For row 3: subtract $8$ times row 2, since $-8 - 8(-1) = 0.$ Check row 1's second entry: $4 - 7(2) = -10.$

---

## Check: Battle Royale

? Consider the augmented matrix $M$ given by

$$
M =
\left[\begin{array}{cc|c}
1 & 1 & 8 \\
-1 & -2 & 3
\end{array}\right].
$$

Use the standard method of Gaussian elimination to reduce $M$ to row echelon form, and then solve the linear system represented by the matrix.

1. $M \sim \left[\begin{array}{cc|c} 1 & 1 & 8 \\ 0 & 1 & 11 \end{array}\right],$ $x = 10$ and $y = 11$
2. $M \sim \left[\begin{array}{cc|c} 1 & 1 & 8 \\ 0 & 1 & -16 \end{array}\right],$ $x = 17$ and $y = -16$
3. $M \sim \left[\begin{array}{cc|c} 1 & 1 & 8 \\ 0 & 1 & 14 \end{array}\right],$ $x = 13$ and $y = 14$
4. $M \sim \left[\begin{array}{cc|c} 1 & 1 & 8 \\ 0 & 1 & 13 \end{array}\right],$ $x = 11$ and $y = 13$
5. $M \sim \left[\begin{array}{cc|c} 1 & 1 & 8 \\ 0 & 1 & -11 \end{array}\right],$ $x = 19$ and $y = -11$

**Correct:** 5
**Explain:** $R_2 := R_2 + R_1$ gives $(0, -1 \mid 11).$ Then $R_2 := -R_2$ gives $(0, 1 \mid -11).$ So $y = -11,$ and $x + (-11) = 8$ gives $x = 19.$

---

## Check: Battle Royale

? Consider the matrices $A$ and $B$ below.

$$
A =
\begin{bmatrix}
5 & 2 & -3 & {\color{blue}\bbox[lightgray,2pt]{-1}} \\
1 & 4 & 3 & {\color{blue}3} \\
4 & -2 & -6 & {\color{blue}-4} \\
1 & 0 & 4 & {\color{blue}-2}
\end{bmatrix},
\qquad
B =
\begin{bmatrix}
{\color{red}0} & {\color{red}0} & {\color{red}0} & {\color{blue}\bbox[lightgray,2pt]{-1}} \\
16 & 10 & -6 & {\color{blue}3} \\
-16 & -10 & 6 & {\color{blue}-4} \\
-9 & -4 & 10 & {\color{blue}-2}
\end{bmatrix}
$$

Consider the matrices $A$ and $B$ above. By applying three elementary column operations

- $C_1 := \ldots$
- $C_2 := C_2 + 2C_4$
- $C_3 := \ldots$

each of the form $C_i := C_i + kC_4,$ the matrix $A$ can be transformed into $B.$ What are the missing elementary column operations?

1. $C_1 := C_1 - 5C_4$ and $C_3 := C_3 + 3C_4$
2. $C_1 := C_1 + 5C_4$ and $C_3 := C_3 - 2C_4$
3. $C_1 := C_1 + 5C_4$ and $C_3 := C_3 + 3C_4$
4. $C_1 := C_1 + 3C_4$ and $C_3 := C_3 - 5C_4$
5. $C_1 := C_1 + 5C_4$ and $C_3 := C_3 - 3C_4$

**Correct:** 5
**Explain:** For column 1: add $5$ times column 4, since $5 + 5(-1) = 0$ and $1 + 5(3) = 16.$ For column 3: subtract $3$ times column 4, since $-3 - 3(-1) = 0$ and $3 - 3(3) = -6.$ Check column 2: $2 + 2(-1) = 0$ and $4 + 2(3) = 10,$ as given.

---

## Check: Battle Royale

? Consider the matrices $A$ and $B$ below.

$$
A =
\begin{bmatrix}
5 & 0 & {\color{blue}2} & 7 \\
1 & -7 & {\color{blue}-4} & -6 \\
-1 & 3 & {\color{blue}\bbox[lightgray,2pt]{1}} & 2 \\
2 & 7 & {\color{blue}2} & 3
\end{bmatrix},
\qquad
B =
\begin{bmatrix}
7 & -6 & {\color{blue}2} & 3 \\
-3 & 5 & {\color{blue}-4} & 2 \\
{\color{red}0} & {\color{red}0} & {\color{blue}\bbox[lightgray,2pt]{1}} & {\color{red}0} \\
4 & 1 & {\color{blue}2} & -1
\end{bmatrix}
$$

Consider the matrices $A$ and $B$ above. By applying three elementary column operations

- $C_1 := C_1 + C_3$
- $C_2 := \ldots$
- $C_4 := \ldots$

each of the form $C_i := C_i + kC_3,$ the matrix $A$ can be transformed into $B.$ What are the missing elementary column operations?

1. $C_2 := C_2 - 3C_3$ and $C_4 := C_4 - 2C_3$
2. $C_2 := C_2 + 3C_3$ and $C_4 := C_4 + 2C_3$
3. $C_2 := C_2 - C_3$ and $C_4 := C_4 - 2C_3$
4. $C_2 := C_2 + 2C_3$ and $C_4 := C_4 - C_3$
5. $C_2 := C_2 + 3C_3$ and $C_4 := C_4 - 2C_3$

**Correct:** 1
**Explain:** For column 2: subtract $3$ times column 3, since $0 - 3(2) = -6$ and $-7 - 3(-4) = 5.$ For column 4: subtract $2$ times column 3, since $7 - 2(2) = 3$ and $-6 - 2(-4) = 2.$ The entry in row 3, column 4 becomes $2 - 2(1) = 0,$ as needed.

---

## Check: Battle Royale

? Consider the system of linear equations

$$
\left\{
\begin{array}{l}
5x - y = 21 \\
3x + y = 11
\end{array}
\right.
$$

Use the standard method of Gaussian elimination to reduce the augmented matrix $M$ of the system to row echelon form.

1. $M \sim \left[\begin{array}{cc|c} 1 & -\frac 1 5 & \frac{21}{5} \\ 0 & 1 & 4 \end{array}\right]$
2. $M \sim \left[\begin{array}{cc|c} 1 & -\frac 1 5 & \frac{21}{5} \\ 0 & 1 & -1 \end{array}\right]$
3. $M \sim \left[\begin{array}{cc|c} 1 & -\frac 1 5 & \frac{21}{5} \\ 0 & 1 & 9 \end{array}\right]$
4. $M \sim \left[\begin{array}{cc|c} 1 & -\frac 1 5 & \frac{21}{5} \\ 0 & 1 & 0 \end{array}\right]$
5. $M \sim \left[\begin{array}{cc|c} 1 & -\frac 1 5 & \frac{21}{5} \\ 0 & 1 & 1 \end{array}\right]$

**Correct:** 2
**Explain:** $R_1 := \frac{1}{5}R_1$ gives $(1, -\frac 1 5 \mid \frac{21}{5}).$ Then $R_2 := R_2 - 3R_1$ gives $(0, 1 + \frac 3 5 \mid 11 - \frac{63}{5}) = (0, \frac 8 5 \mid -\frac 8 5).$ Finally $R_2 := \frac{5}{8}R_2$ gives $(0, 1 \mid -1).$

---

## Check: Battle Royale

? Consider the system of linear equations

$$
\begin{cases}
x + 7y = 4 \\
6x + 42y = 24.
\end{cases}
$$

Use the standard method of Gaussian elimination to reduce the augmented matrix $M$ of the system to row echelon form, and then find the general solution of the linear system.

1. $\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} 4 - 7y \\ y \end{bmatrix}, \quad y \in (-\infty,\infty)$
2. $\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} 4 + 7y \\ y \end{bmatrix}, \quad y \in (-\infty,\infty)$
3. $\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} 6 - 9y \\ y \end{bmatrix}, \quad y \in (-\infty,\infty)$
4. No solution
5. $\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} 7 - 4y \\ y \end{bmatrix}, \quad y \in (-\infty,\infty)$

**Correct:** 1
**Explain:** The second equation is exactly $6$ times the first, so $R_2 := R_2 - 6R_1$ gives $(0, 0 \mid 0).$ Only $x + 7y = 4$ remains, so $x = 4 - 7y$ with $y$ free.

---

## Check: Battle Royale

? Consider the augmented matrix $M$ given by

$$
M =
\left[\begin{array}{cc|c}
3 & 6 & 9 \\
4 & -2 & 12
\end{array}\right].
$$

Use the standard method of Gaussian elimination to reduce $M$ to row echelon form.

1. $M \sim \left[\begin{array}{cc|c} 1 & 2 & 3 \\ 0 & 1 & 1 \end{array}\right]$
2. $M \sim \left[\begin{array}{cc|c} 1 & 2 & 2 \\ 0 & 1 & 0 \end{array}\right]$
3. $M \sim \left[\begin{array}{cc|c} 1 & 2 & 3 \\ 0 & 1 & -1 \end{array}\right]$
4. $M \sim \left[\begin{array}{cc|c} 1 & 2 & 3 \\ 0 & 1 & 2 \end{array}\right]$
5. $M \sim \left[\begin{array}{cc|c} 1 & 2 & 3 \\ 0 & 1 & 0 \end{array}\right]$

**Correct:** 5
**Explain:** $R_1 := \frac{1}{3}R_1$ gives $(1, 2 \mid 3).$ Then $R_2 := R_2 - 4R_1$ gives $(4 - 4, -2 - 8, 12 - 12) = (0, -10 \mid 0).$ Finally $R_2 := -\frac{1}{10}R_2$ gives $(0, 1 \mid 0).$

---

## Check: Battle Royale

? Consider the augmented matrix $M$ given by

$$
M =
\left[\begin{array}{cc|c}
3 & -2 & 1 \\
6 & -4 & 2
\end{array}\right].
$$

Use the standard method of Gaussian elimination to reduce $M$ to row echelon form.

1. $M \sim \left[\begin{array}{cc|c} 1 & -2 & 1 \\ 0 & 0 & 0 \end{array}\right]$
2. $M \sim \left[\begin{array}{cc|c} 1 & -2 & 3 \\ 0 & 0 & 2 \end{array}\right]$
3. $M \sim \left[\begin{array}{cc|c} 1 & -\frac 2 3 & \frac 1 3 \\ 0 & 0 & 0 \end{array}\right]$
4. $M \sim \left[\begin{array}{cc|c} 1 & -\frac 2 3 & \frac 1 3 \\ 0 & 1 & 3 \end{array}\right]$
5. $M \sim \left[\begin{array}{cc|c} 3 & -2 & 1 \\ 0 & 0 & 4 \end{array}\right]$

**Correct:** 3
**Explain:** $R_1 := \frac{1}{3}R_1$ gives $(1, -\frac 2 3 \mid \frac 1 3).$ Then $R_2 := R_2 - 6R_1$ gives $(0, 0 \mid 0),$ since the second equation is exactly twice the first. The second row is a zero row.

---

## Check: Battle Royale

? Consider the matrices $A$ and $B$ below.

$$
A =
\begin{bmatrix}
1 & 3 & 3 \\
2 & 5 & 9 \\
{\color{blue}1} & {\color{blue}0} & {\color{blue}\bbox[lightgray,2pt]{-3}}
\end{bmatrix},
\qquad
B =
\begin{bmatrix}
2 & 3 & {\color{red}0} \\
5 & 5 & {\color{red}0} \\
{\color{blue}1} & {\color{blue}0} & {\color{blue}\bbox[lightgray,2pt]{-3}}
\end{bmatrix}
$$

By applying elementary row operations of the form $R_i := R_i + kR_3,$ the matrix $A$ can be transformed into the matrix $B.$ What are the elementary row operations?

1. $R_1 := R_1 - R_3$ and $R_2 := R_2 + 3R_3$
2. $R_1 := R_1 + R_3$ and $R_2 := R_2 + R_3$
3. $R_1 := R_1 - R_3$ and $R_2 := R_2 - 3R_3$
4. $R_1 := R_1 + R_3$ and $R_2 := R_2 - 3R_3$
5. $R_1 := R_1 + R_3$ and $R_2 := R_2 + 3R_3$

**Correct:** 5
**Explain:** Row 3 has a $-3$ in column 3. For row 1: add row 3, since $3 + (-3) = 0.$ For row 2: add $3$ times row 3, since $9 + 3(-3) = 0.$ Check: $1 + 1 = 2$ and $2 + 3(1) = 5.$

---

## Check: Battle Royale

? Consider the system of linear equations

$$
\left\{
\begin{array}{l}
x - 2y = 6 \\
5x - 5y = 15
\end{array}
\right.
$$

Use the standard method of Gaussian elimination to reduce the augmented matrix $M$ of the system to row echelon form, and then solve the linear system.

1. $M \sim \left[\begin{array}{cc|c} 1 & 2 & 6 \\ 0 & 1 & 3 \end{array}\right],$ $x = 0$ and $y = -3$
2. $M \sim \left[\begin{array}{cc|c} 1 & 1 & 3 \\ 0 & 1 & -2 \end{array}\right],$ $x = 0$ and $y = -3$
3. $M \sim \left[\begin{array}{cc|c} 1 & -1 & 5 \\ 0 & 1 & -3 \end{array}\right],$ $x = 0$ and $y = -3$
4. $M \sim \left[\begin{array}{cc|c} 1 & 5 & 6 \\ 0 & 1 & -4 \end{array}\right],$ $x = 0$ and $y = -3$
5. $M \sim \left[\begin{array}{cc|c} 1 & -2 & 6 \\ 0 & 1 & -3 \end{array}\right],$ $x = 0$ and $y = -3$

**Correct:** 5
**Explain:** $R_2 := R_2 - 5R_1$ gives $(5 - 5, -5 + 10, 15 - 30) = (0, 5 \mid -15).$ Then $R_2 := \frac{1}{5}R_2$ gives $(0, 1 \mid -3).$ So $y = -3,$ and $x - 2(-3) = 6$ gives $x = 0.$

---

## Check: Battle Royale

? Consider the system of linear equations

$$
\begin{cases}
x + 3y = 1 \\
2x + 6y = 3.
\end{cases}
$$

Use the standard method of Gaussian elimination to reduce the augmented matrix $M$ of the system to row echelon form, and then find the general solution of the linear system.

1. $\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} 1 - 3y \\ y \end{bmatrix}, \quad y \in (-\infty,\infty)$
2. $\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} -1 + 3y \\ y \end{bmatrix}, \quad y \in (-\infty,\infty)$
3. $\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} -1 - 3y \\ y \end{bmatrix}, \quad y \in (-\infty,\infty)$
4. No solution
5. $\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} 1 + 3y \\ y \end{bmatrix}, \quad y \in (-\infty,\infty)$

**Correct:** 4
**Explain:** $R_2 := R_2 - 2R_1$ gives $(0, 0 \mid 1),$ i.e. $0 = 1,$ which is false. The lines are parallel, so the system has no solution.

---

## Wrap-Up

You now have the full toolkit:

- **Elementary row operations** (swap, scale, add a multiple) preserve the solution set, while **column operations** generally do not.
- **Gaussian elimination** uses row operations to reduce the augmented matrix to row echelon form.
- A row $(0 \ 0 \mid c)$ with $c \neq 0$ signals **no solution**; a zero row signals a **free variable** and infinitely many solutions.

Keep practicing: the more fluent you are with these operations, the easier every later linear algebra topic will be.

---

## Check: Final

? Consider the system of linear equations

$$
\left\{
\begin{array}{l}
x + 2y = 4 \\
2x + 5y = 9
\end{array}
\right.
$$

Use the standard method of Gaussian elimination to reduce the augmented matrix $M$ of the system to row echelon form, and then solve the linear system.

1. $M \sim \left[\begin{array}{cc|c} 1 & 2 & 4 \\ 0 & 1 & 1 \end{array}\right],$ $x = 2$ and $y = 1$
2. $M \sim \left[\begin{array}{cc|c} 1 & 2 & 4 \\ 0 & 1 & -1 \end{array}\right],$ $x = 6$ and $y = -1$
3. $M \sim \left[\begin{array}{cc|c} 1 & 2 & 4 \\ 0 & 1 & 1 \end{array}\right],$ $x = 3$ and $y = 1$
4. $M \sim \left[\begin{array}{cc|c} 1 & 2 & 4 \\ 0 & 1 & 2 \end{array}\right],$ $x = 0$ and $y = 2$
5. $M \sim \left[\begin{array}{cc|c} 1 & 2 & 4 \\ 0 & 1 & -3 \end{array}\right],$ $x = 10$ and $y = -3$

**Correct:** 1
**Explain:** The augmented matrix is $\left[\begin{array}{cc|c} 1 & 2 & 4 \\ 2 & 5 & 9 \end{array}\right].$ Then $R_2 := R_2 - 2R_1$ gives $(2 - 2, \ 5 - 4 \mid 9 - 8) = (0, 1 \mid 1).$ So $y = 1,$ and $x + 2(1) = 4$ gives $x = 2.$

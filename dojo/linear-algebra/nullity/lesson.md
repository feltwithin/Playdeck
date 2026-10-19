---
topic: nullity
title: The nullity of a matrix
order: 620
kps:
  - key: nullity
    title: "Finding the nullity of a matrix as its number of non-pivot columns, which is its number of free variables"
    prerequisites: [rank/rank, null-space/null-space, basis-of-null-space/basis-of-null-space]
---

# Lesson: full
:: id=nullity-lesson minutes=16 title="The nullity of a matrix"

## Non-pivot columns count the dimension of the null space
:: role=tutorial kp=nullity

The rank counts the pivot columns. The **non-pivot** columns are the ones we have not used yet, and they count something too.

Take $B = \begin{bmatrix} 2 & 4 & 1 \\ 0 & 0 & 3 \\ 0 & 0 & 0 \end{bmatrix}$. It is in echelon form with pivots in columns $1$ and $3$. Column $2$ has none. To find $\operatorname{Null}(B)$ we solve $B\mathbf{x} = \mathbf{0}$:

$$2x_1 + 4x_2 + x_3 = 0, \qquad 3x_3 = 0.$$

The variables $x_1$ and $x_3$ belong to pivot columns, so they are basic. The variable $x_2$ belongs to the non-pivot column, so it is free. From the equations, $x_3 = 0$ and $x_1 = -2x_2$, so

$$\mathbf{x} = x_2 \begin{bmatrix} -2 \\ 1 \\ 0 \end{bmatrix}.$$

The null space has a basis with **one** vector, one for each free variable. The dimension of the null space is called the **nullity**:

$$\operatorname{nullity}(A) = \dim\operatorname{Null}(A) = \text{the number of non-pivot columns of } A.$$

Each column of $A$ is either a pivot column or a non-pivot column, so the two counts add up to the number of columns:

$$\operatorname{rank}(A) + \operatorname{nullity}(A) = \text{number of columns.}$$

---

## Example: from the pivot count
:: role=example kp=nullity id=nullity-sec1

A $6 \times 10$ matrix $A$ has $6$ pivot columns. Find $\operatorname{nullity}(A)$.

**Step 1: recall the rule.** The nullity is the number of non-pivot columns.

**Step 2: count.** The matrix has $10$ columns, and $6$ of them are pivot columns. So the number of non-pivot columns is $10 - 6 = 4$.

**Step 3: answer.** $\operatorname{nullity}(A) = 4$. The $6$ rows are not needed. The solutions of $A\mathbf{x} = \mathbf{0}$ have $4$ free variables.

---

:: role=check kp=nullity id=nullity-check-1a
? A $4 \times 11$ matrix $A$ has $4$ pivot columns. Find $\operatorname{nullity}(A)$.

**Answer:** 7

**Solution:**
**Step:** The nullity is the number of non-pivot columns. There are $11$ columns, and $4$ of them are pivot columns.
**Step:** So the number of non-pivot columns is $11 - 4 = 7$, and $\operatorname{nullity}(A) = 7$. Seven free variables, so a basis of $\operatorname{Null}(A)$ has $7$ vectors in $\mathbb{R}^{11}$.

---

:: role=check kp=nullity id=nullity-check-1b
? A $5 \times 8$ matrix $A$ has $3$ non-pivot columns. Find $\operatorname{nullity}(A)$.

**Answer:** 3

**Solution:**
**Step:** The nullity is the number of non-pivot columns. The question gives that number directly: it is $3$.
**Step:** So $\operatorname{nullity}(A) = 3$, and nothing needs to be subtracted. Subtracting $3$ from $8$ would count the pivot columns, which is the rank ($5$), not the nullity.

---

## Example: reading it off an echelon form
:: role=example kp=nullity id=nullity-sec2

Which of the following statements are true?

I. $\operatorname{nullity}(A) = 2$, where $A = \begin{bmatrix} 2 & 1 & 0 \\ 0 & 0 & 3 \\ 0 & 0 & 0 \end{bmatrix}$.

II. $\operatorname{nullity}(B) = 2$, where $B = \begin{bmatrix} 1 & 0 & 5 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix}$.

III. $\operatorname{nullity}(C) = 1$, where $C = \begin{bmatrix} 3 & 1 & 4 \\ 0 & 2 & 1 \\ 0 & 0 & 6 \end{bmatrix}$.

**Step 1: method.** All three matrices are in echelon form. The nullity is the number of columns that do not hold a pivot.

**Step 2: statement I.** $A$ has pivots $2$ and $3$, in columns $1$ and $3$. The only non-pivot column is column $2$, so $\operatorname{nullity}(A) = 1$. Statement I is false.

**Step 3: statement II.** $B$ has one pivot, in column $1$. Columns $2$ and $3$ are non-pivot columns, so $\operatorname{nullity}(B) = 2$. Statement II is true.

**Step 4: statement III.** $C$ has a pivot in each of its three columns, so there are no non-pivot columns and $\operatorname{nullity}(C) = 0$. Statement III is false.

**Step 5: answer.** Only statement II is true.

---

:: role=check kp=nullity id=nullity-check-2a
? Which of the following statements are true?

I. $\operatorname{nullity}(D) = 1$, where $D = \begin{bmatrix} 4 & 0 & 1 \\ 0 & 3 & 2 \\ 0 & 0 & 0 \end{bmatrix}$.

II. $\operatorname{nullity}(E) = 2$, where $E = \begin{bmatrix} 1 & 2 & 3 & 4 \\ 0 & 0 & 5 & 6 \\ 0 & 0 & 0 & 0 \end{bmatrix}$.

III. $\operatorname{nullity}(F) = 1$, where $F = \begin{bmatrix} 2 & 1 \\ 0 & 3 \end{bmatrix}$.

1. None
2. I only
3. I and II only
4. II and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** Each matrix is in echelon form, so the nullity is its number of non-pivot columns.
**Step:** $D$ has pivots in columns $1$ and $2$, so its one non-pivot column is column $3$, and $\operatorname{nullity}(D) = 1$. Statement I is true. $E$ has pivots in columns $1$ and $3$, so columns $2$ and $4$ are non-pivot, and $\operatorname{nullity}(E) = 2$. Statement II is true.
**Step:** $F$ has a pivot in both columns, so $\operatorname{nullity}(F) = 0$, not $1$. Statement III is false. So only I and II are true: option 3.

---

:: role=check kp=nullity id=nullity-check-2b
? Find the nullity of $G = \begin{bmatrix} 1 & 0 & 2 & 0 & 3 \\ 0 & 0 & 1 & 4 & 0 \\ 0 & 0 & 0 & 0 & 2 \end{bmatrix}$.

**Answer:** 2

**Solution:**
**Step:** The matrix is in echelon form, with pivots $1$, $1$ and $2$ in columns $1$, $3$ and $5$. The non-pivot columns are columns $2$ and $4$.
**Step:** So $\operatorname{nullity}(G) = 2$. Check: $\operatorname{rank}(G) + \operatorname{nullity}(G) = 3 + 2 = 5$, the number of columns.

---

## Example: by row reduction
:: role=example kp=nullity id=nullity-sec3

Find the nullity of $A = \begin{bmatrix} 1 & 2 & 0 & 3 \\ 2 & 4 & 1 & 7 \\ -1 & -2 & 1 & -1 \\ 0 & 0 & 2 & 2 \end{bmatrix}$.

**Step 1: plan.** Reduce $A$ to echelon form, then count the columns with no pivot.

**Step 2: clear column 1.** $R_2 := R_2 - 2R_1$ gives $[0\ \ 0\ \ 1\ \ 1]$ and $R_3 := R_3 + R_1$ gives $[0\ \ 0\ \ 1\ \ 2]$. Row $4$ stays $[0\ \ 0\ \ 2\ \ 2]$.

**Step 3: column 2.** Below row $1$, column $2$ is all zeros. It has no pivot, so we move on to column $3$.

**Step 4: column 3.** The pivot is the $1$ in row $2$. $R_3 := R_3 - R_2$ gives $[0\ \ 0\ \ 0\ \ 1]$ and $R_4 := R_4 - 2R_2$ gives $[0\ \ 0\ \ 0\ \ 0]$. The echelon form is

$$\begin{bmatrix} 1 & 2 & 0 & 3 \\ 0 & 0 & 1 & 1 \\ 0 & 0 & 0 & 1 \\ 0 & 0 & 0 & 0 \end{bmatrix}.$$

**Step 5: count.** The pivots are in columns $1$, $3$ and $4$. The only non-pivot column is column $2$, so $\operatorname{nullity}(A) = 1$. Check: $\operatorname{rank} + \operatorname{nullity} = 3 + 1 = 4$ columns.

---

:: role=check kp=nullity id=nullity-check-3a
? Find the nullity of $A = \begin{bmatrix} 1 & 1 & 2 & 0 \\ 2 & 2 & 5 & 1 \\ 3 & 3 & 7 & 1 \end{bmatrix}$.

**Answer:** 2

**Solution:**
**Step:** Reduce. $R_2 := R_2 - 2R_1$ gives $[0\ \ 0\ \ 1\ \ 1]$ and $R_3 := R_3 - 3R_1$ gives $[0\ \ 0\ \ 1\ \ 1]$. Then $R_3 := R_3 - R_2$ gives a zero row.
**Step:** The echelon form $\begin{bmatrix} 1 & 1 & 2 & 0 \\ 0 & 0 & 1 & 1 \\ 0 & 0 & 0 & 0 \end{bmatrix}$ has pivots in columns $1$ and $3$. The non-pivot columns are $2$ and $4$, so $\operatorname{nullity}(A) = 2$.

---

:: role=check kp=nullity id=nullity-check-3b
? Find the nullity of $A = \begin{bmatrix} 0 & 1 & 2 \\ 1 & 2 & 0 \\ 2 & 5 & 4 \end{bmatrix}$.

**Answer:** 0

**Solution:**
**Step:** The top-left entry is $0$, so swap $R_1$ and $R_2$: $\begin{bmatrix} 1 & 2 & 0 \\ 0 & 1 & 2 \\ 2 & 5 & 4 \end{bmatrix}$. Then $R_3 := R_3 - 2R_1$ gives $[0\ \ 1\ \ 4]$.
**Step:** $R_3 := R_3 - R_2$ gives $[0\ \ 0\ \ 2]$. Every column now has a pivot ($1$, $1$ and $2$), so there are no non-pivot columns.
**Step:** So $\operatorname{nullity}(A) = 0$. The only solution of $A\mathbf{x} = \mathbf{0}$ is $\mathbf{x} = \mathbf{0}$, and $\operatorname{Null}(A) = \{\mathbf{0}\}$.

---

# Lesson: recap
:: id=nullity-recap minutes=4 title="Recap: the nullity of a matrix"

## Nullity in one minute
:: role=tutorial kp=nullity

The **nullity** of $A$ is $\dim\operatorname{Null}(A)$. It is the number of non-pivot columns of $A$, which is the number of free variables of $A\mathbf{x} = \mathbf{0}$. Every column is a pivot or a non-pivot column, so $\operatorname{rank}(A) + \operatorname{nullity}(A)$ is the number of columns. When the matrix is not in echelon form, reduce it and look for the columns without a pivot.

**Fresh example.** For $A = \begin{bmatrix} 1 & 2 & 3 \\ 2 & 4 & 7 \end{bmatrix}$, $R_2 := R_2 - 2R_1$ gives $\begin{bmatrix} 1 & 2 & 3 \\ 0 & 0 & 1 \end{bmatrix}$. The pivots are in columns $1$ and $3$, so column $2$ is the only non-pivot column and $\operatorname{nullity}(A) = 1$.

---
topic: matrix-times-vector
title: Multiplying a matrix by a column vector
order: 240
kps:
  - key: matrix-times-vector
    title: "Multiplying a matrix by a column vector, with numbers or with variable entries"
    prerequisites: [dot-product-components, classify-matrices]
---

# Lesson: full
:: id=matrix-times-vector-lesson minutes=18 title="Multiplying a matrix by a column vector"

## Rows meet the column
:: role=tutorial kp=matrix-times-vector

To multiply a matrix $A$ by a column vector $\mathbf{x}$, we take each **row** of $A$ and form its **dot product** with $\mathbf{x}$: multiply the matching entries and add. Each row gives one number, and those numbers stacked in order form the answer, which is a new column vector.

$$\text{entry } i \text{ of } A\mathbf{x} = (\text{row } i \text{ of } A) \cdot \mathbf{x}.$$

So the answer has one entry per row of $A$. For this to work, every row of $A$ must have as many entries as $\mathbf{x}$ has, so a $2 \times 2$ matrix multiplies a vector with 2 entries.

---

## Example: a 2×2 matrix times a vector
:: role=example kp=matrix-times-vector id=matrix-times-vector-sec1

Find $A\mathbf{x}$, where

$$A = \begin{bmatrix} 2 & -1 \\ 4 & 3 \end{bmatrix}, \qquad \mathbf{x} = \begin{bmatrix} 5 \\ 2 \end{bmatrix}.$$

**Step 1: recall the rule.** Entry $i$ of $A\mathbf{x}$ is the dot product of row $i$ of $A$ with $\mathbf{x}$. The result has two entries, one for each row.

**Step 2: row 1.** The first row of $A$ is $(2, -1)$. Multiply it entry by entry with $(5, 2)$ and add:

$$2 \cdot 5 + (-1) \cdot 2 = 10 - 2 = 8.$$

**Step 3: row 2.** The second row is $(4, 3)$:

$$4 \cdot 5 + 3 \cdot 2 = 20 + 6 = 26.$$

**Step 4: stack the entries.**

$$A\mathbf{x} = \begin{bmatrix} 8 \\ 26 \end{bmatrix}$$

---

:: role=check kp=matrix-times-vector id=matrix-times-vector-lesson-check-1a
? Find $A\mathbf{x}$, where

$$A = \begin{bmatrix} 1 & 6 \\ -2 & 0 \end{bmatrix}, \qquad \mathbf{x} = \begin{bmatrix} 3 \\ -1 \end{bmatrix}.$$

Enter a $2 \times 1$ matrix.

**Answer:** \begin{pmatrix} -3 \\ -6 \end{pmatrix}

**Solution:**
**Step:** Each entry of $A\mathbf{x}$ is a row of $A$ dotted with $\mathbf{x}$. Row 1 gives $1 \cdot 3 + 6 \cdot (-1) = 3 - 6 = -3$.
**Step:** Row 2 gives $(-2) \cdot 3 + 0 \cdot (-1) = -6 + 0 = -6$. Stacking the two results gives the column vector above.

---

:: role=check kp=matrix-times-vector id=matrix-times-vector-lesson-check-1b
? Find $A\mathbf{x}$, where

$$A = \begin{bmatrix} 0 & 4 \\ 3 & -2 \end{bmatrix}, \qquad \mathbf{x} = \begin{bmatrix} 5 \\ 1 \end{bmatrix}.$$

Enter a $2 \times 1$ matrix.

**Answer:** \begin{pmatrix} 4 \\ 13 \end{pmatrix}

**Solution:**
**Step:** Dot each row with $\mathbf{x} = (5, 1)$. Row 1 is $(0, 4)$, so the first entry is $0 \cdot 5 + 4 \cdot 1 = 4$.
**Step:** Row 2 is $(3, -2)$, so the second entry is $3 \cdot 5 + (-2) \cdot 1 = 15 - 2 = 13$.

---

## Bigger matrices
:: role=tutorial kp=matrix-times-vector

Nothing changes when the matrix is larger. A $3 \times 3$ matrix has three rows, each with three entries, and the vector has three entries too. Each of the three dot products has three products to add, and the answer has three entries.

A small trap: when an entry of $\mathbf{x}$ is $0$ or negative, write the product out anyway (such as $5 \cdot 0 = 0$ or $2 \cdot (-3) = -6$) and then add, so no sign is lost.

---

## Example: a 3×3 matrix times a vector
:: role=example kp=matrix-times-vector id=matrix-times-vector-sec2

Find $A\mathbf{x}$, where

$$A = \begin{bmatrix} 1 & 2 & -3 \\ 0 & 5 & 1 \\ 4 & -2 & 0 \end{bmatrix}, \qquad \mathbf{x} = \begin{bmatrix} 2 \\ 1 \\ -1 \end{bmatrix}.$$

**Step 1: the rule.** Entry $i$ of $A\mathbf{x}$ is (row $i$ of $A$) $\cdot\ \mathbf{x}$. With three rows we get three entries.

**Step 2: row 1.** $1 \cdot 2 + 2 \cdot 1 + (-3)(-1) = 2 + 2 + 3 = 7$.

**Step 3: row 2.** $0 \cdot 2 + 5 \cdot 1 + 1 \cdot (-1) = 0 + 5 - 1 = 4$.

**Step 4: row 3.** $4 \cdot 2 + (-2) \cdot 1 + 0 \cdot (-1) = 8 - 2 + 0 = 6$.

**Step 5: stack.**

$$A\mathbf{x} = \begin{bmatrix} 7 \\ 4 \\ 6 \end{bmatrix}$$

---

:: role=check kp=matrix-times-vector id=matrix-times-vector-lesson-check-2a
? Find $A\mathbf{x}$, where

$$A = \begin{bmatrix} 2 & 0 & 1 \\ 1 & 1 & 1 \\ -1 & 3 & 2 \end{bmatrix}, \qquad \mathbf{x} = \begin{bmatrix} 3 \\ -2 \\ 4 \end{bmatrix}.$$

Enter a $3 \times 1$ matrix.

**Answer:** \begin{pmatrix} 10 \\ 5 \\ -1 \end{pmatrix}

**Solution:**
**Step:** Dot each row of $A$ with $\mathbf{x} = (3, -2, 4)$. Row 1: $2 \cdot 3 + 0 \cdot (-2) + 1 \cdot 4 = 6 + 0 + 4 = 10$. Row 2: $1 \cdot 3 + 1 \cdot (-2) + 1 \cdot 4 = 3 - 2 + 4 = 5$.
**Step:** Row 3: $(-1) \cdot 3 + 3 \cdot (-2) + 2 \cdot 4 = -3 - 6 + 8 = -1$. The three results stacked give the answer.

---

:: role=check kp=matrix-times-vector id=matrix-times-vector-lesson-check-2b
? A $1 \times 3$ row times a $3 \times 1$ column is a single number. Find

$$\begin{bmatrix} 1 & 2 & 3 \end{bmatrix} \begin{bmatrix} 4 \\ 5 \\ 6 \end{bmatrix}.$$

Enter the single entry of the result.

**Answer:** 32

**Solution:**
**Step:** The matrix has only one row, so the answer has only one entry: the dot product of that row with the column.
**Step:** $1 \cdot 4 + 2 \cdot 5 + 3 \cdot 6 = 4 + 10 + 18 = 32$.

---

## Matrices with variable entries
:: role=tutorial kp=matrix-times-vector

The rule is the same when the matrix contains letters. The dot products now give **expressions** instead of numbers, and we keep each product as it is: a letter times a number is just that letter with a coefficient, for example $a \cdot 3 = 3a$ and $d \cdot (-2) = -2d$.

Collect like terms at the end, but do not try to combine different letters.

---

## Example: a matrix with letters
:: role=example kp=matrix-times-vector id=matrix-times-vector-sec3

Find $K\mathbf{x}$, where

$$K = \begin{bmatrix} u & w \\ v & z \end{bmatrix}, \qquad \mathbf{x} = \begin{bmatrix} -1 \\ 4 \end{bmatrix}.$$

**Step 1: the rule.** Entry $i$ of $K\mathbf{x}$ is (row $i$ of $K$) $\cdot\ \mathbf{x}$, as before, only now the rows contain letters.

**Step 2: row 1.** The row is $(u, w)$, so the dot product is $u \cdot (-1) + w \cdot 4 = -u + 4w$.

**Step 3: row 2.** The row is $(v, z)$, so the dot product is $v \cdot (-1) + z \cdot 4 = -v + 4z$.

**Step 4: stack.**

$$K\mathbf{x} = \begin{bmatrix} -u + 4w \\ -v + 4z \end{bmatrix}$$

Each entry mixes only the letters from its own row, since a row of $K$ is only ever dotted with $\mathbf{x}$.

---

:: role=check kp=matrix-times-vector id=matrix-times-vector-lesson-check-3a
? Find $B\mathbf{y}$, where

$$B = \begin{bmatrix} a & 2a \\ b & -b \end{bmatrix}, \qquad \mathbf{y} = \begin{bmatrix} 3 \\ 1 \end{bmatrix}.$$

Enter a $2 \times 1$ matrix.

**Answer:** \begin{pmatrix} 5a \\ 2b \end{pmatrix}

**Solution:**
**Step:** Row 1 is $(a, 2a)$, so the first entry is $a \cdot 3 + 2a \cdot 1 = 3a + 2a = 5a$. Both terms contain the same letter, so they combine.
**Step:** Row 2 is $(b, -b)$, so the second entry is $b \cdot 3 + (-b) \cdot 1 = 3b - b = 2b$.

---

:: role=check kp=matrix-times-vector id=matrix-times-vector-lesson-check-3b
? Find $C\mathbf{y}$, where

$$C = \begin{bmatrix} x & y \\ y & x \end{bmatrix}, \qquad \mathbf{y} = \begin{bmatrix} 1 \\ -1 \end{bmatrix}.$$

Enter a $2 \times 1$ matrix.

**Answer:** \begin{pmatrix} x - y \\ y - x \end{pmatrix}

**Solution:**
**Step:** Row 1 is $(x, y)$, so the first entry is $x \cdot 1 + y \cdot (-1) = x - y$. Different letters do not combine, so we stop there.
**Step:** Row 2 is $(y, x)$, so the second entry is $y \cdot 1 + x \cdot (-1) = y - x$.

---

## The same product, column by column
:: role=tutorial kp=matrix-times-vector

There is a second, equivalent way to see $A\mathbf{x}$. The entries of $\mathbf{x}$ are **weights** for the **columns** of $A$:

$$A\mathbf{x} = x_1 (\text{column 1 of } A) + x_2 (\text{column 2 of } A) + \cdots$$

So $A\mathbf{x}$ is a **linear combination of the columns of $A$**, whose coefficients are the entries of $\mathbf{x}$. It always gives the same answer as the row method. It is useful when you want to see which columns a vector is picking out: a weight of $1$ on one column and $0$ on the others returns exactly that column.

---

## Example: column by column
:: role=example kp=matrix-times-vector id=matrix-times-vector-sec4

Find $A\mathbf{x}$ as a combination of the columns of $A$, where

$$A = \begin{bmatrix} 1 & 0 & 2 \\ -1 & 3 & 1 \\ 2 & 1 & 0 \end{bmatrix}, \qquad \mathbf{x} = \begin{bmatrix} 2 \\ -1 \\ 3 \end{bmatrix}.$$

**Step 1: the weights.** The entries of $\mathbf{x}$ are $2$, $-1$ and $3$, so we take $2$ of column 1, then $-1$ of column 2, then $3$ of column 3.

**Step 2: scale the columns.**

$$2\begin{bmatrix} 1 \\ -1 \\ 2 \end{bmatrix} - 1\begin{bmatrix} 0 \\ 3 \\ 1 \end{bmatrix} + 3\begin{bmatrix} 2 \\ 1 \\ 0 \end{bmatrix} = \begin{bmatrix} 2 \\ -2 \\ 4 \end{bmatrix} + \begin{bmatrix} 0 \\ -3 \\ -1 \end{bmatrix} + \begin{bmatrix} 6 \\ 3 \\ 0 \end{bmatrix}$$

**Step 3: add entry by entry.**

$$A\mathbf{x} = \begin{bmatrix} 8 \\ -2 \\ 3 \end{bmatrix}$$

**Check with the row method.** Row 1 gives $2 + 0 + 6 = 8$, row 2 gives $-2 - 3 + 3 = -2$ and row 3 gives $4 - 1 + 0 = 3$. They agree.

---

:: role=check kp=matrix-times-vector id=matrix-times-vector-lesson-check-4a
? Using the columns of $A$ as a combination, find $A\mathbf{x}$, where

$$A = \begin{bmatrix} 1 & -1 \\ 3 & 2 \end{bmatrix}, \qquad \mathbf{x} = \begin{bmatrix} 4 \\ -2 \end{bmatrix}.$$

Enter a $2 \times 1$ matrix.

**Answer:** \begin{pmatrix} 6 \\ 8 \end{pmatrix}

**Solution:**
**Step:** The weights are $4$ for column 1 and $-2$ for column 2, so $A\mathbf{x} = 4\begin{bmatrix} 1 \\ 3 \end{bmatrix} - 2\begin{bmatrix} -1 \\ 2 \end{bmatrix}$.
**Step:** Scaling gives $\begin{bmatrix} 4 \\ 12 \end{bmatrix}$ and $\begin{bmatrix} 2 \\ -4 \end{bmatrix}$, and adding gives $\begin{bmatrix} 6 \\ 8 \end{bmatrix}$. (Row check: $4 + 2 = 6$ and $12 - 4 = 8$.)

---

:: role=check kp=matrix-times-vector id=matrix-times-vector-lesson-check-4b
? Let $A = \begin{bmatrix} 3 & 1 \\ 2 & 5 \end{bmatrix}$. For which $\mathbf{x}$ is $A\mathbf{x}$ equal to the second column of $A$?

1. $\begin{bmatrix} 1 \\ 0 \end{bmatrix}$
2. $\begin{bmatrix} 0 \\ 1 \end{bmatrix}$
3. $\begin{bmatrix} 1 \\ 1 \end{bmatrix}$
4. $\begin{bmatrix} 0 \\ 0 \end{bmatrix}$
5. $\begin{bmatrix} 5 \\ 1 \end{bmatrix}$

**Correct:** 2

**Solution:**
**Step:** $A\mathbf{x} = x_1(\text{column 1}) + x_2(\text{column 2})$. To get exactly column 2 we need weight $0$ on column 1 and weight $1$ on column 2, so $\mathbf{x} = (0, 1)$.
**Step:** Check: $3 \cdot 0 + 1 \cdot 1 = 1$ and $2 \cdot 0 + 5 \cdot 1 = 5$, which is the second column $(1, 5)$. Option 1 would give the first column and option 3 the sum of both.

---

# Lesson: recap
:: id=matrix-times-vector-recap minutes=4 title="Recap: matrix times vector"

## Matrix times vector in one minute
:: role=tutorial kp=matrix-times-vector

To find $A\mathbf{x}$, dot each row of $A$ with $\mathbf{x}$ and stack the results; the answer has one entry per row. Letters in $A$ just give expressions. Equivalently, $A\mathbf{x}$ is the combination $x_1(\text{col }1) + x_2(\text{col }2) + \cdots$ of the columns of $A$.

**Fresh example.** $\begin{bmatrix} 2 & 3 \\ 1 & -1 \end{bmatrix}\begin{bmatrix} 4 \\ 2 \end{bmatrix} = \begin{bmatrix} 8 + 6 \\ 4 - 2 \end{bmatrix} = \begin{bmatrix} 14 \\ 2 \end{bmatrix}$.

---
topic: special-matrices
title: Zero, square, diagonal and identity matrices
order: 230
kps:
  - key: classify-matrices
    title: "Recognising zero, square, diagonal and identity matrices, row and column vectors, and the trace"
    prerequisites: [transpose-matrix]
---

# Lesson: full
:: id=special-matrices-lesson minutes=20 title="Zero, square, diagonal and identity matrices"

## Zero matrices
:: role=tutorial kp=classify-matrices

Some matrices turn up so often that they have names. The first is the **zero matrix**: an $m \times n$ matrix in which **every** entry is $0$. We write it $O_{m \times n}$, so $O_{2 \times 3}$ is the matrix with two rows, three columns and six zeros.

Notice what "every" means. One non-zero entry anywhere is enough to stop a matrix from being a zero matrix, however many zeros surround it. Also, a zero matrix does not have to be square: it can have any size.

---

## Example: spotting the zero matrices
:: role=example kp=classify-matrices id=classify-matrices-sec1

Which of the following are zero matrices?

$$P = \begin{bmatrix} 0 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix}$$

$$Q = \begin{bmatrix} 0 & 0 \\ 0 & -0.3 \end{bmatrix}$$

$$R = \begin{bmatrix} 0 \\ 0 \\ 0 \\ 0 \end{bmatrix}$$

**Step 1: recall the definition.** A matrix is a zero matrix exactly when all of its entries are $0$. So we scan each matrix and look for a single entry that is not $0$.

**Step 2: scan $P$.** All six entries are $0$, so $P$ is a zero matrix. It is $O_{2 \times 3}$.

**Step 3: scan $Q$.** Three entries are $0$ but the entry in row 2, column 2 is $-0.3 \neq 0$. One bad entry is enough, so $Q$ is **not** a zero matrix.

**Step 4: scan $R$.** All four entries are $0$. It has only one column, but that does not matter: $R = O_{4 \times 1}$.

**Conclusion.** Only $P$ and $R$ are zero matrices.

---

:: role=check kp=classify-matrices id=classify-matrices-lesson-check-1a
? Which of the following is a zero matrix?

1. $\begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix}$
2. $\begin{bmatrix} 0 & 0 & 0 & 0 \end{bmatrix}$
3. $\begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$
4. $\begin{bmatrix} 0 \\ 0.1 \\ 0 \end{bmatrix}$
5. $\begin{bmatrix} 0 & 0 \\ 0 & -2 \end{bmatrix}$

**Correct:** 2

**Solution:**
**Step:** A zero matrix has every entry equal to $0$, whatever its size. So we look for the option with no non-zero entry at all.
**Step:** Options 1, 3 and 5 each contain a $1$ or a $-2$, and option 4 contains $0.1$. Only option 2, the $1 \times 4$ matrix $O_{1 \times 4}$, has nothing but zeros.

---

:: role=check kp=classify-matrices id=classify-matrices-lesson-check-1b
? How many entries does the zero matrix $O_{3 \times 4}$ have?

**Answer:** 12

**Solution:**
**Step:** The matrix $O_{m \times n}$ has $m$ rows and $n$ columns, and each row holds $n$ entries, so there are $m \cdot n$ entries in all.
**Step:** For $O_{3 \times 4}$ this is $3 \cdot 4 = 12$ entries, every one of them $0$.

---

## Square matrices
:: role=tutorial kp=classify-matrices

A matrix is **square** when it has the same number of rows as columns, so it is $n \times n$ for some $n$. To test a matrix, count its rows, count its columns and compare the two numbers. The entries play no part: a square matrix may be full of zeros, and a matrix with a perfectly symmetric look may still fail the test if the counts differ.

A $1 \times 1$ matrix such as $\begin{bmatrix} 7 \end{bmatrix}$ counts as square, since $1 = 1$.

---

## Example: which matrices are square
:: role=example kp=classify-matrices id=classify-matrices-sec2

Which of the following are square matrices?

$$U = \begin{bmatrix} 4 & 1 \\ 0 & -2 \\ 3 & 3 \end{bmatrix}$$

$$V = \begin{bmatrix} 1 & 0 & 2 & 5 \\ 0 & 3 & 3 & 1 \end{bmatrix}$$

$$W = \begin{bmatrix} \sqrt{2} & 1 \\ -1 & 0 \end{bmatrix}$$

**Step 1: recall the test.** A matrix is square when its number of rows equals its number of columns.

**Step 2: count for $U$.** It has 3 rows and 2 columns, so it is $3 \times 2$. The counts differ, so $U$ is not square.

**Step 3: count for $V$.** It has 2 rows and 4 columns, so it is $2 \times 4$. Not square.

**Step 4: count for $W$.** It has 2 rows and 2 columns, so it is $2 \times 2$. The counts match, so $W$ is square. (The $\sqrt 2$ is irrelevant: only the shape matters.)

**Conclusion.** Only $W$ is a square matrix.

---

:: role=check kp=classify-matrices id=classify-matrices-lesson-check-2a
? Which of the following is a square matrix?

1. a matrix with 3 rows and 4 columns
2. a matrix with 5 rows and 5 columns
3. a matrix with 1 row and 4 columns
4. a matrix with 4 rows and 1 column
5. a matrix with 2 rows and 6 columns

**Correct:** 2

**Solution:**
**Step:** A square matrix has as many rows as columns. We compare the two counts in each option.
**Step:** Options 1, 3, 4 and 5 have counts $3, 4$; $1, 4$; $4, 1$ and $2, 6$, which are all different. Only option 2, with $5$ rows and $5$ columns, is square.

---

:: role=check kp=classify-matrices id=classify-matrices-lesson-check-2b
? A square matrix has 6 rows. How many entries does it have?

**Answer:** 36

**Solution:**
**Step:** A square matrix with 6 rows also has 6 columns, so it is $6 \times 6$. The number of entries is rows times columns.
**Step:** That gives $6 \cdot 6 = 36$ entries.

---

## Diagonal and identity matrices
:: role=tutorial kp=classify-matrices

The **main diagonal** of a square matrix is the line of entries from the top-left corner to the bottom-right corner: $a_{11}, a_{22}, \ldots, a_{nn}$.

A square matrix is **diagonal** when every entry **off** the main diagonal is $0$. The entries on the diagonal can be anything, including $0$.

An **identity matrix** is the diagonal matrix whose diagonal entries are all $1$. We write $I_n$ for the $n \times n$ one, for example

$$I_3 = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}.$$

So every identity matrix is diagonal, but a diagonal matrix such as $\begin{bmatrix} 5 & 0 \\ 0 & 5 \end{bmatrix}$ is not an identity matrix, because its diagonal entries are not $1$. Both kinds must be square.

---

## Example: diagonal or identity
:: role=example kp=classify-matrices id=classify-matrices-sec3

Which of the following are diagonal matrices? Which are identity matrices?

$$A = \begin{bmatrix} 2 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & -1 \end{bmatrix}$$

$$B = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}$$

$$C = \begin{bmatrix} 1 & 2 \\ 0 & 1 \end{bmatrix}$$

$$D = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \end{bmatrix}$$

**Step 1: recall the definitions.** A diagonal matrix is square and has $0$ in every position off the main diagonal. An identity matrix is diagonal with $1$ in every diagonal position.

**Step 2: $A$.** It is $3 \times 3$, so it is square. Every off-diagonal entry is $0$, and it does not matter that one diagonal entry is also $0$. So $A$ is diagonal. Its diagonal entries are $2, 0, -1$, not all $1$, so it is not an identity matrix.

**Step 3: $B$.** Square, off-diagonal entries $0$, diagonal entries $1, 1$. So $B$ is diagonal and it is the identity matrix $I_2$.

**Step 4: $C$.** Square, but the entry in row 1, column 2 is $2 \neq 0$ and it lies off the diagonal. So $C$ is neither diagonal nor an identity matrix.

**Step 5: $D$.** It is $2 \times 3$, not square, so it is neither, even though its entries look like an identity matrix.

**Conclusion.** $A$ and $B$ are diagonal; only $B$ is an identity matrix.

---

:: role=check kp=classify-matrices id=classify-matrices-lesson-check-3a
? Enter the identity matrix $I_3$.

**Answer:** \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}

**Solution:**
**Step:** $I_3$ is the $3 \times 3$ diagonal matrix whose diagonal entries are all $1$, so $a_{11} = a_{22} = a_{33} = 1$.
**Step:** Every entry off the diagonal is $0$. Filling in row by row gives the matrix above, which has $1$s on the line from top-left to bottom-right and $0$s elsewhere.

---

:: role=check kp=classify-matrices id=classify-matrices-lesson-check-3b
? Which of the following is a diagonal matrix?

1. $\begin{bmatrix} 3 & 1 \\ 0 & 3 \end{bmatrix}$
2. $\begin{bmatrix} 0 & 2 \\ 2 & 0 \end{bmatrix}$
3. $\begin{bmatrix} -4 & 0 & 0 \\ 0 & 7 & 0 \end{bmatrix}$
4. $\begin{bmatrix} -4 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 9 \end{bmatrix}$
5. $\begin{bmatrix} 1 & 1 & 1 \\ 1 & 1 & 1 \\ 1 & 1 & 1 \end{bmatrix}$

**Correct:** 4

**Solution:**
**Step:** A diagonal matrix is square with $0$ in every off-diagonal position. We test each option in turn.
**Step:** Option 1 has a $1$ above the diagonal. Option 2 has $2$s off the diagonal. Option 3 is $2 \times 3$, so it is not square. Option 5 has $1$s off the diagonal.
**Step:** Option 4 is $3 \times 3$ with every off-diagonal entry $0$. Its middle diagonal entry is $0$, which is allowed, so it is diagonal.

---

## Row vectors, column vectors and other shapes
:: role=tutorial kp=classify-matrices

Two more shapes have their own names. A matrix with **one row** is a **row vector**, such as $\begin{bmatrix} -3 & 0 & 1 \end{bmatrix}$. A matrix with **one column** is a **column vector**, such as $\begin{bmatrix} 1 \\ 5 \\ -2 \end{bmatrix}$.

To name a matrix, check its shape first (how many rows and columns), then its entries. If it fits none of the names, we simply call it a general matrix.

---

## Example: describing a matrix
:: role=example kp=classify-matrices id=classify-matrices-sec4

Which of the following best describes the matrix $M$?

$$M = \begin{bmatrix} 0 & 0 \\ 0 & 0 \\ 0 & 0 \\ 0 & 0 \\ 0 & 0 \end{bmatrix}$$

The options are: a row vector, a column vector, an identity matrix, a zero matrix, or a square matrix.

**Step 1: read the shape.** $M$ has 5 rows and 2 columns. It has more than one row and more than one column, so it is neither a row vector nor a column vector. The counts differ, so it is not square either, and so it cannot be an identity matrix.

**Step 2: read the entries.** Every entry is $0$, so $M$ is a zero matrix, namely $O_{5 \times 2}$.

**Conclusion.** The best description is a zero matrix.

---

:: role=check kp=classify-matrices id=classify-matrices-lesson-check-4a
? Which of the following are row vectors?

$$E = \begin{bmatrix} 4 & 0 & -1 \end{bmatrix}$$

$$F = \begin{bmatrix} 4 \\ 0 \\ -1 \end{bmatrix}$$

$$G = \begin{bmatrix} 4 & 0 & -1 \\ 4 & 0 & -1 \end{bmatrix}$$

1. $E$ only
2. $F$ only
3. $E$ and $F$ only
4. $E$ and $G$ only
5. $G$ only

**Correct:** 1

**Solution:**
**Step:** A row vector has exactly one row. We count rows for each matrix.
**Step:** $E$ has one row (and three columns), so it is a row vector. $F$ has three rows and one column, which makes it a column vector. $G$ has two rows. So only $E$ is a row vector.

---

:: role=check kp=classify-matrices id=classify-matrices-lesson-check-4b
? A matrix has 6 rows and 1 column. Which of the following describes it?

1. a row vector
2. a column vector
3. a square matrix
4. an identity matrix
5. a diagonal matrix

**Correct:** 2

**Solution:**
**Step:** A matrix with a single column is a column vector, and this one has one column.
**Step:** It is not a row vector (6 rows, not 1) and not square ($6 \neq 1$). Since diagonal and identity matrices must be square, neither of those can hold either.

---

## The trace of a square matrix
:: role=tutorial kp=classify-matrices

The main diagonal gives one more useful number. The **trace** of a square matrix $A$, written $\operatorname{tr}(A)$, is the **sum of its diagonal entries**:

$$\operatorname{tr}(A) = a_{11} + a_{22} + \cdots + a_{nn}.$$

The trace is only defined for square matrices. It also behaves well with the operations we have met:

$$\operatorname{tr}(A \pm B) = \operatorname{tr}(A) \pm \operatorname{tr}(B), \qquad \operatorname{tr}(cA) = c\,\operatorname{tr}(A), \qquad \operatorname{tr}(A^T) = \operatorname{tr}(A).$$

The last rule holds because transposing leaves the main diagonal exactly where it is.

---

## Example: the trace of a combination
:: role=example kp=classify-matrices id=classify-matrices-sec5

Let

$$P = \begin{bmatrix} 2 & 4 & 1 \\ 0 & -3 & 5 \\ 6 & 1 & 7 \end{bmatrix}, \qquad Q = \begin{bmatrix} 1 & 0 & 2 \\ 3 & 4 & -1 \\ 2 & 5 & 6 \end{bmatrix}.$$

Find $\operatorname{tr}(2P - 3Q^T)$.

**Step 1: choose the method.** We could build $2P - 3Q^T$ and add its diagonal, but the trace rules let us skip that. The trace of a difference is the difference of traces, a scalar factor comes out, and $\operatorname{tr}(Q^T) = \operatorname{tr}(Q)$. So

$$\operatorname{tr}(2P - 3Q^T) = 2\operatorname{tr}(P) - 3\operatorname{tr}(Q).$$

**Step 2: the traces.** Reading the diagonals, $\operatorname{tr}(P) = 2 + (-3) + 7 = 6$ and $\operatorname{tr}(Q) = 1 + 4 + 6 = 11$.

**Step 3: combine.** $2 \cdot 6 - 3 \cdot 11 = 12 - 33 = -21$.

**Check.** Build the matrix directly: its diagonal entries are $2 \cdot 2 - 3 \cdot 1 = 1$, $2(-3) - 3 \cdot 4 = -18$ and $2 \cdot 7 - 3 \cdot 6 = -4$. They sum to $1 - 18 - 4 = -21$, as before.

---

:: role=check kp=classify-matrices id=classify-matrices-lesson-check-5a
? Find $\operatorname{tr}(A)$, where

$$A = \begin{bmatrix} 5 & -2 & 0 \\ 1 & 3 & 8 \\ 4 & 9 & -6 \end{bmatrix}.$$

**Answer:** 2

**Solution:**
**Step:** The trace is the sum of the diagonal entries, $\operatorname{tr}(A) = a_{11} + a_{22} + a_{33}$. The diagonal of $A$ is $5, 3, -6$.
**Step:** The sum is $5 + 3 + (-6) = 2$. The off-diagonal entries ($-2$, $8$, $9$ and so on) play no part.

---

:: role=check kp=classify-matrices id=classify-matrices-lesson-check-5b
? Let $S$ and $T$ be $3 \times 3$ matrices with $\operatorname{tr}(S) = 4$ and $\operatorname{tr}(T) = 9$. Find $\operatorname{tr}(5S - T^T)$.

**Answer:** 11

**Solution:**
**Step:** By the trace rules, $\operatorname{tr}(5S - T^T) = 5\operatorname{tr}(S) - \operatorname{tr}(T^T)$, and $\operatorname{tr}(T^T) = \operatorname{tr}(T)$ because transposing keeps the diagonal.
**Step:** So the value is $5 \cdot 4 - 9 = 20 - 9 = 11$.

---

# Lesson: recap
:: id=special-matrices-recap minutes=4 title="Recap: special matrices"

## Special matrices in one minute
:: role=tutorial kp=classify-matrices

A **zero matrix** $O_{m \times n}$ has only $0$ entries. A matrix is **square** when rows $=$ columns. A square matrix is **diagonal** if all off-diagonal entries are $0$, and the **identity** $I_n$ is the diagonal matrix with all diagonal entries $1$. One row makes a **row vector**, one column a **column vector**. The **trace** is the sum of the diagonal entries of a square matrix, and $\operatorname{tr}(A^T) = \operatorname{tr}(A)$.

**Fresh example.** $\begin{bmatrix} 4 & 0 \\ 0 & 0 \end{bmatrix}$ is square and diagonal (a zero on the diagonal is allowed) but not an identity matrix, and its trace is $4$.

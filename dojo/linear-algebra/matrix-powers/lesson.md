---
topic: matrix-powers
title: Powers of matrices
order: 270
kps:
  - key: matrix-powers
    title: "Finding powers of a square matrix, evaluating matrix polynomials, and spotting patterns in powers"
    prerequisites: [multiply-matrices, scalar-multiply-matrices, add-subtract-matrices, classify-matrices]
---

# Lesson: full
:: id=matrix-powers-lesson minutes=18 title="Powers of matrices"

## A power is repeated multiplication
:: role=tutorial kp=matrix-powers

For a number, $x^3$ means $x \cdot x \cdot x$. A matrix works the same way:

$$A^n = \underbrace{A \cdot A \cdots A}_{n \text{ factors}}.$$

For $A \cdot A$ to be defined, the columns of $A$ must equal its rows, so **only square matrices have powers**. We also define $A^0 = I$, the identity matrix of the same size, just as $x^0 = 1$.

The practical advice is the same as for numbers: build up from small powers. Compute $A^2 = A \cdot A$ once, then use it. For example, $A^4 = A^2 \cdot A^2$ needs only two multiplications, while multiplying $A$ in four times needs three.

---

## Example: finding $A^4$
:: role=example kp=matrix-powers id=matrix-powers-sec1

Find $A^4$, where

$$A = \begin{bmatrix} 2 & 1 \\ 0 & -1 \end{bmatrix}.$$

**Step 1: plan.** $A^4 = A^2 \cdot A^2$, so we square $A$ once and then square the result.

**Step 2: find $A^2$.** Dot each row of $A$ with each column of $A$:

$$A^2 = \begin{bmatrix} 2 \cdot 2 + 1 \cdot 0 & 2 \cdot 1 + 1 \cdot (-1) \\ 0 \cdot 2 + (-1) \cdot 0 & 0 \cdot 1 + (-1)(-1) \end{bmatrix} = \begin{bmatrix} 4 & 1 \\ 0 & 1 \end{bmatrix}.$$

**Step 3: square $A^2$.**

$$A^4 = \begin{bmatrix} 4 & 1 \\ 0 & 1 \end{bmatrix}\begin{bmatrix} 4 & 1 \\ 0 & 1 \end{bmatrix} = \begin{bmatrix} 16 & 4 + 1 \\ 0 & 1 \end{bmatrix} = \begin{bmatrix} 16 & 5 \\ 0 & 1 \end{bmatrix}$$

---

:: role=check kp=matrix-powers id=matrix-powers-lesson-check-1a
? Find $A^2$, where

$$A = \begin{bmatrix} 1 & 3 \\ -2 & 0 \end{bmatrix}.$$

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} -5 & 3 \\ -2 & -6 \end{pmatrix}

**Solution:**
**Step:** $A^2 = A \cdot A$. Row 1 of $A$ is $(1, 3)$, so the first row of the answer is $1 \cdot 1 + 3 \cdot (-2) = -5$ and $1 \cdot 3 + 3 \cdot 0 = 3$.
**Step:** Row 2 is $(-2, 0)$, so the second row is $(-2) \cdot 1 + 0 \cdot (-2) = -2$ and $(-2) \cdot 3 + 0 \cdot 0 = -6$.

---

:: role=check kp=matrix-powers id=matrix-powers-lesson-check-1b
? Find $A^3$, where

$$A = \begin{bmatrix} 1 & 1 \\ 0 & 2 \end{bmatrix}.$$

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} 1 & 7 \\ 0 & 8 \end{pmatrix}

**Solution:**
**Step:** Build up: first $A^2 = \begin{bmatrix} 1 & 1 \\ 0 & 2 \end{bmatrix}\begin{bmatrix} 1 & 1 \\ 0 & 2 \end{bmatrix} = \begin{bmatrix} 1 & 3 \\ 0 & 4 \end{bmatrix}$.
**Step:** Then $A^3 = A^2 \cdot A = \begin{bmatrix} 1 & 3 \\ 0 & 4 \end{bmatrix}\begin{bmatrix} 1 & 1 \\ 0 & 2 \end{bmatrix} = \begin{bmatrix} 1 & 1 + 6 \\ 0 & 8 \end{bmatrix} = \begin{bmatrix} 1 & 7 \\ 0 & 8 \end{bmatrix}$.

---

## Polynomials of a matrix
:: role=tutorial kp=matrix-powers

Since we can take powers of a square matrix, we can plug a matrix into a polynomial. There is one rule to remember: **a constant term becomes a multiple of $I$**, because $A^2 + 4A + 3$ would add a number to a matrix, which makes no sense. So for $f(X) = X^2 + 4X + 3$ we write

$$f(A) = A^2 + 4A + 3I.$$

The steps are: compute the powers, scale each by its coefficient, and add the resulting matrices entry by entry. All the matrices involved are the same size as $A$.

---

## Example: evaluating a matrix polynomial
:: role=example kp=matrix-powers id=matrix-powers-sec2

Find $f(D)$, where $f(X) = X^2 - 3X + 4$ and

$$D = \begin{bmatrix} 2 & -1 \\ 3 & 0 \end{bmatrix}.$$

**Step 1: put the constant in matrix form.** The constant $4$ becomes $4I$, so $f(D) = D^2 - 3D + 4I$.

**Step 2: find $D^2$.**

$$D^2 = \begin{bmatrix} 2 \cdot 2 + (-1) \cdot 3 & 2 \cdot (-1) + (-1) \cdot 0 \\ 3 \cdot 2 + 0 \cdot 3 & 3 \cdot (-1) + 0 \cdot 0 \end{bmatrix} = \begin{bmatrix} 1 & -2 \\ 6 & -3 \end{bmatrix}.$$

**Step 3: scale each piece.** $-3D = \begin{bmatrix} -6 & 3 \\ -9 & 0 \end{bmatrix}$ and $4I = \begin{bmatrix} 4 & 0 \\ 0 & 4 \end{bmatrix}$.

**Step 4: add entry by entry.**

$$f(D) = \begin{bmatrix} 1 & -2 \\ 6 & -3 \end{bmatrix} + \begin{bmatrix} -6 & 3 \\ -9 & 0 \end{bmatrix} + \begin{bmatrix} 4 & 0 \\ 0 & 4 \end{bmatrix} = \begin{bmatrix} -1 & 1 \\ -3 & 1 \end{bmatrix}$$

---

:: role=check kp=matrix-powers id=matrix-powers-lesson-check-2a
? Find $f(C)$, where $f(X) = X^2 - 2X + 5$ and

$$C = \begin{bmatrix} 1 & 2 \\ 0 & 3 \end{bmatrix}.$$

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} 4 & 4 \\ 0 & 8 \end{pmatrix}

**Solution:**
**Step:** The constant becomes $5I$, so $f(C) = C^2 - 2C + 5I$. We find $C^2 = \begin{bmatrix} 1 & 2 + 6 \\ 0 & 9 \end{bmatrix} = \begin{bmatrix} 1 & 8 \\ 0 & 9 \end{bmatrix}$.
**Step:** Then $-2C = \begin{bmatrix} -2 & -4 \\ 0 & -6 \end{bmatrix}$ and $5I = \begin{bmatrix} 5 & 0 \\ 0 & 5 \end{bmatrix}$, and adding the three gives $\begin{bmatrix} 1 - 2 + 5 & 8 - 4 + 0 \\ 0 & 9 - 6 + 5 \end{bmatrix} = \begin{bmatrix} 4 & 4 \\ 0 & 8 \end{bmatrix}$.

---

:: role=check kp=matrix-powers id=matrix-powers-lesson-check-2b
? Find $f(C)$, where $f(X) = -X^2 + 4X + 3$ and

$$C = \begin{bmatrix} 2 & -1 \\ 1 & 1 \end{bmatrix}.$$

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} 8 & -1 \\ 1 & 7 \end{pmatrix}

**Solution:**
**Step:** Here $f(C) = -C^2 + 4C + 3I$. First $C^2 = \begin{bmatrix} 4 - 1 & -2 - 1 \\ 2 + 1 & -1 + 1 \end{bmatrix} = \begin{bmatrix} 3 & -3 \\ 3 & 0 \end{bmatrix}$, so $-C^2 = \begin{bmatrix} -3 & 3 \\ -3 & 0 \end{bmatrix}$.
**Step:** Also $4C = \begin{bmatrix} 8 & -4 \\ 4 & 4 \end{bmatrix}$ and $3I = \begin{bmatrix} 3 & 0 \\ 0 & 3 \end{bmatrix}$. Adding the three: $\begin{bmatrix} -3 + 8 + 3 & 3 - 4 + 0 \\ -3 + 4 + 0 & 0 + 4 + 3 \end{bmatrix} = \begin{bmatrix} 8 & -1 \\ 1 & 7 \end{bmatrix}$.

---

## Spotting a pattern
:: role=tutorial kp=matrix-powers

Sometimes a matrix has a short cycle: a small power is something simple, such as $I$, the zero matrix, or the matrix itself. Once that happens, all higher powers follow, without any more multiplication.

- If $A^2 = I$, then $A^3 = A$, $A^4 = I$, and so on: the powers alternate $A, I, A, I, \dots$
- If $A^2 = 0$, then every higher power is $0$ too, because it contains the factor $A^2$.
- If $A^2 = A$, then every power equals $A$.

So we compute $A^2$ first and look at it before doing any more work.

---

## Example: powers that cycle
:: role=example kp=matrix-powers id=matrix-powers-sec3

Find $B^2$ and then $B^{9}$, where

$$B = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}.$$

**Step 1: compute $B^2$.**

$$B^2 = \begin{bmatrix} 0 \cdot 0 + 1 \cdot 1 & 0 \cdot 1 + 1 \cdot 0 \\ 1 \cdot 0 + 0 \cdot 1 & 1 \cdot 1 + 0 \cdot 0 \end{bmatrix} = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix} = I.$$

**Step 2: use the cycle.** Since $B^2 = I$, any even power is a power of $I$, so it is $I$. An odd power has one factor of $B$ left over.

**Step 3: write $9$ as $2 \cdot 4 + 1$.**

$$B^9 = (B^2)^4 \cdot B = I^4 B = B = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}.$$

We found a ninth power with one multiplication.

---

:: role=check kp=matrix-powers id=matrix-powers-lesson-check-3a
? Find $C^5$, where

$$C = \begin{bmatrix} 1 & 1 \\ -1 & -1 \end{bmatrix}.$$

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}

**Solution:**
**Step:** Start with $C^2 = \begin{bmatrix} 1 - 1 & 1 - 1 \\ -1 + 1 & -1 + 1 \end{bmatrix} = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}$.
**Step:** Since $C^2 = 0$, we have $C^5 = C^2 \cdot C^3 = 0 \cdot C^3 = 0$. The answer is the $2 \times 2$ zero matrix.

---

:: role=check kp=matrix-powers id=matrix-powers-lesson-check-3b
? Find $Q^6$, where

$$Q = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}.$$

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} -1 & 0 \\ 0 & -1 \end{pmatrix}

**Solution:**
**Step:** $Q^2 = \begin{bmatrix} 0 - 1 & 0 + 0 \\ 0 + 0 & -1 + 0 \end{bmatrix} = \begin{bmatrix} -1 & 0 \\ 0 & -1 \end{bmatrix} = -I$.
**Step:** Then $Q^6 = (Q^2)^3 = (-I)^3 = -I^3 = -I$, which is the matrix above.

---

# Lesson: recap
:: id=matrix-powers-recap minutes=4 title="Recap: powers of matrices"

## Matrix powers in one minute
:: role=tutorial kp=matrix-powers

Only square matrices have powers. $A^n$ is $A$ multiplied by itself $n$ times, and $A^0 = I$. Build up with $A^2$, then $A^2 \cdot A^2$, and so on. In a polynomial, a constant term becomes a multiple of $I$. Always look at $A^2$ for a cycle: $A^2 = I$, $A^2 = 0$ or $A^2 = A$ settle all higher powers.

**Fresh example.** If $A = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$, then $A^2 = \begin{bmatrix} 1 & 2 \\ 0 & 1 \end{bmatrix}$, and $A^3 = A^2 A = \begin{bmatrix} 1 & 3 \\ 0 & 1 \end{bmatrix}$.

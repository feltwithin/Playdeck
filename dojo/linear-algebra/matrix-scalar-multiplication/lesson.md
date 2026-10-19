---
topic: matrix-scalar-multiplication
title: Multiplying a matrix by a number
order: 215
kps:
  - key: scalar-multiply-matrices
    title: "Multiplying a matrix by a scalar, finding the scalar, and combining scaled matrices"
    prerequisites: [add-subtract-matrices]
---

# Lesson: full
:: id=matrix-scalar-multiplication-lesson minutes=14 title="Multiplying a matrix by a number"

## Scaling every entry
:: role=tutorial kp=scalar-multiply-matrices

A number, in this setting, is called a **scalar**. To multiply a matrix by a scalar $c$, **multiply every entry by $c$.** If $A$ has entries $a_{ij}$, then $cA$ is the matrix of the same size with entries

$$(cA)_{ij} = c \cdot a_{ij}.$$

Nothing is added or removed, so $cA$ has exactly the size of $A$. The scalar is written on the left, as in $3A$. It multiplies **all** the entries, including the zeros (which stay zero) and the negative ones (whose signs follow the usual rules for multiplying numbers).

---

## Example: multiplying by a scalar
:: role=example kp=scalar-multiply-matrices id=scalar-multiply-matrices-sec1

Calculate $-4A$, where

$$A = \begin{bmatrix} 3 & -1 \\ 0 & 5 \\ 2 & -6 \end{bmatrix}.$$

**Step 1: read the rule.** $-4A$ means every entry of $A$ is multiplied by $-4$. $A$ is $3 \times 2$, so the answer is $3 \times 2$.

**Step 2: multiply each entry.** Keep the scalar in front of each entry so the signs are visible:

$$-4A = \begin{bmatrix} (-4)(3) & (-4)(-1) \\ (-4)(0) & (-4)(5) \\ (-4)(2) & (-4)(-6) \end{bmatrix}.$$

**Step 3: work out the products.** A negative times a positive is negative, and a negative times a negative is positive. Zero stays zero.

$$-4A = \begin{bmatrix} -12 & 4 \\ 0 & -20 \\ -8 & 24 \end{bmatrix}$$

---

:: role=check kp=scalar-multiply-matrices id=scalar-multiply-matrices-lesson-check-1a
? Calculate $6A$, where

$$A = \begin{bmatrix} 1 & -2 \\ 0 & 3 \end{bmatrix}.$$

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} 6 & -12 \\ 0 & 18 \end{pmatrix}

**Solution:**
**Step:** Scalar multiplication multiplies every entry of the matrix by the scalar: $(6A)_{ij} = 6\,a_{ij}$.
**Step:** $6 \cdot 1 = 6$, $6 \cdot (-2) = -12$, $6 \cdot 0 = 0$ and $6 \cdot 3 = 18$. The size stays $2 \times 2$.

---

:: role=check kp=scalar-multiply-matrices id=scalar-multiply-matrices-lesson-check-1b
? Calculate $\tfrac12 B$, where

$$B = \begin{bmatrix} 8 & -6 & 2 \\ 4 & 0 & -10 \end{bmatrix}.$$

Enter a $2 \times 3$ matrix.

**Answer:** \begin{pmatrix} 4 & -3 & 1 \\ 2 & 0 & -5 \end{pmatrix}

**Solution:**
**Step:** The rule is the same for a fraction: multiply each entry by $\tfrac12$. Multiplying by $\tfrac12$ is the same as halving.
**Step:** Row 1: $\tfrac12 \cdot 8 = 4$, $\tfrac12 \cdot (-6) = -3$, $\tfrac12 \cdot 2 = 1$. Row 2: $\tfrac12 \cdot 4 = 2$, $0$ stays $0$, and $\tfrac12 \cdot (-10) = -5$.

---

## Finding the scalar
:: role=tutorial kp=scalar-multiply-matrices

Sometimes the answer is given and the scalar is the unknown: $kA = B$ with $A$ and $B$ known. Since $kA$ has entries $k\,a_{ij}$, the equation says that **for every position, $k\,a_{ij} = b_{ij}$.**

So we pick one position where $a_{ij} \ne 0$ and solve the one equation $k \cdot a_{ij} = b_{ij}$ for $k$. Do not pick a position where $a_{ij} = 0$: there the equation reads $0 = b_{ij}$ and tells us nothing about $k$. If the two matrices really are related by a scalar, every other position gives the same $k$, which makes a good check.

---

## Example: finding the scalar
:: role=example kp=scalar-multiply-matrices id=scalar-multiply-matrices-sec2

If $kA = B$, where

$$A = \begin{bmatrix} 5 & -10 \\ 15 & 0 \end{bmatrix}, \qquad B = \begin{bmatrix} 2 & -4 \\ 6 & 0 \end{bmatrix},$$

find $k$.

**Step 1: write what $kA = B$ says.** The entries of $kA$ are $5k$, $-10k$, $15k$ and $0$, and they must equal $2$, $-4$, $6$ and $0$ in the same positions.

**Step 2: choose a position with a nonzero entry of $A$.** The top-left entry is $5$, so $5k = 2$. Dividing by $5$ gives $k = \tfrac25$. (The bottom-right position gives $0 \cdot k = 0$, true for every $k$, so it cannot help.)

**Step 3: check with another position.** Top-right: $-10k = -10 \cdot \tfrac25 = -4$, which matches $B$. Bottom-left: $15 \cdot \tfrac25 = 6$, which matches too. So $k = \tfrac25$.

---

:: role=check kp=scalar-multiply-matrices id=scalar-multiply-matrices-lesson-check-2a
? If $kA = B$, where $A = \begin{bmatrix} -3 & 9 \end{bmatrix}$ and $B = \begin{bmatrix} 1 & -3 \end{bmatrix}$, find $k$.

**Answer:** -\frac{1}{3}

**Solution:**
**Step:** The equation $kA = B$ means $k\,a_{ij} = b_{ij}$ in every position, so one position with $a_{ij} \ne 0$ is enough. The first position gives $-3k = 1$, so $k = -\tfrac13$.
**Step:** Check the other position: $9 \cdot \left(-\tfrac13\right) = -3$, which is the second entry of $B$.

---

:: role=check kp=scalar-multiply-matrices id=scalar-multiply-matrices-lesson-check-2b
? If $kA = B$, where

$$A = \begin{bmatrix} 4 & 0 \\ -8 & 12 \end{bmatrix}, \qquad B = \begin{bmatrix} 6 & 0 \\ -12 & 18 \end{bmatrix},$$

find $k$.

**Answer:** \frac{3}{2}

**Solution:**
**Step:** Every position must satisfy $k\,a_{ij} = b_{ij}$, so we solve in a position where $a_{ij} \ne 0$. The top-left position gives $4k = 6$, so $k = \tfrac64 = \tfrac32$.
**Step:** The zero entries give $0 = 0$ and tell us nothing, but the others agree: $-8 \cdot \tfrac32 = -12$ and $12 \cdot \tfrac32 = 18$.

---

## Combining scaled matrices
:: role=tutorial kp=scalar-multiply-matrices

Scalar multiplication works entry by entry, so it follows the same rules as multiplying numbers. For scalars $c_1, c_2$ and matrices $A, B$ of the same size:

$$c_1(c_2 A) = (c_1 c_2)A, \qquad (c_1 + c_2)A = c_1 A + c_2 A, \qquad c(A + B) = cA + cB.$$

To work out an expression such as $2A + \tfrac12 B$ (called a **linear combination** of $A$ and $B$), scale each matrix first and then add or subtract the results entry by entry. The scaled matrices have the sizes of the originals, so the combination is defined exactly when $A$ and $B$ have the same size.

---

## Example: a linear combination
:: role=example kp=scalar-multiply-matrices id=scalar-multiply-matrices-sec3

Calculate $3A + \tfrac12 B$, where

$$A = \begin{bmatrix} 2 & -1 \\ 0 & 4 \end{bmatrix}, \qquad B = \begin{bmatrix} 6 & 2 \\ -8 & 10 \end{bmatrix}.$$

**Step 1: check the sizes.** Both matrices are $2 \times 2$, so the combination is defined. We scale each matrix first.

**Step 2: scale $A$ by $3$ and $B$ by $\tfrac12$.**

$$3A = \begin{bmatrix} 6 & -3 \\ 0 & 12 \end{bmatrix}, \qquad \tfrac12 B = \begin{bmatrix} 3 & 1 \\ -4 & 5 \end{bmatrix}.$$

**Step 3: add the two results entry by entry.** $6 + 3 = 9$, $-3 + 1 = -2$, $0 + (-4) = -4$ and $12 + 5 = 17$.

$$3A + \tfrac12 B = \begin{bmatrix} 9 & -2 \\ -4 & 17 \end{bmatrix}$$

---

:: role=check kp=scalar-multiply-matrices id=scalar-multiply-matrices-lesson-check-3a
? Calculate $2P - 3Q$, where

$$P = \begin{bmatrix} 1 & 4 \\ -2 & 0 \end{bmatrix}, \qquad Q = \begin{bmatrix} 3 & -1 \\ 2 & 5 \end{bmatrix}.$$

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} -7 & 11 \\ -10 & -15 \end{pmatrix}

**Solution:**
**Step:** Scale each matrix first, then subtract the results entry by entry. $2P = \begin{bmatrix} 2 & 8 \\ -4 & 0 \end{bmatrix}$ and $3Q = \begin{bmatrix} 9 & -3 \\ 6 & 15 \end{bmatrix}$.
**Step:** Subtract: $2 - 9 = -7$, $8 - (-3) = 11$, $-4 - 6 = -10$ and $0 - 15 = -15$.

---

:: role=check kp=scalar-multiply-matrices id=scalar-multiply-matrices-lesson-check-3b
? Calculate $\tfrac14 A + 2B$, where

$$A = \begin{bmatrix} 8 & -4 \\ 12 & 0 \end{bmatrix}, \qquad B = \begin{bmatrix} 1 & -3 \\ 0 & 2 \end{bmatrix}.$$

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} 4 & -7 \\ 3 & 4 \end{pmatrix}

**Solution:**
**Step:** Scale first: $\tfrac14 A = \begin{bmatrix} 2 & -1 \\ 3 & 0 \end{bmatrix}$ and $2B = \begin{bmatrix} 2 & -6 \\ 0 & 4 \end{bmatrix}$.
**Step:** Add entry by entry: $2 + 2 = 4$, $-1 + (-6) = -7$, $3 + 0 = 3$ and $0 + 4 = 4$.

---

# Lesson: recap
:: id=matrix-scalar-multiplication-recap minutes=3 title="Recap: multiplying a matrix by a number"

## Scalar multiplication in one minute
:: role=tutorial kp=scalar-multiply-matrices

$cA$ multiplies every entry of $A$ by $c$ and keeps the size. To find $k$ in $kA = B$, solve $k\,a_{ij} = b_{ij}$ at one position where $a_{ij} \ne 0$. For a combination such as $c_1 A + c_2 B$, scale each matrix first and then add entry by entry.

**Fresh example.** $2\begin{bmatrix} 1 & 0 \\ -3 & 4 \end{bmatrix} - \begin{bmatrix} 5 & 1 \\ 0 & 2 \end{bmatrix} = \begin{bmatrix} -3 & -1 \\ -6 & 6 \end{bmatrix}$.

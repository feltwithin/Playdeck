---
topic: inverse-intro
title: Introduction to the inverse of a matrix
order: 430
kps:
  - key: inverse-by-verification
    title: "Checking a claimed inverse with AB = BA = I, matrices with no inverse, and reasoning with the definition"
    prerequisites: [matrix-multiplication/multiply-matrices, special-matrices/classify-matrices, matrix-multiplication-properties/matrix-product-laws]
---

# Lesson: full
:: id=inverse-intro-lesson minutes=20 title="Introduction to the inverse of a matrix"

## What an inverse is
:: role=tutorial kp=inverse-by-verification

For a number $a \ne 0$, the **inverse** $a^{-1}$ is the number that undoes multiplication by $a$:
$$a\cdot a^{-1} = a^{-1}\cdot a = 1.$$
Matrices have the same idea, with the identity matrix playing the part of $1$. For a square $n\times n$ matrix $A$, the **inverse** of $A$ is a matrix $A^{-1}$ of the same size with
$$A A^{-1} = A^{-1} A = I_n.$$
Both products must give the identity. For matrices the order of multiplication matters, so the definition asks for both orders.

For example, take $A = \begin{bmatrix} 2 & 1 \\ 5 & 3 \end{bmatrix}$ and $B = \begin{bmatrix} 3 & -1 \\ -5 & 2 \end{bmatrix}$. Then
$$AB = \begin{bmatrix} 6-5 & -2+2 \\ 15-15 & -5+6 \end{bmatrix} = I_2, \qquad BA = \begin{bmatrix} 6-5 & 3-3 \\ -10+10 & -5+6 \end{bmatrix} = I_2,$$
so $B = A^{-1}$.

We do not have a way to *find* an inverse yet. What we can do is **verify** a claimed one: multiply the two matrices in both orders and compare with $I$.

---

## Example: is $B$ the inverse of $A$?
:: role=example kp=inverse-by-verification id=inverse-intro-sec1

Decide whether $B$ is the inverse of $A$, where
$$A = \begin{bmatrix} 1 & 2 \\ 2 & 3 \end{bmatrix}, \qquad B = \begin{bmatrix} -3 & 2 \\ 2 & -1 \end{bmatrix}.$$

**Step 1: what must hold.** $B = A^{-1}$ exactly when $AB = I_2$ and $BA = I_2$.

**Step 2: compute $AB$.** Each entry is a row of $A$ times a column of $B$:
$$AB = \begin{bmatrix} 1(-3)+2\cdot 2 & 1\cdot 2+2(-1) \\ 2(-3)+3\cdot 2 & 2\cdot 2+3(-1) \end{bmatrix} = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}.$$

**Step 3: compute $BA$.**
$$BA = \begin{bmatrix} -3\cdot 1+2\cdot 2 & -3\cdot 2+2\cdot 3 \\ 2\cdot 1+(-1)\cdot 2 & 2\cdot 2+(-1)\cdot 3 \end{bmatrix} = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}.$$

**Step 4: conclude.** Both products are $I_2$, so $B = A^{-1}$. If either product had been anything else, the answer would have been no.

---

:: role=check kp=inverse-by-verification id=inverse-intro-check-1a
? Consider the matrices

$$P = \begin{bmatrix} 3 & 1 \\ 5 & 2 \end{bmatrix}, \quad Q = \begin{bmatrix} 2 & -1 \\ -5 & 3 \end{bmatrix}, \quad R = \begin{bmatrix} 2 & 1 \\ 5 & 3 \end{bmatrix}.$$

Which of the following statements are true?

I. $PQ = QP = I_2$.

II. $PR = RP = I_2$.

III. $Q = P^{-1}$.

1. None
2. I only
3. I and III only
4. II and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** The inverse is defined by $PP^{-1} = P^{-1}P = I_2$, so to test a claim we multiply in both orders. Statement I: $PQ = \begin{bmatrix} 6-5 & -3+3 \\ 10-10 & -5+6 \end{bmatrix} = I_2$ and $QP = \begin{bmatrix} 6-5 & 2-2 \\ -15+15 & -5+6 \end{bmatrix} = I_2$. So I is true.
**Step:** Statement II: $PR = \begin{bmatrix} 6+5 & 3+3 \\ 10+10 & 5+6 \end{bmatrix} = \begin{bmatrix} 11 & 6 \\ 20 & 11 \end{bmatrix}$, which is not $I_2$. So II is false.
**Step:** Statement III says $Q = P^{-1}$. By statement I, $PQ = QP = I_2$, which is exactly the definition of $Q$ being the inverse of $P$, so III is true. I and III are true, which is option 3.

---

:: role=check kp=inverse-by-verification id=inverse-intro-check-1b
? Consider the matrices

$$X = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}, \quad Y = \begin{bmatrix} 1 & -1 \\ 0 & 1 \end{bmatrix}, \quad Z = \begin{bmatrix} 1 & 1 \\ 0 & -1 \end{bmatrix}.$$

Which of the following statements are true?

I. $XZ = ZX = I_2$.

II. $XY = YX = I_2$.

III. $Z = X^{-1}$.

1. None
2. I only
3. II only
4. I and III only
5. II and III only

**Correct:** 3

**Solution:**
**Step:** A matrix $M$ is the inverse of $X$ only if $XM = MX = I_2$. Statement I: $XZ = \begin{bmatrix} 1 & 1-1 \\ 0 & -1 \end{bmatrix} = \begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}$, which is not $I_2$ because the bottom right entry is $-1$. So I is false.
**Step:** Statement II: $XY = \begin{bmatrix} 1 & -1+1 \\ 0 & 1 \end{bmatrix} = I_2$ and $YX = \begin{bmatrix} 1 & 1-1 \\ 0 & 1 \end{bmatrix} = I_2$. So II is true.
**Step:** Statement III claims $Z = X^{-1}$. Statement I showed $XZ \ne I_2$, so $Z$ is not the inverse of $X$ and III is false. Only II is true, which is option 3.

---

## Larger matrices
:: role=tutorial kp=inverse-by-verification

The test does not change with the size of the matrix: $B = A^{-1}$ exactly when $AB = BA = I_n$. Only the amount of arithmetic grows.

Two things keep the work short. Triangular matrices and matrices with many zeros multiply quickly. And if the first product $AB$ is already not $I_n$, you can stop: the answer is no, and $BA$ need not be computed.

---

## Example: a $3\times 3$ check
:: role=example kp=inverse-by-verification id=inverse-intro-sec2

Is $B$ the inverse of $A$?
$$A = \begin{bmatrix} 1 & 2 & 0 \\ 0 & 1 & 3 \\ 0 & 0 & 1 \end{bmatrix}, \qquad B = \begin{bmatrix} 1 & -2 & 6 \\ 0 & 1 & -3 \\ 0 & 0 & 1 \end{bmatrix}.$$

**Step 1: the test.** We need $AB = BA = I_3$.

**Step 2: compute $AB$.** Row $1$ of $A$ is $(1,\ 2,\ 0)$, so row $1$ of $AB$ is $1\cdot(\text{row 1 of } B) + 2\cdot(\text{row 2 of } B) = (1,\ -2+2,\ 6-6) = (1,\ 0,\ 0)$. Row $2$ is $1\cdot(\text{row 2}) + 3\cdot(\text{row 3}) = (0,\ 1,\ -3+3) = (0,\ 1,\ 0)$. Row $3$ is $(0,\ 0,\ 1)$. So $AB = I_3$.

**Step 3: compute $BA$.** Row $1$ of $BA$ is $1\cdot(1,2,0) - 2\cdot(0,1,3) + 6\cdot(0,0,1) = (1,\ 0,\ 0)$. Row $2$ is $1\cdot(0,1,3) - 3\cdot(0,0,1) = (0,\ 1,\ 0)$. Row $3$ is $(0,\ 0,\ 1)$. So $BA = I_3$.

**Step 4: conclude.** Both products equal $I_3$, so $B = A^{-1}$.

---

:: role=check kp=inverse-by-verification id=inverse-intro-check-2a
? Consider the matrices

$$C = \begin{bmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{bmatrix}, \quad D = \begin{bmatrix} 1 & -1 & 1 \\ 0 & 1 & -1 \\ 0 & 0 & 1 \end{bmatrix}, \quad E = \begin{bmatrix} 1 & -1 & -1 \\ 0 & 1 & -1 \\ 0 & 0 & 1 \end{bmatrix}.$$

Which of the following statements are true?

I. $CE = EC = I_3$.

II. $CD = DC = I_3$.

III. $D = C^{-1}$.

1. None
2. I only
3. II only
4. I and III only
5. II and III only

**Correct:** 5

**Solution:**
**Step:** To test whether one matrix is the inverse of another, multiply them in both orders and compare with $I_3$. Statement I: the product $CE$ is easiest to read row by row. Row $1$ of $C$ is $(1,1,0)$, so row $1$ of $CE$ is $(1,-1,-1) + (0,1,-1) = (1,\ 0,\ -2)$. That is not row $1$ of $I_3$, so $CE \ne I_3$ and I is false.
**Step:** Statement II: row $1$ of $CD$ is $(1,-1,1) + (0,1,-1) = (1,0,0)$, row $2$ is $(0,1,-1) + (0,0,1) = (0,1,0)$ and row $3$ is $(0,0,1)$. So $CD = I_3$. Row $1$ of $DC$ is $1\cdot(1,1,0) - 1\cdot(0,1,1) + 1\cdot(0,0,1) = (1,0,0)$, row $2$ is $(0,1,1) - (0,0,1) = (0,1,0)$ and row $3$ is $(0,0,1)$. So $DC = I_3$ and II is true.
**Step:** Statement III: by II, $CD = DC = I_3$, which is the definition of $D = C^{-1}$. So III is true. II and III are true, which is option 5.

---

:: role=check kp=inverse-by-verification id=inverse-intro-check-2b
? Consider the diagonal matrices

$$U = \begin{bmatrix} 2 & 0 & 0 \\ 0 & -1 & 0 \\ 0 & 0 & 4 \end{bmatrix}, \quad V = \begin{bmatrix} \tfrac12 & 0 & 0 \\ 0 & -1 & 0 \\ 0 & 0 & \tfrac14 \end{bmatrix}, \quad W = \begin{bmatrix} -2 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & -4 \end{bmatrix}.$$

Which of the following statements are true?

I. $UW = WU = I_3$.

II. $UV = VU = I_3$.

III. $W = U^{-1}$.

1. None
2. I only
3. II only
4. I and III only
5. II and III only

**Correct:** 3

**Solution:**
**Step:** Multiplying two diagonal matrices multiplies the diagonal entries one by one, and the order does not matter. So $UM = MU = I_3$ exactly when each diagonal entry of $M$ is the reciprocal of the matching entry of $U$.
**Step:** Statement I: $UW$ has diagonal entries $2(-2) = -4$, $(-1)(1) = -1$ and $4(-4) = -16$. This is not $I_3$, so I is false.
**Step:** Statement II: $UV$ has diagonal entries $2\cdot\tfrac12 = 1$, $(-1)(-1) = 1$ and $4\cdot\tfrac14 = 1$, so $UV = VU = I_3$ and II is true.
**Step:** Statement III says $W = U^{-1}$, but $UW \ne I_3$ by the work for I, so III is false. Only II is true, which is option 3.

---

## Matrices with no inverse
:: role=tutorial kp=inverse-by-verification

Just as $0$ has no inverse for multiplication (no number $b$ has $0\cdot b = 1$), **not every matrix has an inverse**.

- **A non-square matrix never has an inverse.** The definition asks for $AA^{-1} = A^{-1}A = I$, with the same identity matrix on both sides, and that only works when $A$ is square.
- **A square matrix can fail too.** A square matrix with no inverse is called **singular**. The zero matrix is one.
- **A zero row or a zero column rules out an inverse.** If row $i$ of $A$ is all zeros, then row $i$ of the product $AB$ is also all zeros, whatever $B$ is. But a row of $I$ is never all zeros, so $AB = I$ is impossible. A zero column is handled the same way with the product $BA$.

Later we will find a quick test for a square matrix to be invertible.

---

## Example: why there is no inverse
:: role=example kp=inverse-by-verification id=inverse-intro-sec3

Show that $A = \begin{bmatrix} 1 & 2 \\ 0 & 0 \end{bmatrix}$ has no inverse.

**Step 1: suppose one exists.** Say $B = \begin{bmatrix} p & q \\ r & s \end{bmatrix}$ satisfies $AB = I_2$.

**Step 2: compute the product.** Row $2$ of $A$ is $(0,\ 0)$, so row $2$ of $AB$ is $0\cdot(p,q) + 0\cdot(r,s) = (0,\ 0)$:
$$AB = \begin{bmatrix} p+2r & q+2s \\ 0 & 0 \end{bmatrix}.$$

**Step 3: compare.** The second row of $I_2$ is $(0,\ 1)$, but the second row of $AB$ is $(0,\ 0)$. They are never equal, whatever $p, q, r, s$ are.

**Step 4: conclude.** No matrix $B$ can satisfy $AB = I_2$, so $A$ has no inverse. It is singular.

---

:: role=check kp=inverse-by-verification id=inverse-intro-check-3a
? Which of the following matrices cannot have an inverse?

I. A $3\times 2$ matrix.

II. $\begin{bmatrix} 1 & 0 & 2 \\ 0 & 0 & 0 \\ 3 & 0 & 1 \end{bmatrix}$.

III. The identity matrix $I_3$.

1. None
2. I only
3. I and II only
4. II and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** A matrix can have an inverse only if it is square and has no row or column made entirely of zeros. Statement I: a $3\times 2$ matrix is not square, so it cannot have an inverse.
**Step:** Statement II is square, but its second row is $(0,\ 0,\ 0)$. A zero row forces a zero row in every product $AB$, so $AB = I_3$ is impossible and II has no inverse.
**Step:** Statement III: $I_3 I_3 = I_3$, so $I_3$ is its own inverse. I and II cannot have an inverse and III can, which is option 3.

---

:: role=check kp=inverse-by-verification id=inverse-intro-check-3b
? Which of the following matrices cannot have an inverse?

I. The $2\times 2$ zero matrix.

II. $\begin{bmatrix} 2 & 0 \\ 0 & 3 \end{bmatrix}$.

III. The row matrix $\begin{bmatrix} 1 & 2 & 3 \end{bmatrix}$.

1. None
2. I only
3. III only
4. I and III only
5. I, II and III

**Correct:** 4

**Solution:**
**Step:** A matrix has an inverse only if it is square and has no zero row or zero column. Statement I: the zero matrix is square, but every product with it is the zero matrix, never $I_2$. So it has no inverse.
**Step:** Statement II is diagonal with nonzero entries. Its inverse is $\begin{bmatrix} \tfrac12 & 0 \\ 0 & \tfrac13 \end{bmatrix}$, since the product of the two is $I_2$ in either order. So II can have an inverse.
**Step:** Statement III is a $1\times 3$ matrix, which is not square, so it has no inverse. I and III cannot have an inverse, which is option 4.

---

## Reasoning with the definition
:: role=tutorial kp=inverse-by-verification

The definition does more than test numbers. To show in general that $Y$ is the inverse of $X$, multiply $XY$ and $YX$, use the product laws to regroup, and collapse every pair $AA^{-1}$ or $A^{-1}A$ into $I$. If both products come out as $I$, you are done.

Remember that matrices do not commute in general, so you may regroup factors but you may not swap them. Scalars are the exception: a number can move anywhere in a product.

---

## Example: the inverse of a scalar multiple
:: role=example kp=inverse-by-verification id=inverse-intro-sec4

Let $A$ be invertible and let $c \ne 0$ be a number. Show that $\tfrac1c A^{-1}$ is the inverse of $cA$.

**Step 1: what to show.** We need $(cA)\left(\tfrac1c A^{-1}\right) = I$ and $\left(\tfrac1c A^{-1}\right)(cA) = I$.

**Step 2: first product.** Move the scalars to the front, which is allowed, and regroup:
$$(cA)\left(\tfrac1c A^{-1}\right) = \left(c\cdot\tfrac1c\right)\left(AA^{-1}\right) = 1\cdot I = I.$$

**Step 3: second product.** In the same way,
$$\left(\tfrac1c A^{-1}\right)(cA) = \left(\tfrac1c\cdot c\right)\left(A^{-1}A\right) = 1\cdot I = I.$$

**Step 4: conclude.** Both products are $I$, so $(cA)^{-1} = \tfrac1c A^{-1}$. In particular $cA$ is invertible whenever $A$ is and $c \ne 0$.

---

:: role=check kp=inverse-by-verification id=inverse-intro-check-4a
? Let $A$ be an invertible matrix, and suppose $AB = AC$ for two matrices $B$ and $C$. Which line of reasoning correctly shows that $B = C$?

1. Multiply both sides on the left by $A^{-1}$: $A^{-1}(AB) = A^{-1}(AC)$, so $(A^{-1}A)B = (A^{-1}A)C$, so $IB = IC$, so $B = C$.
2. Multiply both sides on the right by $A^{-1}$: $(AB)A^{-1} = (AC)A^{-1}$, so $B = C$ because the $A$ and $A^{-1}$ cancel.
3. Divide both sides by $A$, which gives $B = C$, since division by $A$ is always allowed.
4. Subtract $A$ from both sides, which gives $B = C$.
5. Nothing can be concluded, because matrices cannot be cancelled.

**Correct:** 1

**Solution:**
**Step:** Since $A$ is invertible we may use $A^{-1}A = I$. The idea is to multiply both sides of $AB = AC$ by $A^{-1}$ on the side where $A$ stands, so that $A^{-1}$ and $A$ meet.
**Step:** $A$ is on the left of $B$ and of $C$, so we multiply on the left: $A^{-1}(AB) = A^{-1}(AC)$. Regrouping gives $(A^{-1}A)B = (A^{-1}A)C$, then $IB = IC$ and $B = C$. This is option 1.
**Step:** Option 2 multiplies on the right, so $A^{-1}$ lands next to $B$ and not next to $A$, and nothing cancels. Option 3 uses division, which is not defined for matrices. Option 4 subtracts $A$, which would give $AB - A = AC - A$ and does not isolate $B$ and $C$. Option 5 is false: an invertible matrix can be cancelled, which is exactly what option 1 does.

---

:: role=check kp=inverse-by-verification id=inverse-intro-check-4b
? Let $A$ and $B$ be invertible $n\times n$ matrices. Which of the following statements are true?

I. $A + B$ is invertible.

II. $A^2$ is invertible.

III. $2A$ is invertible.

1. II only
2. III only
3. I and II only
4. II and III only
5. I, II and III

**Correct:** 4

**Solution:**
**Step:** Statement I is the tempting one. Take $A = I$ and $B = -I$. Both are invertible, but $A + B = 0$ is the zero matrix, which has no inverse. So I is false: the sum of two invertible matrices need not be invertible.
**Step:** Statement II: $A^2 = AA$. Try $A^{-1}A^{-1}$. Then $(AA)(A^{-1}A^{-1}) = A(AA^{-1})A^{-1} = A\,I\,A^{-1} = AA^{-1} = I$, and the other order works in the same way. So $A^2$ is invertible and II is true.
**Step:** Statement III: $2A$ is a scalar multiple of $A$ with $c = 2 \ne 0$, so it is invertible with inverse $\tfrac12 A^{-1}$, as in the example. III is true. II and III are true, which is option 4.

---

# Lesson: recap
:: id=inverse-intro-recap minutes=4

## Method
:: role=tutorial kp=inverse-by-verification

The inverse of a square matrix $A$ is the matrix $A^{-1}$ with $AA^{-1} = A^{-1}A = I$. To check a claimed inverse $B$, compute $AB$ and $BA$ and compare with $I$. A non-square matrix, or a square matrix with a zero row or zero column, has no inverse. In general arguments, regroup products with the product laws and collapse $AA^{-1}$ and $A^{-1}A$ into $I$, never swapping matrices.

Example: for $A = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$ and $B = \begin{bmatrix} 1 & -1 \\ 0 & 1 \end{bmatrix}$ we get $AB = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix} = BA$, so $B = A^{-1}$.

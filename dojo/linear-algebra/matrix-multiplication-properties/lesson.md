---
topic: matrix-multiplication-properties
title: Properties of matrix multiplication
order: 280
kps:
  - key: matrix-product-laws
    title: "Using the distributive and associative laws, and knowing that AB and BA can differ"
    prerequisites: [multiply-matrices, add-subtract-matrices, transpose-matrix]
---

# Lesson: full
:: id=matrix-multiplication-properties-lesson minutes=20 title="Properties of matrix multiplication"

## The identity and the distributive laws
:: role=tutorial kp=matrix-product-laws

Matrix multiplication obeys several of the rules we know from numbers. Multiplying a square matrix $A$ by the identity $I$ of the same size changes nothing:

$$AI = IA = A.$$

It also obeys the **distributive laws**: a common factor on the same side can be pulled out of a sum or a difference.

$$(A + B)C = AC + BC, \qquad C(A + B) = CA + CB.$$

These laws can save a lot of work. If we are asked for $AB - CB$ and $A - C$ turns out to be a very simple matrix, it is much easier to compute $(A - C)B$ than two full products. Notice that the common factor stays on the **same side**: $AB + CB$ has $B$ on the right, so it equals $(A + C)B$ and not $B(A + C)$.

---

## Example: pulling out a common factor
:: role=example kp=matrix-product-laws id=matrix-product-laws-sec1

Find $AB - CB$, where

$$A = \begin{bmatrix} 5 & 2 \\ -1 & 4 \end{bmatrix}, \qquad B = \begin{bmatrix} 2 & -1 \\ 4 & 3 \end{bmatrix}, \qquad C = \begin{bmatrix} 2 & 2 \\ -1 & 1 \end{bmatrix}.$$

**Step 1: spot the common factor.** $B$ stands on the right in both products, so the distributive law gives

$$AB - CB = (A - C)B.$$

**Step 2: compute $A - C$.** Subtract entry by entry:

$$A - C = \begin{bmatrix} 5 - 2 & 2 - 2 \\ -1 - (-1) & 4 - 1 \end{bmatrix} = \begin{bmatrix} 3 & 0 \\ 0 & 3 \end{bmatrix} = 3I.$$

**Step 3: multiply.** Since $3I$ times a matrix just multiplies it by $3$,

$$AB - CB = 3I \cdot B = 3B = \begin{bmatrix} 6 & -3 \\ 12 & 9 \end{bmatrix}.$$

We never multiplied two full matrices.

---

:: role=check kp=matrix-product-laws id=matrix-product-laws-lesson-check-1a
? Find $AB + CB$, where

$$A = \begin{bmatrix} 1 & 3 \\ -2 & 5 \end{bmatrix}, \qquad B = \begin{bmatrix} 4 & -2 \\ 1 & 6 \end{bmatrix}, \qquad C = \begin{bmatrix} 0 & -3 \\ 2 & -4 \end{bmatrix}.$$

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} 4 & -2 \\ 1 & 6 \end{pmatrix}

**Solution:**
**Step:** $B$ is the right factor in both products, so $AB + CB = (A + C)B$ by the distributive law.
**Step:** $A + C = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix} = I$, so $AB + CB = IB = B$, which is the matrix above.

---

:: role=check kp=matrix-product-laws id=matrix-product-laws-lesson-check-1b
? Find $BA + BC$, where

$$A = \begin{bmatrix} 2 & -1 \\ 3 & 0 \end{bmatrix}, \qquad B = \begin{bmatrix} 1 & 4 \\ 2 & -1 \end{bmatrix}, \qquad C = \begin{bmatrix} 0 & 1 \\ -3 & 2 \end{bmatrix}.$$

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} 2 & 8 \\ 4 & -2 \end{pmatrix}

**Solution:**
**Step:** Here $B$ is the left factor in both products, so $BA + BC = B(A + C)$. The factor stays on the left.
**Step:** $A + C = \begin{bmatrix} 2 & 0 \\ 0 & 2 \end{bmatrix} = 2I$, so $B(A + C) = 2B = \begin{bmatrix} 2 & 8 \\ 4 & -2 \end{bmatrix}$.

---

## The associative law
:: role=tutorial kp=matrix-product-laws

If $A$, $B$ and $C$ can be multiplied in that order, the product $ABC$ can be grouped either way:

$$(AB)C = A(BC).$$

The answer is the same, but the work is not. The sizes tell us which grouping is cheaper. A $3 \times 3$ times a $3 \times 3$ product has $9$ entries to find, while a $3 \times 3$ times a $3 \times 1$ product has only $3$. So when one factor is a column (or a row), we try to multiply that factor in early, so that the intermediate results stay small.

Note that the **order** of the matrices must not change. We can regroup, but we cannot swap $A$ and $B$.

---

## Example: choosing the grouping
:: role=example kp=matrix-product-laws id=matrix-product-laws-sec2

Find $ABC$, where

$$A = \begin{bmatrix} 1 & -1 & 2 \\ 0 & 3 & 1 \end{bmatrix}, \quad B = \begin{bmatrix} 2 & 0 & -1 \\ 1 & 1 & 3 \\ 0 & -2 & 1 \end{bmatrix}, \quad C = \begin{bmatrix} 1 \\ 2 \\ -1 \end{bmatrix}.$$

**Step 1: compare the sizes.** $A$ is $2 \times 3$, $B$ is $3 \times 3$ and $C$ is $3 \times 1$. Computing $AB$ first would give a $2 \times 3$ matrix, which means six entries. Computing $BC$ first gives a $3 \times 1$ column, which means only three entries. So we use $A(BC)$.

**Step 2: find $BC$.** Dot each row of $B$ with $C$:

$$BC = \begin{bmatrix} 2 \cdot 1 + 0 \cdot 2 + (-1)(-1) \\ 1 \cdot 1 + 1 \cdot 2 + 3 \cdot (-1) \\ 0 \cdot 1 + (-2) \cdot 2 + 1 \cdot (-1) \end{bmatrix} = \begin{bmatrix} 3 \\ 0 \\ -5 \end{bmatrix}.$$

**Step 3: multiply by $A$.**

$$ABC = A(BC) = \begin{bmatrix} 1 \cdot 3 + (-1) \cdot 0 + 2 \cdot (-5) \\ 0 \cdot 3 + 3 \cdot 0 + 1 \cdot (-5) \end{bmatrix} = \begin{bmatrix} -7 \\ -5 \end{bmatrix}$$

---

:: role=check kp=matrix-product-laws id=matrix-product-laws-lesson-check-2a
? Find $ABC$, where

$$A = \begin{bmatrix} 1 & 2 \\ 0 & -1 \end{bmatrix}, \qquad B = \begin{bmatrix} 3 & 1 \\ -2 & 0 \end{bmatrix}, \qquad C = \begin{bmatrix} 2 \\ -1 \end{bmatrix}.$$

Enter a $2 \times 1$ matrix.

**Answer:** \begin{pmatrix} -3 \\ 4 \end{pmatrix}

**Solution:**
**Step:** $C$ is a column, so we find $BC$ first. Row 1 of $B$ gives $3 \cdot 2 + 1 \cdot (-1) = 5$ and row 2 gives $(-2) \cdot 2 + 0 \cdot (-1) = -4$, so $BC = \begin{bmatrix} 5 \\ -4 \end{bmatrix}$.
**Step:** Then $A(BC)$: row 1 of $A$ gives $1 \cdot 5 + 2 \cdot (-4) = -3$, and row 2 gives $0 \cdot 5 + (-1)(-4) = 4$.

---

:: role=check kp=matrix-product-laws id=matrix-product-laws-lesson-check-2b
? Find $ABC$, where

$$A = \begin{bmatrix} 2 \\ 1 \end{bmatrix}, \qquad B = \begin{bmatrix} 3 & -1 \end{bmatrix}, \qquad C = \begin{bmatrix} 1 \\ 4 \end{bmatrix}.$$

Enter a $2 \times 1$ matrix.

**Answer:** \begin{pmatrix} -2 \\ -1 \end{pmatrix}

**Solution:**
**Step:** The sizes are $2 \times 1$, $1 \times 2$ and $2 \times 1$. Grouping as $A(BC)$ is cheap: $BC$ is $(1 \times 2)(2 \times 1)$, a single number, $3 \cdot 1 + (-1) \cdot 4 = -1$.
**Step:** Then $A(BC) = \begin{bmatrix} 2 \\ 1 \end{bmatrix}(-1) = \begin{bmatrix} -2 \\ -1 \end{bmatrix}$. (The other grouping would first build the $2 \times 2$ matrix $AB$.)

---

## Order matters
:: role=tutorial kp=matrix-product-laws

Matrix multiplication is **not commutative**: in general $AB \ne BA$. Even when both products are defined, they usually differ, and one of them may not be defined at all. A few special matrices do commute, such as $AI = IA$.

This has consequences for rules we know from algebra. Since $(A + B)^2 = (A + B)(A + B)$, distributing gives $A^2 + AB + BA + B^2$, and we cannot combine $AB + BA$ into $2AB$. Likewise, $(A + B)(A - B) = A^2 - AB + BA - B^2$ is not $A^2 - B^2$.

To decide whether a statement is **always** true, ask: does it need the order to be swapped? If it only regroups factors (associative) or pulls a common factor out on one side (distributive), it is always true. If it swaps two factors, it usually is not.

---

## Example: which statements are always true?
:: role=example kp=matrix-product-laws id=matrix-product-laws-sec3

Given that $A$, $B$ and $C$ are $4 \times 4$ matrices, which of the following are always true?

I. $(AB)C = A(BC)$

II. $(A + B)C = CA + CB$

III. $A(B + C) = AB + AC$

**Step 1: statement I.** This only changes the brackets, and that is the associative law. It is true.

**Step 2: statement II.** The distributive law gives $(A + B)C = AC + BC$, with $C$ on the right. The statement has $C$ on the left, $CA + CB$, which would be a different product, since $AC \ne CA$ in general. It is false.

**Step 3: statement III.** The distributive law with the factor $A$ on the left gives $A(B + C) = AB + AC$. It is true.

**Step 4: combine.** Only statements I and III are always true.

---

:: role=check kp=matrix-product-laws id=matrix-product-laws-lesson-check-3a
? Given that $A$, $B$ and $C$ are $3 \times 3$ matrices, which of the following are always true?

I. $AB = BA$

II. $A(B - C) = AB - AC$

III. $(A + B)C = AC + BC$

1. I only
2. II only
3. I and II only
4. II and III only
5. I, II and III

**Correct:** 4

**Solution:**
**Step:** Statement I swaps the two factors, and matrix multiplication is not commutative, so I is false. Statements II and III are the two distributive laws (a factor pulled out on the left, and a factor pulled out on the right), so both are true.

---

:: role=check kp=matrix-product-laws id=matrix-product-laws-lesson-check-3b
? Given that $A$, $B$ and $C$ are $3 \times 3$ matrices, which of the following are always true?

I. $(A + B)^2 = A^2 + 2AB + B^2$

II. $A(BC) = (AB)C$

III. $A(BC) = (BA)C$

1. I only
2. II only
3. III only
4. I and II only
5. II and III only

**Correct:** 2

**Solution:**
**Step:** Statement I: $(A + B)^2 = A^2 + AB + BA + B^2$, and we may only write $2AB$ if $AB = BA$, which is not guaranteed. So I is false. Statement II is the associative law, so it is true.
**Step:** Statement III swaps $A$ and $B$ on the left, which changes the product in general, so III is false. Only II is true.

---

# Lesson: recap
:: id=matrix-multiplication-properties-recap minutes=4 title="Recap: properties of matrix multiplication"

## The laws in one minute
:: role=tutorial kp=matrix-product-laws

$AI = IA = A$. The distributive laws are $(A + B)C = AC + BC$ and $C(A + B) = CA + CB$, with the common factor staying on the same side. The associative law is $(AB)C = A(BC)$, which lets us choose the cheaper grouping. Multiplication is **not** commutative, so $AB \ne BA$ in general, and $(A + B)^2 = A^2 + AB + BA + B^2$.

**Fresh example.** $(A + I)A = A^2 + IA = A^2 + A$. Pulling $A$ out on the right is allowed, and $IA = A$.

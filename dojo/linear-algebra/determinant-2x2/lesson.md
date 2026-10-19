---
topic: determinant-2x2
title: The determinant of a 2×2 matrix
order: 310
kps:
  - key: determinant-2x2
    title: "Computing the determinant of a 2×2 matrix, and solving for an unknown entry"
    prerequisites: [special-matrices/classify-matrices]
---

# Lesson: full
:: id=determinant-2x2-lesson minutes=15 title="The determinant of a 2×2 matrix"

## One number from a square matrix
:: role=tutorial kp=determinant-2x2

Every **square** matrix has a **determinant**: a single number computed from its entries. For a $2 \times 2$ matrix it is

$$\det\begin{bmatrix} a & b \\ c & d \end{bmatrix} = \begin{vmatrix} a & b \\ c & d \end{vmatrix} = ad - bc.$$

Read it as: multiply the two entries on the **main diagonal** ($a$ and $d$, top-left to bottom-right), multiply the two entries on the **other diagonal** ($b$ and $c$), and subtract the second product from the first. The order matters, so write the main diagonal first.

For example, $\begin{vmatrix} 2 & 1 \\ 5 & 3 \end{vmatrix} = 2 \cdot 3 - 1 \cdot 5 = 1$.

Later we will see what this number tells us, for example about areas and about when a matrix can be undone. For now the job is to compute it correctly, with every sign in place.

---

## Example: a matrix of integers
:: role=example kp=determinant-2x2 id=determinant-2x2-sec1

Find $\det(A)$ for

$$A = \begin{bmatrix} 7 & 2 \\ -4 & 3 \end{bmatrix}.$$

**Step 1: the formula.** For $\begin{bmatrix} a & b \\ c & d \end{bmatrix}$ the determinant is $ad - bc$: main-diagonal product minus other-diagonal product.

**Step 2: name the entries.** Here $a = 7$, $b = 2$, $c = -4$, $d = 3$.

**Step 3: substitute.** Put brackets around negative numbers so no sign is lost:

$$\det(A) = 7 \cdot 3 - 2 \cdot (-4).$$

**Step 4: evaluate.** The first product is $21$. The second is $2 \cdot (-4) = -8$, and subtracting $-8$ means adding $8$:

$$\det(A) = 21 - (-8) = 29.$$

**Step 5: check the trap.** A minus sign in front of a negative product turns into a plus. Reading the formula as $ad + bc$ would give $13$, which is wrong.

---

:: role=check kp=determinant-2x2 id=determinant-2x2-check-1a
? Find

$$\begin{vmatrix} 2 & -3 \\ 5 & 4 \end{vmatrix}.$$

**Answer:** 23

**Solution:**
**Step:** The determinant is $ad - bc$. Here $a = 2$, $b = -3$, $c = 5$, $d = 4$, so it is $2 \cdot 4 - (-3) \cdot 5$.
**Step:** That is $8 - (-15) = 8 + 15 = 23$. Subtracting a negative product adds it.

---

:: role=check kp=determinant-2x2 id=determinant-2x2-check-1b
? Find $\det(B)$, where

$$B = \begin{bmatrix} -1 & 6 \\ -2 & -5 \end{bmatrix}.$$

**Answer:** 17

**Solution:**
**Step:** Use $\det(B) = ad - bc$ with $a = -1$, $b = 6$, $c = -2$, $d = -5$. The main diagonal gives $(-1)(-5) = 5$.
**Step:** The other diagonal gives $6 \cdot (-2) = -12$. So $\det(B) = 5 - (-12) = 17$.

---

## Entries that are not whole numbers
:: role=tutorial kp=determinant-2x2

The formula $ad - bc$ never changes. Only the arithmetic does when the entries are roots, fractions or letters:

- keep a square root as a root and use $\sqrt{p}\sqrt{q} = \sqrt{pq}$, and in particular $\sqrt{p}\sqrt{p} = p$;
- multiply fractions across, then subtract with a common denominator;
- keep letters as letters: the determinant is then an **expression**, for instance $\begin{vmatrix} u & v \\ w & z \end{vmatrix} = uz - vw$.

---

## Example: roots in the matrix
:: role=example kp=determinant-2x2 id=determinant-2x2-sec2

Find

$$\begin{vmatrix} \sqrt{7} & 3 \\ 1 & \sqrt{7} \end{vmatrix}.$$

**Step 1: the formula.** $\begin{vmatrix} a & b \\ c & d \end{vmatrix} = ad - bc$, with $a = \sqrt{7}$, $b = 3$, $c = 1$, $d = \sqrt{7}$.

**Step 2: the main diagonal.** $ad = \sqrt{7}\cdot\sqrt{7} = 7$, because a square root times itself gives back the number.

**Step 3: the other diagonal.** $bc = 3 \cdot 1 = 3$.

**Step 4: subtract.**

$$\det = 7 - 3 = 4.$$

**Step 5: note.** The answer is a whole number even though the entries were not. Whenever both diagonals are products of roots, check whether they simplify before giving up and leaving a root.

---

:: role=check kp=determinant-2x2 id=determinant-2x2-check-2a
? Find

$$\begin{vmatrix} \sqrt{5} & 2 \\ 3 & \sqrt{5} \end{vmatrix}.$$

**Answer:** -1

**Solution:**
**Step:** With $\begin{vmatrix} a & b \\ c & d \end{vmatrix} = ad - bc$ we get $ad = \sqrt{5}\cdot\sqrt{5} = 5$ and $bc = 2 \cdot 3 = 6$.
**Step:** So the determinant is $5 - 6 = -1$.

---

:: role=check kp=determinant-2x2 id=determinant-2x2-check-2b
? Find

$$\begin{vmatrix} \tfrac12 & 4 \\ 3 & 6 \end{vmatrix}.$$

**Answer:** -9

**Solution:**
**Step:** Using $ad - bc$, the main diagonal gives $\tfrac12 \cdot 6 = 3$ and the other diagonal gives $4 \cdot 3 = 12$.
**Step:** So the determinant is $3 - 12 = -9$.

---

## Finding an unknown entry
:: role=tutorial kp=determinant-2x2

If one entry of the matrix is a letter and the determinant is given, the formula becomes an **equation** in that letter. Write the determinant of the matrix as an expression using $ad - bc$, set it equal to the given value, and solve for the letter as you would any equation.

---

## Example: solving for $k$
:: role=example kp=determinant-2x2 id=determinant-2x2-sec3

If

$$A = \begin{bmatrix} 5 & -2 \\ 3 & k \end{bmatrix} \quad \text{and} \quad \det(A) = 11,$$

find $k$.

**Step 1: the formula.** $\det(A) = ad - bc$. Here $a = 5$, $b = -2$, $c = 3$ and $d = k$.

**Step 2: write the determinant as an expression in $k$.**

$$\det(A) = 5 \cdot k - (-2) \cdot 3 = 5k + 6.$$

**Step 3: use the given value.** The problem says the determinant is $11$, so

$$5k + 6 = 11.$$

**Step 4: solve.** Subtract $6$ from both sides to get $5k = 5$, then divide by $5$: $k = 1$.

**Step 5: check.** Put $k = 1$ back: $5 \cdot 1 - (-2)\cdot 3 = 5 + 6 = 11$ ✓.

---

:: role=check kp=determinant-2x2 id=determinant-2x2-check-3a
? If

$$A = \begin{bmatrix} k & 4 \\ 2 & 3 \end{bmatrix} \quad \text{and} \quad \det(A) = 7,$$

find $k$.

**Answer:** 5

**Solution:**
**Step:** Using $ad - bc$, $\det(A) = 3k - 4 \cdot 2 = 3k - 8$. Setting this equal to $7$ gives $3k - 8 = 7$.
**Step:** Add $8$ to get $3k = 15$, so $k = 5$. Check: $3 \cdot 5 - 8 = 7$ ✓.

---

:: role=check kp=determinant-2x2 id=determinant-2x2-check-3b
? If

$$A = \begin{bmatrix} 2 & k \\ -1 & 5 \end{bmatrix} \quad \text{and} \quad \det(A) = 16,$$

find $k$.

**Answer:** 6

**Solution:**
**Step:** Using $ad - bc$, $\det(A) = 2 \cdot 5 - k \cdot (-1) = 10 + k$. Setting this equal to $16$ gives $10 + k = 16$.
**Step:** Subtract $10$ to get $k = 6$. Check: $10 + 6 = 16$ ✓.

---

# Lesson: recap
:: id=determinant-2x2-recap minutes=3

## Method
:: role=tutorial kp=determinant-2x2

For a $2 \times 2$ matrix,

$$\begin{vmatrix} a & b \\ c & d \end{vmatrix} = ad - bc.$$

Main diagonal product first, then subtract the other diagonal product. Keep brackets round negative entries. Roots, fractions and letters follow the same formula. If an entry is an unknown and the determinant is given, write $ad - bc$ as an expression, set it equal to the value and solve.

Example: $\begin{vmatrix} 3 & -1 \\ m & 4 \end{vmatrix} = 12 + m$, so if the determinant is $20$ then $m = 8$.

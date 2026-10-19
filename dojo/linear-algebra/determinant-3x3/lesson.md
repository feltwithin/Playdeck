---
topic: determinant-3x3
title: The determinant of a 3×3 matrix
order: 330
kps:
  - key: determinant-3x3
    title: "Computing a 3×3 determinant by expanding along the top row, recognising singular matrices, and solving for an unknown entry"
    prerequisites: [determinant-2x2/determinant-2x2]
---

# Lesson: full
:: id=determinant-3x3-lesson minutes=15 title="The determinant of a 3×3 matrix"

## Building a 3×3 determinant from 2×2 determinants
:: role=tutorial kp=determinant-3x3

A $3 \times 3$ determinant is built from three $2 \times 2$ determinants, one for each entry of the **top row**.

The **minor** $M_{1j}$ of the top-row entry $a_{1j}$ is the $2 \times 2$ determinant left when you delete row $1$ and column $j$.

The determinant is the top-row entries, each times its minor, with signs that alternate $+,\,-,\,+$:

$$\det(A) = a_{11}M_{11} - a_{12}M_{12} + a_{13}M_{13}.$$

For $A = \begin{bmatrix} a & b & c \\ d & e & f \\ g & h & i \end{bmatrix}$ this reads

$$\det(A) = a\begin{vmatrix} e & f \\ h & i \end{vmatrix} - b\begin{vmatrix} d & f \\ g & i \end{vmatrix} + c\begin{vmatrix} d & e \\ g & h \end{vmatrix} = a(ei - fh) - b(di - fg) + c(dh - eg).$$

The most common slip is to forget the **minus in front of the middle term**.

---

## Example: expanding along the top row
:: role=example kp=determinant-3x3 id=determinant-3x3-sec1

Find

$$\begin{vmatrix} 2 & 1 & 3 \\ 0 & 4 & -1 \\ 5 & 2 & 1 \end{vmatrix}.$$

**Step 1: the formula.** $\det = a_{11}M_{11} - a_{12}M_{12} + a_{13}M_{13}$, using the top row $2,\ 1,\ 3$.

**Step 2: the three minors.** Cross out the row and column of each top-row entry.

- Entry $2$: delete row 1 and column 1, leaving $\begin{vmatrix} 4 & -1 \\ 2 & 1 \end{vmatrix} = 4\cdot 1 - (-1)\cdot 2 = 6$.
- Entry $1$: delete row 1 and column 2, leaving $\begin{vmatrix} 0 & -1 \\ 5 & 1 \end{vmatrix} = 0\cdot 1 - (-1)\cdot 5 = 5$.
- Entry $3$: delete row 1 and column 3, leaving $\begin{vmatrix} 0 & 4 \\ 5 & 2 \end{vmatrix} = 0\cdot 2 - 4\cdot 5 = -20$.

**Step 3: combine with signs $+,-,+$.**

$$\det = 2\cdot 6 - 1\cdot 5 + 3\cdot(-20).$$

**Step 4: evaluate.** $12 - 5 - 60 = -53$.

**Step 5: check the trap.** The middle term is subtracted. If you add it you get $-43$ instead.

---

:: role=check kp=determinant-3x3 id=determinant-3x3-check-1a
? Find

$$\begin{vmatrix} 0 & 2 & -1 \\ 3 & 0 & 4 \\ 1 & -2 & 0 \end{vmatrix}.$$

**Answer:** 14

**Solution:**
**Step:** Use $\det = a_{11}M_{11} - a_{12}M_{12} + a_{13}M_{13}$ with top row $0,\ 2,\ -1$.
**Step:** The minors are $M_{11} = 0\cdot 0 - 4\cdot(-2) = 8$, $M_{12} = 3\cdot 0 - 4\cdot 1 = -4$ and $M_{13} = 3\cdot(-2) - 0\cdot 1 = -6$.
**Step:** So $\det = 0\cdot 8 - 2\cdot(-4) + (-1)(-6) = 0 + 8 + 6 = 14$. The first term vanishes because its entry is $0$.

---

:: role=check kp=determinant-3x3 id=determinant-3x3-check-1b
? Find

$$\begin{vmatrix} 5 & 1 & 0 \\ -2 & 3 & 4 \\ 0 & 6 & -1 \end{vmatrix}.$$

**Answer:** -137

**Solution:**
**Step:** Expand along the top row $5,\ 1,\ 0$ with signs $+,-,+$.
**Step:** $M_{11} = 3\cdot(-1) - 4\cdot 6 = -27$ and $M_{12} = (-2)(-1) - 4\cdot 0 = 2$. The entry $0$ makes the last term vanish, so there is no need for $M_{13}$.
**Step:** $\det = 5\cdot(-27) - 1\cdot 2 + 0 = -135 - 2 = -137$.

---

## Singular matrices
:: role=tutorial kp=determinant-3x3

A square matrix whose determinant is $0$ is called **singular**. A singular matrix has no inverse (we will see why in Part 5). A matrix with a non-zero determinant is called non-singular.

So to decide whether a matrix is singular, compute its determinant and compare it with $0$. Both "$\det = 0$" and "singular" then say the same thing.

---

## Example: which statements are true?
:: role=example kp=determinant-3x3 id=determinant-3x3-sec2

Which statements are true for the matrix $A$?

I. $\det(A) = 0$

II. $A$ is **not** singular

III. $A$ is singular

$$A = \begin{bmatrix} 1 & 2 & 3 \\ 2 & 1 & 0 \\ 3 & 3 & 3 \end{bmatrix}$$

**Step 1: what decides it.** $A$ is singular exactly when $\det(A) = 0$, so everything hinges on the determinant.

**Step 2: expand along the top row.**

$$\det(A) = 1\begin{vmatrix} 1 & 0 \\ 3 & 3 \end{vmatrix} - 2\begin{vmatrix} 2 & 0 \\ 3 & 3 \end{vmatrix} + 3\begin{vmatrix} 2 & 1 \\ 3 & 3 \end{vmatrix}.$$

**Step 3: the minors.** $1\cdot 3 - 0\cdot 3 = 3$, then $2\cdot 3 - 0\cdot 3 = 6$, then $2\cdot 3 - 1\cdot 3 = 3$.

**Step 4: combine.** $\det(A) = 3 - 2\cdot 6 + 3\cdot 3 = 3 - 12 + 9 = 0$.

**Step 5: judge each statement.** The determinant is $0$, so I is true, $A$ is singular so III is true, and II (which says the opposite) is false. Only I and III are true.

---

:: role=check kp=determinant-3x3 id=determinant-3x3-check-2a
? Which statements are true for the matrix $B$?

I. $\det(B) = 0$

II. $B$ is singular

III. $\det(B) = 2$

$$B = \begin{bmatrix} 1 & 0 & 2 \\ 3 & 1 & 4 \\ 4 & 1 & 6 \end{bmatrix}$$

1. I only
2. I and II only
3. II and III only
4. III only
5. None of them

**Correct:** 2

**Solution:**
**Step:** $B$ is singular exactly when $\det(B) = 0$, so compute the determinant by the top row.
**Step:** $\det(B) = 1(1\cdot 6 - 4\cdot 1) - 0(3\cdot 6 - 4\cdot 4) + 2(3\cdot 1 - 1\cdot 4) = 1\cdot 2 - 0 + 2\cdot(-1) = 0$.
**Step:** So I is true and II is true (zero determinant means singular), while III is false. The answer is I and II only.

---

:: role=check kp=determinant-3x3 id=determinant-3x3-check-2b
? Which statements are true for the matrix $C$?

I. $\det(C) = 9$

II. $C$ is singular

III. $C$ is not singular

$$C = \begin{bmatrix} 1 & 2 & 0 \\ 4 & 5 & 6 \\ 7 & 8 & 9 \end{bmatrix}$$

1. I only
2. II only
3. I and II only
4. I and III only
5. III only

**Correct:** 4

**Solution:**
**Step:** Compute the determinant first, then read off what it says about singularity.
**Step:** $\det(C) = 1(5\cdot 9 - 6\cdot 8) - 2(4\cdot 9 - 6\cdot 7) + 0 = 1\cdot(-3) - 2\cdot(-6) = -3 + 12 = 9$.
**Step:** The determinant is $9 \ne 0$, so $C$ is not singular. I is true, II is false, III is true: I and III only.

---

## An unknown entry
:: role=tutorial kp=determinant-3x3

When one entry is an unknown $k$, expand the determinant with $k$ left in. Each minor is then an expression, and the whole determinant turns out to be a **simple expression in $k$**, often linear.

Then put the information you are given on the other side of an equals sign. "The determinant is $7$" gives $\det = 7$. "The matrix is singular" gives $\det = 0$. Solve for $k$ as in any equation.

---

## Example: finding $k$ from the determinant
:: role=example kp=determinant-3x3 id=determinant-3x3-sec3

The determinant of

$$\begin{bmatrix} 1 & 3 & -2 \\ 4 & 2 & k \\ 0 & 1 & 3 \end{bmatrix}$$

is $-35$. Find $k$.

**Step 1: expand with $k$ in place.** Along the top row,

$$\det = 1\begin{vmatrix} 2 & k \\ 1 & 3 \end{vmatrix} - 3\begin{vmatrix} 4 & k \\ 0 & 3 \end{vmatrix} + (-2)\begin{vmatrix} 4 & 2 \\ 0 & 1 \end{vmatrix}.$$

**Step 2: the minors.** $2\cdot 3 - k\cdot 1 = 6 - k$, then $4\cdot 3 - k\cdot 0 = 12$, then $4\cdot 1 - 2\cdot 0 = 4$.

**Step 3: combine.** $\det = (6 - k) - 3\cdot 12 - 2\cdot 4 = 6 - k - 36 - 8 = -k - 38$.

**Step 4: use the given value.** $-k - 38 = -35$, so $-k = 3$ and $k = -3$.

**Step 5: check.** With $k = -3$: $-(-3) - 38 = -35$ ✓.

---

:: role=check kp=determinant-3x3 id=determinant-3x3-check-3a
? The determinant of

$$\begin{bmatrix} 2 & k & 1 \\ 1 & 3 & 0 \\ 4 & -1 & 2 \end{bmatrix}$$

is $7$. Find $k$.

**Answer:** -4

**Solution:**
**Step:** Expand along the top row with $k$ left in: $\det = 2(3\cdot 2 - 0\cdot(-1)) - k(1\cdot 2 - 0\cdot 4) + 1(1\cdot(-1) - 3\cdot 4)$.
**Step:** That is $2\cdot 6 - k\cdot 2 + (-13) = 12 - 2k - 13 = -2k - 1$.
**Step:** Set $-2k - 1 = 7$, so $-2k = 8$ and $k = -4$. Check: $-2(-4) - 1 = 7$ ✓.

---

:: role=check kp=determinant-3x3 id=determinant-3x3-check-3b
? The matrix

$$\begin{bmatrix} 1 & x & 2 \\ 0 & 3 & 1 \\ 2 & -1 & x \end{bmatrix}$$

is singular. Find $x$.

**Answer:** \frac{11}{5}

**Solution:**
**Step:** Singular means the determinant is $0$. Expand along the top row with $x$ left in: $\det = 1(3x - 1\cdot(-1)) - x(0\cdot x - 1\cdot 2) + 2(0\cdot(-1) - 3\cdot 2)$.
**Step:** That is $(3x + 1) + 2x - 12 = 5x - 11$.
**Step:** Set $5x - 11 = 0$, so $x = \tfrac{11}{5}$.

---

# Lesson: recap
:: id=determinant-3x3-recap minutes=3

## Method
:: role=tutorial kp=determinant-3x3

Expand along the top row:

$$\begin{vmatrix} a & b & c \\ d & e & f \\ g & h & i \end{vmatrix} = a\begin{vmatrix} e & f \\ h & i \end{vmatrix} - b\begin{vmatrix} d & f \\ g & i \end{vmatrix} + c\begin{vmatrix} d & e \\ g & h \end{vmatrix},$$

with signs $+,-,+$. Each $2 \times 2$ determinant is the matrix left after deleting that entry's row and column. A matrix is singular exactly when its determinant is $0$. With an unknown entry, expand with the unknown left in and solve $\det = $ the given value.

Example: $\begin{vmatrix} 1 & 0 & 2 \\ 0 & 1 & 0 \\ 3 & 0 & 1 \end{vmatrix} = 1\cdot 1 - 0 + 2\cdot(0 - 3) = -5$.

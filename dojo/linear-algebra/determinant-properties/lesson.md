---
topic: determinant-properties
title: Basic properties of determinants
order: 350
kps:
  - key: determinant-properties
    title: "Using the identity, triangular and transpose properties, zero-heavy matrices and volumes to find determinants quickly"
    prerequisites: [laplace-expansion/laplace-expansion, special-matrices/classify-matrices]
---

# Lesson: full
:: id=determinant-properties-lesson minutes=18 title="Basic properties of determinants"

## Three shortcuts
:: role=tutorial kp=determinant-properties

Some matrices need almost no calculation. A **triangular** matrix has only zeros on one side of the main diagonal: either everything **below** it (upper triangular) or everything **above** it (lower triangular). A **diagonal** matrix has zeros on both sides.

Three properties of the determinant cover these matrices:

- **I. Identity.** $\det(I) = 1$ for every identity matrix $I$.
- **II. Triangular and diagonal matrices.** The determinant is the **product of the main-diagonal entries**. The entries off the diagonal do not matter.
- **III. Transpose.** $\det(A^T) = \det(A)$. Swapping rows and columns does not change the determinant.

Property II explains I, since $I$ is diagonal with every diagonal entry $1$.

---

## Example: a triangular matrix
:: role=example kp=determinant-properties id=determinant-properties-sec1

Find

$$\begin{vmatrix} -3 & 0 & 0 & 0 \\ 4 & 2 & 0 & 0 \\ 1 & 5 & \sqrt{2} & 0 \\ 7 & 0 & 9 & -\sqrt{2} \end{vmatrix}.$$

**Step 1: classify.** Every entry above the main diagonal is $0$, so the matrix is lower triangular. Property II applies.

**Step 2: read the diagonal.** The main diagonal is $-3,\ 2,\ \sqrt{2},\ -\sqrt{2}$.

**Step 3: multiply.** $\det = (-3)\cdot 2\cdot\sqrt{2}\cdot(-\sqrt{2})$.

**Step 4: simplify.** $(-3)\cdot 2 = -6$, and $\sqrt{2}\cdot(-\sqrt{2}) = -2$, so $\det = (-6)(-2) = 12$.

**Step 5: note.** The entries $4,\ 1,\ 5,\ 7,\ 9$ never entered the calculation.

---

:: role=check kp=determinant-properties id=determinant-properties-check-1a
? Find

$$\begin{vmatrix} 2 & 7 & 1 \\ 0 & -3 & 5 \\ 0 & 0 & 4 \end{vmatrix}.$$

**Answer:** -24

**Solution:**
**Step:** All entries below the main diagonal are $0$, so the matrix is upper triangular and the determinant is the product of the diagonal entries.
**Step:** The diagonal is $2,\ -3,\ 4$, so $\det = 2\cdot(-3)\cdot 4 = -24$.

---

:: role=check kp=determinant-properties id=determinant-properties-check-1b
? Let $A = -2I$, where $I$ is the $3 \times 3$ identity matrix. Find $\det(A)$.

**Answer:** -8

**Solution:**
**Step:** $A = -2I$ is a diagonal matrix with $-2$ in each of the three diagonal places, and zeros elsewhere.
**Step:** By Property II, $\det(A) = (-2)(-2)(-2) = -8$.

---

## Matrices with many zeros
:: role=tutorial kp=determinant-properties

Most matrices are not triangular, but many have a row or column that is nearly all zeros. Then:

1. Expand along that row or column. One term is left.
2. If the smaller matrix is triangular, use Property II. Otherwise expand again.

Do not forget the cofactor sign $(-1)^{i+j}$ in front of each step.

---

## Example: one expansion, then a triangular matrix
:: role=example kp=determinant-properties id=determinant-properties-sec2

Find

$$\begin{vmatrix} 3 & 1 & 4 & 2 \\ 0 & 2 & 0 & 0 \\ 0 & 5 & -1 & 0 \\ 0 & 8 & 6 & 2 \end{vmatrix}.$$

**Step 1: pick a line.** Column $1$ is $3,\ 0,\ 0,\ 0$: three zeros. Expanding down it leaves $\det = 3\,C_{11}$.

**Step 2: the sign.** $(-1)^{1+1} = +1$, so $\det = 3\,M_{11}$, where $M_{11}$ deletes row 1 and column 1:

$$\det = 3\begin{vmatrix} 2 & 0 & 0 \\ 5 & -1 & 0 \\ 8 & 6 & 2 \end{vmatrix}.$$

**Step 3: spot the triangle.** The remaining $3 \times 3$ matrix has zeros above its diagonal, so it is lower triangular. Its determinant is $2\cdot(-1)\cdot 2 = -4$.

**Step 4: finish.** $\det = 3\cdot(-4) = -12$.

---

:: role=check kp=determinant-properties id=determinant-properties-check-2a
? Find

$$\begin{vmatrix} 2 & 0 & 0 & 0 \\ 3 & 1 & 4 & 0 \\ 5 & 2 & -1 & 6 \\ 7 & 0 & 0 & 3 \end{vmatrix}.$$

**Answer:** -54

**Solution:**
**Step:** Row $1$ is $2,\ 0,\ 0,\ 0$. Expanding along it gives $\det = 2\,C_{11}$, with sign $(-1)^{1+1} = +1$.
**Step:** Deleting row 1 and column 1 leaves $\begin{vmatrix} 1 & 4 & 0 \\ 2 & -1 & 6 \\ 0 & 0 & 3 \end{vmatrix}$. Its last row is $0,\ 0,\ 3$, so expand along it: $3\cdot\begin{vmatrix} 1 & 4 \\ 2 & -1 \end{vmatrix} = 3(-1 - 8) = -27$.
**Step:** So $\det = 2\cdot(-27) = -54$.

---

:: role=check kp=determinant-properties id=determinant-properties-check-2b
? Find

$$\begin{vmatrix} 4 & 1 & 0 & 2 \\ 0 & 3 & 0 & 0 \\ 2 & 5 & 1 & 0 \\ 0 & 7 & 0 & -1 \end{vmatrix}.$$

**Answer:** -12

**Solution:**
**Step:** Row $2$ is $0,\ 3,\ 0,\ 0$. Expanding along it gives $\det = 3\,C_{22}$ with sign $(-1)^{2+2} = +1$.
**Step:** Deleting row 2 and column 2 leaves $\begin{vmatrix} 4 & 0 & 2 \\ 2 & 1 & 0 \\ 0 & 0 & -1 \end{vmatrix}$. Its last row is $0,\ 0,\ -1$, so expand along it: $(-1)\cdot\begin{vmatrix} 4 & 0 \\ 2 & 1 \end{vmatrix} = (-1)\cdot 4 = -4$.
**Step:** So $\det = 3\cdot(-4) = -12$.

---

## Determinants as volumes
:: role=tutorial kp=determinant-properties

The absolute value of a determinant is a size. For two vectors $\vec p$ and $\vec q$ in the plane, $|\det[\vec p\ \vec q]|$ is the area of the parallelogram they span. For three vectors in space, $|\det[\vec a\ \vec b\ \vec c]|$ is the volume of the **parallelepiped** (the slanted box) they span.

The same rule defines the volume in higher dimensions. For $n$ vectors in $n$ dimensions, put them as the **columns** of an $n \times n$ matrix $M$. The volume is

$$V = |\det(M)|.$$

The absolute value keeps the volume positive.

---

## Example: a 4-dimensional volume
:: role=example kp=determinant-properties id=determinant-properties-sec3

Find the volume of the parallelepiped spanned by

$$\vec a = \begin{bmatrix} 1 \\ 2 \\ 0 \\ 3 \end{bmatrix},\quad \vec b = \begin{bmatrix} 0 \\ -2 \\ 0 \\ 1 \end{bmatrix},\quad \vec c = \begin{bmatrix} 0 \\ 4 \\ 2 \\ 5 \end{bmatrix},\quad \vec d = \begin{bmatrix} 0 \\ 1 \\ 0 \\ -3 \end{bmatrix}.$$

**Step 1: build the matrix.** Use the vectors as columns:

$$M = \begin{bmatrix} 1 & 0 & 0 & 0 \\ 2 & -2 & 4 & 1 \\ 0 & 0 & 2 & 0 \\ 3 & 1 & 5 & -3 \end{bmatrix}.$$

**Step 2: first expansion.** Row $1$ is $1,\ 0,\ 0,\ 0$. Expanding along it gives $\det M = 1\cdot M_{11}$ (sign $+$):

$$\det M = \begin{vmatrix} -2 & 4 & 1 \\ 0 & 2 & 0 \\ 1 & 5 & -3 \end{vmatrix}.$$

**Step 3: second expansion.** Row $2$ here is $0,\ 2,\ 0$. The entry $2$ is in position $(2,2)$, sign $+$, so $\det M = 2\begin{vmatrix} -2 & 1 \\ 1 & -3 \end{vmatrix} = 2(6 - 1) = 10$.

**Step 4: the volume.** $V = |\det M| = |10| = 10$.

---

:: role=check kp=determinant-properties id=determinant-properties-check-3a
? Find the volume of the parallelepiped spanned by

$$\begin{bmatrix} 3 \\ -1 \\ 0 \\ 2 \end{bmatrix},\quad \begin{bmatrix} 0 \\ 2 \\ 0 \\ 4 \end{bmatrix},\quad \begin{bmatrix} 0 \\ 0 \\ 1 \\ -5 \end{bmatrix},\quad \begin{bmatrix} 0 \\ 0 \\ 0 \\ -2 \end{bmatrix}.$$

**Answer:** 12

**Solution:**
**Step:** Put the vectors as columns of a matrix. Its entries above the main diagonal are all $0$, so it is lower triangular, and the determinant is the product of the diagonal.
**Step:** The diagonal is $3,\ 2,\ 1,\ -2$, so $\det = 3\cdot 2\cdot 1\cdot(-2) = -12$.
**Step:** The volume is the absolute value: $V = |-12| = 12$.

---

:: role=check kp=determinant-properties id=determinant-properties-check-3b
? Find the volume of the parallelepiped spanned by

$$\begin{bmatrix} 1 \\ 0 \\ 2 \\ 0 \end{bmatrix},\quad \begin{bmatrix} 3 \\ 0 \\ -1 \\ 2 \end{bmatrix},\quad \begin{bmatrix} 0 \\ 4 \\ 1 \\ 0 \end{bmatrix},\quad \begin{bmatrix} 2 \\ 0 \\ 0 \\ 1 \end{bmatrix}.$$

**Answer:** 4

**Solution:**
**Step:** The matrix with these columns is $M = \begin{bmatrix} 1 & 3 & 0 & 2 \\ 0 & 0 & 4 & 0 \\ 2 & -1 & 1 & 0 \\ 0 & 2 & 0 & 1 \end{bmatrix}$. Row $2$ is $0,\ 0,\ 4,\ 0$, a single non-zero entry in position $(2,3)$.
**Step:** The cofactor sign is $(-1)^{2+3} = -1$, so $\det M = -4\begin{vmatrix} 1 & 3 & 2 \\ 2 & -1 & 0 \\ 0 & 2 & 1 \end{vmatrix} = -4\,[\,1(-1 - 0) - 3(2 - 0) + 2(4 - 0)\,] = -4\cdot 1 = -4$.
**Step:** The volume is $|{-4}| = 4$.

---

## Using given determinants
:: role=tutorial kp=determinant-properties

Sometimes you are given one determinant and asked about related ones, without being shown the whole matrix. Replace each piece by its value:

- $\det(A^T)$ is the same number as $\det(A)$ (III);
- $\det(I) = 1$ (I);
- a number in front just multiplies, as in $3\det(A) = 3 \cdot \text{(the value)}$.

Then evaluate each statement and judge it true or false.

---

## Example: judging statements
:: role=example kp=determinant-properties id=determinant-properties-sec4

Given $\det(A) = -3$, which statements are true?

I. $\det(A^T) = 3$

II. $2\det(A^T) = -6$

III. $\det(A^T) - \det(I) = -4$

**Step 1: the two facts we need.** By Property III, $\det(A^T) = \det(A) = -3$. By Property I, $\det(I) = 1$.

**Step 2: statement I.** It says $\det(A^T) = 3$, but $\det(A^T) = -3$. False.

**Step 3: statement II.** $2\det(A^T) = 2\cdot(-3) = -6$. True.

**Step 4: statement III.** $\det(A^T) - \det(I) = -3 - 1 = -4$. True.

**Step 5: answer.** Statements II and III are true.

---

:: role=check kp=determinant-properties id=determinant-properties-check-4a
? Given $\det(A^T) = 4$, which statements are true?

I. $5\det(A) = 20$

II. $\det(A) + \det(I) = 4$

III. $\det(A) - \det(I) = 3$

1. I only
2. I and III only
3. II only
4. II and III only
5. None of them

**Correct:** 2

**Solution:**
**Step:** By Property III, $\det(A) = \det(A^T) = 4$, and by Property I, $\det(I) = 1$.
**Step:** I: $5\cdot 4 = 20$, true. II: $4 + 1 = 5 \ne 4$, false. III: $4 - 1 = 3$, true.
**Step:** So I and III are true, which is option 2.

---

:: role=check kp=determinant-properties id=determinant-properties-check-4b
? Let $A = 3I$, where $I$ is the $3 \times 3$ identity matrix. Which statements are true?

I. $\det(A) = 27$

II. $\det(A^T) = 9$

III. $\det(A) + \det(I) = 28$

1. I only
2. I and III only
3. II only
4. II and III only
5. I, II and III

**Correct:** 2

**Solution:**
**Step:** $A = 3I$ is diagonal with $3$ in each of the three places, so $\det(A) = 3\cdot 3\cdot 3 = 27$.
**Step:** I is true. II: $\det(A^T) = \det(A) = 27$, not $9$, so it is false. III: $27 + 1 = 28$, true.
**Step:** So I and III are true, which is option 2.

---

# Lesson: recap
:: id=determinant-properties-recap minutes=3

## Method
:: role=tutorial kp=determinant-properties

$\det(I) = 1$. The determinant of a triangular or diagonal matrix is the product of its main-diagonal entries. $\det(A^T) = \det(A)$. For a matrix with a row or column of mostly zeros, expand along it (watch the sign $(-1)^{i+j}$) and look for a triangular matrix at the end. A volume is $|\det M|$ with the spanning vectors as the columns of $M$.

Example: $\begin{vmatrix} 2 & 5 \\ 0 & -3 \end{vmatrix} = 2\cdot(-3) = -6$, so the parallelogram spanned by $(2,0)$ and $(5,-3)$ has area $6$.

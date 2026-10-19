---
topic: systems-as-matrix-equations
title: Writing a 3×3 system as a matrix equation
order: 290
kps:
  - key: system-as-matrix-equation
    title: "Writing a system of three equations as Ax = b, including systems that need reorganizing"
    prerequisites: [matrix-times-vector/matrix-times-vector, augmented-matrices/augmented-matrix]
---

# Lesson: full
:: id=systems-as-matrix-equations-lesson minutes=16 title="Writing a 3×3 system as a matrix equation"

## One equation for the whole system
:: role=tutorial kp=system-as-matrix-equation

A system of three equations in three unknowns can be packed into one matrix equation, $A\mathbf{x} = \mathbf{b}$. Three pieces go in:

- the **coefficient matrix** $A$: row $i$ holds the coefficients of equation $i$, and column $j$ holds the coefficients of the $j$-th unknown;
- the **unknown vector** $\mathbf{x} = (x, y, z)$ written as a column;
- the **constant vector** $\mathbf{b}$: the number on the right-hand side of each equation, in order, as a column.

For example, the system $2x - y + 3z = 4$, $x + 5y - z = 0$, $4x + y + 2z = 7$ becomes

$$\begin{bmatrix} 2 & -1 & 3 \\ 1 & 5 & -1 \\ 4 & 1 & 2 \end{bmatrix}\begin{bmatrix} x \\ y \\ z \end{bmatrix} = \begin{bmatrix} 4 \\ 0 \\ 7 \end{bmatrix}.$$

Why is this the same system? Multiply the left side out with the row-times-column rule: row 1 gives $2x - y + 3z$, row 2 gives $x + 5y - z$ and row 3 gives $4x + y + 2z$. Those three expressions are exactly the left sides of the equations, and $\mathbf{b}$ holds their right sides.

---

## Example: filling in missing entries
:: role=example kp=system-as-matrix-equation id=system-as-matrix-equation-sec1

The system

$$\begin{cases} 4x - 7z = 3 \\ x + 2y + z = 8 \\ -3x + 5y = 1 \end{cases}$$

is written as

$$\begin{bmatrix} a & 0 & -7 \\ 1 & 2 & 1 \\ -3 & b & 0 \end{bmatrix}\begin{bmatrix} x \\ y \\ z \end{bmatrix} = \begin{bmatrix} 3 \\ c \\ 1 \end{bmatrix}.$$

Find $a$, $b$ and $c$.

**Step 1: the recipe.** Row $i$ of $A$ lists the coefficients of $x$, $y$, $z$ in equation $i$, in that order. Entry $i$ of $\mathbf{b}$ is the constant on the right of equation $i$.

**Step 2: equations with a missing unknown.** Equation 1 has no $y$ term, so its $y$-coefficient is $0$: it really reads $4x + 0y - 7z = 3$. That is why the matrix has a $0$ in row 1, column 2. Equation 3 has no $z$, so it reads $-3x + 5y + 0z = 1$, which is the $0$ in the corner.

**Step 3: read off the blanks.** Row 1, column 1 is the $x$-coefficient of equation 1, so $a = 4$. Row 3, column 2 is the $y$-coefficient of equation 3, so $b = 5$. The second entry of $\mathbf{b}$ is the constant of equation 2, so $c = 8$.

**Step 4: check.** Multiply row 3 by $(x, y, z)$: $-3x + 5y + 0z = 1$. It matches the third equation, so the matrix equation says what the system says.

---

:: role=check kp=system-as-matrix-equation id=system-as-matrix-equation-check-1a
? The system

$$\begin{cases} 3x - 2y + z = 6 \\ 5y - 2z = 4 \\ x + y + 4z = -1 \end{cases}$$

is written as

$$\begin{bmatrix} 3 & -2 & 1 \\ a & 5 & -2 \\ 1 & b & 4 \end{bmatrix}\begin{bmatrix} x \\ y \\ z \end{bmatrix} = \begin{bmatrix} 6 \\ 4 \\ c \end{bmatrix}.$$

Find $a$, $b$ and $c$.

**Input:** $a =$
**Answer:** 0
**Input:** $b =$
**Answer:** 1
**Input:** $c =$
**Answer:** -1

**Solution:**
**Step:** Row 2 of $A$ lists the coefficients of $x$, $y$, $z$ in equation 2, which is $5y - 2z = 4$. There is no $x$ term, so it is $0x + 5y - 2z = 4$ and $a = 0$.
**Step:** Row 3 comes from $x + y + 4z = -1$. The coefficient of $y$ is $1$ (a bare $y$ means $1y$), so $b = 1$. The constant on the right is $-1$, so $c = -1$.

---

:: role=check kp=system-as-matrix-equation id=system-as-matrix-equation-check-1b
? The system

$$\begin{cases} 7x + 2y = 9 \\ -x + 3y - 6z = 4 \\ 2x - z = -5 \end{cases}$$

is written as

$$\begin{bmatrix} 7 & 2 & a \\ -1 & 3 & -6 \\ 2 & b & -1 \end{bmatrix}\begin{bmatrix} x \\ y \\ z \end{bmatrix} = \begin{bmatrix} 9 \\ c \\ -5 \end{bmatrix}.$$

Find $a$, $b$ and $c$.

**Input:** $a =$
**Answer:** 0
**Input:** $b =$
**Answer:** 0
**Input:** $c =$
**Answer:** 4

**Solution:**
**Step:** Equation 1 is $7x + 2y = 9$ with no $z$, so it is $7x + 2y + 0z = 9$. The $z$-coefficient in row 1 is $a = 0$.
**Step:** Equation 3 is $2x - z = -5$ with no $y$, so it is $2x + 0y - z = -5$ and $b = 0$. Equation 2 has constant $4$, so $c = 4$.

---

## When the system is not in standard form
:: role=tutorial kp=system-as-matrix-equation

The recipe needs every equation in **standard form**: the unknowns on the left in the order $x$, $y$, $z$, each appearing once, and only a constant on the right. Many systems do not arrive that way, so reorganize first:

1. Move every unknown to the left side and every plain number to the right side. Moving a term across the equals sign changes its sign.
2. Combine like terms, so each unknown appears once.
3. Put the unknowns in the order $x$, $y$, $z$. Write $0$ for any unknown that is absent.

Only then read the coefficients into $A$ and the constants into $\mathbf{b}$. Reading straight from the messy version is the usual way to get a sign wrong.

---

## Example: reorganizing first
:: role=example kp=system-as-matrix-equation id=system-as-matrix-equation-sec2

The system

$$\begin{cases} x + 2y - z = 3 \\ 4z - 2 = y + 3x \\ 2y = x - 6 \end{cases}$$

is written as

$$\begin{bmatrix} 1 & 2 & -1 \\ a & -1 & 4 \\ b & 2 & 0 \end{bmatrix}\begin{bmatrix} x \\ y \\ z \end{bmatrix} = \begin{bmatrix} 3 \\ c \\ -6 \end{bmatrix}.$$

Find $a$, $b$ and $c$.

**Step 1: spot what is out of form.** Equation 1 is already in standard form. Equation 2 has unknowns on both sides and a number on the left. Equation 3 has $x$ on the right.

**Step 2: reorganize equation 2.** Subtract $y$ and $3x$ from both sides, and add $2$ to both sides, so the unknowns sit on the left and the number on the right:

$$-3x - y + 4z = 2.$$

**Step 3: reorganize equation 3.** Subtract $x$ from both sides:

$$-x + 2y + 0z = -6.$$

There is no $z$, so we write $0z$.

**Step 4: read off the blanks.** The $x$-coefficient of equation 2 is $a = -3$. The $x$-coefficient of equation 3 is $b = -1$. The constant of equation 2 is $c = 2$.

**Step 5: check.** Row 2 of the matrix is $(-3, -1, 4)$, and $-1$ in the middle matches the $-1$ we were given. That agrees with the $-y$ we found, so the reorganizing was consistent.

---

:: role=check kp=system-as-matrix-equation id=system-as-matrix-equation-check-2a
? The system

$$\begin{cases} y = 2x + 3z - 4 \\ 5 + x = z \\ 3x + y + z = 7 \end{cases}$$

is written as

$$\begin{bmatrix} a & 1 & -3 \\ 1 & 0 & b \\ 3 & 1 & 1 \end{bmatrix}\begin{bmatrix} x \\ y \\ z \end{bmatrix} = \begin{bmatrix} c \\ -5 \\ 7 \end{bmatrix}.$$

Find $a$, $b$ and $c$.

**Input:** $a =$
**Answer:** -2
**Input:** $b =$
**Answer:** -1
**Input:** $c =$
**Answer:** -4

**Solution:**
**Step:** Equation 1: move $2x$ and $3z$ to the left and keep $-4$ on the right, giving $-2x + y - 3z = -4$. So $a = -2$ and $c = -4$.
**Step:** Equation 2: move $z$ to the left and $5$ to the right, giving $x + 0y - z = -5$. So $b = -1$, which agrees with the given constant $-5$.

---

:: role=check kp=system-as-matrix-equation id=system-as-matrix-equation-check-2b
? The system

$$\begin{cases} 2x - 3 = y \\ z + 4y = 6 - x \\ x - y + z = 0 \end{cases}$$

is written as

$$\begin{bmatrix} 2 & -1 & a \\ b & 4 & 1 \\ 1 & -1 & 1 \end{bmatrix}\begin{bmatrix} x \\ y \\ z \end{bmatrix} = \begin{bmatrix} c \\ 6 \\ 0 \end{bmatrix}.$$

Find $a$, $b$ and $c$.

**Input:** $a =$
**Answer:** 0
**Input:** $b =$
**Answer:** 1
**Input:** $c =$
**Answer:** 3

**Solution:**
**Step:** Equation 1: move $y$ to the left and $-3$ to the right, giving $2x - y + 0z = 3$. There is no $z$, so $a = 0$, and the constant is $c = 3$.
**Step:** Equation 2: move $x$ to the left, giving $x + 4y + z = 6$. So the $x$-coefficient is $b = 1$, and the given $6$ matches.

---

# Lesson: recap
:: id=systems-as-matrix-equations-recap minutes=3

## Method
:: role=tutorial kp=system-as-matrix-equation

1. Put every equation in standard form: unknowns on the left in the order $x, y, z$ (combine like terms, write $0$ for a missing one), the plain number on the right.
2. Row $i$ of $A$ is the coefficients of equation $i$. Column $j$ belongs to the $j$-th unknown.
3. $\mathbf{x}$ is the column of unknowns and $\mathbf{b}$ is the column of right-hand constants. Then the system is $A\mathbf{x} = \mathbf{b}$.

Example: $5x = 2y - 1$, $z - x = 3$, $y + z = 4$ becomes $5x - 2y + 0z = -1$, $-x + 0y + z = 3$, $0x + y + z = 4$, so

$$A = \begin{bmatrix} 5 & -2 & 0 \\ -1 & 0 & 1 \\ 0 & 1 & 1 \end{bmatrix}, \qquad \mathbf{b} = \begin{bmatrix} -1 \\ 3 \\ 4 \end{bmatrix}.$$

---
topic: augmented-matrices
title: Systems as augmented matrices
order: 100
kps:
  - key: linear-equations
    title: "Recognising a linear equation"
    prerequisites: []
  - key: augmented-matrix
    title: "Writing a linear system as a coefficient or augmented matrix, and reading it back"
    prerequisites: [linear-equations]
---

# Lesson: full
:: id=augmented-matrices-lesson minutes=26 title="Systems as augmented matrices"

## What makes an equation linear?
:: role=tutorial kp=linear-equations

A **linear equation** in the variables $x_1, x_2, \dots, x_n$ is an equation that can be written as

$$a_1x_1 + a_2x_2 + \dots + a_nx_n = b,$$

where $a_1, \dots, a_n$ and $b$ are fixed numbers. The $a_i$ are the **coefficients**. Everything that makes an equation linear comes down to three rules about the **variables**:

- each variable appears only to the **first power** (no $x^2$, no $x^{-1}$, no $\sqrt{x}$);
- no variable is **multiplied by another variable** (no $x_1x_2$);
- no variable sits **inside a function or a denominator** (no $\sin x_1$, no $2^{x_1}$, no $\dfrac{1}{x_1}$).

The numbers are allowed to be anything. A coefficient such as $\tfrac13$, $\sqrt2$, $\pi$ or even $\sin\frac{\pi}{6}$ is just a number, so it does not spoil linearity. Dividing a variable by a number, as in $\dfrac{x_1}{3}$, is the same as multiplying it by $\tfrac13$, so that is fine too.

The test is applied **after tidying up**: expand brackets and move terms across the equals sign first, because an equation can look non-linear and then turn out to be linear.

---

## Example: a variable under a root
:: role=example kp=linear-equations id=linear-equations-sec1

Is $x_1 - 3\sqrt{x_2} + 2x_3 = 5$ a linear equation in $x_1, x_2, x_3$?

**Step 1: recall the rules.** In a linear equation every variable is to the first power, and no variable is inside a root, a function or a denominator.

**Step 2: inspect each term.** The terms $x_1$ and $2x_3$ are fine: a number times a variable. The term $-3\sqrt{x_2}$ is different. It contains $\sqrt{x_2} = x_2^{1/2}$, so $x_2$ appears to the power $\tfrac12$ and not to the first power.

**Step 3: conclude.** One bad term is enough. The equation is **not linear**. Notice that the three outside numbers ($1$, $-3$, $2$, $5$) played no role in the decision: only how the variables are used matters.

---

:: role=check kp=linear-equations id=linear-equations-lesson-check-1a
? Is $x_1x_2 = 7$ a linear equation in $x_1, x_2$?

1. Yes, because the right-hand side is a number
2. Yes, because each variable appears only to the first power
3. No, because it has only one term on the left
4. No, because the two variables are multiplied together
5. No, because the coefficient of $x_1$ is not written

**Correct:** 4

**Solution:**
**Step:** The second rule says that no variable may be multiplied by another variable. In $x_1x_2$ the two variables are multiplied, so the equation is not linear, even though each variable is to the first power.
**Step:** The other options are tempting but wrong: a missing coefficient just means the coefficient is $1$, and a number on the right-hand side is always allowed.

---

:: role=check kp=linear-equations id=linear-equations-lesson-check-1b
? Is $3x_1 - 2x_2 + 0.5x_3 = -4$ a linear equation in $x_1, x_2, x_3$?

1. No, because $0.5$ is not a whole number
2. No, because the right-hand side is negative
3. Yes, because every variable is to the first power and multiplied only by a number
4. No, because there are three variables
5. Yes, but only if all the coefficients are positive

**Correct:** 3

**Solution:**
**Step:** Check the rules term by term. $3x_1$, $-2x_2$ and $0.5x_3$ are each a number times one variable to the first power, and there are no products, roots or denominators of variables.
**Step:** So the equation is linear. Coefficients may be decimals, fractions or negative, and a linear equation may have any number of variables.

---

## Tidying up first
:: role=example kp=linear-equations id=linear-equations-sec2

Is $2(x_1 - x_2) + \sqrt5\,x_3 = x_1 + 6$ a linear equation in $x_1, x_2, x_3$?

**Step 1: tidy up.** The equation has brackets and a variable on both sides, so we first expand and collect the variable terms on the left. Expanding gives $2x_1 - 2x_2 + \sqrt5\,x_3 = x_1 + 6$. Subtracting $x_1$ from both sides gives

$$x_1 - 2x_2 + \sqrt5\,x_3 = 6.$$

**Step 2: apply the rules.** Each variable is to the first power and multiplied only by a number. The coefficient $\sqrt5$ is an irrational number, but it is still just a number, which is allowed.

**Step 3: conclude.** The equation is **linear**, with coefficients $1, -2, \sqrt5$ and constant $6$.

---

:: role=check kp=linear-equations id=linear-equations-lesson-check-2a
? Is $\dfrac{x_1}{3} - x_2 = \pi$ a linear equation in $x_1, x_2$?

1. No, because $x_1$ is in a fraction
2. No, because $\pi$ is not a rational number
3. Yes, because $\dfrac{x_1}{3} = \tfrac13 x_1$ is a number times a variable, and $\pi$ is just a number
4. No, because there is a fraction and a variable in the same equation
5. Yes, but only after multiplying through by $3$

**Correct:** 3

**Solution:**
**Step:** Dividing a variable by a number is the same as multiplying it by its reciprocal, so $\dfrac{x_1}{3} = \tfrac13x_1$. The variable is not in a denominator.
**Step:** The right-hand side $\pi$ is a fixed number, and a constant may be any real number. So the equation is linear, with no need to multiply through by $3$.

---

:: role=check kp=linear-equations id=linear-equations-lesson-check-2b
? Is $x_1 + \dfrac{4}{x_2} = 1$ a linear equation in $x_1, x_2$?

1. Yes, because $4$ is a number
2. Yes, because each variable appears only once
3. No, because there is a number on the right-hand side
4. No, because $x_1$ has coefficient $1$
5. No, because $\dfrac{4}{x_2} = 4x_2^{-1}$ has the variable in the denominator

**Correct:** 5

**Solution:**
**Step:** Here the variable $x_2$ is in a denominator, which means it appears to the power $-1$. Linear equations allow only the first power.
**Step:** A number in a numerator is harmless, and so is a coefficient of $1$. The denominator is what breaks the rule, so the equation is not linear.

---

## Coefficient matrix and augmented matrix
:: role=tutorial kp=augmented-matrix

A **system of linear equations** is a list of linear equations in the same variables. Writing the variable names again and again is a lot of ink, and everything we will do to solve a system only touches the numbers. So we keep just the numbers, in a table.

Take the system

$$\begin{cases} 2x + 5y = -1 \\ -3x + 7y = 1 \end{cases}$$

The **coefficient matrix** holds the coefficients of the variables, one row per equation and one column per variable:

$$\begin{bmatrix} 2 & 5 \\ -3 & 7 \end{bmatrix}.$$

The **augmented matrix** adds one more column, the right-hand sides, separated by a vertical bar:

$$\left[\begin{array}{cc|c} 2 & 5 & -1 \\ -3 & 7 & 1 \end{array}\right].$$

The bar is only a reminder that the last column is not a variable. Two rules make the table unambiguous:

- **Fix the order of the variables** and keep it in every row. When the names are $x, y, z$ or $a, b, c$ the order is alphabetical, and for $x_1, x_2, x_3$ it is numerical.
- **A missing variable has coefficient $0$.** The equation $2y = -1$ in the variables $x, y$ is really $0x + 2y = -1$, so its row is $[0\ \ 2]$. Never delete the column.

Before reading off the numbers, put each equation in standard form: all variable terms on the left in the fixed order, the constant alone on the right. Move a term across the equals sign by adding or subtracting it, never by multiplying the equation by anything, so the signs stay as they were.

---

## Example: the coefficient matrix
:: role=example kp=augmented-matrix id=augmented-matrix-sec1

Find the coefficient matrix of the system

$$\begin{cases} 2x - 5y = 7 \\ 4y = -3 \end{cases}$$

**Step 1: recall what the matrix holds.** The coefficient matrix has one row per equation and one column per variable, in the order $x, y$. Each entry is the number multiplying that variable.

**Step 2: make every coefficient visible.** The second equation has no $x$, so we write it as $0x + 4y = -3$. Now both equations show both variables.

**Step 3: read the rows.** Row 1 is $[2\ \ -5]$ and row 2 is $[0\ \ 4]$. The right-hand sides $7$ and $-3$ are not coefficients, so they do not appear:

$$\begin{bmatrix} 2 & -5 \\ 0 & 4 \end{bmatrix}.$$

---

:: role=check kp=augmented-matrix id=augmented-matrix-lesson-check-1a
? Find the coefficient matrix of the system

$$\begin{cases} -x + 3y = 2 \\ x = 6 \end{cases}$$

**Answer:** \begin{pmatrix} -1 & 3 \\ 1 & 0 \end{pmatrix}

**Solution:**
**Step:** The coefficient matrix lists the coefficients of $x$ and $y$ in each equation. The first equation has coefficients $-1$ (an unwritten $-1$ in front of $x$) and $3$.
**Step:** The second equation $x = 6$ is $1x + 0y = 6$, so its row is $[1\ \ 0]$. The matrix is $\begin{bmatrix} -1 & 3 \\ 1 & 0 \end{bmatrix}$.

---

:: role=check kp=augmented-matrix id=augmented-matrix-lesson-check-1b
? Find the coefficient matrix of the system in the variables $x, y, z$:

$$\begin{cases} x + 2z = 4 \\ y - z = 0 \end{cases}$$

Enter a $2 \times 3$ matrix.

**Answer:** \begin{pmatrix} 1 & 0 & 2 \\ 0 & 1 & -1 \end{pmatrix}

**Solution:**
**Step:** There are three variables, so the matrix has three columns, one for each of $x, y, z$, even though each equation is missing one of them.
**Step:** Equation 1 is $1x + 0y + 2z = 4$, giving row $[1\ \ 0\ \ 2]$. Equation 2 is $0x + 1y - 1z = 0$, giving row $[0\ \ 1\ \ -1]$.

---

## Example: the augmented matrix, after tidying up
:: role=example kp=augmented-matrix id=augmented-matrix-sec2

Find the augmented matrix, with the variables in the order $x, y, z$, of the system

$$\begin{cases} z = 2y + 5x \\ y - 4 + x = 2z \\ 3 - z = x + 2y \end{cases}$$

**Step 1: recall the target form.** Each equation must end up with the variable terms on the left in the order $x, y, z$ and the constant alone on the right. We move terms only by adding or subtracting.

**Step 2: tidy equation 1.** Subtract $2y$ and $5x$ from both sides of $z = 2y + 5x$:

$$-5x - 2y + z = 0.$$

**Step 3: tidy equation 2.** Subtract $2z$ from both sides, put the variables in order, and add $4$ to both sides: $x + y - 2z = 4$.

**Step 4: tidy equation 3.** Subtract $x + 2y$ from both sides and subtract $3$ from both sides, which gives $-x - 2y - z = -3$.

**Step 5: read off the numbers.** The coefficients go left of the bar and the right-hand sides right of it:

$$\left[\begin{array}{ccc|c} -5 & -2 & 1 & 0 \\ 1 & 1 & -2 & 4 \\ -1 & -2 & -1 & -3 \end{array}\right].$$

---

:: role=check kp=augmented-matrix id=augmented-matrix-lesson-check-2a
? Find the augmented matrix, in the order $x, y, z$, of the system

$$\begin{cases} x + 2y = 3z - 1 \\ y = 2x + 4 \\ z + 5 = x \end{cases}$$

Enter a $3 \times 4$ matrix. Move terms only by adding or subtracting.

**Answer:** \begin{pmatrix} 1 & 2 & -3 & -1 \\ -2 & 1 & 0 & 4 \\ -1 & 0 & 1 & -5 \end{pmatrix}

**Solution:**
**Step:** Put each equation in standard form. Equation 1: subtract $3z$ from both sides, giving $x + 2y - 3z = -1$. Equation 2: subtract $2x$, giving $-2x + y = 4$, which is $-2x + y + 0z = 4$.
**Step:** Equation 3: subtract $x$ from both sides and subtract $5$ from both sides, giving $-x + z = -5$, which is $-x + 0y + z = -5$.
**Step:** Read the rows: $[1\ \ 2\ \ -3\ |\ -1]$, $[-2\ \ 1\ \ 0\ |\ 4]$ and $[-1\ \ 0\ \ 1\ |\ -5]$.

---

:: role=check kp=augmented-matrix id=augmented-matrix-lesson-check-2b
? Find the augmented matrix, in the order $x, y, z$, of the system

$$\begin{cases} 2x + y = 6 - z \\ x = 3y - 2 \\ 4 = x + y + z \end{cases}$$

Enter a $3 \times 4$ matrix. Move terms only by adding or subtracting.

**Answer:** \begin{pmatrix} 2 & 1 & 1 & 6 \\ 1 & -3 & 0 & -2 \\ -1 & -1 & -1 & -4 \end{pmatrix}

**Solution:**
**Step:** Equation 1: add $z$ to both sides to get $2x + y + z = 6$. Equation 2: subtract $3y$ from both sides to get $x - 3y = -2$, so the $z$ coefficient is $0$.
**Step:** Equation 3 has all its variables on the right. Subtract $x + y + z$ from both sides: $4 - x - y - z = 0$, then subtract $4$: $-x - y - z = -4$.
**Step:** The rows are $[2\ \ 1\ \ 1\ |\ 6]$, $[1\ \ -3\ \ 0\ |\ -2]$ and $[-1\ \ -1\ \ -1\ |\ -4]$.

---

## Example: from the matrix back to the equations
:: role=example kp=augmented-matrix id=augmented-matrix-sec3

Write the system of equations, in the variables $x$ and $y$, that has the augmented matrix

$$\left[\begin{array}{cc|c} 4 & -1 & 9 \\ 2 & 3 & -6 \end{array}\right].$$

**Step 1: recall how to read it.** Each row is one equation. The entries to the left of the bar are the coefficients of the variables, in order, and the entry to the right of the bar is the right-hand side.

**Step 2: read row 1.** The numbers $4, -1$ multiply $x$ and $y$, and $9$ is the constant, so row 1 says $4x - 1y = 9$, which we write as $4x - y = 9$.

**Step 3: read row 2.** In the same way, $2x + 3y = -6$.

**Step 4: write the system.**

$$\begin{cases} 4x - y = 9 \\ 2x + 3y = -6 \end{cases}$$

---

:: role=check kp=augmented-matrix id=augmented-matrix-lesson-check-3a
? The augmented matrix of a system in $x, y$ is

$$\left[\begin{array}{cc|c} 1 & -3 & 8 \\ -2 & 1 & 0 \end{array}\right].$$

Which system is it?

1. $x - 3y = 8$ and $-2x + y = 0$
2. $x - 3y = 8$ and $2x + y = 0$
3. $x + 3y = 8$ and $-2x + y = 0$
4. $-3x + y = 1$ and $8x + 0y = 0$
5. $x - 3y = 0$ and $-2x + y = 8$

**Correct:** 1

**Solution:**
**Step:** Row 1 is $[1\ \ -3\ |\ 8]$, so the equation is $1x - 3y = 8$. Row 2 is $[-2\ \ 1\ |\ 0]$, so the equation is $-2x + 1y = 0$.
**Step:** The signs must be copied exactly (options 2 and 3 flip one), and the last column is the right-hand side (options 4 and 5 misplace it).

---

:: role=check kp=augmented-matrix id=augmented-matrix-lesson-check-3b
? A system in the variables $x, y, z$ has the augmented matrix

$$\left[\begin{array}{ccc|c} 1 & 0 & -2 & 3 \\ 0 & 5 & 1 & 0 \end{array}\right].$$

Which equation is row 2?

1. $0x + 5y + z = 0$, which is $5y + z = 0$
2. $5x + y = 0$
3. $x + 5y + z = 0$
4. $5y + z = 1$
5. $0 + 5y + z = 3$

**Correct:** 1

**Solution:**
**Step:** Row 2 is $[0\ \ 5\ \ 1\ |\ 0]$. The columns correspond to $x, y, z$ in that order, so the coefficients are $0$ for $x$, $5$ for $y$ and $1$ for $z$, and the right-hand side is $0$.
**Step:** A coefficient of $0$ means the variable is missing from the equation, so row 2 is $5y + z = 0$. The $x$ must not appear (option 3), and the entries of row 1 do not belong to row 2.

---

## Variables with other names
:: role=example kp=augmented-matrix id=augmented-matrix-sec4

Find the augmented matrix of the system in the variables $a, b, c, d$:

$$\begin{cases} \dfrac d2 = c \\ a + 2b = 3c - 4 \\ b = 7 \end{cases}$$

**Step 1: fix the order and the target.** The order is alphabetical: $a, b, c, d$. Each equation must have its variable terms on the left in this order, with every one of the four variables accounted for (a missing one has coefficient $0$), and the constant on the right.

**Step 2: tidy equation 1.** Subtract $c$ from both sides: $\tfrac12 d - c = 0$. Written with all four variables this is $0a + 0b - 1c + \tfrac12 d = 0$.

**Step 3: tidy equation 2.** Subtract $3c$ from both sides, which leaves the $-4$ alone on the right: $a + 2b - 3c = -4$. With the missing variable written out: $1a + 2b - 3c + 0d = -4$.

**Step 4: tidy equation 3.** $b = 7$ is $0a + 1b + 0c + 0d = 7$.

**Step 5: read off the numbers.**

$$\left[\begin{array}{cccc|c} 0 & 0 & -1 & \tfrac12 & 0 \\ 1 & 2 & -3 & 0 & -4 \\ 0 & 1 & 0 & 0 & 7 \end{array}\right].$$

---

:: role=check kp=augmented-matrix id=augmented-matrix-lesson-check-4a
? Find the augmented matrix, in the order $p, q, r$, of the system

$$\begin{cases} q = 3p - 2 \\ r + p = 4q \end{cases}$$

Enter a $2 \times 4$ matrix. Move terms only by adding or subtracting.

**Answer:** \begin{pmatrix} -3 & 1 & 0 & -2 \\ 1 & -4 & 1 & 0 \end{pmatrix}

**Solution:**
**Step:** The order is $p, q, r$. Equation 1: subtract $3p$ from both sides to get $-3p + q = -2$. There is no $r$, so the coefficient of $r$ is $0$.
**Step:** Equation 2: subtract $4q$ from both sides, giving $p - 4q + r = 0$ once the variables are put in order.
**Step:** The rows are $[-3\ \ 1\ \ 0\ |\ -2]$ and $[1\ \ -4\ \ 1\ |\ 0]$.

---

:: role=check kp=augmented-matrix id=augmented-matrix-lesson-check-4b
? Find the augmented matrix, in the order $u, v$, of the system

$$\begin{cases} \dfrac u4 - v = 2 \\ v = 5 \end{cases}$$

Enter a $2 \times 3$ matrix.

**Answer:** \begin{pmatrix} \frac{1}{4} & -1 & 2 \\ 0 & 1 & 5 \end{pmatrix}

**Solution:**
**Step:** The fraction $\dfrac u4$ equals $\tfrac14 u$, so the coefficient of $u$ in equation 1 is $\tfrac14$, and the coefficient of $v$ is $-1$. The constant is $2$.
**Step:** Equation 2 is $0u + 1v = 5$. The rows are $\left[\tfrac14\ \ -1\ |\ 2\right]$ and $[0\ \ 1\ |\ 5]$.

---

# Lesson: recap
:: id=augmented-matrices-recap minutes=5 title="Recap: systems as augmented matrices"

## Linear equations in one minute
:: role=tutorial kp=linear-equations

A linear equation has each variable to the first power, never multiplied by another variable and never inside a root, function or denominator. Any numbers may be coefficients. Expand brackets and collect terms before you decide.

**Fresh example.** $3x_1 + \dfrac{x_2}{5} - \sqrt7\,x_3 = 2$ is linear. $x_1 + x_2^2 = 2$ is not.

---

## Augmented matrices in one minute
:: role=tutorial kp=augmented-matrix

Put every equation in standard form (variables on the left in a fixed order, constant on the right, moved by adding or subtracting only). The coefficient matrix has one row per equation and one column per variable, with $0$ for a missing variable. The augmented matrix adds the constants as a last column after a bar. To go back, read each row as one equation.

**Fresh example.** For $x = 2y - 1$ and $3z = y$ in the order $x, y, z$: $x - 2y = -1$ and $-y + 3z = 0$, so

$$\left[\begin{array}{ccc|c} 1 & -2 & 0 & -1 \\ 0 & -1 & 3 & 0 \end{array}\right].$$

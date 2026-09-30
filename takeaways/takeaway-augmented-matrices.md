## Welcome

We can use matrices to solve systems of linear equations. The bridge between a system and matrix methods is the **augmented matrix**.

In this TakeAway you will learn to:

- build the **coefficient matrix** and the **augmented matrix** of a linear system,
- read a system back out of an augmented matrix,
- identify **leading entries** and recognize **row echelon form**,
- solve systems by **back substitution**,
- apply **elementary row operations** and **Gaussian elimination**,
- describe systems with **infinitely many solutions** or **no solution**.

Read each card, then test yourself on the checks. After you submit an answer, the explanation appears.

---

## Systems as Matrices

We can use matrices to solve systems of linear equations. To do this, we first set up the **augmented matrix** for the system.

Consider the system

$$
\left\{
\begin{array}{l}
{\color{red}2}x + {\color{red}5}y = {\color{blue}-1} \\
{\color{red}-3}x + {\color{red}7}y = {\color{blue}1}
\end{array}
\right.
$$

The **coefficient matrix** collects the coefficients of the variables, row by row:

$$
% C =
\left[
\begin{array}{cc}
{\color{red}2} & {\color{red}5} \\
{\color{red}-3} & {\color{red}7}
\end{array}
\right]
$$

The **augmented matrix** is the coefficient matrix with one extra column for the right-hand sides:

$$
% M =
\left[
\begin{array}{cc|c}
{\color{red}2} & {\color{red}5} & {\color{blue}-1} \\
{\color{red}-3} & {\color{red}7} & {\color{blue}1}
\end{array}
\right]
$$

A vertical bar separates the coefficients from the constants. This matrix encodes the entire system.

---

## Worked Example: A Coefficient Matrix

**Question:** What is the coefficient matrix for the following system?

$$
\begin{cases}
x - 2y = 1 \\
2y = -1
\end{cases}
$$

**Solution:** First, organize the system so that every variable has a coefficient:

$$
\left\{
\begin{array}{l}
x - 2y = 1 \\
0x + 2y = -1
\end{array}
\right.
$$

Now read off the coefficients in the order $x, y$:

$$
\begin{bmatrix}
1 & -2 \\
0 & 2
\end{bmatrix}
$$

Notice that the missing $x$ in the second equation becomes a coefficient of $0.$

---

## Check: Coefficient Matrices

? What is the coefficient matrix for the following system of linear equations?

$$
\begin{cases}
-x + y = 2 \\
x - y = -2
\end{cases}
$$

1. $\begin{bmatrix} -1 & 1 \\ 1 & -1 \end{bmatrix}$
2. $\begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}$
3. $\begin{bmatrix} -1 & 0 \\ 0 & -1 \end{bmatrix}$
4. $\begin{bmatrix} -1 & -2 \\ 1 & 2 \end{bmatrix}$
5. $\begin{bmatrix} -1 & 0 & 2 \\ 0 & 1 & -2 \end{bmatrix}$

**Correct:** 1
**Explain:** Read the coefficients of $x$ and $y$ from each equation: the first row is $(-1, 1)$ and the second row is $(1, -1).$ Option 5 includes the constants, so it is an augmented matrix (and not even a valid coefficient matrix shape here).

---

## Check: Coefficient Matrices

? What is the coefficient matrix for the following system of linear equations?

$$
\begin{cases}
-2x + 4y = 20 \\
-x = -13
\end{cases}
$$

1. $\begin{bmatrix} -2 & 4 \\ 1 & -1 \end{bmatrix}$
2. $\begin{bmatrix} -2 & 4 \\ -1 & 0 \end{bmatrix}$
3. $\left[\begin{array}{cc|c} -2 & 4 & 20 \\ 1 & 0 & -13 \end{array}\right]$
4. $\begin{bmatrix} -2 & 4 \\ -1 & 1 \end{bmatrix}$
5. $\begin{bmatrix} -2 & 4 & 20 \\ 1 & 0 & -13 \end{bmatrix}$

**Correct:** 2
**Explain:** The first equation gives the row $(-2, 4).$ The second equation has no $y$ term, so it is $-1x + 0y = -13,$ which gives the row $(-1, 0).$

---

## Worked Example: Three Variables

Suppose

$$
\begin{cases}
y + x - 5 - 3z = 0 \\
z = y + 7x \\
y + 3 - 2z = 1 - 2x
\end{cases}
$$

First, organize the system so the variables are ordered $x, y, z$ on the left-hand side, the constants are on the right-hand side, and every variable has a coefficient:

$$
\left\{
\begin{array}{l}
x + y - 3z = 5 \\
-7x - y + z = 0 \\
2x + y - 2z = -2
\end{array}
\right.
$$

The **coefficient matrix** consists of the coefficients of the variables:

$$
\begin{bmatrix}
1 & 1 & -3 \\
-7 & -1 & 1 \\
2 & 1 & -2
\end{bmatrix}
$$

The **augmented matrix** appends the right-hand side column:

$$
\left[
\begin{array}{ccc|c}
1 & 1 & -3 & 5 \\
-7 & -1 & 1 & 0 \\
2 & 1 & -2 & -2
\end{array}
\right]
$$

---

## Check: Augmented Matrices

? What is the augmented matrix for the following system of linear equations?

$$
\begin{cases}
-x + y = 5 \\
x + y = 6
\end{cases}
$$

1. $\begin{bmatrix} -1 & 1 \\ 1 & 1 \end{bmatrix}$
2. $\left[\begin{array}{cc|c} 1 & -1 & 5 \\ -1 & -1 & 6 \end{array}\right]$
3. $\left[\begin{array}{cc|c} -1 & 1 & -5 \\ 1 & 1 & -6 \end{array}\right]$
4. $\left[\begin{array}{cc|c} -1 & 1 & 5 \\ 1 & 1 & 6 \end{array}\right]$
5. $\left[\begin{array}{cc|c} 5 & -1 & 1 \\ 6 & 1 & 1 \end{array}\right]$

**Correct:** 4
**Explain:** Each row holds the coefficients of one equation followed by its right-hand side: $(-1, 1 \mid 5)$ and $(1, 1 \mid 6).$ Option 1 is just the coefficient matrix, with no constants column.

---

## Check: Augmented Matrices

? What is the augmented matrix for the following system of linear equations?

$$
\begin{cases}
6x + y + z = 4 \\
x + z = 9
\end{cases}
$$

1. $\begin{bmatrix} 6 & 1 & 1 \\ 1 & 1 & 0 \end{bmatrix}$
2. $\left[\begin{array}{ccc|c} 6 & 1 & 1 & 4 \\ 1 & 0 & 1 & 9 \end{array}\right]$
3. $\left[\begin{array}{ccc|c} 6 & 1 & 1 & 4 \\ 1 & 1 & 1 & 9 \end{array}\right]$
4. $\left[\begin{array}{ccc|c} 6 & 1 & 1 & 4 \\ 1 & 1 & 0 & 9 \end{array}\right]$
5. $\begin{bmatrix} 6 & 1 & 1 \\ 1 & 1 & 1 \end{bmatrix}$

**Correct:** 2
**Explain:** The second equation has no $y$ term, so its coefficient row is $(1, 0, 1)$ with right-hand side $9.$ Only option 2 places the $0$ in the $y$ position.

---

## Reversing the Process

We can also go the other way: read a system of equations from an augmented matrix. For example, given

$$
\left[
\begin{array}{cc|c}
5 & -4 & -12 \\
3 & 1 & 1
\end{array}
\right]
$$

each row becomes one equation, using the variables in order:

$$
\left\{
\begin{array}{l}
5x - 4y = -12 \\
3x + y = 1
\end{array}
\right.
$$

The part before the bar gives the coefficients, and the part after the bar gives the right-hand side.

---

## Check: From Matrix to System

? What would be the system of equations for the following augmented matrix?

$$
\left[
\begin{array}{cc|c}
1 & -2 & 10 \\
-1 & 1 & -2
\end{array}
\right]
$$

1. $\left\{\begin{array}{l} x + 2y = 10 \\ x + y = -2 \end{array}\right.$
2. $\left\{\begin{array}{l} x - 2y = 10 \\ -x + y = -2 \end{array}\right.$
3. $\left\{\begin{array}{l} x - 2y = 10 \\ x + y = 2 \end{array}\right.$
4. $\left\{\begin{array}{l} x - 2y = 0 \\ -x + y = 2 \end{array}\right.$
5. $\left\{\begin{array}{l} x + 2y = 1 \\ -x + y = -2 \end{array}\right.$

**Correct:** 2
**Explain:** The first row is $1x - 2y = 10$ and the second row is $-1x + 1y = -2.$ Keep the signs exactly as they appear in the matrix.

---

## Check: From Matrix to System

? What would be the system of equations for the following augmented matrix?

$$
\left[
\begin{array}{ccc|c}
0 & -\frac 1 2 & 1 & 0 \\
\frac 1 2 & -1 & 0 & 0 \\
1 & 0 & \frac 1 2 & 0
\end{array}
\right]
$$

1. $\left\{\begin{array}{l} \frac 1 2 y + z = 0 \\ \frac 1 2 x - y = 0 \\ x - \frac 1 2 z = 0 \end{array}\right.$
2. $\left\{\begin{array}{l} -\frac 1 2 y + z = 0 \\ \frac 1 2 y - z = 0 \\ x + \frac 1 2 z = 0 \end{array}\right.$
3. $\left\{\begin{array}{l} -\frac 1 2 y + z = 0 \\ \frac 1 2 x - y = 0 \\ x + \frac 1 2 z = 0 \end{array}\right.$
4. $\left\{\begin{array}{l} -\frac 1 2 y + z = 0 \\ \frac 1 2 x - y = 0 \\ y - \frac 1 2 z = 0 \end{array}\right.$
5. $\left\{\begin{array}{l} -\frac 1 2 x + y = 0 \\ \frac 1 2 x - y = 0 \\ x + \frac 1 2 z = 0 \end{array}\right.$

**Correct:** 3
**Explain:** Read each row with variables ordered $x, y, z$: row 1 gives $-\frac 1 2 y + z = 0,$ row 2 gives $\frac 1 2 x - y = 0,$ and row 3 gives $x + \frac 1 2 z = 0.$

---

## Worked Example: Four Variables

Not every system uses the letters $x, y, z.$ Consider

$$
\begin{cases}
\frac c 2 = a \\
5 + 3b - a = 4c \\
d = 1
\end{cases}
$$

Organize each equation with the variables ordered $a, b, c, d$ and the constants on the right:

$$
\left\{
\begin{array}{l}
-a + 0b + \frac 1 2 c + 0d = 0 \\
-a + 3b - 4c + 0d = -5 \\
0a + 0b + 0c + d = 1
\end{array}
\right.
$$

The augmented matrix is

$$
\left[
\begin{array}{cccc|c}
-1 & 0 & \frac 1 2 & 0 & 0 \\
-1 & 3 & -4 & 0 & -5 \\
0 & 0 & 0 & 1 & 1
\end{array}
\right]
$$

Every variable gets a column, even when it does not appear in some equations.

---

## Check: Four-Variable Systems

? What is the augmented matrix for the following system of linear equations?

$$
\begin{cases}
2a - b = -1 \\
a + 2b = 3
\end{cases}
$$

1. $\left[\begin{array}{cc|c} 2 & -1 & -1 \\ 1 & 2 & 3 \end{array}\right]$
2. $\begin{bmatrix} 2 & -1 \\ 1 & 2 \\ -1 & 3 \end{bmatrix}$
3. $\left[\begin{array}{cc|c} 1 & -2 & -1 \\ 1 & 2 & -3 \end{array}\right]$
4. $\begin{bmatrix} 2 & -1 & -1 \\ 1 & 2 & 3 \\ 0 & 0 & 0 \end{bmatrix}$
5. $\left[\begin{array}{cc|c} 2 & -1 & 1 \\ 1 & 2 & -3 \end{array}\right]$

**Correct:** 1
**Explain:** The variables are $a$ and $b.$ The rows are $(2, -1 \mid -1)$ and $(1, 2 \mid 3).$

---

## Check: Four-Variable Systems

? What is the augmented matrix for the following system of linear equations?

$$
\begin{cases}
\frac c 3 = -a \\
-4 + 2b = 2c + a \\
d = 3
\end{cases}
$$

1. $\left[\begin{array}{cccc|c} 1 & 0 & \frac 1 3 & 0 & 0 \\ -1 & 2 & -2 & 0 & 4 \\ 0 & 0 & 0 & 1 & 3 \end{array}\right]$
2. $\left[\begin{array}{cccc|c} 1 & 0 & \frac 1 3 & 0 & -1 \\ -1 & 2 & -2 & 0 & 4 \\ 0 & 0 & 0 & 1 & 3 \end{array}\right]$
3. $\left[\begin{array}{cccc|c} -1 & 0 & \frac 1 3 & 0 & 0 \\ 1 & 2 & -2 & 0 & 4 \\ 0 & 0 & 0 & 0 & 4 \end{array}\right]$
4. $\left[\begin{array}{ccc|c} 1 & 0 & \frac 1 3 & 0 \\ -1 & 2 & -2 & 4 \\ 0 & 0 & 0 & 3 \end{array}\right]$
5. $\left[\begin{array}{ccc|c} \frac 1 3 & 0 & 0 & 0 \\ -4 & 2 & 2 & 1 \\ 0 & 0 & 1 & 3 \end{array}\right]$

**Correct:** 1
**Explain:** Organize first: $\frac c 3 = -a$ becomes $a + \frac 1 3 c = 0;$ the second equation becomes $-a + 2b - 2c = 4;$ the third is $d = 3.$ The columns are ordered $a, b, c, d.$

---

## Battle Royale: Augmented Matrices

Time to mix everything together. These questions combine coefficient matrices, augmented matrices, and careful bookkeeping with signs and missing variables.

---

## Check: Battle Royale

? What is the coefficient matrix for the following system of linear equations?

$$
\begin{cases}
x + 2y = 3 \\
-4y + 5z = 6 \\
7x + 8z = 9
\end{cases}
$$

1. $\begin{bmatrix} 1 & 2 & 0 \\ 0 & -4 & 5 \\ 7 & 0 & 8 \end{bmatrix}$
2. $\begin{bmatrix} 1 & 2 & -3 \\ -4 & 5 & -6 \\ 7 & 8 & -9 \end{bmatrix}$
3. $\begin{bmatrix} 1 & 0 & 7 \\ 2 & -4 & 0 \\ 0 & 5 & 8 \end{bmatrix}$
4. $\begin{bmatrix} 1 & 2 & 0 & 3 \\ 0 & -4 & 5 & 6 \\ 7 & 0 & 8 & 9 \end{bmatrix}$
5. $\begin{bmatrix} 1 & 2 & 3 \\ -4 & 5 & 6 \\ 7 & 8 & 9 \end{bmatrix}$

**Correct:** 1
**Explain:** The variables are ordered $x, y, z.$ Missing variables give zero columns: the first row is $(1, 2, 0),$ the second is $(0, -4, 5),$ and the third is $(7, 0, 8).$ Option 4 is the augmented matrix, not the coefficient matrix.

---

## Check: Battle Royale

? What is the coefficient matrix for the following system of linear equations?

$$
\begin{cases}
x = 6 \\
9x + 4y = -1
\end{cases}
$$

1. $\begin{bmatrix} 1 & 0 \\ 9 & 4 \end{bmatrix}$
2. $\begin{bmatrix} 1 & -1 \\ 9 & 4 \end{bmatrix}$
3. $\begin{bmatrix} 1 & 0 & 6 \\ 9 & 4 & -1 \end{bmatrix}$
4. $\begin{bmatrix} 1 & 1 \\ 9 & 4 \end{bmatrix}$
5. $\left[\begin{array}{cc|c} 1 & 0 & 6 \\ 9 & 4 & -1 \end{array}\right]$

**Correct:** 1
**Explain:** The first equation is $1x + 0y = 6,$ so its coefficient row is $(1, 0).$ The second row is $(9, 4).$ Options 3 and 5 include the constants.

---

## Check: Battle Royale

? What is the augmented matrix for the following system of linear equations?

$$
\begin{cases}
2x - 5 = 3y \\
6 + y = 4x
\end{cases}
$$

1. $\left[\begin{array}{cc|c} 2 & -4 & 0 \\ -3 & 1 & 0 \end{array}\right]$
2. $\begin{bmatrix} 2 & 3 & 5 \\ 6 & 1 & 4 \end{bmatrix}$
3. $\left[\begin{array}{cc|c} 2 & -5 & 3 \\ 6 & 1 & 4 \end{array}\right]$
4. $\left[\begin{array}{cc|c} 2 & -3 & 5 \\ 6 & 1 & 4 \end{array}\right]$
5. $\left[\begin{array}{cc|c} 2 & -3 & 5 \\ -4 & 1 & -6 \end{array}\right]$

**Correct:** 5
**Explain:** Rearrange each equation into standard form. $2x - 5 = 3y$ becomes $2x - 3y = 5.$ Also $6 + y = 4x$ becomes $-4x + y = -6.$ Read the rows in the order $x, y$ with the constants after the bar.

---

## Check: Battle Royale

? What is the augmented matrix for the following system of linear equations?

$$
\begin{cases}
4x + y = 7z + 3 \\
z = 3y - 12 \\
4x + 5y + 6z = -6
\end{cases}
$$

1. $\left[\begin{array}{ccc|c} 4 & 1 & 7 & 3 \\ 1 & 3 & 1 & 12 \\ 4 & 5 & 6 & 6 \end{array}\right]$
2. $\left[\begin{array}{ccc|c} 4 & 1 & -7 & 3 \\ 0 & -3 & 1 & -12 \\ 4 & 5 & 6 & -6 \end{array}\right]$
3. $\left[\begin{array}{ccc|c} 4 & 1 & 7 & 3 \\ 0 & 3 & 1 & -12 \\ 4 & 5 & 6 & -6 \end{array}\right]$
4. $\left[\begin{array}{ccc|c} 4 & 1 & -7 & 3 \\ 1 & -3 & 1 & -12 \\ 4 & 5 & 6 & -6 \end{array}\right]$
5. $\left[\begin{array}{ccc|c} 4 & 1 & 7 & 3 \\ 1 & 3 & -12 & 0 \\ 4 & 5 & 6 & -6 \end{array}\right]$

**Correct:** 2
**Explain:** First: $4x + y - 7z = 3.$ Second: $z = 3y - 12$ becomes $0x - 3y + z = -12.$ Third: unchanged, $4x + 5y + 6z = -6.$

---

## Check: Battle Royale

? What is the augmented matrix for the following system of linear equations?

$$
\begin{cases}
6p + 6q - \frac 2 3 = 0 \\
5 = 8q \\
\frac 9 2 p + 4q = -1
\end{cases}
$$

1. $\left[\begin{array}{cc|c} 6 & 6 & \frac 2 3 \\ 0 & -8 & -5 \\ \frac 9 2 & 4 & -1 \end{array}\right]$
2. $\left[\begin{array}{cc|c} 6 & 6 & -\frac 2 3 \\ 0 & 8 & -5 \\ \frac 9 2 & 4 & 1 \end{array}\right]$
3. $\left[\begin{array}{cc|c} 6 & 6 & \frac 2 3 \\ 1 & 8 & 5 \\ \frac 9 2 & 4 & -1 \end{array}\right]$
4. $\left[\begin{array}{cc|c} 6 & 6 & -\frac 2 3 \\ 5 & 8 & 0 \\ \frac 9 2 & 4 & -1 \end{array}\right]$
5. $\left[\begin{array}{cc|c} 6 & 6 & \frac 2 3 \\ 1 & -8 & -5 \\ \frac 9 2 & 4 & -1 \end{array}\right]$

**Correct:** 1
**Explain:** First: $6p + 6q = \frac 2 3.$ Second: $8q = 5,$ which can be written $0p - 8q = -5$ (multiply both sides by $-1$). Third is already in standard form. The variables are $p$ and $q.$

---

## Check: Battle Royale

? What is the augmented matrix for the following system of linear equations?

$$
\begin{cases}
3x_1 + 5x_2 = -5 \\
5x_1 + 3x_2 = -3
\end{cases}
$$

1. $\left[\begin{array}{cc|c} 3 & 5 & 0 \\ 5 & 3 & 0 \end{array}\right]$
2. $\left[\begin{array}{cc|c} 3 & 5 & -5 \\ 5 & 3 & -3 \end{array}\right]$
3. $\left[\begin{array}{cc|c} 5 & 3 & -5 \\ 3 & 5 & -3 \end{array}\right]$
4. $\left[\begin{array}{cc|c} 3 & 5 & 5 \\ 5 & 3 & 3 \end{array}\right]$
5. $\left[\begin{array}{cc|c} 5 & 3 & 5 \\ 3 & 5 & 3 \end{array}\right]$

**Correct:** 2
**Explain:** The variables are $x_1$ and $x_2.$ Copy the coefficients and constants in order: $(3, 5 \mid -5)$ and $(5, 3 \mid -3).$

---

## Leading Entries

The **leading entry** of a row is its first nonzero entry, reading from left to right.

$$
A =
\begin{bmatrix}
\bbox[lightgray, 3pt]{2} & 6 & 7 & 8 \\
{\color{blue}0} & \bbox[lightgray, 3pt]{3} & 6 & 9 \\
{\color{blue}0} & \bbox[lightgray, 3pt]{\color{red}1} & 4 & 7 \\
{\color{blue}0} & {\color{blue}0} & \bbox[lightgray, 3pt]{5} & 8
\end{bmatrix}
$$

The leading entries here are $2, 3, 1,$ and $5.$

A row consisting only of zeros has **no** leading entry:

$$
B =
\begin{bmatrix}
\bbox[lightgray, 3pt]{1} & 5 & 2 & 0 \\
{\color{blue}0} & \bbox[lightgray, 3pt]{3} & 4 & 3 \\
{\color{blue}0} & {\color{blue}0} & \bbox[lightgray, 3pt]{-2} & 1 \\
{\color{blue}0} & {\color{blue}0} & {\color{blue}0} & \bbox[lightgray, 3pt]{2} \\
{\color{blue}0} & {\color{blue}0} & {\color{blue}0} & {\color{blue}0}
\end{bmatrix}
$$

The leading entries of $B$ are $1, 3, -2, 2;$ the last row has none.

---

## Check: Leading Entries

? What is the sum of the leading entries of the $2$nd, $3$rd, and $4$th rows in the matrix $A,$ given below?

$$
A =
\begin{bmatrix}
2 & 4 & 6 & 1 \\
0 & 3 & 2 & 0 \\
0 & 1 & 0 & 1 \\
0 & 0 & 2 & -2
\end{bmatrix}
$$

1. $8$
2. $10$
3. $5$
4. $6$
5. $7$

**Correct:** 4
**Explain:** The leading entry of row 2 is $3,$ of row 3 is $1,$ and of row 4 is $2.$ Their sum is $3 + 1 + 2 = 6.$

---

## Check: Leading Entries

? What is the sum of the leading entries of the $1$st and $2$nd rows in the matrix $A,$ given below?

$$
A =
\begin{bmatrix}
0 & 4 & 2 & 1 \\
0 & 0 & -2 & 0 \\
5 & 0 & 0 & 4 \\
0 & 0 & -3 & -1
\end{bmatrix}
$$

1. $2$
2. $-1$
3. $4$
4. $-2$
5. $1$

**Correct:** 1
**Explain:** The leading entry of row 1 is $4$ (the first nonzero entry of $0, 4, 2, 1$) and of row 2 is $-2.$ Their sum is $4 + (-2) = 2.$

---

## Row Echelon Form

A matrix is in **row echelon form** (REF) if both of the following hold:

I. All zero rows (rows with only zeros), if any, are placed at the bottom of the matrix.

II. Each leading entry of a row is in a column to the right of the leading entry of the row above it.

In other words, the leading entries must march down and to the right, and any zero rows must be pushed to the bottom.

---

## Testing Row Echelon Form

Decide which of these matrices are in row echelon form:

$$
A = \left[\begin{array}{cc}
\bbox[lightgray, 3pt]{2} & 1 \\
{\color{red}0} & {\color{red}0} \\
0 & \bbox[lightgray, 3pt]{3}
\end{array}\right],
\quad
B = \left[\begin{array}{cccc}
{\color{blue}0} & \bbox[lightgray, 3pt]{2} & 7 & 10 \\
{\color{blue}0} & {\color{blue}0} & {\color{blue}0} & {\color{blue}0}
\end{array}\right],
\quad
C = \left[\begin{array}{cccccc}
\bbox[lightgray, 3pt]{2} & 0 & 0 & 0 & 4 & 6 \\
{\color{blue}0} & {\color{blue}0} & \bbox[lightgray, 3pt]{3} & 3 & 6 & 0 \\
{\color{blue}0} & {\color{blue}0} & {\color{blue}0} & {\color{blue}0} & \bbox[lightgray, 3pt]{4} & 8
\end{array}\right]
$$

- $A$ is **not** in row echelon form: the zero row is not at the bottom.
- $B$ **is** in row echelon form: its leading entry $2$ is in column 2 and the zero row is at the bottom.
- $C$ **is** in row echelon form: the leading entries $2, 3, 4$ move to the right as we go down the rows.

So the answer is $B$ and $C$ only.

---

## Check: Row Echelon Form

? Which of the following matrices are **not** in row echelon form?

$$
A = \left[\begin{array}{cccc}
2 & 0 & 1 & 0 \\
0 & 0 & 2 & 3 \\
0 & 0 & 0 & 0
\end{array}\right],
\quad
B = \left[\begin{array}{cccccc}
0 & 0 & 1 & 0 & -4 & 9 \\
0 & -2 & 2 & 0 & 3 & 0 \\
0 & 0 & 0 & 0 & 7 & 14
\end{array}\right],
\quad
C = \left[\begin{array}{cccc}
0 & 1 & -2 & 0 \\
0 & 0 & 1 & 4 \\
0 & 0 & 0 & 0
\end{array}\right].
$$

1. $C$ only
2. $B$ only
3. $A$ and $C$ only
4. $B$ and $C$ only
5. $A$ and $B$ only

**Correct:** 2
**Explain:** In $B,$ the leading entry of row 1 is in column 3 while the leading entry of row 2 is in column 2, which is to the **left** of the row above it. In $A$ and $C,$ the leading entries march right and the zero rows sit at the bottom, so both are in row echelon form.

---

## Check: Row Echelon Form

? Which of the following matrices are in row echelon form?

$$
A = \left[\begin{array}{cccc}
1 & 3 & 5 & 7 \\
0 & 0 & 0 & 0 \\
0 & 0 & 2 & 4
\end{array}\right],
\quad
B = \left[\begin{array}{cccc}
0 & 3 & 6 & 12 \\
0 & 0 & 4 & 8 \\
0 & 0 & 0 & 0
\end{array}\right],
\quad
C = \left[\begin{array}{cccccc}
1 & 0 & 0 & 0 & 3 & 9 \\
0 & 0 & 2 & 5 & 8 & 0 \\
0 & 0 & 0 & 0 & 1 & 3
\end{array}\right].
$$

1. $B$ and $C$ only
2. $C$ only
3. $A$ only
4. $A$ and $C$ only
5. $A$ and $B$ only

**Correct:** 1
**Explain:** $A$ fails because the zero row is in the middle rather than the bottom. $B$ and $C$ both have leading entries that move strictly to the right, with no zero row above a nonzero row.

---

## Augmented Matrices in Row Echelon Form

The same rules apply to augmented matrices: everything left of the vertical bar must satisfy the row echelon conditions. Below, only the middle matrix is in row echelon form.

$$
\left[
\begin{array}{ccc|c}
1 & 2 & -1 & 0 \\
{\color{blue}0} & 1 & 0 & 1 \\
{\color{blue}0} & {\color{red}1} & 1 & 1
\end{array}
\right]
\quad
\text{(row 3 leading entry is below row 2's leading entry)}
$$

$$
\left[
\begin{array}{ccc|c}
1 & 2 & -1 & 5 \\
{\color{blue}0} & 2 & 0 & -2 \\
{\color{blue}0} & {\color{blue}0} & 1 & 7
\end{array}
\right]
\quad
\text{(row echelon form)}
$$

$$
\left[
\begin{array}{ccc|c}
1 & 0 & -1 & 4 \\
{\color{blue}0} & 1 & 0 & 1 \\
{\color{blue}0} & {\color{blue}0} & {\color{blue}0} & 0
\end{array}
\right]
\quad
\text{(row echelon form)}
$$

---

## Check: Augmented Matrices in Row Echelon Form

? Which of the following augmented matrices are **not** in row echelon form?

$$
A = \left[\begin{array}{ccc|c}
1 & 2 & -3 & 0 \\
0 & 2 & 0 & 3 \\
0 & 2 & 2 & 3
\end{array}\right],
\quad
B = \left[\begin{array}{ccc|c}
2 & 3 & -2 & 4 \\
0 & 4 & 0 & -3 \\
0 & 0 & 5 & 6
\end{array}\right],
\quad
C = \left[\begin{array}{ccc|c}
4 & 0 & -3 & 2 \\
0 & 4 & 0 & 3 \\
0 & 0 & 0 & 0
\end{array}\right].
$$

1. $A$ and $B$ only
2. $A$ only
3. $B$ only
4. $B$ and $C$ only
5. $C$ only

**Correct:** 2
**Explain:** In $A,$ the leading entries of rows 2 and 3 are both in column 2, so the leading entry of row 3 is not to the right of the one above it. $B$ and $C$ both satisfy the row echelon conditions.

---

## Check: Augmented Matrices in Row Echelon Form

? Which of the following augmented matrices are in row echelon form?

$$
A = \left[\begin{array}{ccc|c}
2 & 3 & -7 & 1 \\
0 & 4 & 3 & -4 \\
0 & 0 & -2 & 5
\end{array}\right],
\quad
B = \left[\begin{array}{ccc|c}
3 & 1 & -3 & 1 \\
0 & 3 & 0 & 2 \\
0 & 0 & 0 & 0
\end{array}\right],
\quad
C = \left[\begin{array}{ccc|c}
0 & 0 & 2 & 2 \\
0 & -4 & 0 & 2 \\
-1 & 2 & 3 & 2
\end{array}\right].
$$

1. $A$ and $B$ only
2. $C$ only
3. $A$ and $C$ only
4. $B$ and $C$ only
5. $A$ only

**Correct:** 1
**Explain:** $A$ has leading entries in columns $1, 2, 3,$ moving right. $B$ has leading entries in columns $1, 2,$ with the zero row at the bottom. $C$ fails because its leading entries move left (column 3, then column 2, then column 1).

---

## Making Room for Zeros

Consider the matrix

$$
A = \begin{bmatrix}
3 & 11 & 10 & 9 \\
0 & 4 & 7 & 8 \\
0 & -1 & 6 & 5 \\
0 & 1 & 2 & 4
\end{bmatrix}.
$$

Which entries of $A$ could be replaced by $0$ in order to get a matrix in row echelon form?

Rows 3 and 4 both have their leading entry in column 2, which conflicts with row 2. If we replace $a_{32},$ $a_{42},$ and $a_{43}$ with $0,$ we get a matrix in row echelon form:

$$
\begin{bmatrix}
\bbox[lightgray, 3pt]{3} & 11 & 10 & 9 \\
{\color{blue}0} & \bbox[lightgray, 3pt]{4} & 7 & 8 \\
{\color{blue}0} & {\color{blue}0} & \bbox[lightgray, 3pt]{6} & 5 \\
{\color{blue}0} & {\color{blue}0} & {\color{blue}0} & \bbox[lightgray, 3pt]{4}
\end{bmatrix}.
$$

Replacing $a_{32}$ and $a_{42}$ fixes the column-2 conflicts, and replacing $a_{43}$ moves row 4's leading entry to column 4.

---

## Check: Making Room for Zeros

? Consider the matrix $A$ given below. Which entries of $A$ could be replaced by $0$ in order to get a matrix in row echelon form?

$$
A = \begin{bmatrix}
1 & 1 & 4 & 7 \\
2 & 4 & 2 & 1 \\
0 & 0 & 5 & 6 \\
0 & 0 & 1 & 3
\end{bmatrix}
$$

1. $a_{43}$ only
2. $a_{21}$ only
3. $a_{21},$ $a_{33},$ and $a_{44}$ only
4. $a_{22}$ and $a_{33}$ only
5. $a_{21}$ and $a_{43}$ only

**Correct:** 5
**Explain:** Zeroing $a_{21} = 2$ removes the entry below the first pivot, making row 2's leading entry $a_{22} = 4.$ But rows 3 and 4 then both lead in column 3, so we must also zero $a_{43} = 1.$ The result is $\begin{bmatrix} 1 & 1 & 4 & 7 \\ 0 & 4 & 2 & 1 \\ 0 & 0 & 5 & 6 \\ 0 & 0 & 0 & 3 \end{bmatrix},$ which is in row echelon form.

---

## Check: Making Room for Zeros

? Consider the matrix $A$ given below. Which entries of $A$ could be replaced by $0$ in order to get a matrix in row echelon form?

$$
A = \begin{bmatrix}
0 & 2 & 4 & 2 \\
0 & 4 & 5 & 3 \\
0 & -1 & 7 & 3 \\
0 & 0 & 0 & 0
\end{bmatrix}
$$

1. $a_{32}$ only
2. $a_{22},$ $a_{33}$ only
3. $a_{22},$ $a_{32}$ and $a_{33}$ only
4. $a_{22}$ and $a_{32}$ only
5. $a_{12},$ $a_{22}$ and $a_{32}$ only

**Correct:** 3
**Explain:** Rows 2 and 3 both lead in column 2, so zero $a_{22}$ and $a_{32}.$ Then rows 2 and 3 both lead in column 3, so zero $a_{33}$ as well. The result has leading entries in columns 2, 3, and 4, with the zero row at the bottom.

---

## Back Substitution

Suppose we want to solve the following system of linear equations:

$$
\left\{
\begin{array}{l}
x + 2y + z = 1 \\
y - z = 2 \\
z = 3
\end{array}
\right.
$$

The augmented matrix for this system is

$$
M =
\left[
\begin{array}{ccc|c}
{\color{red}1} & 2 & 1 & 1 \\
{\color{blue}0} & {\color{red}1} & -1 & 2 \\
{\color{blue}0} & {\color{blue}0} & {\color{red}1} & 3
\end{array}
\right].
$$

Notice that the matrix is in **row echelon form.** Whenever the augmented matrix is in row echelon form, we can solve the system using a method called **back substitution**:

- start with the lowest equation, which is already solved for one variable,
- substitute the result into the next-lowest equation to find another variable,
- continue until all variables are known.

---

## Back Substitution in Action

For

$$
\left\{
\begin{array}{l}
x + 2y + z = 1 \\
y - z = 2 \\
z = 3
\end{array}
\right.
$$

the third equation states that $z = 3.$ Substituting this into the second equation:

$$
y - (3) = 2 \quad\Longrightarrow\quad y = 5.
$$

Now substitute both $y = 5$ and $z = 3$ into the first equation:

$$
x + 2(5) + (3) = 1 \quad\Longrightarrow\quad x = -12.
$$

Therefore, the solution is $x = -12,$ $y = 5,$ and $z = 3.$ In vector form,

$$
\left\langle -12, 5, 3 \right\rangle =
\begin{bmatrix} -12 \\ 5 \\ 3 \end{bmatrix}.
$$

---

## Check: Back Substitution

? Solve the following system of equations:

$$
\left\{
\begin{array}{l}
x_1 + 3x_2 - 2x_3 = -5 \\
x_2 - x_3 = \frac 3 2 \\
x_3 = -4
\end{array}
\right.
$$

1. $\begin{bmatrix} -\frac{15}{2} \\ -\frac 1 3 \\ -4 \end{bmatrix}$
2. $\begin{bmatrix} \frac{11}{2} \\ \frac 5 2 \\ -4 \end{bmatrix}$
3. $\begin{bmatrix} -\frac{13}{2} \\ -\frac 1 2 \\ -4 \end{bmatrix}$
4. $\begin{bmatrix} -\frac{17}{2} \\ -\frac 1 2 \\ -4 \end{bmatrix}$
5. $\begin{bmatrix} -\frac{11}{2} \\ -\frac 5 2 \\ -4 \end{bmatrix}$

**Correct:** 5
**Explain:** From the third equation $x_3 = -4.$ Then $x_2 - (-4) = \frac 3 2,$ so $x_2 = \frac 3 2 - 4 = -\frac 5 2.$ Finally $x_1 + 3\left(-\frac 5 2\right) - 2(-4) = -5,$ so $x_1 = -5 + \frac{15}{2} - 8 = -\frac{11}{2}.$

---

## Check: Back Substitution

? Solve the following system of equations:

$$
\left\{
\begin{array}{l}
x_1 + x_2 - x_3 = 3 \\
x_2 - x_3 = \frac 1 2 \\
x_3 = 2
\end{array}
\right.
$$

1. $\left\langle \frac 5 2, \frac 5 2, 2 \right\rangle$
2. $\left\langle \frac 5 2, 1, \frac 5 2 \right\rangle$
3. $\left\langle \frac 1 2, 2, -\frac 3 2 \right\rangle$
4. $\left\langle -\frac 1 2, \frac 1 2, 2 \right\rangle$
5. $\left\langle \frac 1 2, \frac 3 2, 2 \right\rangle$

**Correct:** 1
**Explain:** The third equation gives $x_3 = 2.$ Then $x_2 - 2 = \frac 1 2,$ so $x_2 = \frac 5 2.$ Finally $x_1 + \frac 5 2 - 2 = 3,$ so $x_1 = 3 - \frac 1 2 = \frac 5 2.$

---

## Back Substitution from an Augmented Matrix

Solve the system represented by the augmented matrix

$$
\left[
\begin{array}{ccc|c}
1 & 1 & -1 & 1 \\
0 & 1 & 1 & -2 \\
0 & 0 & 1 & 5
\end{array}
\right].
$$

The matrix represents three linear equations in $x_1, x_2, x_3$:

$$
\left\{
\begin{array}{l}
x_1 + x_2 - x_3 = 1 \\
x_2 + x_3 = -2 \\
x_3 = 5
\end{array}
\right.
$$

The third equation gives $x_3 = 5.$ Substituting into the second:

$$
x_2 + (5) = -2 \quad\Longrightarrow\quad x_2 = -7.
$$

Substituting both into the first:

$$
x_1 + (-7) - (5) = 1 \quad\Longrightarrow\quad x_1 = 13.
$$

The solution is $\langle 13, -7, 5 \rangle.$

---

## Check: Back Substitution from an Augmented Matrix

? Solve the system of equations represented by the augmented matrix

$$
\left[\begin{array}{ccc|c}
1 & 1 & 1 & 1 \\
0 & 1 & 1 & 1 \\
0 & 0 & 1 & 1
\end{array}\right].
$$

1. $\langle 1, 0, 1 \rangle$
2. $\langle 0, 1, 0 \rangle$
3. $\langle 1, 1, 1 \rangle$
4. $\langle 0, 0, 1 \rangle$
5. $\langle 0, 1, 1 \rangle$

**Correct:** 4
**Explain:** The last row gives $x_3 = 1.$ Then $x_2 + 1 = 1,$ so $x_2 = 0.$ Then $x_1 + 0 + 1 = 1,$ so $x_1 = 0.$ The solution is $\langle 0, 0, 1 \rangle.$

---

## Check: Back Substitution from an Augmented Matrix

? Solve the system of equations represented by the augmented matrix

$$
\left[\begin{array}{ccc|c}
1 & -3 & 4 & 5 \\
0 & 1 & 1 & 0 \\
0 & 0 & 1 & 2
\end{array}\right].
$$

1. $\langle 1, -8, -2 \rangle$
2. $\langle 8, 1, 2 \rangle$
3. $\langle -9, -2, 2 \rangle$
4. $\langle -3, -1, 2 \rangle$
5. $\langle 3, 0, 2 \rangle$

**Correct:** 3
**Explain:** The last row gives $x_3 = 2.$ Then $x_2 + 2 = 0,$ so $x_2 = -2.$ Then $x_1 - 3(-2) + 4(2) = 5,$ so $x_1 = 5 - 6 - 8 = -9.$

---

## Another Back Substitution Example

Solve the system represented by

$$
\left[
\begin{array}{ccc|c}
2 & 1 & -1 & 0 \\
0 & 1 & 1 & -2 \\
0 & 0 & 3 & 3
\end{array}
\right].
$$

The corresponding system is

$$
\left\{
\begin{array}{l}
2x_1 + x_2 - x_3 = 0 \\
x_2 + x_3 = -2 \\
3x_3 = 3
\end{array}
\right.
$$

The third equation gives $3x_3 = 3,$ so $x_3 = 1.$ Substituting into the second equation:

$$
x_2 + (1) = -2 \quad\Longrightarrow\quad x_2 = -3.
$$

Substituting both into the first equation:

$$
2x_1 + (-3) - (1) = 0 \quad\Longrightarrow\quad x_1 = \frac{1}{2}(3 + 1) = 2.
$$

The solution is $\langle 2, -3, 1 \rangle.$

---

## Check: Another Back Substitution Example

? Solve the following system of equations:

$$
\left\{
\begin{array}{l}
x + 2y - z = 10 \\
y + 5z = 15 \\
-z = 5
\end{array}
\right.
$$

1. $\langle -15, 40, -5 \rangle$
2. $\langle -85, 40, -5 \rangle$
3. $\langle -75, 40, -5 \rangle$
4. $\langle -5, -10, 5 \rangle$
5. $\langle -75, -10, -5 \rangle$

**Correct:** 3
**Explain:** The last equation gives $z = -5.$ Then $y + 5(-5) = 15,$ so $y = 40.$ Then $x + 2(40) - (-5) = 10,$ so $x = 10 - 80 - 5 = -75.$

---

## Check: Another Back Substitution Example

? Solve the system of equations represented by the augmented matrix:

$$
\left[\begin{array}{ccc|c}
1 & -1 & 1 & -1 \\
0 & 2 & 1 & -3 \\
0 & 0 & -1 & 3
\end{array}\right].
$$

1. $\begin{bmatrix} 2 \\ 0 \\ 3 \end{bmatrix}$
2. $\begin{bmatrix} -2 \\ 0 \\ -3 \end{bmatrix}$
3. $\begin{bmatrix} 1 \\ -1 \\ -3 \end{bmatrix}$
4. $\begin{bmatrix} 2 \\ 2 \\ -3 \end{bmatrix}$
5. $\begin{bmatrix} 2 \\ 0 \\ -3 \end{bmatrix}$

**Correct:** 5
**Explain:** The last row gives $-x_3 = 3,$ so $x_3 = -3.$ Then $2x_2 + (-3) = -3,$ so $x_2 = 0.$ Then $x_1 - 0 + (-3) = -1,$ so $x_1 = 2.$ The solution is $\begin{bmatrix} 2 \\ 0 \\ -3 \end{bmatrix}.$

---

## Elementary Row Operations

Suppose we are given a system and its augmented matrix:

$$
\left\{
\begin{array}{l}
x_1 + 3x_2 - x_3 = 0 \\
2x_1 - x_2 + 4x_3 = -2 \\
5x_1 + x_2 + x_3 = 1
\end{array}
\right.
\qquad
M =
\left[
\begin{array}{ccc|c}
1 & 3 & -1 & 0 \\
2 & -1 & 4 & -2 \\
5 & 1 & 1 & 1
\end{array}
\right]
$$

We can apply operations to the augmented matrix that do not change the set of solutions of the system. These are called **elementary row operations.** After applying an elementary row operation, the new system has the same solutions as the old one.

There are three types:

- switching any two rows: $R_i \leftrightarrow R_j$
- multiplying (each element of) a row by a nonzero number: $R_i := kR_i, \qquad k \neq 0$
- adding a multiple of one row to another row: $R_j := R_j + kR_i, \qquad j \neq i$

The symbol $:=$ is the **assignment operator**: $R_1 := 2R_1$ means "create a new row 1 by taking the old row 1 and multiplying it by $2.$"

For example:

$$
M \sim
\left[
\begin{array}{ccc|c}
{\color{red}2} & {\color{red}6} & {\color{red}-2} & {\color{red}0} \\
2 & -1 & 4 & -2 \\
5 & 1 & 1 & 1
\end{array}
\right]
\qquad R_1 := 2R_1
$$

We use the similarity symbol $\sim$ to indicate that one matrix is transformed into another using elementary row operations.

---

## Check: Elementary Row Operations

? Consider the matrix $M,$ given by

$$
M =
\begin{bmatrix}
-1 & 2 & 4 \\
8 & 3 & 1 \\
3 & -1 & 9
\end{bmatrix}.
$$

What matrix results from carrying out the row operation $R_3 := R_3 + 3R_1$ on $M?$

1. $\begin{bmatrix} -1 & 2 & 4 \\ 8 & 3 & 1 \\ 0 & 5 & 21 \end{bmatrix}$
2. $\begin{bmatrix} -1 & 2 & 4 \\ 8 & 3 & 1 \\ 3 & -1 & 9 \end{bmatrix}$
3. $\begin{bmatrix} 3 & -1 & 9 \\ 8 & 3 & 1 \\ -1 & 2 & 4 \end{bmatrix}$
4. $\begin{bmatrix} -3 & 1 & -9 \\ 8 & 3 & 1 \\ -1 & 2 & 4 \end{bmatrix}$
5. $\begin{bmatrix} -1 & 2 & 4 \\ 8 & 3 & 1 \\ 0 & -1 & 9 \end{bmatrix}$

**Correct:** 1
**Explain:** Add $3$ times row 1 to row 3: $3 + 3(-1) = 0,$ $-1 + 3(2) = 5,$ and $9 + 3(4) = 21.$ Rows 1 and 2 are unchanged.

---

## Check: Elementary Row Operations

? Consider the matrix $A,$ given by

$$
A =
\begin{bmatrix}
0 & 8 & 1 \\
3 & 3 & 6 \\
4 & -1 & 3
\end{bmatrix}.
$$

What matrix results from carrying out the row operation $R_1 \leftrightarrow R_2$ on $A?$

1. $\begin{bmatrix} 3 & 3 & 6 \\ 4 & -1 & 3 \\ 0 & 8 & 1 \end{bmatrix}$
2. $\begin{bmatrix} 4 & -1 & 3 \\ 3 & 3 & 6 \\ 0 & 8 & 1 \end{bmatrix}$
3. $\begin{bmatrix} 3 & 3 & 6 \\ 0 & 8 & 1 \\ 4 & -1 & 3 \end{bmatrix}$
4. $\begin{bmatrix} 4 & -1 & 3 \\ 0 & 8 & 1 \\ 3 & 3 & 6 \end{bmatrix}$
5. $\begin{bmatrix} 0 & 8 & 1 \\ 3 & 3 & 6 \\ 4 & -1 & 3 \end{bmatrix}$

**Correct:** 3
**Explain:** The operation $R_1 \leftrightarrow R_2$ swaps the first and second rows. The third row stays where it is, so the result is $\begin{bmatrix} 3 & 3 & 6 \\ 0 & 8 & 1 \\ 4 & -1 & 3 \end{bmatrix}.$

---

## Swapping Rows

Consider the augmented matrix

$$
A =
\left[
\begin{array}{ccc|c}
-1 & 5 & 4 & 1 \\
1 & 0 & 5 & 2 \\
3 & 7 & 1 & 9
\end{array}
\right].
$$

The operation $R_1 \leftrightarrow R_2$ swaps the first and second rows:

$$
A \sim
\left[
\begin{array}{ccc|c}
{\color{blue}1} & {\color{blue}0} & {\color{blue}5} & {\color{blue}2} \\
{\color{red}-1} & {\color{red}5} & {\color{red}4} & {\color{red}1} \\
3 & 7 & 1 & 9
\end{array}
\right]
$$

Swapping two rows just reorders the equations, so the solution set does not change.

---

## Check: Swapping Rows

? Consider the augmented matrix $M,$ given by

$$
M =
\left[
\begin{array}{ccc|c}
1 & 3 & 9 & 1 \\
5 & -1 & 2 & 1 \\
5 & 2 & -1 & 1
\end{array}
\right].
$$

What matrix results from carrying out the row operation $R_2 := R_2 + (-1)R_3$ on $M?$

1. $\left[\begin{array}{ccc|c} 1 & 3 & 9 & 1 \\ 5 & 2 & -1 & 1 \\ 0 & -3 & 3 & 0 \end{array}\right]$
2. $\left[\begin{array}{ccc|c} 1 & 3 & 9 & 1 \\ 5 & -1 & 2 & 1 \\ 5 & 2 & -1 & 1 \end{array}\right]$
3. $\left[\begin{array}{ccc|c} 0 & -3 & 3 & 0 \\ 5 & 2 & -1 & 1 \\ 1 & 3 & 9 & 1 \end{array}\right]$
4. $\left[\begin{array}{ccc|c} 5 & 2 & -1 & 1 \\ 5 & -1 & 2 & 1 \\ 1 & 3 & 9 & 1 \end{array}\right]$
5. $\left[\begin{array}{ccc|c} 1 & 3 & 9 & 1 \\ 0 & -3 & 3 & 0 \\ 5 & 2 & -1 & 1 \end{array}\right]$

**Correct:** 5
**Explain:** Subtract row 3 from row 2: $(5-5, -1-2, 2-(-1), 1-1) = (0, -3, 3, 0).$ Rows 1 and 3 are unchanged.

---

## Check: Swapping Rows

? Consider the augmented matrix $A,$ given by

$$
A =
\left[
\begin{array}{cc|c}
1 & 2 & 3 \\
3 & 4 & 5 \\
4 & 6 & 7
\end{array}
\right].
$$

What matrix results from carrying out the row operation $R_1 := 2R_1$ on $A?$

1. $\left[\begin{array}{cc|c} 2 & 2 & 3 \\ 6 & 4 & 5 \\ 8 & 6 & 7 \end{array}\right]$
2. $\left[\begin{array}{cc|c} 2 & 4 & 6 \\ 3 & 4 & 5 \\ 4 & 6 & 7 \end{array}\right]$
3. $\left[\begin{array}{cc|c} 2 & 2 & 3 \\ 3 & 4 & 5 \\ 4 & 6 & 7 \end{array}\right]$
4. $\left[\begin{array}{cc|c} 1 & 4 & 6 \\ 1 & 12 & 15 \\ 1 & 24 & 28 \end{array}\right]$
5. $\left[\begin{array}{cc|c} 1 & 4 & 6 \\ 6 & 8 & 10 \\ 8 & 12 & 14 \end{array}\right]$

**Correct:** 2
**Explain:** Multiply every entry of row 1 by $2$: the first row becomes $(2, 4 \mid 6).$ The other rows are unchanged.

---

## Finding the Operation

Which elementary row operation could transform $A$ into $B,$ where

$$
A =
\begin{bmatrix}
-4 & -2 & 4 \\
4 & 1 & 2 \\
1 & 2 & 3
\end{bmatrix},
\qquad
B =
\begin{bmatrix}
-4 & -2 & 4 \\
0 & -1 & 6 \\
1 & 2 & 3
\end{bmatrix}?
$$

The first and third rows are the same in both matrices, so only row 2 changed. Adding $1$ times row 1 to row 2 gives

$$
(4 + (-4), \ 1 + (-2), \ 2 + 4) = (0, -1, 6).
$$

So the operation could be

$$
R_2 := R_2 + 1 \cdot R_1
\qquad \text{or simply} \qquad
R_2 := R_2 + R_1.
$$

---

## Check: Finding the Operation

? Which of the following elementary row operations transforms the matrix $X$ into the matrix $Y$, where

$$
X =
\begin{bmatrix}
7 & 3 & 2 \\
4 & 5 & 2 \\
9 & 3 & 5
\end{bmatrix},
\quad
Y =
\begin{bmatrix}
9 & 3 & 5 \\
4 & 5 & 2 \\
7 & 3 & 2
\end{bmatrix}?
$$

1. $R_1 \leftrightarrow R_3$
2. $R_3 := R_3 + (-3)R_1$
3. $R_1 \leftrightarrow R_2$
4. $R_3 := \frac 1 3 R_3$
5. $R_2 := R_2 + 3R_1$

**Correct:** 1
**Explain:** The first and third rows trade places while the middle row stays fixed. That is exactly the swap $R_1 \leftrightarrow R_3.$

---

## Check: Finding the Operation

? Which of the following elementary row operations transforms the matrix $A$ into the matrix $B$, where

$$
A =
\begin{bmatrix}
1 & 2 & 4 \\
4 & 1 & 2 \\
0 & -7 & -14
\end{bmatrix},
\qquad
B =
\begin{bmatrix}
1 & 2 & 4 \\
1 & -5 & -10 \\
0 & -7 & -14
\end{bmatrix}?
$$

1. $R_1 \leftrightarrow R_2$
2. $R_1 := R_1 + \frac{1}{4}R_2$
3. $R_2 := R_2 + (-3)R_1$
4. $R_2 := R_2 + R_3$
5. $R_2 := \frac{1}{4}R_2$

**Correct:** 3
**Explain:** Only row 2 changed. Row 1 has a $1$ in the first column, so subtract $3$ times row 1 from row 2: $(4-3, 1-6, 2-12) = (1, -5, -10).$

---

## Creating Zeros

Given

$$
A =
\begin{bmatrix}
3 & 1 & -2 \\
-1 & 5 & 6 \\
0 & 2 & 4
\end{bmatrix},
$$

which elementary row operation could make $a_{22} = 0?$

- We cannot make $a_{22} = 0$ by switching two rows, because no other row has $0$ as its second entry.
- We cannot multiply the second row by $0,$ because we may only multiply rows by **nonzero** constants.
- However, we can add a multiple of another row to the second row.

Here $a_{12} = 1.$ Adding $-5$ times row 1 to row 2 makes $a_{22}$ zero:

$$
R_2 := R_2 + (-5)R_1
\quad\Longrightarrow\quad
( -1 - 15, \ 5 - 5, \ 6 + 10 ) = (-16, 0, 16).
$$

So the operation is $R_2 := R_2 - 5R_1.$

---

## Check: Creating Zeros

? Given that

$$
X =
\begin{bmatrix}
1 & -2 & 1 \\
-1 & 5 & 4 \\
2 & 8 & 3
\end{bmatrix},
$$

which of the following elementary row operations makes $a_{21} = 0?$

1. $R_2 := (-1)R_2$
2. $R_2 := R_2 + R_1$
3. $R_2 := \frac 1 3 R_2$
4. $R_2 := R_2 + (-1)R_1$
5. $R_3 \leftrightarrow R_1$

**Correct:** 2
**Explain:** Adding row 1 to row 2 gives $a_{21} = -1 + 1 = 0.$ (Subtracting row 1 would give $-2,$ and negating a row never changes a nonzero entry to $0.$)

---

## Check: Creating Zeros

? Given that

$$
C =
\begin{bmatrix}
4 & 6 & 2 \\
3 & 6 & 4 \\
2 & 3 & 1
\end{bmatrix},
$$

which of the following elementary row operations makes $a_{22} = 0?$

1. $R_2 \leftrightarrow R_3$
2. $R_2 := R_2 + (-3)R_1$
3. $R_1 \leftrightarrow R_3$
4. $R_2 := (-2)R_2$
5. $R_2 := R_2 + (-2)R_3$

**Correct:** 5
**Explain:** Row 3 has $a_{32} = 3.$ Adding $-2$ times row 3 to row 2 gives $a_{22} = 6 + (-2)(3) = 0.$

---

## Creating Zeros Below a Pivot

When reducing a matrix, it is common to use elementary row operations to create zeros below a chosen pivot. Consider

$$
A =
\begin{bmatrix}
{\color{blue}\bbox[lightgray,2pt]{1}} & {\color{blue}1} & {\color{blue}-4} \\
3 & 2 & -2 \\
-5 & -3 & 6
\end{bmatrix}.
$$

The entry $a_{11} = 1$ in the top-left corner is the pivot. First subtract $3$ times the first row from the second row:

$$
A \sim
\begin{bmatrix}
{\color{blue}\bbox[lightgray,2pt]{1}} & {\color{blue}1} & {\color{blue}-4} \\
{\color{red}0} & -1 & 10 \\
-5 & -3 & 6
\end{bmatrix}
\qquad R_2 := R_2 - 3R_1
$$

Then add $5$ times the first row to the third row:

$$
A \sim
\begin{bmatrix}
{\color{blue}\bbox[lightgray,2pt]{1}} & {\color{blue}1} & {\color{blue}-4} \\
{\color{red}0} & -1 & 10 \\
{\color{red}0} & 2 & -14
\end{bmatrix}
\qquad R_3 := R_3 + 5R_1
$$

Now every entry below the pivot is zero.

---

## Finding the Row Operations

Let

$$
A =
\begin{bmatrix}
{\color{blue}\bbox[lightgray,2pt]{1}} & 4 & -7 \\
2 & 2 & -8 \\
-3 & -2 & 1
\end{bmatrix},
\qquad
B =
\begin{bmatrix}
{\color{blue}\bbox[lightgray,2pt]{1}} & 4 & -7 \\
{\color{red}0} & -6 & 6 \\
{\color{red}0} & 10 & -20
\end{bmatrix}.
$$

Which operations of the form $R_i := R_i + kR_1$ transform $A$ into $B?$

For row 2: $(2 - 2(1), \ 2 - 2(4), \ -8 - 2(-7)) = (0, -6, 6),$ so $R_2 := R_2 - 2R_1.$

For row 3: $(-3 + 3(1), \ -2 + 3(4), \ 1 + 3(-7)) = (0, 10, -20),$ so $R_3 := R_3 + 3R_1.$

The operations are

$$
R_2 := R_2 - 2R_1
\qquad \text{and} \qquad
R_3 := R_3 + 3R_1.
$$

---

## Check: Finding the Row Operations

? Consider the matrices $A$ and $B$ below.

$$
A =
\begin{bmatrix}
-1 & 1 & 6 \\
{\color{blue}2} & {\color{blue}-5} & {\color{blue}\bbox[lightgray,2pt]{-3}} \\
-3 & -6 & -9
\end{bmatrix},
\qquad
B =
\begin{bmatrix}
3 & -9 & {\color{red}0} \\
{\color{blue}2} & {\color{blue}-5} & {\color{blue}\bbox[lightgray,2pt]{-3}} \\
-9 & 9 & {\color{red}0}
\end{bmatrix}
$$

By applying elementary row operations of the form $R_i := R_i + kR_2,$ the matrix $A$ can be transformed into the matrix $B.$ What are the elementary row operations?

1. $R_1 := R_1 - 2R_2$ and $R_3 := R_3 - 3R_2$
2. $R_1 := R_1 + 2R_2$ and $R_3 := R_3 + 3R_2$
3. $R_1 := R_1 + 3R_2$ and $R_3 := R_3 - 2R_2$
4. $R_1 := R_1 - 2R_2$ and $R_3 := R_3 + 3R_2$
5. $R_1 := R_1 + 2R_2$ and $R_3 := R_3 - 3R_2$

**Correct:** 5
**Explain:** Row 2 is the pivot row. For row 1: add $2$ times row 2, since $-1 + 2(2) = 3,$ $1 + 2(-5) = -9,$ and $6 + 2(-3) = 0.$ For row 3: subtract $3$ times row 2, since $-3 - 3(2) = -9,$ $-6 - 3(-5) = 9,$ and $-9 - 3(-3) = 0.$

---

## Check: Finding the Row Operations

? Consider the matrices $A$ and $B$ below.

$$
A =
\begin{bmatrix}
-3 & 2 & -1 \\
1 & 2 & 1 \\
{\color{blue}0} & {\color{blue}\bbox[lightgray,2pt]{1}} & {\color{blue}2}
\end{bmatrix},
\qquad
B =
\begin{bmatrix}
-3 & {\color{red}0} & -5 \\
1 & {\color{red}0} & -3 \\
{\color{blue}0} & {\color{blue}\bbox[lightgray,2pt]{1}} & {\color{blue}2}
\end{bmatrix}
$$

By applying elementary row operations of the form $R_i := R_i + kR_3,$ the matrix $A$ can be transformed into the matrix $B.$ What are the elementary row operations?

1. $R_1 := R_1 - 2R_3$ and $R_2 := R_2 - 2R_3$
2. $R_1 := R_1 - 2R_3$ and $R_2 := R_2 + 2R_3$
3. $R_1 := R_1 + 2R_3$ and $R_2 := R_2 + 2R_3$
4. $R_1 := R_1 + 2R_3$ and $R_2 := R_2 - 2R_3$
5. $R_1 := R_1 - 2R_3$ and $R_2 := R_2 + R_3$

**Correct:** 1
**Explain:** Row 3 is the pivot row with $a_{32} = 1.$ For row 1: subtract $2$ times row 3, since $2 - 2(1) = 0$ in column 2. For row 2: subtract $2$ times row 3, since $2 - 2(1) = 0$ as well.

---

## A Bigger Example

Consider

$$
A =
\begin{bmatrix}
-1 & 2 & 1 & 5 \\
{\color{blue}1} & {\color{blue}\bbox[lightgray,2pt]{1}} & {\color{blue}2} & {\color{blue}-1} \\
-1 & 3 & 1 & 1 \\
0 & -2 & 1 & 5
\end{bmatrix},
\qquad
B =
\begin{bmatrix}
-3 & {\color{red}0} & -3 & 7 \\
{\color{blue}1} & {\color{blue}\bbox[lightgray,2pt]{1}} & {\color{blue}2} & {\color{blue}-1} \\
-4 & {\color{red}0} & -5 & 4 \\
2 & {\color{red}0} & 5 & 3
\end{bmatrix}
$$

Three operations of the form $R_i := R_i + kR_2$ transform $A$ into $B$:

$$
R_1 := R_1 - 2R_2
\qquad
R_3 := R_3 - 3R_2
\qquad
R_4 := R_4 + 2R_2
$$

Check row 1: $(-1 - 2(1), \ 2 - 2(1), \ 1 - 2(2), \ 5 - 2(-1)) = (-3, 0, -3, 7).$

Check row 4: $(0 + 2(1), \ -2 + 2(1), \ 1 + 2(2), \ 5 + 2(-1)) = (2, 0, 5, 3).$

---

## Check: A Bigger Example

? Consider the matrices $A$ and $B$ below.

$$
A =
\begin{bmatrix}
-2 & 3 & -4 & 5 \\
{\color{blue}5} & {\color{blue}\bbox[lightgray,2pt]{-1}} & {\color{blue}3} & {\color{blue}0} \\
0 & 4 & 7 & 2 \\
0 & 5 & 4 & -3
\end{bmatrix},
\qquad
B =
\begin{bmatrix}
13 & {\color{red}0} & 5 & 5 \\
{\color{blue}5} & {\color{blue}\bbox[lightgray,2pt]{-1}} & {\color{blue}3} & {\color{blue}0} \\
20 & {\color{red}0} & 19 & 2 \\
25 & {\color{red}0} & 19 & -3
\end{bmatrix}
$$

Consider the matrices $A$ and $B$ above. By applying three elementary row operations

- $R_1 := \ldots$
- $R_3 := R_3 + 4R_2$
- $R_4 := \ldots$

each of the form $R_i := R_i + kR_2,$ the matrix $A$ can be transformed into $B.$ What are the missing elementary row operations?

1. $R_1 := R_1 + 3R_2$ and $R_4 := R_4 + 4R_2$
2. $R_1 := R_1 - 3R_2$ and $R_4 := R_4 - 5R_2$
3. $R_1 := R_1 + 3R_2$ and $R_4 := R_4 - 4R_2$
4. $R_1 := R_1 + 3R_2$ and $R_4 := R_4 + 5R_2$
5. $R_1 := R_1 - 4R_2$ and $R_4 := R_4 - 5R_2$

**Correct:** 4
**Explain:** For row 1: add $3$ times row 2, since $-2 + 3(5) = 13$ and $3 + 3(-1) = 0.$ For row 4: add $5$ times row 2, since $0 + 5(5) = 25$ and $5 + 5(-1) = 0.$

---

## Check: A Bigger Example

? Consider the matrices $A$ and $B$ below.

$$
A =
\begin{bmatrix}
{\color{blue}\bbox[lightgray,2pt]{1}} & {\color{blue}-3} & {\color{blue}-7} & {\color{blue}-5} \\
1 & 10 & 7 & 2 \\
-1 & 0 & 8 & 7 \\
-2 & 1 & 0 & 9
\end{bmatrix},
\qquad
B =
\begin{bmatrix}
{\color{blue}\bbox[lightgray,2pt]{1}} & {\color{blue}-3} & {\color{blue}-7} & {\color{blue}-5} \\
{\color{red}0} & 13 & 14 & 7 \\
{\color{red}0} & -3 & 1 & 2 \\
{\color{red}0} & -5 & -14 & -1
\end{bmatrix}
$$

Consider the matrices $A$ and $B$ above. By applying three elementary row operations

- $R_2 := \ldots$
- $R_3 := R_3 + R_1$
- $R_4 := \ldots$

each of the form $R_i := R_i + kR_1,$ the matrix $A$ can be transformed into $B.$ What are the missing elementary row operations?

1. $R_2 := R_2 - R_1$ and $R_4 := R_4 + R_1$
2. $R_2 := R_2 + R_1$ and $R_4 := R_4 - 2R_1$
3. $R_2 := R_2 + R_1$ and $R_4 := R_4 + 2R_1$
4. $R_2 := R_2 - R_1$ and $R_4 := R_4 + 2R_1$
5. $R_2 := R_2 - R_1$ and $R_4 := R_4 - 2R_1$

**Correct:** 4
**Explain:** For row 2: subtract row 1, since $1 - 1 = 0.$ For row 4: add $2$ times row 1, since $-2 + 2(1) = 0.$ Check: $1 + 2(-3) = -5$ and $0 + 2(-7) = -14$ match row 4 of $B.$

---

## Elementary Column Operations

We can do the same trick using **elementary column operations** instead of row operations. There are three types, entirely analogous to the row operations:

- switching any two columns: $C_i \leftrightarrow C_j$
- multiplying (each element of) a column by a nonzero number: $C_i := kC_i, \qquad k \neq 0$
- adding a multiple of one column to another column: $C_j := C_j + kC_i, \qquad j \neq i$

**Watch out!** Unlike elementary row operations, elementary **column** operations change the solutions of a system of linear equations, because column operations alter the coefficients associated with each variable across the system.

The exception is swapping two columns: this does not alter the solutions *provided that* we swap the corresponding variables in the solution vector.

---

## Column Operations in Action

For

$$
A =
\begin{bmatrix}
-6 & -5 & {\color{blue}\bbox[lightgray,2pt]{1}} \\
8 & 3 & {\color{blue}-4} \\
9 & 7 & {\color{blue}-2}
\end{bmatrix},
\qquad
B =
\begin{bmatrix}
{\color{red}0} & {\color{red}0} & {\color{blue}\bbox[lightgray,2pt]{1}} \\
-16 & -17 & {\color{blue}-4} \\
-3 & -3 & {\color{blue}-2}
\end{bmatrix},
$$

we can transform $A$ into $B$ using operations of the form $C_i := C_i + kC_3.$

First, add $6$ times column 3 to column 1: $(-6 + 6(1), \ 8 + 6(-4), \ 9 + 6(-2)) = (0, -16, -3).$

Then add $5$ times column 3 to column 2: $(-5 + 5(1), \ 3 + 5(-4), \ 7 + 5(-2)) = (0, -17, -3).$

The operations are

$$
C_1 := C_1 + 6C_3
\qquad \text{and} \qquad
C_2 := C_2 + 5C_3.
$$

---

## Check: Column Operations

? Consider the matrices $A$ and $B$ below.

$$
A =
\begin{bmatrix}
10 & {\color{blue}\bbox[lightgray,2pt]{5}} & -5 \\
-1 & {\color{blue}3} & -4 \\
8 & {\color{blue}8} & 0
\end{bmatrix},
\qquad
B =
\begin{bmatrix}
{\color{red}0} & {\color{blue}\bbox[lightgray,2pt]{5}} & {\color{red}0} \\
-7 & {\color{blue}3} & -1 \\
-8 & {\color{blue}8} & 8
\end{bmatrix}
$$

By applying elementary column operations of the form $C_i := C_i + kC_2,$ the matrix $A$ can be transformed into the matrix $B.$ What are the elementary column operations?

1. $C_1 := C_1 + 2C_2$ and $C_3 := C_3 + C_2$
2. $C_1 := C_1 - C_2$ and $C_3 := C_3 + 2C_2$
3. $C_1 := C_1 - C_2$ and $C_3 := C_3 + C_2$
4. $C_1 := C_1 - 2C_2$ and $C_3 := C_3 - C_2$
5. $C_1 := C_1 - 2C_2$ and $C_3 := C_3 + C_2$

**Correct:** 5
**Explain:** Subtract $2$ times column 2 from column 1: $(10 - 10, \ -1 - 6, \ 8 - 16) = (0, -7, -8).$ Add column 2 to column 3: $(-5 + 5, \ -4 + 3, \ 0 + 8) = (0, -1, 8).$

---

## Check: Column Operations

? Consider the matrices $A$ and $B$ below.

$$
A =
\begin{bmatrix}
-1 & 2 & {\color{blue}2} \\
1 & 3 & {\color{blue}1} \\
3 & 4 & {\color{blue}\bbox[lightgray,2pt]{1}}
\end{bmatrix},
\qquad
B =
\begin{bmatrix}
-7 & -6 & {\color{blue}2} \\
-2 & -1 & {\color{blue}1} \\
{\color{red}0} & {\color{red}0} & {\color{blue}\bbox[lightgray,2pt]{1}}
\end{bmatrix}
$$

By applying elementary column operations of the form $C_i := C_i + kC_3,$ the matrix $A$ can be transformed into the matrix $B.$ What are the elementary column operations?

1. $C_1 := C_1 - 3C_3$ and $C_2 := C_2 - 4C_3$
2. $C_1 := C_1 - 3C_3$ and $C_2 := C_2 + 4C_3$
3. $C_1 := C_1 - 4C_3$ and $C_2 := C_2 - 3C_3$
4. $C_1 := C_1 + 4C_3$ and $C_2 := C_2 - 3C_3$
5. $C_1 := C_1 - 3C_3$ and $C_2 := C_2 + C_3$

**Correct:** 1
**Explain:** Subtract $3$ times column 3 from column 1: $(-1 - 6, \ 1 - 3, \ 3 - 3) = (-7, -2, 0).$ Subtract $4$ times column 3 from column 2: $(2 - 8, \ 3 - 4, \ 4 - 4) = (-6, -1, 0).$

---

## Gaussian Elimination

Consider the system and its augmented matrix:

$$
\left\{
\begin{array}{l}
2x + 6y = -2 \\
3x - y = 2
\end{array}
\right.
\qquad
M =
\left[
\begin{array}{cc|c}
{\color{red}2} & 6 & -2 \\
3 & -1 & 2
\end{array}
\right]
$$

The procedure for reducing $M$ to row echelon form using elementary row operations is called **Gaussian elimination.** For a $2 \times 2$ matrix, we use this procedure.

**Step 1.** Make the pivot $a_{11} = 2$ equal to $1$ with $R_1 := \frac{1}{2}R_1$:

$$
M \sim
\left[
\begin{array}{cc|c}
{\color{red}1} & 3 & -1 \\
3 & -1 & 2
\end{array}
\right]
$$

**Step 2.** Clear the entry below the pivot with $R_2 := R_2 + (-3)R_1$:

$$
M \sim
\left[
\begin{array}{cc|c}
{\color{red}1} & 3 & -1 \\
{\color{blue}0} & -10 & 5
\end{array}
\right]
$$

**Step 3.** Make the second pivot $a_{22} = -10$ equal to $1$ with $R_2 := -\frac{1}{10}R_2$:

$$
M \sim
\left[
\begin{array}{cc|c}
1 & 3 & -1 \\
0 & {\color{red}1} & -\frac{1}{2}
\end{array}
\right]
$$

The system is now

$$
\left\{
\begin{array}{l}
x + 3y = -1 \\
y = -\frac{1}{2}
\end{array}
\right.
$$

Back substitution gives $y = -\frac{1}{2}$ and

$$
x + 3\left(-\frac{1}{2}\right) = -1
\quad\Longrightarrow\quad
x = \frac{1}{2}.
$$

The solution is $\left\langle \frac{1}{2}, -\frac{1}{2} \right\rangle.$

---

## A Note on Row Echelon Form

The row echelon form of a matrix is **not unique.** In the previous example, after the first row operation we arrived at

$$
\left[
\begin{array}{cc|c}
{\color{red}1} & 3 & -1 \\
{\color{blue}0} & {\color{red}-10} & 5
\end{array}
\right].
$$

This augmented matrix is already in row echelon form! However, it is useful to take the extra step and obtain $1$'s along the main diagonal:

$$
\left[
\begin{array}{cc|c}
{\color{red}1} & 3 & -1 \\
{\color{blue}0} & {\color{red}1} & -\frac{1}{2}
\end{array}
\right].
$$

Having $1$'s along the main diagonal makes back substitution easier.

---

## Worked Example: Gaussian Elimination

Reduce

$$
M =
\left[
\begin{array}{cc|c}
1 & 2 & 0 \\
3 & -2 & -8
\end{array}
\right]
$$

to row echelon form, then solve the system.

$$
M \sim
\left[
\begin{array}{cc|c}
1 & 2 & 0 \\
{\color{blue}0} & -8 & -8
\end{array}
\right]
\qquad
R_2 := R_2 + (-3)R_1
$$

$$
M \sim
\left[
\begin{array}{cc|c}
1 & 2 & 0 \\
0 & {\color{red}1} & 1
\end{array}
\right]
\qquad
R_2 := -\frac{1}{8}R_2
$$

The system is

$$
\left\{
\begin{array}{l}
x + 2y = 0 \\
y = 1
\end{array}
\right.
$$

Back substitution: $y = 1,$ then $x + 2(1) = 0,$ so $x = -2.$ The solution is $\langle -2, 1 \rangle.$

---

## Check: Gaussian Elimination

? Consider the augmented matrix $M$ given by

$$
M =
\left[\begin{array}{cc|c}
3 & -9 & -21 \\
1 & 1 & 5
\end{array}\right].
$$

Use the standard method of Gaussian elimination to reduce $M$ to row echelon form.

1. $M \sim \left[\begin{array}{cc|c} 1 & -9 & -1 \\ 0 & 1 & 1 \end{array}\right]$
2. $M \sim \left[\begin{array}{cc|c} 1 & -3 & -7 \\ 0 & 1 & 2 \end{array}\right]$
3. $M \sim \left[\begin{array}{cc|c} 1 & -3 & -7 \\ 0 & 1 & 1 \end{array}\right]$
4. $M \sim \left[\begin{array}{cc|c} 1 & -9 & -5 \\ 0 & 1 & 3 \end{array}\right]$
5. $M \sim \left[\begin{array}{cc|c} 1 & -3 & -7 \\ 0 & 1 & 3 \end{array}\right]$

**Correct:** 5
**Explain:** First $R_1 := \frac{1}{3}R_1$ gives the row $(1, -3 \mid -7).$ Then $R_2 := R_2 - R_1$ gives $(1 - 1, \ 1 + 3, \ 5 + 7) = (0, 4 \mid 12).$ Finally $R_2 := \frac{1}{4}R_2$ gives $(0, 1 \mid 3).$

---

## Check: Gaussian Elimination

? Consider the augmented matrix $M$ given by

$$
M =
\left[\begin{array}{cc|c}
1 & 4 & 3 \\
2 & 9 & 5
\end{array}\right].
$$

Use the standard method of Gaussian elimination to reduce $M$ to row echelon form, and then solve the linear system represented by the matrix.

1. $M \sim \left[\begin{array}{cc|c} 1 & 4 & 3 \\ 0 & 1 & -1 \end{array}\right],$ $x = 7$ and $y = -1$
2. $M \sim \left[\begin{array}{cc|c} 1 & 4 & 2 \\ 0 & 1 & -1 \end{array}\right],$ $x = 1$ and $y = -1$
3. $M \sim \left[\begin{array}{cc|c} 1 & 4 & 1 \\ 0 & 1 & 1 \end{array}\right],$ $x = -3$ and $y = 1$
4. $M \sim \left[\begin{array}{cc|c} 1 & 4 & 1 \\ 0 & 1 & -1 \end{array}\right],$ $x = 1$ and $y = -1$
5. $M \sim \left[\begin{array}{cc|c} 1 & 4 & 3 \\ 0 & 1 & 1 \end{array}\right],$ $x = 7$ and $y = -1$

**Correct:** 1
**Explain:** $R_2 := R_2 - 2R_1$ gives $(2 - 2, \ 9 - 8, \ 5 - 6) = (0, 1 \mid -1).$ So $y = -1,$ and $x + 4(-1) = 3$ gives $x = 7.$

---

## Another Gaussian Elimination Example

Solve the system

$$
\left\{
\begin{array}{l}
-x + 5y = 5 \\
x - 6y = 5
\end{array}
\right.
$$

using Gaussian elimination.

The augmented matrix is

$$
M =
\left[
\begin{array}{cc|c}
-1 & 5 & 5 \\
1 & -6 & 5
\end{array}
\right].
$$

Reduce to row echelon form:

$$
M \sim
\left[
\begin{array}{cc|c}
1 & -5 & -5 \\
1 & -6 & 5
\end{array}
\right]
\qquad R_1 := -R_1
$$

$$
M \sim
\left[
\begin{array}{cc|c}
1 & -5 & -5 \\
{\color{blue}0} & -1 & 10
\end{array}
\right]
\qquad R_2 := R_2 + (-1)R_1
$$

$$
M \sim
\left[
\begin{array}{cc|c}
1 & -5 & -5 \\
0 & {\color{red}1} & -10
\end{array}
\right]
\qquad R_2 := -R_2
$$

The system is $x - 5y = -5$ and $y = -10.$ Back substitution: $x - 5(-10) = -5,$ so $x = -55.$ The solution is $\langle -55, -10 \rangle.$

---

## Check: Another Gaussian Elimination Example

? Consider the system of linear equations

$$
\left\{
\begin{array}{l}
2x + 7y = -5 \\
7x + 11y = -4
\end{array}
\right.
$$

Use the standard method of Gaussian elimination to reduce the augmented matrix $M$ of the system to row echelon form.

1. $M \sim \left[\begin{array}{cc|c} 1 & 7 & -5 \\ 0 & 1 & -2 \end{array}\right]$
2. $M \sim \left[\begin{array}{cc|c} 1 & \frac 7 2 & -\frac 5 2 \\ 0 & 1 & -3 \end{array}\right]$
3. $M \sim \left[\begin{array}{cc|c} 1 & 7 & -5 \\ 0 & 1 & 0 \end{array}\right]$
4. $M \sim \left[\begin{array}{cc|c} 1 & \frac 7 2 & -\frac 5 2 \\ 0 & 1 & -1 \end{array}\right]$
5. $M \sim \left[\begin{array}{cc|c} 1 & \frac 7 2 & -\frac 5 2 \\ 0 & 1 & 1 \end{array}\right]$

**Correct:** 4
**Explain:** $R_1 := \frac{1}{2}R_1$ gives $(1, \frac 7 2 \mid -\frac 5 2).$ Then $R_2 := R_2 - 7R_1$ gives $(0, 11 - \frac{49}{2} \mid -4 + \frac{35}{2}) = (0, -\frac{27}{2} \mid \frac{27}{2}).$ Finally $R_2 := -\frac{2}{27}R_2$ gives $(0, 1 \mid -1).$

---

## Check: Another Gaussian Elimination Example

? Consider the system of linear equations

$$
\left\{
\begin{array}{l}
x - 3y = -8 \\
2x + 4y = 4
\end{array}
\right.
$$

Use the standard method of Gaussian elimination to reduce the augmented matrix $M$ of the system to row echelon form, and then solve the linear system.

1. $M \sim \left[\begin{array}{cc|c} 1 & -3 & -8 \\ 0 & 1 & 1 \end{array}\right],$ $x = -4$ and $y = 1$
2. $M \sim \left[\begin{array}{cc|c} 1 & -3 & -8 \\ 0 & 1 & -2 \end{array}\right],$ $x = -4$ and $y = 1$
3. $M \sim \left[\begin{array}{cc|c} 1 & 0 & -8 \\ 0 & 1 & 2 \end{array}\right],$ $x = -8$ and $y = 2$
4. $M \sim \left[\begin{array}{cc|c} 1 & -3 & -8 \\ 0 & 1 & 5 \end{array}\right],$ $x = -2$ and $y = 2$
5. $M \sim \left[\begin{array}{cc|c} 1 & -3 & -8 \\ 0 & 1 & 2 \end{array}\right],$ $x = -2$ and $y = 2$

**Correct:** 5
**Explain:** $R_2 := R_2 - 2R_1$ gives $(0, 4 + 6 \mid 4 + 16) = (0, 10 \mid 20).$ Then $R_2 := \frac{1}{10}R_2$ gives $(0, 1 \mid 2).$ So $y = 2,$ and $x - 6 = -8$ gives $x = -2.$

---

## Systems with Infinitely Many Solutions

Sometimes the coefficient matrix is **singular** and the system has infinitely many solutions. Consider

$$
\left\{
\begin{array}{l}
x - 2y = -5 \\
-3x + 6y = 15
\end{array}
\right.
\qquad
M =
\left[
\begin{array}{cc|c}
1 & -2 & -5 \\
-3 & 6 & 15
\end{array}
\right].
$$

Gaussian elimination gives

$$
M \sim
\left[
\begin{array}{cc|c}
1 & -2 & -5 \\
{\color{blue}0} & 0 & 0
\end{array}
\right]
\qquad R_2 := R_2 + 3R_1
$$

The corresponding system is

$$
\left\{
\begin{array}{l}
x - 2y = -5 \\
0x + 0y = 0.
\end{array}
\right.
$$

Since any pair $x, y$ satisfies $0x + 0y = 0,$ we drop that equation, leaving the single equation $x - 2y = -5.$

- $x$ is a **basic variable** (it leads an equation).
- $y$ is a **free variable** (it can be any number).

Solving for the basic variable in terms of the free variable gives $x = -5 + 2y,$ so the **general solution** is

$$
\left\{
\begin{array}{l}
x = -5 + 2y \\
y = y
\end{array}
\right.
$$

where $y$ is any number. In vector form,

$$
\begin{bmatrix} x \\ y \end{bmatrix}
=
\begin{bmatrix} -5 + 2y \\ y \end{bmatrix}
=
\begin{bmatrix} -5 \\ 0 \end{bmatrix}
+
y
\begin{bmatrix} 2 \\ 1 \end{bmatrix},
\qquad
y \in (-\infty, \infty).
$$

This is the equation of a straight line: every point on it satisfies the system. Choosing a particular value of $y$ gives a **particular solution**; for instance, $y = 0$ gives $x = -5.$

---

## Check: Infinitely Many Solutions

? Consider the augmented matrix $M$ given by

$$
M =
\left[\begin{array}{cc|c}
1 & -1 & 3 \\
-3 & 3 & -9
\end{array}\right].
$$

Use the standard method of Gaussian elimination to reduce $M$ to row echelon form, and then find the general solution of the linear system represented by the matrix.

1. $\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} -3 - y \\ y \end{bmatrix}, \quad y \in (-\infty,\infty)$
2. $\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} 3 - y \\ y \end{bmatrix}, \quad y \in (-\infty,\infty)$
3. $\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} -3 + y \\ y \end{bmatrix}, \quad y \in (-\infty,\infty)$
4. $\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} 1 + y \\ y \end{bmatrix}, \quad y \in (-\infty,\infty)$
5. $\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} 3 + y \\ y \end{bmatrix}, \quad y \in (-\infty,\infty)$

**Correct:** 5
**Explain:** $R_2 := R_2 + 3R_1$ gives $(0, 0 \mid 0),$ so the second equation disappears. The remaining equation is $x - y = 3,$ i.e. $x = 3 + y$ with $y$ free.

---

## Check: Infinitely Many Solutions

? Consider the augmented matrix $M$ given by

$$
M =
\left[\begin{array}{cc|c}
1 & -2 & 1 \\
0 & 0 & 0
\end{array}\right].
$$

Find the general solution of the linear system represented by the matrix.

1. $\langle 1 + 2y, \, y \rangle, \quad y \in (-\infty,\infty)$
2. $\langle 1, -2 \rangle$
3. $\langle -1 + 2y, \, y \rangle, \quad y \in (-\infty,\infty)$
4. $\langle 1, \, 0 \rangle$
5. $\langle 1 - 2y, \, y \rangle, \quad y \in (-\infty,\infty)$

**Correct:** 1
**Explain:** The matrix is already in row echelon form. The only equation is $x - 2y = 1,$ so $x = 1 + 2y$ with $y$ free.

---

## Systems with No Solution

Sometimes a system has no solutions at all. Consider the augmented matrix

$$
M =
\left[
\begin{array}{cc|c}
1 & -2 & 3 \\
0 & 0 & 10
\end{array}
\right].
$$

The corresponding system is

$$
\left\{
\begin{array}{l}
x - 2y = 3 \\
0x + 0y = 10.
\end{array}
\right.
$$

The last equation simplifies to $0 = 10,$ which is false. So no pair $(x, y)$ satisfies both equations, and the system has **no solution.**

A useful rule: if the augmented matrix in row echelon form has a row of the form $(0 \ 0 \mid c)$ with $c \neq 0,$ the system is inconsistent.

---

## Worked Example: No Solution

Consider

$$
\left\{
\begin{array}{l}
2x + 5y = 4 \\
4x + 10y = 0
\end{array}
\right.
$$

The augmented matrix is

$$
M =
\left[
\begin{array}{cc|c}
2 & 5 & 4 \\
4 & 10 & 0
\end{array}
\right].
$$

Reduce to row echelon form:

$$
M \sim
\left[
\begin{array}{cc|c}
1 & \frac{5}{2} & 2 \\
4 & 10 & 0
\end{array}
\right]
\qquad R_1 := \frac{1}{2}R_1
$$

$$
M \sim
\left[
\begin{array}{cc|c}
1 & \frac{5}{2} & 2 \\
{\color{blue}0} & 0 & -8
\end{array}
\right]
\qquad R_2 := R_2 + (-4)R_1
$$

The corresponding system is

$$
\left\{
\begin{array}{l}
x + \frac{5}{2}y = 2 \\
0x + 0y = -8.
\end{array}
\right.
$$

But $0 = -8$ is false. The two original equations describe parallel lines that never meet, so the system has no solution.

---

## Check: No Solution

? Consider the system of linear equations

$$
\begin{cases}
7x + 14y = 21 \\
3x + 6y = 9.
\end{cases}
$$

Use the standard method of Gaussian elimination to reduce the augmented matrix $M$ of the system to row echelon form, and then find the general solution of the linear system.

1. $\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} -3 - 2y \\ y \end{bmatrix}, \quad y \in (-\infty,\infty)$
2. $\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} -3 + 2y \\ y \end{bmatrix}, \quad y \in (-\infty,\infty)$
3. $\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} 3 - 2y \\ y \end{bmatrix}, \quad y \in (-\infty,\infty)$
4. No solution
5. $\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} 3 + 2y \\ y \end{bmatrix}, \quad y \in (-\infty,\infty)$

**Correct:** 3
**Explain:** $R_1 := \frac{1}{7}R_1$ gives $(1, 2 \mid 3).$ Then $R_2 := R_2 - 3R_1$ gives $(0, 0 \mid 0),$ so the second equation disappears. The remaining equation $x + 2y = 3$ gives $x = 3 - 2y$ with $y$ free.

---

## Check: No Solution

? Consider the system of linear equations

$$
\begin{cases}
x - 6y = 2 \\
-4x + 24y = -10.
\end{cases}
$$

Use the standard method of Gaussian elimination to reduce the augmented matrix $M$ of the system to row echelon form, and then find the general solution of the linear system.

1. $\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} 2 - 6y \\ y \end{bmatrix}, \quad y \in (-\infty,\infty)$
2. $\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} -2 - 6y \\ y \end{bmatrix}, \quad y \in (-\infty,\infty)$
3. $\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} 2 + 6y \\ y \end{bmatrix}, \quad y \in (-\infty,\infty)$
4. No solution
5. $\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} -2 + 6y \\ y \end{bmatrix}, \quad y \in (-\infty,\infty)$

**Correct:** 4
**Explain:** $R_2 := R_2 + 4R_1$ gives $(0, 0 \mid -2),$ i.e. $0 = -2,$ which is false. The system is inconsistent, so there is no solution.

---

## Battle Royale: Gaussian Elimination

Final round. These questions combine row operations, column operations, back substitution, and Gaussian elimination across a wide mix of systems. Take your time with the arithmetic.

---

## Check: Battle Royale

? Consider the augmented matrix $M$ given by

$$
M =
\left[\begin{array}{cc|c}
1 & 2 & 3 \\
0 & 0 & 0
\end{array}\right].
$$

Find the general solution of the linear system represented by the matrix.

1. $\langle -3 - 2y, \, y \rangle, \quad y \in (-\infty,\infty)$
2. $\langle 3 + 2y, \, y \rangle, \quad y \in (-\infty,\infty)$
3. $\langle -3 + 2y, \, y \rangle, \quad y \in (-\infty,\infty)$
4. $\langle 3 - 2y, \, y \rangle, \quad y \in (-\infty,\infty)$
5. $\langle 2 - 3y, \, y \rangle, \quad y \in (-\infty,\infty)$

**Correct:** 4
**Explain:** The second row is all zeros, so only $x + 2y = 3$ remains. Solving for $x$ gives $x = 3 - 2y$ with $y$ free.

---

## Check: Battle Royale

? Consider the matrices $A$ and $B$ below.

$$
A =
\begin{bmatrix}
-7 & 4 & 3 \\
{\color{blue}\bbox[lightgray,2pt]{-1}} & {\color{blue}2} & {\color{blue}2} \\
-8 & 6 & 4
\end{bmatrix},
\qquad
B =
\begin{bmatrix}
{\color{red}0} & -10 & -11 \\
{\color{blue}\bbox[lightgray,2pt]{-1}} & {\color{blue}2} & {\color{blue}2} \\
{\color{red}0} & -10 & -12
\end{bmatrix}
$$

By applying elementary row operations of the form $R_i := R_i + kR_2,$ the matrix $A$ can be transformed into the matrix $B.$ What are the elementary row operations?

1. $R_1 := R_1 + 7R_2$ and $R_3 := R_3 + 8R_2$
2. $R_1 := R_1 - 7R_2$ and $R_3 := R_3 + 8R_2$
3. $R_1 := R_1 - 8R_2$ and $R_3 := R_3 - 7R_2$
4. $R_1 := R_1 + 7R_2$ and $R_3 := R_3 - 8R_2$
5. $R_1 := R_1 - 7R_2$ and $R_3 := R_3 - 8R_2$

**Correct:** 5
**Explain:** For row 1: subtract $7$ times row 2, since $-7 - 7(-1) = 0.$ For row 3: subtract $8$ times row 2, since $-8 - 8(-1) = 0.$ Check row 1's second entry: $4 - 7(2) = -10.$

---

## Check: Battle Royale

? Consider the augmented matrix $M$ given by

$$
M =
\left[\begin{array}{cc|c}
1 & 1 & 8 \\
-1 & -2 & 3
\end{array}\right].
$$

Use the standard method of Gaussian elimination to reduce $M$ to row echelon form, and then solve the linear system represented by the matrix.

1. $M \sim \left[\begin{array}{cc|c} 1 & 1 & 8 \\ 0 & 1 & 11 \end{array}\right],$ $x = 10$ and $y = 11$
2. $M \sim \left[\begin{array}{cc|c} 1 & 1 & 8 \\ 0 & 1 & -16 \end{array}\right],$ $x = 17$ and $y = -16$
3. $M \sim \left[\begin{array}{cc|c} 1 & 1 & 8 \\ 0 & 1 & 14 \end{array}\right],$ $x = 13$ and $y = 14$
4. $M \sim \left[\begin{array}{cc|c} 1 & 1 & 8 \\ 0 & 1 & 13 \end{array}\right],$ $x = 11$ and $y = 13$
5. $M \sim \left[\begin{array}{cc|c} 1 & 1 & 8 \\ 0 & 1 & -11 \end{array}\right],$ $x = 19$ and $y = -11$

**Correct:** 5
**Explain:** $R_2 := R_2 + R_1$ gives $(0, -1 \mid 11).$ Then $R_2 := -R_2$ gives $(0, 1 \mid -11).$ So $y = -11,$ and $x + (-11) = 8$ gives $x = 19.$

---

## Check: Battle Royale

? Consider the matrices $A$ and $B$ below.

$$
A =
\begin{bmatrix}
5 & 2 & -3 & {\color{blue}\bbox[lightgray,2pt]{-1}} \\
1 & 4 & 3 & {\color{blue}3} \\
4 & -2 & -6 & {\color{blue}-4} \\
1 & 0 & 4 & {\color{blue}-2}
\end{bmatrix},
\qquad
B =
\begin{bmatrix}
{\color{red}0} & {\color{red}0} & {\color{red}0} & {\color{blue}\bbox[lightgray,2pt]{-1}} \\
16 & 10 & -6 & {\color{blue}3} \\
-16 & -10 & 6 & {\color{blue}-4} \\
-9 & -4 & 10 & {\color{blue}-2}
\end{bmatrix}
$$

Consider the matrices $A$ and $B$ above. By applying three elementary column operations

- $C_1 := \ldots$
- $C_2 := C_2 + 2C_4$
- $C_3 := \ldots$

each of the form $C_i := C_i + kC_4,$ the matrix $A$ can be transformed into $B.$ What are the missing elementary column operations?

1. $C_1 := C_1 - 5C_4$ and $C_3 := C_3 + 3C_4$
2. $C_1 := C_1 + 5C_4$ and $C_3 := C_3 - 2C_4$
3. $C_1 := C_1 + 5C_4$ and $C_3 := C_3 + 3C_4$
4. $C_1 := C_1 + 3C_4$ and $C_3 := C_3 - 5C_4$
5. $C_1 := C_1 + 5C_4$ and $C_3 := C_3 - 3C_4$

**Correct:** 5
**Explain:** For column 1: add $5$ times column 4, since $5 + 5(-1) = 0$ and $1 + 5(3) = 16.$ For column 3: subtract $3$ times column 4, since $-3 - 3(-1) = 0$ and $3 - 3(3) = -6.$ Check column 2: $2 + 2(-1) = 0$ and $4 + 2(3) = 10,$ as given.

---

## Check: Battle Royale

? Consider the matrices $A$ and $B$ below.

$$
A =
\begin{bmatrix}
5 & 0 & {\color{blue}2} & 7 \\
1 & -7 & {\color{blue}-4} & -6 \\
-1 & 3 & {\color{blue}\bbox[lightgray,2pt]{1}} & 2 \\
2 & 7 & {\color{blue}2} & 3
\end{bmatrix},
\qquad
B =
\begin{bmatrix}
7 & -6 & {\color{blue}2} & 3 \\
-3 & 5 & {\color{blue}-4} & 2 \\
{\color{red}0} & {\color{red}0} & {\color{blue}\bbox[lightgray,2pt]{1}} & {\color{red}0} \\
4 & 1 & {\color{blue}2} & -1
\end{bmatrix}
$$

Consider the matrices $A$ and $B$ above. By applying three elementary column operations

- $C_1 := C_1 + C_3$
- $C_2 := \ldots$
- $C_4 := \ldots$

each of the form $C_i := C_i + kC_3,$ the matrix $A$ can be transformed into $B.$ What are the missing elementary column operations?

1. $C_2 := C_2 - 3C_3$ and $C_4 := C_4 - 2C_3$
2. $C_2 := C_2 + 3C_3$ and $C_4 := C_4 + 2C_3$
3. $C_2 := C_2 - C_3$ and $C_4 := C_4 - 2C_3$
4. $C_2 := C_2 + 2C_3$ and $C_4 := C_4 - C_3$
5. $C_2 := C_2 + 3C_3$ and $C_4 := C_4 - 2C_3$

**Correct:** 1
**Explain:** For column 2: subtract $3$ times column 3, since $0 - 3(2) = -6$ and $-7 - 3(-4) = 5.$ For column 4: subtract $2$ times column 3, since $7 - 2(2) = 3$ and $-6 - 2(-4) = 2.$ The entry in row 3, column 4 becomes $2 - 2(1) = 0,$ as needed.

---

## Check: Battle Royale

? Consider the system of linear equations

$$
\left\{
\begin{array}{l}
5x - y = 21 \\
3x + y = 11
\end{array}
\right.
$$

Use the standard method of Gaussian elimination to reduce the augmented matrix $M$ of the system to row echelon form.

1. $M \sim \left[\begin{array}{cc|c} 1 & -\frac 1 5 & \frac{21}{5} \\ 0 & 1 & 4 \end{array}\right]$
2. $M \sim \left[\begin{array}{cc|c} 1 & -\frac 1 5 & \frac{21}{5} \\ 0 & 1 & -1 \end{array}\right]$
3. $M \sim \left[\begin{array}{cc|c} 1 & -\frac 1 5 & \frac{21}{5} \\ 0 & 1 & 9 \end{array}\right]$
4. $M \sim \left[\begin{array}{cc|c} 1 & -\frac 1 5 & \frac{21}{5} \\ 0 & 1 & 0 \end{array}\right]$
5. $M \sim \left[\begin{array}{cc|c} 1 & -\frac 1 5 & \frac{21}{5} \\ 0 & 1 & 1 \end{array}\right]$

**Correct:** 2
**Explain:** $R_1 := \frac{1}{5}R_1$ gives $(1, -\frac 1 5 \mid \frac{21}{5}).$ Then $R_2 := R_2 - 3R_1$ gives $(0, 1 + \frac 3 5 \mid 11 - \frac{63}{5}) = (0, \frac 8 5 \mid -\frac 8 5).$ Finally $R_2 := \frac{5}{8}R_2$ gives $(0, 1 \mid -1).$

---

## Check: Battle Royale

? Consider the system of linear equations

$$
\begin{cases}
x + 7y = 4 \\
6x + 42y = 24.
\end{cases}
$$

Use the standard method of Gaussian elimination to reduce the augmented matrix $M$ of the system to row echelon form, and then find the general solution of the linear system.

1. $\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} 4 - 7y \\ y \end{bmatrix}, \quad y \in (-\infty,\infty)$
2. $\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} 4 + 7y \\ y \end{bmatrix}, \quad y \in (-\infty,\infty)$
3. $\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} 6 - 9y \\ y \end{bmatrix}, \quad y \in (-\infty,\infty)$
4. No solution
5. $\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} 7 - 4y \\ y \end{bmatrix}, \quad y \in (-\infty,\infty)$

**Correct:** 1
**Explain:** The second equation is exactly $6$ times the first, so $R_2 := R_2 - 6R_1$ gives $(0, 0 \mid 0).$ Only $x + 7y = 4$ remains, so $x = 4 - 7y$ with $y$ free.

---

## Check: Battle Royale

? Consider the augmented matrix $M$ given by

$$
M =
\left[\begin{array}{cc|c}
3 & 6 & 9 \\
4 & -2 & 12
\end{array}\right].
$$

Use the standard method of Gaussian elimination to reduce $M$ to row echelon form.

1. $M \sim \left[\begin{array}{cc|c} 1 & 2 & 3 \\ 0 & 1 & 1 \end{array}\right]$
2. $M \sim \left[\begin{array}{cc|c} 1 & 2 & 2 \\ 0 & 1 & 0 \end{array}\right]$
3. $M \sim \left[\begin{array}{cc|c} 1 & 2 & 3 \\ 0 & 1 & -1 \end{array}\right]$
4. $M \sim \left[\begin{array}{cc|c} 1 & 2 & 3 \\ 0 & 1 & 2 \end{array}\right]$
5. $M \sim \left[\begin{array}{cc|c} 1 & 2 & 3 \\ 0 & 1 & 0 \end{array}\right]$

**Correct:** 5
**Explain:** $R_1 := \frac{1}{3}R_1$ gives $(1, 2 \mid 3).$ Then $R_2 := R_2 - 4R_1$ gives $(4 - 4, -2 - 8, 12 - 12) = (0, -10 \mid 0).$ Finally $R_2 := -\frac{1}{10}R_2$ gives $(0, 1 \mid 0).$

---

## Check: Battle Royale

? Consider the augmented matrix $M$ given by

$$
M =
\left[\begin{array}{cc|c}
3 & -2 & 1 \\
6 & -4 & 2
\end{array}\right].
$$

Use the standard method of Gaussian elimination to reduce $M$ to row echelon form.

1. $M \sim \left[\begin{array}{cc|c} 1 & -2 & 1 \\ 0 & 0 & 0 \end{array}\right]$
2. $M \sim \left[\begin{array}{cc|c} 1 & -2 & 3 \\ 0 & 0 & 2 \end{array}\right]$
3. $M \sim \left[\begin{array}{cc|c} 1 & -\frac 2 3 & \frac 1 3 \\ 0 & 0 & 0 \end{array}\right]$
4. $M \sim \left[\begin{array}{cc|c} 1 & -\frac 2 3 & \frac 1 3 \\ 0 & 1 & 3 \end{array}\right]$
5. $M \sim \left[\begin{array}{cc|c} 3 & -2 & 1 \\ 0 & 0 & 4 \end{array}\right]$

**Correct:** 3
**Explain:** $R_1 := \frac{1}{3}R_1$ gives $(1, -\frac 2 3 \mid \frac 1 3).$ Then $R_2 := R_2 - 6R_1$ gives $(0, 0 \mid 0),$ since the second equation is exactly twice the first. The second row is a zero row.

---

## Check: Battle Royale

? Consider the matrices $A$ and $B$ below.

$$
A =
\begin{bmatrix}
1 & 3 & 3 \\
2 & 5 & 9 \\
{\color{blue}1} & {\color{blue}0} & {\color{blue}\bbox[lightgray,2pt]{-3}}
\end{bmatrix},
\qquad
B =
\begin{bmatrix}
2 & 3 & {\color{red}0} \\
5 & 5 & {\color{red}0} \\
{\color{blue}1} & {\color{blue}0} & {\color{blue}\bbox[lightgray,2pt]{-3}}
\end{bmatrix}
$$

By applying elementary row operations of the form $R_i := R_i + kR_3,$ the matrix $A$ can be transformed into the matrix $B.$ What are the elementary row operations?

1. $R_1 := R_1 - R_3$ and $R_2 := R_2 + 3R_3$
2. $R_1 := R_1 + R_3$ and $R_2 := R_2 + R_3$
3. $R_1 := R_1 - R_3$ and $R_2 := R_2 - 3R_3$
4. $R_1 := R_1 + R_3$ and $R_2 := R_2 - 3R_3$
5. $R_1 := R_1 + R_3$ and $R_2 := R_2 + 3R_3$

**Correct:** 5
**Explain:** Row 3 has a $-3$ in column 3. For row 1: add row 3, since $3 + (-3) = 0.$ For row 2: add $3$ times row 3, since $9 + 3(-3) = 0.$ Check: $1 + 1 = 2$ and $2 + 3(1) = 5.$

---

## Check: Battle Royale

? Consider the system of linear equations

$$
\left\{
\begin{array}{l}
x - 2y = 6 \\
5x - 5y = 15
\end{array}
\right.
$$

Use the standard method of Gaussian elimination to reduce the augmented matrix $M$ of the system to row echelon form, and then solve the linear system.

1. $M \sim \left[\begin{array}{cc|c} 1 & 2 & 6 \\ 0 & 1 & 3 \end{array}\right],$ $x = 0$ and $y = -3$
2. $M \sim \left[\begin{array}{cc|c} 1 & 1 & 3 \\ 0 & 1 & -2 \end{array}\right],$ $x = 0$ and $y = -3$
3. $M \sim \left[\begin{array}{cc|c} 1 & -1 & 5 \\ 0 & 1 & -3 \end{array}\right],$ $x = 0$ and $y = -3$
4. $M \sim \left[\begin{array}{cc|c} 1 & 5 & 6 \\ 0 & 1 & -4 \end{array}\right],$ $x = 0$ and $y = -3$
5. $M \sim \left[\begin{array}{cc|c} 1 & -2 & 6 \\ 0 & 1 & -3 \end{array}\right],$ $x = 0$ and $y = -3$

**Correct:** 5
**Explain:** $R_2 := R_2 - 5R_1$ gives $(5 - 5, -5 + 10, 15 - 30) = (0, 5 \mid -15).$ Then $R_2 := \frac{1}{5}R_2$ gives $(0, 1 \mid -3).$ So $y = -3,$ and $x - 2(-3) = 6$ gives $x = 0.$

---

## Check: Battle Royale

? Consider the system of linear equations

$$
\begin{cases}
x + 3y = 1 \\
2x + 6y = 3.
\end{cases}
$$

Use the standard method of Gaussian elimination to reduce the augmented matrix $M$ of the system to row echelon form, and then find the general solution of the linear system.

1. $\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} 1 - 3y \\ y \end{bmatrix}, \quad y \in (-\infty,\infty)$
2. $\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} -1 + 3y \\ y \end{bmatrix}, \quad y \in (-\infty,\infty)$
3. $\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} -1 - 3y \\ y \end{bmatrix}, \quad y \in (-\infty,\infty)$
4. No solution
5. $\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} 1 + 3y \\ y \end{bmatrix}, \quad y \in (-\infty,\infty)$

**Correct:** 4
**Explain:** $R_2 := R_2 - 2R_1$ gives $(0, 0 \mid 1),$ i.e. $0 = 1,$ which is false. The lines are parallel, so the system has no solution.

---

## Wrap-Up

You now have the full toolkit:

- A system of linear equations can be encoded as an **augmented matrix**: coefficients on the left, constants on the right.
- **Leading entries** are the first nonzero entries of the rows, and a matrix is in **row echelon form** when leading entries move right as you go down and zero rows sit at the bottom.
- When the augmented matrix is in row echelon form, **back substitution** solves the system.
- **Elementary row operations** (swap, scale, add a multiple) preserve the solution set, while **column operations** generally do not.
- **Gaussian elimination** uses row operations to reduce the augmented matrix to row echelon form.
- A row $(0 \ 0 \mid c)$ with $c \neq 0$ signals **no solution**; a zero row signals a **free variable** and infinitely many solutions.

Keep practicing: the more fluent you are with these operations, the easier every later linear algebra topic will be.

---

## Check: Final

? What is the augmented matrix for the following system of linear equations?

$$
\begin{cases}
x + y = 3 \\
2x - y = 0
\end{cases}
$$

1. $\left[\begin{array}{cc|c} 1 & 1 & 3 \\ 2 & -1 & 0 \end{array}\right]$
2. $\left[\begin{array}{cc|c} 1 & 1 & 3 \\ 2 & 1 & 0 \end{array}\right]$
3. $\begin{bmatrix} 1 & 1 \\ 2 & -1 \end{bmatrix}$
4. $\left[\begin{array}{cc|c} 1 & 1 & 0 \\ 2 & -1 & 3 \end{array}\right]$
5. $\left[\begin{array}{cc|c} 1 & 1 & 3 \\ -1 & 2 & 0 \end{array}\right]$

**Correct:** 1
**Explain:** Take the coefficients of $x$ and $y$ in order and append the right-hand side: row 1 is $(1, 1 \mid 3)$ and row 2 is $(2, -1 \mid 0).$ Option 3 is only the coefficient matrix, and option 4 swaps the coefficients and constants.

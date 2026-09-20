## Welcome

We can use matrices to solve systems of linear equations. The bridge between a system and matrix methods is the **augmented matrix**.

In this first lesson of a two-part series, you will learn to:

- build the **coefficient matrix** and the **augmented matrix** of a linear system,
- read a system back out of an augmented matrix,
- identify **leading entries** and recognize **row echelon form**,
- make room for zeros to reach row echelon form,
- solve systems by **back substitution**.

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

## Wrap-Up

You now have the first half of the toolkit:

- A system of linear equations can be encoded as an **augmented matrix**: coefficients on the left, constants on the right.
- **Leading entries** are the first nonzero entries of the rows, and a matrix is in **row echelon form** when leading entries move right as you go down and zero rows sit at the bottom.
- When the augmented matrix is in row echelon form, **back substitution** solves the system.

Next up: **elementary row operations** and **Gaussian elimination**, which let you reduce any augmented matrix to row echelon form.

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

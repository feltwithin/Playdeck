# EA3 - Determinants

1. Cramer's rule: building $D_x$ and $D_y$
2. Cramer's rule as a quotient
3. Finding a parameter with Cramer's rule
4. Minors
---
# Question 1.1

? Consider the system of linear equations

$$
\begin{cases}
-6x+8y=-46 \\
6x+5y=20.
\end{cases}
$$

According to Cramer's rule, the unknown $y$ can be written as $y= \dfrac{D_y}{\begin{vmatrix} -6 & 8 \\ 6 & 5 \end{vmatrix}}$, where $D_y$ is a determinant. Using Cramer's rule, write $D_y$ for this system as a matrix.

Enter the matrix whose determinant is $D_y$.

**Answer:** $\begin{pmatrix} -6 & -46 \\ 6 & 20 \end{pmatrix}$

**Explain:** We are given the system

$$
\begin{cases}
-6x+8y={\color{blue}-46} \\
6x+5y={\color{blue}20}.
\end{cases}
$$

The determinant of the coefficient matrix is

$$
\begin{align*}
D &=\begin{vmatrix}
-6 & 8 \\
6 & 5
\end{vmatrix}.
\end{align*}
$$

Now, to construct $D_y$, we replace the second column of the coefficient matrix by the right-hand side column of the given system:

$$
\begin{align*}
D_{y} &=\begin{vmatrix}
-6 & {\color{blue}-46} \\
6 & {\color{blue}20}
\end{vmatrix}.
\end{align*}
$$
---
# Question 1.2

? Consider the system of linear equations $7x-2y=10$ and $-2x+y=8$. By Cramer's rule, $D_x$ is the determinant obtained by replacing the first column of the coefficient matrix $\begin{pmatrix}7 & -2 \\ -2 & 1\end{pmatrix}$ with the right-hand side constants. Write $D_x$ as a matrix.

Enter the matrix whose determinant is $D_x$.

**Answer:** $\begin{pmatrix}10 & -2 \\ 8 & 1\end{pmatrix}$

**Explain:** We are given the system

$$
\begin{cases}
7x-2y={\color{blue}10} \\
-2x+y={\color{blue}8}.
\end{cases}
$$

The determinant of the coefficient matrix is

$$
\begin{align*}
D &=\begin{vmatrix}
7 & -2 \\
-2 & 1
\end{vmatrix}.
\end{align*}
$$

Now, to construct $D_x$, we replace the first column of the coefficient matrix by the right-hand side column of the given system:

$$
\begin{align*}
D_{x} &=\begin{vmatrix}
{\color{blue}10} & -2 \\
{\color{blue}8} & 1
\end{vmatrix}.
\end{align*}
$$
---
# Back · Section 2

Cramer's rule as a quotient
---
# Question 2.1

? Consider the system of equations

$$
\begin{cases}
x-3y=2 \\
x+5y=10.
\end{cases}
$$

According to Cramer's rule, $x=$

1. $\dfrac{\begin{vmatrix} 2 & -3 \\ 15 & 1 \end{vmatrix}}{\begin{vmatrix} 1 & -3 \\ 1 & 5 \end{vmatrix}}$
2. $\dfrac{\begin{vmatrix} 1 & -3 \\ 1 & 5 \end{vmatrix}}{\begin{vmatrix} 1 & -3 \\ 10 & 5 \end{vmatrix}}$
3. $\dfrac{\begin{vmatrix} 2 & -3 \\ 10 & 5 \end{vmatrix}}{\begin{vmatrix} 1 & -3 \\ 1 & 5 \end{vmatrix}}$ {correct}
4. $\dfrac{\begin{vmatrix} 2 & -3 \\ 10 & 5 \end{vmatrix}}{\begin{vmatrix} -1 & -3 \\ -1 & -5 \end{vmatrix}}$
5. $\dfrac{\begin{vmatrix} 3 & -2 \\ 10 & 5 \end{vmatrix}}{\begin{vmatrix} 1 & -3 \\ 1 & 5 \end{vmatrix}}$

**Explain:** We are given the system

$$
\begin{cases}
x-3y={\color{blue}2} \\
x+5y={\color{blue}10}.
\end{cases}
$$

The determinant of the coefficient matrix is

$$
\begin{align*}
D &=\begin{vmatrix}
1 & -3 \\
1 & 5
\end{vmatrix}.
\end{align*}
$$

Now, to construct $D_x$, we replace the first column of the coefficient matrix by the right-hand side column of the given system:

$$
\begin{align*}
D_x &= \begin{vmatrix}
{\color{blue}2} & -3 \\
{\color{blue}10} & 5
\end{vmatrix}.
\end{align*}
$$

Finally, according to Cramer's rule, we have

$$
\begin{align*}
x &= \dfrac{D_x}{D}=\dfrac{\begin{vmatrix}
2 & -3 \\
10 & 5
\end{vmatrix}}{\begin{vmatrix}
1 & -3 \\
1 & 5
\end{vmatrix}}.
\end{align*}
$$
---
# Question 2.2

? Consider the system of equations

$$
\begin{cases}
3x+5y=15 \\
2x-3y=-9.
\end{cases}
$$

According to Cramer's rule, $y=$

1. $\dfrac{\begin{vmatrix} 3 & 15 \\ 2 & 9 \end{vmatrix}}{\begin{vmatrix} 5 & 3 \\ 3 & -2 \end{vmatrix}}$
2. $\dfrac{\begin{vmatrix} 3 & 15 \\ -2 & -9 \end{vmatrix}}{\begin{vmatrix} 3 & -5 \\ 2 & -3 \end{vmatrix}}$
3. $\dfrac{\begin{vmatrix} 3 & 15 \\ 2 & -9 \end{vmatrix}}{\begin{vmatrix} 3 & 5 \\ 2 & -3 \end{vmatrix}}$ {correct}
4. $\dfrac{\begin{vmatrix} 3 & 5 \\ 2 & -3 \end{vmatrix}}{\begin{vmatrix} 3 & 15 \\ 2 & -9 \end{vmatrix}}$
5. $\dfrac{\begin{vmatrix} 3 & 15 \\ 2 & 19 \end{vmatrix}}{\begin{vmatrix} 3 & 5 \\ 2 & 3 \end{vmatrix}}$

**Explain:** We are given the system

$$
\begin{cases}
3x+5y={\color{blue}15} \\
2x-3y={\color{blue}-9}.
\end{cases}
$$

The determinant of the coefficient matrix is

$$
\begin{align*}
D &=\begin{vmatrix} 3 & 5 \\ 2 & -3 \end{vmatrix}.
\end{align*}
$$

Now, to construct $D_y$, we replace the second column of the coefficient matrix by the right-hand side column of the given system:

$$
\begin{align*}
D_y &= \begin{vmatrix} 3 & {\color{blue}15} \\ 2 & {\color{blue}-9} \end{vmatrix}.
\end{align*}
$$

Finally, according to Cramer's rule, we have

$$
\begin{align*}
y &= \dfrac{D_y}{D} = \dfrac{\begin{vmatrix} 3 & 15 \\ 2 & -9 \end{vmatrix}}{\begin{vmatrix} 3 & 5 \\ 2 & -3 \end{vmatrix}}.
\end{align*}
$$
---
# Back · Section 3

Finding a parameter with Cramer's rule
---
# Question 3.1

? Let $\langle x,3 \rangle$ be the solution of the system of equations below.

$$
\begin{cases}
2x+3y=10 \\
kx-4y=12.
\end{cases}
$$

Which of the following equations could be solved to find the value of $k?$

- **I.** $3 \begin{vmatrix} 2 & 3 \\ k & -4 \end{vmatrix} = \begin{vmatrix} 2 & 10 \\ k & 12 \end{vmatrix}$
- **II.** $\begin{vmatrix} 2 & 3 \\ k & -4 \end{vmatrix} = \begin{vmatrix} 2 & 10 \\ k & 12 \end{vmatrix}$
- **III.** $\begin{vmatrix} 2 & 3 \\ k & -4 \end{vmatrix} = 3 \begin{vmatrix} 2 & 10 \\ k & 12 \end{vmatrix}$

1. II and III only
2. I only {correct}
3. I and II only
4. III only
5. II only

**Explain:** The determinant of the coefficient matrix is

$$
\begin{align*}
D &=\begin{vmatrix}
2 & 3 \\
k & -4
\end{vmatrix}.
\end{align*}
$$

According to Cramer's rule, the value of $y$ is given by $y=\dfrac{D_y}{D},$ where

$$
\begin{align*}
D_{y} &=\begin{vmatrix}
2 & 10 \\
k & 12
\end{vmatrix}.
\end{align*}
$$

Therefore:

$$
\begin{align*}
y &= \dfrac{D_y}{D} \\[5pt]
3 &= \dfrac{\begin{vmatrix} 2 & 10 \\ k & 12 \end{vmatrix}}{\begin{vmatrix} 2 & 3 \\ k & -4 \end{vmatrix}} \\[5pt]
3 \begin{vmatrix} 2 & 3 \\ k & -4 \end{vmatrix} &= \begin{vmatrix} 2 & 10 \\ k & 12 \end{vmatrix}
\end{align*}
$$

So, the correct answer is "I only".
---
# Question 3.2

? Let $\langle x,-3 \rangle$ be the solution of the system of equations below.

$$
\begin{cases}
5x-y=k \\
-2x+4y=-12.
\end{cases}
$$

Which of the following equations could be solved to find the value of $k?$

- **I.** $\begin{vmatrix} 5 & k \\ -2 & -12 \end{vmatrix} = -6$
- **II.** $\begin{vmatrix} 5 & k \\ -2 & -12 \end{vmatrix} = -54$
- **III.** $\begin{vmatrix} 5 & k \\ -2 & -12 \end{vmatrix} = 18$

1. I and II only
2. I only
3. II only {correct}
4. III only
5. II and III only

**Explain:** The determinant of the coefficient matrix is

$$
\begin{align*}
D &= \begin{vmatrix}
5 & -1 \\
-2 & 4
\end{vmatrix} \\[5pt]
&= 20 - 2 \\[5pt]
&= 18.
\end{align*}
$$

According to Cramer's rule, the value of $y$ is given by $y=\dfrac{D_y}{D},$ where

$$
\begin{align*}
D_y &= \begin{vmatrix}
5 & k \\
-2 & -12
\end{vmatrix}.
\end{align*}
$$

Therefore:

$$
\begin{align*}
y &= \dfrac{D_y}{D} \\[5pt]
-3 &= \dfrac{\begin{vmatrix} 5 & k \\ -2 & -12 \end{vmatrix}}{18} \\[5pt]
\begin{vmatrix} 5 & k \\ -2 & -12 \end{vmatrix} &= -54
\end{align*}
$$

So, the correct answer is "II only".
---
# Back · Section 4

Minors
---
# Question 4.1

? Calculate the minor of the entry $y_{13}$ in the matrix $Y = \left[\begin{array}{ccc} 15 & 8 & 9 \\ 7 & 1 & 2 \\ 0 & -1 & 2 \end{array}\right]$.

Enter the minor of $y_{13}$.

**Answer:** $-7$

**Explain:** The minor of $y_{13} = 9$ (first row, third column) is the determinant of the remaining entries when the row and column containing $9$ are removed:

$$
Y = \left\lbrack \matrix{
{\color{gray}\ast} & {\color{gray}\ast} & \bbox[lightgray, 2pt]{\color{gray}9} \\
7 & 1 & {\color{gray}\ast} \\
0 & -1 & {\color{gray}\ast}
} \right\rbrack
$$

So, the minor of $y_{13}=9$ is

$$
\begin{align*}
\begin{vmatrix}
7 & 1 \\
0 & -1
\end{vmatrix}
&= 7 \cdot (-1) - 1 \cdot 0 \\[5pt]
&= -7 - 0 \\[5pt]
&= -7.
\end{align*}
$$

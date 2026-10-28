# EA5 - Midterm Basics Review

5. Linear independence in abstract vector spaces
6. Finding a basis of a span
7. Finding a basis of the column space
8. Finding a basis of the null space
9. Bases in abstract vector spaces
---
# Back · Section 5 · Worked example 1

Linear independence in abstract vector spaces: worked example 1

Finding the Coefficients That Show Linear Dependence Among Polynomial Vectors
---
# Question 5.1.1

? Consider the set $\big\{ p_1(t), p_2(t) \big\}$ of polynomials from $\mathbb{R}[t],$ where

$$
p_1(t)=1-t+t^2, \qquad
p_2(t)=2-3t.
$$

If the set is linearly dependent, find the value of $\dfrac{x_1}{x_2}$ from a non-zero solution of $x_1 \cdot p_1(t)+x_2 \cdot p_2(t)=0.$

1. $1$
2. $4$
3. The set is linearly independent {correct}
4. $-2$
5. $-\dfrac{3}{2}$

**Explain:** If the set is linearly dependent, then there exist $x_1, x_2$ not both zero such that

$$
x_1p_1(t)+x_2p_2(t)=0.
$$

Otherwise, if $x_1 = x_2 = 0$ is the only solution, the set is linearly independent.

Substituting the given expressions for $p_1(t)$ and $p_2(t)$ into the above equation, we obtain

$$
\begin{align*}
x_1(1-t+t^2)+x_2(2-3t) &= 0 \\[5pt]
(x_1+2x_2)+(-x_1-3x_2)t+x_1t^2 &= 0.
\end{align*}
$$

The final equation is true for every $t$ if and only if

$$
\begin{cases}
x_1+2x_2 = 0 \\
-x_1-3x_2 = 0 \\
x_1 = 0.
\end{cases}
$$

The third equation gives $x_1=0.$ Substituting this into the first equation, we get $2x_2=0,$ so $x_2=0.$

Since $x_1=x_2=0$ is the only solution, the set $\big\{ p_1(t), p_2(t) \big\}$ is linearly independent.
---
# Question 5.1.2

? Consider the set $\big\{ p_1(t), p_2(t) \big\}$ of polynomials from $\mathbb{R}[t],$ where

$$
p_1(t)=2t - 4t^2, \qquad
p_2(t)=3t-6t^2.
$$

If the set is linearly dependent, find the value of $\dfrac{x_2}{x_1}$ from a non-zero solution of $x_1 \cdot p_1(t)+x_2 \cdot p_2(t)=0.$

1. $-\dfrac{2}{3}$ {correct}
2. $\dfrac{3}{2}$
3. $\dfrac{1}{3}$
4. The set is linearly independent
5. $-1$

**Explain:** If the set is linearly dependent, then there exist $x_1, x_2$ not both zero such that

$$
x_1p_1(t)+x_2p_2(t)=0.
$$

Otherwise, if $x_1 = x_2 = 0$ is the only solution, the set is linearly independent.

Substituting the given expressions for $p_1(t)$ and $p_2(t)$ into the above equation, we obtain

$$
\begin{align*}
x_1(2t-4t^2)+x_2(3t-6t^2) &= 0 \\[5pt]
(2x_1+3x_2)t+(-4x_1-6x_2)t^2 &= 0.
\end{align*}
$$

The final equation is true for every $t$ if and only if

$$
\begin{cases}
2x_1+3x_2 = 0 \\
-4x_1-6x_2 = 0.
\end{cases}
$$

Now, we consider the corresponding augmented matrix and reduce it to row echelon form using Gaussian elimination:

$$
\begin{align*}
M &= \left[\begin{array}{cc|c} 2 & 3 & 0 \\ -4 & -6 & 0 \end{array}\right] & R_2 &:= R_2+2R_1 \\[5pt]
&\sim \left[\begin{array}{cc|c} 2 & 3 & 0 \\ 0 & 0 & 0 \end{array}\right].
\end{align*}
$$

The only pivot column is the $1$st. Hence, $x_2$ is a free variable, and the system is now $2x_1+3x_2=0,$ which gives $x_1=-\dfrac{3}{2}x_2.$ Therefore, the general solution is

$$
\begin{bmatrix} x_1 \\ x_2 \end{bmatrix} = \begin{bmatrix} -\dfrac{3}{2}x_2 \\ x_2 \end{bmatrix}, \qquad x_2 \in \mathbb{R}.
$$

Finally, for any $x_2 \neq 0,$ we obtain

$$
\dfrac{x_2}{x_1}=\dfrac{x_2}{\left(-\dfrac{3}{2}x_2\right)}=-\dfrac{2}{3}.
$$
---
# Question 5.1.3

? Consider $\{p_1(t),p_2(t)\}\subset\mathbb R[t],$ where $p_1(t)=3-6t+9t^2$ and $p_2(t)=-1+2t-3t^2.$ If the set is linearly dependent, find $\dfrac{x_1}{x_2}$ from a non-zero solution of $x_1p_1(t)+x_2p_2(t)=0.$

1. $-3$
2. $\dfrac{1}{3}$ {correct}
3. $3$
4. $-\dfrac{1}{3}$
5. The set is linearly independent

**Explain:** If the set is linearly dependent, then there exist $x_1, x_2$ not both zero such that

$$
x_1p_1(t)+x_2p_2(t)=0.
$$

Otherwise, if $x_1 = x_2 = 0$ is the only solution, the set is linearly independent.

Substituting the given expressions for $p_1(t)$ and $p_2(t)$ into the above equation, we obtain

$$
\begin{align*}
x_1(3-6t+9t^2)+x_2(-1+2t-3t^2) &= 0 \\[5pt]
(3x_1-x_2)+(-6x_1+2x_2)t+(9x_1-3x_2)t^2 &= 0.
\end{align*}
$$

The final equation is true for every $t$ if and only if

$$
\begin{cases}
3x_1-x_2 = 0 \\
-6x_1+2x_2 = 0 \\
9x_1-3x_2 = 0.
\end{cases}
$$

Now, we consider the corresponding augmented matrix and reduce it to row echelon form using Gaussian elimination:

$$
\begin{align*}
M &= \left[\begin{array}{cc|c} 3 & -1 & 0 \\ -6 & 2 & 0 \\ 9 & -3 & 0 \end{array}\right] & \begin{array}{l} R_2 := R_2+2R_1 \\ R_3 := R_3+(-3)R_1 \end{array} \\[5pt]
&\sim \left[\begin{array}{cc|c} 3 & -1 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{array}\right].
\end{align*}
$$

The only pivot column is the $1$st. Hence, $x_2$ is a free variable, and the system is now $3x_1-x_2=0,$ which gives $x_1=\dfrac{1}{3}x_2.$ Therefore, the general solution is

$$
\begin{bmatrix} x_1 \\ x_2 \end{bmatrix} = \begin{bmatrix} \dfrac{1}{3}x_2 \\ x_2 \end{bmatrix}, \qquad x_2 \in \mathbb{R}.
$$

Finally, for any $x_2 \neq 0,$ we obtain

$$
\dfrac{x_1}{x_2}=\dfrac{\left(\dfrac{1}{3}x_2\right)}{x_2}=\dfrac{1}{3}.
$$
---
# Question 5.1.4

? Consider $\{p_1(t),p_2(t)\}\subset\mathbb R[t],$ where $p_1(t)=1+t$ and $p_2(t)=1-t.$ If the set is linearly dependent, find $\dfrac{x_1}{x_2}$ from a non-zero solution of $x_1p_1(t)+x_2p_2(t)=0.$

1. $-1$
2. $1$
3. The set is linearly independent {correct}
4. $2$
5. $0$

**Explain:** If the set is linearly dependent, then there exist $x_1, x_2$ not both zero such that

$$
x_1p_1(t)+x_2p_2(t)=0.
$$

Otherwise, if $x_1 = x_2 = 0$ is the only solution, the set is linearly independent.

Substituting the given expressions for $p_1(t)$ and $p_2(t)$ into the above equation, we obtain

$$
\begin{align*}
x_1(1+t)+x_2(1-t) &= 0 \\[5pt]
(x_1+x_2)+(x_1-x_2)t &= 0.
\end{align*}
$$

The final equation is true for every $t$ if and only if

$$
\begin{cases}
x_1+x_2 = 0 \\
x_1-x_2 = 0.
\end{cases}
$$

Now, we consider the corresponding augmented matrix and reduce it to row echelon form using Gaussian elimination:

$$
\begin{align*}
M &= \left[\begin{array}{cc|c} 1 & 1 & 0 \\ 1 & -1 & 0 \end{array}\right] & R_2 &:= R_2+(-1)R_1 \\[5pt]
&\sim \left[\begin{array}{cc|c} 1 & 1 & 0 \\ 0 & -2 & 0 \end{array}\right].
\end{align*}
$$

The pivot columns are the $1$st and $2$nd, so there are no free variables. The second row gives $-2x_2=0,$ so $x_2=0,$ and then the first row gives $x_1=0.$

Since $x_1=x_2=0$ is the only solution, the set $\big\{ p_1(t), p_2(t) \big\}$ is linearly independent.
---
# Back · Section 5 · Worked example 2

Linear independence in abstract vector spaces: worked example 2

Finding the Coefficients That Show Linear Dependence Among Matrix Vectors
---
# Question 5.2.1

? Consider the set of matrices $\big\{A, B \big\},$ where

$$
A= \begin{bmatrix} 2 & 5 \\ -1 & 10 \end{bmatrix}, \qquad
B= \begin{bmatrix} -4 & 6 \\ 2 & -12 \end{bmatrix}.
$$

If the set is linearly dependent, find the value of $\dfrac{x_1}{x_2}$ from a non-zero solution of $x_1A+x_2B=O,$ where $O$ is the $2 \times 2$ zero-matrix.

1. The set is linearly independent {correct}
2. $\dfrac{5}{2}$
3. $1$
4. $-2$
5. $\dfrac{5}{4}$

**Explain:** If the set is linearly dependent, then there exist $x_1,x_2$ not both zero such that

$$
x_1A+x_2B=O.
$$

Otherwise, if $x_1 = x_2 = 0$ is the only solution, the set is linearly independent.

Substituting the matrices $A$ and $B$ into the above equation, we obtain

$$
\begin{align*}
x_1 \begin{bmatrix} 2 & 5 \\ -1 & 10 \end{bmatrix}+x_2 \begin{bmatrix} -4 & 6 \\ 2 & -12 \end{bmatrix} &= \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix} \\[5pt]
\begin{bmatrix} 2x_1-4x_2 & 5x_1+6x_2 \\ -x_1+2x_2 & 10x_1-12x_2 \end{bmatrix} &= \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}.
\end{align*}
$$

Equating the corresponding entries, we obtain the following system of equations:

$$
\begin{cases}
2x_1-4x_2=0 \\
5x_1+6x_2=0 \\
-x_1+2x_2=0 \\
10x_1-12x_2=0.
\end{cases}
$$

Now, we consider the corresponding augmented matrix and reduce it to row echelon form using Gaussian elimination:

$$
\begin{align*}
M &= \left[\begin{array}{cc|c} 2 & -4 & 0 \\ 5 & 6 & 0 \\ -1 & 2 & 0 \\ 10 & -12 & 0 \end{array}\right] & R_1 &:= \dfrac{1}{2}R_1 \\[5pt]
&\sim \left[\begin{array}{cc|c} 1 & -2 & 0 \\ 5 & 6 & 0 \\ -1 & 2 & 0 \\ 10 & -12 & 0 \end{array}\right] & \begin{array}{l} R_2 := R_2+(-5)R_1 \\ R_3 := R_3+R_1 \\ R_4 := R_4+(-10)R_1 \end{array} \\[5pt]
&\sim \left[\begin{array}{cc|c} 1 & -2 & 0 \\ 0 & 16 & 0 \\ 0 & 0 & 0 \\ 0 & 8 & 0 \end{array}\right] & R_4 &:= R_4+\left(-\dfrac{1}{2}\right)R_2 \\[5pt]
&\sim \left[\begin{array}{cc|c} 1 & -2 & 0 \\ 0 & 16 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{array}\right].
\end{align*}
$$

The pivot columns are the $1$st and $2$nd columns. Therefore, we get the system

$$
\begin{cases}
x_1-2x_2=0 \\
16x_2=0,
\end{cases}
$$

which has only the zero solution $x_1=x_2=0.$

Consequently, $\big\{A, B \big\}$ is linearly independent.
---
# Question 5.2.2

? Consider the set of matrices $\big\{A, B \big\},$ where

$$
A= \begin{bmatrix}
16 & 4 \\
8 & -12
\end{bmatrix}, \qquad
B= \begin{bmatrix}
12 & 3 \\
6 & -9
\end{bmatrix}.
$$

If the set is linearly dependent, find the value of $\dfrac{x_1}{x_2}$ from a non-zero solution of $x_1A+x_2B=O,$ where $O$ is the $2 \times 2$ zero-matrix.

1. The set is linearly independent
2. $-\dfrac{3}{4}$ {correct}
3. $-4$
4. $\dfrac{3}{2}$
5. $-\dfrac{2}{3}$

**Explain:** If the set is linearly dependent, then there exist $x_1,x_2$ not both zero such that

$$
x_1A+x_2B=O.
$$

Otherwise, if $x_1 = x_2 = 0$ is the only solution, the set is linearly independent.

Substituting the matrices $A$ and $B$ into the above equation, we obtain

$$
\begin{align*}
x_1 \begin{bmatrix} 16 & 4 \\ 8 & -12 \end{bmatrix}+x_2 \begin{bmatrix} 12 & 3 \\ 6 & -9 \end{bmatrix} &= \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix} \\[5pt]
\begin{bmatrix} 16x_1+12x_2 & 4x_1+3x_2 \\ 8x_1+6x_2 & -12x_1-9x_2 \end{bmatrix} &= \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}.
\end{align*}
$$

Equating the corresponding entries, we obtain the following system of equations:

$$
\begin{cases}
16x_1+12x_2=0 \\
4x_1+3x_2=0 \\
8x_1+6x_2=0 \\
-12x_1-9x_2=0.
\end{cases}
$$

Now, we consider the corresponding augmented matrix and reduce it to row echelon form using Gaussian elimination:

$$
\begin{align*}
M &= \left[\begin{array}{cc|c} 16 & 12 & 0 \\ 4 & 3 & 0 \\ 8 & 6 & 0 \\ -12 & -9 & 0 \end{array}\right] & R_1 &:= \dfrac{1}{4}R_1 \\[5pt]
&\sim \left[\begin{array}{cc|c} 4 & 3 & 0 \\ 4 & 3 & 0 \\ 8 & 6 & 0 \\ -12 & -9 & 0 \end{array}\right] & \begin{array}{l} R_2 := R_2+(-1)R_1 \\ R_3 := R_3+(-2)R_1 \\ R_4 := R_4+3R_1 \end{array} \\[5pt]
&\sim \left[\begin{array}{cc|c} 4 & 3 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{array}\right].
\end{align*}
$$

The only pivot column is the $1$st. Hence, $x_2$ is a free variable, and the system is now $4x_1+3x_2=0,$ which gives $x_1=-\dfrac{3}{4}x_2.$ Therefore, the general solution is

$$
\begin{bmatrix} x_1 \\ x_2 \end{bmatrix} = \begin{bmatrix} -\dfrac{3}{4}x_2 \\ x_2 \end{bmatrix}, \qquad x_2 \in \mathbb{R}.
$$

Finally, for any $x_2 \neq 0,$ we obtain

$$
\dfrac{x_1}{x_2}=\dfrac{\left(-\dfrac{3}{4}x_2\right)}{x_2}=-\dfrac{3}{4}.
$$
---
# Question 5.2.3

? Consider $\{A,B\}$ with $A=\begin{bmatrix} 1 & -2 \\ 0 & 3 \end{bmatrix}$ and $B=\begin{bmatrix} -3 & 6 \\ 0 & -9 \end{bmatrix}.$ If the set is linearly dependent, find $\dfrac{x_1}{x_2}$ from a non-zero solution of $x_1A+x_2B=O.$

1. $-3$
2. $\dfrac{1}{3}$
3. The set is linearly independent
4. $3$ {correct}
5. $-\dfrac{1}{3}$

**Explain:** If the set is linearly dependent, then there exist $x_1,x_2$ not both zero such that

$$
x_1A+x_2B=O.
$$

Otherwise, if $x_1 = x_2 = 0$ is the only solution, the set is linearly independent.

Substituting the matrices $A$ and $B$ into the above equation, we obtain

$$
\begin{align*}
x_1 \begin{bmatrix} 1 & -2 \\ 0 & 3 \end{bmatrix}+x_2 \begin{bmatrix} -3 & 6 \\ 0 & -9 \end{bmatrix} &= \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix} \\[5pt]
\begin{bmatrix} x_1-3x_2 & -2x_1+6x_2 \\ 0 & 3x_1-9x_2 \end{bmatrix} &= \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}.
\end{align*}
$$

Equating the corresponding entries (the bottom-left entries give $0=0$), we obtain the following system of equations:

$$
\begin{cases}
x_1-3x_2=0 \\
-2x_1+6x_2=0 \\
3x_1-9x_2=0.
\end{cases}
$$

Now, we consider the corresponding augmented matrix and reduce it to row echelon form using Gaussian elimination:

$$
\begin{align*}
M &= \left[\begin{array}{cc|c} 1 & -3 & 0 \\ -2 & 6 & 0 \\ 3 & -9 & 0 \end{array}\right] & \begin{array}{l} R_2 := R_2+2R_1 \\ R_3 := R_3+(-3)R_1 \end{array} \\[5pt]
&\sim \left[\begin{array}{cc|c} 1 & -3 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{array}\right].
\end{align*}
$$

The only pivot column is the $1$st. Hence, $x_2$ is a free variable, and the system is now $x_1-3x_2=0,$ which gives $x_1=3x_2.$ Therefore, the general solution is

$$
\begin{bmatrix} x_1 \\ x_2 \end{bmatrix} = \begin{bmatrix} 3x_2 \\ x_2 \end{bmatrix}, \qquad x_2 \in \mathbb{R}.
$$

Finally, for any $x_2 \neq 0,$ we obtain

$$
\dfrac{x_1}{x_2}=\dfrac{3x_2}{x_2}=3.
$$
---
# Question 5.2.4

? Consider $\{A,B\}$ with $A=\begin{bmatrix} 1 & 0 \\ 2 & 1 \end{bmatrix}$ and $B=\begin{bmatrix} 2 & 0 \\ 4 & 3 \end{bmatrix}.$ If the set is linearly dependent, find $\dfrac{x_1}{x_2}$ from a non-zero solution of $x_1A+x_2B=O.$

1. $-2$
2. The set is linearly independent {correct}
3. $-\dfrac12$
4. $2$
5. $-3$

**Explain:** If the set is linearly dependent, then there exist $x_1,x_2$ not both zero such that

$$
x_1A+x_2B=O.
$$

Otherwise, if $x_1 = x_2 = 0$ is the only solution, the set is linearly independent.

Substituting the matrices $A$ and $B$ into the above equation, we obtain

$$
\begin{align*}
x_1 \begin{bmatrix} 1 & 0 \\ 2 & 1 \end{bmatrix}+x_2 \begin{bmatrix} 2 & 0 \\ 4 & 3 \end{bmatrix} &= \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix} \\[5pt]
\begin{bmatrix} x_1+2x_2 & 0 \\ 2x_1+4x_2 & x_1+3x_2 \end{bmatrix} &= \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}.
\end{align*}
$$

Equating the corresponding entries (the top-right entries give $0=0$), we obtain the following system of equations:

$$
\begin{cases}
x_1+2x_2=0 \\
2x_1+4x_2=0 \\
x_1+3x_2=0.
\end{cases}
$$

Now, we consider the corresponding augmented matrix and reduce it to row echelon form using Gaussian elimination:

$$
\begin{align*}
M &= \left[\begin{array}{cc|c} 1 & 2 & 0 \\ 2 & 4 & 0 \\ 1 & 3 & 0 \end{array}\right] & \begin{array}{l} R_2 := R_2+(-2)R_1 \\ R_3 := R_3+(-1)R_1 \end{array} \\[5pt]
&\sim \left[\begin{array}{cc|c} 1 & 2 & 0 \\ 0 & 0 & 0 \\ 0 & 1 & 0 \end{array}\right].
\end{align*}
$$

The pivot columns are the $1$st and $2$nd columns. Therefore, we get the system

$$
\begin{cases}
x_1+2x_2= 0 \\
x_2=0,
\end{cases}
$$

which has only the zero solution $x_1=x_2=0.$

Consequently, $\big\{A, B \big\}$ is linearly independent.
---
# Back · Section 5 · Worked example 3

Linear independence in abstract vector spaces: worked example 3

Determining if a Given Set Is Linearly Independent Given Information on Its Elements
---
# Question 5.3.1

? Consider a vector space $V$ and vectors $\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3, \mathbf{v}_4 \in V.$ Given that $\{ \mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3\}$ is linearly independent and $\mathbf{v}_4 =3\mathbf{v}_1-2\mathbf{v}_2+5 \mathbf{v}_3,$ which of the following statements are true?

-   **I.** $\mathbf{v}_2$ is a linear combination of $\mathbf{v}_1,$ $\mathbf{v}_3,$ and $\mathbf{v}_4$
-   **II.** $x_1\mathbf{v}_1+x_2\mathbf{v}_2+x_3\mathbf{v}_3+x_4\mathbf{v}_4=\mathbf{0}$ has only zero solution $x_1=x_2=x_3=x_4=0$
-   **III.** $\{ \mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3,\mathbf{v}_4\}$ is a linearly independent set

1. II and III only
2. I and II only
3. I and III only
4. II only
5. I only {correct}

**Explain:** Let's examine each of the given statements in turn.

**Statement I is true.** Starting from the given relation, we can solve for $\mathbf{v}_2:$

$$
\begin{align*}
\mathbf{v}_4 &= 3\mathbf{v}_1-2\mathbf{v}_2+5\mathbf{v}_3 \\[5pt]
2\mathbf{v}_2 &= 3\mathbf{v}_1+5\mathbf{v}_3-\mathbf{v}_4 \\[5pt]
\mathbf{v}_2 &= \dfrac{3}{2}\mathbf{v}_1+\dfrac{5}{2}\mathbf{v}_3-\dfrac{1}{2}\mathbf{v}_4.
\end{align*}
$$

So $\mathbf{v}_2$ is a linear combination of $\mathbf{v}_1,$ $\mathbf{v}_3,$ and $\mathbf{v}_4.$

**Statement II is false.** Moving $\mathbf{v}_4$ to the other side of the given relation, we get

$$
3\mathbf{v}_1+(-2)\mathbf{v}_2+5\mathbf{v}_3+(-1)\mathbf{v}_4=\mathbf{0}.
$$

So $x_1\mathbf{v}_1+x_2\mathbf{v}_2+x_3\mathbf{v}_3+x_4\mathbf{v}_4=\mathbf{0}$ has the non-zero solution $(x_1,x_2,x_3,x_4)=(3,-2,5,-1).$

**Statement III is false.** The non-zero solution found in Statement II means that $\{ \mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3,\mathbf{v}_4\}$ is linearly dependent. This also follows from the property that a set is linearly dependent if and only if it contains a vector that is a linear combination of other vectors from that set, and $\mathbf{v}_4$ is such a vector.

Therefore, the correct answer is "I only".
---
# Question 5.3.2

? Consider a vector space $V$ and vectors $\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3 \in V.$ Given that $\{ \mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3\}$ is linearly independent, which of the following statements are true?

-   **I.** $\{ \mathbf{v}_1+ \mathbf{v}_2, \mathbf{v}_2+ \mathbf{v}_3, \mathbf{v}_3\}$ is linearly independent
-   **II.** $\{ \mathbf{0}, \mathbf{v}_1, 2\mathbf{v}_2 \}$ is linearly independent
-   **III.** $\{ \mathbf{v}_1, \mathbf{v}_2 \}$ is linearly independent

1. I and III only {correct}
2. II and III only
3. II only
4. III only
5. I only

**Explain:** Let's examine each of the given statements in turn.

**Statement I is true.** Suppose that

$$
x_1(\mathbf{v}_1+\mathbf{v}_2)+x_2(\mathbf{v}_2+\mathbf{v}_3)+x_3\mathbf{v}_3=\mathbf{0},
$$

which, in turn, gives

$$
x_1\mathbf{v}_1+(x_1+x_2)\mathbf{v}_2+(x_2+x_3)\mathbf{v}_3=\mathbf{0}.
$$

Since $\{ \mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3\}$ is a linearly independent set, the final equation can be true only if

$$
\begin{cases}
x_1=0 \\
x_1+x_2=0 \\
x_2+x_3=0.
\end{cases}
$$

The first equation gives $x_1=0,$ then the second gives $x_2=0,$ and then the third gives $x_3=0.$ The unique solution is $x_1=x_2=x_3=0,$ which means that $\{ \mathbf{v}_1+ \mathbf{v}_2, \mathbf{v}_2+ \mathbf{v}_3, \mathbf{v}_3\}$ is linearly independent.

**Statement II is false.** Indeed, notice that

$$
1 \cdot \mathbf{0} + 0 \cdot \mathbf{v}_1 + 0 \cdot (2\mathbf{v}_2) = \mathbf{0}.
$$

As a result, $x_1\mathbf{0}+x_2\mathbf{v}_1+x_3(2\mathbf{v}_2)=\mathbf{0}$ has a non-zero solution. This means that $\{ \mathbf{0}, \mathbf{v}_1, 2\mathbf{v}_2 \}$ is linearly dependent. In general, any set containing the zero vector is linearly dependent.

**Statement III is true.** Indeed, $x_1\mathbf{v}_1+x_2\mathbf{v}_2=\mathbf{0}$ must have only the zero solution $x_1=x_2=0.$ If this equation had a non-zero solution $a \cdot \mathbf{v}_1 + b \cdot \mathbf{v}_2=\mathbf{0},$ then we would obtain

$$
a \cdot \mathbf{v}_1 + b \cdot \mathbf{v}_2 + 0 \cdot \mathbf{v}_3 = \mathbf{0},
$$

which would mean that $\{ \mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3\}$ is linearly dependent.

Therefore, the correct answer is "I and III only".
---
# Question 5.3.3

? Let $\{\mathbf v_1,\mathbf v_2,\mathbf v_3\}$ be linearly independent in a vector space $V,$ and let $\mathbf v_4=2\mathbf v_1-\mathbf v_3.$ Which of the following statements are true?

-   **I.**  **I.** $\{\mathbf v_1,\mathbf v_2,\mathbf v_4\}$ is linearly independent
-   **II.**  **II.** $\{\mathbf v_1,\mathbf v_3,\mathbf v_4\}$ is linearly independent
-   **III.**  **III.** $\mathbf v_3\in\textrm{Span}\{\mathbf v_1,\mathbf v_4\}$

1. II only
2. I and II only
3. I and III only {correct}
4. III only
5. I, II, and III

**Explain:** Let's examine each of the given statements in turn.

**Statement I is true.** Suppose that

$$
x_1\mathbf{v}_1+x_2\mathbf{v}_2+x_3\mathbf{v}_4=\mathbf{0}.
$$

Substituting $\mathbf{v}_4=2\mathbf{v}_1-\mathbf{v}_3,$ we get

$$
\begin{align*}
x_1\mathbf{v}_1+x_2\mathbf{v}_2+x_3(2\mathbf{v}_1-\mathbf{v}_3) &= \mathbf{0} \\[5pt]
(x_1+2x_3)\mathbf{v}_1+x_2\mathbf{v}_2+(-x_3)\mathbf{v}_3 &= \mathbf{0}.
\end{align*}
$$

Since $\{ \mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3\}$ is a linearly independent set, the final equation can be true only if

$$
\begin{cases}
x_1+2x_3=0 \\
x_2=0 \\
-x_3=0.
\end{cases}
$$

The third equation gives $x_3=0,$ and then the first gives $x_1=0.$ The unique solution is $x_1=x_2=x_3=0,$ which means that $\{\mathbf v_1,\mathbf v_2,\mathbf v_4\}$ is linearly independent.

**Statement II is false.** Moving $\mathbf{v}_4$ to the other side of $\mathbf v_4=2\mathbf v_1-\mathbf v_3,$ we get

$$
2\mathbf{v}_1+(-1)\mathbf{v}_3+(-1)\mathbf{v}_4=\mathbf{0}.
$$

So $x_1\mathbf{v}_1+x_2\mathbf{v}_3+x_3\mathbf{v}_4=\mathbf{0}$ has the non-zero solution $(2,-1,-1),$ which means that $\{\mathbf v_1,\mathbf v_3,\mathbf v_4\}$ is linearly dependent.

**Statement III is true.** Solving $\mathbf v_4=2\mathbf v_1-\mathbf v_3$ for $\mathbf{v}_3,$ we get

$$
\mathbf{v}_3=2\mathbf{v}_1+(-1)\mathbf{v}_4,
$$

so $\mathbf{v}_3$ is a linear combination of $\mathbf{v}_1$ and $\mathbf{v}_4,$ that is, $\mathbf v_3\in\textrm{Span}\{\mathbf v_1,\mathbf v_4\}.$

Therefore, the correct answer is "I and III only".
---
# Question 5.3.4

? Let $\{\mathbf v_1,\mathbf v_2\}$ be linearly independent in a vector space $V.$ Which of the following statements are true?

-   **I.**  **I.** $\{\mathbf v_1,\ \mathbf v_1+\mathbf v_2\}$ is linearly independent
-   **II.**  **II.** $\{\mathbf v_1,\ \mathbf v_2,\ \mathbf v_1-\mathbf v_2\}$ is linearly independent
-   **III.**  **III.** $\{\mathbf v_1+\mathbf v_2,\ -\mathbf v_1-\mathbf v_2\}$ is linearly independent

1. I and III only
2. I only {correct}
3. II only
4. I and II only
5. None of the statements are true

**Explain:** Let's examine each of the given statements in turn.

**Statement I is true.** Suppose that

$$
x_1\mathbf{v}_1+x_2(\mathbf{v}_1+\mathbf{v}_2)=\mathbf{0},
$$

which, in turn, gives

$$
(x_1+x_2)\mathbf{v}_1+x_2\mathbf{v}_2=\mathbf{0}.
$$

Since $\{ \mathbf{v}_1, \mathbf{v}_2\}$ is a linearly independent set, the final equation can be true only if

$$
\begin{cases}
x_1+x_2=0 \\
x_2=0.
\end{cases}
$$

The unique solution of the system is $x_1=x_2=0,$ which means that $\{\mathbf v_1,\ \mathbf v_1+\mathbf v_2\}$ is linearly independent.

**Statement II is false.** Indeed, notice that

$$
1\cdot\mathbf{v}_1+(-1)\cdot\mathbf{v}_2+(-1)\cdot(\mathbf{v}_1-\mathbf{v}_2)=\mathbf{0}.
$$

This is a non-zero solution, so $\{\mathbf v_1,\ \mathbf v_2,\ \mathbf v_1-\mathbf v_2\}$ is linearly dependent. In other words, $\mathbf v_1-\mathbf v_2$ is a linear combination of the other two vectors in the set.

**Statement III is false.** Indeed, notice that

$$
1\cdot(\mathbf{v}_1+\mathbf{v}_2)+1\cdot(-\mathbf{v}_1-\mathbf{v}_2)=\mathbf{0}.
$$

This is a non-zero solution, so $\{\mathbf v_1+\mathbf v_2,\ -\mathbf v_1-\mathbf v_2\}$ is linearly dependent: the second vector is $-1$ times the first.

Therefore, the correct answer is "I only".
---
# Back · Section 6 · Worked example 1

Finding a basis of a span: worked example 1

Finding a Basis of the Space Spanned by a Set of Vectors Using Inspection
---
# Question 6.1.1

? Consider the vectors $\mathbf{a}_1=\begin{bmatrix} 3 \\ 1 \end{bmatrix},\mathbf{a}_2=\begin{bmatrix} 2 \\ 2 \end{bmatrix},$ and $\mathbf{a}_3=\begin{bmatrix} 1 \\ -1 \end{bmatrix}.$ Find a basis of $S=\textrm{Span}\{\mathbf{a}_1,\mathbf{a}_2,\mathbf{a}_3 \}$ by inspection.

1. $\mathcal{B} = \Bigg\{ \begin{bmatrix} 3 \\ 1 \end{bmatrix} \Bigg\}$
2. $\mathcal{B} = \Bigg\{ \begin{bmatrix} 3 \\ 1 \end{bmatrix}, \begin{bmatrix} 2 \\ 2 \end{bmatrix}, \begin{bmatrix} 1 \\ -1 \end{bmatrix} \Bigg\}$
3. $\mathcal{B} = \Bigg\{ \begin{bmatrix} 1 \\ -1 \end{bmatrix} \Bigg\}$
4. $\mathcal{B} = \Bigg\{ \begin{bmatrix} 2 \\ 2 \end{bmatrix}, \begin{bmatrix} 1 \\ -1 \end{bmatrix} \Bigg\}$ {correct}
5. $\mathcal{B} = \Bigg\{ \begin{bmatrix} 2 \\ 2 \end{bmatrix} \Bigg\}$

**Explain:** Remember that a basis of $S$ is a set of linearly independent vectors that spans $S.$

From the given vectors, we can see that $\mathbf{a}_1$ is a linear combination of vectors $\mathbf{a}_2$ and $\mathbf{a}_3:$

$$
\underbrace{\begin{bmatrix} 3 \\ 1 \end{bmatrix}}_{\mathbf{a}_1} = 1\cdot \underbrace{\begin{bmatrix} 2 \\ 2 \end{bmatrix}}_{\mathbf{a}_2} + 1\cdot \underbrace{\begin{bmatrix} 1 \\ -1 \end{bmatrix}}_{\mathbf{a}_3}.
$$

Consequently, the vector $\mathbf{a}_1$ can be removed from $\textrm{Span}\{\mathbf{a}_1,\mathbf{a}_2,\mathbf{a}_3 \}$ without changing the span. So $S$ is spanned by just $\{\mathbf{a}_2,\mathbf{a}_3\}.$

Lastly, note that $\mathbf{a}_2$ and $\mathbf{a}_3$ are linearly independent since they are not parallel. So the set $\{\mathbf{a}_2,\mathbf{a}_3\}$ is a linearly independent set that spans $S.$

Therefore, a basis of $S$ is $\{\mathbf{a}_2,\mathbf{a}_3\},$ that is to say,

$$
\mathcal{B} = \Bigg\{ \begin{bmatrix} 2 \\ 2 \end{bmatrix}, \begin{bmatrix} 1 \\ -1 \end{bmatrix} \Bigg\}.
$$
---
# Question 6.1.2

? Consider the vectors $\mathbf{a}_1=\begin{bmatrix} 2 \\ 0 \end{bmatrix},\mathbf{a}_2=\begin{bmatrix} 1 \\ 3 \end{bmatrix},$ and $\mathbf{a}_3=\begin{bmatrix} 3 \\ 3 \end{bmatrix}.$ Find a basis of $S=\textrm{Span}\{\mathbf{a}_1,\mathbf{a}_2,\mathbf{a}_3 \}$  by inspection.

1. $\mathcal{B} = \Bigg\{ \begin{bmatrix} 2 \\ 0 \end{bmatrix}, \begin{bmatrix} 1 \\ 3 \end{bmatrix}, \begin{bmatrix} 3 \\ 3 \end{bmatrix} \Bigg\}$
2. $\mathcal{B} = \Bigg\{ \begin{bmatrix} 2 \\ 0 \end{bmatrix}, \begin{bmatrix} 1 \\ 3 \end{bmatrix} \Bigg\}$ {correct}
3. $\mathcal{B} = \Bigg\{ \begin{bmatrix} 2 \\ 0 \end{bmatrix} \Bigg\}$
4. $\mathcal{B} = \Bigg\{ \begin{bmatrix} 1 \\ 3 \end{bmatrix} \Bigg\}$
5. $\mathcal{B} = \Bigg\{ \begin{bmatrix} 3 \\ 3 \end{bmatrix} \Bigg\}$

**Explain:** Remember that a basis of $S$ is a set of linearly independent vectors that spans $S.$

From the given vectors, we can see that $\mathbf{a}_3$ is a linear combination of vectors $\mathbf{a}_1$ and $\mathbf{a}_2:$

$$
\underbrace{\begin{bmatrix} 3 \\ 3 \end{bmatrix}}_{\mathbf{a}_3} = 1\cdot \underbrace{\begin{bmatrix} 2 \\ 0 \end{bmatrix}}_{\mathbf{a}_1} + 1\cdot \underbrace{\begin{bmatrix} 1 \\ 3 \end{bmatrix}}_{\mathbf{a}_2}.
$$

Consequently, the vector $\mathbf{a}_3$ can be removed from $\textrm{Span}\{\mathbf{a}_1,\mathbf{a}_2,\mathbf{a}_3 \}$ without changing the span. So $S$ is spanned by just $\{\mathbf{a}_1,\mathbf{a}_2\}.$

Lastly, note that $\mathbf{a}_1$ and $\mathbf{a}_2$ are linearly independent since they are not parallel. So the set $\{\mathbf{a}_1,\mathbf{a}_2\}$ is a linearly independent set that spans $S.$

Therefore, a basis of $S$ is $\{\mathbf{a}_1,\mathbf{a}_2\},$ that is to say,

$$
\mathcal{B} = \Bigg\{ \begin{bmatrix} 2 \\ 0 \end{bmatrix}, \begin{bmatrix} 1 \\ 3 \end{bmatrix} \Bigg\}.
$$
---
# Question 6.1.3

? Consider $\mathbf{a}_1=\begin{bmatrix} 1 \\ 2 \end{bmatrix},$ $\mathbf{a}_2=\begin{bmatrix} 2 \\ 4 \end{bmatrix},$ and $\mathbf{a}_3=\begin{bmatrix} -3 \\ -6 \end{bmatrix}.$ Find a basis of $S=\textrm{Span}\{\mathbf{a}_1,\mathbf{a}_2,\mathbf{a}_3 \}$ by inspection.

1. $\mathcal{B}=\left\{ \begin{bmatrix} 1 \\ 2 \end{bmatrix}, \begin{bmatrix} 2 \\ 4 \end{bmatrix} \right\}$
2. $\mathcal{B}=\left\{ \begin{bmatrix} 1 \\ 2 \end{bmatrix} \right\}$ {correct}
3. $\mathcal{B}=\left\{ \begin{bmatrix} 1 \\ 2 \end{bmatrix}, \begin{bmatrix} -3 \\ -6 \end{bmatrix} \right\}$
4. $\mathcal{B}=\left\{ \begin{bmatrix} 1 \\ 2 \end{bmatrix}, \begin{bmatrix} 2 \\ 4 \end{bmatrix}, \begin{bmatrix} -3 \\ -6 \end{bmatrix} \right\}$
5. $\mathcal{B}=\left\{ \begin{bmatrix} 2 \\ 1 \end{bmatrix} \right\}$

**Explain:** Remember that a basis of $S$ is a set of linearly independent vectors that spans $S.$

From the given vectors, we can see that both $\mathbf{a}_2$ and $\mathbf{a}_3$ are multiples of $\mathbf{a}_1:$

$$
\underbrace{\begin{bmatrix} 2 \\ 4 \end{bmatrix}}_{\mathbf{a}_2} = 2\cdot \underbrace{\begin{bmatrix} 1 \\ 2 \end{bmatrix}}_{\mathbf{a}_1}, \qquad
\underbrace{\begin{bmatrix} -3 \\ -6 \end{bmatrix}}_{\mathbf{a}_3} = (-3)\cdot \underbrace{\begin{bmatrix} 1 \\ 2 \end{bmatrix}}_{\mathbf{a}_1}.
$$

Consequently, the vectors $\mathbf{a}_2$ and $\mathbf{a}_3$ can both be removed from $\textrm{Span}\{\mathbf{a}_1,\mathbf{a}_2,\mathbf{a}_3 \}$ without changing the span. So $S$ is spanned by just $\{\mathbf{a}_1\}.$

Lastly, a set containing a single non-zero vector is linearly independent. So the set $\{\mathbf{a}_1\}$ is a linearly independent set that spans $S.$ Keeping any second vector would make the set linearly dependent, since all three vectors are parallel.

Therefore, a basis of $S$ is $\{\mathbf{a}_1\},$ that is to say,

$$
\mathcal{B} = \left\{ \begin{bmatrix} 1 \\ 2 \end{bmatrix} \right\}.
$$
---
# Question 6.1.4

? Consider $\mathbf{a}_1=\begin{bmatrix} 1 \\ 0 \end{bmatrix},$ $\mathbf{a}_2=\begin{bmatrix} 0 \\ 0 \end{bmatrix},$ and $\mathbf{a}_3=\begin{bmatrix} 4 \\ 1 \end{bmatrix}.$ Find a basis of $S=\textrm{Span}\{\mathbf{a}_1,\mathbf{a}_2,\mathbf{a}_3 \}$ by inspection.

1. $\mathcal{B}=\left\{ \begin{bmatrix} 1 \\ 0 \end{bmatrix}, \begin{bmatrix} 0 \\ 0 \end{bmatrix}, \begin{bmatrix} 4 \\ 1 \end{bmatrix} \right\}$
2. $\mathcal{B}=\left\{ \begin{bmatrix} 1 \\ 0 \end{bmatrix}, \begin{bmatrix} 0 \\ 0 \end{bmatrix} \right\}$
3. $\mathcal{B}=\left\{ \begin{bmatrix} 4 \\ 1 \end{bmatrix} \right\}$
4. $\mathcal{B}=\left\{ \begin{bmatrix} 1 \\ 0 \end{bmatrix}, \begin{bmatrix} 4 \\ 1 \end{bmatrix} \right\}$ {correct}
5. $\mathcal{B}=\left\{ \begin{bmatrix} 1 \\ 0 \end{bmatrix} \right\}$

**Explain:** Remember that a basis of $S$ is a set of linearly independent vectors that spans $S.$

From the given vectors, we can see that $\mathbf{a}_2$ is the zero vector, which is a linear combination of $\mathbf{a}_1$ and $\mathbf{a}_3:$

$$
\underbrace{\begin{bmatrix} 0 \\ 0 \end{bmatrix}}_{\mathbf{a}_2} = 0\cdot \underbrace{\begin{bmatrix} 1 \\ 0 \end{bmatrix}}_{\mathbf{a}_1} + 0\cdot \underbrace{\begin{bmatrix} 4 \\ 1 \end{bmatrix}}_{\mathbf{a}_3}.
$$

Consequently, the vector $\mathbf{a}_2$ can be removed from $\textrm{Span}\{\mathbf{a}_1,\mathbf{a}_2,\mathbf{a}_3 \}$ without changing the span. So $S$ is spanned by just $\{\mathbf{a}_1,\mathbf{a}_3\}.$ (In general, a set containing the zero vector is linearly dependent, so it can never be a basis.)

Lastly, note that $\mathbf{a}_1$ and $\mathbf{a}_3$ are linearly independent since they are not parallel. So the set $\{\mathbf{a}_1,\mathbf{a}_3\}$ is a linearly independent set that spans $S.$

Therefore, a basis of $S$ is $\{\mathbf{a}_1,\mathbf{a}_3\},$ that is to say,

$$
\mathcal{B} = \Bigg\{ \begin{bmatrix} 1 \\ 0 \end{bmatrix}, \begin{bmatrix} 4 \\ 1 \end{bmatrix} \Bigg\}.
$$
---
# Back · Section 6 · Worked example 2

Finding a basis of a span: worked example 2

Finding a Basis of the Space Spanned by a Set of Vectors by Identifying Pivot Columns
---
# Question 6.2.1

? Consider the vectors $\mathbf{a}_1=\begin{bmatrix} -2 \\ 3 \end{bmatrix},$ $\mathbf{a}_2=\begin{bmatrix} 4 \\ -6 \end{bmatrix},$ and $\mathbf{a}_3=\begin{bmatrix} -2 \\ -3 \end{bmatrix}.$ Find a basis $\mathcal{B}$ of $\textrm{Span}\{\mathbf{a}_1,\mathbf{a}_2,\mathbf{a}_3 \}.$

1. $\mathcal{B}=\left\{ \begin{bmatrix} -2 \\ 3 \end{bmatrix}, \begin{bmatrix} -4 \\ 6 \end{bmatrix}\right\}$
2. $\mathcal{B}=\left\{ \begin{bmatrix} -2 \\ 3 \end{bmatrix}\right\}$
3. $\mathcal{B}=\left\{ \begin{bmatrix} -2 \\ 3 \end{bmatrix}, \begin{bmatrix} -2 \\ -3 \end{bmatrix}\right\}$ {correct}
4. $\mathcal{B}=\left\{ \begin{bmatrix} -4 \\ 6 \end{bmatrix}\right\}$
5. $\mathcal{B}=\left\{ \begin{bmatrix} -4 \\ -6 \end{bmatrix}, \begin{bmatrix} -2 \\ -3 \end{bmatrix}\right\}$

**Explain:** We need to find a subset of linearly independent vectors. So, we start by creating a matrix whose columns are made up of our vectors, and then we reduce the matrix to row echelon form:

$$
\begin{align*}
&\phantom{\sim}\begin{bmatrix} -2 & 4 & -2 \\ 3 & -6 & -3 \end{bmatrix} & R_1 &:= \left(-\dfrac{1}{2}\right)R_1 \\[5pt]
&\sim \begin{bmatrix} 1 & -2 & 1 \\ 3 & -6 & -3 \end{bmatrix} & R_2 &:= R_2+(-3)R_1 \\[5pt]
&\sim \begin{bmatrix} 1 & -2 & 1 \\ 0 & 0 & -6 \end{bmatrix}
\end{align*}
$$

The pivot columns correspond to linearly independent vectors, while the non-pivot columns correspond to linearly dependent vectors that can be removed. Here, the $1$st and $3$rd columns are pivot columns, while the $2$nd column is a non-pivot column.

Remember that we need to pick the pivot columns from the *original matrix*, not from the reduced one.

The $1$st and $3$rd columns from the original matrix are $\mathbf{a}_1$ and $\mathbf{a}_3.$ So, a basis of $\textrm{Span}\{\mathbf{a}_1,\mathbf{a}_2,\mathbf{a}_3 \}$ is $\{ \mathbf{a}_1, \mathbf{a}_3 \},$ that is to say,

$$
\mathcal{B}=\left\{ \begin{bmatrix} -2 \\ 3 \end{bmatrix}, \begin{bmatrix} -2 \\ -3 \end{bmatrix}\right\}.
$$
---
# Question 6.2.2

? Consider the vectors $\mathbf{a}_1=\begin{bmatrix} 5 \\ 0 \\ 0 \end{bmatrix},$ $\mathbf{a}_2=\begin{bmatrix} -1 \\ 7 \\ 0 \end{bmatrix},$ and $\mathbf{a}_3=\begin{bmatrix} 2 \\ -14 \\ 0 \end{bmatrix}.$ Find a basis $\mathcal{B}$ of $\textrm{Span}\{\mathbf{a}_1,\mathbf{a}_2,\mathbf{a}_3 \}.$

1. $\mathcal{B}=\left\{ \begin{bmatrix} 5 \\ 0 \\ 0 \end{bmatrix}, \begin{bmatrix} -1 \\ 7 \\ 0 \end{bmatrix}\right\}$ {correct}
2. $\mathcal{B}=\left\{ \begin{bmatrix} 5 \\ 0 \\ 0 \end{bmatrix} \right\}$
3. $\mathcal{B}=\left\{ \begin{bmatrix} -1 \\ 7 \\ 0 \end{bmatrix}\right\}$
4. $\mathcal{B}=\left\{ \begin{bmatrix} 2 \\ -14 \\ 0 \end{bmatrix} \right\}$
5. $\mathcal{B}=\left\{ \begin{bmatrix} -1 \\ 7 \\ 0 \end{bmatrix}, \begin{bmatrix} 2 \\-14 \\ 0 \end{bmatrix}\right\}$

**Explain:** We need to find a subset of linearly independent vectors. So, we start by creating a matrix whose columns are made up of our vectors, and then we reduce the matrix to row echelon form:

$$
\begin{bmatrix} 5 & -1 & 2 \\ 0 & 7 & -14 \\ 0 & 0 & 0 \end{bmatrix}
$$

This matrix is already in row echelon form: the first non-zero entry of row $1$ is in column $1,$ the first non-zero entry of row $2$ is in column $2,$ and row $3$ is a zero row.

The pivot columns correspond to linearly independent vectors, while the non-pivot columns correspond to linearly dependent vectors that can be removed. Here, the $1$st and $2$nd columns are pivot columns, while the $3$rd column is a non-pivot column. Indeed, $\mathbf{a}_3=-2\mathbf{a}_2.$

Remember that we need to pick the pivot columns from the *original matrix*, not from the reduced one.

The $1$st and $2$nd columns from the original matrix are $\mathbf{a}_1$ and $\mathbf{a}_2.$ So, a basis of $\textrm{Span}\{\mathbf{a}_1,\mathbf{a}_2,\mathbf{a}_3 \}$ is $\{ \mathbf{a}_1, \mathbf{a}_2 \},$ that is to say,

$$
\mathcal{B}=\left\{ \begin{bmatrix} 5 \\ 0 \\ 0 \end{bmatrix}, \begin{bmatrix} -1 \\ 7 \\ 0 \end{bmatrix}\right\}.
$$
---
# Question 6.2.3

? Consider $\mathbf{a}_1=\begin{bmatrix} 2 \\ -1 \end{bmatrix},$ $\mathbf{a}_2=\begin{bmatrix} -6 \\ 3 \end{bmatrix},$ and $\mathbf{a}_3=\begin{bmatrix} 1 \\ 2 \end{bmatrix}.$ Find a basis $\mathcal{B}$ of $\textrm{Span}\{\mathbf{a}_1,\mathbf{a}_2,\mathbf{a}_3 \}.$

1. $\mathcal{B}=\left\{ \begin{bmatrix} 2 \\ -1 \end{bmatrix}, \begin{bmatrix} -6 \\ 3 \end{bmatrix} \right\}$
2. $\mathcal{B}=\left\{ \begin{bmatrix} 2 \\ -1 \end{bmatrix} \right\}$
3. $\mathcal{B}=\left\{ \begin{bmatrix} 2 \\ -1 \end{bmatrix}, \begin{bmatrix} 1 \\ 2 \end{bmatrix} \right\}$ {correct}
4. $\mathcal{B}=\left\{ \begin{bmatrix} 1 \\ 2 \end{bmatrix} \right\}$
5. $\mathcal{B}=\left\{ \begin{bmatrix} 2 \\ -1 \end{bmatrix}, \begin{bmatrix} -6 \\ 3 \end{bmatrix}, \begin{bmatrix} 1 \\ 2 \end{bmatrix} \right\}$

**Explain:** We need to find a subset of linearly independent vectors. So, we start by creating a matrix whose columns are made up of our vectors, and then we reduce the matrix to row echelon form:

$$
\begin{align*}
&\phantom{\sim}\begin{bmatrix} 2 & -6 & 1 \\ -1 & 3 & 2 \end{bmatrix} & R_1 &:= \dfrac{1}{2}R_1 \\[5pt]
&\sim \begin{bmatrix} 1 & -3 & \dfrac{1}{2} \\ -1 & 3 & 2 \end{bmatrix} & R_2 &:= R_2+R_1 \\[5pt]
&\sim \begin{bmatrix} 1 & -3 & \dfrac{1}{2} \\ 0 & 0 & \dfrac{5}{2} \end{bmatrix}
\end{align*}
$$

The pivot columns correspond to linearly independent vectors, while the non-pivot columns correspond to linearly dependent vectors that can be removed. Here, the $1$st and $3$rd columns are pivot columns, while the $2$nd column is a non-pivot column.

Remember that we need to pick the pivot columns from the *original matrix*, not from the reduced one.

The $1$st and $3$rd columns from the original matrix are $\mathbf{a}_1$ and $\mathbf{a}_3.$ So, a basis of $\textrm{Span}\{\mathbf{a}_1,\mathbf{a}_2,\mathbf{a}_3 \}$ is $\{ \mathbf{a}_1, \mathbf{a}_3 \},$ that is to say,

$$
\mathcal{B}=\left\{ \begin{bmatrix} 2 \\ -1 \end{bmatrix}, \begin{bmatrix} 1 \\ 2 \end{bmatrix} \right\}.
$$
---
# Question 6.2.4

? Consider $\mathbf{a}_1=\begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix},$ $\mathbf{a}_2=\begin{bmatrix} 0 \\ 2 \\ 0 \end{bmatrix},$ and $\mathbf{a}_3=\begin{bmatrix} 3 \\ -4 \\ 0 \end{bmatrix}.$ Find a basis $\mathcal{B}$ of $\textrm{Span}\{\mathbf{a}_1,\mathbf{a}_2,\mathbf{a}_3 \}.$

1. $\mathcal{B}=\left\{ \begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix}, \begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix} \right\}$
2. $\mathcal{B}=\left\{ \begin{bmatrix} 3 \\ -4 \\ 0 \end{bmatrix} \right\}$
3. $\mathcal{B}=\left\{ \begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix}, \begin{bmatrix} 0 \\ 2 \\ 0 \end{bmatrix}, \begin{bmatrix} 3 \\ -4 \\ 0 \end{bmatrix} \right\}$
4. $\mathcal{B}=\left\{ \begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix} \right\}$
5. $\mathcal{B}=\left\{ \begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix}, \begin{bmatrix} 0 \\ 2 \\ 0 \end{bmatrix} \right\}$ {correct}

**Explain:** We need to find a subset of linearly independent vectors. So, we start by creating a matrix whose columns are made up of our vectors, and then we reduce the matrix to row echelon form:

$$
\begin{bmatrix} 1 & 0 & 3 \\ 0 & 2 & -4 \\ 0 & 0 & 0 \end{bmatrix}
$$

This matrix is already in row echelon form: the first non-zero entry of row $1$ is in column $1,$ the first non-zero entry of row $2$ is in column $2,$ and row $3$ is a zero row.

The pivot columns correspond to linearly independent vectors, while the non-pivot columns correspond to linearly dependent vectors that can be removed. Here, the $1$st and $2$nd columns are pivot columns, while the $3$rd column is a non-pivot column. Indeed, $\mathbf{a}_3=3\mathbf{a}_1+(-2)\mathbf{a}_2.$

Remember that we need to pick the pivot columns from the *original matrix*, not from the reduced one.

The $1$st and $2$nd columns from the original matrix are $\mathbf{a}_1$ and $\mathbf{a}_2.$ So, a basis of $\textrm{Span}\{\mathbf{a}_1,\mathbf{a}_2,\mathbf{a}_3 \}$ is $\{ \mathbf{a}_1, \mathbf{a}_2 \},$ that is to say,

$$
\mathcal{B}=\left\{ \begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix}, \begin{bmatrix} 0 \\ 2 \\ 0 \end{bmatrix} \right\}.
$$
---
# Back · Section 6 · Worked example 3

Finding a basis of a span: worked example 3

Determining Whether a Given Set Is a Basis of a Span
---
# Question 6.3.1

? The vectors $\mathbf{a}_1,$ $\mathbf{a}_2,$ $\mathbf{a}_3,$ and $\mathbf{a}_4$ are given below. Determine whether $\mathcal{B} = \{ \mathbf{a}_1, \mathbf{a}_2, \mathbf{a}_3 \}$ is a basis of $\textrm{Span}\{\mathbf{a}_1,\mathbf{a}_2,\mathbf{a}_3, \mathbf{a}_4 \}.$ If that is the case, find $x_1 + x_2 + x_3,$ where $\mathbf{a}_4=x_1\mathbf{a}_1+x_2\mathbf{a}_2+x_3\mathbf{a}_3.$

$$
\mathbf{a}_1=\begin{bmatrix} 1 \\ -2 \\ 5 \end{bmatrix}, \qquad
\mathbf{a}_2=\begin{bmatrix} -1 \\ 3 \\ -5 \end{bmatrix}, \qquad
\mathbf{a}_3=\begin{bmatrix} 1 \\ -2 \\ 6 \end{bmatrix}, \qquad
\mathbf{a}_4=\begin{bmatrix} -1 \\ 2 \\ 2 \end{bmatrix}
$$

1. $-1$ {correct}
2. $4$
3. $-5$
4. $12$
5. $\{ \mathbf{a}_1, \mathbf{a}_2, \mathbf{a}_3 \}$ is not a basis of $\textrm{Span}\{\mathbf{a}_1,\mathbf{a}_2,\mathbf{a}_3, \mathbf{a}_4 \}$

**Explain:** We want to determine if $\mathcal{B}$ is indeed a basis of $\textrm{Span}\{\mathbf{a}_1,\mathbf{a}_2,\mathbf{a}_3,\mathbf{a}_4 \}.$ So, we want to find $x_1, x_2, x_3 \in \mathbb{R}$ such that

$$
x_1 \underbrace{\begin{bmatrix} 1 \\ -2 \\ 5 \end{bmatrix}}_{\mathbf{a}_1} + x_2 \underbrace{\begin{bmatrix} -1 \\ 3 \\ -5 \end{bmatrix}}_{\mathbf{a}_2} + x_3 \underbrace{\begin{bmatrix} 1 \\ -2 \\ 6 \end{bmatrix}}_{\mathbf{a}_3} = \underbrace{\begin{bmatrix} -1 \\ 2 \\ 2 \end{bmatrix}}_{\mathbf{a}_4}.
$$

This equation is equivalent to the system

$$
\begin{cases}
x_1-x_2+x_3 = -1 \\
-2x_1+3x_2-2x_3 = 2 \\
5x_1-5x_2+6x_3 = 2.
\end{cases}
$$

Now, we reduce the augmented matrix of the system to reduced row echelon form (RREF):

$$
\begin{align*}
&\phantom{\sim}\left[\begin{array}{ccc|c} 1 & -1 & 1 & -1 \\ -2 & 3 & -2 & 2 \\ 5 & -5 & 6 & 2 \end{array}\right] & \begin{array}{l} R_2 := R_2+2R_1 \\ R_3 := R_3+(-5)R_1 \end{array} \\[5pt]
&\sim \left[\begin{array}{ccc|c} 1 & -1 & 1 & -1 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 7 \end{array}\right] & R_1 := R_1+R_2 \\[5pt]
&\sim \left[\begin{array}{ccc|c} 1 & 0 & 1 & -1 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 7 \end{array}\right] & R_1 := R_1+(-1)R_3 \\[5pt]
&\sim \left[\begin{array}{ccc|c} 1 & 0 & 0 & -8 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 7 \end{array}\right]
\end{align*}
$$

From the reduced matrix above, we see that the pivot columns are the $1$st, $2$nd, and $3$rd columns. So, $\mathcal{B}$ is indeed a basis of $\textrm{Span}\{\mathbf{a}_1,\mathbf{a}_2,\mathbf{a}_3,\mathbf{a}_4 \}.$

Also, the matrix tells us that $x_1=-8,$ $x_2=0,$ and $x_3=7,$ meaning that

$$
(-8) \cdot \underbrace{\begin{bmatrix} 1 \\ -2 \\ 5 \end{bmatrix}}_{\mathbf{a}_1} + 0 \cdot \underbrace{\begin{bmatrix} -1 \\ 3 \\ -5 \end{bmatrix}}_{\mathbf{a}_2} + 7 \cdot \underbrace{\begin{bmatrix} 1 \\ -2 \\ 6 \end{bmatrix}}_{\mathbf{a}_3} = \underbrace{\begin{bmatrix} -1 \\ 2 \\ 2 \end{bmatrix}}_{\mathbf{a}_4}.
$$

Therefore, $x_1 + x_2 + x_3 = (-8) + 0 + 7 = -1.$
---
# Question 6.3.2

? The vectors $\mathbf{a}_1,$ $\mathbf{a}_2,$ and $\mathbf{a}_3$ are given below. Determine whether $\mathcal{B} = \{ \mathbf{a}_1, \mathbf{a}_2 \}$ is a basis of $\textrm{Span}\{\mathbf{a}_1,\mathbf{a}_2,\mathbf{a}_3 \}.$ If that is the case, find $x_1 \cdot x_2,$ where $\mathbf{a}_3=x_1\mathbf{a}_1+x_2\mathbf{a}_2.$

$$
\mathbf{a}_1=\begin{bmatrix} 1 \\ -2 \end{bmatrix}, \qquad
\mathbf{a}_2=\begin{bmatrix} -1 \\ 4 \end{bmatrix}, \qquad
\mathbf{a}_3=\begin{bmatrix} 2 \\ -2 \end{bmatrix}
$$

1. $3$ {correct}
2. $\{ \mathbf{a}_1, \mathbf{a}_2 \}$ is not a basis of $\textrm{Span}\{\mathbf{a}_1,\mathbf{a}_2,\mathbf{a}_3 \}$
3. $-3$
4. $6$
5. $-6$

**Explain:** We want to determine if $\mathcal{B}$ is indeed a basis of $\textrm{Span}\{\mathbf{a}_1,\mathbf{a}_2,\mathbf{a}_3 \}.$ So, we want to find $x_1, x_2 \in \mathbb{R}$ such that

$$
x_1 \underbrace{\begin{bmatrix} 1 \\ -2 \end{bmatrix}}_{\mathbf{a}_1} + x_2 \underbrace{\begin{bmatrix} -1 \\ 4 \end{bmatrix}}_{\mathbf{a}_2} = \underbrace{\begin{bmatrix} 2 \\ -2 \end{bmatrix}}_{\mathbf{a}_3}.
$$

This equation is equivalent to the system

$$
\begin{cases}
x_1-x_2 = 2 \\
-2x_1+4x_2 = -2.
\end{cases}
$$

Now, we reduce the augmented matrix of the system to reduced row echelon form (RREF):

$$
\begin{align*}
&\phantom{\sim}\left[\begin{array}{cc|c} 1 & -1 & 2 \\ -2 & 4 & -2 \end{array}\right] & R_2 &:= R_2+2R_1 \\[5pt]
&\sim \left[\begin{array}{cc|c} 1 & -1 & 2 \\ 0 & 2 & 2 \end{array}\right] & R_2 &:= \dfrac{1}{2}R_2 \\[5pt]
&\sim \left[\begin{array}{cc|c} 1 & -1 & 2 \\ 0 & 1 & 1 \end{array}\right] & R_1 &:= R_1+R_2 \\[5pt]
&\sim \left[\begin{array}{cc|c} 1 & 0 & 3 \\ 0 & 1 & 1 \end{array}\right]
\end{align*}
$$

From the reduced matrix above, we see that the pivot columns are the $1$st and $2$nd columns. So, $\mathcal{B}$ is indeed a basis of $\textrm{Span}\{\mathbf{a}_1,\mathbf{a}_2,\mathbf{a}_3 \}.$

Also, the matrix tells us that $x_1=3$ and $x_2=1,$ meaning that

$$
3 \cdot \underbrace{\begin{bmatrix} 1 \\ -2 \end{bmatrix}}_{\mathbf{a}_1} + 1 \cdot \underbrace{\begin{bmatrix} -1 \\ 4 \end{bmatrix}}_{\mathbf{a}_2} = \underbrace{\begin{bmatrix} 2 \\ -2 \end{bmatrix}}_{\mathbf{a}_3}.
$$

Therefore, $x_1 \cdot x_2 = 3 \cdot 1 = 3.$
---
# Question 6.3.3

? Determine whether $\mathcal{B} = \{ \mathbf{a}_1, \mathbf{a}_2, \mathbf{a}_3 \}$ is a basis of $\textrm{Span}\{\mathbf{a}_1,\mathbf{a}_2,\mathbf{a}_3, \mathbf{a}_4 \}.$ If so, find $x_1 + x_2 + x_3,$ where $\mathbf{a}_4=x_1\mathbf{a}_1+x_2\mathbf{a}_2+x_3\mathbf{a}_3.$
$$
\mathbf{a}_1=\begin{bmatrix} 1 \\ 0 \\ 1 \end{bmatrix}, \qquad \mathbf{a}_2=\begin{bmatrix} 0 \\ 1 \\ 1 \end{bmatrix}, \qquad \mathbf{a}_3=\begin{bmatrix} 1 \\ 1 \\ 0 \end{bmatrix}, \qquad \mathbf{a}_4=\begin{bmatrix} 2 \\ 3 \\ 3 \end{bmatrix}
$$

1. $4$ {correct}
2. $8$
3. $2$
4. $\{ \mathbf{a}_1, \mathbf{a}_2, \mathbf{a}_3 \}$ is not a basis
5. $5$

**Explain:** We want to determine if $\mathcal{B}$ is indeed a basis of $\textrm{Span}\{\mathbf{a}_1,\mathbf{a}_2,\mathbf{a}_3,\mathbf{a}_4 \}.$ So, we want to find $x_1, x_2, x_3 \in \mathbb{R}$ such that

$$
x_1 \underbrace{\begin{bmatrix} 1 \\ 0 \\ 1 \end{bmatrix}}_{\mathbf{a}_1} + x_2 \underbrace{\begin{bmatrix} 0 \\ 1 \\ 1 \end{bmatrix}}_{\mathbf{a}_2} + x_3 \underbrace{\begin{bmatrix} 1 \\ 1 \\ 0 \end{bmatrix}}_{\mathbf{a}_3} = \underbrace{\begin{bmatrix} 2 \\ 3 \\ 3 \end{bmatrix}}_{\mathbf{a}_4}.
$$

This equation is equivalent to the system

$$
\begin{cases}
x_1+x_3 = 2 \\
x_2+x_3 = 3 \\
x_1+x_2 = 3.
\end{cases}
$$

Now, we reduce the augmented matrix of the system to reduced row echelon form (RREF):

$$
\begin{align*}
&\phantom{\sim}\left[\begin{array}{ccc|c} 1 & 0 & 1 & 2 \\ 0 & 1 & 1 & 3 \\ 1 & 1 & 0 & 3 \end{array}\right] & R_3 &:= R_3+(-1)R_1 \\[5pt]
&\sim \left[\begin{array}{ccc|c} 1 & 0 & 1 & 2 \\ 0 & 1 & 1 & 3 \\ 0 & 1 & -1 & 1 \end{array}\right] & R_3 &:= R_3+(-1)R_2 \\[5pt]
&\sim \left[\begin{array}{ccc|c} 1 & 0 & 1 & 2 \\ 0 & 1 & 1 & 3 \\ 0 & 0 & -2 & -2 \end{array}\right] & R_3 &:= \left(-\dfrac{1}{2}\right)R_3 \\[5pt]
&\sim \left[\begin{array}{ccc|c} 1 & 0 & 1 & 2 \\ 0 & 1 & 1 & 3 \\ 0 & 0 & 1 & 1 \end{array}\right] & \begin{array}{l} R_1 := R_1+(-1)R_3 \\ R_2 := R_2+(-1)R_3 \end{array} \\[5pt]
&\sim \left[\begin{array}{ccc|c} 1 & 0 & 0 & 1 \\ 0 & 1 & 0 & 2 \\ 0 & 0 & 1 & 1 \end{array}\right]
\end{align*}
$$

From the reduced matrix above, we see that the pivot columns are the $1$st, $2$nd, and $3$rd columns. So, $\mathcal{B}$ is indeed a basis of $\textrm{Span}\{\mathbf{a}_1,\mathbf{a}_2,\mathbf{a}_3,\mathbf{a}_4 \}.$

Also, the matrix tells us that $x_1=1,$ $x_2=2,$ and $x_3=1,$ meaning that

$$
1 \cdot \underbrace{\begin{bmatrix} 1 \\ 0 \\ 1 \end{bmatrix}}_{\mathbf{a}_1} + 2 \cdot \underbrace{\begin{bmatrix} 0 \\ 1 \\ 1 \end{bmatrix}}_{\mathbf{a}_2} + 1 \cdot \underbrace{\begin{bmatrix} 1 \\ 1 \\ 0 \end{bmatrix}}_{\mathbf{a}_3} = \underbrace{\begin{bmatrix} 2 \\ 3 \\ 3 \end{bmatrix}}_{\mathbf{a}_4}.
$$

Therefore, $x_1 + x_2 + x_3 = 1 + 2 + 1 = 4.$
---
# Question 6.3.4

? Determine whether $\mathcal{B} = \{ \mathbf{a}_1, \mathbf{a}_2 \}$ is a basis of $\textrm{Span}\{\mathbf{a}_1,\mathbf{a}_2,\mathbf{a}_3 \}.$ If so, find $x_1 \cdot x_2,$ where $\mathbf{a}_3=x_1\mathbf{a}_1+x_2\mathbf{a}_2.$
$$
\mathbf{a}_1=\begin{bmatrix} 1 \\ 2 \end{bmatrix}, \qquad \mathbf{a}_2=\begin{bmatrix} 2 \\ 4 \end{bmatrix}, \qquad \mathbf{a}_3=\begin{bmatrix} 3 \\ 1 \end{bmatrix}
$$

1. $-1$
2. $5$
3. $\{ \mathbf{a}_1, \mathbf{a}_2 \}$ is not a basis {correct}
4. $2$
5. $-5$

**Explain:** We want to determine if $\mathcal{B}$ is indeed a basis of $\textrm{Span}\{\mathbf{a}_1,\mathbf{a}_2,\mathbf{a}_3 \}.$ So, we want to find $x_1, x_2 \in \mathbb{R}$ such that

$$
x_1 \underbrace{\begin{bmatrix} 1 \\ 2 \end{bmatrix}}_{\mathbf{a}_1} + x_2 \underbrace{\begin{bmatrix} 2 \\ 4 \end{bmatrix}}_{\mathbf{a}_2} = \underbrace{\begin{bmatrix} 3 \\ 1 \end{bmatrix}}_{\mathbf{a}_3}.
$$

This equation is equivalent to the system

$$
\begin{cases}
x_1+2x_2 = 3 \\
2x_1+4x_2 = 1.
\end{cases}
$$

Now, we reduce the augmented matrix of the system:

$$
\begin{align*}
&\phantom{\sim}\left[\begin{array}{cc|c} 1 & 2 & 3 \\ 2 & 4 & 1 \end{array}\right] & R_2 &:= R_2+(-2)R_1 \\[5pt]
&\sim \left[\begin{array}{cc|c} 1 & 2 & 3 \\ 0 & 0 & -5 \end{array}\right]
\end{align*}
$$

From the reduced matrix above, we see that only the $1$st column is a pivot column; the $2$nd column is a non-pivot column. This means that $\mathbf{a}_2$ is a linear combination of $\mathbf{a}_1.$ Indeed,

$$
\underbrace{\begin{bmatrix} 2 \\ 4 \end{bmatrix}}_{\mathbf{a}_2} = 2 \cdot \underbrace{\begin{bmatrix} 1 \\ 2 \end{bmatrix}}_{\mathbf{a}_1}.
$$

So $\{\mathbf{a}_1,\mathbf{a}_2\}$ is linearly dependent, and a linearly dependent set can't be a basis. (The last row also reads $0=-5,$ so $\mathbf{a}_3$ can't even be written as a combination of $\mathbf{a}_1$ and $\mathbf{a}_2.$)

Therefore, $\{ \mathbf{a}_1, \mathbf{a}_2 \}$ is not a basis of $\textrm{Span}\{\mathbf{a}_1,\mathbf{a}_2,\mathbf{a}_3 \}.$
---
# Back · Section 7 · Worked example 1

Finding a basis of the column space: worked example 1

Finding a Basis of the Column Space of a Matrix
---
# Question 7.1.1

? Consider the matrix
$A=\begin{bmatrix} 2 & -6 &  0\\ 1 & -1 & 1 \\ 3 & 1 & 5 \end{bmatrix}.$ Find a basis $\mathcal B$ of $\textrm{Col}(A).$

1. $\mathcal{B}=\left\{ \begin{bmatrix} 2 \\ 1 \\ 3 \end{bmatrix},  \begin{bmatrix} -6 \\ -1 \\ 1 \end{bmatrix}\right\}$ {correct}
2. $\mathcal{B}=\left\{ \begin{bmatrix} 2 \\ 1 \\ 3 \end{bmatrix},  \begin{bmatrix} -6 \\ -1 \\ 1 \end{bmatrix},  \begin{bmatrix} 0 \\ 1 \\ 5 \end{bmatrix}\right\}$
3. $\mathcal{B}=\left\{ \begin{bmatrix} 2 \\ 1 \\ 3 \end{bmatrix} \right\}$
4. $\mathcal{B}=\left\{ \begin{bmatrix} -6 \\ -1 \\ 1 \end{bmatrix} \right\}$
5. $\mathcal{B}=\left\{  \begin{bmatrix} 0 \\ 1 \\ 5  \end{bmatrix}\right\}$

**Explain:** In order to find a basis of $\textrm{Col}(A),$ we need to reduce the matrix $A$ to row echelon form:

$$
\begin{align*}
A &= \begin{bmatrix} 2 & -6 & 0 \\ 1 & -1 & 1 \\ 3 & 1 & 5 \end{bmatrix} & R_1 &\leftrightarrow R_2 \\[5pt]
&\sim \begin{bmatrix} 1 & -1 & 1 \\ 2 & -6 & 0 \\ 3 & 1 & 5 \end{bmatrix} & \begin{array}{l} R_2 := R_2+(-2)R_1 \\ R_3 := R_3+(-3)R_1 \end{array} \\[5pt]
&\sim \begin{bmatrix} 1 & -1 & 1 \\ 0 & -4 & -2 \\ 0 & 4 & 2 \end{bmatrix} & R_3 &:= R_3+R_2 \\[5pt]
&\sim \begin{bmatrix} 1 & -1 & 1 \\ 0 & -4 & -2 \\ 0 & 0 & 0 \end{bmatrix}
\end{align*}
$$

The pivot columns correspond to linearly independent vectors, while the non-pivot columns correspond to linearly dependent vectors that can be removed. Here, the $1$st and $2$nd columns are pivot columns, while the $3$rd column is a non-pivot column.

Remember that we need to pick the pivot columns from the *original matrix*, not from the reduced one.

The $1$st and $2$nd columns from the original matrix are $\mathbf{a}_1$ and $\mathbf{a}_2.$ So, a basis of $\textrm{Col}(A)$ is $\{ \mathbf{a}_1, \mathbf{a}_2 \},$ that is to say,

$$
\mathcal{B}=\left\{ \begin{bmatrix} 2 \\ 1 \\ 3 \end{bmatrix}, \begin{bmatrix} -6 \\ -1 \\ 1 \end{bmatrix}\right\}.
$$
---
# Question 7.1.2

? Given the matrix
$A= \begin{bmatrix} 0 & 0 & 0 \\ 0 & 0 & 3 \\ 1 & 0 & 2 \end{bmatrix}.$ Find a basis $\mathcal B$ of $\textrm{Col}(A).$

1. $\mathcal{B}=\left\{ \begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix},  \begin{bmatrix} 0 \\ 3 \\ 2 \end{bmatrix}\right\}$ {correct}
2. $\mathcal{B}=\left\{ \begin{bmatrix} 2 \\ 3 \\ 0 \end{bmatrix}\right\}$
3. $\mathcal{B}=\left\{ \begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix},  \begin{bmatrix} 0 \\ 0 \\ 0 \end{bmatrix}\right\}$
4. $\mathcal{B}=\left\{ \begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix},  \begin{bmatrix} 0 \\ 3 \\ 2 \end{bmatrix}, \begin{bmatrix} 0 \\ 0 \\ 0 \end{bmatrix} \right\}$
5. $\mathcal{B}=\left\{ \begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix}\right\}$

**Explain:** In order to find a basis of $\textrm{Col}(A),$ we need to reduce the matrix $A$ to row echelon form:

$$
\begin{align*}
A &= \begin{bmatrix} 0 & 0 & 0 \\ 0 & 0 & 3 \\ 1 & 0 & 2 \end{bmatrix} & R_1 &\leftrightarrow R_3 \\[5pt]
&\sim \begin{bmatrix} 1 & 0 & 2 \\ 0 & 0 & 3 \\ 0 & 0 & 0 \end{bmatrix}
\end{align*}
$$

The pivot columns correspond to linearly independent vectors, while the non-pivot columns correspond to linearly dependent vectors that can be removed. Here, the $1$st and $3$rd columns are pivot columns, while the $2$nd column (the zero column) is a non-pivot column.

Remember that we need to pick the pivot columns from the *original matrix*, not from the reduced one.

The $1$st and $3$rd columns from the original matrix are $\mathbf{a}_1$ and $\mathbf{a}_3.$ So, a basis of $\textrm{Col}(A)$ is $\{ \mathbf{a}_1, \mathbf{a}_3 \},$ that is to say,

$$
\mathcal{B}=\left\{ \begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix}, \begin{bmatrix} 0 \\ 3 \\ 2 \end{bmatrix}\right\}.
$$

Note that a set containing the zero vector is linearly dependent, so it can never be a basis.
---
# Question 7.1.3

? Consider the matrix $A=\begin{bmatrix} 1 & 2 & 3 \\ 2 & 4 & 1 \\ 3 & 6 & 4 \end{bmatrix}.$ Find a basis $\mathcal B$ of $\textrm{Col}(A).$

1. $\mathcal{B}=\left\{ \begin{bmatrix} 1 \\ 2 \\ 3 \end{bmatrix}, \begin{bmatrix} 2 \\ 4 \\ 6 \end{bmatrix} \right\}$
2. $\mathcal{B}=\left\{ \begin{bmatrix} 1 \\ 2 \\ 3 \end{bmatrix}, \begin{bmatrix} 3 \\ 1 \\ 4 \end{bmatrix} \right\}$ {correct}
3. $\mathcal{B}=\left\{ \begin{bmatrix} 1 \\ 2 \\ 3 \end{bmatrix} \right\}$
4. $\mathcal{B}=\left\{ \begin{bmatrix} 1 \\ 2 \\ 3 \end{bmatrix}, \begin{bmatrix} 2 \\ 4 \\ 6 \end{bmatrix}, \begin{bmatrix} 3 \\ 1 \\ 4 \end{bmatrix} \right\}$
5. $\mathcal{B}=\left\{ \begin{bmatrix} 1 \\ 2 \\ 3 \end{bmatrix}, \begin{bmatrix} 0 \\ 1 \\ 0 \end{bmatrix} \right\}$

**Explain:** In order to find a basis of $\textrm{Col}(A),$ we need to reduce the matrix $A$ to row echelon form:

$$
\begin{align*}
A &= \begin{bmatrix} 1 & 2 & 3 \\ 2 & 4 & 1 \\ 3 & 6 & 4 \end{bmatrix} & \begin{array}{l} R_2 := R_2+(-2)R_1 \\ R_3 := R_3+(-3)R_1 \end{array} \\[5pt]
&\sim \begin{bmatrix} 1 & 2 & 3 \\ 0 & 0 & -5 \\ 0 & 0 & -5 \end{bmatrix} & R_3 &:= R_3+(-1)R_2 \\[5pt]
&\sim \begin{bmatrix} 1 & 2 & 3 \\ 0 & 0 & -5 \\ 0 & 0 & 0 \end{bmatrix}
\end{align*}
$$

The pivot columns correspond to linearly independent vectors, while the non-pivot columns correspond to linearly dependent vectors that can be removed. Here, the $1$st and $3$rd columns are pivot columns, while the $2$nd column is a non-pivot column.

Remember that we need to pick the pivot columns from the *original matrix*, not from the reduced one.

The $1$st and $3$rd columns from the original matrix are $\mathbf{a}_1$ and $\mathbf{a}_3.$ So, a basis of $\textrm{Col}(A)$ is $\{ \mathbf{a}_1, \mathbf{a}_3 \},$ that is to say,

$$
\mathcal{B}=\left\{ \begin{bmatrix} 1 \\ 2 \\ 3 \end{bmatrix}, \begin{bmatrix} 3 \\ 1 \\ 4 \end{bmatrix} \right\}.
$$
---
# Question 7.1.4

? Given the matrix $A=\begin{bmatrix} 1 & 0 & 2 \\ 0 & 1 & 3 \\ 0 & 0 & 0 \end{bmatrix},$ find a basis $\mathcal B$ of $\textrm{Col}(A).$

1. $\mathcal{B}=\left\{ \begin{bmatrix} 1 \\ 0 \\ 2 \end{bmatrix}, \begin{bmatrix} 0 \\ 1 \\ 3 \end{bmatrix} \right\}$
2. $\mathcal{B}=\left\{ \begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix}, \begin{bmatrix} 0 \\ 1 \\ 0 \end{bmatrix}, \begin{bmatrix} 2 \\ 3 \\ 0 \end{bmatrix} \right\}$
3. $\mathcal{B}=\left\{ \begin{bmatrix} 2 \\ 3 \\ 0 \end{bmatrix} \right\}$
4. $\mathcal{B}=\left\{ \begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix}, \begin{bmatrix} 0 \\ 1 \\ 0 \end{bmatrix} \right\}$ {correct}
5. $\mathcal{B}=\left\{ \begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix} \right\}$

**Explain:** In order to find a basis of $\textrm{Col}(A),$ we need $A$ in row echelon form. The matrix

$$
A = \begin{bmatrix} 1 & 0 & 2 \\ 0 & 1 & 3 \\ 0 & 0 & 0 \end{bmatrix}
$$

is already in (reduced) row echelon form, so no row operations are needed.

The pivot columns correspond to linearly independent vectors, while the non-pivot columns correspond to linearly dependent vectors that can be removed. Here, the $1$st and $2$nd columns are pivot columns, while the $3$rd column is a non-pivot column.

Remember that we need to pick the pivot columns from the *original matrix*, not from the reduced one. Here they are the same, since $A$ is already reduced.

The $1$st and $2$nd columns of $A$ are $\mathbf{a}_1$ and $\mathbf{a}_2.$ So, a basis of $\textrm{Col}(A)$ is $\{ \mathbf{a}_1, \mathbf{a}_2 \},$ that is to say,

$$
\mathcal{B}=\left\{ \begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix}, \begin{bmatrix} 0 \\ 1 \\ 0 \end{bmatrix} \right\}.
$$

Watch out: the vectors $\begin{bmatrix} 1 \\ 0 \\ 2 \end{bmatrix}$ and $\begin{bmatrix} 0 \\ 1 \\ 3 \end{bmatrix}$ are the *rows* of $A,$ not its columns.
---
# Back · Section 7 · Worked example 2

Finding a basis of the column space: worked example 2

Determining Whether a Given Set Is a Basis of the Column Space of a Matrix With Two Rows
---
# Question 7.2.1

? The matrix $A$ is given below. Let $\mathbf{a}_1$, $\mathbf{a}_2$, and $\mathbf{a}_3$ are the respective columns of $A.$ Determine if $\mathcal{B}=\{\mathbf{a}_1,\mathbf{a}_3\}$ is a basis of $\textrm{Col}(A).$
If that is the case, find $x_1 \cdot x_3$, where $\mathbf{a}_2=x_1\mathbf{a}_1+x_3\mathbf{a}_3.$

$$
A=
\begin{bmatrix}
		1 & 3 & 4 \\
		-2 & -6 & 5
\end{bmatrix}
$$

1. $0$ {correct}
2. $9$
3. $\{\mathbf{a}_1,\mathbf{a}_3\}$ is not a basis of $\textrm{Col}(A)$
4. $-2$
5. $\dfrac{5}{4}$

**Explain:** First, we reduce the matrix $A$ to reduced row echelon form (RREF):

$$
\begin{align*}
A &= \begin{bmatrix} 1 & 3 & 4 \\ -2 & -6 & 5 \end{bmatrix} & R_2 &:= R_2+2R_1 \\[5pt]
&\sim \begin{bmatrix} 1 & 3 & 4 \\ 0 & 0 & 13 \end{bmatrix} & R_2 &:= \dfrac{1}{13}R_2 \\[5pt]
&\sim \begin{bmatrix} 1 & 3 & 4 \\ 0 & 0 & 1 \end{bmatrix} & R_1 &:= R_1+(-4)R_2 \\[5pt]
&\sim \begin{bmatrix} 1 & 3 & 0 \\ 0 & 0 & 1 \end{bmatrix}
\end{align*}
$$

From the matrix above, we see that the pivot columns are the $1$st and $3$rd columns. So, a basis of $\textrm{Col}(A)$ is $\{\mathbf{a}_1,\mathbf{a}_3 \},$ that is to say,

$$
\mathcal{B}=\left\{ \begin{bmatrix} 1 \\ -2 \end{bmatrix}, \begin{bmatrix} 4 \\ 5 \end{bmatrix}\right\}.
$$

Now, since the $2$nd column of the reduced matrix is a non-pivot column, the entries in that column tell us the coefficients needed to express $\mathbf{a}_2$ as a linear combination of the pivot columns of the original matrix. So, we have

$$
\underbrace{\begin{bmatrix} 3 \\ -6 \end{bmatrix}}_{\mathbf{a}_2} = \underbrace{(3)}_{x_1}\cdot \underbrace{\begin{bmatrix} 1 \\ -2 \end{bmatrix}}_{\mathbf{a}_1} + \underbrace{(0)}_{x_3}\cdot \underbrace{\begin{bmatrix} 4 \\ 5 \end{bmatrix}}_{\mathbf{a}_3}.
$$

This gives us $x_1 \cdot x_3 = 3 \cdot 0 = 0.$
---
# Question 7.2.2

? The matrix $A$ is given below. Let $\mathbf{a}_1$, $\mathbf{a}_2$, and $\mathbf{a}_3$ be the respective columns of $A.$ Determine if $\mathcal{B}=\{\mathbf{a}_1,\mathbf{a}_2\}$ is a basis of $\textrm{Col}(A).$ If that is the case, find $x_1 \cdot x_2$, where $\mathbf{a}_3=x_1\mathbf{a}_1+x_2\mathbf{a}_2.$

$$
A=
\begin{bmatrix}
		1 & 0 & -1 \\
		0 & -2 & -6
\end{bmatrix}
$$

1. $1$
2. $\{\mathbf{a}_1,\mathbf{a}_2\}$ is not a basis of $\textrm{Col}(A)$
3. $-3$ {correct}
4. $\dfrac{3}{5}$
5. $3$

**Explain:** First, we reduce the matrix $A$ to reduced row echelon form (RREF):

$$
\begin{align*}
A &= \begin{bmatrix} 1 & 0 & -1 \\ 0 & -2 & -6 \end{bmatrix} & R_2 &:= \left(-\dfrac{1}{2}\right)R_2 \\[5pt]
&\sim \begin{bmatrix} 1 & 0 & -1 \\ 0 & 1 & 3 \end{bmatrix}
\end{align*}
$$

From the matrix above, we see that the pivot columns are the $1$st and $2$nd columns. So, a basis of $\textrm{Col}(A)$ is $\{\mathbf{a}_1,\mathbf{a}_2 \},$ that is to say,

$$
\mathcal{B}=\left\{ \begin{bmatrix} 1 \\ 0 \end{bmatrix}, \begin{bmatrix} 0 \\ -2 \end{bmatrix}\right\}.
$$

Now, since the $3$rd column of the reduced matrix is a non-pivot column, the entries in that column tell us the coefficients needed to express $\mathbf{a}_3$ as a linear combination of the other columns in the original matrix. So, we have

$$
\underbrace{\begin{bmatrix} -1 \\ -6 \end{bmatrix}}_{\mathbf{a}_3} = \underbrace{(-1)}_{x_1}\cdot \underbrace{\begin{bmatrix} 1 \\ 0 \end{bmatrix}}_{\mathbf{a}_1} + \underbrace{(3)}_{x_2}\cdot \underbrace{\begin{bmatrix} 0 \\ -2 \end{bmatrix}}_{\mathbf{a}_2}.
$$

This gives us $x_1 \cdot x_2 = (-1) \cdot 3 = -3.$
---
# Question 7.2.3

? Let $\mathbf a_1,\mathbf a_2,\mathbf a_3$ be the columns of $A=\begin{bmatrix} 1 & 1 & 3 \\ 2 & -1 & 0 \end{bmatrix}.$ Determine if $\mathcal{B}=\{\mathbf{a}_1,\mathbf{a}_2\}$ is a basis of $\textrm{Col}(A).$ If so, find $x_1 \cdot x_2$, where $\mathbf{a}_3=x_1\mathbf{a}_1+x_2\mathbf{a}_2.$

1. $2$ {correct}
2. $-2$
3. $\{\mathbf{a}_1,\mathbf{a}_2\}$ is not a basis of $\textrm{Col}(A)$
4. $3$
5. $0$

**Explain:** First, we reduce the matrix $A$ to reduced row echelon form (RREF):

$$
\begin{align*}
A &= \begin{bmatrix} 1 & 1 & 3 \\ 2 & -1 & 0 \end{bmatrix} & R_2 &:= R_2+(-2)R_1 \\[5pt]
&\sim \begin{bmatrix} 1 & 1 & 3 \\ 0 & -3 & -6 \end{bmatrix} & R_2 &:= \left(-\dfrac{1}{3}\right)R_2 \\[5pt]
&\sim \begin{bmatrix} 1 & 1 & 3 \\ 0 & 1 & 2 \end{bmatrix} & R_1 &:= R_1+(-1)R_2 \\[5pt]
&\sim \begin{bmatrix} 1 & 0 & 1 \\ 0 & 1 & 2 \end{bmatrix}
\end{align*}
$$

From the matrix above, we see that the pivot columns are the $1$st and $2$nd columns. So, a basis of $\textrm{Col}(A)$ is $\{\mathbf{a}_1,\mathbf{a}_2 \},$ that is to say,

$$
\mathcal{B}=\left\{ \begin{bmatrix} 1 \\ 2 \end{bmatrix}, \begin{bmatrix} 1 \\ -1 \end{bmatrix}\right\}.
$$

Now, since the $3$rd column of the reduced matrix is a non-pivot column, the entries in that column tell us the coefficients needed to express $\mathbf{a}_3$ as a linear combination of the other columns in the original matrix. So, we have

$$
\underbrace{\begin{bmatrix} 3 \\ 0 \end{bmatrix}}_{\mathbf{a}_3} = \underbrace{(1)}_{x_1}\cdot \underbrace{\begin{bmatrix} 1 \\ 2 \end{bmatrix}}_{\mathbf{a}_1} + \underbrace{(2)}_{x_2}\cdot \underbrace{\begin{bmatrix} 1 \\ -1 \end{bmatrix}}_{\mathbf{a}_2}.
$$

This gives us $x_1 \cdot x_2 = 1 \cdot 2 = 2.$
---
# Question 7.2.4

? Let $\mathbf a_1,\mathbf a_2,\mathbf a_3$ be the columns of $A=\begin{bmatrix} 2 & 4 & 1 \\ 1 & 2 & 3 \end{bmatrix}.$ Determine if $\mathcal{B}=\{\mathbf{a}_1,\mathbf{a}_2\}$ is a basis of $\textrm{Col}(A).$ If so, find $x_1 \cdot x_2$, where $\mathbf{a}_3=x_1\mathbf{a}_1+x_2\mathbf{a}_2.$

1. $0$
2. $\dfrac{1}{2}$
3. $-1$
4. $5$
5. $\{\mathbf{a}_1,\mathbf{a}_2\}$ is not a basis of $\textrm{Col}(A)$ {correct}

**Explain:** First, we reduce the matrix $A$ to reduced row echelon form (RREF):

$$
\begin{align*}
A &= \begin{bmatrix} 2 & 4 & 1 \\ 1 & 2 & 3 \end{bmatrix} & R_1 &\leftrightarrow R_2 \\[5pt]
&\sim \begin{bmatrix} 1 & 2 & 3 \\ 2 & 4 & 1 \end{bmatrix} & R_2 &:= R_2+(-2)R_1 \\[5pt]
&\sim \begin{bmatrix} 1 & 2 & 3 \\ 0 & 0 & -5 \end{bmatrix} & R_2 &:= \left(-\dfrac{1}{5}\right)R_2 \\[5pt]
&\sim \begin{bmatrix} 1 & 2 & 3 \\ 0 & 0 & 1 \end{bmatrix} & R_1 &:= R_1+(-3)R_2 \\[5pt]
&\sim \begin{bmatrix} 1 & 2 & 0 \\ 0 & 0 & 1 \end{bmatrix}
\end{align*}
$$

From the matrix above, we see that the pivot columns are the $1$st and $3$rd columns, so a basis of $\textrm{Col}(A)$ is $\{\mathbf{a}_1,\mathbf{a}_3 \}.$

The $2$nd column is a non-pivot column, and its entries tell us that

$$
\underbrace{\begin{bmatrix} 4 \\ 2 \end{bmatrix}}_{\mathbf{a}_2} = 2\cdot \underbrace{\begin{bmatrix} 2 \\ 1 \end{bmatrix}}_{\mathbf{a}_1}.
$$

So $\{\mathbf{a}_1,\mathbf{a}_2\}$ is linearly dependent, and a linearly dependent set can't be a basis.

Therefore, $\{\mathbf{a}_1,\mathbf{a}_2\}$ is not a basis of $\textrm{Col}(A).$
---
# Back · Section 7 · Worked example 3

Finding a basis of the column space: worked example 3

Determining Whether a Given Set Is a Basis of the Column Space of a Matrix For a Larger Matrix
---
# Question 7.3.1

? The matrix $A$ is given below. Let $\mathbf{a}_1$, $\mathbf{a}_2$,  $\mathbf{a}_3$ and $\mathbf{a}_4$ be the respective columns of $A.$
Determine if $\mathcal{B}=\{\mathbf{a}_1,\mathbf{a}_2\}$ is a basis of $\textrm{Col}(A).$
If that is the case, find $x_1 \cdot x_2$, where $\mathbf{a}_4 = x_1\mathbf{a}_1 + x_2\mathbf{a}_2.$

$$
A=
\begin{bmatrix}
		1 & 0 & 2 & 1 \\
		0 & 5 & 10 & 5 \\
		1 & 0 & 2 & 2
\end{bmatrix}
$$

1. $-8$
2. $\{ \mathbf{a}_1,\mathbf{a}_2 \}$ is not a basis of $\textrm{Col}(A)$ {correct}
3. $15$
4. $4$
5. $-6$

**Explain:** First, we reduce the matrix $A$ to reduced row echelon form (RREF):

$$
\begin{align*}
A &= \begin{bmatrix} 1 & 0 & 2 & 1 \\ 0 & 5 & 10 & 5 \\ 1 & 0 & 2 & 2 \end{bmatrix} & \begin{array}{l} R_2 := \dfrac{1}{5}R_2 \\ R_3 := R_3+(-1)R_1 \end{array} \\[5pt]
&\sim \begin{bmatrix} 1 & 0 & 2 & 1 \\ 0 & 1 & 2 & 1 \\ 0 & 0 & 0 & 1 \end{bmatrix} & \begin{array}{l} R_1 := R_1+(-1)R_3 \\ R_2 := R_2+(-1)R_3 \end{array} \\[5pt]
&\sim \begin{bmatrix} 1 & 0 & 2 & 0 \\ 0 & 1 & 2 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}
\end{align*}
$$

From the matrix above, we see that the pivot columns are the $1$st, $2$nd, and $4$th columns. So, a basis of $\textrm{Col}(A)$ is $\{\mathbf{a}_1,\mathbf{a}_2,\mathbf{a}_4 \},$ which has three vectors.

Since the $4$th column is a pivot column, $\mathbf{a}_4$ can't be written as a linear combination of $\mathbf{a}_1$ and $\mathbf{a}_2.$ So $\{\mathbf{a}_1,\mathbf{a}_2\}$ doesn't span $\textrm{Col}(A).$

Therefore, $\{ \mathbf{a}_1,\mathbf{a}_2 \}$ is not a basis of $\textrm{Col}(A).$
---
# Question 7.3.2

? The matrix $A$ is given below. Let $\mathbf{a}_1$, $\mathbf{a}_2$,  $\mathbf{a}_3$ and $\mathbf{a}_4$ be the respective columns of $A.$
Determine if $\mathcal{B}=\{\mathbf{a}_1,\mathbf{a}_2\}$ is a basis of $\textrm{Col}(A).$
If that is the case, find $x_1 \cdot x_2$, where $\mathbf{a}_4 = x_1\mathbf{a}_1 + x_2\mathbf{a}_2.$

$$
A=
\begin{bmatrix}
		1 & 2 & -1 & 0 \\
		0 & 4 & -4 & 4 \\
		3 & 5 & -2 & -1
\end{bmatrix}
$$

1. $-2$ {correct}
2. $11$
3. $-13$
4. $\{\mathbf{a}_1,\mathbf{a}_2\}$ is not a basis of $\textrm{Col}(A)$
5. $-11$

**Explain:** First, we reduce the matrix $A$ to reduced row echelon form (RREF):

$$
\begin{align*}
A &= \begin{bmatrix} 1 & 2 & -1 & 0 \\ 0 & 4 & -4 & 4 \\ 3 & 5 & -2 & -1 \end{bmatrix} & \begin{array}{l} R_2 := \dfrac{1}{4}R_2 \\ R_3 := R_3+(-3)R_1 \end{array} \\[5pt]
&\sim \begin{bmatrix} 1 & 2 & -1 & 0 \\ 0 & 1 & -1 & 1 \\ 0 & -1 & 1 & -1 \end{bmatrix} & R_3 &:= R_3+R_2 \\[5pt]
&\sim \begin{bmatrix} 1 & 2 & -1 & 0 \\ 0 & 1 & -1 & 1 \\ 0 & 0 & 0 & 0 \end{bmatrix} & R_1 &:= R_1+(-2)R_2 \\[5pt]
&\sim \begin{bmatrix} 1 & 0 & 1 & -2 \\ 0 & 1 & -1 & 1 \\ 0 & 0 & 0 & 0 \end{bmatrix}
\end{align*}
$$

From the matrix above, we see that the pivot columns are the $1$st and $2$nd columns. So, a basis of $\textrm{Col}(A)$ is $\{\mathbf{a}_1,\mathbf{a}_2 \},$ that is to say,

$$
\mathcal{B}=\left\{ \begin{bmatrix} 1 \\ 0 \\ 3 \end{bmatrix}, \begin{bmatrix} 2 \\ 4 \\ 5 \end{bmatrix}\right\}.
$$

Now, since the $4$th column of the reduced matrix is a non-pivot column, the entries in that column tell us the coefficients needed to express $\mathbf{a}_4$ as a linear combination of the pivot columns of the original matrix. So, we have

$$
\underbrace{\begin{bmatrix} 0 \\ 4 \\ -1 \end{bmatrix}}_{\mathbf{a}_4} = \underbrace{(-2)}_{x_1}\cdot \underbrace{\begin{bmatrix} 1 \\ 0 \\ 3 \end{bmatrix}}_{\mathbf{a}_1} + \underbrace{(1)}_{x_2}\cdot \underbrace{\begin{bmatrix} 2 \\ 4 \\ 5 \end{bmatrix}}_{\mathbf{a}_2}.
$$

This gives us $x_1 \cdot x_2 = (-2) \cdot 1 = -2.$
---
# Question 7.3.3

? Let $\mathbf a_1,\dots,\mathbf a_4$ be the columns of $A=\begin{bmatrix} 1 & 0 & 1 & 3 \\ 0 & 1 & 1 & 2 \\ 2 & 1 & 3 & 8 \end{bmatrix}.$ Determine if $\mathcal{B}=\{\mathbf{a}_1,\mathbf{a}_2\}$ is a basis of $\textrm{Col}(A).$ If so, find $x_1 \cdot x_2$, where $\mathbf{a}_4=x_1\mathbf{a}_1+x_2\mathbf{a}_2.$

1. $-6$
2. $\{\mathbf{a}_1,\mathbf{a}_2\}$ is not a basis of $\textrm{Col}(A)$
3. $6$ {correct}
4. $5$
5. $3$

**Explain:** First, we reduce the matrix $A$ to reduced row echelon form (RREF):

$$
\begin{align*}
A &= \begin{bmatrix} 1 & 0 & 1 & 3 \\ 0 & 1 & 1 & 2 \\ 2 & 1 & 3 & 8 \end{bmatrix} & R_3 &:= R_3+(-2)R_1 \\[5pt]
&\sim \begin{bmatrix} 1 & 0 & 1 & 3 \\ 0 & 1 & 1 & 2 \\ 0 & 1 & 1 & 2 \end{bmatrix} & R_3 &:= R_3+(-1)R_2 \\[5pt]
&\sim \begin{bmatrix} 1 & 0 & 1 & 3 \\ 0 & 1 & 1 & 2 \\ 0 & 0 & 0 & 0 \end{bmatrix}
\end{align*}
$$

From the matrix above, we see that the pivot columns are the $1$st and $2$nd columns. So, a basis of $\textrm{Col}(A)$ is $\{\mathbf{a}_1,\mathbf{a}_2 \},$ that is to say,

$$
\mathcal{B}=\left\{ \begin{bmatrix} 1 \\ 0 \\ 2 \end{bmatrix}, \begin{bmatrix} 0 \\ 1 \\ 1 \end{bmatrix}\right\}.
$$

Now, since the $4$th column of the reduced matrix is a non-pivot column, the entries in that column tell us the coefficients needed to express $\mathbf{a}_4$ as a linear combination of the pivot columns of the original matrix. So, we have

$$
\underbrace{\begin{bmatrix} 3 \\ 2 \\ 8 \end{bmatrix}}_{\mathbf{a}_4} = \underbrace{(3)}_{x_1}\cdot \underbrace{\begin{bmatrix} 1 \\ 0 \\ 2 \end{bmatrix}}_{\mathbf{a}_1} + \underbrace{(2)}_{x_2}\cdot \underbrace{\begin{bmatrix} 0 \\ 1 \\ 1 \end{bmatrix}}_{\mathbf{a}_2}.
$$

This gives us $x_1 \cdot x_2 = 3 \cdot 2 = 6.$
---
# Question 7.3.4

? Let $\mathbf a_1,\dots,\mathbf a_4$ be the columns of $A=\begin{bmatrix} 1 & 2 & 0 & 1 \\ 0 & 0 & 1 & 1 \\ 1 & 2 & 1 & 3 \end{bmatrix}.$ Determine if $\mathcal{B}=\{\mathbf{a}_1,\mathbf{a}_3\}$ is a basis of $\textrm{Col}(A).$ If so, find $x_1 \cdot x_3$, where $\mathbf{a}_4=x_1\mathbf{a}_1+x_3\mathbf{a}_3.$

1. $1$
2. $2$
3. $\{\mathbf{a}_1,\mathbf{a}_3\}$ is not a basis of $\textrm{Col}(A)$ {correct}
4. $-1$
5. $0$

**Explain:** First, we reduce the matrix $A$ to reduced row echelon form (RREF):

$$
\begin{align*}
A &= \begin{bmatrix} 1 & 2 & 0 & 1 \\ 0 & 0 & 1 & 1 \\ 1 & 2 & 1 & 3 \end{bmatrix} & R_3 &:= R_3+(-1)R_1 \\[5pt]
&\sim \begin{bmatrix} 1 & 2 & 0 & 1 \\ 0 & 0 & 1 & 1 \\ 0 & 0 & 1 & 2 \end{bmatrix} & R_3 &:= R_3+(-1)R_2 \\[5pt]
&\sim \begin{bmatrix} 1 & 2 & 0 & 1 \\ 0 & 0 & 1 & 1 \\ 0 & 0 & 0 & 1 \end{bmatrix} & \begin{array}{l} R_1 := R_1+(-1)R_3 \\ R_2 := R_2+(-1)R_3 \end{array} \\[5pt]
&\sim \begin{bmatrix} 1 & 2 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}
\end{align*}
$$

From the matrix above, we see that the pivot columns are the $1$st, $3$rd, and $4$th columns. So, a basis of $\textrm{Col}(A)$ is $\{\mathbf{a}_1,\mathbf{a}_3,\mathbf{a}_4 \},$ which has three vectors.

Since the $4$th column is a pivot column, $\mathbf{a}_4$ can't be written as a linear combination of $\mathbf{a}_1$ and $\mathbf{a}_3.$ So $\{\mathbf{a}_1,\mathbf{a}_3\}$ doesn't span $\textrm{Col}(A).$

Therefore, $\{\mathbf{a}_1,\mathbf{a}_3\}$ is not a basis of $\textrm{Col}(A).$
---
# Back · Section 8 · Worked example 1

Finding a basis of the null space: worked example 1

Finding a Basis for a Given Null Space
---
# Question 8.1.1

? Given that  $\textrm{Null}(A)=\left\{ \begin{bmatrix} -3x_3+2x_4 \\ 2x_3-5x_4\\  x_3 \\ x_4 \end{bmatrix} \: : \: x_3, x_4 \in \mathbb{R} \right\}$, find a basis for $\textrm{Null}(A).$

1. $\mathcal{B} =\left\{ \begin{bmatrix} 3 \\ -2\\ 0 \\ 1 \end{bmatrix}, \begin{bmatrix}  -2 \\ 5 \\ 1 \\ 0 \end{bmatrix} \right\}$
2. $\mathcal{B} =\left\{ \begin{bmatrix} -3 \\ -2 \\ 1 \\ 0 \end{bmatrix}, \begin{bmatrix}  2 \\ 5 \\ 0 \\ 1 \end{bmatrix} \right\}$
3. $\mathcal{B} =\left\{ \begin{bmatrix} -1 \\ -3 \\ 1 \\ 1 \end{bmatrix} \right\}$
4. $\mathcal{B} =\left\{ \begin{bmatrix} 3 \\ 2\\ 1 \\ 0 \end{bmatrix} \right\}$
5. $\mathcal{B} =\left\{ \begin{bmatrix} -3 \\ 2\\ 1 \\ 0 \end{bmatrix}, \begin{bmatrix}  2 \\ -5 \\ 0 \\ 1 \end{bmatrix} \right\}$ {correct}

**Explain:** Any vector in $\textrm{Null}(A)$ has the form

$$
\begin{bmatrix} -3x_3+2x_4 \\ 2x_3-5x_4 \\ x_3 \\ x_4 \end{bmatrix}, \qquad x_3, x_4 \in \mathbb{R}.
$$

Expanding, we get

$$
\begin{align*}
\begin{bmatrix} -3x_3+2x_4 \\ 2x_3-5x_4 \\ x_3 \\ x_4 \end{bmatrix} &= \begin{bmatrix} -3x_3 \\ 2x_3 \\ x_3 \\ 0 \end{bmatrix} + \begin{bmatrix} 2x_4 \\ -5x_4 \\ 0 \\ x_4 \end{bmatrix} \\[5pt]
&= x_3 \begin{bmatrix} -3 \\ 2 \\ 1 \\ 0 \end{bmatrix} + x_4 \begin{bmatrix} 2 \\ -5 \\ 0 \\ 1 \end{bmatrix}.
\end{align*}
$$

Therefore, a basis for $\textrm{Null}(A)$ is

$$
\mathcal{B} = \left\{ \begin{bmatrix} -3 \\ 2 \\ 1 \\ 0 \end{bmatrix}, \begin{bmatrix} 2 \\ -5 \\ 0 \\ 1 \end{bmatrix} \right\}
$$

since it is a linearly independent set and its vectors generate $\textrm{Null}(A).$
---
# Question 8.1.2

? Given that  $\textrm{Null}(A)=\left\{ \begin{bmatrix} -3x_3 \\ 4x_3 \\ x_3 \end{bmatrix} \: : \: x_3 \in \mathbb{R} \right\}$, find a basis for $\textrm{Null}(A).$

1. $\mathcal{B} =\left\{ \begin{bmatrix} 3 \\ -4 \\ 1 \end{bmatrix} \right\}$
2. $\mathcal{B} =\left\{ \begin{bmatrix} -3 \\ 0 \\ 0 \end{bmatrix}, \begin{bmatrix} 0 \\ 4 \\ 1 \end{bmatrix} \right\}$
3. $\mathcal{B} =\left\{ \begin{bmatrix} 3 \\ 0 \\ 1 \end{bmatrix}, \begin{bmatrix} 0 \\ -4 \\ 0 \end{bmatrix} \right\}$
4. $\mathcal{B} =\left\{ \begin{bmatrix} -3 \\ 4 \\ 1\end{bmatrix} \right\}$ {correct}
5. $\mathcal{B} =\left\{ \begin{bmatrix} -3 \\ 4 \\ -1 \end{bmatrix} \right\}$

**Explain:** Any vector in $\textrm{Null}(A)$ has the form

$$
\begin{bmatrix} -3x_3 \\ 4x_3 \\ x_3 \end{bmatrix}, \qquad x_3 \in \mathbb{R}.
$$

Factoring out $x_3,$ we get

$$
\begin{bmatrix} -3x_3 \\ 4x_3 \\ x_3 \end{bmatrix} = x_3 \begin{bmatrix} -3 \\ 4 \\ 1 \end{bmatrix}.
$$

Therefore, a basis for $\textrm{Null}(A)$ is

$$
\mathcal{B} = \left\{ \begin{bmatrix} -3 \\ 4 \\ 1 \end{bmatrix} \right\}
$$

since it is a linearly independent set and its vector generates $\textrm{Null}(A).$
---
# Question 8.1.3

? Given that $\textrm{Null}(A)=\left\{ \begin{bmatrix} 2x_3-x_4 \\ -x_3+4x_4 \\ x_3 \\ x_4 \end{bmatrix} : x_3, x_4 \in \mathbb{R} \right\}$, find a basis for $\textrm{Null}(A).$

1. $\mathcal{B}=\left\{ \begin{bmatrix} 2 \\ -1 \\ 0 \\ 1 \end{bmatrix}, \begin{bmatrix} -1 \\ 4 \\ 1 \\ 0 \end{bmatrix} \right\}$
2. $\mathcal{B}=\left\{ \begin{bmatrix} 2 \\ -1 \\ 1 \\ 0 \end{bmatrix}, \begin{bmatrix} -1 \\ 4 \\ 0 \\ 1 \end{bmatrix} \right\}$ {correct}
3. $\mathcal{B}=\left\{ \begin{bmatrix} 1 \\ 3 \\ 1 \\ 1 \end{bmatrix} \right\}$
4. $\mathcal{B}=\left\{ \begin{bmatrix} 2 \\ -1 \\ 1 \\ 0 \end{bmatrix} \right\}$
5. $\mathcal{B}=\left\{ \begin{bmatrix} -2 \\ 1 \\ 1 \\ 0 \end{bmatrix}, \begin{bmatrix} 1 \\ -4 \\ 0 \\ 1 \end{bmatrix} \right\}$

**Explain:** Any vector in $\textrm{Null}(A)$ has the form

$$
\begin{bmatrix} 2x_3-x_4 \\ -x_3+4x_4 \\ x_3 \\ x_4 \end{bmatrix}, \qquad x_3, x_4 \in \mathbb{R}.
$$

Expanding, we get

$$
\begin{align*}
\begin{bmatrix} 2x_3-x_4 \\ -x_3+4x_4 \\ x_3 \\ x_4 \end{bmatrix} &= \begin{bmatrix} 2x_3 \\ -x_3 \\ x_3 \\ 0 \end{bmatrix} + \begin{bmatrix} -x_4 \\ 4x_4 \\ 0 \\ x_4 \end{bmatrix} \\[5pt]
&= x_3 \begin{bmatrix} 2 \\ -1 \\ 1 \\ 0 \end{bmatrix} + x_4 \begin{bmatrix} -1 \\ 4 \\ 0 \\ 1 \end{bmatrix}.
\end{align*}
$$

Therefore, a basis for $\textrm{Null}(A)$ is

$$
\mathcal{B} = \left\{ \begin{bmatrix} 2 \\ -1 \\ 1 \\ 0 \end{bmatrix}, \begin{bmatrix} -1 \\ 4 \\ 0 \\ 1 \end{bmatrix} \right\}
$$

since it is a linearly independent set and its vectors generate $\textrm{Null}(A).$
---
# Question 8.1.4

? Given that $\textrm{Null}(A)=\left\{ \begin{bmatrix} x_2-2x_4 \\ x_2 \\ 3x_4 \\ x_4 \end{bmatrix} : x_2, x_4 \in \mathbb{R} \right\}$, find a basis for $\textrm{Null}(A).$

1. $\mathcal{B}=\left\{ \begin{bmatrix} 1 \\ 1 \\ 0 \\ 0 \end{bmatrix}, \begin{bmatrix} -2 \\ 0 \\ 3 \\ 1 \end{bmatrix} \right\}$ {correct}
2. $\mathcal{B}=\left\{ \begin{bmatrix} 1 \\ 0 \\ 0 \\ 0 \end{bmatrix}, \begin{bmatrix} -2 \\ 0 \\ 3 \\ 1 \end{bmatrix} \right\}$
3. $\mathcal{B}=\left\{ \begin{bmatrix} -1 \\ 1 \\ 3 \\ 1 \end{bmatrix} \right\}$
4. $\mathcal{B}=\left\{ \begin{bmatrix} 1 \\ 1 \\ 3 \\ 1 \end{bmatrix}, \begin{bmatrix} -2 \\ 0 \\ 0 \\ 0 \end{bmatrix} \right\}$
5. $\mathcal{B}=\left\{ \begin{bmatrix} 1 \\ 1 \\ 0 \\ 0 \end{bmatrix} \right\}$

**Explain:** Any vector in $\textrm{Null}(A)$ has the form

$$
\begin{bmatrix} x_2-2x_4 \\ x_2 \\ 3x_4 \\ x_4 \end{bmatrix}, \qquad x_2, x_4 \in \mathbb{R}.
$$

Expanding, we get

$$
\begin{align*}
\begin{bmatrix} x_2-2x_4 \\ x_2 \\ 3x_4 \\ x_4 \end{bmatrix} &= \begin{bmatrix} x_2 \\ x_2 \\ 0 \\ 0 \end{bmatrix} + \begin{bmatrix} -2x_4 \\ 0 \\ 3x_4 \\ x_4 \end{bmatrix} \\[5pt]
&= x_2 \begin{bmatrix} 1 \\ 1 \\ 0 \\ 0 \end{bmatrix} + x_4 \begin{bmatrix} -2 \\ 0 \\ 3 \\ 1 \end{bmatrix}.
\end{align*}
$$

Therefore, a basis for $\textrm{Null}(A)$ is

$$
\mathcal{B} = \left\{ \begin{bmatrix} 1 \\ 1 \\ 0 \\ 0 \end{bmatrix}, \begin{bmatrix} -2 \\ 0 \\ 3 \\ 1 \end{bmatrix} \right\}
$$

since it is a linearly independent set and its vectors generate $\textrm{Null}(A).$
---
# Back · Section 8 · Worked example 2

Finding a basis of the null space: worked example 2

Finding a Basis for the Null Space of a Matrix Given in Reduced Row Echelon Form
---
# Question 8.2.1

? Find a basis of the the null space of the matrix $A=\begin{bmatrix} 1 & 0 & 0  & -4 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 1  & 5 \end{bmatrix}.$

1. $\mathcal{B}=\left\{ \begin{bmatrix} 4 \\ 0 \\ 0 \\ 1 \end{bmatrix},  \begin{bmatrix} 0 \\ 0 \\ -5 \\ 0\end{bmatrix} \right\}$
2. $\mathcal{B}=\left\{ \begin{bmatrix} -8 \\ 1 \\ 5 \\ 1 \end{bmatrix} \right\}$
3. $\mathcal{B}=\left\{ \begin{bmatrix} -8 \\ 0 \\ 5 \\ 1 \end{bmatrix} \right\}$
4. $\mathcal{B}=\{\,\}$
5. $\mathcal{B}=\left\{ \begin{bmatrix} 4 \\ 0 \\ -5 \\ 1 \end{bmatrix} \right\}$ {correct}

**Explain:** To find a basis of $\textrm{Null}(A),$ we need to solve the equation $A\mathbf{x} = \mathbf{0}$ and express the solution as a linear combination of linearly independent vectors. Those vectors form a basis of $\textrm{Null}(A).$

The given matrix is already in reduced row echelon form. So, the equation $A\mathbf{x}=\mathbf{0}$ corresponds to the following system:

$$
\begin{cases} x_1-4x_4 = 0 \\ x_2 = 0 \\ x_3+5x_4 = 0 \end{cases}
\qquad \Longrightarrow \qquad
\begin{cases} x_1= 4x_4 \\ x_2 = 0 \\ x_3= -5x_4 \end{cases}
$$

Here, $x_1,$ $x_2,$ and $x_3$ are basic variables corresponding to the pivot columns ($1$st, $2$nd, and $3$rd) and $x_4$ is a free variable corresponding to the non-pivot column. Therefore, if $\mathbf{x} \in \textrm{Null}(A),$ then

$$
\begin{align*}
\begin{bmatrix} x_1 \\ x_2 \\ x_3 \\ x_4 \end{bmatrix} &= \begin{bmatrix} 4x_4 \\ 0 \\ -5x_4 \\ x_4 \end{bmatrix} \\[5pt] &= x_4 \begin{bmatrix} 4 \\ 0 \\ -5 \\ 1 \end{bmatrix}, \qquad x_4 \in \mathbb{R}.
\end{align*}
$$

This implies that

$$
\mathcal{B} = \left\{ \begin{bmatrix} 4 \\ 0 \\ -5 \\ 1 \end{bmatrix} \right\}
$$

is a basis of $\textrm{Null}(A)$ since it is a linearly independent set and its vector generates $\textrm{Null}(A).$
---
# Question 8.2.2

? Find a basis of the null space of the matrix $A=\begin{bmatrix} 1 & 0 & 0  & -1 \\ 0 & 1 & 0 & 2 \\ 0 & 0 & 1  & -3 \end{bmatrix}.$

1. $\mathcal{B}=\left\{ \begin{bmatrix} 1 \\ 0  \\ 0  \\1 \end{bmatrix},  \begin{bmatrix} 0 \\ 2 \\ -3 \\ 0\end{bmatrix} \right\}$
2. $\mathcal{B}=\left\{ \begin{bmatrix}  -1 \\ 2 \\ -3 \end{bmatrix} \right\}$
3. $\mathcal{B}=\left\{ \begin{bmatrix} 1 \\ 2 \\ 3 \\ -1 \end{bmatrix} \right\}$
4. $\mathcal{B}=\{\,\}$
5. $\mathcal{B}=\left\{ \begin{bmatrix} 1 \\ -2 \\ 3 \\ 1 \end{bmatrix} \right\}$ {correct}

**Explain:** To find a basis of $\textrm{Null}(A),$ we need to solve the equation $A\mathbf{x} = \mathbf{0}$ and express the solution as a linear combination of linearly independent vectors. Those vectors form a basis of $\textrm{Null}(A).$

The given matrix is already in reduced row echelon form. So, the equation $A\mathbf{x}=\mathbf{0}$ corresponds to the following system:

$$
\begin{cases} x_1-x_4 = 0 \\ x_2+2x_4 = 0 \\ x_3-3x_4 = 0 \end{cases}
\qquad \Longrightarrow \qquad
\begin{cases} x_1= x_4 \\ x_2 = -2x_4 \\ x_3= 3x_4 \end{cases}
$$

Here, $x_1,$ $x_2,$ and $x_3$ are basic variables corresponding to the pivot columns ($1$st, $2$nd, and $3$rd) and $x_4$ is a free variable corresponding to the non-pivot column. Therefore, if $\mathbf{x} \in \textrm{Null}(A),$ then

$$
\begin{align*}
\begin{bmatrix} x_1 \\ x_2 \\ x_3 \\ x_4 \end{bmatrix} &= \begin{bmatrix} x_4 \\ -2x_4 \\ 3x_4 \\ x_4 \end{bmatrix} \\[5pt] &= x_4 \begin{bmatrix} 1 \\ -2 \\ 3 \\ 1 \end{bmatrix}, \qquad x_4 \in \mathbb{R}.
\end{align*}
$$

This implies that

$$
\mathcal{B} = \left\{ \begin{bmatrix} 1 \\ -2 \\ 3 \\ 1 \end{bmatrix} \right\}
$$

is a basis of $\textrm{Null}(A)$ since it is a linearly independent set and its vector generates $\textrm{Null}(A).$
---
# Question 8.2.3

? Find a basis of the null space of $A=\begin{bmatrix} 1 & 0 & 2 & 0 \\ 0 & 1 & -3 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}.$

1. $\mathcal{B}=\left\{ \begin{bmatrix} -2 \\ 3 \\ 1 \\ 1 \end{bmatrix} \right\}$
2. $\mathcal{B}=\left\{ \begin{bmatrix} 2 \\ -3 \\ 1 \\ 0 \end{bmatrix} \right\}$
3. $\mathcal{B}=\{\,\}$
4. $\mathcal{B}=\left\{ \begin{bmatrix} -2 \\ 3 \\ 1 \\ 0 \end{bmatrix} \right\}$ {correct}
5. $\mathcal{B}=\left\{ \begin{bmatrix} -2 \\ 3 \\ 0 \\ 0 \end{bmatrix}, \begin{bmatrix} 0 \\ 0 \\ 1 \\ 0 \end{bmatrix} \right\}$

**Explain:** To find a basis of $\textrm{Null}(A),$ we need to solve the equation $A\mathbf{x} = \mathbf{0}$ and express the solution as a linear combination of linearly independent vectors. Those vectors form a basis of $\textrm{Null}(A).$

The given matrix is already in reduced row echelon form. So, the equation $A\mathbf{x}=\mathbf{0}$ corresponds to the following system:

$$
\begin{cases} x_1+2x_3 = 0 \\ x_2-3x_3 = 0 \\ x_4 = 0 \end{cases}
\qquad \Longrightarrow \qquad
\begin{cases} x_1= -2x_3 \\ x_2 = 3x_3 \\ x_4= 0 \end{cases}
$$

Here, $x_1,$ $x_2,$ and $x_4$ are basic variables corresponding to the pivot columns ($1$st, $2$nd, and $4$th) and $x_3$ is a free variable corresponding to the non-pivot column. Therefore, if $\mathbf{x} \in \textrm{Null}(A),$ then

$$
\begin{align*}
\begin{bmatrix} x_1 \\ x_2 \\ x_3 \\ x_4 \end{bmatrix} &= \begin{bmatrix} -2x_3 \\ 3x_3 \\ x_3 \\ 0 \end{bmatrix} \\[5pt] &= x_3 \begin{bmatrix} -2 \\ 3 \\ 1 \\ 0 \end{bmatrix}, \qquad x_3 \in \mathbb{R}.
\end{align*}
$$

This implies that

$$
\mathcal{B} = \left\{ \begin{bmatrix} -2 \\ 3 \\ 1 \\ 0 \end{bmatrix} \right\}
$$

is a basis of $\textrm{Null}(A)$ since it is a linearly independent set and its vector generates $\textrm{Null}(A).$
---
# Question 8.2.4

? Find a basis of the null space of $A=\begin{bmatrix} 1 & -2 & 0 & 3 \\ 0 & 0 & 1 & -1 \end{bmatrix}.$

1. $\mathcal{B}=\left\{ \begin{bmatrix} 2 \\ 1 \\ 0 \\ 0 \end{bmatrix}, \begin{bmatrix} -3 \\ 0 \\ 1 \\ 1 \end{bmatrix} \right\}$ {correct}
2. $\mathcal{B}=\left\{ \begin{bmatrix} 2 \\ 1 \\ 0 \\ 0 \end{bmatrix} \right\}$
3. $\mathcal{B}=\left\{ \begin{bmatrix} -2 \\ 1 \\ 0 \\ 0 \end{bmatrix}, \begin{bmatrix} 3 \\ 0 \\ 1 \\ 1 \end{bmatrix} \right\}$
4. $\mathcal{B}=\left\{ \begin{bmatrix} -1 \\ 1 \\ 1 \\ 1 \end{bmatrix} \right\}$
5. $\mathcal{B}=\left\{ \begin{bmatrix} 1 \\ 0 \\ 0 \\ 0 \end{bmatrix}, \begin{bmatrix} 0 \\ 0 \\ 1 \\ 0 \end{bmatrix} \right\}$

**Explain:** To find a basis of $\textrm{Null}(A),$ we need to solve the equation $A\mathbf{x} = \mathbf{0}$ and express the solution as a linear combination of linearly independent vectors. Those vectors form a basis of $\textrm{Null}(A).$

The given matrix is already in reduced row echelon form. So, the equation $A\mathbf{x}=\mathbf{0}$ corresponds to the following system:

$$
\begin{cases} x_1-2x_2+3x_4 = 0 \\ x_3-x_4 = 0 \end{cases}
\qquad \Longrightarrow \qquad
\begin{cases} x_1= 2x_2-3x_4 \\ x_3= x_4 \end{cases}
$$

Here, $x_1$ and $x_3$ are basic variables corresponding to the pivot columns ($1$st and $3$rd) and $x_2,x_4$ are free variables corresponding to the non-pivot columns. Therefore, if $\mathbf{x} \in \textrm{Null}(A),$ then

$$
\begin{align*}
\begin{bmatrix} x_1 \\ x_2 \\ x_3 \\ x_4 \end{bmatrix} &= \begin{bmatrix} 2x_2-3x_4 \\ x_2 \\ x_4 \\ x_4 \end{bmatrix} \\[5pt] &= \begin{bmatrix} 2x_2 \\ x_2 \\ 0 \\ 0 \end{bmatrix} + \begin{bmatrix} -3x_4 \\ 0 \\ x_4 \\ x_4 \end{bmatrix} \\[5pt] &= x_2 \begin{bmatrix} 2 \\ 1 \\ 0 \\ 0 \end{bmatrix} + x_4 \begin{bmatrix} -3 \\ 0 \\ 1 \\ 1 \end{bmatrix}, \qquad x_2,x_4 \in \mathbb{R}.
\end{align*}
$$

This implies that

$$
\mathcal{B} = \left\{ \begin{bmatrix} 2 \\ 1 \\ 0 \\ 0 \end{bmatrix}, \begin{bmatrix} -3 \\ 0 \\ 1 \\ 1 \end{bmatrix} \right\}
$$

is a basis of $\textrm{Null}(A)$ since it is a linearly independent set and its vectors generate $\textrm{Null}(A).$
---
# Back · Section 8 · Worked example 3

Finding a basis of the null space: worked example 3

Finding a Basis of the Null Space of a Matrix Given a Row Equivalent Matrix
---
# Question 8.3.1

? The matrices $A$ and $B$ are given below. Given that $A$ is row equivalent to $B$, then find a basis of $\textrm{Null}(A).$

$$
A=\begin{bmatrix} 1 & 0 & 1 & 0 \\ 1 & 2 & 1 & 2 \\ 2 & 1 & 2 & 1 \end{bmatrix}, \qquad
B=\begin{bmatrix} 1 & 0 & 1 & 0 \\ 0 & 1 & 0 & 1 \\ 0 & 0 & 0 & 0 \end{bmatrix}
$$

1. $\mathcal{B}=\{\,\}$
2. $\mathcal{B}=\left\{ \begin{bmatrix} -1 \\ 0 \\ 1 \\ 0 \end{bmatrix} \right\}$
3. $\mathcal{B}=\left\{ \begin{bmatrix} 0 \\ -1 \\ 0 \\ 1 \end{bmatrix} \right\}$
4. $\mathcal{B}=\left\{ \begin{bmatrix} -2 \\ 0 \\ 1 \\ 0 \end{bmatrix}, \begin{bmatrix} 0 \\ -2 \\ 0 \\ 1 \end{bmatrix} \right\}$
5. $\mathcal{B}=\left\{ \begin{bmatrix} -1 \\ 0 \\ 1 \\ 0 \end{bmatrix}, \begin{bmatrix} 0 \\ -1 \\ 0 \\ 1 \end{bmatrix} \right\}$ {correct}

**Explain:** To find a basis of $\textrm{Null}(A),$ we need to solve the equation $A\mathbf{x} = \mathbf{0}$ and express the solution as a linear combination of linearly independent vectors. Those vectors form a basis of $\textrm{Null}(A).$

Since $A\sim B,$ the equation $A \mathbf{x} = \mathbf{0}$ is equivalent to the equation $B\mathbf{x}=\mathbf{0},$ which corresponds to the following system:

$$
\begin{cases} x_1+x_3 = 0 \\ x_2+x_4 = 0 \end{cases}
\qquad \Longrightarrow \qquad
\begin{cases} x_1= -x_3 \\ x_2= -x_4 \end{cases}
$$

Here, $x_1$ and $x_2$ are basic variables corresponding to the pivot columns ($1$st and $2$nd) and $x_3,x_4$ are free variables corresponding to the non-pivot columns. Therefore, if $\mathbf{x} \in \textrm{Null}(A),$ then

$$
\begin{align*}
\begin{bmatrix} x_1 \\ x_2 \\ x_3 \\ x_4 \end{bmatrix} &= \begin{bmatrix} -x_3 \\ -x_4 \\ x_3 \\ x_4 \end{bmatrix} \\[5pt] &= x_3 \begin{bmatrix} -1 \\ 0 \\ 1 \\ 0 \end{bmatrix} + x_4 \begin{bmatrix} 0 \\ -1 \\ 0 \\ 1 \end{bmatrix}, \qquad x_3,x_4 \in \mathbb{R}.
\end{align*}
$$

This implies that

$$
\mathcal{B} = \left\{ \begin{bmatrix} -1 \\ 0 \\ 1 \\ 0 \end{bmatrix}, \begin{bmatrix} 0 \\ -1 \\ 0 \\ 1 \end{bmatrix} \right\}
$$

is a basis of $\textrm{Null}(A)$ since it is a linearly independent set and its vectors generate $\textrm{Null}(A).$
---
# Question 8.3.2

? The matrices $A$ and $B$ are given below. Given that $A$ is row equivalent to $B$, then find a basis of $\textrm{Null}(A).$

$$
A=\begin{bmatrix} 1 & -2 & 1 \\ 2 & -5 & 2 \\ 1 & 0 & 1  \end{bmatrix}, \qquad
B=\begin{bmatrix} 1 & 0 & 1 \\ 0 & 1 & 0 \\ 0 & 0 & 0 \end{bmatrix}
$$

1. $\mathcal{B}=\left\{ \begin{bmatrix} 1 \\ 0 \\ 1 \end{bmatrix} \right\}$
2. $\mathcal{B}=\left\{ \begin{bmatrix} -1 \\ 0 \\ 1 \end{bmatrix} \right\}$ {correct}
3. $\mathcal{B}=\left\{ \begin{bmatrix} -2 \\ 0 \\ 1 \end{bmatrix}, \begin{bmatrix} -2 \\ 0 \\ 1 \end{bmatrix} \right\}$
4. $\mathcal{B}=\{\,\}$
5. $\mathcal{B}=\left\{ \begin{bmatrix} 1 \\ 0 \\ -1 \end{bmatrix}, \begin{bmatrix} 0 \\ 1 \\ -1 \end{bmatrix} \right\}$

**Explain:** To find a basis of $\textrm{Null}(A),$ we need to solve the equation $A\mathbf{x} = \mathbf{0}$ and express the solution as a linear combination of linearly independent vectors. Those vectors form a basis of $\textrm{Null}(A).$

Since $A\sim B,$ the equation $A \mathbf{x} = \mathbf{0}$ is equivalent to the equation $B\mathbf{x}=\mathbf{0},$ which corresponds to the following system:

$$
\begin{cases} x_1+x_3 = 0 \\ x_2 = 0 \end{cases}
\qquad \Longrightarrow \qquad
\begin{cases} x_1= -x_3 \\ x_2= 0 \end{cases}
$$

Here, $x_1$ and $x_2$ are basic variables corresponding to the pivot columns ($1$st and $2$nd) and $x_3$ is a free variable corresponding to the non-pivot column. Therefore, if $\mathbf{x} \in \textrm{Null}(A),$ then

$$
\begin{align*}
\begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix} &= \begin{bmatrix} -x_3 \\ 0 \\ x_3 \end{bmatrix} \\[5pt] &= x_3 \begin{bmatrix} -1 \\ 0 \\ 1 \end{bmatrix}, \qquad x_3 \in \mathbb{R}.
\end{align*}
$$

This implies that

$$
\mathcal{B} = \left\{ \begin{bmatrix} -1 \\ 0 \\ 1 \end{bmatrix} \right\}
$$

is a basis of $\textrm{Null}(A)$ since it is a linearly independent set and its vector generates $\textrm{Null}(A).$
---
# Question 8.3.3

? Given that $A$ is row equivalent to $B$, find a basis of $\textrm{Null}(A).$
$$
A=\begin{bmatrix} 1 & 1 & 2 \\ 2 & 3 & 5 \\ 1 & 0 & 1 \end{bmatrix}, \qquad B=\begin{bmatrix} 1 & 0 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & 0 \end{bmatrix}
$$

1. $\mathcal{B}=\left\{ \begin{bmatrix} 1 \\ 1 \\ 1 \end{bmatrix} \right\}$
2. $\mathcal{B}=\left\{ \begin{bmatrix} -1 \\ -1 \\ 1 \end{bmatrix} \right\}$ {correct}
3. $\mathcal{B}=\{\,\}$
4. $\mathcal{B}=\left\{ \begin{bmatrix} 1 \\ 0 \\ 1 \end{bmatrix}, \begin{bmatrix} 0 \\ 1 \\ 1 \end{bmatrix} \right\}$
5. $\mathcal{B}=\left\{ \begin{bmatrix} -1 \\ 0 \\ 1 \end{bmatrix}, \begin{bmatrix} 0 \\ -1 \\ 1 \end{bmatrix} \right\}$

**Explain:** To find a basis of $\textrm{Null}(A),$ we need to solve the equation $A\mathbf{x} = \mathbf{0}$ and express the solution as a linear combination of linearly independent vectors. Those vectors form a basis of $\textrm{Null}(A).$

Since $A\sim B,$ the equation $A \mathbf{x} = \mathbf{0}$ is equivalent to the equation $B\mathbf{x}=\mathbf{0},$ which corresponds to the following system:

$$
\begin{cases} x_1+x_3 = 0 \\ x_2+x_3 = 0 \end{cases}
\qquad \Longrightarrow \qquad
\begin{cases} x_1= -x_3 \\ x_2= -x_3 \end{cases}
$$

Here, $x_1$ and $x_2$ are basic variables corresponding to the pivot columns ($1$st and $2$nd) and $x_3$ is a free variable corresponding to the non-pivot column. Therefore, if $\mathbf{x} \in \textrm{Null}(A),$ then

$$
\begin{align*}
\begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix} &= \begin{bmatrix} -x_3 \\ -x_3 \\ x_3 \end{bmatrix} \\[5pt] &= x_3 \begin{bmatrix} -1 \\ -1 \\ 1 \end{bmatrix}, \qquad x_3 \in \mathbb{R}.
\end{align*}
$$

This implies that

$$
\mathcal{B} = \left\{ \begin{bmatrix} -1 \\ -1 \\ 1 \end{bmatrix} \right\}
$$

is a basis of $\textrm{Null}(A)$ since it is a linearly independent set and its vector generates $\textrm{Null}(A).$
---
# Question 8.3.4

? Given that $A$ is row equivalent to $B$, find a basis of $\textrm{Null}(A).$
$$
A=\begin{bmatrix} 1 & 2 & 0 & 1 \\ 2 & 4 & 1 & 4 \\ 1 & 2 & 1 & 3 \end{bmatrix}, \qquad B=\begin{bmatrix} 1 & 2 & 0 & 1 \\ 0 & 0 & 1 & 2 \\ 0 & 0 & 0 & 0 \end{bmatrix}
$$

1. $\mathcal{B}=\left\{ \begin{bmatrix} -2 \\ 1 \\ 0 \\ 0 \end{bmatrix} \right\}$
2. $\mathcal{B}=\left\{ \begin{bmatrix} -1 \\ 0 \\ -2 \\ 1 \end{bmatrix} \right\}$
3. $\mathcal{B}=\left\{ \begin{bmatrix} 2 \\ -1 \\ 0 \\ 0 \end{bmatrix}, \begin{bmatrix} 1 \\ 0 \\ 2 \\ 1 \end{bmatrix} \right\}$
4. $\mathcal{B}=\left\{ \begin{bmatrix} -2 \\ 1 \\ 0 \\ 0 \end{bmatrix}, \begin{bmatrix} -1 \\ 0 \\ -2 \\ 1 \end{bmatrix} \right\}$ {correct}
5. $\mathcal{B}=\{\,\}$

**Explain:** To find a basis of $\textrm{Null}(A),$ we need to solve the equation $A\mathbf{x} = \mathbf{0}$ and express the solution as a linear combination of linearly independent vectors. Those vectors form a basis of $\textrm{Null}(A).$

Since $A\sim B,$ the equation $A \mathbf{x} = \mathbf{0}$ is equivalent to the equation $B\mathbf{x}=\mathbf{0},$ which corresponds to the following system:

$$
\begin{cases} x_1+2x_2+x_4 = 0 \\ x_3+2x_4 = 0 \end{cases}
\qquad \Longrightarrow \qquad
\begin{cases} x_1= -2x_2-x_4 \\ x_3= -2x_4 \end{cases}
$$

Here, $x_1$ and $x_3$ are basic variables corresponding to the pivot columns ($1$st and $3$rd) and $x_2,x_4$ are free variables corresponding to the non-pivot columns. Therefore, if $\mathbf{x} \in \textrm{Null}(A),$ then

$$
\begin{align*}
\begin{bmatrix} x_1 \\ x_2 \\ x_3 \\ x_4 \end{bmatrix} &= \begin{bmatrix} -2x_2-x_4 \\ x_2 \\ -2x_4 \\ x_4 \end{bmatrix} \\[5pt] &= \begin{bmatrix} -2x_2 \\ x_2 \\ 0 \\ 0 \end{bmatrix} + \begin{bmatrix} -x_4 \\ 0 \\ -2x_4 \\ x_4 \end{bmatrix} \\[5pt] &= x_2 \begin{bmatrix} -2 \\ 1 \\ 0 \\ 0 \end{bmatrix} + x_4 \begin{bmatrix} -1 \\ 0 \\ -2 \\ 1 \end{bmatrix}, \qquad x_2,x_4 \in \mathbb{R}.
\end{align*}
$$

This implies that

$$
\mathcal{B} = \left\{ \begin{bmatrix} -2 \\ 1 \\ 0 \\ 0 \end{bmatrix}, \begin{bmatrix} -1 \\ 0 \\ -2 \\ 1 \end{bmatrix} \right\}
$$

is a basis of $\textrm{Null}(A)$ since it is a linearly independent set and its vectors generate $\textrm{Null}(A).$
---
# Back · Section 8 · Worked example 4

Finding a basis of the null space: worked example 4

Finding a Basis for the Null Space of a Matrix That Is Not in Reduced Row Echelon Form
---
# Question 8.4.1

? Given the matrix $A=\begin{bmatrix} 1 & -2 & -1 \\ 0 & 0 & 5 \\ 5 & -10 & 7 \end{bmatrix}$, find a basis of $\textrm{Null}(A).$

1. $\mathcal{B}=\left\{ \begin{bmatrix} 2 \\ -4 \\ 0 \end{bmatrix} \right\}$
2. $\mathcal{B}=\left\{ \begin{bmatrix} 2 \\ 1 \\ 0 \end{bmatrix} \right\}$ {correct}
3. $\mathcal{B}=\{\,\}$
4. $\mathcal{B}=\left\{ \begin{bmatrix} 2 \\ 0 \\ 3 \end{bmatrix} \right\}$
5. $\mathcal{B}=\left\{ \begin{bmatrix} 4 \\ 1 \\ 0 \end{bmatrix} \right\}$

**Explain:** First, we reduce the matrix $A$ to reduced row echelon form (RREF):

$$
\begin{align*}
A &= \begin{bmatrix} 1 & -2 & -1 \\ 0 & 0 & 5 \\ 5 & -10 & 7 \end{bmatrix} & \begin{array}{l} R_2 := \dfrac{1}{5}R_2 \\ R_3 := R_3+(-5)R_1 \end{array} \\[5pt]
&\sim \begin{bmatrix} 1 & -2 & -1 \\ 0 & 0 & 1 \\ 0 & 0 & 12 \end{bmatrix} & \begin{array}{l} R_1 := R_1+R_2 \\ R_3 := R_3+(-12)R_2 \end{array} \\[5pt]
&\sim \begin{bmatrix} 1 & -2 & 0 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{bmatrix}
\end{align*}
$$

So, the equation $A\mathbf{x} = \mathbf{0}$ is equivalent to the system

$$
\begin{cases} x_1-2x_2 = 0 \\ x_3 = 0 \end{cases}
\qquad \Longrightarrow \qquad
\begin{cases} x_1 = 2x_2 \\ x_3 = 0, \end{cases}
$$

where $x_1$ and $x_3$ are basic variables (corresponding to the pivot columns) and $x_2$ is a free variable (corresponding to the non-pivot column).

Therefore, any vector $\mathbf{x}$ in $\textrm{Null}(A)$ has the form

$$
\begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix} = \begin{bmatrix} 2x_2 \\ x_2 \\ 0 \end{bmatrix} = x_2\begin{bmatrix} 2 \\ 1 \\ 0 \end{bmatrix}, \qquad x_2\in\mathbb{R}.
$$

So, the set

$$
\mathcal{B}=\left\{ \begin{bmatrix} 2 \\ 1 \\ 0 \end{bmatrix} \right\}
$$

is a basis of $\textrm{Null}(A)$ since it is a linearly independent set and its vector generates $\textrm{Null}(A).$
---
# Question 8.4.2

? Given the matrix $A=\begin{bmatrix} 1 & -2 & 8 \\  0 & -4 & 10 \\ -2 & 0 & -6   \end{bmatrix}$, find a basis of $\textrm{Null}(A).$

1. $\mathcal{B}=\left\{ \begin{bmatrix} 6 \\ 5 \\ 2 \end{bmatrix} \right\}$
2. $\mathcal{B}=\{\,\}$
3. $\mathcal{B}=\left\{ \begin{bmatrix} -3 \\ \dfrac{5}{2} \\ 1 \end{bmatrix} \right\}$ {correct}
4. $\mathcal{B}=\left\{ \begin{bmatrix}  3 \\ \dfrac{5}{2} \\ -1 \end{bmatrix} \right\}$
5. $\mathcal{B}=\left\{ \begin{bmatrix} 6 \\ -5 \\ 2 \end{bmatrix} \right\}$

**Explain:** First, we reduce the matrix $A$ to reduced row echelon form (RREF):

$$
\begin{align*}
A &= \begin{bmatrix} 1 & -2 & 8 \\ 0 & -4 & 10 \\ -2 & 0 & -6 \end{bmatrix} & R_3 &:= R_3+2R_1 \\[5pt]
&\sim \begin{bmatrix} 1 & -2 & 8 \\ 0 & -4 & 10 \\ 0 & -4 & 10 \end{bmatrix} & R_3 &:= R_3+(-1)R_2 \\[5pt]
&\sim \begin{bmatrix} 1 & -2 & 8 \\ 0 & -4 & 10 \\ 0 & 0 & 0 \end{bmatrix} & R_2 &:= \left(-\dfrac{1}{4}\right)R_2 \\[5pt]
&\sim \begin{bmatrix} 1 & -2 & 8 \\ 0 & 1 & -\dfrac{5}{2} \\ 0 & 0 & 0 \end{bmatrix} & R_1 &:= R_1+2R_2 \\[5pt]
&\sim \begin{bmatrix} 1 & 0 & 3 \\ 0 & 1 & -\dfrac{5}{2} \\ 0 & 0 & 0 \end{bmatrix}
\end{align*}
$$

So, the equation $A\mathbf{x} = \mathbf{0}$ is equivalent to the system

$$
\begin{cases} x_1+3x_3 = 0 \\ x_2-\dfrac{5}{2}x_3 = 0 \end{cases}
\qquad \Longrightarrow \qquad
\begin{cases} x_1 = -3x_3 \\ x_2 = \dfrac{5}{2}x_3, \end{cases}
$$

where $x_1$ and $x_2$ are basic variables (corresponding to the pivot columns) and $x_3$ is a free variable (corresponding to the non-pivot column).

Therefore, any vector $\mathbf{x}$ in $\textrm{Null}(A)$ has the form

$$
\begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix} = \begin{bmatrix} -3x_3 \\ \dfrac{5}{2}x_3 \\ x_3 \end{bmatrix} = x_3\begin{bmatrix} -3 \\ \dfrac{5}{2} \\ 1 \end{bmatrix}, \qquad x_3\in\mathbb{R}.
$$

So, the set

$$
\mathcal{B}=\left\{ \begin{bmatrix} -3 \\ \dfrac{5}{2} \\ 1 \end{bmatrix} \right\}
$$

is a basis of $\textrm{Null}(A)$ since it is a linearly independent set and its vector generates $\textrm{Null}(A).$
---
# Question 8.4.3

? Given the matrix $A=\begin{bmatrix} 1 & 2 & -1 \\ 2 & 4 & 1 \\ 3 & 6 & 0 \end{bmatrix}$, find a basis of $\textrm{Null}(A).$

1. $\mathcal{B}=\left\{ \begin{bmatrix} 2 \\ 1 \\ 0 \end{bmatrix} \right\}$
2. $\mathcal{B}=\{\,\}$
3. $\mathcal{B}=\left\{ \begin{bmatrix} -2 \\ 1 \\ 0 \end{bmatrix} \right\}$ {correct}
4. $\mathcal{B}=\left\{ \begin{bmatrix} 1 \\ 0 \\ 1 \end{bmatrix} \right\}$
5. $\mathcal{B}=\left\{ \begin{bmatrix} -2 \\ 1 \\ 0 \end{bmatrix}, \begin{bmatrix} 1 \\ 0 \\ 1 \end{bmatrix} \right\}$

**Explain:** First, we reduce the matrix $A$ to reduced row echelon form (RREF):

$$
\begin{align*}
A &= \begin{bmatrix} 1 & 2 & -1 \\ 2 & 4 & 1 \\ 3 & 6 & 0 \end{bmatrix} & \begin{array}{l} R_2 := R_2+(-2)R_1 \\ R_3 := R_3+(-3)R_1 \end{array} \\[5pt]
&\sim \begin{bmatrix} 1 & 2 & -1 \\ 0 & 0 & 3 \\ 0 & 0 & 3 \end{bmatrix} & R_3 &:= R_3+(-1)R_2 \\[5pt]
&\sim \begin{bmatrix} 1 & 2 & -1 \\ 0 & 0 & 3 \\ 0 & 0 & 0 \end{bmatrix} & R_2 &:= \dfrac{1}{3}R_2 \\[5pt]
&\sim \begin{bmatrix} 1 & 2 & -1 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{bmatrix} & R_1 &:= R_1+R_2 \\[5pt]
&\sim \begin{bmatrix} 1 & 2 & 0 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{bmatrix}
\end{align*}
$$

So, the equation $A\mathbf{x} = \mathbf{0}$ is equivalent to the system

$$
\begin{cases} x_1+2x_2 = 0 \\ x_3 = 0 \end{cases}
\qquad \Longrightarrow \qquad
\begin{cases} x_1 = -2x_2 \\ x_3 = 0, \end{cases}
$$

where $x_1$ and $x_3$ are basic variables (corresponding to the pivot columns) and $x_2$ is a free variable (corresponding to the non-pivot column).

Therefore, any vector $\mathbf{x}$ in $\textrm{Null}(A)$ has the form

$$
\begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix} = \begin{bmatrix} -2x_2 \\ x_2 \\ 0 \end{bmatrix} = x_2\begin{bmatrix} -2 \\ 1 \\ 0 \end{bmatrix}, \qquad x_2\in\mathbb{R}.
$$

So, the set

$$
\mathcal{B}=\left\{ \begin{bmatrix} -2 \\ 1 \\ 0 \end{bmatrix} \right\}
$$

is a basis of $\textrm{Null}(A)$ since it is a linearly independent set and its vector generates $\textrm{Null}(A).$
---
# Question 8.4.4

? Given the matrix $A=\begin{bmatrix} 2 & 1 & 3 \\ 1 & 0 & 1 \\ 0 & 1 & 2 \end{bmatrix}$, find a basis of $\textrm{Null}(A).$

1. $\mathcal{B}=\left\{ \begin{bmatrix} 1 \\ 1 \\ -1 \end{bmatrix} \right\}$
2. $\mathcal{B}=\left\{ \begin{bmatrix} -1 \\ -2 \\ 1 \end{bmatrix} \right\}$
3. $\mathcal{B}=\{\,\}$ {correct}
4. $\mathcal{B}=\left\{ \begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix}, \begin{bmatrix} 0 \\ 1 \\ 0 \end{bmatrix} \right\}$
5. $\mathcal{B}=\left\{ \begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix} \right\}$

**Explain:** First, we reduce the matrix $A$ to reduced row echelon form (RREF):

$$
\begin{align*}
A &= \begin{bmatrix} 2 & 1 & 3 \\ 1 & 0 & 1 \\ 0 & 1 & 2 \end{bmatrix} & R_1 &\leftrightarrow R_2 \\[5pt]
&\sim \begin{bmatrix} 1 & 0 & 1 \\ 2 & 1 & 3 \\ 0 & 1 & 2 \end{bmatrix} & R_2 &:= R_2+(-2)R_1 \\[5pt]
&\sim \begin{bmatrix} 1 & 0 & 1 \\ 0 & 1 & 1 \\ 0 & 1 & 2 \end{bmatrix} & R_3 &:= R_3+(-1)R_2 \\[5pt]
&\sim \begin{bmatrix} 1 & 0 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{bmatrix} & \begin{array}{l} R_1 := R_1+(-1)R_3 \\ R_2 := R_2+(-1)R_3 \end{array} \\[5pt]
&\sim \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}
\end{align*}
$$

So, the equation $A\mathbf{x} = \mathbf{0}$ is equivalent to the system

$$
\begin{cases}
x_1 = 0 \\
x_2 = 0 \\
x_3 = 0.
\end{cases}
$$

This implies that the only solution of $A\mathbf{x}=\mathbf{0}$ is $\mathbf{x}=\mathbf{0}.$ So $\textrm{Null}(A)=\{ \mathbf{0} \},$ which means that the basis of $\textrm{Null}(A)$ is the empty set, i.e., $\mathcal{B}=\{\,\}.$
---
# Back · Section 9 · Worked example 1

Bases in abstract vector spaces: worked example 1

Identifying True Statements About Sets of Vectors in a Polynomial Vector Space
---
# Question 9.1.1

? Consider the vector space $\mathbb{R}_2[t]$ of all polynomials in the variable $t$ over $\mathbb R$ with degrees at most $2.$

Which of the following statements are true?

-   **I.** $\big\{ 0, t, t^2 \big\}$ is a linearly independent set in $\mathbb{R}_2[t]$
-   **II.** $t^2-2t$ can be expressed as a linear combination of $\big\{ 0, t, t^2 \big\}$
-   **III.** $\big\{ 0, t, t^2 \big\}$ is a basis of $\mathbb{R}_2[t]$

1. II and III only
2. I and III only
3. III only
4. II only {correct}
5. None of the statements are true

**Explain:** Let's examine each of the statements in turn.

**Statement I is false.** Notice that

$$
1 \cdot 0 + 0 \cdot t + 0 \cdot t^2 = 0,
$$

where the first coefficient is nonzero, so the set is linearly dependent. In general, any set that contains a zero-vector is linearly dependent.

**Statement II is true.** Indeed,

$$
t^2-2t = 0 \cdot 0 + (-2) \cdot t + 1 \cdot t^2.
$$

**Statement III is false.** Since the set is not linearly independent, it can't form a basis.

Therefore, the correct answer is "II only".
---
# Question 9.1.2

? Consider the vector space $\mathbb{R}_3[t]$ of all polynomials in the variable $t$ over $\mathbb R$ with degrees at most $3.$

Which of the following statements are true?

-   **I.** $\big\{ 1, t, t^3 \big\}$ is a linearly independent set in $\mathbb{R}_3[t]$
-   **II.** $-5t^3+t^2+t$ can be expressed as a linear combination of $\big\{ 1, t, t^3 \big\}$
-   **III.** $\big\{ 1, t, t^3 \big\}$ is a basis of $\mathbb{R}_3[t]$

1. III only
2. II only
3. I and II only
4. I only {correct}
5. I and III only

**Explain:** Let's examine each of the statements in turn.

**Statement I is true.** Indeed, the equation

$$
x_1 \cdot 1 + x_2 \cdot t + x_3 \cdot t^3 = 0
$$

is true for all $t$ if and only if $x_1=x_2=x_3=0.$ So, the set is linearly independent.

**Statement II is false.** Any linear combination of $\big\{ 1, t, t^3 \big\}$ has the form

$$
a \cdot 1 + b \cdot t + c \cdot t^3 = a + bt + 0 \cdot t^2 + ct^3,
$$

so its $t^2$ coefficient is always $0.$ But $-5t^3+t^2+t$ has $t^2$ coefficient $1,$ so it can't be expressed as a linear combination of $\big\{ 1, t, t^3 \big\}.$

**Statement III is false.** For example, the polynomial $-5t^3+t^2+t \in \mathbb{R}_3[t]$ from Statement II can't be written as a linear combination of $\big\{ 1, t, t^3 \big\}.$ So the set doesn't span $\mathbb{R}_3[t],$ and it can't be a basis.

Therefore, the correct answer is "I only".
---
# Question 9.1.3

? Consider $\mathbb{R}_{2}[t].$ Which of the following statements are true?

-   **I.**  **I.** $\{1,\ 1+t,\ 1+t+t^2\}$ is linearly independent
-   **II.**  **II.** $t^2-1$ can be expressed as a linear combination of $\{1,\ 1+t,\ 1+t+t^2\}$
-   **III.**  **III.** $\{1,\ 1+t,\ 1+t+t^2\}$ is a basis of $\mathbb{R}_{2}[t]$

1. I and II only
2. I, II, and III {correct}
3. II only
4. I only
5. None of the statements are true

**Explain:** Let's examine each of the statements in turn.

**Statement I is true.** Suppose that

$$
\begin{align*}
x_1 \cdot 1 + x_2(1+t) + x_3(1+t+t^2) &= 0 \\[5pt]
(x_1+x_2+x_3) + (x_2+x_3)t + x_3t^2 &= 0.
\end{align*}
$$

The final equation is true for every $t$ if and only if

$$
\begin{cases}
x_1+x_2+x_3 = 0 \\
x_2+x_3 = 0 \\
x_3 = 0.
\end{cases}
$$

The third equation gives $x_3=0,$ then the second gives $x_2=0,$ and then the first gives $x_1=0.$ So, the set is linearly independent.

**Statement II is true.** We look for $a,b,c$ with

$$
\begin{align*}
t^2-1 &= a \cdot 1 + b(1+t) + c(1+t+t^2) \\[5pt]
&= (a+b+c) + (b+c)t + ct^2.
\end{align*}
$$

Comparing coefficients: $c=1$ (from $t^2$), then $b+c=0$ gives $b=-1$ (from $t$), and $a+b+c=-1$ gives $a=-1$ (constant term). So

$$
t^2-1 = (-1) \cdot 1 + (-1)(1+t) + 1 \cdot (1+t+t^2).
$$

**Statement III is true.** The set is linearly independent (Statement I), and it spans $\mathbb{R}_2[t],$ since any polynomial $at^2+bt+c$ can be written as

$$
at^2+bt+c = (c-b) \cdot 1 + (b-a)(1+t) + a(1+t+t^2).
$$

Since both conditions hold, the set is a basis of $\mathbb{R}_2[t].$

Therefore, the correct answer is "I, II, and III".
---
# Question 9.1.4

? Consider $\mathbb{R}_{2}[t].$ Which of the following statements are true?

-   **I.**  **I.** $\{1+t,\ t+t^2,\ 1+2t+t^2\}$ is linearly independent
-   **II.**  **II.** $t+t^2$ can be expressed as a linear combination of $\{1+t,\ t+t^2,\ 1+2t+t^2\}$
-   **III.**  **III.** $\{1+t,\ t+t^2,\ 1+2t+t^2\}$ is a basis of $\mathbb{R}_{2}[t]$

1. II only {correct}
2. I and III only
3. I, II, and III
4. I only
5. II and III only

**Explain:** Let's examine each of the statements in turn.

**Statement I is false.** Notice that

$$
1 \cdot (1+t) + 1 \cdot (t+t^2) + (-1) \cdot (1+2t+t^2) = 0,
$$

where the coefficients are not all zero, so the set is linearly dependent.

**Statement II is true.** Indeed, $t+t^2$ is itself one of the vectors in the set:

$$
t+t^2 = 0 \cdot (1+t) + 1 \cdot (t+t^2) + 0 \cdot (1+2t+t^2).
$$

**Statement III is false.** Since the set is not linearly independent, it can't form a basis.

Therefore, the correct answer is "II only".
---
# Back · Section 9 · Worked example 2

Bases in abstract vector spaces: worked example 2

Identifying True Statements About Sets of Vectors in a Matrix Vector Space
---
# Question 9.2.1

? Consider the vector space $\text{M}_2(\mathbb{R})$ of all $2 \times 2$ matrices over $\mathbb{R}.$

Which of the following statements are true?

-   **I.** $\bigg\{ \begin{bmatrix} 1 &0 \\ 0 &0 \end{bmatrix}, \begin{bmatrix} 0 &0 \\ 0 &1 \end{bmatrix} \bigg\}$ is a linearly independent set in $\text{M}_2(\mathbb{R})$
-   **II.** $\begin{bmatrix} -2 & 0 \\ 0 & 5 \end{bmatrix}$ can be expressed as a linear combination of $\bigg\{ \begin{bmatrix} 1 &0 \\ 0 &0 \end{bmatrix}, \begin{bmatrix} 0 &0 \\ 0 &1 \end{bmatrix} \bigg\}$
-   **III.** $\bigg\{ \begin{bmatrix} 1 &0 \\ 0 &0 \end{bmatrix}, \begin{bmatrix} 0 &0 \\ 0 &1 \end{bmatrix} \bigg\}$ is a basis of $\text{M}_2(\mathbb{R})$

1. I and II only {correct}
2. II only
3. I, II, and III
4. II and III only
5. I and III only

**Explain:** Let's examine each of the statements in turn.

**Statement I is true.** Indeed, the equation

$$
x_1 \cdot \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix} + x_2 \cdot \begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix} = \begin{bmatrix} x_1 & 0 \\ 0 & x_2 \end{bmatrix} = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}
$$

is true if and only if $x_1=x_2=0.$ So, the set is linearly independent.

**Statement II is true.** Indeed,

$$
\begin{bmatrix} -2 & 0 \\ 0 & 5 \end{bmatrix} = (-2) \cdot \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix} + 5 \cdot \begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix}.
$$

**Statement III is false.** For example, the matrix $\begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}$ can't be written as a linear combination of the set, since all these linear combinations result in matrices with the entry $a_{12} = 0:$

$$
a \cdot \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix} + b \cdot \begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix} = \begin{bmatrix} a & 0 \\ 0 & b \end{bmatrix}.
$$

Therefore, the correct answer is "I and II only".
---
# Question 9.2.2

? Consider the vector space $\text{M}_2(\mathbb{R})$ of all $2 \times 2$ matrices over $\mathbb{R}.$

Which of the following statements are true?

-   **I.** $\bigg\{ \begin{bmatrix} 0 &0 \\ 0 &0 \end{bmatrix}, \begin{bmatrix} 1 &4 \\ 0 &-1 \end{bmatrix} \bigg\}$ is a linearly independent set in $\text{M}_2(\mathbb{R})$
-   **II.** $\begin{bmatrix} 3 & 12 \\ 0 & -3 \end{bmatrix}$ can be expressed as a linear combination of $\bigg\{ \begin{bmatrix} 0 &0 \\ 0 &0 \end{bmatrix}, \begin{bmatrix} 1 &4 \\ 0 &-1 \end{bmatrix} \bigg\}$
-   **III.** $\bigg\{ \begin{bmatrix} 0 &0 \\ 0 &0 \end{bmatrix}, \begin{bmatrix} 1 &4 \\ 0 &-1 \end{bmatrix} \bigg\}$ is a basis of $\text{M}_2(\mathbb{R})$

1. I only
2. II only {correct}
3. I and II only
4. II and III only
5. III only

**Explain:** Let's examine each of the statements in turn.

**Statement I is false.** Notice that

$$
1 \cdot \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix} + 0 \cdot \begin{bmatrix} 1 & 4 \\ 0 & -1 \end{bmatrix} = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix},
$$

where the first coefficient is nonzero, so the set is linearly dependent. In general, any set that contains a zero-vector is linearly dependent.

**Statement II is true.** Indeed,

$$
\begin{bmatrix} 3 & 12 \\ 0 & -3 \end{bmatrix} = 0 \cdot \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix} + 3 \cdot \begin{bmatrix} 1 & 4 \\ 0 & -1 \end{bmatrix}.
$$

**Statement III is false.** Since the set is not linearly independent, it can't form a basis.

Therefore, the correct answer is "II only".
---
# Question 9.2.3

? Consider $\text{M}_2(\mathbb{R}).$ Which of the following statements are true?

-   **I.**  **I.** $\bigg\{ \begin{bmatrix} 1&0\\0&0 \end{bmatrix}, \begin{bmatrix} 0&1\\0&0 \end{bmatrix}, \begin{bmatrix} 0&0\\1&0 \end{bmatrix} \bigg\}$ is linearly independent
-   **II.**  **II.** $\begin{bmatrix} 2&-1\\0&3 \end{bmatrix}$ can be expressed as a linear combination of that set
-   **III.**  **III.** that set is a basis of $\text{M}_2(\mathbb{R})$

1. I, II, and III
2. I and II only
3. II only
4. I only {correct}
5. None of the statements are true

**Explain:** Let's examine each of the statements in turn.

**Statement I is true.** Indeed, the equation

$$
x_1 \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix} + x_2 \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix} + x_3 \begin{bmatrix} 0 & 0 \\ 1 & 0 \end{bmatrix} = \begin{bmatrix} x_1 & x_2 \\ x_3 & 0 \end{bmatrix} = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}
$$

is true if and only if $x_1=x_2=x_3=0.$ So, the set is linearly independent.

**Statement II is false.** As computed above, every linear combination of the set has the form $\begin{bmatrix} a & b \\ c & 0 \end{bmatrix},$ with entry $a_{22}=0.$ But $\begin{bmatrix} 2 & -1 \\ 0 & 3 \end{bmatrix}$ has $a_{22}=3,$ so it can't be expressed as a linear combination of the set.

**Statement III is false.** The matrix $\begin{bmatrix} 2 & -1 \\ 0 & 3 \end{bmatrix} \in \text{M}_2(\mathbb{R})$ from Statement II is not a linear combination of the set, so the set doesn't span $\text{M}_2(\mathbb{R})$ and can't be a basis.

Therefore, the correct answer is "I only".
---
# Question 9.2.4

? Consider $\text{M}_2(\mathbb{R}).$ Which of the following statements are true?

-   **I.**  **I.** $\bigg\{ \begin{bmatrix} 1&1\\0&0 \end{bmatrix}, \begin{bmatrix} 1&-1\\0&0 \end{bmatrix}, \begin{bmatrix} 0&0\\1&1 \end{bmatrix}, \begin{bmatrix} 0&0\\1&-1 \end{bmatrix} \bigg\}$ is linearly independent
-   **II.**  **II.** $\begin{bmatrix} 3&1\\2&0 \end{bmatrix}$ can be expressed as a linear combination of that set
-   **III.**  **III.** that set is a basis of $\text{M}_2(\mathbb{R})$

1. I only
2. I and III only
3. II only
4. I, II, and III {correct}
5. II and III only

**Explain:** Let's examine each of the statements in turn.

**Statement I is true.** Suppose that

$$
x_1 \begin{bmatrix} 1 & 1 \\ 0 & 0 \end{bmatrix} + x_2 \begin{bmatrix} 1 & -1 \\ 0 & 0 \end{bmatrix} + x_3 \begin{bmatrix} 0 & 0 \\ 1 & 1 \end{bmatrix} + x_4 \begin{bmatrix} 0 & 0 \\ 1 & -1 \end{bmatrix} = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}.
$$

Adding up the left-hand side, we get

$$
\begin{bmatrix} x_1+x_2 & x_1-x_2 \\ x_3+x_4 & x_3-x_4 \end{bmatrix} = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}.
$$

Equating the corresponding entries, we obtain

$$
\begin{cases}
x_1+x_2=0 \\
x_1-x_2=0 \\
x_3+x_4=0 \\
x_3-x_4=0.
\end{cases}
$$

Adding the first two equations gives $2x_1=0,$ so $x_1=0$ and then $x_2=0.$ In the same way, the last two equations give $x_3=x_4=0.$ So, the set is linearly independent.

**Statement II is true.** Using the same entries, we need

$$
\begin{bmatrix} x_1+x_2 & x_1-x_2 \\ x_3+x_4 & x_3-x_4 \end{bmatrix} = \begin{bmatrix} 3 & 1 \\ 2 & 0 \end{bmatrix}.
$$

From $x_1+x_2=3$ and $x_1-x_2=1$ we get $x_1=2,$ $x_2=1.$ From $x_3+x_4=2$ and $x_3-x_4=0$ we get $x_3=1,$ $x_4=1.$ So

$$
\begin{bmatrix} 3 & 1 \\ 2 & 0 \end{bmatrix} = 2\begin{bmatrix} 1 & 1 \\ 0 & 0 \end{bmatrix} + 1\begin{bmatrix} 1 & -1 \\ 0 & 0 \end{bmatrix} + 1\begin{bmatrix} 0 & 0 \\ 1 & 1 \end{bmatrix} + 1\begin{bmatrix} 0 & 0 \\ 1 & -1 \end{bmatrix}.
$$

**Statement III is true.** The set is linearly independent (Statement I). It also spans $\text{M}_2(\mathbb{R}),$ since for any matrix $\begin{bmatrix} a & b \\ c & d \end{bmatrix}$ the same method gives

$$
x_1=\dfrac{a+b}{2}, \qquad x_2=\dfrac{a-b}{2}, \qquad x_3=\dfrac{c+d}{2}, \qquad x_4=\dfrac{c-d}{2}.
$$

Since both conditions hold, the set is a basis of $\text{M}_2(\mathbb{R}).$

Therefore, the correct answer is "I, II, and III".
---
# Back · Section 9 · Worked example 3

Bases in abstract vector spaces: worked example 3

Identifying True Statements About Bases of Abstract Vector Spaces
---
# Question 9.3.1

? Let $\mathcal{B}= \big\{ \mathbf{b_1}, \mathbf{b_2} \big\}$ and $\mathcal{C}= \big\{ \mathbf{c_1}, \mathbf{c_2}, \mathbf{c_3} \big\}$ be bases of $\mathbb{R}^2$ and $\mathbb{R}^3,$ respectively.

Which of the following statements are true?

-   **I.** $\big\{ \mathbf{b_1}, \mathbf{b_2}, \mathbf{x} \big\}$ is a basis of $\mathbb{R}^2,$ where $\mathbf{x} \in \mathbb{R}^2$
-   **II.** $\big\{ \mathbf{b_1}, \mathbf{b_2} \big\}$ is a basis of $\mathbb{R}^3$
-   **III.** $\big\{ \mathbf{c_3}, \mathbf{c_2}, \mathbf{c_1} \big\}$ is a basis of $\mathbb{R}^3$

1. I and III only
2. III only {correct}
3. None of the statements are true
4. II only
5. I, II, and III

**Explain:** Since $\mathcal{B}$ and $\mathcal{C}$ are bases, each one is a maximally linearly independent set of vectors in its space, and each one spans its space.

With that in mind, let's examine our statements.

**Statement I is false.** $\mathcal{B}=\{\mathbf{b_1},\mathbf{b_2}\}$ is a maximally linearly independent set in $\mathbb{R}^2.$ So, for any vector $\mathbf{x} \in \mathbb{R}^2,$ the set $\{\mathbf{b_1},\mathbf{b_2},\mathbf{x}\}$ is linearly dependent, and a linearly dependent set can't be a basis.

**Statement II is false.** The vectors $\mathbf{b_1}$ and $\mathbf{b_2}$ belong to $\mathbb{R}^2,$ not $\mathbb{R}^3,$ so they can't form a basis of $\mathbb{R}^3.$

**Statement III is true.** The set $\{\mathbf{c_3},\mathbf{c_2},\mathbf{c_1}\}$ contains exactly the same vectors as $\mathcal{C},$ only listed in a different order. The order doesn't change linear independence or the span, so it is still a basis of $\mathbb{R}^3.$

Therefore, the correct answer is "III only".
---
# Question 9.3.2

? Let $\mathcal{B}= \big\{ \mathbf{b_1}, \mathbf{b_2}, \mathbf{b_3} \big\}$ be a basis of a vector space $V.$

Which of the following statements are true?

-   **I.** $\big\{ \mathbf{b_1}, \mathbf{b_2} \big\}$ is linearly independent
-   **II.** $\big\{ \mathbf{b_1}, \mathbf{b_2}, \mathbf{b_3}, \mathbf{w} \big\}$ is linearly independent, where $\mathbf{w} \in V$
-   **III.** $\big\{ 2\mathbf{b_1}, \mathbf{b_2}, \mathbf{b_3} \big\}$ is a basis of $V$

1. I only
2. None of the statements are true
3. I and III only {correct}
4. II only
5. II and III only

**Explain:** Since $\mathcal{B}$ is a basis, the following properties must hold:

- $\mathcal{B}$ is a maximally linearly independent set of vectors in $V,$ and
- $\mathcal{B}$ spans $V.$

With that in mind, let's examine our statements.

**Statement I is true.** If $\{\mathbf{b_1},\mathbf{b_2}\}$ were linearly dependent, then there would exist $x_1$ and $x_2$ not both zero such that $x_1\mathbf{b_1}+x_2\mathbf{b_2}=\mathbf{0}.$ Then we would have

$$
x_1\mathbf{b_1}+x_2\mathbf{b_2}+0 \cdot \mathbf{b_3}=\mathbf{0},
$$

which would mean that $\mathcal{B}$ is linearly dependent, contradicting the fact that $\mathcal{B}$ is a basis of $V.$

**Statement II is false.** Since $\mathcal{B}$ is a maximally linearly independent set in $V,$ adding any vector $\mathbf{w} \in V$ to it gives a linearly dependent set.

**Statement III is true.** The equation

$$
x_1(2\mathbf{b}_1)+x_2\mathbf{b}_2+x_3\mathbf{b}_3=\mathbf{0}
$$

is equivalent to

$$
(2x_1)\mathbf{b}_1+x_2\mathbf{b}_2+x_3\mathbf{b}_3=\mathbf{0},
$$

which, since $\mathcal{B}$ is linearly independent, gives $2x_1=0,$ $x_2=0,$ $x_3=0,$ so $x_1=x_2=x_3=0.$ Also, $\{2\mathbf{b_1},\mathbf{b_2},\mathbf{b_3}\}$ spans $V$ since any linear combination of vectors from $\mathcal{B}$ can be rewritten as

$$
x_1\mathbf{b}_1+x_2\mathbf{b}_2+x_3\mathbf{b}_3 = \dfrac{x_1}{2}(2\mathbf{b}_1)+x_2\mathbf{b}_2+x_3\mathbf{b}_3.
$$

Therefore, the correct answer is "I and III only".
---
# Question 9.3.3

? Let $\mathcal{B}=\{\mathbf b_1,\mathbf b_2,\mathbf b_3\}$ be a basis of $\mathbb R^3.$ Which of the following statements are true?

-   **I.**  **I.** $\{\mathbf b_1,\mathbf b_2\}$ is a basis of $\mathbb R^3$
-   **II.**  **II.** $\{\mathbf b_1,\ \mathbf b_1+\mathbf b_2,\ \mathbf b_1+\mathbf b_2+\mathbf b_3\}$ is a basis of $\mathbb R^3$
-   **III.**  **III.** $\{\mathbf b_1,\mathbf b_2,\mathbf b_3,\ \mathbf b_1+\mathbf b_2\}$ is a basis of $\mathbb R^3$

1. I and II only
2. II only {correct}
3. II and III only
4. III only
5. None of the statements are true

**Explain:** Since $\mathcal{B}$ is a basis, the following properties must hold:

- $\mathcal{B}$ is a maximally linearly independent set of vectors in $\mathbb R^3,$ and
- $\mathcal{B}$ spans $\mathbb R^3.$

With that in mind, let's examine our statements.

**Statement I is false.** In order for $\{\mathbf b_1,\mathbf b_2\}$ to span $\mathbb R^3,$ every element of $\mathcal{B}$ must be expressible as a linear combination of $\mathbf b_1$ and $\mathbf b_2.$ But $\mathbf{b}_3$ can't be written that way, since that would make $\mathcal{B}$ linearly dependent.

**Statement II is true.** The equation

$$
x_1\mathbf{b}_1+x_2(\mathbf{b}_1+\mathbf{b}_2)+x_3(\mathbf{b}_1+\mathbf{b}_2+\mathbf{b}_3)=\mathbf{0}
$$

is equivalent to

$$
(x_1+x_2+x_3)\mathbf{b}_1+(x_2+x_3)\mathbf{b}_2+x_3\mathbf{b}_3=\mathbf{0},
$$

which, since $\mathcal{B}$ is linearly independent, gives

$$
\begin{cases}
x_1+x_2+x_3=0 \\
x_2+x_3=0 \\
x_3=0
\end{cases}
\qquad\Longrightarrow\qquad
\begin{cases}
x_1=0 \\
x_2=0 \\
x_3=0.
\end{cases}
$$

Also, the set spans $\mathbb R^3$ since any linear combination of vectors from $\mathcal{B}$ can be rewritten as

$$
y_1\mathbf{b}_1+y_2\mathbf{b}_2+y_3\mathbf{b}_3 = (y_1-y_2)\mathbf{b}_1+(y_2-y_3)(\mathbf{b}_1+\mathbf{b}_2)+y_3(\mathbf{b}_1+\mathbf{b}_2+\mathbf{b}_3).
$$

**Statement III is false.** Since $\mathcal{B}$ is a maximally linearly independent set, adding $\mathbf b_1+\mathbf b_2$ makes the set linearly dependent. Indeed,

$$
1\cdot\mathbf{b}_1+1\cdot\mathbf{b}_2+0\cdot\mathbf{b}_3+(-1)\cdot(\mathbf{b}_1+\mathbf{b}_2)=\mathbf{0}.
$$

Therefore, the correct answer is "II only".
---
# Question 9.3.4

? Let $\{\mathbf b_1,\mathbf b_2,\mathbf b_3,\mathbf b_4\}$ be a basis of a vector space $V.$ Which of the following statements are true?

-   **I.**  **I.** Any $5$ vectors in $V$ are linearly dependent
-   **II.**  **II.** $\{\mathbf b_1,\mathbf b_2,\mathbf b_3\}$ spans $V$
-   **III.**  **III.** $\{\mathbf b_1-\mathbf b_2,\ \mathbf b_2,\ \mathbf b_3,\ \mathbf b_4\}$ is a basis of $V$

1. I only
2. II and III only
3. I, II, and III
4. III only
5. I and III only {correct}

**Explain:** Since $\{\mathbf b_1,\mathbf b_2,\mathbf b_3,\mathbf b_4\}$ is a basis, it is a maximally linearly independent set of vectors in $V,$ and it spans $V.$

With that in mind, let's examine our statements.

**Statement I is true.** $V$ is spanned by the $4$ basis vectors, and in a space spanned by $4$ vectors, any set of more than $4$ vectors is linearly dependent. So any $5$ vectors in $V$ are linearly dependent.

**Statement II is false.** In order for $\{\mathbf b_1,\mathbf b_2,\mathbf b_3\}$ to span $V,$ the vector $\mathbf{b}_4$ would have to be a linear combination of $\mathbf b_1,\mathbf b_2,\mathbf b_3.$ But that would make the basis linearly dependent, which is impossible.

**Statement III is true.** The equation

$$
x_1(\mathbf{b}_1-\mathbf{b}_2)+x_2\mathbf{b}_2+x_3\mathbf{b}_3+x_4\mathbf{b}_4=\mathbf{0}
$$

is equivalent to

$$
x_1\mathbf{b}_1+(x_2-x_1)\mathbf{b}_2+x_3\mathbf{b}_3+x_4\mathbf{b}_4=\mathbf{0},
$$

which, since the basis is linearly independent, gives $x_1=0,$ $x_2-x_1=0,$ $x_3=0,$ $x_4=0,$ so all the coefficients are zero. Also, the set spans $V$ since

$$
y_1\mathbf{b}_1+y_2\mathbf{b}_2+y_3\mathbf{b}_3+y_4\mathbf{b}_4 = y_1(\mathbf{b}_1-\mathbf{b}_2)+(y_1+y_2)\mathbf{b}_2+y_3\mathbf{b}_3+y_4\mathbf{b}_4.
$$

Therefore, the correct answer is "I and III only".

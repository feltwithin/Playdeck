## Welcome

In Parts 1 and 2 you learned to multiply matrices row by column. You saw that order matters ($AB\neq BA$), and that the identity $I$ acts like the number $1$: $AI=IA=A$.

For numbers, dividing by $a$ means multiplying by $a^{-1}$, where $a\,a^{-1}=1$. Matrices have no division, but many have an **inverse** that does the same job. In this final lesson of a three-part series, you will learn to:

- check whether a matrix $B$ is the **inverse** of $A$;
- compute the **determinant** of a $2\times 2$ matrix;
- invert a $2\times 2$ matrix with the **formula**, and tell when no inverse exists;
- invert a $3\times 3$ matrix by **row-reducing $[A\mid I]$**;
- solve $A\mathbf{x}=\mathbf{b}$, $XA=B$ and $AXB=C$ with inverses.

Read each card, then test yourself on the checks. After you submit an answer, the explanation appears.

---

## The Inverse of a Matrix

A square matrix $A$ is **invertible** if there is a matrix $B$ with

$$
AB=I \quad\text{and}\quad BA=I.
$$

Then $B$ is **the inverse** of $A$, written $A^{-1}$. Not every square matrix has one. A matrix without an inverse is called **singular**.

To **check** a proposed inverse, just multiply.

**Example:** Is $B=\begin{bmatrix}3&-1\\-5&2\end{bmatrix}$ the inverse of $A=\begin{bmatrix}2&1\\5&3\end{bmatrix}$?

$$
AB=\begin{bmatrix}6-5&-2+2\\15-15&-5+6\end{bmatrix}=\begin{bmatrix}1&0\\0&1\end{bmatrix}=I.
$$

Likewise $BA=I$, so $B=A^{-1}$.

Watch the signs. The negative $-B$ gives $A(-B)=-I$, not $I$.

---

## Check: Inverse

? Which matrix $B$ satisfies $AB=BA=I$ for $A=\begin{bmatrix}1&2\\3&7\end{bmatrix}$?

1. $\begin{bmatrix}7&2\\3&1\end{bmatrix}$
2. $\begin{bmatrix}7&-2\\-3&1\end{bmatrix}$
3. $\begin{bmatrix}-1&-2\\-3&-7\end{bmatrix}$
4. $\begin{bmatrix}-7&2\\3&-1\end{bmatrix}$
5. $\begin{bmatrix}1&-2\\-3&7\end{bmatrix}$

**Correct:** 2

**Explain:** For option 2, $AB=\begin{bmatrix}7-6&-2+2\\21-21&-6+7\end{bmatrix}=I$, and $BA=I$ as well. Option 4 is the negative of the inverse and gives $AB=-I$; option 1 leaves out the minus signs and gives $AB=\begin{bmatrix}13&4\\42&13\end{bmatrix}$.

---

## Check: Inverse

? Which matrix $B$ satisfies $AB=BA=I$ for $A=\begin{bmatrix}3&2\\4&3\end{bmatrix}$?

1. $\begin{bmatrix}3&2\\4&3\end{bmatrix}$
2. $\begin{bmatrix}3&4\\2&3\end{bmatrix}$
3. $\begin{bmatrix}-3&2\\4&-3\end{bmatrix}$
4. $\begin{bmatrix}3&-2\\-4&3\end{bmatrix}$
5. $\begin{bmatrix}1&-1\\-1&1\end{bmatrix}$

**Correct:** 4

**Explain:** For option 4, $AB=\begin{bmatrix}9-8&-6+6\\12-12&-8+9\end{bmatrix}=I$, and $BA=I$ as well. Option 3 is the negative of the inverse and gives $AB=-I$; option 1 is $A$ itself, and $A^2\neq I$; option 2 is $A^T$.

---

## The Determinant of a 2×2 Matrix

Every $2\times 2$ matrix has a number called its **determinant**:

$$
\det\begin{bmatrix}a&b\\c&d\end{bmatrix}=ad-bc.
$$

Multiply down the main diagonal, then **subtract** the product of the other diagonal.

**Example:**

$$
\det\begin{bmatrix}3&-2\\4&1\end{bmatrix}=3\cdot 1-(-2)(4)=3+8=11.
$$

Keep the brackets around negative entries. $bc=(-2)(4)=-8$, and subtracting $-8$ **adds** $8$. A common slip is computing $ad+bc$ instead of $ad-bc$, which gives $3-8=-5$ here.

---

## Check: Determinant

? Find $\det A$ for $A=\begin{bmatrix}4&-3\\2&5\end{bmatrix}$.

1. $14$
2. $26$
3. $-26$
4. $-22$
5. $39$

**Correct:** 2

**Explain:** $ad-bc=4\cdot 5-(-3)(2)=20+6=26$. Option 1 is $ad+bc=14$, which adds the products instead of subtracting; option 3 has the sign flipped.

---

## Check: Determinant

? Find $\det A$ for $A=\begin{bmatrix}-2&5\\3&4\end{bmatrix}$.

1. $7$
2. $23$
3. $-22$
4. $-23$
5. $-16$

**Correct:** 4

**Explain:** $ad-bc=(-2)\cdot 4-(5)(3)=-8-15=-23$. Option 1 is $ad+bc=7$, which adds the products instead of subtracting; option 2 has the sign flipped.

---

## The 2×2 Inverse Formula

If $\det A=ad-bc\neq 0$, then

$$
\begin{bmatrix}a&b\\c&d\end{bmatrix}^{-1}=\frac{1}{ad-bc}\begin{bmatrix}d&-b\\-c&a\end{bmatrix}.
$$

There are three moves: **swap** the diagonal entries, **negate** the off-diagonal entries, and **divide** by the determinant.

**Example:** $A=\begin{bmatrix}3&1\\4&2\end{bmatrix}$.

- $\det A=3\cdot 2-1\cdot 4=2$.
- Swap $3$ and $2$, then negate $1$ and $4$: $\begin{bmatrix}2&-1\\-4&3\end{bmatrix}$.
- Divide by $2$:

$$
A^{-1}=\frac12\begin{bmatrix}2&-1\\-4&3\end{bmatrix}=\begin{bmatrix}1&-\tfrac12\\-2&\tfrac32\end{bmatrix}.
$$

Check one entry of $AA^{-1}$: row $1$ times column $1$ is $3\cdot 1+1\cdot(-2)=1$. ✓

---

## Check: 2×2 Inverse

? Find $A^{-1}$ for $A=\begin{bmatrix}4&1\\5&2\end{bmatrix}$.

1. $\frac{1}{3}\begin{bmatrix}2&-1\\-5&4\end{bmatrix}$
2. $\frac{1}{3}\begin{bmatrix}4&-1\\-5&2\end{bmatrix}$
3. $\frac{1}{3}\begin{bmatrix}2&1\\5&4\end{bmatrix}$
4. $\frac{1}{3}\begin{bmatrix}-2&1\\5&-4\end{bmatrix}$
5. $\frac{1}{13}\begin{bmatrix}2&-1\\-5&4\end{bmatrix}$

**Correct:** 1

**Explain:** $\det A=4\cdot 2-(1)(5)=3$. Swap the diagonal, negate the off-diagonal, and divide by $3$. Option 2 forgets to swap the diagonal; option 3 forgets to negate; option 4 is $-A^{-1}$; option 5 divides by $ad+bc=13$.

---

## Check: 2×2 Inverse

? Find $A^{-1}$ for $A=\begin{bmatrix}1&-3\\2&-4\end{bmatrix}$.

1. $\frac{1}{2}\begin{bmatrix}1&3\\-2&-4\end{bmatrix}$
2. $\frac{1}{2}\begin{bmatrix}-4&-3\\2&1\end{bmatrix}$
3. $\frac{1}{2}\begin{bmatrix}-4&3\\-2&1\end{bmatrix}$
4. $\frac{1}{2}\begin{bmatrix}4&-3\\2&-1\end{bmatrix}$
5. $-\frac{1}{10}\begin{bmatrix}-4&3\\-2&1\end{bmatrix}$

**Correct:** 3

**Explain:** $\det A=1\cdot(-4)-(-3)(2)=-4+6=2$. Swap the diagonal, negate the off-diagonal, and divide by $2$. Option 1 forgets to swap the diagonal; option 2 forgets to negate; option 4 is $-A^{-1}$; option 5 divides by $ad+bc=-10$.

---

## Check: 2×2 Inverse

? Find $A^{-1}$ for $A=\begin{bmatrix}2&3\\-1&5\end{bmatrix}$.

1. $\frac{1}{13}\begin{bmatrix}2&-3\\1&5\end{bmatrix}$
2. $\frac{1}{13}\begin{bmatrix}5&3\\-1&2\end{bmatrix}$
3. $\frac{1}{7}\begin{bmatrix}5&-3\\1&2\end{bmatrix}$
4. $-\frac{1}{13}\begin{bmatrix}5&-3\\1&2\end{bmatrix}$
5. $\frac{1}{13}\begin{bmatrix}5&-3\\1&2\end{bmatrix}$

**Correct:** 5

**Explain:** $\det A=2\cdot 5-(3)(-1)=10+3=13$. Swap the diagonal, negate the off-diagonal, and divide by $13$. Option 1 forgets to swap the diagonal; option 2 forgets to negate; option 3 divides by $ad+bc=7$; option 4 is $-A^{-1}$.

---

## When Is There No Inverse?

The formula divides by $\det A$, so:

> A $2\times 2$ matrix $A$ is **invertible exactly when $\det A\neq 0$**. If $\det A=0$, $A$ is **singular**.

To find the values of a parameter that make $A$ singular, set the determinant to $0$ and solve.

**Example:** For which $k$ is $A=\begin{bmatrix}k&4\\2&8\end{bmatrix}$ not invertible?

$$
\det A=8k-4\cdot 2=8k-8=0 \quad\Longrightarrow\quad k=1.
$$

Check: with $k=1$, row $2$ is $(2,8)=2\cdot(1,4)$, twice row $1$. Rows that are multiples of each other always give determinant $0$.

---

## Check: Singular Matrix

? For which value of $k$ is $A=\begin{bmatrix}k&6\\3&9\end{bmatrix}$ not invertible?

1. $-2$
2. $18$
3. $2$
4. $3$
5. $6$

**Correct:** 3

**Explain:** $\det A=k\cdot 9-6\cdot 3=9k-18$, and $9k-18=0$ gives $k=2$. Option 2, $18$, is the right side of $9k=18$ before dividing by $9$; option 1 has the sign flipped.

---

## Check: Singular Matrix

? For which value of $k$ is $A=\begin{bmatrix}5&k\\-2&4\end{bmatrix}$ not invertible?

1. $10$
2. $20$
3. $-20$
4. $-4$
5. $-10$

**Correct:** 5

**Explain:** $\det A=5\cdot 4-k(-2)=20+2k$, and $20+2k=0$ gives $k=-10$. Option 1 drops the sign when moving $20$ across; option 3 forgets to divide by $2$.

---

## Inverting a 3×3 Matrix: $[A\mid I]$

For larger matrices, use row reduction. Write $A$ and $I$ side by side and row-reduce until the left half becomes $I$:

$$
[\,A\mid I\,]\;\longrightarrow\;[\,I\mid A^{-1}\,].
$$

Whatever row operations turn $A$ into $I$ also turn $I$ into $A^{-1}$. Apply every operation to the **whole** row, both halves.

The order of work is the same as in Gaussian elimination:

1. Clear **below** each pivot, working left to right. This reaches echelon form.
2. Scale each pivot to $1$.
3. Clear **above** each pivot, working right to left.

Stopping after step 1 leaves the right half unfinished. That is a common wrong answer. If the left half ever gets a row of zeros, $A$ is singular and has no inverse.

The next card walks through one example.

---

## Worked Example: $[A\mid I]$ for a 3×3

? Row-reduce $[A\mid I]$ to find $A^{-1}$ for $A=\begin{bmatrix}1&0&1\\1&1&2\\0&1&2\end{bmatrix}$.

**Step:** Set up the augmented matrix:

$$
\left[\begin{array}{ccc|ccc}1&0&1&1&0&0\\1&1&2&0&1&0\\0&1&2&0&0&1\end{array}\right]
$$

**Step:** Clear below the first pivot with $R_2\to R_2-R_1$:

$$
\left[\begin{array}{ccc|ccc}1&0&1&1&0&0\\0&1&1&-1&1&0\\0&1&2&0&0&1\end{array}\right]
$$

**Step:** Clear below the second pivot with $R_3\to R_3-R_2$. The left half is now in echelon form, with every pivot already $1$:

$$
\left[\begin{array}{ccc|ccc}1&0&1&1&0&0\\0&1&1&-1&1&0\\0&0&1&1&-1&1\end{array}\right]
$$

**Step:** Clear above the third pivot with $R_1\to R_1-R_3$ and $R_2\to R_2-R_3$:

$$
\left[\begin{array}{ccc|ccc}1&0&0&0&1&-1\\0&1&0&-2&2&-1\\0&0&1&1&-1&1\end{array}\right]
$$

**Answer:** The left half is $I$, so

$$
A^{-1}=\begin{bmatrix}0&1&-1\\-2&2&-1\\1&-1&1\end{bmatrix}.
$$

Check: row $1$ of $A$ times column $1$ of $A^{-1}$ is $0+0+1=1$.

---

## When a Pivot Is Zero: Swap Rows

If the entry where a pivot belongs is $0$, **swap** that row with a lower row that has a nonzero entry in that column. Like every row operation, the swap applies to the **whole** row of $[A\mid I]$, right half included.

**Example:** $A=\begin{bmatrix}0&2\\1&3\end{bmatrix}$.

$$
\left[\begin{array}{cc|cc}0&2&1&0\\1&3&0&1\end{array}\right]
\xrightarrow{R_1\leftrightarrow R_2}
\left[\begin{array}{cc|cc}1&3&0&1\\0&2&1&0\end{array}\right]
\xrightarrow{R_2\to\frac12R_2}
\left[\begin{array}{cc|cc}1&3&0&1\\0&1&\tfrac12&0\end{array}\right]
$$

$$
\xrightarrow{R_1\to R_1-3R_2}
\left[\begin{array}{cc|cc}1&0&-\tfrac32&1\\0&1&\tfrac12&0\end{array}\right],
\qquad
A^{-1}=\begin{bmatrix}-\tfrac32&1\\\tfrac12&0\end{bmatrix}.
$$

The $2\times 2$ formula agrees: $\det A=-2$, and $\frac{1}{-2}\begin{bmatrix}3&-2\\-1&0\end{bmatrix}=\begin{bmatrix}-\tfrac32&1\\\tfrac12&0\end{bmatrix}$. Forgetting to swap the right half puts the rows of the answer in the wrong order.

---

## Check: 3×3 Inverse

? Row-reduce $[A\mid I]$ to find $A^{-1}$ for $$A=\begin{bmatrix}1&2&0\\1&2&1\\2&3&2\end{bmatrix}$$

1. $\begin{bmatrix}1&0&-1\\-4&2&1\\2&-1&0\end{bmatrix}$
2. $\begin{bmatrix}-1&4&-2\\0&-2&1\\1&-1&0\end{bmatrix}$
3. $\begin{bmatrix}1&-4&2\\0&2&-1\\-1&1&0\end{bmatrix}$
4. $\begin{bmatrix}1&0&0\\2&0&-1\\-1&1&0\end{bmatrix}$
5. $\begin{bmatrix}-1&-4&2\\0&2&-1\\-1&1&0\end{bmatrix}$

**Correct:** 3

**Explain:** After clearing column $1$, the second pivot position holds $0$, so swap $R_2\leftrightarrow R_3$. Row-reducing $[A\mid I]$ to $[I\mid B]$ gives $A^{-1}=\begin{bmatrix}1&-4&2\\0&2&-1\\-1&1&0\end{bmatrix}$. Check: $AA^{-1}=I$. Option 4 is the right half at echelon form, before clearing above the pivots; option 1 is the transpose; option 2 is the negative.

---

## Check: 3×3 Inverse

? Row-reduce $[A\mid I]$ to find $A^{-1}$ for $$A=\begin{bmatrix}1&0&2\\2&2&3\\2&3&3\end{bmatrix}$$

1. $\begin{bmatrix}-3&6&-4\\0&-1&1\\2&-3&2\end{bmatrix}$
2. $\begin{bmatrix}-3&0&2\\6&-1&-3\\-4&1&2\end{bmatrix}$
3. $\begin{bmatrix}3&-6&4\\0&1&-1\\-2&3&-2\end{bmatrix}$
4. $\begin{bmatrix}1&0&0\\-1&1/2&0\\2&-3&2\end{bmatrix}$
5. $\begin{bmatrix}3&6&-4\\0&-1&1\\2&-3&2\end{bmatrix}$

**Correct:** 1

**Explain:** Row-reducing $[A\mid I]$ to $[I\mid B]$ gives $A^{-1}=\begin{bmatrix}-3&6&-4\\0&-1&1\\2&-3&2\end{bmatrix}$. Check: $AA^{-1}=I$. Option 4 is the right half at echelon form, before clearing above the pivots; option 2 is the transpose; option 3 is the negative.

---

## Check: 3×3 Inverse

? Row-reduce $[A\mid I]$ to find $A^{-1}$ for $$A=\begin{bmatrix}0&1&2\\1&1&0\\1&2&3\end{bmatrix}$$

1. $\begin{bmatrix}-3&3&-1\\-1&2&-1\\2&-2&1\end{bmatrix}$
2. $\begin{bmatrix}-3&-1&2\\3&2&-2\\-1&-1&1\end{bmatrix}$
3. $\begin{bmatrix}3&1&-2\\-3&-2&2\\1&1&-1\end{bmatrix}$
4. $\begin{bmatrix}3&2&-2\\-3&-1&2\\-1&-1&1\end{bmatrix}$
5. $\begin{bmatrix}3&-1&2\\3&2&-2\\-1&-1&1\end{bmatrix}$

**Correct:** 2

**Explain:** Swap $R_1\leftrightarrow R_2$ first, since $a_{11}=0$. Row-reducing $[A\mid I]$ to $[I\mid B]$ gives $A^{-1}=\begin{bmatrix}-3&-1&2\\3&2&-2\\-1&-1&1\end{bmatrix}$. Check: $AA^{-1}=I$. Option 4 has rows $1$ and $2$ in the wrong order; option 1 is the transpose; option 3 is the negative.

---

## Check: 3×3 Inverse

? Row-reduce $[A\mid I]$ to find $A^{-1}$ for $$A=\begin{bmatrix}0&2&1\\1&0&3\\1&1&4\end{bmatrix}$$

1. $\begin{bmatrix}3&1&-1\\7&1&-2\\-6&-1&2\end{bmatrix}$
2. $\begin{bmatrix}-3&-7&6\\-1&-1&1\\1&2&-2\end{bmatrix}$
3. $\begin{bmatrix}1&1&-1\\3&7&-6\\-1&-2&2\end{bmatrix}$
4. $\begin{bmatrix}3&7&-6\\1&1&-1\\-1&-2&2\end{bmatrix}$
5. $\begin{bmatrix}-3&7&-6\\1&1&-1\\-1&-2&2\end{bmatrix}$

**Correct:** 4

**Explain:** Swap $R_1\leftrightarrow R_2$ first, since $a_{11}=0$. Row-reducing $[A\mid I]$ to $[I\mid B]$ gives $A^{-1}=\begin{bmatrix}3&7&-6\\1&1&-1\\-1&-2&2\end{bmatrix}$. Check: $AA^{-1}=I$. Option 3 has rows $1$ and $2$ in the wrong order; option 1 is the transpose; option 2 is the negative.

---

## Solving $A\mathbf{x}=\mathbf{b}$

If $A$ is invertible, multiply both sides of $A\mathbf{x}=\mathbf{b}$ **on the left** by $A^{-1}$:

$$
A^{-1}A\mathbf{x}=A^{-1}\mathbf{b}
\quad\Longrightarrow\quad
\mathbf{x}=A^{-1}\mathbf{b}.
$$

**Example:** $A=\begin{bmatrix}3&1\\5&2\end{bmatrix}$, $\mathbf{b}=\begin{bmatrix}4\\7\end{bmatrix}$.

$\det A=6-5=1$, so $A^{-1}=\begin{bmatrix}2&-1\\-5&3\end{bmatrix}$ and

$$
\mathbf{x}=\begin{bmatrix}2&-1\\-5&3\end{bmatrix}\begin{bmatrix}4\\7\end{bmatrix}=\begin{bmatrix}8-7\\-20+21\end{bmatrix}=\begin{bmatrix}1\\1\end{bmatrix}.
$$

Check: $3+1=4$ and $5+2=7$. ✓

If $A^{-1}$ is **given**, as in some $3\times 3$ problems, skip straight to the multiplication. Use $A^{-1}\mathbf{b}$, not $A\mathbf{b}$, and multiply the rows of $A^{-1}$, not its columns.

---

## Check: Solve Ax = b

? Solve $A\mathbf{x}=\mathbf{b}$ for $A=\begin{bmatrix}2&1\\4&3\end{bmatrix}$, $\mathbf{b}=\begin{bmatrix}4\\6\end{bmatrix}$.

1. $(6, -4)$
2. $(9, 14)$
3. $(3, -2)$
4. $(-6, 4)$
5. $(-3, 2)$

**Correct:** 3

**Explain:** $\det A=2\cdot3-(1)(4)=2$, so $A^{-1}=\frac{1}{2}\begin{bmatrix}3&-1\\-4&2\end{bmatrix}$ and $\mathbf{x}=A^{-1}\mathbf{b}=(3, -2)$. Option 1 forgets to divide by the determinant; option 5 has the sign flipped.

---

## Check: Solve Ax = b

? Solve $A\mathbf{x}=\mathbf{b}$ for $A=\begin{bmatrix}2&5\\1&4\end{bmatrix}$, $\mathbf{b}=\begin{bmatrix}-1\\-2\end{bmatrix}$.

1. $(2, -1)$
2. $(6, -3)$
3. $(-14/3, -5/3)$
4. $(-2/3, 1/3)$
5. $(-2, 1)$

**Correct:** 1

**Explain:** $\det A=2\cdot4-(5)(1)=3$, so $A^{-1}=\frac{1}{3}\begin{bmatrix}4&-5\\-1&2\end{bmatrix}$ and $\mathbf{x}=A^{-1}\mathbf{b}=(2, -1)$. Option 2 forgets to divide by the determinant; option 5 has the sign flipped.

---

## Check: Solve with a Given Inverse

? $A^{-1}=\begin{bmatrix}1&-1&0\\-1&2&0\\1&-2&1\end{bmatrix}$ for $A=\begin{bmatrix}2&1&0\\1&1&0\\0&1&1\end{bmatrix}$. Solve $A\mathbf{x}=\mathbf{b}$ with $\mathbf{b}=\begin{bmatrix}5\\3\\4\end{bmatrix}$.

1. $(6, -7, 4)$
2. $(2, 1, 3)$
3. $(13, 8, 7)$
4. $(-2, -1, -3)$
5. $(1, 2, 3)$

**Correct:** 2

**Explain:** $\mathbf{x}=A^{-1}\mathbf{b}=(5-3,\ -5+6,\ 5-6+4)=(2,1,3)$. Option 3 computes $A\mathbf{b}$ instead of $A^{-1}\mathbf{b}$; option 1 multiplies by the transpose of $A^{-1}$ (its columns instead of its rows).

---

## Check: Solve with a Given Inverse

? $A^{-1}=\begin{bmatrix}-5&-8&6\\3&4&-3\\-1&-1&1\end{bmatrix}$ for $A=\begin{bmatrix}1&2&0\\0&1&3\\1&3&4\end{bmatrix}$. Solve $A\mathbf{x}=\mathbf{b}$ with $\mathbf{b}=\begin{bmatrix}3\\5\\12\end{bmatrix}$.

1. $(-12, -16, 15)$
2. $(13, 41, 66)$
3. $(-17, 7, -4)$
4. $(-82, 47, -14)$
5. $(17, -7, 4)$

**Correct:** 5

**Explain:** $\mathbf{x}=A^{-1}\mathbf{b}=(-15-40+72,\ 9+20-36,\ -3-5+12)=(17,-7,4)$. Option 2 computes $A\mathbf{b}$ instead of $A^{-1}\mathbf{b}$; option 1 multiplies by the transpose of $A^{-1}$; option 3 has every sign flipped.

---

## Solving $XA=B$

When the unknown matrix $X$ is on the **left** of $A$, multiply by $A^{-1}$ on the **right**:

$$
XAA^{-1}=BA^{-1}
\quad\Longrightarrow\quad
X=BA^{-1}.
$$

Since $AB\neq BA$ in general, the side matters: $A^{-1}B$ solves $AX=B$, a different equation.

**Example:** $A=\begin{bmatrix}1&1\\0&1\end{bmatrix}$, $B=\begin{bmatrix}2&3\\1&4\end{bmatrix}$.

$\det A=1$, so $A^{-1}=\begin{bmatrix}1&-1\\0&1\end{bmatrix}$, and

$$
X=BA^{-1}=\begin{bmatrix}2&3\\1&4\end{bmatrix}\begin{bmatrix}1&-1\\0&1\end{bmatrix}=\begin{bmatrix}2&1\\1&3\end{bmatrix}.
$$

Check: $XA=\begin{bmatrix}2&1\\1&3\end{bmatrix}\begin{bmatrix}1&1\\0&1\end{bmatrix}=\begin{bmatrix}2&3\\1&4\end{bmatrix}=B$. ✓

---

## Check: Solve XA = B

? Solve $XA=B$ for $A=\begin{bmatrix}2&1\\3&2\end{bmatrix}$, $B=\begin{bmatrix}3&2\\1&4\end{bmatrix}$.

1. $\begin{bmatrix}5&0\\-7&2\end{bmatrix}$
2. $\begin{bmatrix}0&1\\-10&7\end{bmatrix}$
3. $\begin{bmatrix}12&7\\14&9\end{bmatrix}$
4. $\begin{bmatrix}1/5&0\\7/10&1/2\end{bmatrix}$
5. $\begin{bmatrix}4&-5\\-2&5\end{bmatrix}$

**Correct:** 2

**Explain:** $A^{-1}=\begin{bmatrix}2&-1\\-3&2\end{bmatrix}$ and $X=BA^{-1}=\begin{bmatrix}0&1\\-10&7\end{bmatrix}$. Option 1 is $A^{-1}B$, which multiplies on the wrong side; option 3 is $BA$, which multiplies by $A$ instead of $A^{-1}$.

---

## Check: Solve XA = B

? Solve $XA=B$ for $A=\begin{bmatrix}1&3\\1&4\end{bmatrix}$, $B=\begin{bmatrix}2&0\\5&1\end{bmatrix}$.

1. $\begin{bmatrix}-7&-3\\3&1\end{bmatrix}$
2. $\begin{bmatrix}2&6\\6&19\end{bmatrix}$
3. $\begin{bmatrix}1/2&3/2\\-3/2&-7/2\end{bmatrix}$
4. $\begin{bmatrix}8&-2\\17&-4\end{bmatrix}$
5. $\begin{bmatrix}8&-6\\19&-14\end{bmatrix}$

**Correct:** 5

**Explain:** $A^{-1}=\begin{bmatrix}4&-3\\-1&1\end{bmatrix}$ and $X=BA^{-1}=\begin{bmatrix}8&-6\\19&-14\end{bmatrix}$. Option 1 is $A^{-1}B$, which multiplies on the wrong side; option 2 is $BA$, which multiplies by $A$ instead of $A^{-1}$.

---

## Solving $AXB=C$

Now $X$ is sandwiched. Peel off each matrix **from its own side**:

- $A$ is on the left of $X$, so multiply by $A^{-1}$ on the **left**;
- $B$ is on the right of $X$, so multiply by $B^{-1}$ on the **right**.

$$
A^{-1}(AXB)B^{-1}=A^{-1}CB^{-1}
\quad\Longrightarrow\quad
X=A^{-1}CB^{-1}.
$$

**Example:** $A=\begin{bmatrix}1&1\\0&1\end{bmatrix}$, $B=\begin{bmatrix}2&0\\0&1\end{bmatrix}$, $C=\begin{bmatrix}6&1\\4&1\end{bmatrix}$.

$A^{-1}=\begin{bmatrix}1&-1\\0&1\end{bmatrix}$ and $B^{-1}=\begin{bmatrix}\tfrac12&0\\0&1\end{bmatrix}$. Then

$$
A^{-1}C=\begin{bmatrix}2&0\\4&1\end{bmatrix},
\qquad
X=(A^{-1}C)B^{-1}=\begin{bmatrix}1&0\\2&1\end{bmatrix}.
$$

Putting both inverses on one side ($A^{-1}B^{-1}C$), or swapping their sides ($B^{-1}CA^{-1}$), gives the wrong matrix.

---

## Check: Solve AXB = C

? Solve $AXB=C$ for $A=\begin{bmatrix}2&1\\1&1\end{bmatrix}$, $B=\begin{bmatrix}1&1\\0&1\end{bmatrix}$, $C=\begin{bmatrix}5&8\\3&6\end{bmatrix}$.

1. $\begin{bmatrix}-1&-4\\4&10\end{bmatrix}$
2. $\begin{bmatrix}0&2\\-3&9\end{bmatrix}$
3. $\begin{bmatrix}-3&14\\-3&12\end{bmatrix}$
4. $\begin{bmatrix}2&0\\1&3\end{bmatrix}$
5. $\begin{bmatrix}1&-2\\1&4\end{bmatrix}$

**Correct:** 4

**Explain:** $X=A^{-1}CB^{-1}$ with $A^{-1}=\begin{bmatrix}1&-1\\-1&2\end{bmatrix}$ and $B^{-1}=\begin{bmatrix}1&-1\\0&1\end{bmatrix}$, giving $\begin{bmatrix}2&0\\1&3\end{bmatrix}$. Option 2 is $B^{-1}CA^{-1}$, which swaps the sides of the two inverses; option 1 is $A^{-1}B^{-1}C$, which puts both inverses on the left.

---

## Check: Solve AXB = C

? Solve $AXB=C$ for $A=\begin{bmatrix}1&2\\1&3\end{bmatrix}$, $B=\begin{bmatrix}3&1\\2&1\end{bmatrix}$, $C=\begin{bmatrix}26&11\\35&15\end{bmatrix}$.

1. $\begin{bmatrix}-133&-58\\62&27\end{bmatrix}$
2. $\begin{bmatrix}2&1\\1&3\end{bmatrix}$
3. $\begin{bmatrix}-23&14\\136&-83\end{bmatrix}$
4. $\begin{bmatrix}149&-190\\200&-255\end{bmatrix}$
5. $\begin{bmatrix}-1&-1\\11&6\end{bmatrix}$

**Correct:** 2

**Explain:** $X=A^{-1}CB^{-1}$ with $A^{-1}=\begin{bmatrix}3&-2\\-1&1\end{bmatrix}$ and $B^{-1}=\begin{bmatrix}1&-1\\-2&3\end{bmatrix}$, giving $\begin{bmatrix}2&1\\1&3\end{bmatrix}$. Option 3 is $B^{-1}CA^{-1}$, which swaps the sides of the two inverses; option 1 is $A^{-1}B^{-1}C$, which puts both inverses on the left.

---

## Battle Royale: Inverses

Two mixed checks. Before you compute anything, decide:

- Is $A$ even **invertible**? Check $\det A\neq 0$.
- Which **side** does each inverse go on? It goes on the same side as the matrix it cancels.

---

## Check: Battle Royale

? Which equation is solved by $X=A^{-1}B$?

1. $XA=B$
2. $BX=A$
3. $AX=B$
4. $XB=A$
5. $AXA=B$

**Correct:** 3

**Explain:** Multiply $AX=B$ on the left by $A^{-1}$: $A^{-1}AX=A^{-1}B$, so $X=A^{-1}B$. Option 1, $XA=B$, needs $A^{-1}$ on the right and gives $X=BA^{-1}$; option 5 would need $A^{-1}BA^{-1}$.

---

## Check: Battle Royale

? Which matrix has **no** inverse?

1. $\begin{bmatrix}2&3\\4&5\end{bmatrix}$
2. $\begin{bmatrix}1&2\\3&4\end{bmatrix}$
3. $\begin{bmatrix}3&0\\0&3\end{bmatrix}$
4. $\begin{bmatrix}2&3\\4&6\end{bmatrix}$
5. $\begin{bmatrix}0&1\\1&0\end{bmatrix}$

**Correct:** 4

**Explain:** $\det\begin{bmatrix}2&3\\4&6\end{bmatrix}=12-12=0$. Row $2$ is twice row $1$, so the matrix is singular. The others have determinants $-2$, $-2$, $9$ and $-1$, all nonzero. A zero **entry** (options 3 and 5) does not stop a matrix from being invertible; only a zero **determinant** does.

---

## Wrap-Up

In this lesson you learned to:

- recognise $A^{-1}$ by checking $AA^{-1}=A^{-1}A=I$;
- compute $\det\begin{bmatrix}a&b\\c&d\end{bmatrix}=ad-bc$, and use $\det A\neq 0$ as the test for invertibility;
- invert a $2\times 2$ matrix: swap the diagonal, negate the off-diagonal, divide by the determinant;
- invert a $3\times 3$ matrix by row-reducing $[A\mid I]$ to $[I\mid A^{-1}]$, swapping whole rows when a pivot is $0$;
- solve $A\mathbf{x}=\mathbf{b}$ with $\mathbf{x}=A^{-1}\mathbf{b}$, $XA=B$ with $X=BA^{-1}$, and $AXB=C$ with $X=A^{-1}CB^{-1}$.

That completes the series: notation and arithmetic, the algebra of matrices, and now inverses and matrix equations.

---

## Check: Final

? Solve $A\mathbf{x}=\mathbf{b}$ for $A=\begin{bmatrix}4&3\\1&1\end{bmatrix}$, $\mathbf{b}=\begin{bmatrix}5\\2\end{bmatrix}$.

1. $(-1, 3)$
2. $(26, 7)$
3. $(3, -7)$
4. $(11, 13)$
5. $(1, -3)$

**Correct:** 1

**Explain:** $\det A=4-3=1$, so $A^{-1}=\begin{bmatrix}1&-3\\-1&4\end{bmatrix}$ and $\mathbf{x}=A^{-1}\mathbf{b}=(5-6,\ -5+8)=(-1,3)$. Check: $4(-1)+3(3)=5$ and $-1+3=2$. ✓ Option 2 is $A\mathbf{b}$; option 3 multiplies by the transpose of $A^{-1}$; option 4 forgets to negate the off-diagonal entries; option 5 has the sign flipped.

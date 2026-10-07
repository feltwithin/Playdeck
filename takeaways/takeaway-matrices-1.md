## Welcome

A **matrix** is a rectangular grid of numbers. Matrices store data, encode systems of equations, and describe transformations. Before you can do any of that, you need the basic language and arithmetic.

In this first lesson of a three-part series, you will learn to:

- state the **dimensions** of a matrix and read an **entry** $a_{ij}$,
- decide when two matrices are **equal** and solve for unknown entries,
- form the **transpose** $A^T$,
- **add**, **subtract** and **scale** matrices,
- tell when a sum or a product is **defined**,
- **multiply** matrices, row by column.

Read each card, then test yourself on the checks. After you submit an answer, the explanation appears.

---

## Dimensions

A matrix with $m$ rows and $n$ columns has **dimensions** $m\times n$ (read "$m$ by $n$"). Rows always come first.

$$
\begin{bmatrix}
2 & 0 & -1 & 5 \\
3 & 7 & 4 & 1
\end{bmatrix}
$$

This matrix has $2$ rows (horizontal) and $4$ columns (vertical), so it is $2\times 4$.

Two common slips:

- writing columns first ($4\times 2$),
- giving the number of entries ($8$) instead of the shape. A $2\times 4$ matrix and an $8\times 1$ matrix both hold $8$ numbers, but they are different shapes.

A matrix with the same number of rows and columns, such as $3\times 3$, is called **square**.

---

## Check: Dimensions

? State the dimensions of

$$
\begin{bmatrix}
1 & 4 \\
0 & -2 \\
6 & 3
\end{bmatrix}
$$

1. $2\times 3$
2. $3\times 2$
3. $6\times 1$
4. $1\times 6$
5. $3\times 3$

**Correct:** 2

**Explain:** There are $3$ rows and $2$ columns, so the dimensions are $3\times 2$. Option 1 writes columns first; option 3 gives the entry count $6$ as a shape.

---

## Check: Dimensions

? State the dimensions of

$$
\begin{bmatrix}
5 & 1 & 0 & -3 & 2 \\
4 & 8 & -6 & 7 & 9
\end{bmatrix}
$$

1. $5\times 2$
2. $10\times 1$
3. $2\times 2$
4. $5\times 5$
5. $2\times 5$

**Correct:** 5

**Explain:** There are $2$ rows and $5$ columns, so the dimensions are $2\times 5$. Option 1 writes columns first; option 2 gives the entry count $10$ as a shape.

---

## Entries

We name a matrix with a capital letter and its entries with the matching lowercase letter. The entry in **row $i$, column $j$** is $a_{ij}$. Again, the row comes first.

$$
A=\begin{bmatrix}
5 & -1 & 8 \\
2 & 0 & 3
\end{bmatrix}
$$

- $a_{12}$: row $1$, column $2$, so $a_{12}=-1$.
- $a_{21}$: row $2$, column $1$, so $a_{21}=2$.
- $a_{23}$: row $2$, column $3$, so $a_{23}=3$.

Watch the order: $a_{12}=-1$ but $a_{21}=2$. Swapping the indices usually gives a different entry.

To find $a_{ij}$, go to row $i$ first, then count across to column $j$.

---

## Check: Entries

? For

$$
\begin{bmatrix}
4 & -2 & 7 \\
1 & 0 & 5 \\
-3 & 8 & 6
\end{bmatrix}
$$

find $m_{31}$.

1. $-3$
2. $7$
3. $1$
4. $8$
5. $4$

**Correct:** 1

**Explain:** Row $3$ is $-3,\ 8,\ 6$, and its first entry is $-3$. Option 2 is $m_{13}$, with the indices swapped.

---

## Check: Entries

? For

$$
\begin{bmatrix}
2 & 9 & 1 & 6 \\
0 & 5 & -4 & 3 \\
7 & 1 & 8 & -2
\end{bmatrix}
$$

find $n_{24}$.

1. $-4$
2. $6$
3. $3$
4. $-2$
5. $0$

**Correct:** 3

**Explain:** Row $2$ is $0,\ 5,\ -4,\ 3$, and its fourth entry is $3$. Option 1 is $n_{23}$ and option 2 is $n_{14}$, one index off.

---

## Equal Matrices

Two matrices are **equal** when

1. they have the **same dimensions**, and
2. every pair of **matching entries** is equal.

So a single matrix equation stands for one ordinary equation per entry.

**Example:** Find $x$ and $y$ if

$$
\begin{bmatrix} x-2 & 4 \\ 0 & 3y \end{bmatrix} = \begin{bmatrix} 5 & 4 \\ 0 & 12 \end{bmatrix}.
$$

Both matrices are $2\times 2$. Match the entries that contain unknowns:

- top-left: $x-2=5$, so $x=7$;
- bottom-right: $3y=12$, so $y=4$.

The other entries ($4=4$ and $0=0$) already agree. Remember to solve each equation. Copying $5$ and $12$ across as the answers is a common slip.

---

## Check: Equal Matrices

? Find $a$ and $b$ if

$$
\begin{bmatrix} 2a & -1 \\ 4 & b-3 \end{bmatrix} = \begin{bmatrix} 12 & -1 \\ 4 & 2 \end{bmatrix}.
$$

1. $a=12,\ b=2$
2. $a=6,\ b=-1$
3. $a=24,\ b=5$
4. $a=6,\ b=5$
5. $a=5,\ b=6$

**Correct:** 4

**Explain:** Both are $2\times 2$. Matching entries: $2a=12$ gives $a=6$, and $b-3=2$ gives $b=5$. Option 1 copies the right-hand entries without solving; option 2 subtracts $3$ instead of adding it.

---

## Check: Equal Matrices

? Find $x$ and $y$ if

$$
\begin{bmatrix} x+1 & 0 \\ 3 & 2y \end{bmatrix} = \begin{bmatrix} 4 & 0 \\ 3 & -8 \end{bmatrix}.
$$

1. $x=4,\ y=-8$
2. $x=3,\ y=-4$
3. $x=3,\ y=4$
4. $x=5,\ y=-4$
5. $x=3,\ y=-16$

**Correct:** 2

**Explain:** Both are $2\times 2$. Matching entries: $x+1=4$ gives $x=3$, and $2y=-8$ gives $y=-4$. Option 1 copies the right-hand entries without solving; option 4 adds $1$ instead of subtracting it.

---

## The Transpose

The **transpose** $A^T$ is formed by turning the **columns of $A$ into rows**, in order: column $1$ of $A$ becomes row $1$ of $A^T$, column $2$ becomes row $2$, and so on.

**Example:**

$$
A=\begin{bmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \end{bmatrix}
\quad\Longrightarrow\quad
A^T=\begin{bmatrix} 1 & 4 \\ 2 & 5 \\ 3 & 6 \end{bmatrix}
$$

- Column $1$ of $A$ is $1, 4$, so row $1$ of $A^T$ is $1, 4$.
- Column $2$ of $A$ is $2, 5$, so row $2$ of $A^T$ is $2, 5$.
- Column $3$ of $A$ is $3, 6$, so row $3$ of $A^T$ is $3, 6$.

You get the same result by turning the rows of $A$ into columns. Do not refill the new shape in reading order. That would give $\begin{bmatrix} 1 & 2 \\ 3 & 4 \\ 5 & 6 \end{bmatrix}$, which has the right shape but the wrong entries.

---

## Check: Transpose

? Find $B^T$ for $B = \begin{bmatrix}2 & -1 \\ 5 & 0 \\ 3 & 4\end{bmatrix}$.

1. $\begin{bmatrix}2 & -1 \\ 5 & 0 \\ 3 & 4\end{bmatrix}$
2. $\begin{bmatrix}2 & -1 & 5 \\ 0 & 3 & 4\end{bmatrix}$
3. $\begin{bmatrix}2 & 5 & 3 \\ -1 & 0 & 4\end{bmatrix}$
4. $\begin{bmatrix}-1 & 0 & 4 \\ 2 & 5 & 3\end{bmatrix}$
5. $\begin{bmatrix}3 & 5 & 2 \\ 4 & 0 & -1\end{bmatrix}$

**Correct:** 3

**Explain:** Column $1$ of $B$ is $2,5,3$ and column $2$ is $-1,0,4$. These become rows $1$ and $2$ of $B^T$. Option 1 leaves $B$ unchanged; option 2 refills the entries in reading order; option 4 has the rows in the wrong order.

---

## Check: Transpose

? Find $C^T$ for $C = \begin{bmatrix}3 & 0 & -2 & 1 \\ 6 & 5 & 4 & -1\end{bmatrix}$.

1. $\begin{bmatrix}3 & 6 \\ 0 & 5 \\ -2 & 4 \\ 1 & -1\end{bmatrix}$
2. $\begin{bmatrix}3 & 0 & -2 & 1 \\ 6 & 5 & 4 & -1\end{bmatrix}$
3. $\begin{bmatrix}3 & 0 \\ -2 & 1 \\ 6 & 5 \\ 4 & -1\end{bmatrix}$
4. $\begin{bmatrix}1 & -1 \\ -2 & 4 \\ 0 & 5 \\ 3 & 6\end{bmatrix}$
5. $\begin{bmatrix}6 & 3 \\ 5 & 0 \\ 4 & -2 \\ -1 & 1\end{bmatrix}$

**Correct:** 1

**Explain:** The columns of $C$ are $(3,6)$, $(0,5)$, $(-2,4)$, $(1,-1)$. Each becomes a row of $C^T$, in that order. Option 2 leaves $C$ unchanged; option 3 refills the entries in reading order; option 4 writes the rows of $C^T$ in reverse order.

---

## Transpose: Size and Entries

Because rows and columns swap:

- **Size:** if $A$ is $m\times n$, then $A^T$ is $n\times m$.
- **Entries:** the entry of $A^T$ in row $i$, column $j$ is the entry of $A$ in row $j$, column $i$:

$$
(A^T)_{ij} = a_{ji}.
$$

**Example:** Let $A=\begin{bmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \end{bmatrix}$, which is $2\times 3$.

- $A^T$ is $3\times 2$.
- $(A^T)_{32} = a_{23}$, the entry in row $2$, column $3$ of $A$. So $(A^T)_{32}=6$.

Check against $A^T=\begin{bmatrix} 1 & 4 \\ 2 & 5 \\ 3 & 6 \end{bmatrix}$: row $3$, column $2$ is indeed $6$. With the swap rule you can read any entry of $A^T$ without writing all of $A^T$ out.

---

## Check: Transpose Size

? $A$ is $7\times 4$. State the dimensions of $A^T$.

1. $7\times 4$
2. $4\times 7$
3. $28\times 1$
4. $7\times 7$
5. $4\times 4$

**Correct:** 2

**Explain:** Rows and columns swap: $7\times 4$ becomes $4\times 7$. Option 1 keeps the original dimensions; option 3 uses $28$ entries as a shape.

---

## Check: Transpose Size

? $A$ is $2\times 6$. State the dimensions of $A^T$.

1. $2\times 6$
2. $12\times 1$
3. $2\times 2$
4. $6\times 2$
5. $6\times 6$

**Correct:** 4

**Explain:** Rows and columns swap: $2\times 6$ becomes $6\times 2$. Option 1 keeps the original dimensions; option 2 uses $12$ entries as a shape.

---

## Check: Transpose Entries

? For $E = \begin{bmatrix}1 & -4 & 6 \\ 7 & 2 & -5 \\ 0 & 9 & 3 \\ 8 & -2 & 4\end{bmatrix}$, find $(E^T)_{31}$.

1. $1$
2. $0$
3. $3$
4. $6$
5. $-4$

**Correct:** 4

**Explain:** $(E^T)_{31} = e_{13}$, the first row's third entry: $6$. Option 2 is $e_{31}$, where the indices were not swapped.

---

## Check: Transpose Entries

? For $G = \begin{bmatrix}5 & -3 & 0 & 2 \\ 1 & 7 & -6 & 4\end{bmatrix}$, find $(G^T)_{42}$.

1. $2$
2. $4$
3. $-6$
4. $7$
5. $1$

**Correct:** 2

**Explain:** $(G^T)_{42} = g_{24}$, the second row's fourth entry: $4$. Option 1 is $g_{14}$, which reads the wrong row.

---

## Adding and Subtracting

To add or subtract two matrices of the **same dimensions**, combine **matching entries**:

$$
(A+B)_{ij} = a_{ij}+b_{ij}, \qquad (A-B)_{ij} = a_{ij}-b_{ij}.
$$

**Example:** Let $A=\begin{bmatrix} 1 & -2 \\ 3 & 0 \end{bmatrix}$ and $B=\begin{bmatrix} 4 & 5 \\ -1 & 2 \end{bmatrix}$.

$$
A+B=\begin{bmatrix} 1+4 & -2+5 \\ 3+(-1) & 0+2 \end{bmatrix}=\begin{bmatrix} 5 & 3 \\ 2 & 2 \end{bmatrix}
$$

$$
A-B=\begin{bmatrix} 1-4 & -2-5 \\ 3-(-1) & 0-2 \end{bmatrix}=\begin{bmatrix} -3 & -7 \\ 4 & -2 \end{bmatrix}
$$

Take care with negative entries: $3-(-1)=4$. Also note that $B-A$ is the negative of $A-B$, so the order matters for subtraction.

---

## Check: Sum

? Compute $A+B$ for $A=\begin{bmatrix} 3 & -2 \\ 0 & 5 \end{bmatrix}$ and $B=\begin{bmatrix} -1 & 4 \\ 7 & -3 \end{bmatrix}$.

1. $\begin{bmatrix} 4 & -6 \\ -7 & 8 \end{bmatrix}$
2. $\begin{bmatrix} -3 & -8 \\ 0 & -15 \end{bmatrix}$
3. $\begin{bmatrix} 2 & 2 \\ 7 & 2 \end{bmatrix}$
4. $\begin{bmatrix} 2 & 6 \\ 7 & 2 \end{bmatrix}$
5. $\begin{bmatrix} 2 & 2 \\ 7 & 8 \end{bmatrix}$

**Correct:** 3

**Explain:** Add matching entries: $3+(-1)=2$, $-2+4=2$, $0+7=7$, $5+(-3)=2$. Option 1 is $A-B$ and option 2 multiplies the entries instead of adding them.

---

## Check: Difference

? Compute $A-B$ for $A=\begin{bmatrix} 6 & -3 \\ 1 & 4 \end{bmatrix}$ and $B=\begin{bmatrix} 2 & -5 \\ -4 & 7 \end{bmatrix}$.

1. $\begin{bmatrix} 4 & 2 \\ 5 & -3 \end{bmatrix}$
2. $\begin{bmatrix} 8 & -8 \\ -3 & 11 \end{bmatrix}$
3. $\begin{bmatrix} -4 & -2 \\ -5 & 3 \end{bmatrix}$
4. $\begin{bmatrix} 4 & -8 \\ 5 & -3 \end{bmatrix}$
5. $\begin{bmatrix} 4 & 2 \\ -3 & -3 \end{bmatrix}$

**Correct:** 1

**Explain:** Subtract matching entries: $6-2=4$, $-3-(-5)=2$, $1-(-4)=5$, $4-7=-3$. Option 2 is $A+B$ and option 3 is $B-A$.

---

## Scalar Multiples

To multiply a matrix by a number $k$ (a **scalar**), multiply **every entry** by $k$:

$$
(kA)_{ij} = k\,a_{ij}.
$$

**Example:** Let $A=\begin{bmatrix} 3 & -1 \\ 0 & 4 \end{bmatrix}$.

$$
2A=\begin{bmatrix} 6 & -2 \\ 0 & 8 \end{bmatrix},
\qquad
-A=(-1)A=\begin{bmatrix} -3 & 1 \\ 0 & -4 \end{bmatrix}.
$$

With a negative scalar, every sign flips: a negative entry times a negative scalar is **positive**. Two common slips are scaling only the first entry and dropping the minus sign of the scalar.

---

## Check: Scalar Multiple

? Compute $-3A$ for $A=\begin{bmatrix} 4 & -2 \\ 1 & 5 \end{bmatrix}$.

1. $\begin{bmatrix} 12 & -6 \\ 3 & 15 \end{bmatrix}$
2. $\begin{bmatrix} -12 & -2 \\ 1 & 5 \end{bmatrix}$
3. $\begin{bmatrix} -12 & -6 \\ -3 & -15 \end{bmatrix}$
4. $\begin{bmatrix} -12 & 6 \\ -3 & -15 \end{bmatrix}$
5. $\begin{bmatrix} 1 & -5 \\ -2 & 2 \end{bmatrix}$

**Correct:** 4

**Explain:** Multiply each entry by $-3$: $-12$, $6$, $-3$, $-15$. Option 1 is $3A$, option 2 scales only the first entry, and option 3 gets the sign of $-3\cdot(-2)$ wrong.

---

## Check: Scalar Multiple

? Compute $-\tfrac12 A$ for $A=\begin{bmatrix} 6 & -4 \\ -2 & 8 \end{bmatrix}$.

1. $\begin{bmatrix} 3 & -2 \\ -1 & 4 \end{bmatrix}$
2. $\begin{bmatrix} -3 & 2 \\ 1 & -4 \end{bmatrix}$
3. $\begin{bmatrix} -12 & 8 \\ 4 & -16 \end{bmatrix}$
4. $\begin{bmatrix} -3 & -2 \\ -1 & -4 \end{bmatrix}$
5. $\begin{bmatrix} -3 & 2 \\ 1 & 4 \end{bmatrix}$

**Correct:** 2

**Explain:** Multiply each entry by $-\tfrac12$: $-3$, $2$, $1$, $-4$. Option 1 is $\tfrac12 A$ and option 3 is $-2A$.

---

## When Is a Sum Defined?

A sum $A+B$ (or a difference $A-B$) is defined **only when $A$ and $B$ have identical dimensions**. There has to be a matching entry for every entry.

**Example:** $A$ is $3\times 2$.

- A $3\times 2$ matrix can be added to $A$.
- A $2\times 3$ matrix **cannot**. It has the rows and columns swapped.
- A $6\times 1$ matrix **cannot**. It has the same number of entries ($6$), but a different shape.
- A $3\times 3$ matrix **cannot**. Only the rows match.

Both numbers must match, in the same order.

---

## Check: Defined Sums

? $A$ is $2\times 5$. Which matrix can be added to $A$?

1. a $5\times 2$ matrix
2. a $2\times 2$ matrix
3. a $2\times 5$ matrix
4. a $10\times 1$ matrix
5. a $5\times 5$ matrix

**Correct:** 3

**Explain:** The dimensions must be identical, so the other matrix must be $2\times 5$. Option 1 swaps rows and columns; option 4 has the same entry count $10$ but a different shape.

---

## Check: Defined Sums

? $A$ is $4\times 2$. Which matrix can be added to $A$?

1. a $4\times 4$ matrix
2. a $2\times 4$ matrix
3. a $8\times 1$ matrix
4. a $2\times 2$ matrix
5. a $4\times 2$ matrix

**Correct:** 5

**Explain:** The dimensions must be identical, so the other matrix must be $4\times 2$. Option 2 swaps rows and columns; option 3 has the same entry count $8$ but a different shape.

---

## When Is a Product Defined?

Matrix multiplication pairs a **row of $A$** with a **column of $B$**, so a row of $A$ must be as long as a column of $B$:

> $AB$ is defined when the **number of columns of $A$** equals the **number of rows of $B$**.

Write the sizes side by side and compare the **inner** numbers. If they match, the **outer** numbers give the size of $AB$:

$$
\underset{3\times \boxed{4}}{A}\;\underset{\boxed{4}\times 2}{B} \;=\; \underset{3\times 2}{AB}
$$

**Examples:**

- $(3\times 4)(4\times 2)$: the inner numbers are $4$ and $4$, so $AB$ is defined and is $3\times 2$.
- $(2\times 3)(2\times 3)$: the inner numbers are $3$ and $2$, so $AB$ is **not defined**, even though the two matrices are the same size.

---

## Check: Defined Products

? $A$ is $4\times 2$ and $B$ is $2\times 3$. What is $AB$?

1. Defined, $2\times 2$
2. Defined, $4\times 3$
3. Defined, $2\times 3$
4. Not defined
5. Defined, $3\times 4$

**Correct:** 2

**Explain:** $(4\times 2)(2\times 3)$ has matching inner numbers $2$, so $AB$ is defined with outer size $4\times 3$. Option 1 keeps the inner numbers; option 5 reverses the outer numbers.

---

## Check: Defined Products

? $A$ is $2\times 3$ and $B$ is $2\times 2$. What is $AB$?

1. Defined, $2\times 2$
2. Defined, $3\times 2$
3. Not defined
4. Defined, $2\times 3$
5. Defined, $3\times 3$

**Correct:** 3

**Explain:** $(2\times 3)(2\times 2)$ has inner numbers $3$ and $2$, which differ, so $AB$ is not defined. Option 4 comes from checking only that the first numbers match.

---

## Multiplying Matrices

The entry of $AB$ in **row $i$, column $j$** is row $i$ of $A$ "dotted" with column $j$ of $B$. Multiply matching entries, then add:

$$
(AB)_{ij} = a_{i1}b_{1j} + a_{i2}b_{2j} + \cdots
$$

**Example:** Let $A=\begin{bmatrix}2&1\\3&4\end{bmatrix}$ and $B=\begin{bmatrix}1&0\\5&2\end{bmatrix}$.

- Row $1$ of $A$ with column $1$ of $B$: $2\cdot 1+1\cdot 5=7$.
- Row $1$ of $A$ with column $2$ of $B$: $2\cdot 0+1\cdot 2=2$.
- Row $2$ of $A$ with column $1$ of $B$: $3\cdot 1+4\cdot 5=23$.
- Row $2$ of $A$ with column $2$ of $B$: $3\cdot 0+4\cdot 2=8$.

$$
AB=\begin{bmatrix}7&2\\23&8\end{bmatrix}
$$

This is **not** the same as multiplying entries in the same position, which would give $\begin{bmatrix}2&0\\15&8\end{bmatrix}$. The order matters too: here $BA=\begin{bmatrix}2&1\\16&13\end{bmatrix}\neq AB$.

---

## Check: Multiply 2×2

? Compute $AB$ for

$$A=\begin{bmatrix}1&3\\2&-2\end{bmatrix},\quad B=\begin{bmatrix}5&0\\1&4\end{bmatrix}.$$

1. $\begin{bmatrix}5&15\\9&-5\end{bmatrix}$
2. $\begin{bmatrix}8&12\\8&-8\end{bmatrix}$
3. $\begin{bmatrix}5&0\\2&-8\end{bmatrix}$
4. $\begin{bmatrix}8&8\\12&-8\end{bmatrix}$
5. $\begin{bmatrix}5&13\\10&-6\end{bmatrix}$

**Correct:** 2

**Explain:** Row $1$ of $A$ with column $1$ of $B$: $1\cdot 5+3\cdot 1=8$; with column $2$: $1\cdot 0+3\cdot 4=12$. Row $2$: $2\cdot 5+(-2)\cdot 1=8$ and $2\cdot 0+(-2)\cdot 4=-8$. Option 1 is $BA$; option 3 multiplies entries in the same position; option 4 is the transpose of $AB$.

---

## Check: Multiply 2×2

? Compute $AB$ for

$$A=\begin{bmatrix}3&1\\-1&2\end{bmatrix},\quad B=\begin{bmatrix}2&-3\\4&1\end{bmatrix}.$$

1. $\begin{bmatrix}9&-4\\11&6\end{bmatrix}$
2. $\begin{bmatrix}6&-3\\-4&2\end{bmatrix}$
3. $\begin{bmatrix}10&6\\-8&5\end{bmatrix}$
4. $\begin{bmatrix}10&-8\\6&5\end{bmatrix}$
5. $\begin{bmatrix}3&13\\-8&-2\end{bmatrix}$

**Correct:** 4

**Explain:** Row $1$ of $A$: $3\cdot 2+1\cdot 4=10$ and $3\cdot(-3)+1\cdot 1=-8$. Row $2$: $(-1)\cdot 2+2\cdot 4=6$ and $(-1)\cdot(-3)+2\cdot 1=5$. Option 1 is $BA$; option 2 multiplies entries in the same position; option 3 is the transpose of $AB$.

---

## Products of Non-Square Matrices

The row-times-column rule works for any defined product. Check the sizes first. The size of the answer tells you how many entries to compute.

**Example:** $A=\begin{bmatrix}1&2&0\\3&-1&2\end{bmatrix}$ is $2\times 3$ and $B=\begin{bmatrix}2&1\\0&3\\1&-1\end{bmatrix}$ is $3\times 2$.

$(2\times 3)(3\times 2)$: the inner numbers match, so $AB$ is $2\times 2$. Each entry now has **three** products:

- Row $1$, column $1$: $1\cdot 2+2\cdot 0+0\cdot 1=2$
- Row $1$, column $2$: $1\cdot 1+2\cdot 3+0\cdot(-1)=7$
- Row $2$, column $1$: $3\cdot 2+(-1)\cdot 0+2\cdot 1=8$
- Row $2$, column $2$: $3\cdot 1+(-1)\cdot 3+2\cdot(-1)=-2$

$$
AB=\begin{bmatrix}2&7\\8&-2\end{bmatrix}
$$

In the other order, $(3\times 2)(2\times 3)$ makes $BA$ a $3\times 3$ matrix. It is a completely different size.

---

## Check: Multiply Non-Square

? Compute $AB$ for

$$A=\begin{bmatrix}2&1&3\\0&-1&4\end{bmatrix},\quad B=\begin{bmatrix}1&2\\3&0\\-2&1\end{bmatrix}.$$

1. $\begin{bmatrix}2&-1&11\\6&3&9\\-4&-3&-2\end{bmatrix}$
2. $\begin{bmatrix}-1&-11\\7&4\end{bmatrix}$
3. $\begin{bmatrix}5&4\\-3&0\end{bmatrix}$
4. $\begin{bmatrix}-3&3\\-11&4\end{bmatrix}$
5. $\begin{bmatrix}-1&7\\-11&4\end{bmatrix}$

**Correct:** 5

**Explain:** $AB$ is $2\times 2$. Row $1$ of $A$: $2+3-6=-1$ and $4+0+3=7$. Row $2$: $0-3-8=-11$ and $0+0+4=4$. Option 1 is $BA$, which is $3\times 3$; option 2 is the transpose of $AB$; option 4 drops the first product in each entry.

---

## Check: Multiply Non-Square

? Compute $AB$ for

$$A=\begin{bmatrix}1&0&2\\4&3&-1\end{bmatrix},\quad B=\begin{bmatrix}3&1\\2&-2\\1&5\end{bmatrix}.$$

1. $\begin{bmatrix}5&11\\17&-7\end{bmatrix}$
2. $\begin{bmatrix}7&3&5\\-6&-6&6\\21&15&-3\end{bmatrix}$
3. $\begin{bmatrix}5&17\\11&-7\end{bmatrix}$
4. $\begin{bmatrix}3&1\\18&-2\end{bmatrix}$
5. $\begin{bmatrix}2&10\\5&-11\end{bmatrix}$

**Correct:** 1

**Explain:** $AB$ is $2\times 2$. Row $1$ of $A$: $3+0+2=5$ and $1+0+10=11$. Row $2$: $12+6-1=17$ and $4-6-5=-7$. Option 2 is $BA$, which is $3\times 3$; option 3 is the transpose of $AB$; option 5 drops the first product in each entry.

---

## Battle Royale: Matrix Arithmetic

Time to mix it up. The next few checks combine everything from this lesson: sizes, transposes, sums, scalar multiples and products.

For each one, first decide **which rule applies**:

- a **sum** needs identical sizes and works entry by entry;
- a **product** needs matching inner numbers and works row by column;
- a **transpose** swaps rows and columns, so $(A^T)_{ij}=a_{ji}$.

---

## Check: Battle Royale

? $A$ is $2\times 3$ and $B$ is $2\times 4$. What is $A^TB$?

1. Defined, $2\times 4$
2. Not defined
3. Defined, $4\times 3$
4. Defined, $3\times 4$
5. Defined, $3\times 2$

**Correct:** 4

**Explain:** $A^T$ is $3\times 2$, so $A^TB$ is $(3\times 2)(2\times 4)$. The inner numbers match, and the outer size is $3\times 4$. Option 2 forgets to transpose $A$ first, since $(2\times 3)(2\times 4)$ really is undefined; option 3 reverses the outer numbers.

---

## Check: Battle Royale

? Compute $2A-B^T$ for $A=\begin{bmatrix}1&0\\3&-2\end{bmatrix}$ and $B=\begin{bmatrix}4&1\\2&5\end{bmatrix}$.

1. $\begin{bmatrix}-2&-1\\4&-9\end{bmatrix}$
2. $\begin{bmatrix}-2&-2\\5&-9\end{bmatrix}$
3. $\begin{bmatrix}-6&-4\\4&-14\end{bmatrix}$
4. $\begin{bmatrix}2&2\\-5&9\end{bmatrix}$
5. $\begin{bmatrix}-3&-2\\2&-7\end{bmatrix}$

**Correct:** 2

**Explain:** $2A=\begin{bmatrix}2&0\\6&-4\end{bmatrix}$ and $B^T=\begin{bmatrix}4&2\\1&5\end{bmatrix}$, so $2A-B^T=\begin{bmatrix}-2&-2\\5&-9\end{bmatrix}$. Option 1 forgets to transpose $B$; option 4 is $B^T-2A$; option 5 forgets to double $A$.

---

## Check: Battle Royale

? For $A=\begin{bmatrix}1&4\\-2&3\end{bmatrix}$ and $B=\begin{bmatrix}5&-1\\2&6\end{bmatrix}$, find the entry of $AB$ in row $2$, column $1$.

1. $13$
2. $23$
3. $-10$
4. $-13$
5. $-4$

**Correct:** 5

**Explain:** Row $2$ of $A$ is $(-2,3)$ and column $1$ of $B$ is $(5,2)$: $(-2)\cdot 5+3\cdot 2=-4$. Option 1 uses row $1$ instead of row $2$; option 3 is the same entry of $BA$; option 4 pairs row $2$ of $A$ with row $1$ of $B$.

---

## Wrap-Up

In this lesson you learned to:

- read **dimensions** as rows $\times$ columns, and entries $a_{ij}$ as row $i$, column $j$;
- solve **matrix equations** entry by entry (same size, matching entries equal);
- form the **transpose**: columns become rows, $m\times n$ becomes $n\times m$, and $(A^T)_{ij}=a_{ji}$;
- **add, subtract and scale** entry by entry, which needs identical sizes for sums;
- check that a **product** is defined (inner numbers match; outer numbers give the size), and **multiply** row by column.

Next up: Part 2, **Algebra and Special Matrices**. You'll see which rules of ordinary algebra still work for matrices (and which break, like $AB=BA$), and meet the identity, zero, triangular, diagonal and symmetric matrices.

---

## Check: Final

? Compute $AB$ for $A=\begin{bmatrix}2&-1\\0&3\end{bmatrix}$ and $B=\begin{bmatrix}1&4\\2&-2\end{bmatrix}$.

1. $\begin{bmatrix}2&11\\4&-8\end{bmatrix}$
2. $\begin{bmatrix}2&-4\\0&-6\end{bmatrix}$
3. $\begin{bmatrix}0&10\\6&-6\end{bmatrix}$
4. $\begin{bmatrix}3&3\\2&1\end{bmatrix}$
5. $\begin{bmatrix}4&10\\6&-6\end{bmatrix}$

**Correct:** 3

**Explain:** Row $1$ of $A$: $2\cdot 1+(-1)\cdot 2=0$ and $2\cdot 4+(-1)(-2)=10$. Row $2$: $0\cdot 1+3\cdot 2=6$ and $0\cdot 4+3\cdot(-2)=-6$. Option 1 is $BA$; option 2 multiplies entries in the same position; option 4 is $A+B$; option 5 drops the minus sign in $(-1)\cdot 2$.

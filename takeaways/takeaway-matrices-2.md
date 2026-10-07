## Welcome

In Part 1 you learned the basic arithmetic of matrices: sizes $m\times n$, entries $a_{ij}$, the transpose $A^T$ (columns become rows), entry-by-entry sums and scalar multiples, and the **row-by-column product** $AB$, which is defined when the inner sizes match.

Matrix algebra looks like ordinary algebra, but a few familiar rules break. In this second lesson of a three-part series, you will learn to:

- multiply three matrices and expand $A(B+C)$, keeping the **order** of factors;
- see that $AB\neq BA$ in general, and that $AB=0$ can happen with $A,B\neq 0$;
- use the **identity** $I_n$ and **zero** matrices;
- recognise **triangular** and **diagonal** matrices and multiply them quickly;
- apply the **transpose rules**, including $(AB)^T=B^TA^T$;
- recognise **symmetric** and **skew-symmetric** matrices;
- compute **powers** $A^n$ and simplify with exponent laws.

Read each card, then test yourself on the checks. After you submit an answer, the explanation appears.

---

## Products of Three Matrices

Matrix multiplication is **associative**:

$$
(AB)C = A(BC),
$$

so we can just write $ABC$ and group however is convenient. But the **order** of the factors cannot change. $ABC$, $CBA$ and $ACB$ are usually three different matrices.

**Example:** $A=\begin{bmatrix}1&2\\0&1\end{bmatrix}$, $B=\begin{bmatrix}1&0\\1&1\end{bmatrix}$, $C=\begin{bmatrix}2&0\\0&1\end{bmatrix}$.

Group as $(AB)C$. First,

$$
AB=\begin{bmatrix}1+2&0+2\\0+1&0+1\end{bmatrix}=\begin{bmatrix}3&2\\1&1\end{bmatrix}.
$$

Then multiply by $C$ on the **right**:

$$
ABC=\begin{bmatrix}3&2\\1&1\end{bmatrix}\begin{bmatrix}2&0\\0&1\end{bmatrix}=\begin{bmatrix}6&2\\2&1\end{bmatrix}.
$$

---

## Check: Triple Product

? Compute $ABC$ for $A=\begin{bmatrix}1&1\\0&2\end{bmatrix}$, $B=\begin{bmatrix}3&0\\1&1\end{bmatrix}$, $C=\begin{bmatrix}2&1\\0&1\end{bmatrix}$.

1. $\begin{bmatrix}7&9\\1&3\end{bmatrix}$
2. $\begin{bmatrix}8&5\\4&4\end{bmatrix}$
3. $\begin{bmatrix}8&2\\2&2\end{bmatrix}$
4. $\begin{bmatrix}6&0\\0&2\end{bmatrix}$
5. $\begin{bmatrix}8&1\\4&4\end{bmatrix}$

**Correct:** 2

**Explain:** Group as $(AB)C$: $AB=\begin{bmatrix}4&1\\2&2\end{bmatrix}$, then $(AB)C=\begin{bmatrix}8&5\\4&4\end{bmatrix}$. Option 1 reverses the order ($CBA$); option 3 swaps the last two ($ACB$); option 4 multiplies entries in the same position.

---

## Check: Triple Product

? Compute $ABC$ for $A=\begin{bmatrix}2&0\\1&1\end{bmatrix}$, $B=\begin{bmatrix}1&2\\0&1\end{bmatrix}$, $C=\begin{bmatrix}1&0\\3&1\end{bmatrix}$.

1. $\begin{bmatrix}4&2\\13&7\end{bmatrix}$
2. $\begin{bmatrix}2&4\\4&9\end{bmatrix}$
3. $\begin{bmatrix}2&0\\0&1\end{bmatrix}$
4. $\begin{bmatrix}14&4\\10&3\end{bmatrix}$
5. $\begin{bmatrix}14&2\\10&3\end{bmatrix}$

**Correct:** 4

**Explain:** Group as $(AB)C$: $AB=\begin{bmatrix}2&4\\1&3\end{bmatrix}$, then $(AB)C=\begin{bmatrix}14&4\\10&3\end{bmatrix}$. Option 1 reverses the order ($CBA$); option 2 swaps the last two ($ACB$); option 3 multiplies entries in the same position.

---

## The Distributive Law

Multiplication distributes over addition, **on the side it was written**:

$$
A(B+C)=AB+AC, \qquad (B+C)A=BA+CA.
$$

Usually the fastest route is to add first, then do one multiplication.

**Example:** $A=\begin{bmatrix}1&2\\3&0\end{bmatrix}$, $B=\begin{bmatrix}2&1\\0&1\end{bmatrix}$, $C=\begin{bmatrix}0&1\\1&-1\end{bmatrix}$.

$$
B+C=\begin{bmatrix}2&2\\1&0\end{bmatrix},
\qquad
A(B+C)=\begin{bmatrix}2+2&2+0\\6+0&6+0\end{bmatrix}=\begin{bmatrix}4&2\\6&6\end{bmatrix}.
$$

Two traps:

- $AB+C$ forgets to multiply $C$ by $A$;
- $(B+C)A$ multiplies on the wrong side, and that is a different matrix.

---

## Check: Distributive Law

? Compute $A(B+C)$ for $A=\begin{bmatrix}2&1\\1&0\end{bmatrix}$, $B=\begin{bmatrix}1&3\\0&1\end{bmatrix}$, $C=\begin{bmatrix}0&1\\2&-1\end{bmatrix}$.

1. $\begin{bmatrix}2&8\\3&2\end{bmatrix}$
2. $\begin{bmatrix}6&1\\4&2\end{bmatrix}$
3. $\begin{bmatrix}4&9\\2&4\end{bmatrix}$
4. $\begin{bmatrix}8&-1\\3&-1\end{bmatrix}$
5. $\begin{bmatrix}4&8\\1&4\end{bmatrix}$

**Correct:** 5

**Explain:** $B+C=\begin{bmatrix}1&4\\2&0\end{bmatrix}$, so $A(B+C)=\begin{bmatrix}4&8\\1&4\end{bmatrix}$. Option 1 is $AB+C$, which forgets to multiply $C$ by $A$; option 2 is $(B+C)A$, which multiplies on the wrong side.

---

## Check: Distributive Law

? Compute $A(B+C)$ for $A=\begin{bmatrix}1&-1\\2&1\end{bmatrix}$, $B=\begin{bmatrix}3&0\\1&2\end{bmatrix}$, $C=\begin{bmatrix}-1&2\\1&0\end{bmatrix}$.

1. $\begin{bmatrix}0&0\\6&6\end{bmatrix}$
2. $\begin{bmatrix}1&0\\8&2\end{bmatrix}$
3. $\begin{bmatrix}6&0\\6&0\end{bmatrix}$
4. $\begin{bmatrix}-2&-4\\-16&22\end{bmatrix}$
5. $\begin{bmatrix}-2&5\\3&3\end{bmatrix}$

**Correct:** 1

**Explain:** $B+C=\begin{bmatrix}2&2\\2&2\end{bmatrix}$, so $A(B+C)=\begin{bmatrix}0&0\\6&6\end{bmatrix}$. Option 2 is $AB+C$, which forgets to multiply $C$ by $A$; option 3 is $(B+C)A$, which multiplies on the wrong side.

---

## Order Matters: $AB\neq BA$

For numbers, $ab=ba$. For matrices, usually $AB\neq BA$, even when both products are defined and the same size. We say matrix multiplication is **not commutative**.

**Example:** $A=\begin{bmatrix}2&1\\3&4\end{bmatrix}$, $B=\begin{bmatrix}1&0\\5&2\end{bmatrix}$.

$$
AB=\begin{bmatrix}7&2\\23&8\end{bmatrix},
\qquad
BA=\begin{bmatrix}2&1\\16&13\end{bmatrix}.
$$

The difference $AB-BA$ measures how far $A$ and $B$ are from commuting:

$$
AB-BA=\begin{bmatrix}5&1\\7&-5\end{bmatrix}\neq 0.
$$

Note that $BA-AB$ is the **negative** of $AB-BA$, so compute the products in the order asked.

---

## Check: AB − BA

? Compute $AB-BA$ for $A=\begin{bmatrix}1&1\\0&1\end{bmatrix}$, $B=\begin{bmatrix}2&0\\1&1\end{bmatrix}$.

1. $\begin{bmatrix}-1&1\\0&1\end{bmatrix}$
2. $\begin{bmatrix}0&0\\0&0\end{bmatrix}$
3. $\begin{bmatrix}1&-1\\0&-1\end{bmatrix}$
4. $\begin{bmatrix}5&3\\2&3\end{bmatrix}$
5. $\begin{bmatrix}1&1\\1&0\end{bmatrix}$

**Correct:** 3

**Explain:** $AB=\begin{bmatrix}3&1\\1&1\end{bmatrix}$ and $BA=\begin{bmatrix}2&2\\1&2\end{bmatrix}$, so $AB-BA=\begin{bmatrix}1&-1\\0&-1\end{bmatrix}$. Option 2 (the zero matrix) would need $AB=BA$; option 1 is $BA-AB$, with opposite signs; option 4 is $AB+BA$.

---

## Check: AB − BA

? Compute $AB-BA$ for $A=\begin{bmatrix}2&1\\0&1\end{bmatrix}$, $B=\begin{bmatrix}1&0\\2&3\end{bmatrix}$.

1. $\begin{bmatrix}-2&-2\\2&2\end{bmatrix}$
2. $\begin{bmatrix}2&2\\-2&-2\end{bmatrix}$
3. $\begin{bmatrix}0&0\\0&0\end{bmatrix}$
4. $\begin{bmatrix}6&4\\6&8\end{bmatrix}$
5. $\begin{bmatrix}2&3\\2&0\end{bmatrix}$

**Correct:** 2

**Explain:** $AB=\begin{bmatrix}4&3\\2&3\end{bmatrix}$ and $BA=\begin{bmatrix}2&1\\4&5\end{bmatrix}$, so $AB-BA=\begin{bmatrix}2&2\\-2&-2\end{bmatrix}$. Option 3 (the zero matrix) would need $AB=BA$; option 1 is $BA-AB$, with opposite signs; option 4 is $AB+BA$.

---

## Zero Products

For numbers, $ab=0$ forces $a=0$ or $b=0$. For matrices it doesn't: **$AB=0$ is possible with $A\neq 0$ and $B\neq 0$.**

**Example:** $A=\begin{bmatrix}1&2\\2&4\end{bmatrix}$. Each column $\begin{bmatrix}x\\y\end{bmatrix}$ of $B$ is multiplied by both rows of $A$, so we need

$$
x+2y=0 \quad\text{and}\quad 2x+4y=0.
$$

The second equation is twice the first. So any column that is a multiple of $(2,-1)$ works, for example

$$
B=\begin{bmatrix}2&4\\-1&-2\end{bmatrix},
\qquad
AB=\begin{bmatrix}2-2&4-4\\4-4&8-8\end{bmatrix}=\begin{bmatrix}0&0\\0&0\end{bmatrix}.
$$

**Consequence:** you can't "cancel" matrices. $AB=AC$ does **not** imply $B=C$ in general.

---

## Check: Zero Product

? Which nonzero matrix $B$ satisfies $AB=0$ for $A=\begin{bmatrix}1&3\\2&6\end{bmatrix}$?

1. $\begin{bmatrix}3&6\\1&2\end{bmatrix}$
2. $\begin{bmatrix}1&3\\2&6\end{bmatrix}$
3. $\begin{bmatrix}3&-6\\-1&2\end{bmatrix}$
4. $\begin{bmatrix}1&-2\\3&-6\end{bmatrix}$
5. $\begin{bmatrix}3&-6\\1&2\end{bmatrix}$

**Correct:** 3

**Explain:** Both rows of $A$ give $x+3y=0$, so each column of $B$ must be a multiple of $(3,-1)$. Option 3 has columns $(3,-1)$ and $(-6,2)$, so $AB=0$. Option 1 uses $(3,1)$, a sign error; option 2 is $A$ itself, and $A^2\neq 0$.

---

## Check: Zero Product

? Which nonzero matrix $B$ satisfies $AB=0$ for $A=\begin{bmatrix}2&-2\\1&-1\end{bmatrix}$?

1. $\begin{bmatrix}1&3\\-1&-3\end{bmatrix}$
2. $\begin{bmatrix}2&-2\\1&-1\end{bmatrix}$
3. $\begin{bmatrix}1&0\\0&1\end{bmatrix}$
4. $\begin{bmatrix}1&3\\1&3\end{bmatrix}$
5. $\begin{bmatrix}2&1\\-2&-1\end{bmatrix}$

**Correct:** 4

**Explain:** Both rows of $A$ give $x-y=0$, so each column of $B$ must have equal entries; option 4's columns $(1,1)$ and $(3,3)$ do. Option 1 has columns $(1,-1)$ and $(3,-3)$, a sign error; option 2 is $A$ itself; option 3 is $I$, and $AI=A\neq 0$.

---

## Identity and Zero Matrices

The **identity matrix** $I_n$ is the $n\times n$ matrix with $1$s on the main diagonal and $0$s elsewhere:

$$
I_2=\begin{bmatrix}1&0\\0&1\end{bmatrix},\qquad I_3=\begin{bmatrix}1&0&0\\0&1&0\\0&0&1\end{bmatrix}.
$$

It acts like the number $1$, but its size must fit the product. If $A$ is $m\times n$:

$$
I_m A = A, \qquad A I_n = A.
$$

On the **left**, $I$ must match the **rows** of $A$; on the **right**, it must match the **columns** of $A$.

The **zero matrix** $0_{p\times q}$ has every entry $0$. Any defined product with a zero matrix is a zero matrix, whose size is given by the usual outer-numbers rule.

**Example:** $A$ is $2\times 3$. Then $I_2A=A$ and $AI_3=A$. With $0$ of size $3\times 4$, the product $A0$ is $(2\times 3)(3\times 4)$, so $A0=0_{2\times 4}$.

---

## Check: Identity Size

? $A$ is $4\times 3$. Which identity matrix makes $AI=A$?

1. $I_1$
2. $I_3$
3. $I_4$
4. $I_7$
5. $I_{12}$

**Correct:** 2

**Explain:** In $AI$ the identity is on the right, so $I$ needs as many rows as $A$ has columns: $I_3$. Option 3, $I_4$, matches the rows of $A$, which is the size for $IA$.

---

## Check: Identity Size

? $A$ is $2\times 5$. Which identity matrix makes $IA=A$?

1. $I_5$
2. $I_{10}$
3. $I_2$
4. $I_7$
5. $I_3$

**Correct:** 3

**Explain:** In $IA$ the identity is on the left, so $I$ needs as many columns as $A$ has rows: $I_2$. Option 1, $I_5$, matches the columns of $A$, which is the size for $AI$.

---

## Check: Zero Product Size

? $A$ is $3\times 2$ and $0$ is $2\times 5$. What is $A0$?

1. $0_{2\times 2}$
2. $0_{5\times 3}$
3. $0_{3\times 2}$
4. $0_{2\times 5}$
5. $0_{3\times 5}$

**Correct:** 5

**Explain:** $(3\times 2)(2\times 5)$ has outer size $3\times 5$, and every entry is $0$, so $A0=0_{3\times 5}$. Option 3 keeps the size of $A$; option 2 reverses the outer numbers.

---

## Check: Zero Product Size

? $A$ is $4\times 3$ and $0$ is $3\times 2$. What is $A0$?

1. $0_{4\times 2}$
2. $0_{3\times 2}$
3. $0_{4\times 3}$
4. $0_{2\times 4}$
5. $0_{3\times 3}$

**Correct:** 1

**Explain:** $(4\times 3)(3\times 2)$ has outer size $4\times 2$, so $A0=0_{4\times 2}$. Option 3 keeps the size of $A$; option 5 keeps the inner numbers.

---

## Check: Identity and Zero

? Let $A=\begin{bmatrix}2&-1&4\\0&3&1\end{bmatrix}$. Compute $I_2A + A\,0_{3\times 3}$.

1. $\begin{bmatrix}4&-2&8\\0&6&2\end{bmatrix}$
2. $\begin{bmatrix}0&0&0\\0&0&0\end{bmatrix}$
3. $\begin{bmatrix}2&0&0\\0&3&0\end{bmatrix}$
4. $\begin{bmatrix}2&-1&4\\0&3&1\end{bmatrix}$
5. $\begin{bmatrix}3&-1&4\\0&4&1\end{bmatrix}$

**Correct:** 4

**Explain:** $I_2A=A$ and $A\,0_{3\times 3}=0_{2\times 3}$, so the sum is $A+0=A$. Option 1 is $2A$, which treats $A\,0$ as $A$; option 2 treats $I_2A$ as $0$; option 5 adds $1$s to the diagonal, as if $I_2A$ were $I+A$.

---

## Check: Identity and Zero

? Let $A=\begin{bmatrix}1&0\\-2&5\\3&1\end{bmatrix}$. Compute $I_3A + A\,0_{2\times 2}$.

1. $\begin{bmatrix}2&0\\-4&10\\6&2\end{bmatrix}$
2. $\begin{bmatrix}1&0\\-2&5\\3&1\end{bmatrix}$
3. $\begin{bmatrix}0&0\\0&0\\0&0\end{bmatrix}$
4. $\begin{bmatrix}1&0\\0&5\\0&0\end{bmatrix}$
5. $\begin{bmatrix}2&0\\-2&6\\3&1\end{bmatrix}$

**Correct:** 2

**Explain:** $I_3A=A$ and $A\,0_{2\times 2}=0_{3\times 2}$, so the sum is $A+0=A$. Option 1 is $2A$, which treats $A\,0$ as $A$; option 3 treats $I_3A$ as $0$; option 5 adds $1$s to the diagonal, as if $I_3A$ were $I+A$.

---

## Triangular and Diagonal Matrices

In a square matrix, the **main diagonal** is $a_{11}, a_{22}, a_{33},\ldots$.

- **Upper triangular:** every entry **below** the diagonal is $0$.
- **Lower triangular:** every entry **above** the diagonal is $0$.
- **Diagonal:** every entry **off** the diagonal is $0$. A diagonal matrix is both upper and lower triangular.

$$
\underset{\text{upper}}{\begin{bmatrix}2&5&-1\\0&3&4\\0&0&7\end{bmatrix}}
\qquad
\underset{\text{lower}}{\begin{bmatrix}2&0&0\\5&3&0\\-1&4&7\end{bmatrix}}
\qquad
\underset{\text{diagonal}}{\begin{bmatrix}2&0&0\\0&0&0\\0&0&7\end{bmatrix}}
$$

The name says where the nonzero entries **may** be. The zeros fill the other triangle. Zeros **on** the diagonal are allowed, as in the third matrix.

---

## Check: Matrix Shape

? Which description fits $A=\begin{bmatrix}3&0&0\\-2&1&0\\4&5&-1\end{bmatrix}$?

1. Diagonal
2. Upper triangular, not diagonal
3. Lower triangular, not diagonal
4. Neither upper nor lower triangular
5. Both upper and lower triangular, not diagonal

**Correct:** 3

**Explain:** All entries above the diagonal ($a_{12},a_{13},a_{23}$) are $0$, and $a_{21}=-2$ is nonzero, so $A$ is lower triangular, not diagonal. Option 2 confuses which triangle must be zero.

---

## Check: Matrix Shape

? Which description fits $A=\begin{bmatrix}4&0&0\\0&0&0\\0&0&-3\end{bmatrix}$?

1. Diagonal
2. Upper triangular, not diagonal
3. Lower triangular, not diagonal
4. Neither upper nor lower triangular
5. Both upper and lower triangular, not diagonal

**Correct:** 1

**Explain:** Every off-diagonal entry is $0$. A zero on the diagonal, like $a_{22}=0$, is allowed, so $A$ is diagonal. Option 4 wrongly treats the diagonal zero as breaking the shape; option 5 is impossible, because a matrix that is both upper and lower triangular is diagonal.

---

## Check: Matrix Shape

? Which description fits $A=\begin{bmatrix}1&2&0\\0&3&0\\6&0&5\end{bmatrix}$?

1. Diagonal
2. Upper triangular, not diagonal
3. Lower triangular, not diagonal
4. Neither upper nor lower triangular
5. Both upper and lower triangular, not diagonal

**Correct:** 4

**Explain:** $a_{12}=2$ is above the diagonal and $a_{31}=6$ is below it. Both triangles contain a nonzero entry, so $A$ is neither upper nor lower triangular. Option 2 ignores $a_{31}$; option 3 ignores $a_{12}$.

---

## Multiplying Diagonal and Triangular Matrices

**Diagonal times diagonal** is diagonal. You just multiply the matching diagonal entries:

$$
\begin{bmatrix}2&0&0\\0&-1&0\\0&0&3\end{bmatrix}
\begin{bmatrix}4&0&0\\0&5&0\\0&0&-2\end{bmatrix}
=\begin{bmatrix}8&0&0\\0&-5&0\\0&0&-6\end{bmatrix}.
$$

**Upper times upper** is upper triangular, and its diagonal is again the products of the diagonal entries. Only the entries **above** the diagonal need full row-by-column work.

**Example:** $A=\begin{bmatrix}1&2\\0&3\end{bmatrix}$, $B=\begin{bmatrix}2&-1\\0&4\end{bmatrix}$.

- Diagonal: $1\cdot 2=2$ and $3\cdot 4=12$.
- Below the diagonal: $0$.
- Above: $(AB)_{12}=1\cdot(-1)+2\cdot 4=7$.

$$
AB=\begin{bmatrix}2&7\\0&12\end{bmatrix}
$$

The same holds for lower triangular matrices, with the zeros above the diagonal.

---

## Check: Diagonal Product

? Compute $DE$ for $D=\begin{bmatrix}3&0&0\\0&-2&0\\0&0&5\end{bmatrix}$, $E=\begin{bmatrix}-1&0&0\\0&4&0\\0&0&2\end{bmatrix}$.

1. $\begin{bmatrix}2&0&0\\0&2&0\\0&0&7\end{bmatrix}$
2. $\begin{bmatrix}3&0&0\\0&8&0\\0&0&10\end{bmatrix}$
3. $\begin{bmatrix}-3&0&0\\0&-8&0\\0&0&10\end{bmatrix}$
4. $\begin{bmatrix}-3&0&0\\0&-8&0\\0&0&7\end{bmatrix}$
5. $\begin{bmatrix}-3&0&0\\0&8&0\\0&0&10\end{bmatrix}$

**Correct:** 3

**Explain:** Multiply matching diagonal entries: $3\cdot(-1)=-3$, $(-2)\cdot 4=-8$, $5\cdot 2=10$. The off-diagonal entries stay $0$. Option 1 adds the diagonal entries instead of multiplying; option 5 drops the sign in $(-2)\cdot 4$.

---

## Check: Diagonal Product

? Compute $DE$ for $D=\begin{bmatrix}-2&0&0\\0&6&0\\0&0&1\end{bmatrix}$, $E=\begin{bmatrix}3&0&0\\0&-1&0\\0&0&-4\end{bmatrix}$.

1. $\begin{bmatrix}1&0&0\\0&5&0\\0&0&-3\end{bmatrix}$
2. $\begin{bmatrix}6&0&0\\0&6&0\\0&0&4\end{bmatrix}$
3. $\begin{bmatrix}-6&0&0\\0&-6&0\\0&0&-3\end{bmatrix}$
4. $\begin{bmatrix}6&0&0\\0&-6&0\\0&0&-4\end{bmatrix}$
5. $\begin{bmatrix}-6&0&0\\0&-6&0\\0&0&-4\end{bmatrix}$

**Correct:** 5

**Explain:** Multiply matching diagonal entries: $(-2)\cdot 3=-6$, $6\cdot(-1)=-6$, $1\cdot(-4)=-4$. Option 1 adds the diagonal entries; option 2 drops every minus sign.

---

## Check: Triangular Product

? Compute $AB$ for $A=\begin{bmatrix}1&2&3\\0&-1&1\\0&0&2\end{bmatrix}$, $B=\begin{bmatrix}2&1&0\\0&3&-2\\0&0&-1\end{bmatrix}$.

1. $\begin{bmatrix}2&3&7\\0&-3&-1\\0&0&-2\end{bmatrix}$
2. $\begin{bmatrix}2&7&-7\\0&-3&1\\0&0&-2\end{bmatrix}$
3. $\begin{bmatrix}2&2&0\\0&-3&-2\\0&0&-2\end{bmatrix}$
4. $\begin{bmatrix}2&0&0\\0&-3&0\\0&0&-2\end{bmatrix}$
5. $\begin{bmatrix}2&0&0\\7&-3&0\\-7&1&-2\end{bmatrix}$

**Correct:** 2

**Explain:** Diagonal: $1\cdot 2=2$, $(-1)\cdot 3=-3$, $2\cdot(-1)=-2$, and below the diagonal is $0$. Above: $c_{12}=1\cdot 1+2\cdot 3=7$, $c_{13}=1\cdot 0+2\cdot(-2)+3\cdot(-1)=-7$, $c_{23}=(-1)\cdot(-2)+1\cdot(-1)=1$. Option 1 is $BA$; option 3 multiplies entries in the same position; option 5 puts the result in the wrong triangle.

---

## Check: Triangular Product

? Compute $AB$ for $A=\begin{bmatrix}3&-1&2\\0&2&1\\0&0&1\end{bmatrix}$, $B=\begin{bmatrix}1&0&-2\\0&-1&4\\0&0&3\end{bmatrix}$.

1. $\begin{bmatrix}3&-1&0\\0&-2&3\\0&0&3\end{bmatrix}$
2. $\begin{bmatrix}3&0&-4\\0&-2&4\\0&0&3\end{bmatrix}$
3. $\begin{bmatrix}3&0&0\\0&-2&0\\0&0&3\end{bmatrix}$
4. $\begin{bmatrix}3&1&-4\\0&-2&11\\0&0&3\end{bmatrix}$
5. $\begin{bmatrix}3&0&0\\1&-2&0\\-4&11&3\end{bmatrix}$

**Correct:** 4

**Explain:** Diagonal: $3\cdot 1=3$, $2\cdot(-1)=-2$, $1\cdot 3=3$, and below the diagonal is $0$. Above: $c_{12}=3\cdot 0+(-1)\cdot(-1)=1$, $c_{13}=3\cdot(-2)+(-1)\cdot 4+2\cdot 3=-4$, $c_{23}=2\cdot 4+1\cdot 3=11$. Option 1 is $BA$; option 2 multiplies entries in the same position; option 3 keeps only the diagonal.

---

## Transpose of a Sum and a Scalar Multiple

The transpose plays nicely with sums and scalars:

$$
(A+B)^T=A^T+B^T, \qquad (kA)^T=kA^T, \qquad (A^T)^T=A.
$$

So $(2A+B)^T=2A^T+B^T$. The scalar stays attached to $A$ only.

**Example:** $A=\begin{bmatrix}1&0\\2&-1\\3&4\end{bmatrix}$, $B=\begin{bmatrix}0&1\\1&1\\-1&2\end{bmatrix}$. Find $(2A+B)^T$.

$$
2A+B=\begin{bmatrix}2&1\\5&-1\\5&10\end{bmatrix}
\quad\Longrightarrow\quad
(2A+B)^T=\begin{bmatrix}2&5&5\\1&-1&10\end{bmatrix}.
$$

The $3\times 2$ matrix becomes $2\times 3$. The usual slips are forgetting to transpose at the end, scaling $B$ as well, and dropping the scalar.

---

## Check: Transpose of a Sum

? Find $(A+B)^T$ for $A=\begin{bmatrix}2&0&-1\\ 5&3&1\end{bmatrix}$, $B=\begin{bmatrix}1&4&2\\ -2&0&3\end{bmatrix}$.

1. $\begin{bmatrix}3&4&1\\ 3&3&4\end{bmatrix}$
2. $\begin{bmatrix}1&7\\ -4&3\\ -3&-2\end{bmatrix}$
3. $\begin{bmatrix}3&3\\ 4&3\\ 1&4\end{bmatrix}$
4. $\begin{bmatrix}3&4\\ 1&3\\ 3&4\end{bmatrix}$
5. $\begin{bmatrix}2&-10\\ 0&0\\ -2&3\end{bmatrix}$

**Correct:** 3

**Explain:** $(A+B)^T=A^T+B^T$, which is $3\times 2$. Its first row is $(2+1,\,5-2)=(3,3)$. Option 1 forgets to transpose; option 4 refills $A+B$ in reading order; option 5 multiplies entries instead of adding.

---

## Check: Transpose of a Sum

? Find $(A+B)^T$ for $A=\begin{bmatrix}4&-2\\ 1&0\\ 3&5\end{bmatrix}$, $B=\begin{bmatrix}0&1\\ -3&2\\ 1&-1\end{bmatrix}$.

1. $\begin{bmatrix}4&-2&4\\ -1&2&4\end{bmatrix}$
2. $\begin{bmatrix}4&-1\\ -2&2\\ 4&4\end{bmatrix}$
3. $\begin{bmatrix}4&4&2\\ -3&-2&6\end{bmatrix}$
4. $\begin{bmatrix}4&-1&-2\\ 2&4&4\end{bmatrix}$
5. $\begin{bmatrix}0&-3&3\\ -2&0&-5\end{bmatrix}$

**Correct:** 1

**Explain:** $A^T+B^T$ is $2\times 3$, with first row $(4+0,\,1-3,\,3+1)=(4,-2,4)$. Option 2 forgets to transpose; option 3 is $(A-B)^T$; option 4 refills the entries of $A+B$ in reading order.

---

## Check: Transpose with Scalars

? Find $(2A+B)^T$ for $A=\begin{bmatrix}2&-1\\ 4&0\\ 1&3\end{bmatrix}$, $B=\begin{bmatrix}1&1\\ 0&-2\\ 3&2\end{bmatrix}$.

1. $\begin{bmatrix}6&8&8\\ 0&-4&10\end{bmatrix}$
2. $\begin{bmatrix}3&4&4\\ 0&-2&5\end{bmatrix}$
3. $\begin{bmatrix}5&-1\\ 8&-2\\ 5&8\end{bmatrix}$
4. $\begin{bmatrix}5&8&5\\ -1&-2&8\end{bmatrix}$
5. $\begin{bmatrix}3&8&-1\\ -3&2&4\end{bmatrix}$

**Correct:** 4

**Explain:** $(2A+B)^T = 2A^T + B^T$, which is $2\times 3$. Option 1 is $2(A^T+B^T)$, which scales $B^T$ too; option 2 drops the scalar; option 3 forgets to transpose.

---

## Check: Transpose with Scalars

? Find $(A+4B)^T$ for $A=\begin{bmatrix}3&0\\ -1&2\\ 1&1\end{bmatrix}$, $B=\begin{bmatrix}2&5\\ 1&-1\\ 0&4\end{bmatrix}$.

1. $\begin{bmatrix}20&0&4\\ 20&4&20\end{bmatrix}$
2. $\begin{bmatrix}11&3&1\\ 20&-2&17\end{bmatrix}$
3. $\begin{bmatrix}5&0&1\\ 5&1&5\end{bmatrix}$
4. $\begin{bmatrix}14&-3&4\\ 5&7&8\end{bmatrix}$
5. $\begin{bmatrix}11&20\\ 3&-2\\ 1&17\end{bmatrix}$

**Correct:** 2

**Explain:** $(A+4B)^T = A^T + 4B^T$, which is $2\times 3$. Option 1 is $4(A^T+B^T)$; option 3 drops the scalar; option 4 scales $A^T$ instead of $B^T$; option 5 forgets to transpose.

---

## Transpose of a Product

The transpose of a product **reverses the order**:

$$
(AB)^T = B^TA^T.
$$

(Check the sizes: if $A$ is $2\times 3$ and $B$ is $3\times 4$, then $B^T$ is $4\times 3$ and $A^T$ is $3\times 2$. So $B^TA^T$ is defined, while $A^TB^T$ may not even be.)

**Example:** $A=\begin{bmatrix}1&2\\0&1\end{bmatrix}$, $B=\begin{bmatrix}3&0\\1&1\end{bmatrix}$.

$$
AB=\begin{bmatrix}5&2\\1&1\end{bmatrix}
\quad\Longrightarrow\quad
(AB)^T=\begin{bmatrix}5&1\\2&1\end{bmatrix}.
$$

Check with the rule: $B^TA^T=\begin{bmatrix}3&1\\0&1\end{bmatrix}\begin{bmatrix}1&0\\2&1\end{bmatrix}=\begin{bmatrix}5&1\\2&1\end{bmatrix}$. It agrees. Keeping the original order, $A^TB^T=\begin{bmatrix}3&1\\6&3\end{bmatrix}$, gives the wrong answer.

---

## Check: Transpose of a Product

? Find $(AB)^T$ for $A=\begin{bmatrix}2&1\\ 0&-3\end{bmatrix}$, $B=\begin{bmatrix}1&4\\ 2&-1\end{bmatrix}$.

1. $\begin{bmatrix}2&4\\ -11&5\end{bmatrix}$
2. $\begin{bmatrix}4&7\\ -6&3\end{bmatrix}$
3. $\begin{bmatrix}2&-11\\ 4&5\end{bmatrix}$
4. $\begin{bmatrix}6&3\\ -12&3\end{bmatrix}$
5. $\begin{bmatrix}4&-6\\ 7&3\end{bmatrix}$

**Correct:** 5

**Explain:** $(AB)^T=B^TA^T=\begin{bmatrix}4&-6\\ 7&3\end{bmatrix}$. Option 1 is $A^TB^T$, which keeps the original order; option 2 is $AB$ with no transpose; option 3 is $BA$.

---

## Check: Transpose of a Product

? Find $(AB)^T$ for $A=\begin{bmatrix}3&-2\\ 1&1\end{bmatrix}$, $B=\begin{bmatrix}0&2\\ 5&-1\end{bmatrix}$.

1. $\begin{bmatrix}-10&5\\ 8&1\end{bmatrix}$
2. $\begin{bmatrix}2&14\\ 2&-11\end{bmatrix}$
3. $\begin{bmatrix}-10&8\\ 5&1\end{bmatrix}$
4. $\begin{bmatrix}2&2\\ 14&-11\end{bmatrix}$
5. $\begin{bmatrix}-4&17\\ 2&4\end{bmatrix}$

**Correct:** 1

**Explain:** $(AB)^T=B^TA^T=\begin{bmatrix}-10&5\\ 8&1\end{bmatrix}$. Option 2 is $A^TB^T$, which keeps the original order; option 3 is $AB$ with no transpose; option 4 is $BA$.

---

## Symmetric and Skew-Symmetric

A square matrix is

- **symmetric** if $A^T=A$, which means $a_{ij}=a_{ji}$. The entries mirror across the diagonal.
- **skew-symmetric** if $A^T=-A$, which means $a_{ij}=-a_{ji}$. Mirrored entries are opposites, and every **diagonal entry is $0$**, because $a_{ii}=-a_{ii}$ forces $a_{ii}=0$.

$$
\underset{\text{symmetric}}{\begin{bmatrix}1&5&-2\\5&0&3\\-2&3&4\end{bmatrix}}
\qquad
\underset{\text{skew-symmetric}}{\begin{bmatrix}0&5&-2\\-5&0&3\\2&-3&0\end{bmatrix}}
$$

A matrix with opposite mirrored entries but a nonzero diagonal entry is **neither**.

---

## Check: Symmetric

? Which matrix is symmetric?

1. $\begin{bmatrix}4&-3\\ 3&2\end{bmatrix}$
2. $\begin{bmatrix}0&-3\\ 3&0\end{bmatrix}$
3. $\begin{bmatrix}4&3\\ -3&2\end{bmatrix}$
4. $\begin{bmatrix}4&-3\\ -3&2\end{bmatrix}$
5. $\begin{bmatrix}-4&-3\\ 3&-2\end{bmatrix}$

**Correct:** 4

**Explain:** Symmetric needs $a_{12}=a_{21}$, and only option 4 has $-3$ in both places. Option 2 is skew-symmetric. Options 1, 3 and 5 have opposite mirrored entries but a nonzero diagonal, so they are neither.

---

## Check: Skew-Symmetric

? Which matrix is skew-symmetric?

1. $\begin{bmatrix}0&4\\ 4&0\end{bmatrix}$
2. $\begin{bmatrix}0&-4\\ 4&0\end{bmatrix}$
3. $\begin{bmatrix}1&-4\\ 4&1\end{bmatrix}$
4. $\begin{bmatrix}0&-4\\ -4&0\end{bmatrix}$
5. $\begin{bmatrix}0&4\\ 4&1\end{bmatrix}$

**Correct:** 2

**Explain:** Skew-symmetric needs a zero diagonal and $a_{21}=-a_{12}$, and only option 2 has both. Options 1 and 4 are symmetric; option 3 has a nonzero diagonal.

---

## Powers of a Matrix

For a **square** matrix, $A^n$ means $A$ multiplied by itself $n$ times, and $A^0=I$:

$$
A^2=AA, \qquad A^3=A^2A, \qquad \ldots
$$

Powers are **not** found entry by entry. You must multiply.

**Example:** $A=\begin{bmatrix}1&1\\0&2\end{bmatrix}$.

$$
A^2=\begin{bmatrix}1&1\\0&2\end{bmatrix}\begin{bmatrix}1&1\\0&2\end{bmatrix}=\begin{bmatrix}1&3\\0&4\end{bmatrix},
\qquad
A^3=A^2A=\begin{bmatrix}1&7\\0&8\end{bmatrix}.
$$

Cubing each entry would wrongly give $\begin{bmatrix}1&1\\0&8\end{bmatrix}$. Here the diagonal happens to match, because $A$ is triangular, but the entry above the diagonal does not.

---

## Check: Matrix Powers

? Compute $A^3$ for $A=\begin{bmatrix}2&1\\0&3\end{bmatrix}$.

1. $\begin{bmatrix}8&1\\0&27\end{bmatrix}$
2. $\begin{bmatrix}4&5\\0&9\end{bmatrix}$
3. $\begin{bmatrix}6&3\\0&9\end{bmatrix}$
4. $\begin{bmatrix}8&19\\0&27\end{bmatrix}$
5. $\begin{bmatrix}6&6\\0&12\end{bmatrix}$

**Correct:** 4

**Explain:** $A^2=\begin{bmatrix}4&5\\0&9\end{bmatrix}$, so $A^3=A^2A=\begin{bmatrix}8&19\\0&27\end{bmatrix}$. Option 1 cubes each entry; option 2 stops at $A^2$; option 3 is $3A$.

---

## Check: Matrix Powers

? Compute $A^3$ for $A=\begin{bmatrix}1&-1\\2&0\end{bmatrix}$.

1. $\begin{bmatrix}1&-1\\8&0\end{bmatrix}$
2. $\begin{bmatrix}-3&1\\-2&-2\end{bmatrix}$
3. $\begin{bmatrix}-1&-1\\2&-2\end{bmatrix}$
4. $\begin{bmatrix}3&-3\\6&0\end{bmatrix}$
5. $\begin{bmatrix}0&-2\\4&-2\end{bmatrix}$

**Correct:** 2

**Explain:** $A^2=\begin{bmatrix}-1&-1\\2&-2\end{bmatrix}$, so $A^3=A^2A=\begin{bmatrix}-3&1\\-2&-2\end{bmatrix}$. Option 1 cubes each entry; option 3 stops at $A^2$; option 4 is $3A$.

---

## Exponent Laws

Powers of the **same** square matrix follow the usual exponent laws:

$$
A^rA^s=A^{r+s}, \qquad (A^r)^s=A^{rs}, \qquad A^0=I.
$$

- In a **product**, **add** the exponents.
- In a **power of a power**, **multiply** them.
- $A^0=I$ contributes exponent $0$, not $1$.

**Example:** $A^4\,(A^2)^3\,A^0 = A^4\,A^6\,I = A^{10}$.

Two common slips: adding inside the power ($(A^2)^3\to A^5$, which would give $A^9$), and counting $A^0$ as $A$ (which would give $A^{11}$).

---

## Check: Exponent Laws

? Write $A^2\,(A^3)^2\,A^0$ as a single power of $A$.

1. $A^{8}$
2. $A^{7}$
3. $A^{12}$
4. $A^{9}$
5. $A^{11}$

**Correct:** 1

**Explain:** $(A^3)^2=A^6$ and $A^0=I$, so the product is $A^{2+6}=A^8$. Option 2 adds inside the power ($3+2=5$, then $2+5$); option 4 counts $A^0$ as $A^1$.

---

## Check: Exponent Laws

? Write $(A^5)^2\,A^3\,A^0$ as a single power of $A$.

1. $A^{10}$
2. $A^{30}$
3. $A^{14}$
4. $A^{28}$
5. $A^{13}$

**Correct:** 5

**Explain:** $(A^5)^2=A^{10}$ and $A^0=I$, so the product is $A^{10+3}=A^{13}$. Option 1 adds inside the power ($5+2$, then $7+3$); option 3 counts $A^0$ as $A^1$; option 2 multiplies everything.

---

## The Power of a Product

Because $AB\neq BA$ in general,

$$
(AB)^2=(AB)(AB)=ABAB \;\neq\; AABB=A^2B^2.
$$

The middle $BA$ can't be swapped to $AB$. To find $(AB)^2$, compute $AB$ first and then square it.

**Example:** $A=\begin{bmatrix}1&1\\0&1\end{bmatrix}$, $B=\begin{bmatrix}2&0\\0&1\end{bmatrix}$.

$$
AB=\begin{bmatrix}2&1\\0&1\end{bmatrix},
\qquad
(AB)^2=\begin{bmatrix}2&1\\0&1\end{bmatrix}\begin{bmatrix}2&1\\0&1\end{bmatrix}=\begin{bmatrix}4&3\\0&1\end{bmatrix}.
$$

But $A^2B^2=\begin{bmatrix}1&2\\0&1\end{bmatrix}\begin{bmatrix}4&0\\0&1\end{bmatrix}=\begin{bmatrix}4&2\\0&1\end{bmatrix}$, which is a different matrix.

---

## Check: Power of a Product

? Compute $(AB)^2$ for $A=\begin{bmatrix}1&2\\0&1\end{bmatrix}$, $B=\begin{bmatrix}1&0\\1&1\end{bmatrix}$.

1. $\begin{bmatrix}9&4\\2&1\end{bmatrix}$
2. $\begin{bmatrix}3&8\\4&11\end{bmatrix}$
3. $\begin{bmatrix}11&8\\4&3\end{bmatrix}$
4. $\begin{bmatrix}9&4\\1&1\end{bmatrix}$
5. $\begin{bmatrix}1&4\\2&9\end{bmatrix}$

**Correct:** 3

**Explain:** $AB=\begin{bmatrix}3&2\\1&1\end{bmatrix}$, so $(AB)^2=(AB)(AB)=\begin{bmatrix}11&8\\4&3\end{bmatrix}$. Option 1 is $A^2B^2$, a different matrix; option 2 is $(BA)^2$, with the wrong order.

---

## Check: Power of a Product

? Compute $(AB)^2$ for $A=\begin{bmatrix}2&1\\0&1\end{bmatrix}$, $B=\begin{bmatrix}1&0\\1&1\end{bmatrix}$.

1. $\begin{bmatrix}10&3\\2&1\end{bmatrix}$
2. $\begin{bmatrix}6&4\\8&6\end{bmatrix}$
3. $\begin{bmatrix}9&1\\1&1\end{bmatrix}$
4. $\begin{bmatrix}10&4\\4&2\end{bmatrix}$
5. $\begin{bmatrix}4&3\\8&7\end{bmatrix}$

**Correct:** 4

**Explain:** $AB=\begin{bmatrix}3&1\\1&1\end{bmatrix}$, so $(AB)^2=(AB)(AB)=\begin{bmatrix}10&4\\4&2\end{bmatrix}$. Option 1 is $A^2B^2$, a different matrix; option 2 is $(BA)^2$, with the wrong order; option 3 squares each entry of $AB$.

---

## Battle Royale: Matrix Algebra

Two mixed checks. Before computing, ask yourself:

- Does **order** matter here? ($AB$ vs $BA$, $(AB)^T=B^TA^T$)
- Which ordinary-algebra rules **survive** (associativity, distributivity, exponent laws for one matrix) and which **break** (commuting, cancelling, $(AB)^2=A^2B^2$)?

---

## Check: Battle Royale

? Which statement is true for **all** $n\times n$ matrices $A$ and $B$?

1. $AB=BA$
2. $(AB)^T=A^TB^T$
3. If $AB=0$, then $A=0$ or $B=0$.
4. $(AB)^2=A^2B^2$
5. $(AB)^T=B^TA^T$

**Correct:** 5

**Explain:** The transpose of a product reverses the order: $(AB)^T=B^TA^T$. Options 1 and 4 both assume that $A$ and $B$ commute; option 2 keeps the original order; option 3 fails for nonzero matrices like $A=\begin{bmatrix}1&2\\2&4\end{bmatrix}$, $B=\begin{bmatrix}2&4\\-1&-2\end{bmatrix}$.

---

## Check: Battle Royale

? Compute $A^TA$ for $A=\begin{bmatrix}1&2\\3&0\end{bmatrix}$.

1. $\begin{bmatrix}5&3\\3&9\end{bmatrix}$
2. $\begin{bmatrix}7&2\\3&6\end{bmatrix}$
3. $\begin{bmatrix}1&6\\6&0\end{bmatrix}$
4. $\begin{bmatrix}10&2\\2&4\end{bmatrix}$
5. $\begin{bmatrix}10&3\\2&4\end{bmatrix}$

**Correct:** 4

**Explain:** $A^T=\begin{bmatrix}1&3\\2&0\end{bmatrix}$, so $A^TA=\begin{bmatrix}1+9&2+0\\2+0&4+0\end{bmatrix}=\begin{bmatrix}10&2\\2&4\end{bmatrix}$. It is symmetric, as $A^TA$ always is, since $(A^TA)^T=A^T(A^T)^T=A^TA$. Option 1 is $AA^T$; option 2 is $A^2$; option 3 multiplies entries in the same position; option 5 isn't symmetric, which is a warning sign.

---

## Wrap-Up

In this lesson you learned that:

- multiplication is **associative** ($(AB)C=A(BC)$) and **distributive** ($A(B+C)=AB+AC$), but the **order** of factors must be kept;
- in general $AB\neq BA$, and $AB=0$ can happen with nonzero $A$ and $B$;
- $I_mA=A=AI_n$ for an $m\times n$ matrix $A$, and any product with a zero matrix is a zero matrix of the outer size;
- **triangular/diagonal** shapes are about where the zeros are, and products of diagonal matrices multiply the diagonal entries;
- $(A+B)^T=A^T+B^T$, $(kA)^T=kA^T$, and $(AB)^T=B^TA^T$;
- a **symmetric** matrix has $A^T=A$, and a **skew-symmetric** one has $A^T=-A$ (with a zero diagonal);
- **powers** are repeated products, $A^rA^s=A^{r+s}$, $(A^r)^s=A^{rs}$, $A^0=I$, but $(AB)^2\neq A^2B^2$.

Next up: Part 3, **Inverses and Matrix Equations**. You'll find the matrix that "undoes" $A$, compute determinants, and use inverses to solve $A\mathbf{x}=\mathbf{b}$, $XA=B$ and $AXB=C$.

---

## Check: Final

? Find $(AB)^T$ for $A=\begin{bmatrix}1&0\\2&1\end{bmatrix}$ and $B=\begin{bmatrix}3&1\\0&2\end{bmatrix}$.

1. $\begin{bmatrix}3&1\\6&4\end{bmatrix}$
2. $\begin{bmatrix}5&4\\1&2\end{bmatrix}$
3. $\begin{bmatrix}5&1\\4&2\end{bmatrix}$
4. $\begin{bmatrix}3&0\\0&2\end{bmatrix}$
5. $\begin{bmatrix}3&6\\1&4\end{bmatrix}$

**Correct:** 5

**Explain:** $AB=\begin{bmatrix}3&1\\6&4\end{bmatrix}$, so $(AB)^T=B^TA^T=\begin{bmatrix}3&6\\1&4\end{bmatrix}$. Option 1 is $AB$ with no transpose; option 2 is $A^TB^T$, which keeps the original order; option 3 is $BA$; option 4 multiplies entries in the same position.

:: id=conformable-products-01 kp=conformable-products d=1 section=conformable-products-sec1
? **From Algebra Exercise Sheet "Matrices" #3.** Consider

$$A = \begin{bmatrix} 1 & 0 \\ 2 & 1 \\ 2 & 3 \end{bmatrix}, \qquad B = \begin{bmatrix} 1 & 1 \\ 2 & 5 \\ 1 & 6 \end{bmatrix}.$$

What can be said about the product $AB$?

1. it is a $3 \times 2$ matrix
2. it is a $2 \times 2$ matrix
3. it is a $3 \times 3$ matrix
4. it is a $2 \times 3$ matrix
5. it is not defined

**Correct:** 5

**Solution:**
**Step:** The product $AB$ is defined only when the number of columns of $A$ equals the number of rows of $B$, because each row of $A$ is dotted with each column of $B$ and the two lists need the same length.
**Step:** $A$ has 3 rows and 2 columns, so it is $3 \times 2$. $B$ has 3 rows and 2 columns, so it is also $3 \times 2$. The sizes side by side are $(3 \times 2)(3 \times 2)$.
**Step:** The inner numbers are $2$ and $3$. They differ, so a row of $A$ (2 entries) cannot be dotted with a column of $B$ (3 entries), and $AB$ is not defined. Having equal sizes is not enough: for the product we need the columns of the first to match the rows of the second.

---

:: id=conformable-products-02 kp=conformable-products d=2 section=conformable-products-sec4
? **From Algebra Exercise Sheet "Linear Algebra" #7(a).** The matrices $A, B, C, D, E$ have sizes

$$A: 4 \times 5, \quad B: 4 \times 5, \quad C: 5 \times 2, \quad D: 4 \times 2, \quad E: 5 \times 5.$$

What is the size of $BA$?

1. $5 \times 5$
2. $4 \times 4$
3. $4 \times 5$
4. the matrix is undefined
5. $5 \times 4$

**Correct:** 4

**Solution:**
**Step:** A product $XY$ of an $m \times n$ matrix and a $p \times q$ matrix is defined exactly when $n = p$, and then it is $m \times q$. So we write the sizes in the order of the product and compare the inner pair.
**Step:** $BA$ has $B$ first, so the sizes are $(4 \times 5)(4 \times 5)$. The inner numbers are $5$ and $4$.
**Step:** They differ, so $BA$ is undefined. The tempting answers $4 \times 4$ or $5 \times 5$ would come from ignoring the inner pair.

---

:: id=conformable-products-03 kp=conformable-products d=2 section=conformable-products-sec4
? **From Algebra Exercise Sheet "Linear Algebra" #7(b).** The matrices $A, B, C, D, E$ have sizes

$$A: 4 \times 5, \quad B: 4 \times 5, \quad C: 5 \times 2, \quad D: 4 \times 2, \quad E: 5 \times 5.$$

What is the size of $AC + D$?

1. $4 \times 5$
2. $5 \times 2$
3. $4 \times 2$
4. the matrix is undefined
5. $2 \times 4$

**Correct:** 3

**Solution:**
**Step:** We work from the inside out. A sum is defined only when both terms have the same size, so we first find the size of the product $AC$, then compare it with $D$.
**Step:** $AC$ has sizes $(4 \times 5)(5 \times 2)$. The inner numbers are both $5$, so the product is defined and its size is given by the outer numbers: $4 \times 2$.
**Step:** $D$ is also $4 \times 2$, so the sum $AC + D$ is defined, and it is $4 \times 2$.

---

:: id=conformable-products-04 kp=conformable-products d=2 section=conformable-products-sec4
? **From Algebra Exercise Sheet "Linear Algebra" #7(c).** The matrices $A, B, C, D, E$ have sizes

$$A: 4 \times 5, \quad B: 4 \times 5, \quad C: 5 \times 2, \quad D: 4 \times 2, \quad E: 5 \times 5.$$

What is the size of $AE + B$?

1. $4 \times 5$
2. $5 \times 5$
3. the matrix is undefined
4. $4 \times 4$
5. $5 \times 4$

**Correct:** 1

**Solution:**
**Step:** To find the size of a sum of a product and a matrix, first find the size of the product, and then check that it equals the size of the other term.
**Step:** $AE$ has sizes $(4 \times 5)(5 \times 5)$. The inner numbers are both $5$, so the product is defined, and the outer numbers make it $4 \times 5$.
**Step:** $B$ is $4 \times 5$ too, so the sum is defined and has size $4 \times 5$.

---

:: id=conformable-products-05 kp=conformable-products d=2 section=conformable-products-sec4
? **From Algebra Exercise Sheet "Linear Algebra" #7(d).** The matrices $A, B, C, D, E$ have sizes

$$A: 4 \times 5, \quad B: 4 \times 5, \quad C: 5 \times 2, \quad D: 4 \times 2, \quad E: 5 \times 5.$$

What is the size of $AB + B$?

1. $4 \times 5$
2. the matrix is undefined
3. $5 \times 5$
4. $4 \times 4$
5. $5 \times 4$

**Correct:** 2

**Solution:**
**Step:** The sum $AB + B$ can only be formed if its first term, the product $AB$, is defined, so we start there. $XY$ is defined when the columns of $X$ equal the rows of $Y$.
**Step:** $AB$ has sizes $(4 \times 5)(4 \times 5)$. The inner numbers are $5$ and $4$, which differ, so $AB$ is not defined.
**Step:** Since one term does not exist, the whole expression is undefined. The fact that $B$ itself has a fine size does not rescue it.

---

:: id=conformable-products-06 kp=conformable-products d=3 section=conformable-products-sec4
? **From Algebra Exercise Sheet "Linear Algebra" #7(e).** The matrices $A, B, C, D, E$ have sizes

$$A: 4 \times 5, \quad B: 4 \times 5, \quad C: 5 \times 2, \quad D: 4 \times 2, \quad E: 5 \times 5.$$

What is the size of $2E(A + B)$?

1. $5 \times 5$
2. $5 \times 4$
3. $4 \times 5$
4. $4 \times 4$
5. the matrix is undefined

**Correct:** 5

**Solution:**
**Step:** We handle the pieces from the inside out. A scalar such as $2$ does not change a size, a sum needs equal sizes and a product needs matching inner numbers.
**Step:** $A + B$: both are $4 \times 5$, so the sum is defined and is $4 \times 5$.
**Step:** $2E(A + B)$: the scalar leaves $E$ as $5 \times 5$, so the product has sizes $(5 \times 5)(4 \times 5)$. The inner numbers are $5$ and $4$, which differ.
**Step:** So the product is undefined. A common slip is to see "$5 \times 5$ times something with 5 columns" and think the product works; it is the number of **rows** of the second factor that must match.

---

:: id=conformable-products-07 kp=conformable-products d=3 section=conformable-products-sec4
? **From Algebra Exercise Sheet "Linear Algebra" #7(f).** The matrices $A, B, C, D, E$ have sizes

$$A: 4 \times 5, \quad B: 4 \times 5, \quad C: 5 \times 2, \quad D: 4 \times 2, \quad E: 5 \times 5.$$

What is the size of $E(AC)$?

1. $5 \times 2$
2. $4 \times 2$
3. $5 \times 5$
4. $4 \times 5$
5. the matrix is undefined

**Correct:** 5

**Solution:**
**Step:** For $E(AC)$ the bracket is evaluated first, so we find the size of $AC$ and then multiply $E$ by it.
**Step:** $AC$ has sizes $(4 \times 5)(5 \times 2)$, so it is defined and is $4 \times 2$.
**Step:** Now $E(AC)$ has sizes $(5 \times 5)(4 \times 2)$. The inner numbers are $5$ and $4$, which differ, so the product is not defined.
**Step:** Option 1, $5 \times 2$, is the size of $EC$ (which is defined), so watch for brackets that change what is being multiplied: here $E$ meets $AC$, not $C$.

---

:: id=conformable-products-08 kp=conformable-products d=3 section=conformable-products-sec4
? **From Algebra Exercise Sheet "Linear Algebra" #7(g).** The matrices $A, B, C, D, E$ have sizes

$$A: 4 \times 5, \quad B: 4 \times 5, \quad C: 5 \times 2, \quad D: 4 \times 2, \quad E: 5 \times 5.$$

What is the size of $E^T A$?

1. the matrix is undefined
2. $5 \times 5$
3. $5 \times 4$
4. $4 \times 5$
5. $4 \times 4$

**Correct:** 1

**Solution:**
**Step:** Transposing an $m \times n$ matrix gives an $n \times m$ matrix, and then the product rule applies to the transposed size.
**Step:** $E$ is $5 \times 5$, so $E^T$ is also $5 \times 5$ (a square matrix keeps its size under transposing).
**Step:** $E^T A$ has sizes $(5 \times 5)(4 \times 5)$. The inner numbers are $5$ and $4$, which differ, so the product is undefined.
**Step:** Note the trap: $A E^T$ would be fine, since $(4 \times 5)(5 \times 5)$ matches. Putting the matrices in the other order, or transposing the other one, changes the answer.

---

:: id=conformable-products-09 kp=conformable-products d=3 section=conformable-products-sec4
? **From Algebra Exercise Sheet "Linear Algebra" #7(h).** The matrices $A, B, C, D, E$ have sizes

$$A: 4 \times 5, \quad B: 4 \times 5, \quad C: 5 \times 2, \quad D: 4 \times 2, \quad E: 5 \times 5.$$

What is the size of $(A^T + E)D$?

1. $5 \times 2$
2. the matrix is undefined
3. $4 \times 2$
4. $5 \times 5$
5. $5 \times 4$

**Correct:** 2

**Solution:**
**Step:** The bracket must be formed first, and a sum is defined only when both terms have the same size. So we find the size of each term of $A^T + E$.
**Step:** $A$ is $4 \times 5$, so $A^T$ is $5 \times 4$, while $E$ is $5 \times 5$.
**Step:** The sizes $5 \times 4$ and $5 \times 5$ differ, so $A^T + E$ is not defined, and then neither is $(A^T + E)D$, no matter what $D$ is. We do not even need to look at the product.
**Step:** The rule to remember: every sum and every product inside an expression must be defined on its own, and one undefined piece makes the whole expression undefined.

---

:: id=conformable-products-10 kp=conformable-products d=1 section=conformable-products-sec1
? Let

$$A = \begin{bmatrix} 1 & 0 \\ 2 & -1 \\ 0 & 3 \end{bmatrix}, \qquad B = \begin{bmatrix} 1 & 2 & 0 \\ 0 & 1 & 4 \end{bmatrix}, \qquad C = \begin{bmatrix} 1 & 0 & 2 \\ 0 & 1 & 1 \\ 3 & 0 & 1 \end{bmatrix}.$$

Which of the following statements are true?

I. The product $AB$ is defined.

II. The product $BA$ is defined.

III. The product $AC$ is defined.

1. I only
2. I and II only
3. II and III only
4. I, II and III
5. III only

**Correct:** 2

**Solution:**
**Step:** A product $XY$ is defined when the number of columns of $X$ equals the number of rows of $Y$. We read each size first: $A$ is $3 \times 2$, $B$ is $2 \times 3$ and $C$ is $3 \times 3$.
**Step:** Statement I: $AB$ has sizes $(3 \times 2)(2 \times 3)$. The inner numbers are both $2$, so $AB$ is defined. True.
**Step:** Statement II: $BA$ has sizes $(2 \times 3)(3 \times 2)$. The inner numbers are both $3$, so $BA$ is defined. True.
**Step:** Statement III: $AC$ has sizes $(3 \times 2)(3 \times 3)$. The inner numbers are $2$ and $3$, so $AC$ is not defined. False.
**Step:** The true statements are I and II.

---

:: id=conformable-products-11 kp=conformable-products d=1 section=conformable-products-sec1
? Let

$$A = \begin{bmatrix} 2 & 1 & 0 \\ 1 & 1 & 1 \end{bmatrix}, \qquad B = \begin{bmatrix} 1 \\ 2 \\ 0 \end{bmatrix}, \qquad C = \begin{bmatrix} 4 & 5 \end{bmatrix}.$$

Which of the following statements are true?

I. The product $AB$ is defined.

II. The product $BA$ is defined.

III. The product $CA$ is defined.

1. I only
2. I and III only
3. II only
4. I and II only
5. II and III only

**Correct:** 2

**Solution:**
**Step:** For each product we compare the columns of the first factor with the rows of the second. The sizes are: $A$ is $2 \times 3$, $B$ is $3 \times 1$ and $C$ is $1 \times 2$.
**Step:** Statement I: $AB$ has sizes $(2 \times 3)(3 \times 1)$. The inner numbers match, so it is defined. True.
**Step:** Statement II: $BA$ has sizes $(3 \times 1)(2 \times 3)$. The inner numbers are $1$ and $2$, so it is not defined. False.
**Step:** Statement III: $CA$ has sizes $(1 \times 2)(2 \times 3)$. The inner numbers are both $2$, so it is defined. True.
**Step:** The true statements are I and III.

---

:: id=conformable-products-12 kp=conformable-products d=1 section=conformable-products-sec2
? $A$ is a $6 \times 2$ matrix and $B$ is a $2 \times 7$ matrix. What is the size of $AB$?

1. $6 \times 7$
2. $2 \times 2$
3. $7 \times 6$
4. $6 \times 2$
5. the product is undefined

**Correct:** 1

**Solution:**
**Step:** An $m \times n$ matrix times an $n \times k$ matrix is defined, and is $m \times k$: the inner numbers must match and the outer numbers give the size.
**Step:** Here the sizes are $(6 \times 2)(2 \times 7)$. The inner numbers are both $2$, so $AB$ is defined.
**Step:** The outer numbers are $6$ and $7$, so $AB$ is $6 \times 7$. The result keeps the rows of $A$ and the columns of $B$.

---

:: id=conformable-products-13 kp=conformable-products d=1 section=conformable-products-sec2
? $X$ is a $4 \times 5$ matrix and $Y$ is a $5 \times 1$ matrix. The product $XY$ is a matrix with some number of rows and some number of columns. Find both.

**Input:** $\text{rows} =$
**Answer:** 4
**Input:** $\text{columns} =$
**Answer:** 1

**Solution:**
**Step:** The size rule: $(m \times n)(n \times k)$ is defined and gives $m \times k$. We compare the inner pair, then read off the outer pair.
**Step:** The sizes are $(4 \times 5)(5 \times 1)$. The inner numbers are both $5$, so the product is defined.
**Step:** The outer numbers are $4$ and $1$, so $XY$ is $4 \times 1$: a column vector. This matches what we know about a matrix times a column.

---

:: id=conformable-products-14 kp=conformable-products d=2 section=conformable-products-sec3
? Let

$$S = \begin{bmatrix} 2 \\ -3 \\ 0 \end{bmatrix}, \qquad R = \begin{bmatrix} 4 & 1 & 1 & -2 & 6 \end{bmatrix}.$$

What is the size of $SR$?

1. $1 \times 1$
2. $5 \times 3$
3. $3 \times 5$
4. the product is undefined
5. $1 \times 5$

**Correct:** 3

**Solution:**
**Step:** We count the rows and columns first. $S$ has 3 rows and 1 column, so it is $3 \times 1$. $R$ has 1 row and 5 columns, so it is $1 \times 5$.
**Step:** In the order $SR$ the sizes are $(3 \times 1)(1 \times 5)$. The inner numbers are both $1$, so the product is defined.
**Step:** The outer numbers are $3$ and $5$, so $SR$ is $3 \times 5$. Option 1 is the size of $RS$, which would not even be defined here.

---

:: id=conformable-products-15 kp=conformable-products d=3 section=conformable-products-sec3
? Let

$$C = \begin{bmatrix} 1 & 0 & 2 \\ 3 & -1 & 1 \\ 0 & 4 & 5 \\ 2 & 2 & 1 \end{bmatrix}, \qquad D = \begin{bmatrix} 1 & 0 & 2 & -1 \\ 3 & 1 & 0 & 2 \end{bmatrix}.$$

What is the size of $DC$?

1. $4 \times 4$
2. $3 \times 2$
3. $2 \times 3$
4. $4 \times 3$
5. the product is undefined

**Correct:** 3

**Solution:**
**Step:** To find the size of $DC$ we need the sizes of both matrices, in the order of the product: $D$ first, then $C$. $D$ has 2 rows and 4 columns, so it is $2 \times 4$. $C$ has 4 rows and 3 columns, so it is $4 \times 3$.
**Step:** The sizes in order are $(2 \times 4)(4 \times 3)$. The inner numbers are both $4$, so $DC$ is defined.
**Step:** The outer numbers are $2$ and $3$, so $DC$ is $2 \times 3$.
**Step:** For comparison, $CD$ has sizes $(4 \times 3)(2 \times 4)$ with inner pair $3, 2$, so it is undefined. Which matrix comes first matters.

---

:: id=conformable-products-16 kp=conformable-products d=3 section=conformable-products-sec4
? $A$ is $3 \times 4$ and $B$ is $3 \times 4$. Which of the following statements are true?

I. The product $A^T B$ is defined.

II. The product $A B^T$ is defined.

III. The product $AB$ is defined.

1. I only
2. I and II only
3. II and III only
4. I, II and III
5. III only

**Correct:** 2

**Solution:**
**Step:** A transpose swaps the two numbers of a size, so $A^T$ and $B^T$ are $4 \times 3$. Then each product is tested by comparing its inner pair.
**Step:** Statement I: $A^T B$ has sizes $(4 \times 3)(3 \times 4)$. The inner numbers are both $3$, so it is defined (and is $4 \times 4$). True.
**Step:** Statement II: $A B^T$ has sizes $(3 \times 4)(4 \times 3)$. The inner numbers are both $4$, so it is defined (and is $3 \times 3$). True.
**Step:** Statement III: $AB$ has sizes $(3 \times 4)(3 \times 4)$. The inner numbers are $4$ and $3$, so it is not defined. False.
**Step:** So I and II are true and III is false. Transposing one factor is the usual way to make two equal-sized matrices multiplicable.

---

:: id=conformable-products-17 kp=conformable-products d=4 section=conformable-products-sec4
? $A$ is $3 \times 4$, $B$ is $3 \times 4$, $C$ is $4 \times 2$ and $D$ is $2 \times 3$. What is the size of $(A + B)C + D^T$?

1. $3 \times 2$
2. $2 \times 3$
3. $4 \times 3$
4. $3 \times 4$
5. the matrix is undefined

**Correct:** 1

**Solution:**
**Step:** We evaluate the sizes from the inside out and check each step is defined: sums need equal sizes, a product needs matching inner numbers, and a transpose swaps the numbers of a size.
**Step:** $A + B$: both are $3 \times 4$, so the sum is defined and is $3 \times 4$.
**Step:** $(A + B)C$ has sizes $(3 \times 4)(4 \times 2)$. The inner numbers match, so it is defined and is $3 \times 2$.
**Step:** $D^T$: $D$ is $2 \times 3$, so $D^T$ is $3 \times 2$.
**Step:** The final sum adds a $3 \times 2$ matrix to a $3 \times 2$ matrix. The sizes are equal, so it is defined, and the result is $3 \times 2$. Option 2 is the size of $D$ itself, which is what you get if you forget to transpose.

---

:: id=conformable-products-18 kp=conformable-products d=4 section=conformable-products-sec4
? $P$ is $2 \times 3$, $Q$ is $3 \times 2$ and $R$ is $2 \times 2$. What is the size of $P Q R + (Q^T P^T)$?

1. $2 \times 3$
2. $3 \times 3$
3. $3 \times 2$
4. $2 \times 2$
5. the matrix is undefined

**Correct:** 4

**Solution:**
**Step:** We work through each term and then compare the two sizes, since a sum needs equal sizes. For a product of three matrices we multiply two at a time, left to right, checking the inner pair each time.
**Step:** $PQ$ has sizes $(2 \times 3)(3 \times 2)$, so it is defined and is $2 \times 2$. Then $(PQ)R$ has sizes $(2 \times 2)(2 \times 2)$, so it is defined and is $2 \times 2$.
**Step:** $Q^T$ is $2 \times 3$ and $P^T$ is $3 \times 2$. So $Q^T P^T$ has sizes $(2 \times 3)(3 \times 2)$, which is defined and is $2 \times 2$.
**Step:** Both terms are $2 \times 2$, so the sum is defined and is $2 \times 2$.

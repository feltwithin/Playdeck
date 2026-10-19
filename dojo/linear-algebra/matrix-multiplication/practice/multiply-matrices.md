:: id=multiply-matrices-01 kp=multiply-matrices d=2 section=multiply-matrices-sec1
? **From Algebra Exercise Sheet "Matrices" #4.** Find

$$\begin{bmatrix} 1 & 0 \\ 2 & 1 \\ 2 & 3 \end{bmatrix} \begin{bmatrix} 1 & 1 & 2 & 1 \\ 2 & 5 & 1 & 0 \end{bmatrix}.$$

Enter a $3 \times 4$ matrix.

**Answer:** \begin{pmatrix} 1 & 1 & 2 & 1 \\ 4 & 7 & 5 & 2 \\ 8 & 17 & 7 & 2 \end{pmatrix}

**Solution:**
**Step:** $AB$ is defined when the columns of $A$ equal the rows of $B$, and then entry $(i, j)$ is (row $i$ of $A$) $\cdot$ (column $j$ of $B$). The sizes here are $(3 \times 2)(2 \times 4)$: the inner numbers match, so the product is defined, and the outer numbers say it is $3 \times 4$.
**Step:** Row 1 of $A$ is $(1, 0)$. Dotted with the four columns of $B$, which are $(1, 2)$, $(1, 5)$, $(2, 1)$ and $(1, 0)$, it gives $1$, $1$, $2$ and $1$. The zero means only the first entry of each column counts.
**Step:** Row 2 is $(2, 1)$. Its dot products with the four columns are $2 + 2 = 4$, $2 + 5 = 7$, $4 + 1 = 5$ and $2 + 0 = 2$.
**Step:** Row 3 is $(2, 3)$. Its dot products are $2 + 6 = 8$, $2 + 15 = 17$, $4 + 3 = 7$ and $2 + 0 = 2$. Stacking the three rows gives the $3 \times 4$ answer.

---

:: id=multiply-matrices-02 kp=multiply-matrices d=1 section=multiply-matrices-sec3
? **From Algebra Exercise Sheet "Matrices" #7(a).** Let $A = \begin{bmatrix} 1 & 2 \end{bmatrix}$ and $B = \begin{bmatrix} 1 \\ 2 \end{bmatrix}$. Find $AB$.

Enter the single entry of the result.

**Answer:** 5

**Solution:**
**Step:** The sizes are $(1 \times 2)(2 \times 1)$. The inner numbers are both $2$, so $AB$ is defined, and the outer numbers $1$ and $1$ say that it is a $1 \times 1$ matrix, which is a single number.
**Step:** That number is the dot product of the one row of $A$ with the one column of $B$: $1 \cdot 1 + 2 \cdot 2$.
**Step:** $1 + 4 = 5$, so $AB = \begin{bmatrix} 5 \end{bmatrix}$.

---

:: id=multiply-matrices-03 kp=multiply-matrices d=2 section=multiply-matrices-sec3
? **From Algebra Exercise Sheet "Matrices" #7(b).** Let $A = \begin{bmatrix} 1 & 2 \end{bmatrix}$ and $B = \begin{bmatrix} 1 \\ 2 \end{bmatrix}$. Find $BA$.

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} 1 & 2 \\ 2 & 4 \end{pmatrix}

**Solution:**
**Step:** Now $B$ comes first. The sizes are $(2 \times 1)(1 \times 2)$. The inner numbers are both $1$, so $BA$ is defined, and the outer numbers say it is $2 \times 2$. Note that this is a different size from $AB$ in the previous problem, so $AB$ and $BA$ cannot be equal.
**Step:** With inner size $1$, each entry is one multiplication: entry $(i, j)$ is (entry $i$ of $B$) $\cdot$ (entry $j$ of $A$).
**Step:** Row 1 uses $b_1 = 1$, giving $(1 \cdot 1, 1 \cdot 2) = (1, 2)$. Row 2 uses $b_2 = 2$, giving $(2 \cdot 1, 2 \cdot 2) = (2, 4)$.

---

:: id=multiply-matrices-04 kp=multiply-matrices d=2 section=multiply-matrices-sec1
? **From Algebra Exercise Sheet "Matrices" #7(c).** Let $C = \begin{bmatrix} 1 & 0 \\ 2 & 3 \end{bmatrix}$ and $D = \begin{bmatrix} 2 & 0 & 1 \\ 4 & 1 & 3 \end{bmatrix}$. Find $CD$.

Enter a $2 \times 3$ matrix.

**Answer:** \begin{pmatrix} 2 & 0 & 1 \\ 16 & 3 & 11 \end{pmatrix}

**Solution:**
**Step:** $C$ is $2 \times 2$ and $D$ is $2 \times 3$. The inner numbers match, so $CD$ is defined and is $2 \times 3$. Entry $(i, j)$ is (row $i$ of $C$) $\cdot$ (column $j$ of $D$).
**Step:** Row 1 of $C$ is $(1, 0)$, and the columns of $D$ are $(2, 4)$, $(0, 1)$ and $(1, 3)$. The dot products are $2 + 0 = 2$, $0 + 0 = 0$ and $1 + 0 = 1$.
**Step:** Row 2 of $C$ is $(2, 3)$. The dot products are $4 + 12 = 16$, $0 + 3 = 3$ and $2 + 9 = 11$.

---

:: id=multiply-matrices-05 kp=multiply-matrices d=2 section=multiply-matrices-sec1
? **From Algebra Exercise Sheet "Matrices" #7(d).** Let $C = \begin{bmatrix} 1 & 0 \\ 2 & 3 \end{bmatrix}$ and $D = \begin{bmatrix} 2 & 0 & 1 \\ 4 & 1 & 3 \end{bmatrix}$. What can be said about $DC^T$?

1. it is a $2 \times 2$ matrix
2. it is a $2 \times 3$ matrix
3. it is a $3 \times 2$ matrix
4. it is a $3 \times 3$ matrix
5. it is not defined

**Correct:** 5

**Solution:**
**Step:** A product $XY$ is defined only when the number of columns of $X$ equals the number of rows of $Y$. So we must first find the sizes of both factors.
**Step:** $D$ is $2 \times 3$. $C$ is $2 \times 2$, and transposing a square matrix does not change its size, so $C^T$ is $2 \times 2$.
**Step:** The sizes side by side are $(2 \times 3)(2 \times 2)$. The inner numbers are $3$ and $2$, which differ, so a row of $D$ (3 entries) cannot be dotted with a column of $C^T$ (2 entries), and $DC^T$ is not defined. Options 1 to 4 each assume a product exists.

---

:: id=multiply-matrices-06 kp=multiply-matrices d=3 section=multiply-matrices-sec1
? **From Algebra Exercise Sheet "Matrices" #7(e).** Let $C = \begin{bmatrix} 1 & 0 \\ 2 & 3 \end{bmatrix}$ and $D = \begin{bmatrix} 2 & 0 & 1 \\ 4 & 1 & 3 \end{bmatrix}$. Find $D^T C^T$.

Enter a $3 \times 2$ matrix.

**Answer:** \begin{pmatrix} 2 & 16 \\ 0 & 3 \\ 1 & 11 \end{pmatrix}

**Solution:**
**Step:** To multiply matrices we first write down the transposes. Transposing swaps rows and columns, so $D^T = \begin{bmatrix} 2 & 4 \\ 0 & 1 \\ 1 & 3 \end{bmatrix}$ is $3 \times 2$, and $C^T = \begin{bmatrix} 1 & 2 \\ 0 & 3 \end{bmatrix}$ is $2 \times 2$.
**Step:** The sizes are $(3 \times 2)(2 \times 2)$. The inner numbers match, so the product is defined and is $3 \times 2$.
**Step:** Row 1 of $D^T$ is $(2, 4)$. Its dot products with the columns $(1, 0)$ and $(2, 3)$ of $C^T$ are $2$ and $4 + 12 = 16$. Row 2 is $(0, 1)$, giving $0$ and $3$. Row 3 is $(1, 3)$, giving $1$ and $2 + 9 = 11$.
**Step:** Look back at problem 04: $CD = \begin{bmatrix} 2 & 0 & 1 \\ 16 & 3 & 11 \end{bmatrix}$, and our answer is exactly its transpose. That is the rule $(CD)^T = D^T C^T$, which also tells us the answer is right.

---

:: id=multiply-matrices-07 kp=multiply-matrices d=3 section=multiply-matrices-sec1
? **From Algebra Exercise Sheet "Matrices" #12.** Let

$$A = \begin{bmatrix} 1 & 4 & -2 \\ 0 & 1 & 1 \\ -3 & 2 & 5 \end{bmatrix}, \qquad B = \begin{bmatrix} 3 & 0 & 1 \\ -2 & 1 & 5 \\ 2 & 3 & 8 \end{bmatrix}.$$

Find $(AB)^T$.

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} -9 & 0 & -3 \\ -2 & 4 & 17 \\ 5 & 13 & 47 \end{pmatrix}

**Solution:**
**Step:** The brackets say to multiply first and transpose afterwards. So we compute $AB$ by dotting each row of $A$ with each column of $B$, then swap rows and columns.
**Step:** The columns of $B$ are $(3, -2, 2)$, $(0, 1, 3)$ and $(1, 5, 8)$. Row 1 of $A$, $(1, 4, -2)$, gives $3 - 8 - 4 = -9$, $0 + 4 - 6 = -2$ and $1 + 20 - 16 = 5$. Row 2, $(0, 1, 1)$, gives $0 - 2 + 2 = 0$, $1 + 3 = 4$ and $5 + 8 = 13$.
**Step:** Row 3 of $A$, $(-3, 2, 5)$, gives $-9 - 4 + 10 = -3$, $0 + 2 + 15 = 17$ and $-3 + 10 + 40 = 47$. So
$$AB = \begin{bmatrix} -9 & -2 & 5 \\ 0 & 4 & 13 \\ -3 & 17 & 47 \end{bmatrix}.$$
**Step:** Transposing writes each row of $AB$ as a column, which gives the matrix above. Sanity check: the diagonal ($-9$, $4$, $47$) does not move under a transpose, and it did not.

---

:: id=multiply-matrices-08 kp=multiply-matrices d=3 section=multiply-matrices-sec1
? **From Algebra Exercise Sheet "Matrices" #12.** Let

$$A = \begin{bmatrix} 1 & 4 & -2 \\ 0 & 1 & 1 \\ -3 & 2 & 5 \end{bmatrix}, \qquad B = \begin{bmatrix} 3 & 0 & 1 \\ -2 & 1 & 5 \\ 2 & 3 & 8 \end{bmatrix}.$$

Find $B^T A^T$.

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} -9 & 0 & -3 \\ -2 & 4 & 17 \\ 5 & 13 & 47 \end{pmatrix}

**Solution:**
**Step:** We transpose each factor first. $B^T$ has the columns of $B$ as its rows, so $B^T = \begin{bmatrix} 3 & -2 & 2 \\ 0 & 1 & 3 \\ 1 & 5 & 8 \end{bmatrix}$, and $A^T = \begin{bmatrix} 1 & 0 & -3 \\ 4 & 1 & 2 \\ -2 & 1 & 5 \end{bmatrix}$.
**Step:** Now multiply, row by column. The columns of $A^T$ are $(1, 4, -2)$, $(0, 1, 1)$ and $(-3, 2, 5)$. Row 1 of $B^T$, $(3, -2, 2)$, gives $3 - 8 - 4 = -9$, $0 - 2 + 2 = 0$ and $-9 - 4 + 10 = -3$.
**Step:** Row 2, $(0, 1, 3)$, gives $0 + 4 - 6 = -2$, $0 + 1 + 3 = 4$ and $0 + 2 + 15 = 17$. Row 3, $(1, 5, 8)$, gives $1 + 20 - 16 = 5$, $0 + 5 + 8 = 13$ and $-3 + 10 + 40 = 47$.
**Step:** This is the same matrix as $(AB)^T$ in the previous problem. That is no accident: the transpose of a product is the product of the transposes **in reverse order**, $(AB)^T = B^T A^T$.

---

:: id=multiply-matrices-09 kp=multiply-matrices d=2 section=multiply-matrices-sec1
? **From Algebra Exercise Sheet "Linear Algebra" #8(d).** Let

$$A = \begin{bmatrix} 3 & 0 \\ -1 & 2 \\ 1 & 1 \end{bmatrix}, \qquad B = \begin{bmatrix} 4 & -1 \\ 0 & 2 \end{bmatrix}.$$

Find $AB$.

Enter a $3 \times 2$ matrix.

**Answer:** \begin{pmatrix} 12 & -3 \\ -4 & 5 \\ 4 & 1 \end{pmatrix}

**Solution:**
**Step:** $A$ is $3 \times 2$ and $B$ is $2 \times 2$. The inner numbers match, so $AB$ is defined, and it is $3 \times 2$. Entry $(i, j)$ is (row $i$ of $A$) $\cdot$ (column $j$ of $B$), and the columns of $B$ are $(4, 0)$ and $(-1, 2)$.
**Step:** Row 1 of $A$ is $(3, 0)$: $3 \cdot 4 + 0 \cdot 0 = 12$ and $3 \cdot (-1) + 0 \cdot 2 = -3$.
**Step:** Row 2 is $(-1, 2)$: $(-1) \cdot 4 + 2 \cdot 0 = -4$ and $(-1)(-1) + 2 \cdot 2 = 5$. Row 3 is $(1, 1)$: $1 \cdot 4 + 1 \cdot 0 = 4$ and $1 \cdot (-1) + 1 \cdot 2 = 1$.

---

:: id=multiply-matrices-10 kp=multiply-matrices d=1 section=multiply-matrices-sec1
? **From Algebra Exercise Sheet "Linear Algebra" #8(d).** Let

$$A = \begin{bmatrix} 3 & 0 \\ -1 & 2 \\ 1 & 1 \end{bmatrix}, \qquad B = \begin{bmatrix} 4 & -1 \\ 0 & 2 \end{bmatrix}.$$

What can be said about $BA$?

1. it is a $2 \times 2$ matrix
2. it is a $3 \times 3$ matrix
3. it is a $3 \times 2$ matrix
4. it is a $2 \times 3$ matrix
5. it is not defined

**Correct:** 5

**Solution:**
**Step:** The product $BA$ needs the number of columns of $B$ to equal the number of rows of $A$, because each row of $B$ is dotted with each column of $A$.
**Step:** $B$ is $2 \times 2$ and $A$ is $3 \times 2$, so the sizes in order are $(2 \times 2)(3 \times 2)$. The inner numbers are $2$ and $3$.
**Step:** They differ, so $BA$ is not defined. This is why the order matters: $AB$ in the previous problem exists, and $BA$ does not.

---

:: id=multiply-matrices-11 kp=multiply-matrices d=2 section=multiply-matrices-sec1
? **From Algebra Exercise Sheet "Linear Algebra" #8(e).** Let

$$A = \begin{bmatrix} 3 & 0 \\ -1 & 2 \\ 1 & 1 \end{bmatrix}, \qquad C = \begin{bmatrix} 1 & 4 & 2 \\ 3 & 1 & 5 \end{bmatrix}.$$

Find $AC$.

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} 3 & 12 & 6 \\ 5 & -2 & 8 \\ 4 & 5 & 7 \end{pmatrix}

**Solution:**
**Step:** The sizes are $(3 \times 2)(2 \times 3)$. The inner numbers match, so $AC$ is defined, and the outer numbers say it is $3 \times 3$. The columns of $C$ are $(1, 3)$, $(4, 1)$ and $(2, 5)$.
**Step:** Row 1 of $A$ is $(3, 0)$: $3 + 0 = 3$, $12 + 0 = 12$ and $6 + 0 = 6$.
**Step:** Row 2 is $(-1, 2)$: $-1 + 6 = 5$, $-4 + 2 = -2$ and $-2 + 10 = 8$. Row 3 is $(1, 1)$: $1 + 3 = 4$, $4 + 1 = 5$ and $2 + 5 = 7$.

---

:: id=multiply-matrices-12 kp=multiply-matrices d=2 section=multiply-matrices-sec1
? **From Algebra Exercise Sheet "Linear Algebra" #8(e).** Let

$$A = \begin{bmatrix} 3 & 0 \\ -1 & 2 \\ 1 & 1 \end{bmatrix}, \qquad C = \begin{bmatrix} 1 & 4 & 2 \\ 3 & 1 & 5 \end{bmatrix}.$$

Find $CA$.

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} 1 & 10 \\ 13 & 7 \end{pmatrix}

**Solution:**
**Step:** Now $C$ comes first, so the sizes are $(2 \times 3)(3 \times 2)$. The inner numbers match, and the outer numbers say $CA$ is $2 \times 2$. In the previous problem $AC$ was $3 \times 3$, so the two orders give different sizes.
**Step:** The columns of $A$ are $(3, -1, 1)$ and $(0, 2, 1)$. Row 1 of $C$ is $(1, 4, 2)$: $3 - 4 + 2 = 1$ and $0 + 8 + 2 = 10$.
**Step:** Row 2 of $C$ is $(3, 1, 5)$: $9 - 1 + 5 = 13$ and $0 + 2 + 5 = 7$.

---

:: id=multiply-matrices-13 kp=multiply-matrices d=3 section=multiply-matrices-sec1
? **From Algebra Exercise Sheet "Linear Algebra" #8(f).** Let

$$A = \begin{bmatrix} 3 & 0 \\ -1 & 2 \\ 1 & 1 \end{bmatrix}, \qquad B = \begin{bmatrix} 4 & -1 \\ 0 & 2 \end{bmatrix}, \qquad C = \begin{bmatrix} 1 & 4 & 2 \\ 3 & 1 & 5 \end{bmatrix}.$$

Find $(C^T B)A^T$.

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} 12 & 6 & 9 \\ 48 & -20 & 14 \\ 24 & 8 & 16 \end{pmatrix}

**Solution:**
**Step:** We do the bracket first, and we check sizes as we go. $C^T$ is $3 \times 2$ and $B$ is $2 \times 2$, so $C^T B$ is defined and is $3 \times 2$. Then $A^T$ is $2 \times 3$, so $(C^T B)A^T$ is $(3 \times 2)(2 \times 3)$, a $3 \times 3$ matrix.
**Step:** $C^T = \begin{bmatrix} 1 & 3 \\ 4 & 1 \\ 2 & 5 \end{bmatrix}$. Its rows dotted with the columns $(4, 0)$ and $(-1, 2)$ of $B$ give row 1: $4$ and $5$; row 2: $16$ and $-2$; row 3: $8$ and $8$. So
$$C^T B = \begin{bmatrix} 4 & 5 \\ 16 & -2 \\ 8 & 8 \end{bmatrix}.$$
**Step:** $A^T = \begin{bmatrix} 3 & -1 & 1 \\ 0 & 2 & 1 \end{bmatrix}$, with columns $(3, 0)$, $(-1, 2)$ and $(1, 1)$. Row 1 of $C^T B$ is $(4, 5)$: $12$, $-4 + 10 = 6$ and $4 + 5 = 9$.
**Step:** Row 2 is $(16, -2)$: $48$, $-16 - 4 = -20$ and $16 - 2 = 14$. Row 3 is $(8, 8)$: $24$, $-8 + 16 = 8$ and $8 + 8 = 16$.

---

:: id=multiply-matrices-14 kp=multiply-matrices d=3 section=multiply-matrices-sec1
? **From Algebra Exercise Sheet "Linear Algebra" #8(f).** Let

$$A = \begin{bmatrix} 3 & 0 \\ -1 & 2 \\ 1 & 1 \end{bmatrix}, \qquad B = \begin{bmatrix} 4 & -1 \\ 0 & 2 \end{bmatrix}, \qquad C = \begin{bmatrix} 1 & 4 & 2 \\ 3 & 1 & 5 \end{bmatrix}.$$

Find the trace of $(C^T B)A^T$, that is, the sum of its diagonal entries.

**Answer:** 8

**Solution:**
**Step:** The trace is defined for a square matrix: it is the sum of the entries on the main diagonal. $C^T B$ is $3 \times 2$ and $A^T$ is $2 \times 3$, so the product $(C^T B)A^T$ is $3 \times 3$ and has a trace.
**Step:** We need $C^T B = \begin{bmatrix} 4 & 5 \\ 16 & -2 \\ 8 & 8 \end{bmatrix}$ (rows of $C^T$ dotted with the columns of $B$) and $A^T = \begin{bmatrix} 3 & -1 & 1 \\ 0 & 2 & 1 \end{bmatrix}$.
**Step:** Only the diagonal entries of the product are needed. Entry $(1,1)$ is row 1 of $C^T B$ with column 1 of $A^T$: $4 \cdot 3 + 5 \cdot 0 = 12$. Entry $(2,2)$ is $(16, -2) \cdot (-1, 2) = -16 - 4 = -20$. Entry $(3,3)$ is $(8, 8) \cdot (1, 1) = 16$.
**Step:** The trace is $12 + (-20) + 16 = 8$. We skipped the six off-diagonal entries, which is allowed because the trace never uses them.

---

:: id=multiply-matrices-15 kp=multiply-matrices d=3 section=multiply-matrices-sec2
? **From Algebra Exercise Sheet "Linear Algebra" #8(g).** Let

$$D = \begin{bmatrix} 1 & 5 & 2 \\ -1 & 0 & 1 \\ 3 & 2 & 4 \end{bmatrix}.$$

Find the trace of $DD^T$.

**Answer:** 61

**Solution:**
**Step:** $D$ is $3 \times 3$, so $D^T$ is $3 \times 3$ and $DD^T$ is a $3 \times 3$ matrix. Its trace is the sum of its diagonal entries $c_{11}$, $c_{22}$ and $c_{33}$.
**Step:** Entry $c_{ii}$ is (row $i$ of $D$) $\cdot$ (column $i$ of $D^T$). But column $i$ of $D^T$ is row $i$ of $D$, so $c_{ii}$ is row $i$ of $D$ dotted with itself, which is the sum of the squares of its entries.
**Step:** Row 1: $1^2 + 5^2 + 2^2 = 30$. Row 2: $(-1)^2 + 0^2 + 1^2 = 2$. Row 3: $3^2 + 2^2 + 4^2 = 29$.
**Step:** The trace is $30 + 2 + 29 = 61$. Check: this equals the sum of the squares of all nine entries of $D$, $1 + 25 + 4 + 1 + 0 + 1 + 9 + 4 + 16 = 61$. We never had to compute the off-diagonal entries.

---

:: id=multiply-matrices-16 kp=multiply-matrices d=4 section=multiply-matrices-sec1
? **From Algebra Exercise Sheet "Linear Algebra" #8(h).** Let

$$D = \begin{bmatrix} 1 & 5 & 2 \\ -1 & 0 & 1 \\ 3 & 2 & 4 \end{bmatrix}, \qquad E = \begin{bmatrix} 6 & 1 & 3 \\ -1 & 1 & 2 \\ 4 & 1 & 3 \end{bmatrix}.$$

Find $D^T E^T - (ED)^T$.

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} 0 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}

**Solution:**
**Step:** The rule for the transpose of a product is $(XY)^T = Y^T X^T$: the order of the factors reverses. Applied to $X = E$ and $Y = D$, it says $(ED)^T = D^T E^T$.
**Step:** So the expression is $D^T E^T - D^T E^T$, a matrix minus itself, and every entry is $0$. The answer is the $3 \times 3$ zero matrix.
**Step:** To see that the rule is believable, check one entry. Entry $(1,1)$ of $D^T E^T$ is (row 1 of $D^T$) $\cdot$ (column 1 of $E^T$) $= (1, -1, 3) \cdot (6, 1, 3) = 6 - 1 + 9 = 14$. Entry $(1,1)$ of $(ED)^T$ is entry $(1,1)$ of $ED$, which is (row 1 of $E$) $\cdot$ (column 1 of $D$) $= (6, 1, 3) \cdot (1, -1, 3) = 14$. They agree.
**Step:** The trap is the order. $E^T D^T$ is not in general equal to $(ED)^T$, so be careful to reverse the factors.

---

:: id=multiply-matrices-17 kp=multiply-matrices d=2 section=multiply-matrices-sec1
? **From Algebra Exercise Sheet "Linear Algebra" #9.** Let $A$ and $B$ be the $2 \times 2$ matrices with entries $a_{ij} = i + j$ and $b_{ij} = (-1)^{i+j}$. Find $AB$.

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} -1 & 1 \\ -1 & 1 \end{pmatrix}

**Solution:**
**Step:** First write both matrices from their formulas. For $A$: $a_{11} = 2$, $a_{12} = 3$, $a_{21} = 3$, $a_{22} = 4$. For $B$: $b_{11} = (-1)^2 = 1$, $b_{12} = (-1)^3 = -1$, $b_{21} = -1$ and $b_{22} = 1$. So $A = \begin{bmatrix} 2 & 3 \\ 3 & 4 \end{bmatrix}$ and $B = \begin{bmatrix} 1 & -1 \\ -1 & 1 \end{bmatrix}$.
**Step:** Row 1 of $A$ is $(2, 3)$. With column 1 of $B$, $(1, -1)$, it gives $2 - 3 = -1$. With column 2, $(-1, 1)$, it gives $-2 + 3 = 1$.
**Step:** Row 2 of $A$ is $(3, 4)$. It gives $3 - 4 = -1$ and $-3 + 4 = 1$.

---

:: id=multiply-matrices-18 kp=multiply-matrices d=2 section=multiply-matrices-sec1
? **From Algebra Exercise Sheet "Linear Algebra" #9.** Let $A$ and $B$ be the $2 \times 2$ matrices with entries $a_{ij} = i + j$ and $b_{ij} = (-1)^{i+j}$. Find $BA$.

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} -1 & -1 \\ 1 & 1 \end{pmatrix}

**Solution:**
**Step:** The matrices are $A = \begin{bmatrix} 2 & 3 \\ 3 & 4 \end{bmatrix}$ and $B = \begin{bmatrix} 1 & -1 \\ -1 & 1 \end{bmatrix}$. This time $B$ is the left factor, so we dot the rows of $B$ with the columns of $A$.
**Step:** Row 1 of $B$ is $(1, -1)$. With column 1 of $A$, $(2, 3)$, it gives $2 - 3 = -1$. With column 2, $(3, 4)$, it gives $3 - 4 = -1$.
**Step:** Row 2 of $B$ is $(-1, 1)$. It gives $-2 + 3 = 1$ and $-3 + 4 = 1$.

---

:: id=multiply-matrices-19 kp=multiply-matrices d=3 section=multiply-matrices-sec1
? **From Algebra Exercise Sheet "Linear Algebra" #9.** Let $A = \begin{bmatrix} 2 & 3 \\ 3 & 4 \end{bmatrix}$ and $B = \begin{bmatrix} 1 & -1 \\ -1 & 1 \end{bmatrix}$. Is multiplication of these matrices commutative, that is, is $AB = BA$?

1. Yes, because both are $2 \times 2$ matrices
2. Yes, because $A$ and $B$ are both symmetric
3. No, because $AB$ is defined but $BA$ is not
4. No, because $AB$ and $BA$ are different matrices
5. Yes, because $AB$ and $BA$ have the same entries

**Correct:** 4

**Solution:**
**Step:** Two matrices commute when $AB = BA$. Both products are defined here, because both matrices are $2 \times 2$, so the only way to decide is to compute them and compare.
**Step:** $AB$ has rows $(2 \cdot 1 + 3 \cdot (-1), \ 2 \cdot (-1) + 3 \cdot 1) = (-1, 1)$ and $(3 - 4, -3 + 4) = (-1, 1)$, so $AB = \begin{bmatrix} -1 & 1 \\ -1 & 1 \end{bmatrix}$. $BA$ has rows $(2 - 3, 3 - 4) = (-1, -1)$ and $(-2 + 3, -3 + 4) = (1, 1)$, so $BA = \begin{bmatrix} -1 & -1 \\ 1 & 1 \end{bmatrix}$.
**Step:** The matrices differ (the entry in row 1, column 2 is $1$ in $AB$ and $-1$ in $BA$), so they do not commute. Option 4 is right.
**Step:** Why the others fail: being the same size (option 1) only makes both products defined, and being symmetric (option 2) does not force $AB = BA$. Option 3 is false because both products exist. Option 5 is false because the entries are not the same: $BA$ is the transpose of $AB$ here, which is a different arrangement.

---

:: id=multiply-matrices-20 kp=multiply-matrices d=3 section=multiply-matrices-sec1
? **From Algebra Practice Test WS19/20 Q1(b).** Let

$$A = \begin{bmatrix} 1 & 2 & -1 \\ 2 & 3 & 0 \\ -1 & 3 & 2 \end{bmatrix}, \quad B = \begin{bmatrix} 1 & 0 \\ 1 & -1 \\ 2 & 1 \end{bmatrix}, \quad C = \begin{bmatrix} -1 & 2 & 0 \\ 1 & 0 & -3 \end{bmatrix}.$$

Find $AB + 2C^T$.

Enter a $3 \times 2$ matrix.

**Answer:** \begin{pmatrix} -1 & -1 \\ 9 & -3 \\ 6 & -7 \end{pmatrix}

**Solution:**
**Step:** A sum needs both terms to have the same size, so we find the size of each term. $AB$ is $(3 \times 3)(3 \times 2)$, so it is $3 \times 2$. $C$ is $2 \times 3$, so $C^T$ is $3 \times 2$, and so is $2C^T$. The sum is defined.
**Step:** Compute $AB$. The columns of $B$ are $(1, 1, 2)$ and $(0, -1, 1)$. Row 1 of $A$, $(1, 2, -1)$, gives $1 + 2 - 2 = 1$ and $0 - 2 - 1 = -3$. Row 2, $(2, 3, 0)$, gives $2 + 3 = 5$ and $-3$. Row 3, $(-1, 3, 2)$, gives $-1 + 3 + 4 = 6$ and $-3 + 2 = -1$.
**Step:** Now $C^T = \begin{bmatrix} -1 & 1 \\ 2 & 0 \\ 0 & -3 \end{bmatrix}$, so $2C^T = \begin{bmatrix} -2 & 2 \\ 4 & 0 \\ 0 & -6 \end{bmatrix}$.
**Step:** Add entry by entry:
$$AB + 2C^T = \begin{bmatrix} 1 & -3 \\ 5 & -3 \\ 6 & -1 \end{bmatrix} + \begin{bmatrix} -2 & 2 \\ 4 & 0 \\ 0 & -6 \end{bmatrix} = \begin{bmatrix} -1 & -1 \\ 9 & -3 \\ 6 & -7 \end{bmatrix}.$$

---

:: id=multiply-matrices-21 kp=multiply-matrices d=2 section=multiply-matrices-sec1
? **From Algebra Final Exam WS22/23 Q2(a).** Let

$$P = \begin{bmatrix} -1 & 2 & -3 \\ 4 & -5 & 6 \end{bmatrix}, \qquad Q = \begin{bmatrix} 6 & -5 \\ 4 & -3 \\ 2 & -1 \end{bmatrix}.$$

Find $PQ$.

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} -4 & 2 \\ 16 & -11 \end{pmatrix}

**Solution:**
**Step:** $P$ is $2 \times 3$ and $Q$ is $3 \times 2$. The inner numbers match, so $PQ$ is defined, and it is $2 \times 2$. The columns of $Q$ are $(6, 4, 2)$ and $(-5, -3, -1)$.
**Step:** Row 1 of $P$ is $(-1, 2, -3)$. With column 1: $-6 + 8 - 6 = -4$. With column 2: $5 - 6 + 3 = 2$.
**Step:** Row 2 of $P$ is $(4, -5, 6)$. With column 1: $24 - 20 + 12 = 16$. With column 2: $-20 + 15 - 6 = -11$.

---

:: id=multiply-matrices-22 kp=multiply-matrices d=2 section=multiply-matrices-sec2
? Let $Z = XY$. What is the value of $z_{42}$, where

$$X = \begin{bmatrix} 2 & 1 & -3 \\ 0 & 4 & 2 \\ -1 & 5 & 3 \\ 3 & -2 & 6 \end{bmatrix}, \qquad Y = \begin{bmatrix} 1 & 2 & -1 \\ 3 & 0 & 4 \\ -2 & 5 & 1 \end{bmatrix}?$$

**Answer:** 36

**Solution:**
**Step:** The entry $z_{42}$ is in row $4$ and column $2$ of $Z$, so we need only row $4$ of $X$ and column $2$ of $Y$. The sizes $4 \times 3$ and $3 \times 3$ confirm that both have 3 entries.
**Step:** Row 4 of $X$ is $(3, -2, 6)$, and column 2 of $Y$ is $(2, 0, 5)$.
**Step:** $z_{42} = 3 \cdot 2 + (-2) \cdot 0 + 6 \cdot 5 = 6 + 0 + 30 = 36$. The first index is the row of $X$ and the second index is the column of $Y$; swapping them would pick the wrong pair.

---

:: id=multiply-matrices-23 kp=multiply-matrices d=1 section=multiply-matrices-sec2
? Let $C = AB$. What is the value of $c_{13}$, where

$$A = \begin{bmatrix} 1 & -3 \\ 2 & 5 \\ -4 & 0 \end{bmatrix}, \qquad B = \begin{bmatrix} 0 & 2 & -1 & 3 \\ 4 & 1 & 6 & -2 \end{bmatrix}?$$

**Answer:** -19

**Solution:**
**Step:** The entry $c_{13}$ lies in row $1$, column $3$ of $C$. It is (row 1 of $A$) $\cdot$ (column 3 of $B$), so we ignore everything else in $A$ and $B$.
**Step:** Row 1 of $A$ is $(1, -3)$ and column 3 of $B$ is $(-1, 6)$. Both have 2 entries, as the sizes $3 \times 2$ and $2 \times 4$ promise.
**Step:** $c_{13} = 1 \cdot (-1) + (-3) \cdot 6 = -1 - 18 = -19$.

---

:: id=multiply-matrices-24 kp=multiply-matrices d=4 section=multiply-matrices-sec1
? Find $AB$, where

$$A = \begin{bmatrix} 2 & -1 & 0 & 3 \\ 1 & 4 & -2 & 0 \\ -3 & 2 & 1 & 5 \end{bmatrix}, \qquad B = \begin{bmatrix} 1 & 0 & -2 \\ 3 & 1 & 4 \\ 0 & -1 & 2 \\ 2 & 5 & -1 \end{bmatrix}.$$

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} 5 & 14 & -11 \\ 13 & 6 & 10 \\ 13 & 26 & 11 \end{pmatrix}

**Solution:**
**Step:** $A$ is $3 \times 4$ and $B$ is $4 \times 3$, so $AB$ is defined and is $3 \times 3$. Each entry is a dot product of four pairs. The columns of $B$ are $(1, 3, 0, 2)$, $(0, 1, -1, 5)$ and $(-2, 4, 2, -1)$.
**Step:** Row 1 of $A$ is $(2, -1, 0, 3)$: $2 - 3 + 0 + 6 = 5$, then $0 - 1 + 0 + 15 = 14$, then $-4 - 4 + 0 - 3 = -11$.
**Step:** Row 2 is $(1, 4, -2, 0)$: $1 + 12 + 0 + 0 = 13$, then $0 + 4 + 2 + 0 = 6$, then $-2 + 16 - 4 + 0 = 10$.
**Step:** Row 3 is $(-3, 2, 1, 5)$: $-3 + 6 + 0 + 10 = 13$, then $0 + 2 - 1 + 25 = 26$, then $6 + 8 + 2 - 5 = 11$.
**Step:** Sanity check on one entry by another route: entry $(2, 2)$ uses row 2 of $A$ and column 2 of $B$ only, $(1, 4, -2, 0) \cdot (0, 1, -1, 5) = 6$, which matches.

---

:: id=multiply-matrices-25 kp=multiply-matrices d=1 section=multiply-matrices-sec3
? Find

$$\begin{bmatrix} -3 \\ 0 \\ 4 \\ 2 \end{bmatrix} \begin{bmatrix} 1 & -5 \end{bmatrix}.$$

Enter a $4 \times 2$ matrix.

**Answer:** \begin{pmatrix} -3 & 15 \\ 0 & 0 \\ 4 & -20 \\ 2 & -10 \end{pmatrix}

**Solution:**
**Step:** The sizes are $(4 \times 1)(1 \times 2)$. The inner numbers are both $1$, so the product is defined and is $4 \times 2$.
**Step:** Since the inner size is $1$, entry $(i, j)$ is just (entry $i$ of the column) $\cdot$ (entry $j$ of the row). The row is $(1, -5)$.
**Step:** So each row of the answer is the row $(1, -5)$ times the matching column entry: $-3$ gives $(-3, 15)$, $0$ gives $(0, 0)$, $4$ gives $(4, -20)$ and $2$ gives $(2, -10)$.

---

:: id=multiply-matrices-26 kp=multiply-matrices d=1 section=multiply-matrices-sec1
? Find

$$\begin{bmatrix} 1 & 2 \\ 3 & -1 \end{bmatrix} \begin{bmatrix} 0 & 4 \\ 5 & 2 \end{bmatrix}.$$

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} 10 & 8 \\ -5 & 10 \end{pmatrix}

**Solution:**
**Step:** Both matrices are $2 \times 2$, so the product is defined and is $2 \times 2$. Entry $(i, j)$ is row $i$ of the first matrix dotted with column $j$ of the second. The columns of the second matrix are $(0, 5)$ and $(4, 2)$.
**Step:** Row 1 is $(1, 2)$: $1 \cdot 0 + 2 \cdot 5 = 10$ and $1 \cdot 4 + 2 \cdot 2 = 8$.
**Step:** Row 2 is $(3, -1)$: $3 \cdot 0 + (-1) \cdot 5 = -5$ and $3 \cdot 4 + (-1) \cdot 2 = 10$.

---

:: id=multiply-matrices-27 kp=multiply-matrices d=1 section=multiply-matrices-sec3
? Find

$$\begin{bmatrix} 2 \\ -1 \end{bmatrix} \begin{bmatrix} 3 & 1 & -4 \end{bmatrix}.$$

Enter a $2 \times 3$ matrix.

**Answer:** \begin{pmatrix} 6 & 2 & -8 \\ -3 & -1 & 4 \end{pmatrix}

**Solution:**
**Step:** The sizes are $(2 \times 1)(1 \times 3)$, so the product is defined and is $2 \times 3$. With inner size $1$, each entry is one product: (entry $i$ of the column) $\cdot$ (entry $j$ of the row).
**Step:** Row 1 uses the column entry $2$: $(2 \cdot 3, 2 \cdot 1, 2 \cdot (-4)) = (6, 2, -8)$.
**Step:** Row 2 uses the column entry $-1$: $((-1) \cdot 3, (-1) \cdot 1, (-1)(-4)) = (-3, -1, 4)$.

---

:: id=multiply-matrices-28 kp=multiply-matrices d=2 section=multiply-matrices-sec3
? Find

$$\begin{bmatrix} 4 & -2 & 1 \end{bmatrix} \begin{bmatrix} 3 \\ 0 \\ 5 \end{bmatrix}.$$

Enter the single entry of the result.

**Answer:** 17

**Solution:**
**Step:** The sizes are $(1 \times 3)(3 \times 1)$. The inner numbers match, so the product is defined, and the outer numbers say it is $1 \times 1$: a single number.
**Step:** That number is the dot product of the row with the column.
**Step:** $4 \cdot 3 + (-2) \cdot 0 + 1 \cdot 5 = 12 + 0 + 5 = 17$. The zero in the column removes the middle term, but we still write it so that no pair is skipped by accident.

---

:: id=multiply-matrices-29 kp=multiply-matrices d=4 section=multiply-matrices-sec1
? Find $AB$, where

$$A = \begin{bmatrix} 1 & -2 & 3 \\ 0 & 4 & -1 \\ 5 & 2 & -3 \end{bmatrix}, \qquad B = \begin{bmatrix} 2 & 0 & -1 \\ -3 & 1 & 4 \\ 1 & -2 & 2 \end{bmatrix}.$$

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} 11 & -8 & -3 \\ -13 & 6 & 14 \\ 1 & 8 & -3 \end{pmatrix}

**Solution:**
**Step:** Both matrices are $3 \times 3$, so $AB$ is defined and is $3 \times 3$: nine dot products, each with three terms. The columns of $B$ are $(2, -3, 1)$, $(0, 1, -2)$ and $(-1, 4, 2)$.
**Step:** Row 1 of $A$ is $(1, -2, 3)$: $2 + 6 + 3 = 11$, then $0 - 2 - 6 = -8$, then $-1 - 8 + 6 = -3$.
**Step:** Row 2 is $(0, 4, -1)$: $0 - 12 - 1 = -13$, then $0 + 4 + 2 = 6$, then $0 + 16 - 2 = 14$.
**Step:** Row 3 is $(5, 2, -3)$: $10 - 6 - 3 = 1$, then $0 + 2 + 6 = 8$, then $-5 + 8 - 6 = -3$.
**Step:** Signs are the main trap in a product like this. Rewriting each term as a product in brackets, such as $(-2)(-3) = +6$, before adding keeps them straight.

---

:: id=multiply-matrices-30 kp=multiply-matrices d=5 section=multiply-matrices-sec2
? Let $C = AB$. What is the value of $c_{43}$, where

$$A = \begin{bmatrix} 3 & -1 & 2 & 0 & 4 \\ 1 & 2 & -3 & 5 & -2 \\ 0 & 6 & 1 & -1 & 3 \\ -2 & 4 & 5 & 2 & 1 \end{bmatrix}, \qquad B = \begin{bmatrix} 1 & 0 & 2 \\ 3 & -1 & 1 \\ 2 & 4 & 0 \\ -2 & 1 & 5 \\ 0 & 3 & -1 \end{bmatrix}?$$

**Answer:** 9

**Solution:**
**Step:** $A$ is $4 \times 5$ and $B$ is $5 \times 3$, so $C$ is $4 \times 3$ and the entry $c_{43}$ exists. Computing all twelve entries would be a lot of work, but the formula $c_{ij} = (\text{row } i \text{ of } A) \cdot (\text{column } j \text{ of } B)$ lets us find $c_{43}$ on its own.
**Step:** The first index $4$ picks row 4 of $A$, which is $(-2, 4, 5, 2, 1)$.
**Step:** The second index $3$ picks column 3 of $B$, which is $(2, 1, 0, 5, -1)$.
**Step:** Both lists have 5 entries, so we pair them up: $(-2) \cdot 2 + 4 \cdot 1 + 5 \cdot 0 + 2 \cdot 5 + 1 \cdot (-1) = -4 + 4 + 0 + 10 - 1$.
**Step:** The sum is $9$. A common slip is to use column 4 and row 3 (the indices swapped), but $B$ has only 3 columns, so "column 4" would not even exist: that is a quick way to catch it.

---

:: id=multiply-matrices-31 kp=multiply-matrices d=2 section=multiply-matrices-sec3
? Let $P = \begin{bmatrix} 3 & -1 & 2 \end{bmatrix}$ and $Q = \begin{bmatrix} 4 \\ 0 \end{bmatrix}$. Find $PQ$.

1. $\begin{bmatrix} 12 \end{bmatrix}$
2. $\begin{bmatrix} 12 & -4 & 8 \\ 0 & 0 & 0 \end{bmatrix}$
3. Undefined
4. $\begin{bmatrix} 12 \\ 0 \end{bmatrix}$
5. $\begin{bmatrix} 12 & 0 \\ -4 & 0 \\ 8 & 0 \end{bmatrix}$

**Correct:** 3

**Solution:**
**Step:** Before multiplying anything, we compare sizes. $P$ is $1 \times 3$ and $Q$ is $2 \times 1$, so $PQ$ has sizes $(1 \times 3)(2 \times 1)$ and the inner numbers are $3$ and $2$.
**Step:** They differ. The one row of $P$ has 3 entries but the one column of $Q$ has only 2, so the dot product has no pairing, and $PQ$ is **undefined**.
**Step:** Each of the other options is what a student gets by multiplying anyway. Option 2 is actually the product $QP$ in the other order, which is defined because $(2 \times 1)(1 \times 3)$ has matching inner numbers. The order of the factors matters.


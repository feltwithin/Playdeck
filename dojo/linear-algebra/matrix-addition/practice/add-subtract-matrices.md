:: id=add-subtract-matrices-01 kp=add-subtract-matrices d=1 section=add-subtract-matrices-sec1
? Calculate $A + B$, where

$$A = \begin{bmatrix} 3 & -2 \\ 5 & 0 \end{bmatrix}, \qquad B = \begin{bmatrix} -6 & 4 \\ 1 & 7 \end{bmatrix}.$$

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} -3 & 2 \\ 6 & 7 \end{pmatrix}

**Solution:**
**Step:** Two matrices of the same size are added by adding the entries in matching positions: $(A + B)_{ij} = a_{ij} + b_{ij}$. Both $A$ and $B$ are $2 \times 2$, so the sum is defined and is also $2 \times 2$.
**Step:** Top row: $3 + (-6) = -3$ and $-2 + 4 = 2$. Each answer goes in the position the two entries came from.
**Step:** Bottom row: $5 + 1 = 6$ and $0 + 7 = 7$. The sum is the matrix with rows $[-3,\ 2]$ and $[6,\ 7]$.

---

:: id=add-subtract-matrices-02 kp=add-subtract-matrices d=1 section=add-subtract-matrices-sec1
? Calculate $P + Q$, where

$$P = \begin{bmatrix} 8 & 1 \\ -3 & 2 \end{bmatrix}, \qquad Q = \begin{bmatrix} -5 & 6 \\ 4 & -9 \end{bmatrix}.$$

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} 3 & 7 \\ 1 & -7 \end{pmatrix}

**Solution:**
**Step:** To add matrices we add the entries in the same position: $(P + Q)_{ij} = p_{ij} + q_{ij}$. Both matrices are $2 \times 2$, so the rule applies and the answer is $2 \times 2$.
**Step:** Top row: $8 + (-5) = 3$ and $1 + 6 = 7$. Adding a negative number is the same as subtracting its size.
**Step:** Bottom row: $-3 + 4 = 1$ and $2 + (-9) = -7$. The sum has rows $[3,\ 7]$ and $[1,\ -7]$.

---

:: id=add-subtract-matrices-03 kp=add-subtract-matrices d=1 section=add-subtract-matrices-sec2
? Calculate $A + B$, where

$$A = \begin{bmatrix} 4 & -7 \\ 0 & 9 \\ -3 & 5 \end{bmatrix}, \qquad B = \begin{bmatrix} 2 & 3 \\ -6 & -1 \\ 8 & -5 \end{bmatrix}.$$

Enter a $3 \times 2$ matrix.

**Answer:** \begin{pmatrix} 6 & -4 \\ -6 & 8 \\ 5 & 0 \end{pmatrix}

**Solution:**
**Step:** The sum of two matrices exists only when their sizes are equal, and then it is found entry by entry: $(A + B)_{ij} = a_{ij} + b_{ij}$. Both matrices here have 3 rows and 2 columns, so the sum exists and is $3 \times 2$.
**Step:** Row 1: $4 + 2 = 6$ and $-7 + 3 = -4$. Row 2: $0 + (-6) = -6$ and $9 + (-1) = 8$.
**Step:** Row 3: $-3 + 8 = 5$ and $5 + (-5) = 0$. Putting the three rows together gives a $3 \times 2$ matrix, the same size as $A$ and $B$.

---

:: id=add-subtract-matrices-04 kp=add-subtract-matrices d=2 section=add-subtract-matrices-sec2
? Calculate $X + Y$, where

$$X = \begin{bmatrix} 3 & -1 & 0 & 6 \\ 2 & 5 & -4 & 1 \end{bmatrix}, \qquad Y = \begin{bmatrix} -3 & 4 & 2 & -6 \\ -1 & 0 & 5 & 2 \end{bmatrix}.$$

Enter a $2 \times 4$ matrix.

**Answer:** \begin{pmatrix} 0 & 3 & 2 & 0 \\ 1 & 5 & 1 & 3 \end{pmatrix}

**Solution:**
**Step:** Matrices are added entry by entry, provided the sizes are equal: $(X + Y)_{ij} = x_{ij} + y_{ij}$. Both $X$ and $Y$ have 2 rows and 4 columns, so $X + Y$ is defined and is $2 \times 4$. A wide matrix adds just like a square one.
**Step:** Top row, left to right: $3 + (-3) = 0$, $-1 + 4 = 3$, $0 + 2 = 2$ and $6 + (-6) = 0$.
**Step:** Bottom row, left to right: $2 + (-1) = 1$, $5 + 0 = 5$, $-4 + 5 = 1$ and $1 + 2 = 3$.
**Step:** Work in one row at a time and check that the answer has 4 entries in each of its 2 rows, so no position has been skipped.

---

:: id=add-subtract-matrices-05 kp=add-subtract-matrices d=1 section=add-subtract-matrices-sec3
? Calculate $A - B$, where

$$A = \begin{bmatrix} 9 & -3 & 4 \\ 0 & 6 & -2 \end{bmatrix}, \qquad B = \begin{bmatrix} 2 & 5 & -1 \\ 7 & -4 & 3 \end{bmatrix}.$$

Enter a $2 \times 3$ matrix.

**Answer:** \begin{pmatrix} 7 & -8 & 5 \\ -7 & 10 & -5 \end{pmatrix}

**Solution:**
**Step:** Subtraction works like addition: if $A$ and $B$ have the same size then $(A - B)_{ij} = a_{ij} - b_{ij}$. Both here are $2 \times 3$, so $A - B$ is defined and is $2 \times 3$. The order matters: each entry of $B$ is taken away from the matching entry of $A$.
**Step:** Top row: $9 - 2 = 7$, then $-3 - 5 = -8$, then $4 - (-1) = 5$.
**Step:** Bottom row: $0 - 7 = -7$, then $6 - (-4) = 10$, then $-2 - 3 = -5$. Subtracting the negative entries $-1$ and $-4$ turned into additions.

---

:: id=add-subtract-matrices-06 kp=add-subtract-matrices d=2 section=add-subtract-matrices-sec3
? Calculate $P - Q$, where

$$P = \begin{bmatrix} 1 & -2 \\ 0 & 4 \\ 5 & -3 \end{bmatrix}, \qquad Q = \begin{bmatrix} -3 & 2 \\ 6 & 1 \\ -2 & -5 \end{bmatrix}.$$

Enter a $3 \times 2$ matrix.

**Answer:** \begin{pmatrix} 4 & -4 \\ -6 & 3 \\ 7 & 2 \end{pmatrix}

**Solution:**
**Step:** The difference of two matrices of equal size is $(P - Q)_{ij} = p_{ij} - q_{ij}$. $P$ and $Q$ are both $3 \times 2$, so the difference is defined and is $3 \times 2$.
**Step:** Row 1: $1 - (-3) = 4$ and $-2 - 2 = -4$. Row 2: $0 - 6 = -6$ and $4 - 1 = 3$.
**Step:** Row 3: $5 - (-2) = 7$ and $-3 - (-5) = 2$. Each time the entry of $Q$ is negative, the subtraction becomes an addition, which is where most sign slips happen.

---

:: id=add-subtract-matrices-07 kp=add-subtract-matrices d=3 section=add-subtract-matrices-sec2
? **From Algebra Exercise Sheet "Linear Algebra" #8(a).** Let

$$B = \begin{bmatrix} 4 & -1 \\ 0 & 2 \end{bmatrix}, \qquad C = \begin{bmatrix} 1 & 4 & 2 \\ 3 & 1 & 5 \end{bmatrix}.$$

What is $2B - C$?

1. a $2 \times 2$ matrix
2. a $2 \times 3$ matrix
3. a $2 \times 2$ matrix, found by ignoring the last column of $C$
4. a $3 \times 2$ matrix
5. not defined

**Correct:** 5

**Solution:**
**Step:** A sum or difference of matrices exists only when both matrices have the same size. So the first thing to do is compare the sizes of the two matrices in the expression.
**Step:** Multiplying $B$ by the number $2$ multiplies every entry but adds no rows or columns, so $2B$ is still $2 \times 2$. The matrix $C$ has 2 rows and 3 columns, so it is $2 \times 3$.
**Step:** The sizes $2 \times 2$ and $2 \times 3$ differ. The entries of the third column of $C$ have no partner in $2B$, so we cannot subtract entry by entry. The expression $2B - C$ is **not defined**.
**Step:** Option 3 is tempting but invents a rule: we never drop columns to make matrices fit. Options 1, 2 and 4 name a size, but a matrix that does not exist has no size.

---

:: id=add-subtract-matrices-08 kp=add-subtract-matrices d=3 section=add-subtract-matrices-sec2
? **From Algebra Exercise Sheet "Matrices" #2.** Consider

$$\begin{bmatrix} 1 & 0 \\ 2 & 1 \\ 2 & 3 \end{bmatrix} + 3\begin{bmatrix} 1 & 1 \\ 2 & 5 \end{bmatrix}.$$

What can be said about this sum?

1. it is a $3 \times 2$ matrix
2. it is a $2 \times 2$ matrix
3. it is a $3 \times 2$ matrix, with the last row of the first matrix kept unchanged
4. it is not defined
5. it is a $5 \times 2$ matrix

**Correct:** 4

**Solution:**
**Step:** Two matrices can be added only if they have the same number of rows and the same number of columns. We compare the sizes first, before doing any arithmetic.
**Step:** The first matrix has 3 rows and 2 columns, so it is $3 \times 2$. The second has 2 rows and 2 columns, and multiplying it by $3$ does not change that, so $3\begin{bmatrix} 1 & 1 \\ 2 & 5 \end{bmatrix}$ is $2 \times 2$.
**Step:** The sizes $3 \times 2$ and $2 \times 2$ differ: the third row of the first matrix has no partner row in the second. So the sum is **not defined**.
**Step:** Option 3 pretends that we may leave a row alone, and option 5 pretends that matrices are stacked. Neither is how addition is defined; entries are added in matching positions or not at all.

---

:: id=add-subtract-matrices-09 kp=add-subtract-matrices d=3 section=add-subtract-matrices-sec2
? The matrices $A$ and $C$ are $2 \times 3$, and the matrices $B$ and $D$ are $3 \times 2$. Which of these expressions is defined?

1. $A + B$
2. $A - D$
3. $C + D$
4. $B + A$
5. $A - C$

**Correct:** 5

**Solution:**
**Step:** A sum or difference of two matrices is defined exactly when the two sizes are equal. So we write the size next to each letter, rows first: $A$ and $C$ are $2 \times 3$, and $B$ and $D$ are $3 \times 2$.
**Step:** Option 1 pairs $A\ (2 \times 3)$ with $B\ (3 \times 2)$, which differ. Option 2 pairs $A\ (2 \times 3)$ with $D\ (3 \times 2)$, which differ. Option 3 pairs $C\ (2 \times 3)$ with $D\ (3 \times 2)$, which differ.
**Step:** Option 4, $B + A$, is the same pair as option 1 in the other order, and the order does not change the sizes, so it is not defined either.
**Step:** Option 5 pairs $A\ (2 \times 3)$ with $C\ (2 \times 3)$. The sizes are equal, so $A - C$ is the only defined expression, and it is $2 \times 3$.

---

:: id=add-subtract-matrices-10 kp=add-subtract-matrices d=4 section=add-subtract-matrices-sec3
? Calculate $A + B - C$, where

$$A = \begin{bmatrix} 2 & -1 & 4 \\ 0 & 3 & -5 \end{bmatrix}, \quad B = \begin{bmatrix} 1 & 6 & -2 \\ -4 & 0 & 3 \end{bmatrix}, \quad C = \begin{bmatrix} 5 & 2 & -1 \\ 1 & -3 & 2 \end{bmatrix}.$$

Enter a $2 \times 3$ matrix.

**Answer:** \begin{pmatrix} -2 & 3 & 3 \\ -5 & 6 & -4 \end{pmatrix}

**Solution:**
**Step:** Addition and subtraction of matrices act entry by entry, so an expression with three matrices of the same size is worked out position by position: $(A + B - C)_{ij} = a_{ij} + b_{ij} - c_{ij}$. All three matrices are $2 \times 3$, so the result is defined and is $2 \times 3$.
**Step:** One way is to work on one entry at a time. Top row: $2 + 1 - 5 = -2$, then $-1 + 6 - 2 = 3$, then $4 + (-2) - (-1) = 3$.
**Step:** Bottom row: $0 + (-4) - 1 = -5$, then $3 + 0 - (-3) = 6$, then $-5 + 3 - 2 = -4$. Take care with the entries of $C$: it is being subtracted, so a negative entry of $C$ is added.
**Step:** Check by doing it in two stages. $A + B$ has rows $[3, 5, 2]$ and $[-4, 3, -2]$. Subtracting $C$ gives $[3-5,\ 5-2,\ 2+1] = [-2, 3, 3]$ and $[-4-1,\ 3+3,\ -2-2] = [-5, 6, -4]$, the same answer.

---

:: id=add-subtract-matrices-11 kp=add-subtract-matrices d=4 section=add-subtract-matrices-sec3
? Calculate $A - B$, where

$$A = \begin{bmatrix} \tfrac12 & -\tfrac34 \\ \tfrac23 & 1 \end{bmatrix}, \qquad B = \begin{bmatrix} \tfrac14 & \tfrac54 \\ \tfrac13 & -2 \end{bmatrix}.$$

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} \frac{1}{4} & -2 \\ \frac{1}{3} & 3 \end{pmatrix}

**Solution:**
**Step:** The difference of two matrices of the same size is found entry by entry: $(A - B)_{ij} = a_{ij} - b_{ij}$. Both are $2 \times 2$, so $A - B$ is defined. The entries are fractions, so each subtraction needs a common denominator.
**Step:** Top row. First entry: $\tfrac12 - \tfrac14 = \tfrac24 - \tfrac14 = \tfrac14$. Second entry: $-\tfrac34 - \tfrac54 = -\tfrac84 = -2$.
**Step:** Bottom row. First entry: $\tfrac23 - \tfrac13 = \tfrac13$ (the denominators already agree). Second entry: $1 - (-2) = 3$.
**Step:** Sanity check on one entry by adding back: the top-left of $B$ plus the top-left of $A - B$ should be that of $A$, and $\tfrac14 + \tfrac14 = \tfrac12$. It is.

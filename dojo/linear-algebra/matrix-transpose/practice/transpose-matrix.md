:: id=transpose-matrix-01 kp=transpose-matrix d=1 section=transpose-matrix-sec1
? Find $Y^T$, where

$$Y = \begin{bmatrix} 3 & -1 & 6 \\ 0 & 2 & 5 \\ -4 & 7 & 1 \end{bmatrix}.$$

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} 3 & 0 & -4 \\ -1 & 2 & 7 \\ 6 & 5 & 1 \end{pmatrix}

**Solution:**
**Step:** The transpose $Y^T$ has the columns of $Y$ as its rows: $(Y^T)_{ij} = y_{ji}$. Equivalently, each entry is reflected across the main diagonal, and the diagonal entries stay put.
**Step:** Column 1 of $Y$ is $3, 0, -4$, so row 1 of $Y^T$ is $[3\ \ 0\ \ -4]$. Column 2 is $-1, 2, 7$, so row 2 is $[-1\ \ 2\ \ 7]$. Column 3 is $6, 5, 1$, so row 3 is $[6\ \ 5\ \ 1]$.
**Step:** Check with the diagonal: $3$, $2$ and $1$ are in the same places in $Y$ and $Y^T$. A different diagonal would show that a row was copied as it is instead of turned into a column.

---

:: id=transpose-matrix-02 kp=transpose-matrix d=1 section=transpose-matrix-sec1
? Find $A^T$, where

$$A = \begin{bmatrix} 7 & -2 \\ 0 & 9 \end{bmatrix}.$$

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} 7 & 0 \\ -2 & 9 \end{pmatrix}

**Solution:**
**Step:** The transpose swaps rows and columns, $(A^T)_{ij} = a_{ji}$. For a $2 \times 2$ matrix that means the diagonal entries stay where they are and the two off-diagonal entries trade places.
**Step:** Column 1 of $A$ is $7, 0$, so row 1 of $A^T$ is $[7\ \ 0]$. Column 2 of $A$ is $-2, 9$, so row 2 of $A^T$ is $[-2\ \ 9]$.
**Step:** The answer has the same size as $A$, since a square matrix keeps its size under transposing.

---

:: id=transpose-matrix-03 kp=transpose-matrix d=2 section=transpose-matrix-sec1
? **From Algebra Exercise Sheet "Matrices" #5.** Find

$$\begin{bmatrix} 1 & 0 \\ 2 & 1 \\ 2 & 3 \end{bmatrix}^T.$$

Enter a $2 \times 3$ matrix.

**Answer:** \begin{pmatrix} 1 & 2 & 2 \\ 0 & 1 & 3 \end{pmatrix}

**Solution:**
**Step:** The transpose has the columns of the matrix as its rows. The matrix is $3 \times 2$, so the transpose is $2 \times 3$: its two rows are the two columns of the matrix.
**Step:** Column 1 is $1, 2, 2$, giving row 1 $[1\ \ 2\ \ 2]$. Column 2 is $0, 1, 3$, giving row 2 $[0\ \ 1\ \ 3]$.
**Step:** The size has swapped from $3 \times 2$ to $2 \times 3$, as it must.

---

:: id=transpose-matrix-04 kp=transpose-matrix d=2 section=transpose-matrix-sec1
? Find $X^T$, where

$$X = \begin{bmatrix} 5 & -1 & 0 & 3 \\ 2 & 4 & -6 & 8 \end{bmatrix}.$$

Enter a $4 \times 2$ matrix.

**Answer:** \begin{pmatrix} 5 & 2 \\ -1 & 4 \\ 0 & -6 \\ 3 & 8 \end{pmatrix}

**Solution:**
**Step:** The rows of $X^T$ are the columns of $X$, so $X^T$ has as many rows as $X$ has columns. $X$ is $2 \times 4$, so $X^T$ is $4 \times 2$.
**Step:** The four columns of $X$ are $(5, 2)$, $(-1, 4)$, $(0, -6)$ and $(3, 8)$. Written as rows, they are the four rows of $X^T$, in that order.
**Step:** Each row of $X^T$ has two entries, because each column of $X$ has two entries. The first row of $X$ now runs down the first column of the answer: $5, -1, 0, 3$.

---

:: id=transpose-matrix-05 kp=transpose-matrix d=1 section=transpose-matrix-sec2
? Find $A^T$, where $A = \begin{bmatrix} 7 & -3 & 0 & 2 \end{bmatrix}$.

Enter a $4 \times 1$ matrix.

**Answer:** \begin{pmatrix} 7 \\ -3 \\ 0 \\ 2 \end{pmatrix}

**Solution:**
**Step:** The transpose of a row vector is a column vector with the same entries in the same order. In general the rows of $A^T$ are the columns of $A$.
**Step:** $A$ has four columns, each with one entry, so $A^T$ has four rows with one entry each: $7$, then $-3$, then $0$, then $2$.
**Step:** Size check: $A$ is $1 \times 4$ and $A^T$ is $4 \times 1$. The entries are not changed at all, only their arrangement.

---

:: id=transpose-matrix-06 kp=transpose-matrix d=1 section=transpose-matrix-sec2
? Find $G^T$, where

$$G = \begin{bmatrix} -5 \\ 9 \\ 1 \end{bmatrix}.$$

Enter a $1 \times 3$ matrix.

**Answer:** \begin{pmatrix} -5 & 9 & 1 \end{pmatrix}

**Solution:**
**Step:** The transpose of a column vector is a row vector with the same entries in the same order, because the single column of $G$ becomes the single row of $G^T$.
**Step:** Reading down $G$ gives $-5, 9, 1$, so we write them along one row: $[-5\ \ 9\ \ 1]$.
**Step:** Size check: $G$ is $3 \times 1$ and $G^T$ is $1 \times 3$. Signs are not flipped by transposing.

---

:: id=transpose-matrix-07 kp=transpose-matrix d=1 section=transpose-matrix-sec3
? What are the dimensions of $X^T$, where

$$X = \begin{bmatrix} 1 & 2 & 0 \\ 3 & -1 & 4 \\ 0 & 5 & 2 \\ 6 & 1 & -3 \end{bmatrix}?$$

**Input:** rows $=$
**Answer:** 3
**Input:** columns $=$
**Answer:** 4

**Solution:**
**Step:** The size of a matrix is its number of rows by its number of columns, and transposing swaps the two numbers: an $m \times n$ matrix has an $n \times m$ transpose.
**Step:** $X$ has 4 rows and 3 columns, so it is $4 \times 3$.
**Step:** Swapping gives $3 \times 4$, so $X^T$ has 3 rows and 4 columns. The three columns of $X$ become its three rows, each of length four.

---

:: id=transpose-matrix-08 kp=transpose-matrix d=2 section=transpose-matrix-sec3
? What are the dimensions of $B^T$, where

$$B = \begin{bmatrix} 1 & 0 & 2 & -1 & 3 & 5 \\ 4 & 6 & -2 & 0 & 1 & 7 \end{bmatrix}?$$

**Input:** rows $=$
**Answer:** 6
**Input:** columns $=$
**Answer:** 2

**Solution:**
**Step:** If $B$ is $m \times n$, then $B^T$ is $n \times m$, because the rows of $B^T$ are the columns of $B$.
**Step:** Count carefully: $B$ has 2 rows and 6 columns, so it is $2 \times 6$.
**Step:** Swapping gives $6 \times 2$. So $B^T$ has 6 rows and 2 columns. We did not have to write $B^T$ out to know this.

---

:: id=transpose-matrix-09 kp=transpose-matrix d=4 section=transpose-matrix-sec4
? **From Algebra Exercise Sheet "Matrices" #10 (also "Linear Algebra" #14, and the Midterm WS23/24).** Find $a$, $b$ and $c$ so that the matrix

$$\begin{bmatrix} 2 & a - 2b + 2c & 2a + b + c \\ 3 & 5 & a + c \\ 0 & -2 & 0 \end{bmatrix}$$

is symmetric.

**Input:** $a =$
**Answer:** 11
**Input:** $b =$
**Answer:** -9
**Input:** $c =$
**Answer:** -13

**Solution:**
**Step:** A matrix is symmetric when it equals its transpose, so each entry equals its mirror image across the diagonal: $a_{ij} = a_{ji}$. The diagonal entries have no mirror partner other than themselves, so they give no condition. Only the three pairs above the diagonal matter.
**Step:** Pair the entries. Row 1, column 2 equals row 2, column 1, so $a - 2b + 2c = 3$. Row 1, column 3 equals row 3, column 1, so $2a + b + c = 0$. Row 2, column 3 equals row 3, column 2, so $a + c = -2$.
**Step:** Use $a + c = -2$ to remove $c = -2 - a$. The first equation becomes $a - 2b + 2(-2 - a) = 3$, which simplifies to $-a - 2b = 7$, that is $a + 2b = -7$. The second becomes $2a + b + (-2 - a) = 0$, that is $a + b = 2$.
**Step:** Subtract $a + b = 2$ from $a + 2b = -7$ to get $b = -9$. Then $a = 2 - b = 11$ and $c = -2 - a = -13$.
**Step:** Check all three conditions: $11 - 2(-9) + 2(-13) = 11 + 18 - 26 = 3$, $2(11) + (-9) + (-13) = 0$ and $11 + (-13) = -2$. All hold.

---

:: id=transpose-matrix-10 kp=transpose-matrix d=4 section=transpose-matrix-sec4
? **From Algebra Exercise Sheet "Matrices" #11.** Let

$$A = \begin{bmatrix} 3 & 4 & 0 \\ -1 & 5 & 3 \end{bmatrix}, \quad B = \begin{bmatrix} -3 & 3 \\ 1 & -1 \\ 0 & 2 \end{bmatrix}, \quad C = \begin{bmatrix} 1 & 4 & 0 \\ 2 & 1 & 3 \end{bmatrix}.$$

Calculate $A^T - 5B + 3C^T$.

Enter a $3 \times 2$ matrix.

**Answer:** \begin{pmatrix} 21 & -10 \\ 11 & 13 \\ 0 & 2 \end{pmatrix}

**Solution:**
**Step:** Sizes first. $A$ and $C$ are $2 \times 3$, so $A^T$ and $C^T$ are $3 \times 2$, and $B$ is $3 \times 2$. All three terms have size $3 \times 2$, so the combination is defined, while $A - 5B + 3C$ would not be.
**Step:** Transpose $A$ and $C$, turning columns into rows: $A^T = \begin{bmatrix} 3 & -1 \\ 4 & 5 \\ 0 & 3 \end{bmatrix}$ and $C^T = \begin{bmatrix} 1 & 2 \\ 4 & 1 \\ 0 & 3 \end{bmatrix}$.
**Step:** Scale: $5B = \begin{bmatrix} -15 & 15 \\ 5 & -5 \\ 0 & 10 \end{bmatrix}$ and $3C^T = \begin{bmatrix} 3 & 6 \\ 12 & 3 \\ 0 & 9 \end{bmatrix}$.
**Step:** Combine entry by entry. Row 1: $3 - (-15) + 3 = 21$ and $-1 - 15 + 6 = -10$. Row 2: $4 - 5 + 12 = 11$ and $5 - (-5) + 3 = 13$.
**Step:** Row 3: $0 - 0 + 0 = 0$ and $3 - 10 + 9 = 2$. The result is $3 \times 2$, matching the sizes of the three terms.

---

:: id=transpose-matrix-11 kp=transpose-matrix d=3 section=transpose-matrix-sec4
? **From Algebra Exercise Sheet "Linear Algebra" #8(c).** Let

$$D = \begin{bmatrix} 1 & 5 & 2 \\ -1 & 0 & 1 \\ 3 & 2 & 4 \end{bmatrix}, \qquad E = \begin{bmatrix} 6 & 1 & 3 \\ -1 & 1 & 2 \\ 4 & 1 & 3 \end{bmatrix}.$$

Calculate $3D^T - 2E$.

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} -9 & -5 & 3 \\ 17 & -2 & 2 \\ -2 & 1 & 6 \end{pmatrix}

**Solution:**
**Step:** The rule $(c_1 A \pm c_2 B)^T = c_1 A^T \pm c_2 B^T$ shows that the transpose can be taken on one matrix at a time. Here only $D$ is transposed, then both are scaled, and the matrices are subtracted. All are $3 \times 3$, so the result is defined.
**Step:** Transpose $D$ by turning its columns into rows: $D^T = \begin{bmatrix} 1 & -1 & 3 \\ 5 & 0 & 2 \\ 2 & 1 & 4 \end{bmatrix}$. Then $3D^T = \begin{bmatrix} 3 & -3 & 9 \\ 15 & 0 & 6 \\ 6 & 3 & 12 \end{bmatrix}$ and $2E = \begin{bmatrix} 12 & 2 & 6 \\ -2 & 2 & 4 \\ 8 & 2 & 6 \end{bmatrix}$.
**Step:** Subtract entry by entry. Row 1: $3 - 12 = -9$, $-3 - 2 = -5$, $9 - 6 = 3$. Row 2: $15 - (-2) = 17$, $0 - 2 = -2$, $6 - 4 = 2$.
**Step:** Row 3: $6 - 8 = -2$, $3 - 2 = 1$, $12 - 6 = 6$. A warning: transposing $D$ moves the entries, so the answer differs from $3D - 2E$.

---

:: id=transpose-matrix-12 kp=transpose-matrix d=3 section=transpose-matrix-sec4
? **From Algebra Final Exam WS20/21 Q2(a).** Let

$$B = \begin{bmatrix} 1 & 3 \\ 2 & -4 \\ 3 & 5 \end{bmatrix}, \qquad C = \begin{bmatrix} -1 & 2 & -4 \\ 5 & 3 & -1 \end{bmatrix}.$$

Calculate $2B - C^T$.

Enter a $3 \times 2$ matrix.

**Answer:** \begin{pmatrix} 3 & 1 \\ 2 & -11 \\ 10 & 11 \end{pmatrix}

**Solution:**
**Step:** $B$ is $3 \times 2$ and $C$ is $2 \times 3$, so $C^T$ is $3 \times 2$. The two terms $2B$ and $C^T$ then have equal sizes, so the difference is defined (while $2B - C$ would not be).
**Step:** Transpose $C$ by writing its columns as rows: $C^T = \begin{bmatrix} -1 & 5 \\ 2 & 3 \\ -4 & -1 \end{bmatrix}$. Scale $B$: $2B = \begin{bmatrix} 2 & 6 \\ 4 & -8 \\ 6 & 10 \end{bmatrix}$.
**Step:** Subtract entry by entry. Row 1: $2 - (-1) = 3$ and $6 - 5 = 1$. Row 2: $4 - 2 = 2$ and $-8 - 3 = -11$. Row 3: $6 - (-4) = 10$ and $10 - (-1) = 11$.
**Step:** The result is $3 \times 2$, the common size of $2B$ and $C^T$.

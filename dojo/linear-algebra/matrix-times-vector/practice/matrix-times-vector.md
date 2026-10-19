:: id=matrix-times-vector-01 kp=matrix-times-vector d=2 section=matrix-times-vector-sec2
? **From Algebra Exercise Sheet "Matrices" #6.** Find

$$\begin{bmatrix} 1 & 0 & 1 \end{bmatrix} \begin{bmatrix} 1 \\ 2 \\ 1 \end{bmatrix}.$$

Enter the single entry of the result.

**Answer:** 2

**Solution:**
**Step:** A matrix times a column vector is found row by row: each row of the matrix is dotted with the column. The matrix here is a single row $(1, 0, 1)$, so the result has just one entry (a $1 \times 1$ matrix), and the problem asks for that number.
**Step:** Multiply matching entries: $1 \cdot 1 = 1$, $0 \cdot 2 = 0$ and $1 \cdot 1 = 1$. The row has three entries and the column has three, so each entry has a partner.
**Step:** Add the products: $1 + 0 + 1 = 2$. The zero in the row means the middle entry of the column does not contribute at all.

---

:: id=matrix-times-vector-02 kp=matrix-times-vector d=1 section=matrix-times-vector-sec1
? Find $A\mathbf{x}$, where

$$A = \begin{bmatrix} -5 & 3 \\ 2 & 6 \end{bmatrix}, \qquad \mathbf{x} = \begin{bmatrix} 4 \\ 1 \end{bmatrix}.$$

Enter a $2 \times 1$ matrix.

**Answer:** \begin{pmatrix} -17 \\ 14 \end{pmatrix}

**Solution:**
**Step:** Entry $i$ of $A\mathbf{x}$ is the dot product of row $i$ of $A$ with $\mathbf{x}$: multiply matching entries and add. $A$ has two rows, so the answer has two entries.
**Step:** Row 1 is $(-5, 3)$, so the first entry is $(-5) \cdot 4 + 3 \cdot 1 = -20 + 3 = -17$.
**Step:** Row 2 is $(2, 6)$, so the second entry is $2 \cdot 4 + 6 \cdot 1 = 8 + 6 = 14$. Stacking the two entries gives the answer.

---

:: id=matrix-times-vector-03 kp=matrix-times-vector d=1 section=matrix-times-vector-sec1
? Find

$$\begin{bmatrix} 2 & 5 \\ 3 & -1 \end{bmatrix} \begin{bmatrix} 6 \\ 2 \end{bmatrix}.$$

Enter a $2 \times 1$ matrix.

**Answer:** \begin{pmatrix} 22 \\ 16 \end{pmatrix}

**Solution:**
**Step:** To multiply a matrix by a column vector, dot each row of the matrix with the column and stack the results. Row $i$ gives entry $i$ of the answer.
**Step:** Row 1 is $(2, 5)$ and the column is $(6, 2)$, so the first entry is $2 \cdot 6 + 5 \cdot 2 = 12 + 10 = 22$.
**Step:** Row 2 is $(3, -1)$, so the second entry is $3 \cdot 6 + (-1) \cdot 2 = 18 - 2 = 16$. The answer is a $2 \times 1$ column.

---

:: id=matrix-times-vector-04 kp=matrix-times-vector d=1 section=matrix-times-vector-sec1
? Find $A\mathbf{x}$, where

$$A = \begin{bmatrix} 1 & -4 \\ 7 & 0 \end{bmatrix}, \qquad \mathbf{x} = \begin{bmatrix} 3 \\ -2 \end{bmatrix}.$$

Enter a $2 \times 1$ matrix.

**Answer:** \begin{pmatrix} 11 \\ 21 \end{pmatrix}

**Solution:**
**Step:** Each entry of $A\mathbf{x}$ is (row of $A$) $\cdot\ \mathbf{x}$. We compute the two rows separately and then stack them.
**Step:** Row 1 is $(1, -4)$: $1 \cdot 3 + (-4)(-2) = 3 + 8 = 11$. Two negatives multiply to a positive, so the second product is $+8$.
**Step:** Row 2 is $(7, 0)$: $7 \cdot 3 + 0 \cdot (-2) = 21 + 0 = 21$. The zero entry wipes out the contribution of the second entry of $\mathbf{x}$.

---

:: id=matrix-times-vector-05 kp=matrix-times-vector d=2 section=matrix-times-vector-sec2
? Find $A\mathbf{x}$, where

$$A = \begin{bmatrix} 2 & -1 & 3 \\ 0 & 4 & 1 \\ 5 & 2 & -2 \end{bmatrix}, \qquad \mathbf{x} = \begin{bmatrix} 1 \\ 3 \\ 2 \end{bmatrix}.$$

Enter a $3 \times 1$ matrix.

**Answer:** \begin{pmatrix} 5 \\ 14 \\ 7 \end{pmatrix}

**Solution:**
**Step:** Entry $i$ of $A\mathbf{x}$ is the dot product of row $i$ of $A$ with $\mathbf{x}$. $A$ has three rows, each with three entries matching the three entries of $\mathbf{x}$, so the answer has three entries.
**Step:** Row 1: $2 \cdot 1 + (-1) \cdot 3 + 3 \cdot 2 = 2 - 3 + 6 = 5$. Row 2: $0 \cdot 1 + 4 \cdot 3 + 1 \cdot 2 = 0 + 12 + 2 = 14$.
**Step:** Row 3: $5 \cdot 1 + 2 \cdot 3 + (-2) \cdot 2 = 5 + 6 - 4 = 7$. Stacking the three entries gives the column above.

---

:: id=matrix-times-vector-06 kp=matrix-times-vector d=2 section=matrix-times-vector-sec2
? Find

$$\begin{bmatrix} 1 & 5 & -2 \\ 3 & 0 & 4 \\ -1 & 2 & 6 \end{bmatrix} \begin{bmatrix} 2 \\ -1 \\ 3 \end{bmatrix}.$$

Enter a $3 \times 1$ matrix.

**Answer:** \begin{pmatrix} -9 \\ 18 \\ 14 \end{pmatrix}

**Solution:**
**Step:** Multiplying a matrix by a column means dotting each row with the column, one row per entry of the result. We must keep the signs straight, since the column has a negative entry.
**Step:** Row 1: $1 \cdot 2 + 5 \cdot (-1) + (-2) \cdot 3 = 2 - 5 - 6 = -9$. Row 2: $3 \cdot 2 + 0 \cdot (-1) + 4 \cdot 3 = 6 + 0 + 12 = 18$.
**Step:** Row 3: $(-1) \cdot 2 + 2 \cdot (-1) + 6 \cdot 3 = -2 - 2 + 18 = 14$. The result is the $3 \times 1$ column above.

---

:: id=matrix-times-vector-07 kp=matrix-times-vector d=2 section=matrix-times-vector-sec2
? Find $A\mathbf{x}$, where

$$A = \begin{bmatrix} 4 & 0 & -3 \\ 1 & 1 & 1 \\ -2 & 6 & 0 \end{bmatrix}, \qquad \mathbf{x} = \begin{bmatrix} 0 \\ 2 \\ 5 \end{bmatrix}.$$

Enter a $3 \times 1$ matrix.

**Answer:** \begin{pmatrix} -15 \\ 7 \\ 12 \end{pmatrix}

**Solution:**
**Step:** Entry $i$ of $A\mathbf{x}$ is (row $i$ of $A$) $\cdot\ \mathbf{x}$. We work through the three rows in order, writing out every product before adding.
**Step:** Row 1: $4 \cdot 0 + 0 \cdot 2 + (-3) \cdot 5 = 0 + 0 - 15 = -15$. Row 2: $1 \cdot 0 + 1 \cdot 2 + 1 \cdot 5 = 0 + 2 + 5 = 7$.
**Step:** Row 3: $(-2) \cdot 0 + 6 \cdot 2 + 0 \cdot 5 = 0 + 12 + 0 = 12$. The first entry of $\mathbf{x}$ is $0$, so the first column of $A$ plays no part in this product.

---

:: id=matrix-times-vector-08 kp=matrix-times-vector d=2 section=matrix-times-vector-sec3
? Find $A\mathbf{x}$, where

$$A = \begin{bmatrix} a & c \\ b & d \end{bmatrix}, \qquad \mathbf{x} = \begin{bmatrix} 4 \\ -1 \end{bmatrix}.$$

Enter a $2 \times 1$ matrix.

**Answer:** \begin{pmatrix} 4a - c \\ 4b - d \end{pmatrix}

**Solution:**
**Step:** The rule does not change when the entries of $A$ are letters: entry $i$ of $A\mathbf{x}$ is (row $i$ of $A$) $\cdot\ \mathbf{x}$. The answer is now made of expressions in $a$, $b$, $c$ and $d$.
**Step:** Row 1 is $(a, c)$, so the first entry is $a \cdot 4 + c \cdot (-1) = 4a - c$.
**Step:** Row 2 is $(b, d)$, so the second entry is $b \cdot 4 + d \cdot (-1) = 4b - d$. Each entry uses only the letters from its own row.

---

:: id=matrix-times-vector-09 kp=matrix-times-vector d=2 section=matrix-times-vector-sec3
? Find

$$\begin{bmatrix} p & r \\ q & s \end{bmatrix} \begin{bmatrix} 2 \\ 3 \end{bmatrix}.$$

Enter a $2 \times 1$ matrix.

**Answer:** \begin{pmatrix} 2p + 3r \\ 2q + 3s \end{pmatrix}

**Solution:**
**Step:** To multiply a matrix by a column, dot each row with the column. When the matrix contains letters, each dot product is an expression, and we keep every letter attached to its own coefficient.
**Step:** Row 1 is $(p, r)$ and the column is $(2, 3)$, so the first entry is $p \cdot 2 + r \cdot 3 = 2p + 3r$.
**Step:** Row 2 is $(q, s)$, so the second entry is $q \cdot 2 + s \cdot 3 = 2q + 3s$. Different letters cannot be combined, so these are final.

---

:: id=matrix-times-vector-10 kp=matrix-times-vector d=3 section=matrix-times-vector-sec3
? Find $B\mathbf{y}$, where

$$B = \begin{bmatrix} a & b & 0 \\ 0 & a & -b \\ b & 0 & a \end{bmatrix}, \qquad \mathbf{y} = \begin{bmatrix} 2 \\ -1 \\ 1 \end{bmatrix}.$$

Enter a $3 \times 1$ matrix.

**Answer:** \begin{pmatrix} 2a - b \\ -a - b \\ a + 2b \end{pmatrix}

**Solution:**
**Step:** Entry $i$ of $B\mathbf{y}$ is (row $i$ of $B$) $\cdot\ \mathbf{y}$. The entries of $B$ are letters and zeros, so each dot product is an expression, and the zeros simply drop out.
**Step:** Row 1 is $(a, b, 0)$, so the first entry is $a \cdot 2 + b \cdot (-1) + 0 \cdot 1 = 2a - b$.
**Step:** Row 2 is $(0, a, -b)$, so the second entry is $0 \cdot 2 + a \cdot (-1) + (-b) \cdot 1 = -a - b$.
**Step:** Row 3 is $(b, 0, a)$, so the third entry is $b \cdot 2 + 0 \cdot (-1) + a \cdot 1 = 2b + a$.
**Step:** Check the idea with a number: if $a = 1$ and $b = 0$, then $B$ becomes the identity matrix and $B\mathbf{y}$ should equal $\mathbf{y} = (2, -1, 1)$. Our answer gives $(2, -1, 1)$, as it should.

---

:: id=matrix-times-vector-11 kp=matrix-times-vector d=3 section=matrix-times-vector-sec3
? Find $B\mathbf{y}$, where

$$B = \begin{bmatrix} 2a & a & -a \\ b & 3b & b \\ a & -b & 2a \end{bmatrix}, \qquad \mathbf{y} = \begin{bmatrix} 1 \\ 2 \\ -1 \end{bmatrix}.$$

Enter a $3 \times 1$ matrix.

**Answer:** \begin{pmatrix} 5a \\ 6b \\ -a - 2b \end{pmatrix}

**Solution:**
**Step:** Dot each row of $B$ with $\mathbf{y}$. Where a row has the same letter in several places, the terms for that letter combine into one coefficient at the end.
**Step:** Row 1: $2a \cdot 1 + a \cdot 2 + (-a)(-1) = 2a + 2a + a = 5a$. The last product is positive because two negatives multiply.
**Step:** Row 2: $b \cdot 1 + 3b \cdot 2 + b \cdot (-1) = b + 6b - b = 6b$.
**Step:** Row 3: $a \cdot 1 + (-b) \cdot 2 + 2a \cdot (-1) = a - 2b - 2a = -a - 2b$. The $a$ terms combine, but $a$ and $b$ stay separate.
**Step:** Stacking the three expressions gives the answer. A quick check with $a = 1, b = 0$: $B\mathbf{y}$ should be $(2 + 2 + 1, 0, 1 - 2) = (5, 0, -1)$, which matches.

---

:: id=matrix-times-vector-12 kp=matrix-times-vector d=4 section=matrix-times-vector-sec3
? Find $A\mathbf{x}$, where

$$A = \begin{bmatrix} a + b & a - b \\ 2a & -b \end{bmatrix}, \qquad \mathbf{x} = \begin{bmatrix} 3 \\ -2 \end{bmatrix}.$$

Enter a $2 \times 1$ matrix.

**Answer:** \begin{pmatrix} a + 5b \\ 6a + 2b \end{pmatrix}

**Solution:**
**Step:** Entry $i$ of $A\mathbf{x}$ is (row $i$ of $A$) $\cdot\ \mathbf{x}$. Here some entries of $A$ are sums such as $a + b$, so each one must be multiplied as a whole, using brackets.
**Step:** Row 1: $(a + b) \cdot 3 + (a - b) \cdot (-2) = 3a + 3b - 2a + 2b$. Distributing the $-2$ turns $-b$ into $+2b$.
**Step:** Collect like terms: $3a - 2a = a$ and $3b + 2b = 5b$, so the first entry is $a + 5b$.
**Step:** Row 2: $2a \cdot 3 + (-b) \cdot (-2) = 6a + 2b$.
**Step:** Check with $a = 1, b = 1$: $A = \begin{bmatrix} 2 & 0 \\ 2 & -1 \end{bmatrix}$ and $A\mathbf{x} = (6, 8)$, while our formula gives $(1 + 5, 6 + 2) = (6, 8)$.

---

:: id=matrix-times-vector-13 kp=matrix-times-vector d=4 section=matrix-times-vector-sec3
? Find $B\mathbf{y}$, where

$$B = \begin{bmatrix} a + 1 & a & -1 \\ 2 & a - 1 & a \\ a & -a & 2 \end{bmatrix}, \qquad \mathbf{y} = \begin{bmatrix} 1 \\ 2 \\ -1 \end{bmatrix}.$$

Enter a $3 \times 1$ matrix.

**Answer:** \begin{pmatrix} 3a + 2 \\ a \\ -a - 2 \end{pmatrix}

**Solution:**
**Step:** Dot each row of $B$ with $\mathbf{y} = (1, 2, -1)$. Several entries are expressions in $a$, so we keep each product in brackets and simplify at the end of each row.
**Step:** Row 1: $(a + 1) \cdot 1 + a \cdot 2 + (-1)(-1) = a + 1 + 2a + 1 = 3a + 2$.
**Step:** Row 2: $2 \cdot 1 + (a - 1) \cdot 2 + a \cdot (-1) = 2 + 2a - 2 - a = a$. The constants $2$ and $-2$ cancel.
**Step:** Row 3: $a \cdot 1 + (-a) \cdot 2 + 2 \cdot (-1) = a - 2a - 2 = -a - 2$.
**Step:** Check with $a = 0$: $B = \begin{bmatrix} 1 & 0 & -1 \\ 2 & -1 & 0 \\ 0 & 0 & 2 \end{bmatrix}$, and $B\mathbf{y} = (1 + 1, 2 - 2, -2) = (2, 0, -2)$. Our formula gives $(2, 0, -2)$.

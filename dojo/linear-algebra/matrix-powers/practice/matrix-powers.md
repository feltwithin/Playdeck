:: id=matrix-powers-01 kp=matrix-powers d=2 section=matrix-powers-sec3
? **From Algebra Exercise Sheet "Linear Algebra" #17.** Let

$$A = \begin{bmatrix} \frac12 & \frac12 \\ \frac12 & \frac12 \end{bmatrix}.$$

Find $A^2$.

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} \frac{1}{2} & \frac{1}{2} \\ \frac{1}{2} & \frac{1}{2} \end{pmatrix}

**Solution:**
**Step:** $A^2 = A \cdot A$: each entry is a row of $A$ dotted with a column of $A$. Every row and every column of $A$ is $\left(\frac12, \frac12\right)$, so all four entries are computed the same way.
**Step:** Each dot product is $\frac12 \cdot \frac12 + \frac12 \cdot \frac12 = \frac14 + \frac14 = \frac12$.
**Step:** So every entry of $A^2$ is $\frac12$, and $A^2 = A$. A matrix with $A^2 = A$ is worth remembering, because then every higher power is $A$ again.

---

:: id=matrix-powers-02 kp=matrix-powers d=2 section=matrix-powers-sec3
? **From Algebra Exercise Sheet "Linear Algebra" #17.** Let

$$A = \begin{bmatrix} \frac12 & \frac12 \\ \frac12 & \frac12 \end{bmatrix}.$$

Find $A^3$.

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} \frac{1}{2} & \frac{1}{2} \\ \frac{1}{2} & \frac{1}{2} \end{pmatrix}

**Solution:**
**Step:** Build up from the smaller power: $A^3 = A^2 \cdot A$. In the previous problem we found $A^2 = A$, since each dot product was $\frac14 + \frac14 = \frac12$.
**Step:** Substituting, $A^3 = A^2 \cdot A = A \cdot A = A^2$.
**Step:** And $A^2 = A$ again, so $A^3 = A$. Each further multiplication by $A$ changes nothing.

---

:: id=matrix-powers-03 kp=matrix-powers d=1 section=matrix-powers-sec1
? **From Algebra Exercise Sheet "Linear Algebra" #17.** Let

$$B = \begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}.$$

Find $B^2$.

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}

**Solution:**
**Step:** $B^2 = B \cdot B$, so we dot each row of $B$ with each column of $B$. Row 1 is $(1, 0)$ and row 2 is $(0, -1)$. The columns are $(1, 0)$ and $(0, -1)$.
**Step:** Row 1 gives $1 \cdot 1 + 0 \cdot 0 = 1$ and $1 \cdot 0 + 0 \cdot (-1) = 0$. Row 2 gives $0 \cdot 1 + (-1) \cdot 0 = 0$ and $0 \cdot 0 + (-1)(-1) = 1$.
**Step:** So $B^2 = I$. For a diagonal matrix, squaring just squares each diagonal entry, and $(-1)^2 = 1$.

---

:: id=matrix-powers-04 kp=matrix-powers d=2 section=matrix-powers-sec3
? **From Algebra Exercise Sheet "Linear Algebra" #17.** Let

$$B = \begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}.$$

Find $B^3$.

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}

**Solution:**
**Step:** Build up from the smaller power: $B^3 = B^2 \cdot B$. We know from the previous problem that $B^2 = I$.
**Step:** So $B^3 = I \cdot B$. Multiplying by the identity matrix changes nothing, so $B^3 = B$.
**Step:** Check by the diagonal rule: cubing a diagonal matrix cubes each diagonal entry, $1^3 = 1$ and $(-1)^3 = -1$, which is $B$ again.

---

:: id=matrix-powers-05 kp=matrix-powers d=2 section=matrix-powers-sec3
? **From Algebra Exercise Sheet "Linear Algebra" #17.** Let

$$C = \begin{bmatrix} \frac12 & -\frac12 \\ \frac12 & -\frac12 \end{bmatrix}.$$

Find $C^2$.

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}

**Solution:**
**Step:** $C^2 = C \cdot C$. Both rows of $C$ are $\left(\frac12, -\frac12\right)$, and the columns are $\left(\frac12, \frac12\right)$ and $\left(-\frac12, -\frac12\right)$.
**Step:** Every row dotted with column 1 gives $\frac12 \cdot \frac12 + \left(-\frac12\right) \cdot \frac12 = \frac14 - \frac14 = 0$.
**Step:** Every row dotted with column 2 gives $\frac12 \cdot \left(-\frac12\right) + \left(-\frac12\right)\left(-\frac12\right) = -\frac14 + \frac14 = 0$. So $C^2$ is the zero matrix, even though $C$ itself is not.

---

:: id=matrix-powers-06 kp=matrix-powers d=2 section=matrix-powers-sec3
? **From Algebra Exercise Sheet "Linear Algebra" #17.** Let

$$C = \begin{bmatrix} \frac12 & -\frac12 \\ \frac12 & -\frac12 \end{bmatrix}.$$

Find $C^3$.

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}

**Solution:**
**Step:** Build up from the smaller power: $C^3 = C^2 \cdot C$. In the previous problem we found that $C^2$ is the zero matrix.
**Step:** So $C^3 = 0 \cdot C$. Multiplying any matrix by a zero matrix gives zero (each entry is a dot product with a row of zeros), so $C^3$ is the $2 \times 2$ zero matrix.
**Step:** Once a power of a matrix is zero, all higher powers are zero as well, because each of them contains $C^2$ as a factor.

---

:: id=matrix-powers-07 kp=matrix-powers d=3 section=matrix-powers-sec3
? **From Algebra Exercise Sheet "Linear Algebra" #17.** Let $A = \begin{bmatrix} \frac12 & \frac12 \\ \frac12 & \frac12 \end{bmatrix}$. What is $A^k$ for a positive integer $k$?

1. $A^k = I$ for every $k$
2. $A^k = A$ for every $k$
3. $A^k = 0$ for every $k \ge 2$
4. $A^k = A$ when $k$ is odd and $I$ when $k$ is even
5. $A^k$ has every entry equal to $\frac{k}{2}$

**Correct:** 2

**Solution:**
**Step:** We look for a pattern by computing the first few powers. We found $A^2 = A$ (each entry is $\frac14 + \frac14 = \frac12$).
**Step:** Suppose $A^k = A$ for some $k$. Then $A^{k+1} = A^k \cdot A = A \cdot A = A^2 = A$. So the pattern continues for every $k$, and $A^k = A$.
**Step:** That is option 2. A matrix like this, with $A^2 = A$, never changes under further multiplication by itself.
**Step:** Why the others fail: $A$ is not the identity, so option 1 is false already at $k = 1$. Option 3 fails because $A \ne 0$ and $A^2 = A \ne 0$. Option 4 would need $A^2 = I$, but $A^2 = A \ne I$. Option 5 would make the entries grow with $k$, but they stay at $\frac12$.

---

:: id=matrix-powers-08 kp=matrix-powers d=3 section=matrix-powers-sec3
? **From Algebra Exercise Sheet "Linear Algebra" #17.** Let $B = \begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}$. What is $B^k$ for a positive integer $k$?

1. $B^k = B$ for every $k$
2. $B^k = I$ for every $k$
3. $B^k = I$ when $k$ is even and $B$ when $k$ is odd
4. $B^k = B$ when $k$ is even and $I$ when $k$ is odd
5. $B^k = 0$ for every $k \ge 2$

**Correct:** 3

**Solution:**
**Step:** $B$ is diagonal, so $B^k$ is diagonal with the $k$th powers of the diagonal entries: $B^k = \begin{bmatrix} 1^k & 0 \\ 0 & (-1)^k \end{bmatrix}$.
**Step:** The entry $1^k$ is always $1$. The entry $(-1)^k$ is $1$ when $k$ is even and $-1$ when $k$ is odd.
**Step:** For even $k$ the matrix is $\begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix} = I$. For odd $k$ it is $\begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix} = B$. That is option 3.
**Step:** Why the others fail: the reversed option 4 is the common slip, since $B^1 = B$ and $1$ is odd. Option 1 ignores that $B^2 = I \ne B$. Option 2 ignores that $B^1 = B \ne I$. Option 5 is false because $B^2 = I$ is not zero.

---

:: id=matrix-powers-09 kp=matrix-powers d=3 section=matrix-powers-sec3
? **From Algebra Exercise Sheet "Linear Algebra" #17.** Let $C = \begin{bmatrix} \frac12 & -\frac12 \\ \frac12 & -\frac12 \end{bmatrix}$. What is $C^k$ for an integer $k \ge 2$?

1. $C^k = C$ for every $k \ge 2$
2. $C^k = I$ for every $k \ge 2$
3. $C^k = 0$ for every $k \ge 2$
4. $C^k = -C$ when $k$ is even and $C$ when $k$ is odd
5. $C^k = \frac{1}{2^{k-1}}\,C$ for every $k \ge 2$

**Correct:** 3

**Solution:**
**Step:** We have $C^2 = 0$, since every row of $C$ dotted with every column gives $\frac14 - \frac14 = 0$ or $-\frac14 + \frac14 = 0$.
**Step:** For $k \ge 2$ we can write $C^k = C^2 \cdot C^{k-2}$, and a zero matrix times anything is zero. So $C^k = 0$ for every $k \ge 2$ (and for $k = 2$ it is the zero matrix itself).
**Step:** That is option 3, the zero matrix for every power from the second on.
**Step:** Why the others fail: $C \ne 0$, so options 1, 4 and 5 (which all give a nonzero matrix) contradict $C^2 = 0$. Option 2 fails because $I$ is not zero.

---

:: id=matrix-powers-10 kp=matrix-powers d=1 section=matrix-powers-sec1
? If $A = \begin{bmatrix} 2 & -3 \\ 1 & 4 \end{bmatrix}$, find $A^2$.

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} 1 & -18 \\ 6 & 13 \end{pmatrix}

**Solution:**
**Step:** A power is repeated multiplication, so $A^2 = A \cdot A$. Each entry is a row of $A$ dotted with a column of $A$. This is not squaring each entry: the entries mix.
**Step:** Row 1 is $(2, -3)$. With column 1, $(2, 1)$, it gives $4 - 3 = 1$. With column 2, $(-3, 4)$, it gives $-6 - 12 = -18$.
**Step:** Row 2 is $(1, 4)$. With column 1 it gives $2 + 4 = 6$. With column 2 it gives $-3 + 16 = 13$.

---

:: id=matrix-powers-11 kp=matrix-powers d=2 section=matrix-powers-sec1
? If $A = \begin{bmatrix} 1 & -1 \\ 2 & 0 \end{bmatrix}$, find $A^3$.

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} -3 & 1 \\ -2 & -2 \end{pmatrix}

**Solution:**
**Step:** $A^3 = A^2 \cdot A$, so we build up: compute $A^2$ first, then multiply once more by $A$.
**Step:** $A^2 = \begin{bmatrix} 1 \cdot 1 + (-1) \cdot 2 & 1 \cdot (-1) + (-1) \cdot 0 \\ 2 \cdot 1 + 0 \cdot 2 & 2 \cdot (-1) + 0 \cdot 0 \end{bmatrix} = \begin{bmatrix} -1 & -1 \\ 2 & -2 \end{bmatrix}$.
**Step:** $A^3 = A^2 \cdot A$. Row 1 of $A^2$, $(-1, -1)$, gives $-1 - 2 = -3$ and $1 + 0 = 1$. Row 2, $(2, -2)$, gives $2 - 4 = -2$ and $-2 + 0 = -2$.

---

:: id=matrix-powers-12 kp=matrix-powers d=3 section=matrix-powers-sec1
? If $A = \begin{bmatrix} 1 & 2 \\ -1 & -1 \end{bmatrix}$, find $A^4$.

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}

**Solution:**
**Step:** The efficient route is $A^4 = A^2 \cdot A^2$, so we begin by squaring $A$ and looking at the result before doing more.
**Step:** $A^2 = \begin{bmatrix} 1 \cdot 1 + 2 \cdot (-1) & 1 \cdot 2 + 2 \cdot (-1) \\ (-1) \cdot 1 + (-1)(-1) & (-1) \cdot 2 + (-1)(-1) \end{bmatrix} = \begin{bmatrix} -1 & 0 \\ 0 & -1 \end{bmatrix} = -I$.
**Step:** Now $A^4 = (A^2)^2 = (-I)(-I) = I$, because multiplying by $I$ changes nothing and $(-1)(-1) = 1$.
**Step:** The answer is the $2 \times 2$ identity matrix. Check: if we had instead multiplied $A$ four times, we would have needed three products and would have reached $A^3 = -A$ and then $A^4 = -A^2 = I$ again.

---

:: id=matrix-powers-13 kp=matrix-powers d=2 section=matrix-powers-sec1
? If $A = \begin{bmatrix} 2 & 0 \\ -1 & 1 \end{bmatrix}$, find $A^4$.

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} 16 & 0 \\ -15 & 1 \end{pmatrix}

**Solution:**
**Step:** Since $A^4 = A^2 \cdot A^2$, we only need to square twice: first $A$, then the result.
**Step:** $A^2 = \begin{bmatrix} 2 \cdot 2 + 0 \cdot (-1) & 0 \\ (-1) \cdot 2 + 1 \cdot (-1) & 1 \end{bmatrix} = \begin{bmatrix} 4 & 0 \\ -3 & 1 \end{bmatrix}$.
**Step:** $A^4 = \begin{bmatrix} 4 & 0 \\ -3 & 1 \end{bmatrix}\begin{bmatrix} 4 & 0 \\ -3 & 1 \end{bmatrix}$. Row 1 gives $16$ and $0$. Row 2, $(-3, 1)$, gives $-12 - 3 = -15$ and $0 + 1 = 1$.

---

:: id=matrix-powers-14 kp=matrix-powers d=2 section=matrix-powers-sec2
? Consider the matrix $C = \begin{bmatrix} 1 & 2 \\ 3 & 1 \end{bmatrix}$. Find $f(C)$ if $f(X) = X^2 + 3X - 4$.

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} 6 & 10 \\ 15 & 6 \end{pmatrix}

**Solution:**
**Step:** A matrix cannot be added to a plain number, so the constant $-4$ is read as $-4I$. The polynomial becomes $f(C) = C^2 + 3C - 4I$, where $I$ is the $2 \times 2$ identity.
**Step:** Compute $C^2$: row 1 $(1, 2)$ gives $1 + 6 = 7$ and $2 + 2 = 4$; row 2 $(3, 1)$ gives $3 + 3 = 6$ and $6 + 1 = 7$. So $C^2 = \begin{bmatrix} 7 & 4 \\ 6 & 7 \end{bmatrix}$.
**Step:** The other two pieces are $3C = \begin{bmatrix} 3 & 6 \\ 9 & 3 \end{bmatrix}$ and $-4I = \begin{bmatrix} -4 & 0 \\ 0 & -4 \end{bmatrix}$.
**Step:** Add entry by entry: $\begin{bmatrix} 7 + 3 - 4 & 4 + 6 + 0 \\ 6 + 9 + 0 & 7 + 3 - 4 \end{bmatrix} = \begin{bmatrix} 6 & 10 \\ 15 & 6 \end{bmatrix}$.

---

:: id=matrix-powers-15 kp=matrix-powers d=2 section=matrix-powers-sec2
? Consider the matrix $A = \begin{bmatrix} 2 & 1 \\ -1 & 3 \end{bmatrix}$. Find $f(A)$ if $f(X) = -X^2 + 2X + 1$.

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} 2 & -3 \\ 3 & -1 \end{pmatrix}

**Solution:**
**Step:** The constant term $1$ is read as $I$, so $f(A) = -A^2 + 2A + I$. The minus sign on $A^2$ applies to every entry of $A^2$.
**Step:** $A^2$: row 1 $(2, 1)$ gives $4 - 1 = 3$ and $2 + 3 = 5$; row 2 $(-1, 3)$ gives $-2 - 3 = -5$ and $-1 + 9 = 8$. So $A^2 = \begin{bmatrix} 3 & 5 \\ -5 & 8 \end{bmatrix}$ and $-A^2 = \begin{bmatrix} -3 & -5 \\ 5 & -8 \end{bmatrix}$.
**Step:** Also $2A = \begin{bmatrix} 4 & 2 \\ -2 & 6 \end{bmatrix}$ and $I = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}$.
**Step:** Adding the three: $\begin{bmatrix} -3 + 4 + 1 & -5 + 2 + 0 \\ 5 - 2 + 0 & -8 + 6 + 1 \end{bmatrix} = \begin{bmatrix} 2 & -3 \\ 3 & -1 \end{bmatrix}$.

---

:: id=matrix-powers-16 kp=matrix-powers d=3 section=matrix-powers-sec2
? Consider the matrix $A = \begin{bmatrix} 1 & -3 \\ 4 & 0 \end{bmatrix}$. Find $f(A)$ if $f(X) = X^2 - 2X + 6$.

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} -7 & 3 \\ -4 & -6 \end{pmatrix}

**Solution:**
**Step:** To evaluate a polynomial at a matrix, the constant becomes a multiple of $I$: $f(A) = A^2 - 2A + 6I$.
**Step:** $A^2$: row 1 $(1, -3)$ gives $1 - 12 = -11$ and $-3 + 0 = -3$; row 2 $(4, 0)$ gives $4 + 0 = 4$ and $-12 + 0 = -12$. So $A^2 = \begin{bmatrix} -11 & -3 \\ 4 & -12 \end{bmatrix}$.
**Step:** The scaled pieces are $-2A = \begin{bmatrix} -2 & 6 \\ -8 & 0 \end{bmatrix}$ and $6I = \begin{bmatrix} 6 & 0 \\ 0 & 6 \end{bmatrix}$.
**Step:** Entry by entry: $\begin{bmatrix} -11 - 2 + 6 & -3 + 6 + 0 \\ 4 - 8 + 0 & -12 + 0 + 6 \end{bmatrix} = \begin{bmatrix} -7 & 3 \\ -4 & -6 \end{bmatrix}$. Forgetting the $6I$ (adding $6$ to every entry instead) is the standard slip, and it would change the off-diagonal entries too.

---

:: id=matrix-powers-17 kp=matrix-powers d=4 section=matrix-powers-sec1
? If $A = \begin{bmatrix} 1 & 2 \\ 0 & 1 \end{bmatrix}$, find $A^5$.

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} 1 & 10 \\ 0 & 1 \end{pmatrix}

**Solution:**
**Step:** For a power that is not a power of two, split it: $A^5 = A^4 \cdot A$ and $A^4 = A^2 \cdot A^2$. That is three multiplications instead of four.
**Step:** $A^2 = \begin{bmatrix} 1 & 2 \\ 0 & 1 \end{bmatrix}\begin{bmatrix} 1 & 2 \\ 0 & 1 \end{bmatrix} = \begin{bmatrix} 1 & 2 + 2 \\ 0 & 1 \end{bmatrix} = \begin{bmatrix} 1 & 4 \\ 0 & 1 \end{bmatrix}$.
**Step:** $A^4 = A^2 \cdot A^2 = \begin{bmatrix} 1 & 4 + 4 \\ 0 & 1 \end{bmatrix} = \begin{bmatrix} 1 & 8 \\ 0 & 1 \end{bmatrix}$.
**Step:** $A^5 = A^4 \cdot A = \begin{bmatrix} 1 & 8 \\ 0 & 1 \end{bmatrix}\begin{bmatrix} 1 & 2 \\ 0 & 1 \end{bmatrix} = \begin{bmatrix} 1 & 2 + 8 \\ 0 & 1 \end{bmatrix} = \begin{bmatrix} 1 & 10 \\ 0 & 1 \end{bmatrix}$.
**Step:** Check by a pattern: the top-right entry went $2, 4, 6, 8, 10$ in $A, A^2, A^3, A^4, A^5$, so $A^n$ has top-right entry $2n$, and $2 \cdot 5 = 10$.

---

:: id=matrix-powers-18 kp=matrix-powers d=3 section=matrix-powers-sec1
? If $A = \begin{bmatrix} 1 & 0 & 2 \\ -1 & 3 & 1 \\ 2 & 1 & 0 \end{bmatrix}$, find $A^2$.

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} 5 & 2 & 2 \\ -2 & 10 & 1 \\ 1 & 3 & 5 \end{pmatrix}

**Solution:**
**Step:** $A^2 = A \cdot A$ is a $3 \times 3$ matrix whose entries are dot products of the rows of $A$ with the columns of $A$. The columns are $(1, -1, 2)$, $(0, 3, 1)$ and $(2, 1, 0)$.
**Step:** Row 1, $(1, 0, 2)$: $1 + 0 + 4 = 5$, then $0 + 0 + 2 = 2$, then $2 + 0 + 0 = 2$.
**Step:** Row 2, $(-1, 3, 1)$: $-1 - 3 + 2 = -2$, then $0 + 9 + 1 = 10$, then $-2 + 3 + 0 = 1$.
**Step:** Row 3, $(2, 1, 0)$: $2 - 1 + 0 = 1$, then $0 + 3 + 0 = 3$, then $4 + 1 + 0 = 5$.

---

:: id=matrix-powers-19 kp=matrix-powers d=5 section=matrix-powers-sec2
? Consider the matrix $A = \begin{bmatrix} 1 & 2 & 0 \\ 0 & -1 & 3 \\ 2 & 0 & 1 \end{bmatrix}$. Find $f(A)$ if $f(X) = X^2 - 2X + 3$.

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} 2 & -4 & 6 \\ 6 & 6 & -6 \\ 0 & 4 & 2 \end{pmatrix}

**Solution:**
**Step:** The polynomial evaluated at $A$ replaces the constant with a multiple of the $3 \times 3$ identity: $f(A) = A^2 - 2A + 3I$. All three terms are $3 \times 3$, so they can be added.
**Step:** Find $A^2$. The columns of $A$ are $(1, 0, 2)$, $(2, -1, 0)$ and $(0, 3, 1)$. Row 1, $(1, 2, 0)$, gives $1$, $2 - 2 = 0$ and $6$. Row 2, $(0, -1, 3)$, gives $6$, $1$ and $-3 + 3 = 0$. Row 3, $(2, 0, 1)$, gives $2 + 2 = 4$, $4$ and $1$. So
$$A^2 = \begin{bmatrix} 1 & 0 & 6 \\ 6 & 1 & 0 \\ 4 & 4 & 1 \end{bmatrix}.$$
**Step:** Scale the other pieces: $-2A = \begin{bmatrix} -2 & -4 & 0 \\ 0 & 2 & -6 \\ -4 & 0 & -2 \end{bmatrix}$ and $3I$ has $3$ on the diagonal and $0$ elsewhere.
**Step:** Add entry by entry. Off the diagonal, $A^2 - 2A$ gives $0 - 4 = -4$, $6 + 0 = 6$, $6 + 0 = 6$, $0 - 6 = -6$, $4 - 4 = 0$ and $4 + 0 = 4$. On the diagonal, $A^2 - 2A + 3I$ gives $1 - 2 + 3 = 2$, $1 + 2 + 3 = 6$ and $1 - 2 + 3 = 2$.
**Step:** Putting them together gives the matrix above. A check on one entry: entry $(2, 3)$ is $0 - 6 + 0 = -6$, since $I$ has zeros off the diagonal.

---

:: id=matrix-powers-20 kp=matrix-powers d=4 section=matrix-powers-sec3
? If $A = \begin{bmatrix} 3 & -4 \\ 2 & -3 \end{bmatrix}$, find $A^8$.

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}

**Solution:**
**Step:** An eighth power would be a lot of work, so we first look at $A^2$ for a short cycle, as in the lesson.
**Step:** $A^2$: row 1 $(3, -4)$ gives $9 - 8 = 1$ and $-12 + 12 = 0$; row 2 $(2, -3)$ gives $6 - 6 = 0$ and $-8 + 9 = 1$. So $A^2 = I$.
**Step:** Then $A^8 = (A^2)^4 = I^4 = I$. Every even power of $A$ is $I$.
**Step:** The answer is the $2 \times 2$ identity matrix. A cycle like this is rare, so it is not safe to assume it: we only used it because $A^2 = I$ was computed first.


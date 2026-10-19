:: id=determinant-products-inverses-01 kp=determinant-products-inverses d=1 section=determinant-products-inverses-sec1
? **From Algebra Exercise Sheet "Matrices" #16(e).** Let

$$A = \begin{bmatrix} a & b & c \\ d & e & f \\ g & h & i \end{bmatrix}$$

and suppose $\det(A) = 7$. Find $\det(A^2)$.

**Answer:** 49

**Solution:**
**Step:** The product rule says $\det(MN) = \det(M)\cdot\det(N)$ for square matrices of the same size. Here $A^2 = A\cdot A$, so we take $M = N = A$.
**Step:** This gives $\det(A^2) = \det(A)\cdot\det(A)$, and we are given $\det(A) = 7$.
**Step:** $\det(A^2) = 7\cdot 7 = 49$. We never needed the entries of $A$, and we never multiplied $A$ by itself.

---

:: id=determinant-products-inverses-02 kp=determinant-products-inverses d=1 section=determinant-products-inverses-sec1
? Given

$$A = \begin{bmatrix} \sqrt{2} & -3 \\ -1 & 4\sqrt{2} \end{bmatrix}\begin{bmatrix} 6 & 1 \\ 2 & 5 \end{bmatrix},$$

find $\det(A)$.

**Answer:** 140

**Solution:**
**Step:** For square matrices of the same size, $\det(MN) = \det(M)\cdot\det(N)$. For a $2\times 2$ matrix, $\det\begin{bmatrix} a & b \\ c & d \end{bmatrix} = ad - bc$.
**Step:** The first determinant is $\sqrt{2}\cdot 4\sqrt{2} - (-3)(-1) = 8 - 3 = 5$, because $\sqrt{2}\cdot\sqrt{2} = 2$. The second is $6\cdot 5 - 1\cdot 2 = 28$.
**Step:** $\det(A) = 5\cdot 28 = 140$.

---

:: id=determinant-products-inverses-03 kp=determinant-products-inverses d=2 section=determinant-products-inverses-sec1
? Given

$$A = \begin{bmatrix} 4 & 0 & 0 \\ -2 & -1 & 0 \\ 7 & 5 & 3 \end{bmatrix}\begin{bmatrix} 2 & 6 & 1 \\ 0 & -3 & 8 \\ 0 & 0 & 5 \end{bmatrix},$$

find $\det(A)$.

**Answer:** 360

**Solution:**
**Step:** For square matrices of the same size, $\det(MN) = \det(M)\cdot\det(N)$, so we find the two determinants separately.
**Step:** The first matrix has zeros above its diagonal, so it is lower triangular. Its determinant is the product of the diagonal: $4\cdot(-1)\cdot 3 = -12$.
**Step:** The second matrix has zeros below its diagonal, so it is upper triangular: $2\cdot(-3)\cdot 5 = -30$.
**Step:** $\det(A) = (-12)\cdot(-30) = 360$. The two negative signs cancel.

---

:: id=determinant-products-inverses-04 kp=determinant-products-inverses d=3 section=determinant-products-inverses-sec1
? Given

$$A = \begin{bmatrix} 1 & 4 & 9 \\ 0 & -2 & 5 \\ 0 & 0 & 3 \end{bmatrix}\begin{bmatrix} 3 & -1 & 7 \\ 0 & 2 & 6 \\ 0 & 1 & 5 \end{bmatrix},$$

find $\det(A)$.

**Answer:** -72

**Solution:**
**Step:** For square matrices of the same size, $\det(MN) = \det(M)\cdot\det(N)$. We find each determinant by the easiest route.
**Step:** The first matrix is upper triangular, so its determinant is the product of the diagonal: $1\cdot(-2)\cdot 3 = -6$.
**Step:** The second matrix is not triangular, but column $1$ is $3,\ 0,\ 0$. Expanding down it gives $3\cdot(-1)^{1+1}\begin{vmatrix} 2 & 6 \\ 1 & 5 \end{vmatrix} = 3(10 - 6) = 12$.
**Step:** $\det(A) = (-6)\cdot 12 = -72$.

---

:: id=determinant-products-inverses-05 kp=determinant-products-inverses d=3 section=determinant-products-inverses-sec1
? Let $A$ and $B$ be $3\times 3$ matrices with $\det(A) = 3$ and $\det(B) = -2$. Which statements are true?

I. $\det(AB) = -6$

II. $\det(BA) = -6$

III. $\det(A + B) = 1$

1. I only
2. I and II only
3. II and III only
4. All of them
5. None of them

**Correct:** 2

**Solution:**
**Step:** The product rule says $\det(MN) = \det(M)\cdot\det(N)$ for square matrices of the same size. It applies to a product in either order.
**Step:** I: $\det(AB) = 3\cdot(-2) = -6$, true. II: $\det(BA) = (-2)\cdot 3 = -6$, true. The matrices $AB$ and $BA$ may differ, but their determinants agree.
**Step:** III: there is no rule for a sum. $\det(A+B)$ is not $\det(A) + \det(B)$, and the given numbers do not fix it, so III is not true in general.
**Step:** So I and II are true and III is not, which is option 2.

---

:: id=determinant-products-inverses-06 kp=determinant-products-inverses d=4 section=determinant-products-inverses-sec1
? Let $A$ and $B$ be $4\times 4$ matrices with $\det(A) = 3$ and $\det(B) = -2$. Find $\det(A\,B^T A)$.

**Answer:** -18

**Solution:**
**Step:** The product rule extends to three factors: $\det(MNP) = \det(M)\det(N)\det(P)$. Apply it with $M = A$, $N = B^T$, $P = A$.
**Step:** This gives $\det(A\,B^T A) = \det(A)\cdot\det(B^T)\cdot\det(A)$.
**Step:** The transpose does not change a determinant, so $\det(B^T) = \det(B) = -2$.
**Step:** $\det(A\,B^T A) = 3\cdot(-2)\cdot 3 = -18$.

---

:: id=determinant-products-inverses-07 kp=determinant-products-inverses d=1 section=determinant-products-inverses-sec2
? Find $\det(A^{-1})$ for

$$A = \begin{bmatrix} 3 & -2 \\ 4 & 5 \end{bmatrix}.$$

**Answer:** 1/23

**Solution:**
**Step:** For an invertible matrix, $\det(A^{-1}) = \dfrac{1}{\det(A)}$, so we find $\det(A)$ first.
**Step:** For a $2\times 2$ matrix, $\det\begin{bmatrix} a & b \\ c & d \end{bmatrix} = ad - bc$, so $\det(A) = 3\cdot 5 - (-2)\cdot 4 = 15 + 8 = 23$.
**Step:** $\det(A) \neq 0$, so $A$ is invertible and $\det(A^{-1}) = \dfrac{1}{23}$.

---

:: id=determinant-products-inverses-08 kp=determinant-products-inverses d=2 section=determinant-products-inverses-sec2
? Let $A$ be an invertible $3\times 3$ matrix with $\det(A) = -4$. Find $\det(A^{-1})$.

**Answer:** -1/4

**Solution:**
**Step:** Since $A\,A^{-1} = I$, the product rule gives $\det(A)\cdot\det(A^{-1}) = \det(I) = 1$, so $\det(A^{-1}) = \dfrac{1}{\det(A)}$.
**Step:** Here $\det(A) = -4$, which is not $0$, so the inverse exists.
**Step:** $\det(A^{-1}) = \dfrac{1}{-4} = -\dfrac{1}{4}$. The reciprocal keeps the sign.

---

:: id=determinant-products-inverses-09 kp=determinant-products-inverses d=3 section=determinant-products-inverses-sec2
? Find $\det(A^{-1})$ for

$$A = \begin{bmatrix} 2 & -1 & 3 \\ 1 & 0 & 4 \\ -3 & 5 & 1 \end{bmatrix}.$$

**Answer:** -1/12

**Solution:**
**Step:** For an invertible matrix, $\det(A^{-1}) = \dfrac{1}{\det(A)}$, so we find $\det(A)$ first.
**Step:** Column $2$ contains a $0$, so expand down it. Entry $-1$ is at $(1,2)$ with sign $-1$, and entry $5$ is at $(3,2)$ with sign $-1$.
**Step:** $\det(A) = (-1)(-1)\begin{vmatrix} 1 & 4 \\ -3 & 1 \end{vmatrix} + 5\cdot(-1)\begin{vmatrix} 2 & 3 \\ 1 & 4 \end{vmatrix} = 1\cdot 13 - 5\cdot 5 = 13 - 25 = -12$.
**Step:** $\det(A) \neq 0$, so $\det(A^{-1}) = \dfrac{1}{-12} = -\dfrac{1}{12}$.

---

:: id=determinant-products-inverses-10 kp=determinant-products-inverses d=3 section=determinant-products-inverses-sec2
? Let $A$ and $B$ be $4\times 4$ matrices with $\det(A) = 5$ and $\det(B) = -10$, and suppose $A$ is invertible. Find $\det(A^{-1}B)$.

**Answer:** -2

**Solution:**
**Step:** The product rule gives $\det(A^{-1}B) = \det(A^{-1})\cdot\det(B)$.
**Step:** For an invertible matrix, $\det(A^{-1}) = \dfrac{1}{\det(A)}$, so $\det(A^{-1}) = \dfrac{1}{5}$.
**Step:** $\det(A^{-1}B) = \dfrac{1}{5}\cdot(-10) = -2$.
**Step:** The result is $\dfrac{\det(B)}{\det(A)}$: an inverse in a product divides by its determinant.

---

:: id=determinant-products-inverses-11 kp=determinant-products-inverses d=4 section=determinant-products-inverses-sec2
? Let $A$ and $B$ be invertible $3\times 3$ matrices with $\det(A) = 2$ and $\det(B) = -5$. Find $\det(A^{-1}B^T A^2)$.

**Answer:** -10

**Solution:**
**Step:** The product rule extends to several factors: the determinant of a product is the product of the determinants. We split $A^{-1}B^T A^2$ into $A^{-1}$, $B^T$ and $A^2 = A\cdot A$.
**Step:** The inverse gives $\det(A^{-1}) = \dfrac{1}{\det(A)} = \dfrac{1}{2}$. The transpose gives $\det(B^T) = \det(B) = -5$. The square gives $\det(A^2) = 2\cdot 2 = 4$.
**Step:** $\det(A^{-1}B^T A^2) = \dfrac{1}{2}\cdot(-5)\cdot 4$.
**Step:** $\dfrac{1}{2}\cdot 4 = 2$, so the result is $2\cdot(-5) = -10$.

---

:: id=determinant-products-inverses-12 kp=determinant-products-inverses d=3 section=determinant-products-inverses-sec3
? Find

$$\begin{vmatrix} 84 & 17 & 60 \\ 3 & 9 & 2 \\ 84 & 17 & 59 \end{vmatrix}.$$

**Answer:** -705

**Solution:**
**Step:** Rows $1$ and $3$ differ only in the last entry. Write row $3$ as $(84,\ 17,\ 60) + (0,\ 0,\ -1)$, which is row $1$ plus a leftover row.
**Step:** By linearity in row $3$, the determinant splits into $\begin{vmatrix} 84 & 17 & 60 \\ 3 & 9 & 2 \\ 84 & 17 & 60 \end{vmatrix} + \begin{vmatrix} 84 & 17 & 60 \\ 3 & 9 & 2 \\ 0 & 0 & -1 \end{vmatrix}$.
**Step:** The first has two equal rows, so it is $0$. The second expands along row $3$ to $-1\cdot(-1)^{3+3}\begin{vmatrix} 84 & 17 \\ 3 & 9 \end{vmatrix}$.
**Step:** $\begin{vmatrix} 84 & 17 \\ 3 & 9 \end{vmatrix} = 756 - 51 = 705$, so the answer is $0 + (-1)(705) = -705$.

---

:: id=determinant-products-inverses-13 kp=determinant-products-inverses d=2 section=determinant-products-inverses-sec3
? Given

$$\begin{vmatrix} a - 1 & 4 \\ b & -3 \end{vmatrix} = 6,$$

find

$$\begin{vmatrix} a + 2 & 4 \\ b + 5 & -3 \end{vmatrix}.$$

**Answer:** -23

**Solution:**
**Step:** Only column $1$ changed: it was $(a-1,\ b)$ and is now $(a+2,\ b+5)$. We write it as $(a-1,\ b) + (3,\ 5)$.
**Step:** By linearity in column $1$, the new determinant is $\begin{vmatrix} a-1 & 4 \\ b & -3 \end{vmatrix} + \begin{vmatrix} 3 & 4 \\ 5 & -3 \end{vmatrix}$.
**Step:** The first determinant is the given $6$. The second is $3\cdot(-3) - 4\cdot 5 = -9 - 20 = -29$.
**Step:** The answer is $6 + (-29) = -23$.

---

:: id=determinant-products-inverses-14 kp=determinant-products-inverses d=3 section=determinant-products-inverses-sec3
? Given

$$\begin{vmatrix} u & 2 & 5 \\ v & 1 & 0 \\ w & 3 & 4 \end{vmatrix} = 7,$$

find

$$\begin{vmatrix} u & 2 & 5 \\ v & 1 & 0 \\ w + 2 & 3 & 4 \end{vmatrix}.$$

**Answer:** -3

**Solution:**
**Step:** Only the entry in position $(3,1)$ changed, so only column $1$ changed: it was $(u,\ v,\ w)$ and is now $(u,\ v,\ w+2)$. We write it as $(u,\ v,\ w) + (0,\ 0,\ 2)$.
**Step:** By linearity in column $1$, the new determinant is $\begin{vmatrix} u & 2 & 5 \\ v & 1 & 0 \\ w & 3 & 4 \end{vmatrix} + \begin{vmatrix} 0 & 2 & 5 \\ 0 & 1 & 0 \\ 2 & 3 & 4 \end{vmatrix}$. The first is the given $7$.
**Step:** Expand the second down column $1$. Only the $2$ at position $(3,1)$ survives, with sign $(-1)^{3+1} = +1$, so it equals $2\begin{vmatrix} 2 & 5 \\ 1 & 0 \end{vmatrix} = 2(0 - 5) = -10$.
**Step:** The answer is $7 + (-10) = -3$.

---

:: id=determinant-products-inverses-15 kp=determinant-products-inverses d=3 section=determinant-products-inverses-sec3
? Given

$$\begin{vmatrix} a & b \\ c & d \end{vmatrix} = 6,$$

find

$$\begin{vmatrix} a + c & b + d \\ c & d \end{vmatrix}.$$

**Answer:** 6

**Solution:**
**Step:** Only row $1$ changed: it was $(a,\ b)$ and is now $(a+c,\ b+d)$. We write it as $(a,\ b) + (c,\ d)$, and the leftover row is a copy of row $2$.
**Step:** By linearity in row $1$, the new determinant is $\begin{vmatrix} a & b \\ c & d \end{vmatrix} + \begin{vmatrix} c & d \\ c & d \end{vmatrix}$.
**Step:** The first determinant is the given $6$. The second has two equal rows, so it is $0$. (Check: $cd - dc = 0$.)
**Step:** The answer is $6 + 0 = 6$. Adding a copy of another row to a row leaves the determinant unchanged.

---

:: id=determinant-products-inverses-16 kp=determinant-products-inverses d=4 section=determinant-products-inverses-sec3
? Given

$$\begin{vmatrix} a & b & c \\ 1 & 2 & 0 \\ 0 & 1 & 3 \end{vmatrix} = 4,$$

find

$$\begin{vmatrix} a + 1 & b + 2 & c \\ 1 & 2 & 0 \\ 0 & 1 & 3 \end{vmatrix}.$$

**Answer:** 4

**Solution:**
**Step:** Only row $1$ changed: it was $(a,\ b,\ c)$ and is now $(a+1,\ b+2,\ c)$. We write it as $(a,\ b,\ c) + (1,\ 2,\ 0)$.
**Step:** By linearity in row $1$, the new determinant is $\begin{vmatrix} a & b & c \\ 1 & 2 & 0 \\ 0 & 1 & 3 \end{vmatrix} + \begin{vmatrix} 1 & 2 & 0 \\ 1 & 2 & 0 \\ 0 & 1 & 3 \end{vmatrix}$.
**Step:** The first determinant is the given $4$. In the second, the leftover row $(1,\ 2,\ 0)$ equals row $2$, so two rows are equal and the determinant is $0$.
**Step:** The answer is $4 + 0 = 4$.

:: id=determinant-3x3-01 kp=determinant-3x3 d=2 section=determinant-3x3-sec1
? **From Algebra Exercise Sheet "Matrices" #18(a).** Calculate

$$\begin{vmatrix} 0 & -1 & 3 \\ 2 & -6 & 4 \\ 3 & 1 & 2 \end{vmatrix}.$$

**Answer:** 52

**Solution:**
**Step:** Expand along the top row: $\det = a_{11}M_{11} - a_{12}M_{12} + a_{13}M_{13}$, where each minor is the $2 \times 2$ determinant left after deleting that entry's row and column. The top row is $0,\ -1,\ 3$.
**Step:** $M_{11} = (-6)(2) - 4\cdot 1 = -16$, but it is multiplied by $0$, so that term is $0$. $M_{12} = 2\cdot 2 - 4\cdot 3 = -8$. $M_{13} = 2\cdot 1 - (-6)\cdot 3 = 20$.
**Step:** $\det = 0 - (-1)(-8) + 3\cdot 20 = -8 + 60 = 52$. The middle term is $-(-1)(-8) = -8$: two minus signs from the formula and the entry, then the minor's own sign.

---

:: id=determinant-3x3-02 kp=determinant-3x3 d=2 section=determinant-3x3-sec1
? **From Algebra Exercise Sheet "Matrices" #18(b).** Calculate

$$\begin{vmatrix} 7 & 2 & 8 \\ 1 & -5 & 1 \\ 2 & 64 & 4 \end{vmatrix}.$$

**Answer:** 0

**Solution:**
**Step:** Expand along the top row: $\det = a_{11}M_{11} - a_{12}M_{12} + a_{13}M_{13}$ with top row $7,\ 2,\ 8$.
**Step:** $M_{11} = (-5)(4) - 1\cdot 64 = -84$. $M_{12} = 1\cdot 4 - 1\cdot 2 = 2$. $M_{13} = 1\cdot 64 - (-5)(2) = 74$.
**Step:** $\det = 7(-84) - 2\cdot 2 + 8\cdot 74 = -588 - 4 + 592 = 0$.
**Step:** A zero determinant means the matrix is singular. Large numbers cancelling like this is a good sign that the arithmetic is right, since the result is a small number.

---

:: id=determinant-3x3-03 kp=determinant-3x3 d=3 section=determinant-3x3-sec1
? **From Algebra Exercise Sheet "Matrices" #30(c).** Find the volume of the parallelepiped spanned by the vectors $(1, 3, 0)$, $(2, -1, -1)$ and $(4, 1, 0)$.

**Answer:** 11

**Solution:**
**Step:** The volume of the parallelepiped spanned by three vectors is $|\det M|$, where $M$ has the three vectors as its columns. This is the three-dimensional version of "area of a parallelogram $= |\det|$".
**Step:** Here
$$M = \begin{bmatrix} 1 & 2 & 4 \\ 3 & -1 & 1 \\ 0 & -1 & 0 \end{bmatrix}.$$
**Step:** Expand along the top row: $M_{11} = (-1)(0) - 1\cdot(-1) = 1$, $M_{12} = 3\cdot 0 - 1\cdot 0 = 0$, $M_{13} = 3\cdot(-1) - (-1)\cdot 0 = -3$.
**Step:** $\det M = 1\cdot 1 - 2\cdot 0 + 4\cdot(-3) = 1 - 12 = -11$. A volume cannot be negative, so the volume is $|-11| = 11$.

---

:: id=determinant-3x3-04 kp=determinant-3x3 d=1 section=determinant-3x3-sec1
? **From Algebra Exercise Sheet "Linear Algebra" #30(a).** Calculate

$$\begin{vmatrix} -3 & 0 & 7 \\ 2 & 5 & 1 \\ -1 & 0 & 5 \end{vmatrix}.$$

**Answer:** -40

**Solution:**
**Step:** Expand along the top row: $\det = a_{11}M_{11} - a_{12}M_{12} + a_{13}M_{13}$ with top row $-3,\ 0,\ 7$. The middle entry is $0$, so its term vanishes and we do not need $M_{12}$.
**Step:** $M_{11} = 5\cdot 5 - 1\cdot 0 = 25$ and $M_{13} = 2\cdot 0 - 5\cdot(-1) = 5$.
**Step:** $\det = (-3)(25) - 0 + 7\cdot 5 = -75 + 35 = -40$.

---

:: id=determinant-3x3-05 kp=determinant-3x3 d=2 section=determinant-3x3-sec1
? **From Algebra Exercise Sheet "Linear Algebra" #30(b).** Calculate

$$\begin{vmatrix} 3 & 3 & 1 \\ 1 & 0 & -4 \\ 1 & -3 & 5 \end{vmatrix}.$$

**Answer:** -66

**Solution:**
**Step:** Expand along the top row $3,\ 3,\ 1$ with signs $+,-,+$.
**Step:** $M_{11} = 0\cdot 5 - (-4)(-3) = -12$. $M_{12} = 1\cdot 5 - (-4)\cdot 1 = 9$. $M_{13} = 1\cdot(-3) - 0\cdot 1 = -3$.
**Step:** $\det = 3(-12) - 3\cdot 9 + 1\cdot(-3) = -36 - 27 - 3 = -66$.

---

:: id=determinant-3x3-06 kp=determinant-3x3 d=3 section=determinant-3x3-sec1
? **From Algebra Exercise Sheet "Linear Algebra" #30(c).** Find the value of

$$\begin{vmatrix} 1 & k & k^2 \\ 1 & k & k^2 \\ 1 & k & k^2 \end{vmatrix}.$$

**Answer:** 0

**Solution:**
**Step:** Expand along the top row $1,\ k,\ k^2$ with signs $+,-,+$, keeping $k$ as a letter.
**Step:** Every minor is a $2 \times 2$ determinant with two equal rows, so each is zero.
**Step:** Explicitly, $M_{11} = k\cdot k^2 - k^2\cdot k = 0$, $M_{12} = 1\cdot k^2 - k^2\cdot 1 = 0$ and $M_{13} = 1\cdot k - k\cdot 1 = 0$.
**Step:** So $\det = 1\cdot 0 - k\cdot 0 + k^2\cdot 0 = 0$ for every $k$. The three rows are identical, which is why the answer does not depend on $k$.

---

:: id=determinant-3x3-07 kp=determinant-3x3 d=4 section=determinant-3x3-sec1
? **From Algebra Exercise Sheet "Linear Algebra" #30(d).** Expand

$$\begin{vmatrix} k+1 & k-1 & 7 \\ 2 & k-3 & 4 \\ 5 & k+1 & k \end{vmatrix}$$

as a polynomial in $k$.

**Answer:** k^3-8k^2-10k+95

**Solution:**
**Step:** Expand along the top row $k+1,\ k-1,\ 7$, keeping each minor as an expression in $k$.
**Step:** $M_{11} = (k-3)k - 4(k+1) = k^2 - 7k - 4$. $M_{12} = 2k - 4\cdot 5 = 2k - 20$. $M_{13} = 2(k+1) - 5(k-3) = -3k + 17$.
**Step:** $\det = (k+1)(k^2 - 7k - 4) - (k-1)(2k - 20) + 7(-3k + 17)$.
**Step:** The three products are $k^3 - 6k^2 - 11k - 4$, then $-(2k^2 - 22k + 20) = -2k^2 + 22k - 20$, then $-21k + 119$.
**Step:** Add like terms: $k^3 - 8k^2 + (-11 + 22 - 21)k + (-4 - 20 + 119) = k^3 - 8k^2 - 10k + 95$.

---

:: id=determinant-3x3-08 kp=determinant-3x3 d=4 section=determinant-3x3-sec1
? **From Algebra Exercise Sheet "Linear Algebra" #30(f).** Show that

$$\begin{vmatrix} 1 & a & a^2 \\ 1 & b & b^2 \\ 1 & c & c^2 \end{vmatrix}$$

factorises into three simple factors. Enter the product $(b-a)(c-a)(\ldots)$ with the missing third factor filled in, as the full product.

**Answer:** (b-a)(c-a)(c-b)

**Solution:**
**Step:** Expand along the top row $1,\ a,\ a^2$: $\det = 1\cdot M_{11} - a M_{12} + a^2 M_{13}$.
**Step:** $M_{11} = bc^2 - b^2c = bc(c - b)$. $M_{12} = c^2 - b^2 = (c-b)(c+b)$. $M_{13} = c - b$.
**Step:** Every term contains $(c - b)$, so factor it out: $\det = (c-b)\,[\,bc - a(c+b) + a^2\,]$.
**Step:** Inside the bracket, $bc - ac - ab + a^2 = c(b - a) - a(b - a) = (b - a)(c - a)$.
**Step:** So $\det = (b-a)(c-a)(c-b)$. It is zero exactly when two of $a, b, c$ are equal, which makes two rows equal.

---

:: id=determinant-3x3-09 kp=determinant-3x3 d=4 section=determinant-3x3-sec1
? **From Algebra Exercise Sheet "Matrices" #18(e).** Expand

$$\begin{vmatrix} a & b & c \\ b & c & a \\ c & a & b \end{vmatrix}$$

and enter the result as a polynomial in $a, b, c$.

**Answer:** 3abc-a^3-b^3-c^3

**Solution:**
**Step:** Expand along the top row $a,\ b,\ c$ with signs $+,-,+$.
**Step:** $M_{11} = cb - a\cdot a = bc - a^2$. $M_{12} = b\cdot b - a\cdot c = b^2 - ac$. $M_{13} = ba - cc = ab - c^2$.
**Step:** $\det = a(bc - a^2) - b(b^2 - ac) + c(ab - c^2) = abc - a^3 - b^3 + abc + abc - c^3$.
**Step:** The three terms $abc$ add up to $3abc$, so $\det = 3abc - a^3 - b^3 - c^3$.

---

:: id=determinant-3x3-10 kp=determinant-3x3 d=1 section=determinant-3x3-sec1
? Calculate

$$\begin{vmatrix} 3 & 0 & 0 \\ 0 & -2 & 0 \\ 0 & 0 & 5 \end{vmatrix}.$$

**Answer:** -30

**Solution:**
**Step:** Expand along the top row $3,\ 0,\ 0$: $\det = 3M_{11} - 0\cdot M_{12} + 0\cdot M_{13}$. Only the first term can survive.
**Step:** $M_{11} = \begin{vmatrix} -2 & 0 \\ 0 & 5 \end{vmatrix} = (-2)(5) - 0 = -10$.
**Step:** $\det = 3\cdot(-10) = -30$. This equals the product of the diagonal entries $3 \cdot (-2) \cdot 5$, which is no accident for a diagonal matrix.

---

:: id=determinant-3x3-11 kp=determinant-3x3 d=2 section=determinant-3x3-sec1
? Calculate

$$\begin{vmatrix} 4 & -1 & 2 \\ 3 & 0 & 5 \\ 1 & 2 & -3 \end{vmatrix}.$$

**Answer:** -42

**Solution:**
**Step:** Expand along the top row $4,\ -1,\ 2$ with signs $+,-,+$.
**Step:** $M_{11} = 0\cdot(-3) - 5\cdot 2 = -10$. $M_{12} = 3(-3) - 5\cdot 1 = -14$. $M_{13} = 3\cdot 2 - 0\cdot 1 = 6$.
**Step:** $\det = 4(-10) - (-1)(-14) + 2\cdot 6 = -40 - 14 + 12 = -42$.
**Step:** Watch the middle term: the formula's minus sign, the entry $-1$ and the minor $-14$ combine to $-(-1)(-14) = -14$.

---

:: id=determinant-3x3-12 kp=determinant-3x3 d=1 section=determinant-3x3-sec2
? Which statements are true for the matrix $F$?

I. $\det(F) = 46$

II. $F$ is singular

III. $F$ is not singular

$$F = \begin{bmatrix} 3 & 1 & 2 \\ 0 & 4 & 1 \\ 2 & 0 & 5 \end{bmatrix}$$

1. I only
2. II only
3. I and II only
4. I and III only
5. None of them

**Correct:** 4

**Solution:**
**Step:** A square matrix is singular exactly when its determinant is $0$, so compute $\det(F)$ by the top row.
**Step:** $\det(F) = 3(4\cdot 5 - 1\cdot 0) - 1(0\cdot 5 - 1\cdot 2) + 2(0\cdot 0 - 4\cdot 2) = 3\cdot 20 + 2 - 16 = 46$.
**Step:** So I is true. The determinant is not $0$, so $F$ is not singular: II is false and III is true. The answer is I and III only.

---

:: id=determinant-3x3-13 kp=determinant-3x3 d=2 section=determinant-3x3-sec2
? Which statements are true for the matrix $G$?

I. $\det(G) = 0$

II. $\det(G) = 5$

III. $G$ is singular

$$G = \begin{bmatrix} 1 & -2 & 3 \\ 2 & -4 & 6 \\ 0 & 5 & 1 \end{bmatrix}$$

1. I only
2. I and III only
3. II only
4. II and III only
5. III only

**Correct:** 2

**Solution:**
**Step:** Singular means $\det = 0$. Expand along the top row: $\det(G) = 1(-4\cdot 1 - 6\cdot 5) - (-2)(2\cdot 1 - 6\cdot 0) + 3(2\cdot 5 - (-4)\cdot 0)$.
**Step:** That is $1\cdot(-34) + 2\cdot 2 + 3\cdot 10 = -34 + 4 + 30 = 0$.
**Step:** The determinant is $0$, so I is true and $G$ is singular, so III is true. II is false. The answer is I and III only. (Row 2 is twice row 1, which is why the determinant is zero.)

---

:: id=determinant-3x3-14 kp=determinant-3x3 d=2 section=determinant-3x3-sec3
? The matrix

$$\begin{bmatrix} 1 & 3 & -2 \\ 4 & 2 & k \\ 0 & 1 & 3 \end{bmatrix}$$

is singular. Find $k$.

**Answer:** -38

**Solution:**
**Step:** Singular means $\det = 0$. Expand along the top row with $k$ in place: $\det = 1(2\cdot 3 - k\cdot 1) - 3(4\cdot 3 - k\cdot 0) + (-2)(4\cdot 1 - 2\cdot 0)$.
**Step:** That is $(6 - k) - 36 - 8 = -k - 38$.
**Step:** Setting $-k - 38 = 0$ gives $k = -38$.

---

:: id=determinant-3x3-15 kp=determinant-3x3 d=2 section=determinant-3x3-sec3
? The determinant of

$$\begin{bmatrix} 3 & 1 & k \\ 0 & 2 & 1 \\ 1 & -1 & 4 \end{bmatrix}$$

is $10$. Find $k$.

**Answer:** 9

**Solution:**
**Step:** Expand along the top row with $k$ left in: $\det = 3(2\cdot 4 - 1\cdot(-1)) - 1(0\cdot 4 - 1\cdot 1) + k(0\cdot(-1) - 2\cdot 1)$.
**Step:** That is $3\cdot 9 - 1\cdot(-1) + k\cdot(-2) = 27 + 1 - 2k = 28 - 2k$.
**Step:** Set $28 - 2k = 10$, so $2k = 18$ and $k = 9$. Check: $28 - 18 = 10$ ✓.

---

:: id=determinant-3x3-16 kp=determinant-3x3 d=4 section=determinant-3x3-sec3
? The matrix

$$\begin{bmatrix} k & 1 & 2 \\ 3 & k & 0 \\ 1 & 0 & 1 \end{bmatrix}$$

is singular. Find both possible values of $k$.

**Input:**
**Answer:** 3
**Input:**
**Answer:** -1
**Order:** any

**Solution:**
**Step:** Singular means $\det = 0$. Expand along the top row with $k$ left in: $\det = k(k\cdot 1 - 0\cdot 0) - 1(3\cdot 1 - 0\cdot 1) + 2(3\cdot 0 - k\cdot 1)$.
**Step:** That is $k^2 - 3 - 2k$, so the condition is $k^2 - 2k - 3 = 0$.
**Step:** Factor: $(k - 3)(k + 1) = 0$, so $k = 3$ or $k = -1$.
**Step:** An unknown that appears in two entries can give a quadratic in the determinant, and then there are two answers.

---

:: id=determinant-3x3-17 kp=determinant-3x3 d=2 section=determinant-3x3-sec3
? The determinant of

$$\begin{bmatrix} 1 & k & 0 \\ 2 & 1 & 3 \\ 0 & 4 & 1 \end{bmatrix}$$

is $-1$. Find $k$.

**Answer:** -5

**Solution:**
**Step:** Expand along the top row with $k$ left in: $\det = 1(1\cdot 1 - 3\cdot 4) - k(2\cdot 1 - 3\cdot 0) + 0$.
**Step:** The first minor is $-11$ and the second term is $-k\cdot 2$, so $\det = -11 - 2k$, a linear expression in $k$.
**Step:** Set $-11 - 2k = -1$, so $-2k = 10$ and $k = -5$. Check by putting it back: $-11 + 10 = -1$ ✓.

---

:: id=determinant-3x3-18 kp=determinant-3x3 d=5 section=determinant-3x3-sec3
? The matrix

$$\begin{bmatrix} a & 1 & 1 \\ 1 & a & 1 \\ 1 & 1 & a \end{bmatrix}$$

is singular. Find both possible values of $a$.

**Input:**
**Answer:** 1
**Input:**
**Answer:** -2
**Order:** any

**Solution:**
**Step:** Singular means $\det = 0$. Expand along the top row with $a$ left in: $\det = a(a^2 - 1) - 1(a - 1) + 1(1 - a)$.
**Step:** Multiply out: $a^3 - a - a + 1 + 1 - a = a^3 - 3a + 2$.
**Step:** Solve $a^3 - 3a + 2 = 0$. Try $a = 1$: $1 - 3 + 2 = 0$, so $(a - 1)$ is a factor, and dividing gives $(a - 1)(a^2 + a - 2) = (a - 1)^2(a + 2)$.
**Step:** The roots are $a = 1$ (a double root) and $a = -2$.
**Step:** Sanity check: at $a = 1$ all three rows are equal, and at $a = -2$ the three rows add up to the zero row. Either way the matrix cannot be invertible.

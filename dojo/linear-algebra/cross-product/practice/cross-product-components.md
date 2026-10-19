:: id=cross-product-components-01 kp=cross-product-components d=1 section=cross-product-components-sec1
? Let $\vec u = \left(\dfrac12, 4, 6\right)$ and $\vec v = (0, -3, 2)$. Find $\vec u\times\vec v$.

**Answer:** \begin{pmatrix} 26 \\ -1 \\ -\frac{3}{2} \end{pmatrix}

**Solution:**
**Step:** The cross product of $\vec u = (u_1,u_2,u_3)$ and $\vec v = (v_1,v_2,v_3)$ is the determinant with $\mathbf i,\mathbf j,\mathbf k$ in the first row, expanded with signs $+,-,+$:
$$\vec u\times\vec v = (u_2v_3 - u_3v_2)\,\mathbf i - (u_1v_3 - u_3v_1)\,\mathbf j + (u_1v_2 - u_2v_1)\,\mathbf k.$$
**Step:** $\mathbf i$: $4\cdot 2 - 6\cdot(-3) = 8 + 18 = 26$.
**Step:** $\mathbf j$: $-\left(\dfrac12\cdot 2 - 6\cdot 0\right) = -(1 - 0) = -1$. Do not forget the minus sign in front of the $\mathbf j$ term.
**Step:** $\mathbf k$: $\dfrac12\cdot(-3) - 4\cdot 0 = -\dfrac32$. A fraction is fine, we simply keep it as one.
**Step:** So $\vec u\times\vec v = \left(26, -1, -\dfrac32\right)$. Check with $\vec v$: $0 + 3 - 3 = 0$ ✓.

---

:: id=cross-product-components-02 kp=cross-product-components d=1 section=cross-product-components-sec1
? Let $\vec u = (2, 5, 1)$ and $\vec v = (-3, 1, 4)$. Find $\vec u\times\vec v$.

**Answer:** \begin{pmatrix} 19 \\ -11 \\ 17 \end{pmatrix}

**Solution:**
**Step:** Expand the determinant with $\mathbf i,\mathbf j,\mathbf k$ in the first row, signs $+,-,+$: $\mathbf i$ gets $u_2v_3 - u_3v_2$, $\mathbf j$ gets $-(u_1v_3 - u_3v_1)$, $\mathbf k$ gets $u_1v_2 - u_2v_1$.
**Step:** $\mathbf i$: $5\cdot 4 - 1\cdot 1 = 19$. $\mathbf j$: $-\big(2\cdot 4 - 1\cdot(-3)\big) = -(8 + 3) = -11$. $\mathbf k$: $2\cdot 1 - 5\cdot(-3) = 2 + 15 = 17$.
**Step:** So $\vec u\times\vec v = (19, -11, 17)$. Check with $\vec u$: $38 - 55 + 17 = 0$ ✓.

---

:: id=cross-product-components-03 kp=cross-product-components d=1 section=cross-product-components-sec1
? Let $\vec u = (4, -2, 7)$ and $\vec v = (1, 3, -1)$. Find $\vec u\times\vec v$.

**Answer:** \begin{pmatrix} -19 \\ 11 \\ 14 \end{pmatrix}

**Solution:**
**Step:** Expand along the first row with signs $+,-,+$.
**Step:** $\mathbf i$: $(-2)(-1) - 7\cdot 3 = 2 - 21 = -19$.
**Step:** $\mathbf j$: $-\big(4\cdot(-1) - 7\cdot 1\big) = -(-4 - 7) = 11$. The inner bracket is $-11$, and the minus sign in front turns it into $+11$.
**Step:** $\mathbf k$: $4\cdot 3 - (-2)\cdot 1 = 12 + 2 = 14$.
**Step:** So $\vec u\times\vec v = (-19, 11, 14)$. Check with $\vec v$: $-19 + 33 - 14 = 0$ ✓.

---

:: id=cross-product-components-04 kp=cross-product-components d=2 section=cross-product-components-sec1
? Let $\vec u = (6, 0, -2)$ and $\vec v = (-1, 3, 5)$. Find $\vec u\times\vec v$.

**Answer:** \begin{pmatrix} 6 \\ -28 \\ 18 \end{pmatrix}

**Solution:**
**Step:** Expand along the first row with signs $+,-,+$: $\mathbf i$ gets $u_2v_3 - u_3v_2$, $\mathbf j$ gets $-(u_1v_3 - u_3v_1)$, $\mathbf k$ gets $u_1v_2 - u_2v_1$. A zero component just makes some products vanish.
**Step:** $\mathbf i$: $0\cdot 5 - (-2)(3) = 0 + 6 = 6$.
**Step:** $\mathbf j$: $-\big(6\cdot 5 - (-2)(-1)\big) = -(30 - 2) = -28$.
**Step:** $\mathbf k$: $6\cdot 3 - 0\cdot(-1) = 18$.
**Step:** So $\vec u\times\vec v = (6, -28, 18)$. Check with $\vec u$: $36 + 0 - 36 = 0$ ✓.

---

:: id=cross-product-components-05 kp=cross-product-components d=2 section=cross-product-components-sec1
? Let $\vec u = (1, 3, -2)$ and $\vec v = (4, 0, 5)$. Find $\vec v\times\vec u$ (note the order).

**Answer:** \begin{pmatrix} -15 \\ 13 \\ 12 \end{pmatrix}

**Solution:**
**Step:** The question asks for $\vec v\times\vec u$, so $\vec v$ goes in the second row of the determinant and $\vec u$ in the third. The order matters: swapping it flips the sign of the result.
**Step:** With $\vec v = (4, 0, 5)$ in the second row and $\vec u = (1, 3, -2)$ in the third: $\mathbf i$: $0\cdot(-2) - 5\cdot 3 = -15$. $\mathbf j$: $-\big(4\cdot(-2) - 5\cdot 1\big) = -(-8 - 5) = 13$. $\mathbf k$: $4\cdot 3 - 0\cdot 1 = 12$.
**Step:** So $\vec v\times\vec u = (-15, 13, 12)$. As a check, $\vec u\times\vec v$ would be $(15, -13, -12)$, the exact opposite.

---

:: id=cross-product-components-06 kp=cross-product-components d=2 section=cross-product-components-sec1
? Find $\vec a\times\vec b$ for $\vec a = -5\mathbf i + 2\mathbf j$ and $\vec b = 3\mathbf i + \mathbf j - 4\mathbf k$.

**Answer:** \begin{pmatrix} -8 \\ -20 \\ -11 \end{pmatrix}

**Solution:**
**Step:** First read off the components. A missing unit vector means a zero component: $\vec a = (-5, 2, 0)$ and $\vec b = (3, 1, -4)$.
**Step:** Expand the determinant along the first row with signs $+,-,+$.
**Step:** $\mathbf i$: $2\cdot(-4) - 0\cdot 1 = -8$. $\mathbf j$: $-\big((-5)(-4) - 0\cdot 3\big) = -20$. $\mathbf k$: $(-5)(1) - 2\cdot 3 = -5 - 6 = -11$.
**Step:** So $\vec a\times\vec b = (-8, -20, -11)$. Check with $\vec b$: $-24 - 20 + 44 = 0$ ✓.

---

:: id=cross-product-components-07 kp=cross-product-components d=2 section=cross-product-components-sec1
? Let $\vec u = (7, -3, 2)$ and $\vec v = (-2, 4, 6)$. Find $\vec u\times\vec v$.

**Answer:** \begin{pmatrix} -26 \\ -46 \\ 22 \end{pmatrix}

**Solution:**
**Step:** Expand the determinant along the first row with signs $+,-,+$: each of $\mathbf i$, $\mathbf j$, $\mathbf k$ gets the $2\times2$ determinant of the entries left when its column is covered.
**Step:** $\mathbf i$: cover the first column, leaving $-3, 2$ over $4, 6$, so $(-3)(6) - 2\cdot 4 = -18 - 8 = -26$.
**Step:** $\mathbf j$: cover the middle column, leaving $7, 2$ over $-2, 6$, so $-\big(7\cdot 6 - 2\cdot(-2)\big) = -(42 + 4) = -46$.
**Step:** $\mathbf k$: cover the last column, leaving $7, -3$ over $-2, 4$, so $7\cdot 4 - (-3)(-2) = 28 - 6 = 22$.
**Step:** So $\vec u\times\vec v = (-26, -46, 22)$. Check with $\vec u$: $-182 + 138 + 44 = 0$ ✓.

---

:: id=cross-product-components-08 kp=cross-product-components d=3 section=cross-product-components-sec2
? Let $\vec a = (2, 1, x)$ and $\vec b = (3, 0, x)$, with $|\vec a\times\vec b| = \sqrt{17}$. Find both values of $x$.

**Input:**
**Answer:** 2
**Input:**
**Answer:** -2
**Order:** any

**Solution:**
**Step:** Plan: compute $\vec a\times\vec b$ with $x$ left in, write its length as a square root of an expression in $x$, then set it equal to $\sqrt{17}$.
**Step:** $\mathbf i$: $1\cdot x - x\cdot 0 = x$. $\mathbf j$: $-(2x - x\cdot 3) = -(-x) = x$. $\mathbf k$: $2\cdot 0 - 1\cdot 3 = -3$. So $\vec a\times\vec b = (x, x, -3)$.
**Step:** The length is $\sqrt{x^2 + x^2 + 9} = \sqrt{2x^2 + 9}$.
**Step:** Setting $2x^2 + 9 = 17$ gives $x^2 = 4$, so $x = 2$ or $x = -2$. Both work, since the length depends only on $x^2$.

---

:: id=cross-product-components-09 kp=cross-product-components d=2 section=cross-product-components-sec2
? Let $\vec a = (x, 3, 1)$ and $\vec b = (x, 0, 2)$, with $|\vec a\times\vec b| = \sqrt{46}$. Find both values of $x$.

**Input:**
**Answer:** 1
**Input:**
**Answer:** -1
**Order:** any

**Solution:**
**Step:** Compute the cross product with $x$ left in, then its length.
**Step:** $\mathbf i$: $3\cdot 2 - 1\cdot 0 = 6$. $\mathbf j$: $-(x\cdot 2 - 1\cdot x) = -x$. $\mathbf k$: $x\cdot 0 - 3\cdot x = -3x$. So $\vec a\times\vec b = (6, -x, -3x)$.
**Step:** The length is $\sqrt{36 + x^2 + 9x^2} = \sqrt{36 + 10x^2}$. Setting this equal to $\sqrt{46}$ gives $10x^2 = 10$, so $x^2 = 1$.
**Step:** Taking square roots, $x = 1$ or $x = -1$. Both give the same length, because only $x^2$ appears.

---

:: id=cross-product-components-10 kp=cross-product-components d=4 section=cross-product-components-sec2
? Let $\vec a = (x, 1, 2)$ and $\vec b = (1, x, 0)$, with $|\vec a\times\vec b| = \sqrt{29}$. Find both values of $x$.

**Input:**
**Answer:** 2
**Input:**
**Answer:** -2
**Order:** any

**Solution:**
**Step:** Compute the cross product with $x$ left in: $\mathbf i$: $1\cdot 0 - 2\cdot x = -2x$. $\mathbf j$: $-(x\cdot 0 - 2\cdot 1) = 2$. $\mathbf k$: $x\cdot x - 1\cdot 1 = x^2 - 1$. So $\vec a\times\vec b = (-2x, 2, x^2 - 1)$.
**Step:** The squared length is $4x^2 + 4 + (x^2 - 1)^2 = 4x^2 + 4 + x^4 - 2x^2 + 1 = x^4 + 2x^2 + 5$.
**Step:** Setting this equal to $29$ gives $x^4 + 2x^2 - 24 = 0$. This is a quadratic in $x^2$. Let $u = x^2$: $u^2 + 2u - 24 = (u + 6)(u - 4) = 0$, so $u = 4$ or $u = -6$.
**Step:** A square cannot be negative, so $x^2 = 4$ and $x = 2$ or $x = -2$. Check with $x = 2$: the cross product is $(-4, 2, 3)$ and $16 + 4 + 9 = 29$ ✓.

---

:: id=cross-product-components-11 kp=cross-product-components d=4 section=cross-product-components-sec1
? Let $\vec u = \left(\dfrac32, -2, \dfrac12\right)$ and $\vec v = (4, 6, -3)$. Find $\vec u\times\vec v$.

**Answer:** \begin{pmatrix} 3 \\ \frac{13}{2} \\ 17 \end{pmatrix}

**Solution:**
**Step:** Expand along the first row with signs $+,-,+$. We keep the fractions exactly and simplify at each coefficient.
**Step:** $\mathbf i$: $(-2)(-3) - \dfrac12\cdot 6 = 6 - 3 = 3$.
**Step:** $\mathbf j$: $-\left(\dfrac32\cdot(-3) - \dfrac12\cdot 4\right) = -\left(-\dfrac92 - 2\right) = \dfrac{13}{2}$.
**Step:** $\mathbf k$: $\dfrac32\cdot 6 - (-2)\cdot 4 = 9 + 8 = 17$.
**Step:** So $\vec u\times\vec v = \left(3, \dfrac{13}{2}, 17\right)$. Check with $\vec v$: $12 + 39 - 51 = 0$ ✓.

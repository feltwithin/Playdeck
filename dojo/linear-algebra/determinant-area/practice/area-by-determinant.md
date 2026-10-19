:: id=determinant-area-01 kp=area-by-determinant d=2 section=area-by-determinant-sec1
? **From Algebra Exercise Sheet "Matrices" #30(a).** Find the area of the parallelogram spanned by the vectors $(1, 2)$ and $(3, 4)$.

**Answer:** 2

**Solution:**
**Step:** The area of the parallelogram spanned by $\vec{u}$ and $\vec{v}$ is $|\det M|$, where $M$ has $\vec{u}$ and $\vec{v}$ as its columns, and for a $2 \times 2$ matrix $\det\begin{bmatrix} a & c \\ b & d \end{bmatrix} = ad - cb$.
**Step:** Here $M = \begin{bmatrix} 1 & 3 \\ 2 & 4 \end{bmatrix}$, so $\det M = 1 \cdot 4 - 3 \cdot 2 = 4 - 6 = -2$.
**Step:** An area cannot be negative, so we take the absolute value: the area is $|-2| = 2$.

---

:: id=determinant-area-02 kp=area-by-determinant d=3 section=area-by-determinant-sec3
? **From Algebra Exercise Sheet "Matrices" #21.** Find the area of the triangle with vertices $(1, 2)$, $(2, 3)$ and $(3, 5)$.

Enter the exact value (a fraction or decimal).

**Answer:** \frac{1}{2}

**Solution:**
**Step:** A triangle with two sides $\vec{u}$, $\vec{v}$ leaving one corner has area $\tfrac12|\det M|$, where $M$ has $\vec{u}$ and $\vec{v}$ as columns. Given three corners, we pick one and subtract its coordinates from the other two to get those sides.
**Step:** From the corner $(1, 2)$ the sides are $\vec{u} = (2-1,\ 3-2) = (1, 1)$ and $\vec{v} = (3-1,\ 5-2) = (2, 3)$.
**Step:** $\det M = 1 \cdot 3 - 2 \cdot 1 = 1$, so the parallelogram has area $1$ and the triangle has half of it: $\tfrac12$.
**Step:** Check by size: the three corners lie in a box of area $2 \cdot 3 = 6$, and a triangle of area $\tfrac12$ is a thin sliver, which fits because the three points are almost on one line.

---

:: id=determinant-area-03 kp=area-by-determinant d=2 section=area-by-determinant-sec1
? **From Algebra Exercise Sheet "Linear Algebra" #34(a).** (The sheet also asks for a drawing, which is omitted here.) Let $\vec{v} = (3, 2)$ and $\vec{w} = (1, 4)$. Find the area of the parallelogram with edges $\vec{v}$ and $\vec{w}$.

**Answer:** 10

**Solution:**
**Step:** The parallelogram with edges $\vec{v}$ and $\vec{w}$ has area $|\det M|$ with $M = \begin{bmatrix} \vec{v} & \vec{w} \end{bmatrix}$, and $\det\begin{bmatrix} a & c \\ b & d \end{bmatrix} = ad - cb$.
**Step:** Here $M = \begin{bmatrix} 3 & 1 \\ 2 & 4 \end{bmatrix}$, so $\det M = 3 \cdot 4 - 1 \cdot 2 = 12 - 2 = 10$.
**Step:** The determinant is positive, so the area is $10$.

---

:: id=determinant-area-04 kp=area-by-determinant d=3 section=area-by-determinant-sec3
? **From Algebra Exercise Sheet "Linear Algebra" #34(b).** (The sheet also asks for a drawing, which is omitted here.) Let $\vec{v} = (3, 2)$ and $\vec{w} = (1, 4)$. Find the area of the triangle with sides $\vec{v}$, $\vec{w}$ and $\vec{v} + \vec{w}$.

**Answer:** 5

**Solution:**
**Step:** A triangle with sides $\vec{v}$ and $\vec{w}$ placed one after the other has third side $\vec{v} + \vec{w}$. Together with a copy of itself it makes the parallelogram spanned by $\vec{v}$ and $\vec{w}$, with $\vec{v} + \vec{w}$ as its diagonal. So the triangle's area is $\tfrac12|\det M|$ with $M = \begin{bmatrix} \vec{v} & \vec{w} \end{bmatrix}$.
**Step:** Check that the sides fit: $\vec{v} = (3, 2)$ followed by $\vec{w} = (1, 4)$ ends at $(4, 6) = \vec{v} + \vec{w}$, so the closing side is $\vec{v} + \vec{w}$, as the problem says.
**Step:** Put the vectors in the columns, $M = \begin{bmatrix} 3 & 1 \\ 2 & 4 \end{bmatrix}$. Then $\det M = 3 \cdot 4 - 1 \cdot 2 = 10$, so the parallelogram has area $10$.
**Step:** The diagonal splits the parallelogram into two identical triangles, so the triangle has area $\tfrac12 \cdot 10 = 5$.

---

:: id=determinant-area-05 kp=area-by-determinant d=4 section=area-by-determinant-sec3
? **From Algebra Exercise Sheet "Linear Algebra" #34(c).** (The sheet also asks for a drawing, which is omitted here.) Let $\vec{v} = (3, 2)$ and $\vec{w} = (1, 4)$. Find the area of the triangle with sides $\vec{v}$, $\vec{w}$ and $\vec{w} - \vec{v}$.

**Answer:** 5

**Solution:**
**Step:** If two sides of a triangle leave the same corner as $\vec{v}$ and $\vec{w}$, the third side joins their tips, and that side is $\vec{w} - \vec{v}$. So this is the triangle with corners at the origin, at $\vec{v}$ and at $\vec{w}$, and its area is $\tfrac12|\det M|$ with $M = \begin{bmatrix} \vec{v} & \vec{w} \end{bmatrix}$.
**Step:** Check that the sides really are $\vec{v}$, $\vec{w}$ and $\vec{w} - \vec{v} = (-2, 2)$: going from the tip of $\vec{v}$ to the tip of $\vec{w}$ means moving by $\vec{w} - \vec{v}$.
**Step:** $\det M = 3 \cdot 4 - 1 \cdot 2 = 10$, so the parallelogram has area $10$.
**Step:** The triangle is half of it: $\tfrac12 \cdot 10 = 5$. It is the same area as in the previous triangle, because both are half of the same parallelogram.

---

:: id=determinant-area-06 kp=area-by-determinant d=3 section=area-by-determinant-sec3
? **From Algebra Exercise Sheet "Linear Algebra" #34(d).** (The sheet also asks for a drawing, which is omitted here.) Find the area of the triangle with corners $(2, 1)$, $(3, 4)$ and $(0, 5)$.

**Answer:** 5

**Solution:**
**Step:** The triangle's area is $\tfrac12|\det M|$ when $M$ has two sides leaving one corner as columns. We take $(2, 1)$ as the corner and subtract it from the other two points.
**Step:** The sides are $\vec{u} = (3-2,\ 4-1) = (1, 3)$ and $\vec{v} = (0-2,\ 5-1) = (-2, 4)$.
**Step:** $\det M = 1 \cdot 4 - (-2) \cdot 3 = 4 + 6 = 10$. Note that the minus sign in front of a negative product makes it add.
**Step:** The area is $\tfrac12 \cdot 10 = 5$.

---

:: id=determinant-area-07 kp=area-by-determinant d=2 section=area-by-determinant-sec1
? **From Algebra Final Exam WS20/21 Q2(b).** Find the area of the parallelogram with edges $\vec{u} = (2, 3)$ and $\vec{v} = (4, 1)$.

**Answer:** 10

**Solution:**
**Step:** The area of the parallelogram with edges $\vec{u}$ and $\vec{v}$ is $|\det M|$ with $M = \begin{bmatrix} \vec{u} & \vec{v} \end{bmatrix}$, and for $2 \times 2$ matrices $\det\begin{bmatrix} a & c \\ b & d \end{bmatrix} = ad - cb$.
**Step:** Here $M = \begin{bmatrix} 2 & 4 \\ 3 & 1 \end{bmatrix}$, so $\det M = 2 \cdot 1 - 4 \cdot 3 = 2 - 12 = -10$.
**Step:** The determinant is negative, but an area is not. The area is $|-10| = 10$.

---

:: id=determinant-area-08 kp=area-by-determinant d=1 section=area-by-determinant-sec1
? Find the area of the parallelogram spanned by $\vec{u} = (3, 1)$ and $\vec{v} = (2, 5)$.

**Answer:** 13

**Solution:**
**Step:** Two vectors span a parallelogram whose area is $|\det M|$, where the columns of $M$ are the two vectors.
**Step:** Here $M = \begin{bmatrix} 3 & 2 \\ 1 & 5 \end{bmatrix}$, so $\det M = 3 \cdot 5 - 2 \cdot 1 = 15 - 2 = 13$.
**Step:** The determinant is positive, so the area is $13$.

---

:: id=determinant-area-09 kp=area-by-determinant d=2 section=area-by-determinant-sec1
? Find the area of the parallelogram spanned by

$$\vec{u} = \begin{bmatrix} -3 \\ 5 \end{bmatrix} \quad \text{and} \quad \vec{v} = \begin{bmatrix} 4 \\ 2 \end{bmatrix}.$$

**Answer:** 26

**Solution:**
**Step:** The area is $|\det M|$ where $M$ has the two vectors as columns. Since the vectors are already written as columns, we can place them side by side: $M = \begin{bmatrix} -3 & 4 \\ 5 & 2 \end{bmatrix}$.
**Step:** $\det M = (-3)(2) - 4 \cdot 5 = -6 - 20 = -26$.
**Step:** The area is the absolute value, $|-26| = 26$.

---

:: id=determinant-area-10 kp=area-by-determinant d=1 section=area-by-determinant-sec2
? Find the area of the parallelogram spanned by

$$\vec{u} = \begin{bmatrix} 0 \\ 5 \end{bmatrix} \quad \text{and} \quad \vec{v} = \begin{bmatrix} 0 \\ -\sqrt{3} \end{bmatrix}.$$

**Answer:** 0

**Solution:**
**Step:** The area is $|\det M|$ with the two vectors as the columns of $M$: $M = \begin{bmatrix} 0 & 0 \\ 5 & -\sqrt{3} \end{bmatrix}$.
**Step:** $\det M = 0 \cdot (-\sqrt{3}) - 0 \cdot 5 = 0$.
**Step:** The area is $0$. Both vectors lie along the $y$-axis, so they are parallel and span no parallelogram. The roots in the entries did not matter.

---

:: id=determinant-area-11 kp=area-by-determinant d=1 section=area-by-determinant-sec2
? Find the area of the parallelogram spanned by $\vec{u} = (6, 9)$ and $\vec{v} = (2, 3)$.

**Answer:** 0

**Solution:**
**Step:** The area is $|\det M|$ with $M = \begin{bmatrix} 6 & 2 \\ 9 & 3 \end{bmatrix}$. A zero determinant would mean the vectors are parallel.
**Step:** $\det M = 6 \cdot 3 - 2 \cdot 9 = 18 - 18 = 0$.
**Step:** The area is $0$. Indeed $\vec{u} = 3\vec{v}$, so the vectors lie on one line and the parallelogram is flat.

---

:: id=determinant-area-12 kp=area-by-determinant d=2 section=area-by-determinant-sec2
? Find the area of the parallelogram spanned by $\vec{u} = (-3, 2)$ and $\vec{v} = (9, -6)$.

**Answer:** 0

**Solution:**
**Step:** The area is $|\det M|$, with the two vectors as columns: $M = \begin{bmatrix} -3 & 9 \\ 2 & -6 \end{bmatrix}$.
**Step:** $\det M = (-3)(-6) - 9 \cdot 2 = 18 - 18 = 0$.
**Step:** So the area is $0$. Note that $\vec{v} = -3\vec{u}$: the vectors point in opposite directions along one line, which still counts as parallel.

---

:: id=determinant-area-13 kp=area-by-determinant d=3 section=area-by-determinant-sec1
? Find the area of the parallelogram spanned by $\vec{u} = \left(\tfrac12,\ 3\right)$ and $\vec{v} = \left(5,\ -\tfrac23\right)$.

Enter the exact value as a fraction.

**Answer:** \frac{46}{3}

**Solution:**
**Step:** The area is $|\det M|$ with the two vectors as columns: $M = \begin{bmatrix} \tfrac12 & 5 \\ 3 & -\tfrac23 \end{bmatrix}$.
**Step:** The main-diagonal product is $\tfrac12 \cdot \left(-\tfrac23\right) = -\tfrac13$ and the other product is $5 \cdot 3 = 15$.
**Step:** $\det M = -\tfrac13 - 15 = -\tfrac{46}{3}$.
**Step:** The area is the absolute value, $\tfrac{46}{3}$. Check by size: $\tfrac{46}{3} \approx 15.3$, close to $15$, since the first product is small.

---

:: id=determinant-area-14 kp=area-by-determinant d=4 section=area-by-determinant-sec3
? Find the area of the triangle with corners $(-1, 2)$, $(4, -1)$ and $(2, 5)$.

**Answer:** 12

**Solution:**
**Step:** The triangle's area is $\tfrac12|\det M|$ where $M$ has two sides leaving one corner as columns. We pick $(-1, 2)$ and subtract it from the other two corners, being careful with the signs of the negative coordinates.
**Step:** The first side is $\vec{u} = (4 - (-1),\ -1 - 2) = (5, -3)$. The second is $\vec{v} = (2 - (-1),\ 5 - 2) = (3, 3)$.
**Step:** $\det M = 5 \cdot 3 - 3 \cdot (-3) = 15 + 9 = 24$.
**Step:** The area is $\tfrac12 \cdot 24 = 12$. Starting from the corner $(4,-1)$ instead would give sides $(-5,3)$ and $(-2,6)$, with determinant $-30 + 6 = -24$ and the same area.

---

:: id=determinant-area-15 kp=area-by-determinant d=4 section=area-by-determinant-sec1
? Let $t \ge 2$. Find the area of the parallelogram spanned by $\vec{u} = (t, 2)$ and $\vec{v} = (1, t)$, as an expression in $t$.

**Answer:** t^2-2

**Solution:**
**Step:** The area is $|\det M|$ with the vectors as columns, $M = \begin{bmatrix} t & 1 \\ 2 & t \end{bmatrix}$. With letters, the determinant is an expression, and we must decide the sign of that expression before dropping the absolute value.
**Step:** $\det M = t \cdot t - 1 \cdot 2 = t^2 - 2$.
**Step:** Since $t \ge 2$, we have $t^2 \ge 4$, so $t^2 - 2 \ge 2 > 0$. The determinant is positive, so the absolute value changes nothing.
**Step:** The area is $t^2 - 2$. Check with $t = 3$: the vectors are $(3, 2)$ and $(1, 3)$, with determinant $9 - 2 = 7 = 3^2 - 2$ ✓.

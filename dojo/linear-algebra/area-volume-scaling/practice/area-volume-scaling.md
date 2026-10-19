:: id=area-volume-scaling-01 kp=area-volume-scaling d=1 section=area-volume-scaling-sec1
? What is the area scale factor of the linear transformation with standard matrix $T = \begin{bmatrix} 5 & 2 \\ 1 & 3 \end{bmatrix}$?

**Answer:** 13

**Solution:**
**Step:** The area scale factor of a transformation with matrix $T$ is $|\det(T)|$. For $\begin{bmatrix} a & b \\ c & d \end{bmatrix}$ the determinant is $ad - bc$.
**Step:** $\det(T) = 5\cdot 3 - 2\cdot 1 = 15 - 2 = 13$.
**Step:** The determinant is positive, so the area scale factor is $|13| = 13$.

---

:: id=area-volume-scaling-02 kp=area-volume-scaling d=1 section=area-volume-scaling-sec1
? What is the area scale factor of the linear transformation with standard matrix $T = \begin{bmatrix} -2 & 3 \\ 4 & 5 \end{bmatrix}$?

**Answer:** 22

**Solution:**
**Step:** The area scale factor is $|\det(T)|$, where $\det\begin{bmatrix} a & b \\ c & d \end{bmatrix} = ad - bc$.
**Step:** $\det(T) = (-2)\cdot 5 - 3\cdot 4 = -10 - 12 = -22$.
**Step:** A scale factor is never negative: the minus sign only records that $T$ flips orientation. The area scale factor is $|-22| = 22$.

---

:: id=area-volume-scaling-03 kp=area-volume-scaling d=1 section=area-volume-scaling-sec2
? The shaded triangle $D$ is shown below. What is the area of its image under the linear transformation with standard matrix $T = \begin{bmatrix} 2 & 1 \\ -1 & 3 \end{bmatrix}$?

![Triangle D with vertices (1, 1), (7, 1) and (3, 4)](https://posh-nightingale-269.convex.site/dojo/figures/6cf6a86c70d40db3.svg)

**Answer:** 63

**Solution:**
**Step:** The area of the image is $|\det(T)|\cdot\text{Area}(D)$. We need the area of $D$ from the diagram and the determinant of $T$.
**Step:** The base of $D$ runs along $y = 1$ from $x = 1$ to $x = 7$, so it is $6$ long. The top vertex is at $y = 4$, which is $3$ above the base. $\text{Area}(D) = \tfrac12\cdot 6\cdot 3 = 9$.
**Step:** $\det(T) = 2\cdot 3 - 1\cdot(-1) = 6 + 1 = 7$.
**Step:** $\text{Area}(T(D)) = |7|\cdot 9 = 63$.

---

:: id=area-volume-scaling-04 kp=area-volume-scaling d=1 section=area-volume-scaling-sec2
? The shaded rectangle $D$ is shown below. What is the area of its image under the linear transformation with standard matrix $T = \begin{bmatrix} 1 & -2 \\ 3 & 1 \end{bmatrix}$?

![Rectangle D with vertices (2, 1), (6, 1), (6, 4) and (2, 4)](https://posh-nightingale-269.convex.site/dojo/figures/7f38fcac3acebd2c.svg)

**Answer:** 84

**Solution:**
**Step:** The area of the image is $|\det(T)|\cdot\text{Area}(D)$.
**Step:** Read $D$ from the diagram. It runs from $x = 2$ to $x = 6$, so its width is $4$, and from $y = 1$ to $y = 4$, so its height is $3$. $\text{Area}(D) = 4\cdot 3 = 12$.
**Step:** $\det(T) = 1\cdot 1 - (-2)\cdot 3 = 1 + 6 = 7$.
**Step:** $\text{Area}(T(D)) = 7\cdot 12 = 84$.

---

:: id=area-volume-scaling-05 kp=area-volume-scaling d=2 section=area-volume-scaling-sec3
? The unit square $D$ has vertices $(0,0)$, $(1,0)$, $(1,1)$ and $(0,1)$. What is the area of its image under the linear transformation with standard matrix $T = \begin{bmatrix} 5 & 2 \\ 0 & -3 \end{bmatrix}$?

**Answer:** 15

**Solution:**
**Step:** The area of the image is $|\det(T)|\cdot\text{Area}(D)$.
**Step:** The unit square has side $1$, so $\text{Area}(D) = 1$. For the unit square, the image area is simply the area scale factor.
**Step:** $\det(T) = 5\cdot(-3) - 2\cdot 0 = -15$. The matrix is upper triangular, so this is the product of the diagonal entries.
**Step:** $\text{Area}(T(D)) = |-15|\cdot 1 = 15$.

---

:: id=area-volume-scaling-06 kp=area-volume-scaling d=3 section=area-volume-scaling-sec3
? A triangle $D$ has vertices $(-2,-3)$, $(4,1)$ and $(2,5)$. What is the area of its image under the linear transformation with standard matrix $T = \begin{bmatrix} 3 & -2 \\ 1 & 2 \end{bmatrix}$?

**Answer:** 128

**Solution:**
**Step:** The area of the image is $|\det(T)|\cdot\text{Area}(D)$. No side of this triangle is horizontal or vertical, so find its area with a determinant: the area of the triangle with edge vectors $\mathbf{a}$ and $\mathbf{b}$ from one vertex is $\tfrac12|\det[\mathbf{a}\ \mathbf{b}]|$.
**Step:** From $(-2,-3)$ the edge vectors are $(4,1) - (-2,-3) = (6,\ 4)$ and $(2,5) - (-2,-3) = (4,\ 8)$. Then $\det\begin{bmatrix} 6 & 4 \\ 4 & 8 \end{bmatrix} = 48 - 16 = 32$, so $\text{Area}(D) = \tfrac12\cdot 32 = 16$.
**Step:** $\det(T) = 3\cdot 2 - (-2)\cdot 1 = 6 + 2 = 8$.
**Step:** $\text{Area}(T(D)) = |8|\cdot 16 = 128$.

---

:: id=area-volume-scaling-07 kp=area-volume-scaling d=3 section=area-volume-scaling-sec4
? **From Algebra Exercise Sheet "Matrices" #30(b).** The parallelogram spanned by $\mathbf{u}$ and $\mathbf{v}$ has area $10$. What is the area of the parallelogram spanned by $3\mathbf{u} + \mathbf{v}$ and $\mathbf{u} - 2\mathbf{v}$?

**Answer:** 70

**Solution:**
**Step:** Write the new edges as combinations of the old ones and put the coefficients of each new vector in a column of $C$. Then $\text{Area}_{\text{new}} = |\det(C)|\cdot\text{Area}_{\text{old}}$, because $C$ is the matrix of the linear map that carries the old parallelogram onto the new one.
**Step:** $3\mathbf{u} + \mathbf{v}$ has coefficients $(3,\ 1)$ and $\mathbf{u} - 2\mathbf{v}$ has $(1,\ -2)$, so $C = \begin{bmatrix} 3 & 1 \\ 1 & -2 \end{bmatrix}$.
**Step:** $\det(C) = 3\cdot(-2) - 1\cdot 1 = -6 - 1 = -7$.
**Step:** $\text{Area}_{\text{new}} = |-7|\cdot 10 = 70$.

---

:: id=area-volume-scaling-08 kp=area-volume-scaling d=3 section=area-volume-scaling-sec4
? **From Algebra Exercise Sheet "Linear Algebra" #35(a).** The parallelepiped spanned by $\mathbf{u}$, $\mathbf{v}$, $\mathbf{w}$ has volume $10$. What is the volume of the parallelepiped spanned by $\mathbf{u}$, $\mathbf{v}$ and $2\mathbf{w}$?

**Answer:** 20

**Solution:**
**Step:** In three dimensions the new volume is $|\det(C)|$ times the old volume, where each column of the $3\times 3$ matrix $C$ holds the coefficients of one new vector in terms of $\mathbf{u}$, $\mathbf{v}$, $\mathbf{w}$.
**Step:** The new vectors are $\mathbf{u}$, $\mathbf{v}$ and $2\mathbf{w}$, with coefficient columns $(1,\ 0,\ 0)$, $(0,\ 1,\ 0)$ and $(0,\ 0,\ 2)$. So $C = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 2 \end{bmatrix}$.
**Step:** $C$ is diagonal, so $\det(C) = 1\cdot 1\cdot 2 = 2$.
**Step:** $\text{Volume}_{\text{new}} = 2\cdot 10 = 20$. This matches the picture: doubling one edge doubles the volume.

---

:: id=area-volume-scaling-09 kp=area-volume-scaling d=4 section=area-volume-scaling-sec4
? **From Algebra Exercise Sheet "Linear Algebra" #35(b).** The parallelepiped spanned by $\mathbf{u}$, $\mathbf{v}$, $\mathbf{w}$ has volume $10$. What is the volume of the parallelepiped spanned by $\mathbf{u}$, $\mathbf{v}$ and $2\mathbf{w} - 3\mathbf{u} - \mathbf{v}$?

**Answer:** 20

**Solution:**
**Step:** The new volume is $|\det(C)|$ times the old volume, where the columns of $C$ hold the coefficients of the new vectors in terms of $\mathbf{u}$, $\mathbf{v}$, $\mathbf{w}$.
**Step:** The new vectors are $\mathbf{u}$ with coefficients $(1,\ 0,\ 0)$, $\mathbf{v}$ with $(0,\ 1,\ 0)$, and $2\mathbf{w} - 3\mathbf{u} - \mathbf{v}$ with $(-3,\ -1,\ 2)$. So $C = \begin{bmatrix} 1 & 0 & -3 \\ 0 & 1 & -1 \\ 0 & 0 & 2 \end{bmatrix}$.
**Step:** $C$ is upper triangular, so $\det(C) = 1\cdot 1\cdot 2 = 2$. The $-3$ and $-1$ do not matter: adding multiples of other columns to a column leaves a determinant unchanged.
**Step:** $\text{Volume}_{\text{new}} = |2|\cdot 10 = 20$. Geometrically, sliding the third edge sideways along the base, by multiples of $\mathbf{u}$ and $\mathbf{v}$, does not change the volume, and the factor $2$ doubles it.

---

:: id=area-volume-scaling-10 kp=area-volume-scaling d=3 section=area-volume-scaling-sec4
? **From Algebra Midterm WS23/24.** The parallelogram spanned by $\mathbf{u}$ and $\mathbf{v}$ has area $10\ \text{cm}^2$. What is the area of the parallelogram spanned by $2\mathbf{u}$ and $-2\mathbf{u} + \mathbf{v}$, in $\text{cm}^2$?

**Answer:** 20

**Solution:**
**Step:** The new area is $|\det(C)|$ times the old area, where the columns of $C$ hold the coefficients of the new vectors in terms of $\mathbf{u}$ and $\mathbf{v}$.
**Step:** $2\mathbf{u}$ has coefficients $(2,\ 0)$ and $-2\mathbf{u} + \mathbf{v}$ has $(-2,\ 1)$, so $C = \begin{bmatrix} 2 & -2 \\ 0 & 1 \end{bmatrix}$.
**Step:** $\det(C) = 2\cdot 1 - (-2)\cdot 0 = 2$.
**Step:** $\text{Area}_{\text{new}} = |2|\cdot 10 = 20\ \text{cm}^2$. The $-2\mathbf{u}$ part only slides the second edge along the first and does not change the area.

---

:: id=area-volume-scaling-11 kp=area-volume-scaling d=2 section=area-volume-scaling-sec3
? A triangle $D$ has vertices $(0,0)$, $(3,0)$ and $(0,2)$. What is the area of its image under the linear transformation with standard matrix $T = \begin{bmatrix} 2 & -4 \\ -1 & 2 \end{bmatrix}$?

**Answer:** 0

**Solution:**
**Step:** The area of the image is $|\det(T)|\cdot\text{Area}(D)$. $D$ is a right triangle with legs $3$ and $2$, so $\text{Area}(D) = \tfrac12\cdot 3\cdot 2 = 3$.
**Step:** $\det(T) = 2\cdot 2 - (-4)\cdot(-1) = 4 - 4 = 0$.
**Step:** The area scale factor is $0$, so $\text{Area}(T(D)) = 0\cdot 3 = 0$.
**Step:** This makes sense: the columns of $T$ are $(2,\ -1)$ and $(-4,\ 2)$, one is a multiple of the other, so $T$ squashes the whole plane onto a line, and a line has no area.

---

:: id=area-volume-scaling-12 kp=area-volume-scaling d=3 section=area-volume-scaling-sec1
? A linear transformation $T$ of the plane has $\det(T) = -3$. A region $D$ has area $5$. Which statements are true?

I. The area of $T(D)$ is $15$.

II. The area scale factor of $T$ is $-3$.

III. A region of area $10$ has an image of area $30$.

1. I only
2. II only
3. I and III only
4. II and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** The area scale factor is $|\det(T)| = |-3| = 3$. Every region has its area multiplied by this number.
**Step:** I: $\text{Area}(T(D)) = 3\cdot 5 = 15$, so I is true.
**Step:** II: a scale factor is an absolute value and cannot be negative. The factor is $3$, not $-3$, so II is false. The sign of $\det(T)$ tells us that $T$ flips orientation, not how areas change.
**Step:** III: the factor $3$ applies to every region, so an area of $10$ becomes $3\cdot 10 = 30$. III is true. I and III are true, which is option 3.

---

:: id=area-volume-scaling-13 kp=area-volume-scaling d=4 section=area-volume-scaling-sec4
? The parallelepiped spanned by $\mathbf{u}$, $\mathbf{v}$, $\mathbf{w}$ has volume $6$. What is the volume of the parallelepiped spanned by $\mathbf{u} + \mathbf{v}$, $\mathbf{v} + \mathbf{w}$ and $\mathbf{w} + \mathbf{u}$?

**Answer:** 12

**Solution:**
**Step:** The new volume is $|\det(C)|$ times the old volume, where the columns of $C$ hold the coefficients of the new vectors in terms of $\mathbf{u}$, $\mathbf{v}$, $\mathbf{w}$.
**Step:** $\mathbf{u} + \mathbf{v}$ has coefficients $(1,\ 1,\ 0)$, $\mathbf{v} + \mathbf{w}$ has $(0,\ 1,\ 1)$ and $\mathbf{w} + \mathbf{u}$ has $(1,\ 0,\ 1)$. So $C = \begin{bmatrix} 1 & 0 & 1 \\ 1 & 1 & 0 \\ 0 & 1 & 1 \end{bmatrix}$.
**Step:** Expand along row $1$: $\det(C) = 1\cdot\begin{vmatrix} 1 & 0 \\ 1 & 1 \end{vmatrix} - 0 + 1\cdot\begin{vmatrix} 1 & 1 \\ 0 & 1 \end{vmatrix} = 1\cdot 1 + 1\cdot 1 = 2$.
**Step:** $\text{Volume}_{\text{new}} = |2|\cdot 6 = 12$. The determinant is not $0$, so the three new vectors are still not in one plane.

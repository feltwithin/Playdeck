---
topic: area-volume-scaling
title: How a matrix scales area and volume
order: 400
kps:
  - key: area-volume-scaling
    title: "Area and volume scale factors: the image of a region has |det T| times its area or volume"
    prerequisites: [determinant-area/area-by-determinant, determinant-3x3/determinant-3x3, determinant-row-operations/determinant-row-operations]
---

# Lesson: full
:: id=area-volume-scaling-lesson minutes=20 title="How a matrix scales area and volume"

## The area scale factor
:: role=tutorial kp=area-volume-scaling

A $2\times 2$ matrix $T$ moves every point $\mathbf{x}$ of the plane to the point $T\mathbf{x}$. Apply it to every point of a region $D$ and you get a new region, the **image** $T(D)$. The image is usually a different shape and a different size.

The size changes by the same factor for every region:

$$\text{Area}\big(T(D)\big) = |\det(T)|\cdot\text{Area}(D).$$

So $|\det(T)|$ is the **area scale factor** of $T$. It does not depend on which region you transform, only on the matrix.

Here is a check. Let $D$ be the rectangle with corners $(0,0)$, $(4,0)$, $(4,2)$ and $(0,2)$, so $\text{Area}(D) = 8$, and let $T = \begin{bmatrix} 1 & 3 \\ -2 & 2 \end{bmatrix}$. Then $\det(T) = 1\cdot 2 - 3\cdot(-2) = 8$, and the formula predicts an image of area $8\cdot 8 = 64$.

Now do it by hand. The corner $(4,0)$ goes to $(4,\ -8)$ and the corner $(0,2)$ goes to $(6,\ 4)$. The image is the parallelogram spanned by those two vectors, with area $\left|\begin{vmatrix} 4 & 6 \\ -8 & 4 \end{vmatrix}\right| = |16 + 48| = 64$. It agrees.

The absolute value matters. A negative determinant means $T$ flips the plane over, but an area is never negative.

---

## Example: the area scale factor of a matrix
:: role=example kp=area-volume-scaling id=area-volume-scaling-sec1

What is the area scale factor of the transformation with standard matrix $T = \begin{bmatrix} 4 & 1 \\ 3 & 5 \end{bmatrix}$?

**Step 1: recall the rule.** The area scale factor is $|\det(T)|$.

**Step 2: compute the determinant.** For a $2\times 2$ matrix, $\det(T) = ad - bc$, so $\det(T) = 4\cdot 5 - 1\cdot 3 = 20 - 3 = 17$.

**Step 3: take the absolute value.** $|17| = 17$. Every region has its area multiplied by $17$.

---

:: role=check kp=area-volume-scaling id=area-volume-scaling-check-1a
? What is the area scale factor of the transformation with standard matrix $T = \begin{bmatrix} 2 & -3 \\ 1 & 4 \end{bmatrix}$?

**Answer:** 11

**Solution:**
**Step:** The area scale factor of a transformation with matrix $T$ is $|\det(T)|$. For $\begin{bmatrix} a & b \\ c & d \end{bmatrix}$ the determinant is $ad - bc$.
**Step:** $\det(T) = 2\cdot 4 - (-3)\cdot 1 = 8 + 3 = 11$.
**Step:** The determinant is positive, so the area scale factor is $|11| = 11$.

---

:: role=check kp=area-volume-scaling id=area-volume-scaling-check-1b
? What is the area scale factor of the transformation with standard matrix $T = \begin{bmatrix} 1 & 4 \\ 3 & 2 \end{bmatrix}$?

**Answer:** 10

**Solution:**
**Step:** The area scale factor is $|\det(T)|$, the absolute value of $ad - bc$.
**Step:** $\det(T) = 1\cdot 2 - 4\cdot 3 = 2 - 12 = -10$. The matrix flips orientation, which is why the determinant is negative.
**Step:** An area cannot be negative, so the scale factor is the absolute value, $|-10| = 10$. Negative factors never appear as a scale factor.

---

## Example: the image of a region in a diagram
:: role=example kp=area-volume-scaling id=area-volume-scaling-sec2

The shaded triangle $D$ is shown below. What is the area of its image under the transformation with standard matrix $T = \begin{bmatrix} 3 & -1 \\ 2 & 4 \end{bmatrix}$?

![Triangle D with vertices (2, 1), (6, 1) and (2, 5)](https://posh-nightingale-269.convex.site/dojo/figures/29ae01d7e8f342aa.svg)

**Step 1: recall the rule.** $\text{Area}(T(D)) = |\det(T)|\cdot\text{Area}(D)$. We need two numbers: the area of $D$ and the determinant of $T$.

**Step 2: area of $D$ from the diagram.** $D$ is a right triangle. Its base runs along the bottom from $x = 2$ to $x = 6$, so the base is $4$. Its height runs up the left side from $y = 1$ to $y = 5$, so the height is $4$. Then $\text{Area}(D) = \tfrac12\cdot 4\cdot 4 = 8$.

**Step 3: determinant of $T$.** $\det(T) = 3\cdot 4 - (-1)\cdot 2 = 12 + 2 = 14$.

**Step 4: combine.** $\text{Area}(T(D)) = |14|\cdot 8 = 112$.

---

:: role=check kp=area-volume-scaling id=area-volume-scaling-check-2a
? The shaded rectangle $D$ is shown below. What is the area of its image under the transformation with standard matrix $T = \begin{bmatrix} 2 & 1 \\ -1 & 3 \end{bmatrix}$?

![Rectangle D with vertices (1, 1), (4, 1), (4, 3) and (1, 3)](https://posh-nightingale-269.convex.site/dojo/figures/3f9d18367374d2aa.svg)

**Answer:** 42

**Solution:**
**Step:** The image area is $|\det(T)|\cdot\text{Area}(D)$, the area scale factor times the area of the original region.
**Step:** Read $D$ from the diagram. It spans $x$ from $1$ to $4$, so its width is $3$, and $y$ from $1$ to $3$, so its height is $2$. $\text{Area}(D) = 3\cdot 2 = 6$.
**Step:** $\det(T) = 2\cdot 3 - 1\cdot(-1) = 6 + 1 = 7$.
**Step:** $\text{Area}(T(D)) = |7|\cdot 6 = 42$.

---

:: role=check kp=area-volume-scaling id=area-volume-scaling-check-2b
? The shaded triangle $D$ is shown below. What is the area of its image under the transformation with standard matrix $T = \begin{bmatrix} 1 & 2 \\ 3 & -1 \end{bmatrix}$?

![Triangle D with vertices (1, 1), (6, 1) and (3, 5)](https://posh-nightingale-269.convex.site/dojo/figures/a6d1d1b3d284c46e.svg)

**Answer:** 70

**Solution:**
**Step:** The rule is $\text{Area}(T(D)) = |\det(T)|\cdot\text{Area}(D)$, so we need $\text{Area}(D)$ and $\det(T)$.
**Step:** The triangle's base lies along the bottom from $x = 1$ to $x = 6$, so the base is $5$. The top vertex is at height $y = 5$, which is $4$ above the base at $y = 1$, so the height is $4$. $\text{Area}(D) = \tfrac12\cdot 5\cdot 4 = 10$.
**Step:** $\det(T) = 1\cdot(-1) - 2\cdot 3 = -1 - 6 = -7$. The sign only says that $T$ flips orientation.
**Step:** $\text{Area}(T(D)) = |-7|\cdot 10 = 70$.

---

## Example: a region given by its vertices
:: role=example kp=area-volume-scaling id=area-volume-scaling-sec3

A triangle $D$ has vertices $(0,1)$, $(4,1)$ and $(1,6)$. What is the area of its image under the transformation with standard matrix $T = \begin{bmatrix} 3 & -2 \\ 1 & 2 \end{bmatrix}$?

**Step 1: recall the rule.** $\text{Area}(T(D)) = |\det(T)|\cdot\text{Area}(D)$.

**Step 2: sketch $D$ and find its area.** Two vertices, $(0,1)$ and $(4,1)$, have the same $y$-coordinate, so one side is horizontal with length $4$. The third vertex $(1,6)$ is $6 - 1 = 5$ above that side. So $\text{Area}(D) = \tfrac12\cdot 4\cdot 5 = 10$.

**Step 3: determinant.** $\det(T) = 3\cdot 2 - (-2)\cdot 1 = 6 + 2 = 8$.

**Step 4: combine.** $\text{Area}(T(D)) = |8|\cdot 10 = 80$.

---

:: role=check kp=area-volume-scaling id=area-volume-scaling-check-3a
? A triangle $D$ has vertices $(-1,2)$, $(5,2)$ and $(2,-2)$. What is the area of its image under the transformation with standard matrix $T = \begin{bmatrix} 2 & 1 \\ -3 & 5 \end{bmatrix}$?

**Answer:** 156

**Solution:**
**Step:** The area of the image is $|\det(T)|\cdot\text{Area}(D)$, so we find both factors.
**Step:** The vertices $(-1,2)$ and $(5,2)$ share $y = 2$, so one side is horizontal with length $5 - (-1) = 6$. The vertex $(2,-2)$ is $2 - (-2) = 4$ below that side, so the height is $4$. $\text{Area}(D) = \tfrac12\cdot 6\cdot 4 = 12$.
**Step:** $\det(T) = 2\cdot 5 - 1\cdot(-3) = 10 + 3 = 13$.
**Step:** $\text{Area}(T(D)) = 13\cdot 12 = 156$.

---

:: role=check kp=area-volume-scaling id=area-volume-scaling-check-3b
? A triangle $D$ has vertices $(0,0)$, $(3,0)$ and $(0,4)$. What is the area of its image under the transformation with standard matrix $T = \begin{bmatrix} 5 & -1 \\ 2 & 3 \end{bmatrix}$?

**Answer:** 102

**Solution:**
**Step:** The area of the image is $|\det(T)|\cdot\text{Area}(D)$.
**Step:** $D$ is a right triangle with the right angle at the origin. Its legs are $3$ along the $x$-axis and $4$ along the $y$-axis, so $\text{Area}(D) = \tfrac12\cdot 3\cdot 4 = 6$.
**Step:** $\det(T) = 5\cdot 3 - (-1)\cdot 2 = 15 + 2 = 17$.
**Step:** $\text{Area}(T(D)) = 17\cdot 6 = 102$.

---

## New edges from old ones, and volume
:: role=tutorial kp=area-volume-scaling

The same idea answers questions like: *the parallelogram spanned by $\mathbf{u}$ and $\mathbf{v}$ has area $7$; what is the area of the one spanned by $2\mathbf{u} + \mathbf{v}$ and $\mathbf{u} - 3\mathbf{v}$?*

Write the new vectors as combinations of the old ones. The coefficients of $2\mathbf{u} + \mathbf{v}$ are $(2,\ 1)$ and the coefficients of $\mathbf{u} - 3\mathbf{v}$ are $(1,\ -3)$. Put each pair in a **column**:

$$C = \begin{bmatrix} 2 & 1 \\ 1 & -3 \end{bmatrix}.$$

The linear transformation that sends $\mathbf{u} \mapsto 2\mathbf{u} + \mathbf{v}$ and $\mathbf{v} \mapsto \mathbf{u} - 3\mathbf{v}$ carries the old parallelogram onto the new one, and its matrix is $C$. So the area is multiplied by $|\det(C)|$.

**In three dimensions** the same rule holds for volume. If $\mathbf{u}$, $\mathbf{v}$, $\mathbf{w}$ span a parallelepiped, and three new vectors are combinations of them, put the coefficients of each new vector in a column of a $3\times 3$ matrix $C$. Then

$$\text{Volume}_{\text{new}} = |\det(C)|\cdot\text{Volume}_{\text{old}}.$$

---

## Example: new edges from old ones
:: role=example kp=area-volume-scaling id=area-volume-scaling-sec4

The parallelogram spanned by $\mathbf{u}$ and $\mathbf{v}$ has area $7$. What is the area of the parallelogram spanned by $2\mathbf{u} + \mathbf{v}$ and $\mathbf{u} - 3\mathbf{v}$?

**Step 1: write the coefficient matrix.** The first new vector $2\mathbf{u} + \mathbf{v}$ has coefficients $(2,\ 1)$ and the second, $\mathbf{u} - 3\mathbf{v}$, has $(1,\ -3)$. Each pair is a column: $C = \begin{bmatrix} 2 & 1 \\ 1 & -3 \end{bmatrix}$.

**Step 2: determinant.** $\det(C) = 2\cdot(-3) - 1\cdot 1 = -6 - 1 = -7$.

**Step 3: scale the area.** $\text{Area}_{\text{new}} = |-7|\cdot 7 = 49$.

---

:: role=check kp=area-volume-scaling id=area-volume-scaling-check-4a
? The parallelogram spanned by $\mathbf{u}$ and $\mathbf{v}$ has area $5$. What is the area of the parallelogram spanned by $\mathbf{u} - 2\mathbf{v}$ and $3\mathbf{u} + \mathbf{v}$?

**Answer:** 35

**Solution:**
**Step:** The new area is $|\det(C)|$ times the old area, where the columns of $C$ hold the coefficients of the new vectors in terms of $\mathbf{u}$ and $\mathbf{v}$.
**Step:** $\mathbf{u} - 2\mathbf{v}$ has coefficients $(1,\ -2)$ and $3\mathbf{u} + \mathbf{v}$ has $(3,\ 1)$, so $C = \begin{bmatrix} 1 & 3 \\ -2 & 1 \end{bmatrix}$.
**Step:** $\det(C) = 1\cdot 1 - 3\cdot(-2) = 1 + 6 = 7$.
**Step:** $\text{Area}_{\text{new}} = |7|\cdot 5 = 35$.

---

:: role=check kp=area-volume-scaling id=area-volume-scaling-check-4b
? The parallelepiped spanned by $\mathbf{u}$, $\mathbf{v}$, $\mathbf{w}$ has volume $4$. What is the volume of the parallelepiped spanned by $\mathbf{u} + \mathbf{v}$, $\mathbf{v} + \mathbf{w}$ and $2\mathbf{w}$?

**Answer:** 8

**Solution:**
**Step:** In three dimensions the new volume is $|\det(C)|$ times the old one, where the columns of the $3\times 3$ matrix $C$ hold the coefficients of the new vectors in terms of $\mathbf{u}$, $\mathbf{v}$, $\mathbf{w}$.
**Step:** $\mathbf{u} + \mathbf{v}$ has coefficients $(1,\ 1,\ 0)$, $\mathbf{v} + \mathbf{w}$ has $(0,\ 1,\ 1)$ and $2\mathbf{w}$ has $(0,\ 0,\ 2)$. So $C = \begin{bmatrix} 1 & 0 & 0 \\ 1 & 1 & 0 \\ 0 & 1 & 2 \end{bmatrix}$.
**Step:** $C$ is lower triangular, so $\det(C) = 1\cdot 1\cdot 2 = 2$.
**Step:** $\text{Volume}_{\text{new}} = |2|\cdot 4 = 8$.

---

# Lesson: recap
:: id=area-volume-scaling-recap minutes=4

## Method
:: role=tutorial kp=area-volume-scaling

A matrix $T$ multiplies every area by $|\det(T)|$. So $\text{Area}(T(D)) = |\det(T)|\cdot\text{Area}(D)$. Find $\text{Area}(D)$ from the diagram or the vertices, compute $\det(T)$, and multiply the area by the absolute value of the determinant.

For new edges built from old ones, put the coefficients of each new vector in a column of $C$, and multiply the old area (or volume, with a $3\times 3$ matrix) by $|\det(C)|$.

Example: $D$ has area $6$ and $T = \begin{bmatrix} 3 & 1 \\ 2 & -2 \end{bmatrix}$. Then $\det(T) = -6 - 2 = -8$, so the image has area $8\cdot 6 = 48$.

---
topic: determinant-area
title: The determinant as an area
order: 320
kps:
  - key: area-by-determinant
    title: "Areas of parallelograms and triangles from a 2×2 determinant"
    prerequisites: [determinant-2x2/determinant-2x2, vector-arithmetic/vector-arithmetic]
---

# Lesson: full
:: id=determinant-area-lesson minutes=18 title="The determinant as an area"

## Two vectors, one parallelogram
:: role=tutorial kp=area-by-determinant

Two vectors $\vec{u}$ and $\vec{v}$ that start at the same point **span** a parallelogram: its sides are $\vec{u}$ and $\vec{v}$, and the other two sides are copies of them.

![Vectors u = (3, 1) and v = (1, 2) drawn from the origin, with the parallelogram they span shaded](https://posh-nightingale-269.convex.site/dojo/figures/1425a5ae7e6398df.svg)

Put the two vectors into the **columns** of a $2 \times 2$ matrix. For $\vec{u} = (3, 1)$ and $\vec{v} = (1, 2)$ that is

$$M = \begin{bmatrix} 3 & 1 \\ 1 & 2 \end{bmatrix}, \qquad \det(M) = 3 \cdot 2 - 1 \cdot 1 = 5.$$

The area of the parallelogram is the **absolute value** of that determinant:

$$\text{area} = |\det(M)|.$$

So the shaded parallelogram has area $5$. The absolute value is there because an area cannot be negative, while a determinant can: swapping the two columns changes the sign of the determinant but does not change the parallelogram.

---

## Example: a parallelogram from two vectors
:: role=example kp=area-by-determinant id=area-by-determinant-sec1

Find the area of the parallelogram spanned by $\vec{u} = (4, 1)$ and $\vec{v} = (-1, 3)$.

**Step 1: the rule.** Build the matrix whose columns are the two vectors. The area is $|\det|$ of that matrix, and for $\begin{bmatrix} a & c \\ b & d \end{bmatrix}$ the determinant is $ad - cb$.

**Step 2: build the matrix.** The first column is $\vec{u}$ and the second is $\vec{v}$:

$$M = \begin{bmatrix} 4 & -1 \\ 1 & 3 \end{bmatrix}.$$

**Step 3: the determinant.**

$$\det(M) = 4 \cdot 3 - (-1) \cdot 1 = 12 + 1 = 13.$$

**Step 4: the area.** $|13| = 13$, so the parallelogram has area $13$.

**Step 5: remember the absolute value.** Had the answer come out as $-13$, the area would still be $13$.

---

:: role=check kp=area-by-determinant id=area-by-determinant-check-1a
? Find the area of the parallelogram spanned by $\vec{u} = (3, 2)$ and $\vec{v} = (-1, 4)$.

**Answer:** 14

**Solution:**
**Step:** Put the vectors in the columns of $M = \begin{bmatrix} 3 & -1 \\ 2 & 4 \end{bmatrix}$. The area is $|\det(M)|$.
**Step:** $\det(M) = 3 \cdot 4 - (-1) \cdot 2 = 12 + 2 = 14$, so the area is $14$.

---

:: role=check kp=area-by-determinant id=area-by-determinant-check-1b
? Find the area of the parallelogram spanned by $\vec{u} = (5, 1)$ and $\vec{v} = (2, -3)$.

**Answer:** 17

**Solution:**
**Step:** The matrix with columns $\vec{u}$ and $\vec{v}$ is $M = \begin{bmatrix} 5 & 2 \\ 1 & -3 \end{bmatrix}$, and the area is $|\det(M)|$.
**Step:** $\det(M) = 5 \cdot (-3) - 2 \cdot 1 = -15 - 2 = -17$. The determinant is negative, but an area is not, so the area is $|-17| = 17$.

---

## When the vectors are parallel
:: role=tutorial kp=area-by-determinant

If $\vec{u}$ and $\vec{v}$ point along the same line (one is a multiple of the other), there is no parallelogram at all: the "parallelogram" is squashed flat onto that line and its area is $0$.

![Vectors u = (2, 1) and v = (4, 2) lie along the same line through the origin, so they span no parallelogram](https://posh-nightingale-269.convex.site/dojo/figures/d8ed9aac52fde461.svg)

The rule still works, and it tells us the determinant is then $0$. For $\vec{u} = (2, 1)$ and $\vec{v} = (4, 2)$:

$$\begin{vmatrix} 2 & 4 \\ 1 & 2 \end{vmatrix} = 2 \cdot 2 - 4 \cdot 1 = 0.$$

So a zero determinant means the two vectors are parallel, and they span no area.

---

## Example: parallel vectors
:: role=example kp=area-by-determinant id=area-by-determinant-sec2

Find the area of the parallelogram spanned by $\vec{u} = (6, -3)$ and $\vec{v} = (-2, 1)$.

**Step 1: the rule.** Area $= |\det M|$, where the columns of $M$ are the two vectors. A zero determinant means the vectors are parallel.

**Step 2: build the matrix.**

$$M = \begin{bmatrix} 6 & -2 \\ -3 & 1 \end{bmatrix}.$$

**Step 3: the determinant.**

$$\det(M) = 6 \cdot 1 - (-2)(-3) = 6 - 6 = 0.$$

**Step 4: the area.** $|0| = 0$. This agrees with the picture: $\vec{v} = -\tfrac13\vec{u}$, so the two vectors lie on one line and span nothing.

---

:: role=check kp=area-by-determinant id=area-by-determinant-check-2a
? Find the area of the parallelogram spanned by $\vec{u} = (2, 5)$ and $\vec{v} = (6, 15)$.

**Answer:** 0

**Solution:**
**Step:** The area is $|\det M|$ with $M = \begin{bmatrix} 2 & 6 \\ 5 & 15 \end{bmatrix}$. We have $\det M = 2 \cdot 15 - 6 \cdot 5 = 30 - 30 = 0$.
**Step:** The area is $0$, which makes sense because $\vec{v} = 3\vec{u}$: the vectors are parallel.

---

:: role=check kp=area-by-determinant id=area-by-determinant-check-2b
? Find the area of the parallelogram spanned by $\vec{u} = (-4, 6)$ and $\vec{v} = (2, -3)$.

**Answer:** 0

**Solution:**
**Step:** With $M = \begin{bmatrix} -4 & 2 \\ 6 & -3 \end{bmatrix}$ the determinant is $(-4)(-3) - 2 \cdot 6 = 12 - 12 = 0$.
**Step:** So the area is $0$: here $\vec{u} = -2\vec{v}$, so the vectors are parallel.

---

## Triangles
:: role=tutorial kp=area-by-determinant

A diagonal cuts a parallelogram into two identical triangles. So the triangle with two sides $\vec{u}$ and $\vec{v}$ from the same corner has **half** the area:

$$\text{triangle area} = \tfrac12 |\det M|, \qquad M = \begin{bmatrix} \vec{u} & \vec{v} \end{bmatrix}.$$

A triangle given by three **corner points** $P$, $Q$, $R$ needs one extra step. Choose one corner, say $P$, and form the two sides that leave it:

$$\vec{u} = Q - P, \qquad \vec{v} = R - P.$$

Then use the same rule. The area does not depend on which corner we start from.

---

## Example: a triangle from its corners
:: role=example kp=area-by-determinant id=area-by-determinant-sec3

Find the area of the triangle with corners $P = (1, 1)$, $Q = (5, 2)$ and $R = (3, 6)$.

**Step 1: the rule.** The triangle has half the area of the parallelogram spanned by two sides that leave the same corner. We subtract the corner's coordinates to get those sides.

**Step 2: the two sides from $P$.**

$$\vec{u} = Q - P = (4, 1), \qquad \vec{v} = R - P = (2, 5).$$

**Step 3: the determinant.**

$$\begin{vmatrix} 4 & 2 \\ 1 & 5 \end{vmatrix} = 4 \cdot 5 - 2 \cdot 1 = 18.$$

**Step 4: halve it.** The parallelogram has area $18$, so the triangle has area $\tfrac12 \cdot 18 = 9$.

**Step 5: check.** The triangle fits inside the box from $(1,1)$ to $(5,6)$, which has area $4 \cdot 5 = 20$. An area of $9$ is a bit under half of that box, which is plausible.

---

:: role=check kp=area-by-determinant id=area-by-determinant-check-3a
? Find the area of the triangle with corners $(0, 0)$, $(6, 2)$ and $(1, 3)$.

**Answer:** 8

**Solution:**
**Step:** The sides from the corner $(0,0)$ are $\vec{u} = (6, 2)$ and $\vec{v} = (1, 3)$, and the triangle's area is $\tfrac12|\det M|$ with those as columns.
**Step:** $\det M = 6 \cdot 3 - 1 \cdot 2 = 16$, so the area is $\tfrac12 \cdot 16 = 8$.

---

:: role=check kp=area-by-determinant id=area-by-determinant-check-3b
? Find the area of the triangle with corners $(2, 1)$, $(5, 2)$ and $(3, 7)$.

Enter the exact value (a fraction or decimal).

**Answer:** \frac{17}{2}

**Solution:**
**Step:** From the corner $(2,1)$ the two sides are $\vec{u} = (5-2,\ 2-1) = (3, 1)$ and $\vec{v} = (3-2,\ 7-1) = (1, 6)$.
**Step:** $\det M = 3 \cdot 6 - 1 \cdot 1 = 17$, so the area is $\tfrac12 \cdot 17 = \tfrac{17}{2}$.

---

## Why the absolute value of the determinant is the area
:: role=tutorial kp=area-by-determinant

Let $\vec{u} = (a, b)$ and $\vec{v} = (c, d)$. Draw the smallest rectangle with sides along the axes that contains the parallelogram: its width is $a + c$ and its height is $b + d$. The parallelogram is what is left after we cut away six pieces at the corners.

![The parallelogram spanned by u = (a, b) and v = (c, d) inside a rectangle of width a + c and height b + d, with the corner pieces marked by their side lengths](https://posh-nightingale-269.convex.site/dojo/figures/d5ee7d0ca2e052f3.svg)

The corner pieces are two triangles with legs $c, d$ (area $\tfrac12 cd$ each), two triangles with legs $a, b$ (area $\tfrac12 ab$ each) and two rectangles of size $a \times d$. So

$$\text{area} = (a+c)(b+d) - cd - ab - 2ad = ab + ad + cb + cd - cd - ab - 2ad = bc - ad.$$

In this picture $bc - ad = -(ad - bc)$ is positive, and the determinant of $\begin{bmatrix} a & c \\ b & d \end{bmatrix}$ is $ad - bc$, so the area is $|ad - bc| = |\det M|$. Other layouts of the two vectors give the same result with a different sign.

---

:: role=check kp=area-by-determinant id=area-by-determinant-check-4
? Use the rectangle method from the figure for $\vec{u} = (1, 3)$ and $\vec{v} = (4, 1)$, so $a = 1$, $b = 3$, $c = 4$, $d = 1$. The bounding rectangle is $5 \times 4$. Find the area of the parallelogram.

**Answer:** 11

**Solution:**
**Step:** The corner pieces total $cd + ab + 2ad = 4 + 3 + 2 = 9$: two triangles of area $\tfrac12 cd$ and two of $\tfrac12 ab$ make $cd + ab$, and the two rectangles of area $ad$ make $2ad$.
**Step:** The rectangle has area $5 \cdot 4 = 20$, so the parallelogram has area $20 - 9 = 11$. This agrees with $|ad - bc| = |1 - 12| = 11$.

---

# Lesson: recap
:: id=determinant-area-recap minutes=4

## Method
:: role=tutorial kp=area-by-determinant

- **Parallelogram** spanned by $\vec{u}$ and $\vec{v}$: put them in the columns of $M$. Area $= |\det M|$. A determinant of $0$ means the vectors are parallel.
- **Triangle** with two sides $\vec{u}$, $\vec{v}$ from one corner: area $= \tfrac12|\det M|$.
- **Triangle from three corners** $P, Q, R$: set $\vec{u} = Q - P$ and $\vec{v} = R - P$, then use the triangle rule.

Example: the triangle with corners $(0,1)$, $(4,3)$, $(2,6)$ has sides $(4,2)$ and $(2,5)$ from $(0,1)$, the determinant is $20 - 4 = 16$, and the area is $8$.

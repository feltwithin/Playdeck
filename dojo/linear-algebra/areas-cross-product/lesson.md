---
topic: areas-cross-product
title: Areas from the cross product
order: 90
kps:
  - key: area-cross-product
    title: "Finding areas of parallelograms and triangles, and altitudes of triangles, with the length of a cross product"
    prerequisites: [cross-product/cross-product-components, vector-magnitude/vector-magnitude]
---

# Lesson: full
:: id=areas-cross-product-lesson minutes=18 title="Areas from the cross product"

## The length of the cross product is an area
:: role=tutorial kp=area-cross-product

Two vectors $\vec a$ and $\vec b$ drawn from the same point are two sides of a **parallelogram**, the shape they "span".

![Parallelogram spanned by vectors a and b with angle theta between them and the height h from the end of b down to the line of a](https://posh-nightingale-269.convex.site/dojo/figures/2dfab8034aad83de.svg)

Its area is base times height. Take $\vec a$ as the base, of length $|\vec a|$. The height $h$ is the vertical drop from the tip of $\vec b$ to the line of $\vec a$. In the right triangle at the left, $h = |\vec b|\sin\theta$. So

$$\text{area} = |\vec a|\,|\vec b|\sin\theta = |\vec a\times\vec b|.$$

The length of the cross product is exactly the area of the parallelogram. For example, if $|\vec a| = 5$, $|\vec b| = 4$ and $\theta = 30^\circ$, the area is $5\cdot 4\cdot\sin 30^\circ = 10$.

A **triangle** spanned by the same two vectors is half of the parallelogram (cut it along a diagonal), so

$$\text{area of triangle} = \tfrac12\,|\vec a\times\vec b|.$$

It does not matter whether we use $\vec a\times\vec b$ or $\vec b\times\vec a$: they point in opposite directions but have the same length.

---

## Example: the area of a triangle spanned by two vectors
:: role=example kp=area-cross-product id=area-cross-product-sec1

Find the area of the triangle spanned by $\vec a = (2, -1, 3)$ and $\vec b = (1, 4, -2)$.

**Step 1: recall the formula.** The triangle's area is $\tfrac12|\vec a\times\vec b|$. First the cross product, then its length, then half.

**Step 2: the cross product.** Expand the determinant with $\mathbf i,\mathbf j,\mathbf k$ in the first row and signs $+,-,+$:

$$\begin{aligned} \mathbf i:&\quad (-1)(-2) - (3)(4) = 2 - 12 = -10,\\ \mathbf j:&\quad -\big((2)(-2) - (3)(1)\big) = -(-4 - 3) = 7,\\ \mathbf k:&\quad (2)(4) - (-1)(1) = 8 + 1 = 9. \end{aligned}$$

So $\vec a\times\vec b = (-10, 7, 9)$.

**Step 3: its length.** $|\vec a\times\vec b| = \sqrt{100 + 49 + 81} = \sqrt{230}$. This is the area of the parallelogram.

**Step 4: halve it for the triangle.** The triangle has area $\dfrac{\sqrt{230}}{2}\approx 7.58$.

---

:: role=check kp=area-cross-product id=area-cross-product-check-1a
? Find the area of the parallelogram spanned by $\vec a = (1, 0, 2)$ and $\vec b = (3, 1, -1)$. Give the exact value.

**Answer:** 3\sqrt{6}

**Solution:**
**Step:** The parallelogram's area is $|\vec a\times\vec b|$. The cross product is $\mathbf i$: $0\cdot(-1) - 2\cdot 1 = -2$; $\mathbf j$: $-\big(1\cdot(-1) - 2\cdot 3\big) = 7$; $\mathbf k$: $1\cdot 1 - 0\cdot 3 = 1$. So $\vec a\times\vec b = (-2, 7, 1)$.
**Step:** Its length is $\sqrt{4 + 49 + 1} = \sqrt{54} = 3\sqrt6$. This is already the area. We do not halve it, because a parallelogram, not a triangle, was asked for.

---

:: role=check kp=area-cross-product id=area-cross-product-check-1b
? Find the area of the triangle spanned by $\vec a = (4, 1, 0)$ and $\vec b = (-1, 2, 3)$. Give the exact value.

**Answer:** \frac{3\sqrt{26}}{2}

**Solution:**
**Step:** The triangle's area is $\tfrac12|\vec a\times\vec b|$. The cross product is $\mathbf i$: $1\cdot 3 - 0\cdot 2 = 3$; $\mathbf j$: $-\big(4\cdot 3 - 0\cdot(-1)\big) = -12$; $\mathbf k$: $4\cdot 2 - 1\cdot(-1) = 9$. So $\vec a\times\vec b = (3, -12, 9)$.
**Step:** Its length is $\sqrt{9 + 144 + 81} = \sqrt{234} = 3\sqrt{26}$, using $234 = 9\cdot 26$.
**Step:** The triangle is half the parallelogram, so its area is $\dfrac{3\sqrt{26}}{2}$.

---

## The area of a triangle given its vertices
:: role=tutorial kp=area-cross-product

When a triangle is given by its three corners $A$, $B$, $C$, we turn two of its sides into vectors. Pick one corner, say $A$, and take the two sides that leave it: $\overrightarrow{AB} = B - A$ and $\overrightarrow{AC} = C - A$ (head minus tail). The triangle is spanned by these two vectors, so

$$\text{area of }\triangle ABC = \tfrac12\,\big|\overrightarrow{AB}\times\overrightarrow{AC}\big|.$$

Any corner works and gives the same area.

---

## Example: the area of a triangle given its vertices
:: role=example kp=area-cross-product id=area-cross-product-sec2

Find the area of $\triangle ABC$ for $A(2, -1, 0)$, $B(3, 1, 2)$ and $C(0, 2, 1)$.

**Step 1: the two side vectors from $A$.**

$$\overrightarrow{AB} = (3-2,\ 1-(-1),\ 2-0) = (1, 2, 2), \qquad \overrightarrow{AC} = (0-2,\ 2-(-1),\ 1-0) = (-2, 3, 1).$$

**Step 2: the formula.** The area is $\tfrac12|\overrightarrow{AB}\times\overrightarrow{AC}|$.

**Step 3: the cross product.**

$$\begin{aligned} \mathbf i:&\quad 2\cdot 1 - 2\cdot 3 = -4,\\ \mathbf j:&\quad -\big(1\cdot 1 - 2\cdot(-2)\big) = -5,\\ \mathbf k:&\quad 1\cdot 3 - 2\cdot(-2) = 7, \end{aligned}$$

so $\overrightarrow{AB}\times\overrightarrow{AC} = (-4, -5, 7)$.

**Step 4: length, then half.** $|\overrightarrow{AB}\times\overrightarrow{AC}| = \sqrt{16 + 25 + 49} = \sqrt{90} = 3\sqrt{10}$, so the area is $\dfrac{3\sqrt{10}}{2}$.

---

:: role=check kp=area-cross-product id=area-cross-product-check-2a
? Find the area of $\triangle PQR$ for $P(1, 2, -1)$, $Q(2, 2, 1)$ and $R(1, 4, 2)$. Give the exact value.

**Answer:** \frac{\sqrt{29}}{2}

**Solution:**
**Step:** Take the sides from $P$: $\overrightarrow{PQ} = (1, 0, 2)$ and $\overrightarrow{PR} = (0, 2, 3)$. The area is $\tfrac12|\overrightarrow{PQ}\times\overrightarrow{PR}|$.
**Step:** The cross product: $\mathbf i$: $0\cdot 3 - 2\cdot 2 = -4$; $\mathbf j$: $-(1\cdot 3 - 2\cdot 0) = -3$; $\mathbf k$: $1\cdot 2 - 0\cdot 0 = 2$. So it is $(-4, -3, 2)$, with length $\sqrt{16 + 9 + 4} = \sqrt{29}$.
**Step:** The area is half of that: $\dfrac{\sqrt{29}}{2}$.

---

:: role=check kp=area-cross-product id=area-cross-product-check-2b
? Find the area of $\triangle ABC$ for $A(0, 0, 1)$, $B(2, 1, 1)$ and $C(1, 3, 2)$. Give the exact value.

**Answer:** \frac{\sqrt{30}}{2}

**Solution:**
**Step:** The sides from $A$ are $\overrightarrow{AB} = (2, 1, 0)$ and $\overrightarrow{AC} = (1, 3, 1)$.
**Step:** The cross product: $\mathbf i$: $1\cdot 1 - 0\cdot 3 = 1$; $\mathbf j$: $-(2\cdot 1 - 0\cdot 1) = -2$; $\mathbf k$: $2\cdot 3 - 1\cdot 1 = 5$. So it is $(1, -2, 5)$, with length $\sqrt{1 + 4 + 25} = \sqrt{30}$.
**Step:** The area is $\dfrac{\sqrt{30}}{2}$.

---

## The altitude of a triangle
:: role=tutorial kp=area-cross-product

An **altitude** of a triangle is the perpendicular distance from a corner to the opposite side. In $\triangle ABC$, the altitude $CH$ runs from $C$ down to the side $AB$ and meets it at a right angle at $H$.

![Triangle ABC with the altitude CH drawn from C perpendicular to the side AB](https://posh-nightingale-269.convex.site/dojo/figures/4f743d12a415a166.svg)

A triangle's area is also half of base times height. With $AB$ as the base, the height is $CH$:

$$\text{area} = \tfrac12\cdot AB\cdot CH \quad\Longrightarrow\quad CH = \frac{2\cdot\text{area}}{AB} = \frac{|\overrightarrow{AB}\times\overrightarrow{AC}|}{|\overrightarrow{AB}|}.$$

So an altitude needs two numbers we already know how to find: the length of the cross product (twice the area) and the length of the side it stands on. The base is the side that the altitude lands on, not a side that touches the corner it starts from.

---

## Example: the altitude of a triangle
:: role=example kp=area-cross-product id=area-cross-product-sec3

Find the length of the altitude $CH$ in $\triangle ABC$ for $A(1, 0, 2)$, $B(3, 1, 0)$ and $C(0, 2, 1)$.

**Step 1: the plan.** $CH$ stands on the base $AB$, so $CH = \dfrac{|\overrightarrow{AB}\times\overrightarrow{AC}|}{|\overrightarrow{AB}|}$.

**Step 2: the side vectors.** $\overrightarrow{AB} = (2, 1, -2)$ and $\overrightarrow{AC} = (-1, 2, -1)$.

**Step 3: the cross product.** $\mathbf i$: $1\cdot(-1) - (-2)(2) = 3$; $\mathbf j$: $-\big(2\cdot(-1) - (-2)(-1)\big) = -(-2 - 2) = 4$; $\mathbf k$: $2\cdot 2 - 1\cdot(-1) = 5$. So $\overrightarrow{AB}\times\overrightarrow{AC} = (3, 4, 5)$ and its length is $\sqrt{9 + 16 + 25} = \sqrt{50} = 5\sqrt2$. This is twice the triangle's area.

**Step 4: the base.** $|\overrightarrow{AB}| = \sqrt{4 + 1 + 4} = 3$.

**Step 5: divide.** $CH = \dfrac{5\sqrt2}{3}\approx 2.36$.

---

:: role=check kp=area-cross-product id=area-cross-product-check-3a
? Find the length of the altitude $CH$ in $\triangle ABC$ for $A(0, 1, 1)$, $B(2, 1, 3)$ and $C(1, -1, 3)$. Give the exact value.

**Answer:** \frac{3\sqrt{2}}{2}

**Solution:**
**Step:** The altitude $CH$ stands on $AB$, so $CH = \dfrac{|\overrightarrow{AB}\times\overrightarrow{AC}|}{|\overrightarrow{AB}|}$. We have $\overrightarrow{AB} = (2, 0, 2)$ and $\overrightarrow{AC} = (1, -2, 2)$.
**Step:** The cross product: $\mathbf i$: $0\cdot 2 - 2\cdot(-2) = 4$; $\mathbf j$: $-(2\cdot 2 - 2\cdot 1) = -2$; $\mathbf k$: $2\cdot(-2) - 0\cdot 1 = -4$. Its length is $\sqrt{16 + 4 + 16} = 6$.
**Step:** The base is $|\overrightarrow{AB}| = \sqrt{4 + 0 + 4} = 2\sqrt2$, so $CH = \dfrac{6}{2\sqrt2} = \dfrac{3}{\sqrt2} = \dfrac{3\sqrt2}{2}$.

---

:: role=check kp=area-cross-product id=area-cross-product-check-3b
? Find the length of the altitude $CH$ in $\triangle ABC$ for $A(1, 2, 0)$, $B(3, 2, 1)$ and $C(2, 4, 3)$.

**Answer:** 3

**Solution:**
**Step:** The altitude $CH$ stands on $AB$, so $CH = \dfrac{|\overrightarrow{AB}\times\overrightarrow{AC}|}{|\overrightarrow{AB}|}$. We have $\overrightarrow{AB} = (2, 0, 1)$ and $\overrightarrow{AC} = (1, 2, 3)$.
**Step:** The cross product: $\mathbf i$: $0\cdot 3 - 1\cdot 2 = -2$; $\mathbf j$: $-(2\cdot 3 - 1\cdot 1) = -5$; $\mathbf k$: $2\cdot 2 - 0\cdot 1 = 4$. Its length is $\sqrt{4 + 25 + 16} = \sqrt{45} = 3\sqrt5$.
**Step:** The base is $|\overrightarrow{AB}| = \sqrt{4 + 0 + 1} = \sqrt5$, so $CH = \dfrac{3\sqrt5}{\sqrt5} = 3$.

---

# Lesson: recap
:: id=areas-cross-product-recap minutes=3 title="Recap: areas from the cross product"

## Areas in one minute
:: role=tutorial kp=area-cross-product

$|\vec a\times\vec b|$ is the area of the parallelogram spanned by $\vec a$ and $\vec b$, and half of it is the area of the triangle. For a triangle $ABC$, use the two sides from one corner: area $= \tfrac12|\overrightarrow{AB}\times\overrightarrow{AC}|$. An altitude $CH$ onto the side $AB$ is $\dfrac{2\cdot\text{area}}{AB} = \dfrac{|\overrightarrow{AB}\times\overrightarrow{AC}|}{|\overrightarrow{AB}|}$.

**Fresh example.** For $A(0,0,0)$, $B(1,2,0)$, $C(0,1,3)$: $\overrightarrow{AB}\times\overrightarrow{AC} = (6, -3, 1)$, of length $\sqrt{46}$. The area is $\dfrac{\sqrt{46}}{2}$, and the altitude from $C$ onto $AB$ is $\dfrac{\sqrt{46}}{\sqrt5}$.

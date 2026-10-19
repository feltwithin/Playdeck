---
topic: cross-product
title: The cross product from components
order: 80
kps:
  - key: cross-product-components
    title: "Computing the cross product of two 3D vectors from their components and solving for an unknown in its length"
    prerequisites: [vector-arithmetic/vector-arithmetic]
---

# Lesson: full
:: id=cross-product-lesson minutes=16 title="The cross product from components"

## What the cross product is, and how to compute it
:: role=tutorial kp=cross-product-components

The dot product of two vectors is a number. The **cross product** $\vec a\times\vec b$ is a **vector**, and it only exists for vectors in 3D. It points at right angles to both $\vec a$ and $\vec b$, and its length is $|\vec a||\vec b|\sin\theta$, where $\theta$ is the angle between them.

To compute it from components we use a $3\times3$ determinant whose first row holds the unit vectors $\mathbf i = (1,0,0)$, $\mathbf j = (0,1,0)$, $\mathbf k = (0,0,1)$:

$$\vec a\times\vec b = \begin{vmatrix} \mathbf i & \mathbf j & \mathbf k \\ a_1 & a_2 & a_3 \\ b_1 & b_2 & b_3 \end{vmatrix}.$$

Expand along the first row. For each of $\mathbf i$, $\mathbf j$, $\mathbf k$, cover its column and take the $2\times2$ determinant of what remains, where $\begin{vmatrix} p & q \\ r & s \end{vmatrix} = ps - qr$. The signs alternate $+,\,-,\,+$:

$$\vec a\times\vec b = \begin{vmatrix} a_2 & a_3 \\ b_2 & b_3 \end{vmatrix}\mathbf i - \begin{vmatrix} a_1 & a_3 \\ b_1 & b_3 \end{vmatrix}\mathbf j + \begin{vmatrix} a_1 & a_2 \\ b_1 & b_2 \end{vmatrix}\mathbf k.$$

The minus sign in front of the $\mathbf j$ term is the one students most often forget. Written as components,

$$\vec a\times\vec b = (a_2b_3 - a_3b_2,\ \ a_3b_1 - a_1b_3,\ \ a_1b_2 - a_2b_1).$$

The order matters: $\vec b\times\vec a = -(\vec a\times\vec b)$, the same length but the opposite direction.

---

## Example: the cross product of two vectors
:: role=example kp=cross-product-components id=cross-product-components-sec1

Find $\vec a\times\vec b$ for $\vec a = (3, -1, 4)$ and $\vec b = (2, 5, -3)$.

**Step 1: set up the determinant.** Put $\mathbf i,\mathbf j,\mathbf k$ in the first row, $\vec a$ in the second and $\vec b$ in the third.

$$\vec a\times\vec b = \begin{vmatrix} \mathbf i & \mathbf j & \mathbf k \\ 3 & -1 & 4 \\ 2 & 5 & -3 \end{vmatrix}.$$

**Step 2: expand along the first row, with signs $+,-,+$.**

$$\vec a\times\vec b = \begin{vmatrix} -1 & 4 \\ 5 & -3 \end{vmatrix}\mathbf i - \begin{vmatrix} 3 & 4 \\ 2 & -3 \end{vmatrix}\mathbf j + \begin{vmatrix} 3 & -1 \\ 2 & 5 \end{vmatrix}\mathbf k.$$

**Step 3: evaluate each $2\times2$ determinant** as (top left)(bottom right) minus (top right)(bottom left).

$$\begin{aligned} \mathbf i:&\quad (-1)(-3) - (4)(5) = 3 - 20 = -17,\\ \mathbf j:&\quad (3)(-3) - (4)(2) = -9 - 8 = -17,\\ \mathbf k:&\quad (3)(5) - (-1)(2) = 15 + 2 = 17. \end{aligned}$$

**Step 4: put in the signs.** The $\mathbf j$ term is subtracted, so its coefficient is $-(-17) = 17$:

$$\vec a\times\vec b = -17\,\mathbf i + 17\,\mathbf j + 17\,\mathbf k = (-17, 17, 17).$$

**Step 5: check.** The cross product must be perpendicular to both vectors, so its dot product with each is $0$. With $\vec a$: $3(-17) + (-1)(17) + 4(17) = -51 - 17 + 68 = 0$. ✓

---

:: role=check kp=cross-product-components id=cross-product-check-1a
? Find $\vec a\times\vec b$ for $\vec a = (2, 0, -3)$ and $\vec b = (1, 4, 5)$.

**Answer:** \begin{pmatrix} 12 \\ -13 \\ 8 \end{pmatrix}

**Solution:**
**Step:** The cross product is the determinant with $\mathbf i,\mathbf j,\mathbf k$ on top, expanded with signs $+,-,+$: $\mathbf i$ coefficient $a_2b_3 - a_3b_2$, $\mathbf j$ coefficient $-(a_1b_3 - a_3b_1)$, $\mathbf k$ coefficient $a_1b_2 - a_2b_1$.
**Step:** $\mathbf i$: $0\cdot 5 - (-3)(4) = 12$. $\mathbf j$: $-\big(2\cdot 5 - (-3)(1)\big) = -(10 + 3) = -13$. $\mathbf k$: $2\cdot 4 - 0\cdot 1 = 8$.
**Step:** So $\vec a\times\vec b = (12, -13, 8)$. Check with $\vec b$: $12 - 52 + 40 = 0$ ✓.

---

:: role=check kp=cross-product-components id=cross-product-check-1b
? Find $\vec u\times\vec v$ for $\vec u = (-1, 2, 2)$ and $\vec v = (3, -4, 1)$.

**Answer:** \begin{pmatrix} 10 \\ 7 \\ -2 \end{pmatrix}

**Solution:**
**Step:** Expand the determinant along the first row with signs $+,-,+$.
**Step:** $\mathbf i$: $2\cdot 1 - 2(-4) = 2 + 8 = 10$. $\mathbf j$: $-\big((-1)(1) - 2\cdot 3\big) = -(-1 - 6) = 7$. $\mathbf k$: $(-1)(-4) - 2\cdot 3 = 4 - 6 = -2$.
**Step:** So $\vec u\times\vec v = (10, 7, -2)$. Check with $\vec u$: $-10 + 14 - 4 = 0$ ✓.

---

## Using the length of a cross product
:: role=tutorial kp=cross-product-components

Because the cross product is a vector, we can find its length like any other vector: square the components, add, take the root. So when a component of $\vec a$ or $\vec b$ is an unknown $x$ and the problem gives $|\vec a\times\vec b|$, the plan is:

1. compute $\vec a\times\vec b$, keeping $x$ in the components;
2. write $|\vec a\times\vec b|$ as a square root of an expression in $x$;
3. set it equal to the given value, square both sides, and solve for $x$.

Squaring can produce two solutions, $x$ and $-x$, and both are valid because the length depends on $x^2$.

---

## Example: solving for an unknown in the length of a cross product
:: role=example kp=cross-product-components id=cross-product-components-sec2

Let $\vec a = (1, 2, 2x)$ and $\vec b = (3, 0, x)$, with $|\vec a\times\vec b| = \sqrt{65}$. Find $x$.

**Step 1: the cross product, with $x$ left in.**

$$\vec a\times\vec b = \begin{vmatrix} \mathbf i & \mathbf j & \mathbf k \\ 1 & 2 & 2x \\ 3 & 0 & x \end{vmatrix} = \begin{vmatrix} 2 & 2x \\ 0 & x \end{vmatrix}\mathbf i - \begin{vmatrix} 1 & 2x \\ 3 & x \end{vmatrix}\mathbf j + \begin{vmatrix} 1 & 2 \\ 3 & 0 \end{vmatrix}\mathbf k.$$

The three $2\times2$ determinants are $2x - 0 = 2x$, then $x - 6x = -5x$, then $0 - 6 = -6$. Remember the minus in front of $\mathbf j$:

$$\vec a\times\vec b = (2x,\ 5x,\ -6).$$

**Step 2: its length.** $|\vec a\times\vec b| = \sqrt{(2x)^2 + (5x)^2 + (-6)^2} = \sqrt{29x^2 + 36}$.

**Step 3: set it equal to the given length and solve.**

$$\sqrt{29x^2 + 36} = \sqrt{65} \ \Longrightarrow\ 29x^2 + 36 = 65 \ \Longrightarrow\ 29x^2 = 29 \ \Longrightarrow\ x^2 = 1.$$

So $x = 1$ or $x = -1$.

**Step 4: check.** For $x = 1$ the cross product is $(2, 5, -6)$ and its length is $\sqrt{4 + 25 + 36} = \sqrt{65}$ ✓. For $x = -1$ it is $(-2, -5, -6)$, with the same length.

---

:: role=check kp=cross-product-components id=cross-product-check-2a
? Let $\vec a = (x, 2, 1)$ and $\vec b = (x, 0, 3)$, with $|\vec a\times\vec b| = \sqrt{68}$. Find both values of $x$.

**Input:**
**Answer:** 2
**Input:**
**Answer:** -2
**Order:** any

**Solution:**
**Step:** Compute the cross product with $x$ left in: $\mathbf i$: $2\cdot 3 - 1\cdot 0 = 6$. $\mathbf j$: $-(x\cdot 3 - 1\cdot x) = -2x$. $\mathbf k$: $x\cdot 0 - 2\cdot x = -2x$. So $\vec a\times\vec b = (6, -2x, -2x)$.
**Step:** Its length is $\sqrt{36 + 4x^2 + 4x^2} = \sqrt{36 + 8x^2}$. Setting this equal to $\sqrt{68}$ gives $36 + 8x^2 = 68$, so $x^2 = 4$.
**Step:** So $x = 2$ or $x = -2$. Check with $x = 2$: the cross product is $(6, -4, -4)$ and $36 + 16 + 16 = 68$ ✓.

---

:: role=check kp=cross-product-components id=cross-product-check-2b
? Let $\vec a = (1, x, -2)$ and $\vec b = (0, x, 2)$, with $|\vec a\times\vec b| = \sqrt{21}$ and $x > 0$. Find $x$.

**Answer:** 1

**Solution:**
**Step:** Compute the cross product with $x$ left in: $\mathbf i$: $x\cdot 2 - (-2)(x) = 4x$. $\mathbf j$: $-(1\cdot 2 - (-2)\cdot 0) = -2$. $\mathbf k$: $1\cdot x - x\cdot 0 = x$. So $\vec a\times\vec b = (4x, -2, x)$.
**Step:** Its length is $\sqrt{16x^2 + 4 + x^2} = \sqrt{17x^2 + 4}$. Setting this equal to $\sqrt{21}$ gives $17x^2 = 17$, so $x^2 = 1$ and $x = \pm1$.
**Step:** The condition $x > 0$ leaves $x = 1$.

---

## Where the determinant formula comes from
:: role=tutorial kp=cross-product-components

Why does the determinant give the cross product? Write each vector with the unit vectors, for example $\vec a = a_1\mathbf i + a_2\mathbf j + a_3\mathbf k$, and expand $\vec a\times\vec b$ like brackets. That gives nine terms of the form (number) $\times$ ($\mathbf i\times\mathbf j$, and so on). Two facts about the unit vectors settle all nine.

Parallel vectors have cross product $\mathbf 0$ (the angle is $0$, and $\sin 0 = 0$), so $\mathbf i\times\mathbf i = \mathbf j\times\mathbf j = \mathbf k\times\mathbf k = \mathbf 0$. And the right-hand rule gives, going round the cycle $\mathbf i\to\mathbf j\to\mathbf k\to\mathbf i$,

$$\mathbf i\times\mathbf j = \mathbf k,\quad \mathbf j\times\mathbf k = \mathbf i,\quad \mathbf k\times\mathbf i = \mathbf j,$$

and going against the cycle flips the sign: $\mathbf j\times\mathbf i = -\mathbf k$, $\mathbf k\times\mathbf j = -\mathbf i$, $\mathbf i\times\mathbf k = -\mathbf j$.

For instance, $(2\mathbf i + \mathbf j)\times(\mathbf i + 3\mathbf k)$ expands to $2\,\mathbf i\times\mathbf i + 6\,\mathbf i\times\mathbf k + \mathbf j\times\mathbf i + 3\,\mathbf j\times\mathbf k = \mathbf 0 - 6\mathbf j - \mathbf k + 3\mathbf i = (3, -6, -1)$. Collecting the $\mathbf i$, $\mathbf j$ and $\mathbf k$ terms in general gives exactly the determinant expansion.

---

:: role=check kp=cross-product-components id=cross-product-check-3a
? Use $\mathbf i\times\mathbf j = \mathbf k$, $\mathbf j\times\mathbf k = \mathbf i$, $\mathbf k\times\mathbf i = \mathbf j$, the sign flip for the reverse order, and $\mathbf i\times\mathbf i = \mathbf j\times\mathbf j = \mathbf k\times\mathbf k = \mathbf 0$ to find $(2\mathbf i + 3\mathbf j)\times(\mathbf i - 4\mathbf k)$.

**Answer:** \begin{pmatrix} -12 \\ 8 \\ -3 \end{pmatrix}

**Solution:**
**Step:** Expand into four terms: $2\,\mathbf i\times\mathbf i - 8\,\mathbf i\times\mathbf k + 3\,\mathbf j\times\mathbf i - 12\,\mathbf j\times\mathbf k$.
**Step:** Replace each product: $\mathbf i\times\mathbf i = \mathbf 0$, $\mathbf i\times\mathbf k = -\mathbf j$, $\mathbf j\times\mathbf i = -\mathbf k$ and $\mathbf j\times\mathbf k = \mathbf i$. The sum is $\mathbf 0 + 8\mathbf j - 3\mathbf k - 12\mathbf i$.
**Step:** So the result is $(-12, 8, -3)$. The determinant with $\vec a = (2,3,0)$ and $\vec b = (1,0,-4)$ gives the same: $\mathbf i$: $3(-4) - 0 = -12$.

---

:: role=check kp=cross-product-components id=cross-product-check-3b
? Find $(\mathbf j + 2\mathbf k)\times(3\mathbf i - \mathbf j)$ using the same rules for the unit vectors.

**Answer:** \begin{pmatrix} 2 \\ 6 \\ -3 \end{pmatrix}

**Solution:**
**Step:** Expand into four terms: $3\,\mathbf j\times\mathbf i - \mathbf j\times\mathbf j + 6\,\mathbf k\times\mathbf i - 2\,\mathbf k\times\mathbf j$.
**Step:** Replace each product: $\mathbf j\times\mathbf i = -\mathbf k$, $\mathbf j\times\mathbf j = \mathbf 0$, $\mathbf k\times\mathbf i = \mathbf j$ and $\mathbf k\times\mathbf j = -\mathbf i$. The sum is $-3\mathbf k - \mathbf 0 + 6\mathbf j + 2\mathbf i$.
**Step:** So the result is $(2, 6, -3)$.

---

# Lesson: recap
:: id=cross-product-recap minutes=3 title="Recap: the cross product from components"

## The cross product in one minute
:: role=tutorial kp=cross-product-components

For 3D vectors, $\vec a\times\vec b$ is the vector $(a_2b_3 - a_3b_2,\ a_3b_1 - a_1b_3,\ a_1b_2 - a_2b_1)$, computed as the determinant with $\mathbf i,\mathbf j,\mathbf k$ in the first row and signs $+,-,+$ along it. It is perpendicular to both vectors, swapping the order flips its sign, and its length is $|\vec a||\vec b|\sin\theta$. When a length $|\vec a\times\vec b|$ is given with an unknown, compute the cross product with the unknown in it, write the length as a root, square, and solve.

**Fresh example.** $(1, 0, 2)\times(2, 3, -1)$: $\mathbf i$: $0 - 6 = -6$; $\mathbf j$: $-(-1 - 4) = 5$; $\mathbf k$: $3 - 0 = 3$. The result is $(-6, 5, 3)$.

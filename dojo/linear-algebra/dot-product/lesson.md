---
topic: dot-product
title: The dot product from components
order: 60
kps:
  - key: dot-product-components
    title: "Computing the dot product of two vectors from their components and using it to test for perpendicular vectors"
    prerequisites: [vector-arithmetic/vector-arithmetic]
---

# Lesson: full
:: id=dot-product-lesson minutes=18 title="The dot product from components"

## Multiply matching components and add
:: role=tutorial kp=dot-product-components

The dot product $\vec a \cdot \vec b$ of two vectors is a single **number**, not a vector. When the vectors are given by their components, there is a simple recipe: multiply the components in matching positions, then add up all those products.

For 3D vectors $\vec a = (a_1, a_2, a_3)$ and $\vec b = (b_1, b_2, b_3)$:

$$\vec a \cdot \vec b = a_1 b_1 + a_2 b_2 + a_3 b_3.$$

For example, with $\vec a = (3, -5, 2)$ and $\vec b = (4, 6, 7)$:

$$\vec a \cdot \vec b = 3\cdot 4 + (-5)\cdot 6 + 2 \cdot 7 = 12 - 30 + 14 = -4.$$

The same recipe works for vectors with any number of components, as long as both have the **same** number. In 2D, $(3, -5)\cdot(4, 6) = 12 - 30 = -18$. In 4D you add four products. Watch the signs: a negative times a positive is negative.

---

## Example: the dot product of two vectors
:: role=example kp=dot-product-components id=dot-product-components-sec1

Let $\vec a = \begin{pmatrix} -2 \\ 0.5 \\ 8 \end{pmatrix}$ and $\vec b = \begin{pmatrix} 4 \\ 6 \\ 1 \end{pmatrix}$. Find $\vec a \cdot \vec b$.

**Step 1: recall the rule.** Multiply the matching components and add: $\vec a\cdot\vec b = a_1b_1 + a_2b_2 + a_3b_3$.

**Step 2: pair up the components.** First with first, second with second, third with third:

$$\vec a \cdot \vec b = (-2)(4) + (0.5)(6) + (8)(1).$$

**Step 3: multiply, then add.** The products are $-8$, $3$ and $8$, so

$$\vec a \cdot \vec b = -8 + 3 + 8 = 3.$$

**Step 4: check.** The answer is a number, not a vector, and we used each component exactly once.

---

:: role=check kp=dot-product-components id=dot-product-lesson-check-1a
? Let $\vec a = \begin{pmatrix} 5 \\ -1 \\ 2 \end{pmatrix}$ and $\vec b = \begin{pmatrix} 3 \\ 4 \\ -6 \end{pmatrix}$. Find $\vec a \cdot \vec b$.

**Answer:** -1

**Solution:**
**Step:** Multiply matching components and add: $\vec a\cdot\vec b = 5\cdot 3 + (-1)\cdot 4 + 2\cdot(-6)$.
**Step:** The products are $15$, $-4$ and $-12$, so $\vec a \cdot \vec b = 15 - 4 - 12 = -1$.

---

:: role=check kp=dot-product-components id=dot-product-lesson-check-1b
? Let $\vec u = \langle -2, 7\rangle$ and $\vec v = \langle 5, 3\rangle$. Find $\vec u \cdot \vec v$.

**Answer:** 11

**Solution:**
**Step:** In 2D the rule has two terms: $\vec u \cdot \vec v = u_1v_1 + u_2v_2 = (-2)(5) + (7)(3)$.
**Step:** The two products are $-10$ and $21$, so the dot product is $-10 + 21 = 11$, a single number.

---

## Perpendicular vectors
:: role=tutorial kp=dot-product-components

The geometric formula for the dot product is $\vec a\cdot\vec b = |\vec a||\vec b|\cos\theta$, where $\theta$ is the angle between the two vectors. If $\theta = 90^\circ$ the vectors are perpendicular, and $\cos 90^\circ = 0$, so the dot product is $0$. In the other direction, if $\vec a\cdot\vec b = 0$ and neither vector is the zero vector, then $\cos\theta = 0$, so $\theta = 90^\circ$. Therefore

$$\vec a \perp \vec b \iff \vec a \cdot \vec b = 0.$$

This turns a geometric condition into an equation. If one component is an unknown, write out the dot product, which is an expression in the unknown, set it equal to $0$ and solve. Vectors with dot product $0$ are also called **orthogonal**.

---

## Example: finding an unknown so that two vectors are perpendicular
:: role=example kp=dot-product-components id=dot-product-components-sec2

Let $\vec a = \begin{pmatrix} 3 \\ -1 \\ 2 \end{pmatrix}$ and $\vec b = \begin{pmatrix} -4 \\ 6 \\ t \end{pmatrix}$. Given that $\vec a \perp \vec b$, find $t$.

**Step 1: turn "perpendicular" into an equation.** Two vectors are perpendicular exactly when $\vec a \cdot \vec b = 0$.

**Step 2: compute the dot product with $t$ left in.**

$$\vec a \cdot \vec b = 3(-4) + (-1)(6) + 2t = -12 - 6 + 2t = 2t - 18.$$

**Step 3: set it to zero and solve.**

$$2t - 18 = 0 \quad\Longrightarrow\quad t = 9.$$

**Step 4: check.** With $t = 9$, $\vec b = (-4, 6, 9)$ and $\vec a \cdot \vec b = -12 - 6 + 18 = 0$.

---

:: role=check kp=dot-product-components id=dot-product-lesson-check-2a
? Let $\vec u = \begin{pmatrix} 2 \\ t \\ -1 \end{pmatrix}$ and $\vec v = \begin{pmatrix} 5 \\ 3 \\ t \end{pmatrix}$. Given that $\vec u \perp \vec v$, find $t$.

**Answer:** -5

**Solution:**
**Step:** Perpendicular means $\vec u\cdot\vec v = 0$. Here the unknown appears in both vectors: $\vec u \cdot \vec v = 2\cdot 5 + t\cdot 3 + (-1)\cdot t = 10 + 3t - t = 10 + 2t$.
**Step:** Setting $10 + 2t = 0$ gives $t = -5$. Check: $\vec u = (2, -5, -1)$ and $\vec v = (5, 3, -5)$, and $10 - 15 + 5 = 0$.

---

:: role=check kp=dot-product-components id=dot-product-lesson-check-2b
? Let $\vec u = \begin{pmatrix} x \\ -2 \end{pmatrix}$ and $\vec v = \begin{pmatrix} x \\ 8 \end{pmatrix}$. Given that $\vec u \perp \vec v$ and $x > 0$, find $x$.

**Answer:** 4

**Solution:**
**Step:** Perpendicular means $\vec u\cdot\vec v = 0$: $\vec u\cdot\vec v = x\cdot x + (-2)(8) = x^2 - 16$.
**Step:** Setting $x^2 - 16 = 0$ gives $x = 4$ or $x = -4$. The question says $x > 0$, so $x = 4$.

---

## Why multiplying components works
:: role=tutorial kp=dot-product-components

Why should the sum of products give $|\vec a||\vec b|\cos\theta$? Write each vector with the unit vectors $\mathbf i = (1, 0)$ and $\mathbf j = (0, 1)$ along the axes. For example $\vec a = 3\mathbf i - 5\mathbf j$ and $\vec b = 4\mathbf i + 6\mathbf j$. The dot product can be expanded like brackets in algebra, giving four terms:

$$\vec a\cdot\vec b = (3)(4)\,\mathbf i\cdot\mathbf i + (3)(6)\,\mathbf i\cdot\mathbf j + (-5)(4)\,\mathbf j\cdot\mathbf i + (-5)(6)\,\mathbf j\cdot\mathbf j.$$

Now use the geometric formula on the unit vectors. Each has length $1$. The angle between $\mathbf i$ and itself is $0^\circ$, so $\mathbf i\cdot\mathbf i = 1\cdot 1\cdot\cos 0^\circ = 1$, and the same for $\mathbf j \cdot \mathbf j = 1$. The angle between $\mathbf i$ and $\mathbf j$ is $90^\circ$, so $\mathbf i\cdot\mathbf j = \mathbf j\cdot\mathbf i = 0$. The two middle terms vanish and what remains is

$$\vec a\cdot\vec b = (3)(4) + (-5)(6) = -18.$$

Only the products of matching components survive, which is the rule we have been using.

---

:: role=check kp=dot-product-components id=dot-product-lesson-check-3a
? Use $\mathbf i\cdot\mathbf i = \mathbf j\cdot\mathbf j = 1$ and $\mathbf i\cdot\mathbf j = \mathbf j \cdot \mathbf i = 0$ to find $(2\mathbf i + 3\mathbf j)\cdot(4\mathbf i - \mathbf j)$.

**Answer:** 5

**Solution:**
**Step:** Expand the product into four terms: $2\cdot 4\,\mathbf i\cdot\mathbf i + 2\cdot(-1)\,\mathbf i\cdot\mathbf j + 3\cdot 4\,\mathbf j\cdot\mathbf i + 3\cdot(-1)\,\mathbf j\cdot\mathbf j$.
**Step:** The two mixed terms are $0$, and $\mathbf i\cdot\mathbf i = \mathbf j\cdot\mathbf j = 1$, so the result is $8 - 3 = 5$. This is the same as $(2,3)\cdot(4,-1) = 8 - 3$.

---

:: role=check kp=dot-product-components id=dot-product-lesson-check-3b
? Find $(-\mathbf i + 4\mathbf j)\cdot(2\mathbf i + \mathbf j)$.

**Answer:** 2

**Solution:**
**Step:** Read off the components: $-\mathbf i + 4\mathbf j = (-1, 4)$ and $2\mathbf i + \mathbf j = (2, 1)$. Only the matching terms $\mathbf i\cdot\mathbf i$ and $\mathbf j\cdot\mathbf j$ survive.
**Step:** So the product is $(-1)(2) + (4)(1) = -2 + 4 = 2$.

---

# Lesson: recap
:: id=dot-product-recap minutes=4 title="Recap: the dot product from components"

## The dot product in one minute
:: role=tutorial kp=dot-product-components

For vectors with the same number of components, $\vec a\cdot\vec b = a_1b_1 + a_2b_2 + \dots + a_nb_n$: a **number**. Two non-zero vectors are perpendicular exactly when $\vec a\cdot\vec b = 0$, so "perpendicular" with an unknown means: write out the dot product, set it to $0$, solve.

**Fresh example.** $(1, t, 2)\cdot(3, -4, 5) = 3 - 4t + 10 = 13 - 4t$, which is $0$ for $t = \tfrac{13}{4}$.

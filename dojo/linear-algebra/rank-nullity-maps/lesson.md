---
topic: rank-nullity-maps
title: The rank-nullity theorem for linear maps
order: 760
kps:
  - key: rank-nullity-map
    title: "Rank plus nullity of a linear map: finding one from the other, from a description of the kernel or image, and judging statements"
    prerequisites: [kernel/kernel, image-and-rank/image, rank-nullity/rank-nullity, invertible-matrix-theorem/invertible-matrix-theorem]
---

# Lesson: full
:: id=rank-nullity-maps-lesson minutes=22 title="The rank-nullity theorem for linear maps"

## Inputs either die or survive
:: role=tutorial kp=rank-nullity-map

Every input of a linear map $T : \mathbb{R}^n \to \mathbb{R}^m$ goes one of two ways. Directions that lie in the **kernel** are crushed to $\mathbf{0}$, and the remaining directions survive and spread out to fill the **image**. The **rank-nullity theorem** says that nothing is lost or counted twice:

$$\operatorname{rank}(T) + \operatorname{nullity}(T) = n,$$

where $n$ is the dimension of the **input** space, $\operatorname{rank}(T) = \dim\operatorname{Im}(T)$ and $\operatorname{nullity}(T) = \dim\operatorname{Ker}(T)$. For a map $\mathbb{R}^n \to \mathbb{R}^n$ the input and output spaces have the same dimension. (In matrix language this is the column count: pivot columns plus free columns equal the number of columns.)

For example, suppose $T : \mathbb{R}^3 \to \mathbb{R}^3$ has image $\{(x, y, z) : 2x - y = 0\}$. Then $y = 2x$, so every image vector is $(x, 2x, z) = x(1, 2, 0) + z(0, 0, 1)$. These two vectors are independent, so $\operatorname{rank}(T) = 2$, and then $\operatorname{nullity}(T) = 3 - 2 = 1$.

---

## Example: one from the other
:: role=example kp=rank-nullity-map id=rank-nullity-maps-sec1

Let $T : \mathbb{R}^6 \to \mathbb{R}^6$ be linear with $\operatorname{nullity}(T) = 2$. Find $\operatorname{rank}(T)$.

**Step 1: recall the theorem.** For $T : \mathbb{R}^n \to \mathbb{R}^n$, $\operatorname{rank}(T) + \operatorname{nullity}(T) = n$.

**Step 2: name the pieces.** The input space is $\mathbb{R}^6$, so $n = 6$, and we are told the nullity is $2$.

**Step 3: substitute and solve.**

$$\operatorname{rank}(T) + 2 = 6 \quad\Longrightarrow\quad \operatorname{rank}(T) = 4.$$

**Step 4: interpret.** Two of the six input directions are crushed to $\mathbf{0}$, and the other four survive, so the image is a $4$-dimensional subspace of $\mathbb{R}^6$.

---

:: role=check kp=rank-nullity-map id=rank-nullity-maps-check-1a
? Let $T : \mathbb{R}^8 \to \mathbb{R}^8$ be a linear map with $\operatorname{rank}(T) = 3$. Find $\operatorname{nullity}(T)$.

**Answer:** 5

**Solution:**
**Step:** The theorem says $\operatorname{rank}(T) + \operatorname{nullity}(T) = n$, with $n = 8$ here. So $3 + \operatorname{nullity}(T) = 8$ and $\operatorname{nullity}(T) = 5$.

---

:: role=check kp=rank-nullity-map id=rank-nullity-maps-check-1b
? Let $T : \mathbb{R}^5 \to \mathbb{R}^5$ be a linear map with $\operatorname{nullity}(T) = 0$. Find $\operatorname{rank}(T)$.

**Answer:** 5

**Solution:**
**Step:** With $n = 5$, $\operatorname{rank}(T) + 0 = 5$, so $\operatorname{rank}(T) = 5$. Nothing is crushed, so the image fills all of $\mathbb{R}^5$.

---

## From a description of the kernel or image
:: role=tutorial kp=rank-nullity-map

Often the problem does not give one of the two numbers. It describes the kernel or the image by equations or by a spanning set. To use the theorem, first find the **dimension** of the described set:

- If the set is written as equations, solve them. The dimension is the number of free variables (equations that are multiples of each other, or follow from the others, do not count).
- If it is written as a span, the dimension is the number of independent vectors in it.

Then the theorem gives the other number.

---

## Example: the dimension of a described kernel
:: role=example kp=rank-nullity-map id=rank-nullity-maps-sec2

Let $T : \mathbb{R}^4 \to \mathbb{R}^4$ be linear with $\operatorname{Ker}(T) = \{(x, y, z, w) : x + y - z = 0,\ y + 2w = 0\}$. Find $\operatorname{rank}(T)$.

**Step 1: what we need.** The theorem gives $\operatorname{rank}(T) = 4 - \operatorname{nullity}(T)$, so we need $\dim\operatorname{Ker}(T)$.

**Step 2: solve the equations.** Neither equation is a multiple of the other, so they are independent, and the pivot variables are $x$ and $y$, with $z$ and $w$ free. From the second equation $y = -2w$. The first then gives $x = z - y = z + 2w$.

**Step 3: write the general kernel vector.**

$$(x, y, z, w) = (z + 2w,\ -2w,\ z,\ w) = z(1, 0, 1, 0) + w(2, -2, 0, 1).$$

**Step 4: the dimension.** The two vectors are independent (one has $z = 1, w = 0$ and the other $z = 0, w = 1$), so $\operatorname{nullity}(T) = 2$.

**Step 5: apply the theorem.** $\operatorname{rank}(T) = 4 - 2 = 2$.

---

:: role=check kp=rank-nullity-map id=rank-nullity-maps-check-2a
? Let $T : \mathbb{R}^3 \to \mathbb{R}^3$ be linear with $\operatorname{Im}(T) = \{(x, y, z) : y = 3x,\ z = -x\}$. Find $\operatorname{nullity}(T)$.

**Answer:** 2

**Solution:**
**Step:** Every vector of the image is $(x, 3x, -x) = x(1, 3, -1)$, so the image is spanned by one non-zero vector and $\operatorname{rank}(T) = 1$. The theorem gives $\operatorname{nullity}(T) = 3 - 1 = 2$.

---

:: role=check kp=rank-nullity-map id=rank-nullity-maps-check-2b
? Let $T : \mathbb{R}^4 \to \mathbb{R}^4$ be linear with $\operatorname{Ker}(T) = \{(x, y, z, w) : x + y + z + w = 0\}$. Find $\operatorname{rank}(T)$.

**Answer:** 1

**Solution:**
**Step:** One equation in four unknowns leaves three free variables, so $\operatorname{nullity}(T) = 3$ (for instance $x = -y - z - w$ with $y, z, w$ free). The theorem gives $\operatorname{rank}(T) = 4 - 3 = 1$.

---

## Judging statements
:: role=tutorial kp=rank-nullity-map

For a map $T : \mathbb{R}^n \to \mathbb{R}^n$, the invertible matrix theorem ties several facts together. The following are all equivalent:

- $T$ is a bijection (invertible),
- $\operatorname{Im}(T) = \mathbb{R}^n$,
- $\operatorname{rank}(T) = n$,
- $\operatorname{Ker}(T) = \{\mathbf{0}\}$,
- $\operatorname{nullity}(T) = 0$.

Combined with $\operatorname{rank} + \operatorname{nullity} = n$, this lets you decide a statement: work out the rank or nullity it implies, then check each claim against the theorem. A map whose nullity is above $0$ is never a bijection.

---

## Example: which statements hold?
:: role=example kp=rank-nullity-map id=rank-nullity-maps-sec3

Let $T : \mathbb{R}^5 \to \mathbb{R}^5$ be linear, and let $\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3, \mathbf{v}_4$ be linearly independent vectors in $\mathbb{R}^5$. If $\operatorname{Im}(T) = \operatorname{Span}\{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3, \mathbf{v}_4\}$, which of these statements follow?

I. $\operatorname{rank}(T) = 4$

II. $\operatorname{nullity}(T) = 4$

III. $\operatorname{Ker}(T) = \{\mathbf{0}\}$

**Step 1: the rank.** The image is spanned by four **independent** vectors, so they form a basis of it and $\operatorname{rank}(T) = 4$. Statement I is **true**.

**Step 2: the nullity.** By the theorem, $\operatorname{nullity}(T) = 5 - 4 = 1$. Statement II says $4$, so it is **false**. (The trap is to confuse the nullity with the rank.)

**Step 3: the kernel.** A trivial kernel means nullity $0$, but the nullity is $1$. So $\operatorname{Ker}(T) \neq \{\mathbf{0}\}$, and statement III is **false**. Equivalently, $T$ is not a bijection, since its rank $4$ is below $5$.

**Step 4: combine.** Only statement I is true.

---

:: role=check kp=rank-nullity-map id=rank-nullity-maps-check-3a
? Let $T : \mathbb{R}^4 \to \mathbb{R}^4$ be linear, and let $\mathbf{v}_1, \mathbf{v}_2$ be linearly independent vectors in $\mathbb{R}^4$ with $\operatorname{Im}(T) = \operatorname{Span}\{\mathbf{v}_1, \mathbf{v}_2\}$. Consider the statements:

I. $\operatorname{rank}(T) = 2$

II. $\operatorname{nullity}(T) = 2$

III. $\operatorname{Ker}(T) = \{\mathbf{0}\}$

Which of them are true?

1. I only
2. II only
3. I and II only
4. III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** The image has a basis of two independent vectors, so $\operatorname{rank}(T) = 2$ (I true). Then $\operatorname{nullity}(T) = 4 - 2 = 2$ (II true), and since the nullity is not $0$, the kernel is not $\{\mathbf{0}\}$ (III false). The answer is "I and II only".

---

:: role=check kp=rank-nullity-map id=rank-nullity-maps-check-3b
? Let $T : \mathbb{R}^3 \to \mathbb{R}^3$ be linear, and let $\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3$ be linearly independent vectors in $\mathbb{R}^3$ with $\operatorname{Im}(T) = \operatorname{Span}\{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3\}$. Consider the statements:

I. $\operatorname{rank}(T) = 3$

II. $\operatorname{nullity}(T) = 3$

III. $T$ is a bijection

Which of them are true?

1. I only
2. II only
3. I and II only
4. I and III only
5. II and III only

**Correct:** 4

**Solution:**
**Step:** Three independent vectors span a space of dimension $3$, so $\operatorname{rank}(T) = 3$ (I true). Then $\operatorname{nullity}(T) = 3 - 3 = 0$, so II is false. A rank equal to $n = 3$ means $T$ is a bijection by the invertible matrix theorem, so III is true. The answer is "I and III only".

---

# Lesson: recap
:: id=rank-nullity-maps-recap minutes=4 title="Recap: the rank-nullity theorem for linear maps"

## Rank plus nullity in one minute
:: role=tutorial kp=rank-nullity-map

For a linear map $T$ on $\mathbb{R}^n$, $\operatorname{rank}(T) + \operatorname{nullity}(T) = n$, where the rank is $\dim\operatorname{Im}(T)$ and the nullity is $\dim\operatorname{Ker}(T)$. If a problem describes the kernel or image, find that set's dimension first (free variables of the equations, or independent vectors of the span), then use the theorem for the other number. For $T : \mathbb{R}^n \to \mathbb{R}^n$, $T$ is a bijection exactly when $\operatorname{rank}(T) = n$, i.e. when $\operatorname{nullity}(T) = 0$ and $\operatorname{Ker}(T) = \{\mathbf{0}\}$.

**Fresh example.** If $T : \mathbb{R}^7 \to \mathbb{R}^7$ has $\operatorname{Ker}(T) = \operatorname{Span}\{\mathbf{u}_1, \mathbf{u}_2, \mathbf{u}_3\}$ with the $\mathbf{u}_i$ independent, then $\operatorname{nullity}(T) = 3$, $\operatorname{rank}(T) = 4$, and $T$ is not a bijection.

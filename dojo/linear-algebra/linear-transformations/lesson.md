---
topic: linear-transformations
title: Introduction to linear transformations
order: 700
kps:
  - key: linear-transformation
    title: "Deciding whether a map is linear, and using linearity to find the image of a vector from the images of others"
    prerequisites: [matrix-times-vector/matrix-times-vector, vector-arithmetic/vector-arithmetic]
---

# Lesson: full
:: id=linear-transformations-lesson minutes=30 title="Introduction to linear transformations"

## Maps that send vectors to vectors
:: role=tutorial kp=linear-transformation

A function such as $f(x) = 2x + 1$ takes a number and returns a number. A **transformation** (also called a **map**) $T$ does the same with vectors: it takes a vector as input and returns a vector as output. For example,

$$T\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} x + y \\ 2y \end{bmatrix}$$

says that to find the output for any input $(x, y)$, we put $x + y$ in the first entry and $2y$ in the second. For the input $(-1, 3)$ we get

$$T\begin{bmatrix} -1 \\ 3 \end{bmatrix} = \begin{bmatrix} -1 + 3 \\ 2 \cdot 3 \end{bmatrix} = \begin{bmatrix} 2 \\ 6 \end{bmatrix}.$$

We say $T$ **maps** $(-1, 3)$ to $(2, 6)$, and $(2, 6)$ is the **image** of $(-1, 3)$. The input and the output do not have to have the same number of entries: a map can take vectors of $\mathbb{R}^3$ to vectors of $\mathbb{R}^2$.

---

:: role=check kp=linear-transformation id=linear-transformation-check-0
? A map is given by $T\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} 2x - y \\ x + 3y \end{bmatrix}$. Find $T\begin{bmatrix} -2 \\ 1 \end{bmatrix}$.

Enter a $2 \times 1$ matrix.

**Answer:** \begin{pmatrix} -5 \\ 1 \end{pmatrix}

**Solution:**
**Step:** To evaluate a map we put the entries of the input into the formula. With $x = -2$ and $y = 1$, the first entry is $2(-2) - 1 = -5$ and the second is $-2 + 3(1) = 1$. So the image is $(-5, 1)$.

---

## The two properties of linearity
:: role=tutorial kp=linear-transformation

A map $T$ is a **linear transformation** (or **linear map**) when it respects the two operations of vectors:

1. $T(k\mathbf{v}) = kT(\mathbf{v})$ for every vector $\mathbf{v}$ and every number $k$ (scaling the input scales the output).
2. $T(\mathbf{v}_1 + \mathbf{v}_2) = T(\mathbf{v}_1) + T(\mathbf{v}_2)$ for all vectors $\mathbf{v}_1, \mathbf{v}_2$ (adding the inputs adds the outputs).

Both must hold **for all** vectors and numbers, so to show that a map is linear we check them with general letters, and to show that it is not linear, one concrete example where either fails is enough. Taking $k = 0$ in property 1 shows that a linear map always has $T(\mathbf{0}) = \mathbf{0}$.

The two properties together say $T(a\mathbf{v} + b\mathbf{w}) = aT(\mathbf{v}) + bT(\mathbf{w})$. This is the form we will use to find images.

Let us test $T(x, y) = (x + y, 2y)$. Property 1: $T(kx, ky) = (kx + ky, 2ky) = k(x + y, 2y) = kT(x, y)$. Property 2: $T(x_1 + x_2, y_1 + y_2) = ((x_1 + y_1) + (x_2 + y_2),\ 2y_1 + 2y_2) = T(x_1, y_1) + T(x_2, y_2)$. Both hold, so $T$ is linear.

---

## Example: scaling the input
:: role=example kp=linear-transformation id=linear-transformation-sec1

$T$ is a linear transformation with $T\begin{bmatrix} 20 \\ -10 \end{bmatrix} = \begin{bmatrix} 30 \\ -40 \end{bmatrix}$. Find $T\begin{bmatrix} 2 \\ -1 \end{bmatrix}$.

**Step 1: the property.** For a linear map, $T(k\mathbf{v}) = kT(\mathbf{v})$. So if one input is a multiple of another, its image is the same multiple of the other image.

**Step 2: relate the inputs.** $\begin{bmatrix} 20 \\ -10 \end{bmatrix} = 10\begin{bmatrix} 2 \\ -1 \end{bmatrix}$.

**Step 3: apply linearity.** $T\begin{bmatrix} 20 \\ -10 \end{bmatrix} = T\left(10\begin{bmatrix} 2 \\ -1 \end{bmatrix}\right) = 10\,T\begin{bmatrix} 2 \\ -1 \end{bmatrix}$.

**Step 4: solve.** We know the left side is $(30, -40)$, so $10\,T\begin{bmatrix} 2 \\ -1 \end{bmatrix} = \begin{bmatrix} 30 \\ -40 \end{bmatrix}$ and $T\begin{bmatrix} 2 \\ -1 \end{bmatrix} = \dfrac{1}{10}\begin{bmatrix} 30 \\ -40 \end{bmatrix} = \begin{bmatrix} 3 \\ -4 \end{bmatrix}$.

---

:: role=check kp=linear-transformation id=linear-transformation-check-1a
? $T$ is a linear transformation with $T\begin{bmatrix} 12 \\ 16 \end{bmatrix} = \begin{bmatrix} -8 \\ 20 \end{bmatrix}$. Find $T\begin{bmatrix} 3 \\ 4 \end{bmatrix}$.

Enter a $2 \times 1$ matrix.

**Answer:** \begin{pmatrix} -2 \\ 5 \end{pmatrix}

**Solution:**
**Step:** Linearity gives $T(k\mathbf{v}) = kT(\mathbf{v})$. Since $(12, 16) = 4\,(3, 4)$, we have $4\,T(3, 4) = (-8, 20)$, so $T(3, 4) = \tfrac14(-8, 20) = (-2, 5)$.

---

:: role=check kp=linear-transformation id=linear-transformation-check-1b
? $T$ is a linear transformation with $T\begin{bmatrix} 2 \\ 5 \end{bmatrix} = \begin{bmatrix} 3 \\ -4 \end{bmatrix}$. Find $T\begin{bmatrix} -6 \\ -15 \end{bmatrix}$.

Enter a $2 \times 1$ matrix.

**Answer:** \begin{pmatrix} -9 \\ 12 \end{pmatrix}

**Solution:**
**Step:** Here the new input is a multiple of the known one: $(-6, -15) = -3\,(2, 5)$. By $T(k\mathbf{v}) = kT(\mathbf{v})$ with $k = -3$, $T(-6, -15) = -3\,(3, -4) = (-9, 12)$. The minus sign flips both entries.

---

## Example: a combination of two vectors
:: role=example kp=linear-transformation id=linear-transformation-sec2

$T$ is a linear transformation with $T(5\mathbf{v}_1 + \mathbf{v}_2) = \begin{bmatrix} -3 \\ 17 \end{bmatrix}$ and $T(\mathbf{v}_2) = \begin{bmatrix} 2 \\ -3 \end{bmatrix}$. Find $T(\mathbf{v}_1)$.

**Step 1: the property.** Linearity gives $T(a\mathbf{v} + b\mathbf{w}) = aT(\mathbf{v}) + bT(\mathbf{w})$: the map can be applied to each part separately.

**Step 2: split the first image.** $T(5\mathbf{v}_1 + \mathbf{v}_2) = 5\,T(\mathbf{v}_1) + T(\mathbf{v}_2)$.

**Step 3: substitute what we know.** $\begin{bmatrix} -3 \\ 17 \end{bmatrix} = 5\,T(\mathbf{v}_1) + \begin{bmatrix} 2 \\ -3 \end{bmatrix}$.

**Step 4: isolate.** $5\,T(\mathbf{v}_1) = \begin{bmatrix} -3 - 2 \\ 17 + 3 \end{bmatrix} = \begin{bmatrix} -5 \\ 20 \end{bmatrix}$, so $T(\mathbf{v}_1) = \dfrac15\begin{bmatrix} -5 \\ 20 \end{bmatrix} = \begin{bmatrix} -1 \\ 4 \end{bmatrix}$.

---

:: role=check kp=linear-transformation id=linear-transformation-check-2a
? $T$ is a linear transformation with $T(\mathbf{v}_1 + 4\mathbf{v}_2) = \begin{bmatrix} 11 \\ -3 \end{bmatrix}$ and $T(\mathbf{v}_1) = \begin{bmatrix} 3 \\ 1 \end{bmatrix}$. Find $T(\mathbf{v}_2)$.

Enter a $2 \times 1$ matrix.

**Answer:** \begin{pmatrix} 2 \\ -1 \end{pmatrix}

**Solution:**
**Step:** By linearity, $T(\mathbf{v}_1 + 4\mathbf{v}_2) = T(\mathbf{v}_1) + 4\,T(\mathbf{v}_2)$. Substituting, $(11, -3) = (3, 1) + 4\,T(\mathbf{v}_2)$, so $4\,T(\mathbf{v}_2) = (8, -4)$ and $T(\mathbf{v}_2) = (2, -1)$.

---

:: role=check kp=linear-transformation id=linear-transformation-check-2b
? $T$ is a linear transformation with $T(3\mathbf{v}_1 - \mathbf{v}_2) = \begin{bmatrix} 5 \\ 4 \end{bmatrix}$ and $T(\mathbf{v}_2) = \begin{bmatrix} 1 \\ 2 \end{bmatrix}$. Find $T(\mathbf{v}_1)$.

Enter a $2 \times 1$ matrix.

**Answer:** \begin{pmatrix} 2 \\ 2 \end{pmatrix}

**Solution:**
**Step:** By linearity, $T(3\mathbf{v}_1 - \mathbf{v}_2) = 3\,T(\mathbf{v}_1) - T(\mathbf{v}_2)$. So $(5, 4) = 3\,T(\mathbf{v}_1) - (1, 2)$. Adding $(1, 2)$ to both sides gives $3\,T(\mathbf{v}_1) = (6, 6)$, so $T(\mathbf{v}_1) = (2, 2)$. Note that the minus sign in front of $\mathbf{v}_2$ means we **add** $T(\mathbf{v}_2)$ when we move it across.

---

## Example: a hidden relation between the inputs
:: role=example kp=linear-transformation id=linear-transformation-sec3

$T$ is a linear transformation, $\mathbf{v}_1 + \mathbf{v}_2 = \mathbf{0}$, and $T(\mathbf{v}_1) = \begin{bmatrix} 4 \\ -6 \\ 10 \end{bmatrix}$. Find $T(9\mathbf{v}_1 + 5\mathbf{v}_2)$.

**Step 1: the idea.** We do not know $T(\mathbf{v}_2)$ directly. But the relation $\mathbf{v}_1 + \mathbf{v}_2 = \mathbf{0}$ lets us rewrite $9\mathbf{v}_1 + 5\mathbf{v}_2$ in terms of $\mathbf{v}_1$ alone, and then linearity does the rest.

**Step 2: rewrite.** Split $9\mathbf{v}_1$ as $4\mathbf{v}_1 + 5\mathbf{v}_1$, so $9\mathbf{v}_1 + 5\mathbf{v}_2 = 4\mathbf{v}_1 + 5(\mathbf{v}_1 + \mathbf{v}_2) = 4\mathbf{v}_1 + 5 \cdot \mathbf{0} = 4\mathbf{v}_1$.

**Step 3: apply linearity.** $T(9\mathbf{v}_1 + 5\mathbf{v}_2) = T(4\mathbf{v}_1) = 4\,T(\mathbf{v}_1)$.

**Step 4: compute.** $4\begin{bmatrix} 4 \\ -6 \\ 10 \end{bmatrix} = \begin{bmatrix} 16 \\ -24 \\ 40 \end{bmatrix}$.

---

:: role=check kp=linear-transformation id=linear-transformation-check-3a
? $T$ is a linear transformation, $\mathbf{v}_1 + \mathbf{v}_2 = \mathbf{0}$, and $T(\mathbf{v}_1) = \begin{bmatrix} 2 \\ 0 \\ -3 \end{bmatrix}$. Find $T(7\mathbf{v}_1 + 10\mathbf{v}_2)$.

Enter a $3 \times 1$ matrix.

**Answer:** \begin{pmatrix} -6 \\ 0 \\ 9 \end{pmatrix}

**Solution:**
**Step:** Split $10\mathbf{v}_2$ so that a copy of $\mathbf{v}_1 + \mathbf{v}_2$ appears: $7\mathbf{v}_1 + 10\mathbf{v}_2 = 10(\mathbf{v}_1 + \mathbf{v}_2) - 3\mathbf{v}_1 = -3\mathbf{v}_1$. Then $T(-3\mathbf{v}_1) = -3\,T(\mathbf{v}_1) = (-6, 0, 9)$.

---

:: role=check kp=linear-transformation id=linear-transformation-check-3b
? $T$ is a linear transformation, $\mathbf{v}_1 + \mathbf{v}_2 = \mathbf{0}$, and $T(\mathbf{v}_2) = \begin{bmatrix} 1 \\ -5 \\ 2 \end{bmatrix}$. Find $T(8\mathbf{v}_1 + 3\mathbf{v}_2)$.

Enter a $3 \times 1$ matrix.

**Answer:** \begin{pmatrix} -5 \\ 25 \\ -10 \end{pmatrix}

**Solution:**
**Step:** The relation says $\mathbf{v}_1 = -\mathbf{v}_2$. So $8\mathbf{v}_1 + 3\mathbf{v}_2 = -8\mathbf{v}_2 + 3\mathbf{v}_2 = -5\mathbf{v}_2$. By linearity $T(-5\mathbf{v}_2) = -5\,T(\mathbf{v}_2) = -5(1, -5, 2) = (-5, 25, -10)$.

---

## Example: is a map linear?
:: role=example kp=linear-transformation id=linear-transformation-sec4

Let $T\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} xy \\ x \end{bmatrix}$. Which statements are true?

I. $T(k\mathbf{v}) = kT(\mathbf{v})$ for every vector $\mathbf{v}$ and number $k$.

II. $T(\mathbf{v}_1 + \mathbf{v}_2) = T(\mathbf{v}_1) + T(\mathbf{v}_2)$ for all vectors $\mathbf{v}_1, \mathbf{v}_2$.

III. $T$ is **not** a linear transformation.

**Step 1: the definition.** $T$ is linear exactly when both properties hold for all inputs. A single counterexample to either property shows the map is not linear.

**Step 2: statement I.** For $\mathbf{v} = (x, y)$, $T(k\mathbf{v}) = T(kx, ky) = (k^2xy,\ kx)$, while $kT(\mathbf{v}) = (kxy,\ kx)$. Test $\mathbf{v} = (1, 1)$ and $k = 2$: $T(2, 2) = (4, 2)$, but $2T(1, 1) = 2(1, 1) = (2, 2)$. They differ, so I is false.

**Step 3: statement II.** Take $\mathbf{v}_1 = (1, 0)$ and $\mathbf{v}_2 = (0, 1)$. Then $T(\mathbf{v}_1) = (0, 1)$ and $T(\mathbf{v}_2) = (0, 0)$, so $T(\mathbf{v}_1) + T(\mathbf{v}_2) = (0, 1)$, but $T(\mathbf{v}_1 + \mathbf{v}_2) = T(1, 1) = (1, 1)$. So II is false.

**Step 4: statement III.** Since the properties fail, $T$ is not linear and III is true. The answer is "III only". The cause is the product $xy$: linear maps only allow entries that are sums of multiples of $x$ and $y$.

---

:: role=check kp=linear-transformation id=linear-transformation-check-4a
? Let $T\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} 3x - y \\ x + 4y \end{bmatrix}$. Which statements are true?

I. $T(k\mathbf{v}) = kT(\mathbf{v})$ for every vector $\mathbf{v}$ and number $k$.

II. $T(\mathbf{v}_1 + \mathbf{v}_2) = T(\mathbf{v}_1) + T(\mathbf{v}_2)$ for all vectors $\mathbf{v}_1, \mathbf{v}_2$.

III. $T$ is **not** a linear transformation.

1. I only
2. II only
3. I and II only
4. III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** Both entries are sums of multiples of $x$ and $y$. Property 1: $T(kx, ky) = (3kx - ky,\ kx + 4ky) = k(3x - y,\ x + 4y) = kT(x, y)$, so I is true. Property 2: $T(x_1 + x_2, y_1 + y_2) = (3x_1 + 3x_2 - y_1 - y_2,\ x_1 + x_2 + 4y_1 + 4y_2)$, which equals $T(x_1, y_1) + T(x_2, y_2)$ after regrouping, so II is true. Both hold, so $T$ is linear and III is false. The answer is "I and II only" (option 3).

---

:: role=check kp=linear-transformation id=linear-transformation-check-4b
? Let $T\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} x + 1 \\ y \end{bmatrix}$. Which statements are true?

I. $T(k\mathbf{v}) = kT(\mathbf{v})$ for every vector $\mathbf{v}$ and number $k$.

II. $T(\mathbf{v}_1 + \mathbf{v}_2) = T(\mathbf{v}_1) + T(\mathbf{v}_2)$ for all vectors $\mathbf{v}_1, \mathbf{v}_2$.

III. $T$ is **not** a linear transformation.

1. I only
2. II only
3. III only
4. I and III only
5. II and III only

**Correct:** 3

**Solution:**
**Step:** The constant $+1$ breaks both properties. For I, take $\mathbf{v} = (0, 0)$ and $k = 2$: $T(0, 0) = (1, 0)$ but $2T(0, 0) = (2, 0)$. For II, take $\mathbf{v}_1 = \mathbf{v}_2 = (0, 0)$: $T(0, 0) = (1, 0)$ while $T(0, 0) + T(0, 0) = (2, 0)$. Both statements are false, and $T$ is not linear, so only III is true (option 3). A linear map must send $\mathbf{0}$ to $\mathbf{0}$, and this one does not.

---

# Lesson: recap
:: id=linear-transformations-recap minutes=4 title="Recap: linear transformations"

## Linear maps in one minute
:: role=tutorial kp=linear-transformation

A map $T$ is linear when $T(k\mathbf{v}) = kT(\mathbf{v})$ and $T(\mathbf{v}_1 + \mathbf{v}_2) = T(\mathbf{v}_1) + T(\mathbf{v}_2)$ for all vectors and numbers, equivalently $T(a\mathbf{v} + b\mathbf{w}) = aT(\mathbf{v}) + bT(\mathbf{w})$. To prove linearity, check both with general letters. To disprove it, give one counterexample (for instance $T(\mathbf{0}) \neq \mathbf{0}$, a product or a power of the variables, or a constant added). To find an image, rewrite the input as a combination of inputs whose images are known (using given relations such as $\mathbf{v}_1 + \mathbf{v}_2 = \mathbf{0}$) and apply $T$ to each part.

**Fresh example.** If $T$ is linear with $T(\mathbf{u}) = (1, 2)$ and $T(\mathbf{w}) = (0, 3)$, then $T(2\mathbf{u} + \mathbf{w}) = 2(1, 2) + (0, 3) = (2, 7)$.

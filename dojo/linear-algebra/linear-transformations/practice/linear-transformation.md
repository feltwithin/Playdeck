:: id=linear-transformation-01 kp=linear-transformation d=1 section=linear-transformation-sec1
? $T$ is a linear transformation with $T\begin{bmatrix} 6 \\ -15 \end{bmatrix} = \begin{bmatrix} -9 \\ 12 \end{bmatrix}$. Find $T\begin{bmatrix} 2 \\ -5 \end{bmatrix}$.

Enter a $2 \times 1$ matrix.

**Answer:** \begin{pmatrix} -3 \\ 4 \end{pmatrix}

**Solution:**
**Step:** For a linear map, $T(k\mathbf{v}) = kT(\mathbf{v})$. So if one input is a multiple of another, the images are related by the same multiple.
**Step:** Compare the inputs: $\begin{bmatrix} 6 \\ -15 \end{bmatrix} = 3\begin{bmatrix} 2 \\ -5 \end{bmatrix}$, so $T\begin{bmatrix} 6 \\ -15 \end{bmatrix} = 3\,T\begin{bmatrix} 2 \\ -5 \end{bmatrix}$.
**Step:** Therefore $3\,T\begin{bmatrix} 2 \\ -5 \end{bmatrix} = \begin{bmatrix} -9 \\ 12 \end{bmatrix}$, and dividing by $3$ gives $T\begin{bmatrix} 2 \\ -5 \end{bmatrix} = \begin{bmatrix} -3 \\ 4 \end{bmatrix}$.

---

:: id=linear-transformation-02 kp=linear-transformation d=1 section=linear-transformation-sec1
? $T$ is a linear transformation with $T\begin{bmatrix} 3 \\ -2 \end{bmatrix} = \begin{bmatrix} 5 \\ -1 \end{bmatrix}$. Find $T\begin{bmatrix} -9 \\ 6 \end{bmatrix}$.

Enter a $2 \times 1$ matrix.

**Answer:** \begin{pmatrix} -15 \\ 3 \end{pmatrix}

**Solution:**
**Step:** Linearity gives $T(k\mathbf{v}) = kT(\mathbf{v})$. Here the unknown image belongs to the larger input, so we multiply the known image.
**Step:** Compare the inputs: $\begin{bmatrix} -9 \\ 6 \end{bmatrix} = -3\begin{bmatrix} 3 \\ -2 \end{bmatrix}$, so $k = -3$.
**Step:** Then $T\begin{bmatrix} -9 \\ 6 \end{bmatrix} = -3\begin{bmatrix} 5 \\ -1 \end{bmatrix} = \begin{bmatrix} -15 \\ 3 \end{bmatrix}$. The negative factor flips the sign of both entries.

---

:: id=linear-transformation-03 kp=linear-transformation d=2 section=linear-transformation-sec2
? $T$ is a linear transformation with $T(3\mathbf{v}_1 + \mathbf{v}_2) = \begin{bmatrix} 10 \\ 7 \end{bmatrix}$ and $T(\mathbf{v}_2) = \begin{bmatrix} 4 \\ -2 \end{bmatrix}$. Find $T(\mathbf{v}_1)$.

Enter a $2 \times 1$ matrix.

**Answer:** \begin{pmatrix} 2 \\ 3 \end{pmatrix}

**Solution:**
**Step:** Linearity gives $T(a\mathbf{v} + b\mathbf{w}) = aT(\mathbf{v}) + bT(\mathbf{w})$, so we can split the image of a combination.
**Step:** $T(3\mathbf{v}_1 + \mathbf{v}_2) = 3\,T(\mathbf{v}_1) + T(\mathbf{v}_2)$, so $\begin{bmatrix} 10 \\ 7 \end{bmatrix} = 3\,T(\mathbf{v}_1) + \begin{bmatrix} 4 \\ -2 \end{bmatrix}$.
**Step:** Subtract: $3\,T(\mathbf{v}_1) = \begin{bmatrix} 6 \\ 9 \end{bmatrix}$, so $T(\mathbf{v}_1) = \begin{bmatrix} 2 \\ 3 \end{bmatrix}$.

---

:: id=linear-transformation-04 kp=linear-transformation d=2 section=linear-transformation-sec2
? $T$ is a linear transformation with $T(\mathbf{v}_1 + 2\mathbf{v}_2) = \begin{bmatrix} 7 \\ -3 \end{bmatrix}$ and $T(\mathbf{v}_1) = \begin{bmatrix} 1 \\ 5 \end{bmatrix}$. Find $T(\mathbf{v}_2)$.

Enter a $2 \times 1$ matrix.

**Answer:** \begin{pmatrix} 3 \\ -4 \end{pmatrix}

**Solution:**
**Step:** By linearity, $T(\mathbf{v}_1 + 2\mathbf{v}_2) = T(\mathbf{v}_1) + 2\,T(\mathbf{v}_2)$. The unknown this time is $T(\mathbf{v}_2)$, which has the factor $2$.
**Step:** Substitute: $\begin{bmatrix} 7 \\ -3 \end{bmatrix} = \begin{bmatrix} 1 \\ 5 \end{bmatrix} + 2\,T(\mathbf{v}_2)$, so $2\,T(\mathbf{v}_2) = \begin{bmatrix} 6 \\ -8 \end{bmatrix}$.
**Step:** Divide by $2$: $T(\mathbf{v}_2) = \begin{bmatrix} 3 \\ -4 \end{bmatrix}$.

---

:: id=linear-transformation-05 kp=linear-transformation d=3 section=linear-transformation-sec2
? $T$ is a linear transformation with $T(2\mathbf{v}_1 - 3\mathbf{v}_2) = \begin{bmatrix} 1 \\ 10 \end{bmatrix}$ and $T(\mathbf{v}_2) = \begin{bmatrix} -1 \\ 4 \end{bmatrix}$. Find $T(\mathbf{v}_1)$.

Enter a $2 \times 1$ matrix.

**Answer:** \begin{pmatrix} -1 \\ 11 \end{pmatrix}

**Solution:**
**Step:** Linearity splits the image: $T(2\mathbf{v}_1 - 3\mathbf{v}_2) = 2\,T(\mathbf{v}_1) - 3\,T(\mathbf{v}_2)$. We know $T(\mathbf{v}_2)$, so only $T(\mathbf{v}_1)$ is unknown.
**Step:** Substitute: $\begin{bmatrix} 1 \\ 10 \end{bmatrix} = 2\,T(\mathbf{v}_1) - 3\begin{bmatrix} -1 \\ 4 \end{bmatrix} = 2\,T(\mathbf{v}_1) + \begin{bmatrix} 3 \\ -12 \end{bmatrix}$.
**Step:** Subtract $(3, -12)$: $2\,T(\mathbf{v}_1) = \begin{bmatrix} 1 - 3 \\ 10 + 12 \end{bmatrix} = \begin{bmatrix} -2 \\ 22 \end{bmatrix}$.
**Step:** Divide by $2$: $T(\mathbf{v}_1) = \begin{bmatrix} -1 \\ 11 \end{bmatrix}$. Check: $2(-1, 11) - 3(-1, 4) = (-2 + 3,\ 22 - 12) = (1, 10)$.

---

:: id=linear-transformation-06 kp=linear-transformation d=2 section=linear-transformation-sec3
? $T$ is a linear transformation, $\mathbf{v}_1 + \mathbf{v}_2 = \mathbf{0}$, and $T(\mathbf{v}_1) = \begin{bmatrix} 6 \\ -9 \\ 12 \end{bmatrix}$. Find $T(13\mathbf{v}_1 + 7\mathbf{v}_2)$.

Enter a $3 \times 1$ matrix.

**Answer:** \begin{pmatrix} 36 \\ -54 \\ 72 \end{pmatrix}

**Solution:**
**Step:** We only know $T(\mathbf{v}_1)$, so we use $\mathbf{v}_1 + \mathbf{v}_2 = \mathbf{0}$ to rewrite the input using $\mathbf{v}_1$ alone.
**Step:** $13\mathbf{v}_1 + 7\mathbf{v}_2 = 6\mathbf{v}_1 + 7(\mathbf{v}_1 + \mathbf{v}_2) = 6\mathbf{v}_1 + 7 \cdot \mathbf{0} = 6\mathbf{v}_1$.
**Step:** By linearity, $T(6\mathbf{v}_1) = 6\,T(\mathbf{v}_1) = 6\begin{bmatrix} 6 \\ -9 \\ 12 \end{bmatrix} = \begin{bmatrix} 36 \\ -54 \\ 72 \end{bmatrix}$.

---

:: id=linear-transformation-07 kp=linear-transformation d=2 section=linear-transformation-sec3
? $T$ is a linear transformation, $\mathbf{v}_1 + \mathbf{v}_2 = \mathbf{0}$, and $T(\mathbf{v}_2) = \begin{bmatrix} -4 \\ 10 \\ 2 \end{bmatrix}$. Find $T(9\mathbf{v}_1 + 14\mathbf{v}_2)$.

Enter a $3 \times 1$ matrix.

**Answer:** \begin{pmatrix} -20 \\ 50 \\ 10 \end{pmatrix}

**Solution:**
**Step:** This time the known image is of $\mathbf{v}_2$, so we rewrite the input using $\mathbf{v}_2$ alone, with the relation $\mathbf{v}_1 + \mathbf{v}_2 = \mathbf{0}$.
**Step:** $9\mathbf{v}_1 + 14\mathbf{v}_2 = 9(\mathbf{v}_1 + \mathbf{v}_2) + 5\mathbf{v}_2 = 5\mathbf{v}_2$.
**Step:** By linearity, $T(5\mathbf{v}_2) = 5\,T(\mathbf{v}_2) = 5\begin{bmatrix} -4 \\ 10 \\ 2 \end{bmatrix} = \begin{bmatrix} -20 \\ 50 \\ 10 \end{bmatrix}$.

---

:: id=linear-transformation-08 kp=linear-transformation d=3 section=linear-transformation-sec3
? $T$ is a linear transformation, $\mathbf{v}_1 + \mathbf{v}_2 = \mathbf{0}$, and $T(\mathbf{v}_2) = \begin{bmatrix} 2 \\ -1 \\ 3 \end{bmatrix}$. Find $T(3\mathbf{v}_1 - 5\mathbf{v}_2)$.

Enter a $3 \times 1$ matrix.

**Answer:** \begin{pmatrix} -16 \\ 8 \\ -24 \end{pmatrix}

**Solution:**
**Step:** The relation $\mathbf{v}_1 + \mathbf{v}_2 = \mathbf{0}$ means $\mathbf{v}_1 = -\mathbf{v}_2$. The known image is of $\mathbf{v}_2$, so we replace $\mathbf{v}_1$ everywhere.
**Step:** $3\mathbf{v}_1 - 5\mathbf{v}_2 = 3(-\mathbf{v}_2) - 5\mathbf{v}_2 = -8\mathbf{v}_2$. The signs add up because both terms are negative multiples of $\mathbf{v}_2$.
**Step:** By linearity, $T(-8\mathbf{v}_2) = -8\,T(\mathbf{v}_2) = -8\begin{bmatrix} 2 \\ -1 \\ 3 \end{bmatrix} = \begin{bmatrix} -16 \\ 8 \\ -24 \end{bmatrix}$.
**Step:** Check by a second route: $T(\mathbf{v}_1) = T(-\mathbf{v}_2) = -T(\mathbf{v}_2) = (-2, 1, -3)$, so $3T(\mathbf{v}_1) - 5T(\mathbf{v}_2) = (-6, 3, -9) - (10, -5, 15) = (-16, 8, -24)$.

---

:: id=linear-transformation-09 kp=linear-transformation d=3 section=linear-transformation-sec3
? $T$ is a linear transformation, $\mathbf{v}_1 - 2\mathbf{v}_2 = \mathbf{0}$, and $T(\mathbf{v}_2) = \begin{bmatrix} 1 \\ -3 \\ 2 \end{bmatrix}$. Find $T(5\mathbf{v}_1 - 3\mathbf{v}_2)$.

Enter a $3 \times 1$ matrix.

**Answer:** \begin{pmatrix} 7 \\ -21 \\ 14 \end{pmatrix}

**Solution:**
**Step:** The relation $\mathbf{v}_1 - 2\mathbf{v}_2 = \mathbf{0}$ says $\mathbf{v}_1 = 2\mathbf{v}_2$. We use it to write the input with $\mathbf{v}_2$ alone, since only $T(\mathbf{v}_2)$ is known.
**Step:** $5\mathbf{v}_1 - 3\mathbf{v}_2 = 5(2\mathbf{v}_2) - 3\mathbf{v}_2 = 7\mathbf{v}_2$.
**Step:** By linearity, $T(7\mathbf{v}_2) = 7\,T(\mathbf{v}_2) = 7\begin{bmatrix} 1 \\ -3 \\ 2 \end{bmatrix} = \begin{bmatrix} 7 \\ -21 \\ 14 \end{bmatrix}$.
**Step:** Check with the first route: $T(\mathbf{v}_1) = 2\,T(\mathbf{v}_2) = (2, -6, 4)$, so $5T(\mathbf{v}_1) - 3T(\mathbf{v}_2) = (10, -30, 20) - (3, -9, 6) = (7, -21, 14)$.

---

:: id=linear-transformation-10 kp=linear-transformation d=3 section=linear-transformation-sec4
? Let $T\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} x^2 - y \\ 3x \end{bmatrix}$. Which statements are true?

I. $T(k\mathbf{v}) = kT(\mathbf{v})$ for every vector $\mathbf{v}$ and number $k$.

II. $T(\mathbf{v}_1 + \mathbf{v}_2) = T(\mathbf{v}_1) + T(\mathbf{v}_2)$ for all vectors $\mathbf{v}_1, \mathbf{v}_2$.

III. $T$ is **not** a linear transformation.

1. I only
2. II only
3. I and II only
4. III only
5. I, II and III

**Correct:** 4

**Solution:**
**Step:** A map is linear only if both properties hold for all inputs, so one counterexample to either one shows it is not linear. The square $x^2$ is the suspicious term.
**Step:** Statement I: take $\mathbf{v} = (1, 0)$ and $k = 2$. Then $T(2, 0) = (4, 6)$, but $2T(1, 0) = 2(1, 3) = (2, 6)$. They differ, so I is false.
**Step:** Statement II: take $\mathbf{v}_1 = \mathbf{v}_2 = (1, 0)$. Then $T(2, 0) = (4, 6)$ and $T(1, 0) + T(1, 0) = (2, 6)$. They differ, so II is false.
**Step:** Both properties fail, so $T$ is not linear and III is true. The answer is "III only" (option 4).

---

:: id=linear-transformation-11 kp=linear-transformation d=2 section=linear-transformation-sec4
? Let $T\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} 2x \\ 2x - y \end{bmatrix}$. Which statements are true?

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
**Step:** We check both properties with general vectors. Every entry of the output is a sum of multiples of $x$ and $y$, which is the shape that linear maps have.
**Step:** Property 1: $T(kx, ky) = (2kx,\ 2kx - ky) = k(2x,\ 2x - y) = kT(x, y)$. So I is true.
**Step:** Property 2: $T(x_1 + x_2, y_1 + y_2) = (2x_1 + 2x_2,\ 2x_1 + 2x_2 - y_1 - y_2)$, which regroups to $(2x_1, 2x_1 - y_1) + (2x_2, 2x_2 - y_2) = T(x_1, y_1) + T(x_2, y_2)$. So II is true.
**Step:** Both hold, so $T$ is linear and III is false. The answer is "I and II only" (option 3).

---

:: id=linear-transformation-12 kp=linear-transformation d=5 section=linear-transformation-sec4
? Let $T\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} \dfrac{x^3}{x^2 + y^2} \\ 0 \end{bmatrix}$ for $(x, y) \neq (0, 0)$, and $T\begin{bmatrix} 0 \\ 0 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix}$. Which statements are true?

I. $T(k\mathbf{v}) = kT(\mathbf{v})$ for every vector $\mathbf{v}$ and number $k$.

II. $T(\mathbf{v}_1 + \mathbf{v}_2) = T(\mathbf{v}_1) + T(\mathbf{v}_2)$ for all vectors $\mathbf{v}_1, \mathbf{v}_2$.

III. $T$ is **not** a linear transformation.

1. I only
2. II only
3. I and II only
4. III only
5. I and III only

**Correct:** 5

**Solution:**
**Step:** The two properties are separate. A map can satisfy one and fail the other, and it is linear only when it satisfies both for all inputs.
**Step:** Statement I: for $k \neq 0$ and $\mathbf{v} \neq \mathbf{0}$, $T(kx, ky) = \left(\dfrac{k^3x^3}{k^2(x^2 + y^2)}, 0\right) = \left(k\dfrac{x^3}{x^2 + y^2}, 0\right) = kT(x, y)$, since $\dfrac{k^3}{k^2} = k$ for **every** real $k$ including negatives. For $k = 0$ or $\mathbf{v} = \mathbf{0}$ both sides are $(0, 0)$. So I is true.
**Step:** Statement II: take $\mathbf{v}_1 = (1, 0)$ and $\mathbf{v}_2 = (0, 1)$. Then $T(\mathbf{v}_1) = (1, 0)$ and $T(\mathbf{v}_2) = (0, 0)$, so the sum of images is $(1, 0)$. But $T(\mathbf{v}_1 + \mathbf{v}_2) = T(1, 1) = \left(\dfrac{1}{2}, 0\right)$. They differ, so II is false.
**Step:** Statement III: additivity fails, so $T$ is not linear and III is true.
**Step:** The true statements are I and III (option 5). The trap is to think that scaling alone is enough: both properties are needed.

---

:: id=linear-transformation-13 kp=linear-transformation d=2 section=linear-transformation-sec4
? **From Algebra Exercise Sheet "Linear Maps" #1(a).** Let $L : \mathbb{R}^3 \to \mathbb{R}^2$ be given by $L(x, y, z) = (3x - 2y + z,\ 3x - 2y)$. Which statement is correct?

1. $L$ is not linear, because $L(0, 0, 0) \neq (0, 0)$.
2. $L$ is linear, because each output entry is a sum of multiples of $x$, $y$, $z$, so $L(k\mathbf{v}) = kL(\mathbf{v})$ and $L(\mathbf{v} + \mathbf{w}) = L(\mathbf{v}) + L(\mathbf{w})$.
3. $L$ is not linear, because both entries contain the same expression $3x - 2y$.
4. $L$ is not linear, because the output has fewer entries than the input.
5. $L$ is linear, but only for scalars $k \geq 0$.

**Correct:** 2

**Solution:**
**Step:** A map is linear when both properties hold for all inputs, so we test them with general letters. For $k$ and $\mathbf{v} = (x, y, z)$: $L(kx, ky, kz) = (3kx - 2ky + kz,\ 3kx - 2ky) = k\,L(x, y, z)$.
**Step:** For $\mathbf{v}_1 = (x_1, y_1, z_1)$ and $\mathbf{v}_2 = (x_2, y_2, z_2)$, the first entry of $L(\mathbf{v}_1 + \mathbf{v}_2)$ is $3(x_1 + x_2) - 2(y_1 + y_2) + (z_1 + z_2)$, which regroups as the sum of the first entries of $L(\mathbf{v}_1)$ and $L(\mathbf{v}_2)$. The second entry works the same way. So $L$ is linear, option 2.
**Step:** The other options are false: $L(0, 0, 0) = (0, 0)$ (option 1), repeating an expression does no harm (option 3), a linear map may have fewer outputs than inputs (option 4), and the properties hold for every real $k$ (option 5).

---

:: id=linear-transformation-14 kp=linear-transformation d=2 section=linear-transformation-sec4
? **From Algebra Exercise Sheet "Linear Maps" #1(b).** Let $L : \mathbb{R}^3 \to \mathbb{R}^3$ be given by $L(x, y, z) = (x,\ y - 1,\ z)$. Which statement is correct?

1. $L$ is linear, because every output entry is a sum of terms of degree at most $1$.
2. $L$ is not linear, because $L(0, 0, 0) = (0, -1, 0)$ is not the zero vector.
3. $L$ is not linear, because the first and third entries do not change.
4. $L$ is linear, because $L(\mathbf{v} + \mathbf{w})$ and $L(\mathbf{v}) + L(\mathbf{w})$ agree in the first and third entries.
5. $L$ is not linear, because it is not defined when $y = 0$.

**Correct:** 2

**Solution:**
**Step:** A linear map must satisfy $T(k\mathbf{v}) = kT(\mathbf{v})$. Taking $k = 0$ gives $T(\mathbf{0}) = \mathbf{0}$, so any linear map sends the zero vector to the zero vector. This is a quick first test.
**Step:** Here $L(0, 0, 0) = (0, 0 - 1, 0) = (0, -1, 0) \neq \mathbf{0}$, so $L$ is not linear. The constant $-1$ in the second entry is the cause.
**Step:** Concretely, $L(2 \cdot (0, 0, 0)) = (0, -1, 0)$ but $2L(0, 0, 0) = (0, -2, 0)$. Options 1 and 4 miss the constant, and options 3 and 5 give reasons that do not affect linearity ($L$ is defined for every $y$).

---

:: id=linear-transformation-15 kp=linear-transformation d=2 section=linear-transformation-sec4
? **From Algebra Exercise Sheet "Linear Maps" #1(c).** Let $L : \mathbb{R}^2 \to \mathbb{R}$ be given by $L(x, y) = xy$. Which statement is correct?

1. $L$ is linear, because it is a product of two linear expressions.
2. $L$ is not linear, because $L(2 \cdot (1, 1)) = 4$ but $2L(1, 1) = 2$.
3. $L$ is not linear, because $L(0, 0) = 1$.
4. $L$ is linear, because $L(0, 0) = 0$.
5. $L$ is not linear, because the output is a number and not a vector.

**Correct:** 2

**Solution:**
**Step:** To show that a map is not linear, we find one input where a property fails. For scaling, $L(k\mathbf{v})$ must equal $kL(\mathbf{v})$.
**Step:** For $\mathbf{v} = (1, 1)$ and $k = 2$, $L(2, 2) = 2 \cdot 2 = 4$, while $2L(1, 1) = 2 \cdot 1 = 2$. They differ, so $L$ is not linear (option 2). In general $L(kx, ky) = k^2xy$, not $kxy$.
**Step:** Option 4 is wrong: $L(0, 0) = 0$ is necessary for linearity but not sufficient. Option 3 states a false value. Option 5 is wrong, since a map from $\mathbb{R}^2$ to $\mathbb{R}$ can be linear (for example $x + y$).

---

:: id=linear-transformation-16 kp=linear-transformation d=1 section=linear-transformation-sec4
? **From Algebra Exercise Sheet "Linear Maps" #1(d).** Let $L : \mathbb{R}^2 \to \mathbb{R}^2$ be given by $L(x, y) = (x, -y)$. Which statement is correct?

1. $L$ is not linear, because it changes the sign of $y$.
2. $L$ is not linear, because $L(0, 0) = (0, 0)$.
3. $L$ is linear, because $L(k\mathbf{v}) = kL(\mathbf{v})$ and $L(\mathbf{v} + \mathbf{w}) = L(\mathbf{v}) + L(\mathbf{w})$ for all vectors and scalars.
4. $L$ is linear, but only when $k$ is positive.
5. $L$ is not linear, because it is not additive.

**Correct:** 3

**Solution:**
**Step:** We test the two properties with general vectors $\mathbf{v} = (x, y)$ and $\mathbf{w} = (x', y')$.
**Step:** Scaling: $L(kx, ky) = (kx, -ky) = k(x, -y) = kL(x, y)$. Adding: $L(\mathbf{v} + \mathbf{w}) = (x + x',\ -(y + y')) = (x, -y) + (x', -y') = L(\mathbf{v}) + L(\mathbf{w})$.
**Step:** Both hold for every $k$ and all vectors, so $L$ is linear (option 3). The map is the reflection in the $x$-axis. Changing a sign is a multiplication by $-1$, which is allowed, and $L(0, 0) = (0, 0)$ is expected.

---

:: id=linear-transformation-17 kp=linear-transformation d=4 section=linear-transformation-sec4
? **From Algebra Exercise Sheet "Linear Maps" #1(e).** Let $L : \mathbb{R}^2 \to \mathbb{R}$ be given by $L(x, y) = \max\{x, y\}$. Which statement is correct?

1. $L$ is linear, because $\max\{x, y\}$ is one of the two coordinates.
2. $L$ is not linear, because $L(-\mathbf{v}) \neq -L(\mathbf{v})$ for $\mathbf{v} = (1, 2)$.
3. $L$ is not linear, because $L(0, 0) \neq 0$.
4. $L$ is not linear, because $L(2\mathbf{v}) \neq 2L(\mathbf{v})$ for $\mathbf{v} = (1, 2)$.
5. $L$ is linear, because $L(k\mathbf{v}) = kL(\mathbf{v})$ for $k \geq 0$.

**Correct:** 2

**Solution:**
**Step:** A linear map needs $L(k\mathbf{v}) = kL(\mathbf{v})$ for **all** real $k$, not only positive ones. The maximum behaves well for $k \geq 0$ and badly for negative $k$, because multiplying by $-1$ reverses the order of the entries.
**Step:** For $\mathbf{v} = (1, 2)$, $L(\mathbf{v}) = 2$. Then $L(-\mathbf{v}) = L(-1, -2) = \max\{-1, -2\} = -1$, but $-L(\mathbf{v}) = -2$. They differ, so $L$ is not linear (option 2).
**Step:** Option 4 is false: $L(2, 4) = 4 = 2L(1, 2)$, so scaling by $2$ works. Option 3 is false, since $\max\{0, 0\} = 0$. Option 5 states only half of the property.
**Step:** Additivity fails too: $L(1, 0) + L(0, 1) = 1 + 1 = 2$, but $L(1, 1) = 1$. One failure is enough, but this shows the map is far from linear.

---

:: id=linear-transformation-18 kp=linear-transformation d=2 section=linear-transformation-sec4
? **From Algebra Exercise Sheet "Linear Maps" #1(f).** Let $L : \mathbb{R}^3 \to \mathbb{R}^2$ be given by $L(x, y, z) = (0, 1)$ for every input. Which statement is correct?

1. $L$ is linear, because the output does not depend on the input.
2. $L$ is linear, because $L(\mathbf{v} + \mathbf{w}) = L(\mathbf{v}) = L(\mathbf{w})$.
3. $L$ is not linear, because $L(0, 0, 0) = (0, 1) \neq (0, 0)$.
4. $L$ is not linear, because the output has no $x$, $y$ or $z$ in it.
5. $L$ is linear, because $L(0, 0, 0) = (0, 0)$.

**Correct:** 3

**Solution:**
**Step:** Every linear map sends $\mathbf{0}$ to $\mathbf{0}$, because $T(\mathbf{0}) = T(0 \cdot \mathbf{0}) = 0 \cdot T(\mathbf{0}) = \mathbf{0}$. We test this first.
**Step:** For this map, $L(0, 0, 0) = (0, 1)$, which is not the zero vector of $\mathbb{R}^2$. So $L$ is not linear (option 3).
**Step:** A constant map is linear only when the constant is $\mathbf{0}$. With $(0, 1)$, adding two inputs gives $(0, 1)$, but adding the two images gives $(0, 2)$, so additivity fails as well.

---

:: id=linear-transformation-19 kp=linear-transformation d=3 section=linear-transformation-sec4
? **From Algebra Exercise Sheet "Linear Algebra" #62.** For $\mathbf{v} = (v_1, v_2)$ in $\mathbb{R}^2$, which of the following maps $T : \mathbb{R}^2 \to \mathbb{R}^2$ are linear?

1. $T(\mathbf{v}) = (v_2,\ v_1)$
2. $T(\mathbf{v}) = (v_1,\ v_1)$
3. $T(\mathbf{v}) = (0,\ v_1)$
4. $T(\mathbf{v}) = (0,\ 1)$
5. $T(\mathbf{v}) = (2v_1 + v_2,\ v_1^2)$

**Correct:** 1, 2, 3

**Solution:**
**Step:** A map is linear when each output entry is a sum of constant multiples of $v_1$ and $v_2$, and nothing else. A constant, a product or a power breaks linearity, and we confirm each case with a test.
**Step:** Maps 1, 2 and 3 have entries $v_2$, $v_1$, $0$: each is a multiple of $v_1$ or $v_2$ (or $0$). For example for map 3, $T(k\mathbf{v}) = (0, kv_1) = kT(\mathbf{v})$ and $T(\mathbf{v} + \mathbf{w}) = (0, v_1 + w_1) = T(\mathbf{v}) + T(\mathbf{w})$. Maps 1 and 2 are checked the same way, so these three are linear.
**Step:** Map 4 is the constant $(0, 1)$. Then $T(\mathbf{0}) = (0, 1) \neq \mathbf{0}$, so it is not linear.
**Step:** Map 5 has the entry $v_1^2$. For $\mathbf{v} = (1, 0)$ and $k = 2$, $T(2, 0) = (4, 4)$ but $2T(1, 0) = 2(2, 1) = (4, 2)$. So it is not linear.
**Step:** The linear maps are 1, 2 and 3.

---

:: id=linear-transformation-20 kp=linear-transformation d=2 section=linear-transformation-sec4
? **From Algebra Exercise Sheet "Linear Maps" #6(b) (also "Linear Algebra" #64(b)).** Let $T : \mathbb{R}^2 \to \mathbb{R}^2$ be given by $T(\mathbf{v}) = \mathbf{v} + \begin{bmatrix} 1 \\ 1 \end{bmatrix}$. Which statement is correct?

1. $T$ is linear, because adding a fixed vector is the same as adding the input to a vector.
2. $T$ is not linear, because $T(2\mathbf{v}) = 2\mathbf{v} + (1, 1)$ but $2T(\mathbf{v}) = 2\mathbf{v} + (2, 2)$.
3. $T$ is linear, because $T(\mathbf{v})$ has the same number of entries as $\mathbf{v}$.
4. $T$ is not linear, because some vector is sent to $\mathbf{0}$.
5. $T$ is linear, because $T(\mathbf{v}) - \mathbf{v}$ is constant.

**Correct:** 2

**Solution:**
**Step:** A linear map must satisfy $T(k\mathbf{v}) = kT(\mathbf{v})$. We compute both sides for $k = 2$.
**Step:** $T(2\mathbf{v}) = 2\mathbf{v} + (1, 1)$, since the fixed vector is added once. On the other side, $2T(\mathbf{v}) = 2(\mathbf{v} + (1, 1)) = 2\mathbf{v} + (2, 2)$. These differ by $(1, 1)$, so scaling fails and $T$ is not linear (option 2). This map is a **translation**.
**Step:** Option 4 gives a true fact ($T(-1, -1) = \mathbf{0}$) that is not a reason: linear maps may send non-zero vectors to $\mathbf{0}$. The remaining options give reasons that do not test a property.

---

:: id=linear-transformation-21 kp=linear-transformation d=3 section=linear-transformation-sec4
? **From Algebra Practice Test WS19/20 Q4.** To prove that $T(x, y, z) = (2x + y,\ 2y - z)$ is linear we must check two properties. Which argument correctly proves **additivity**, $T(\mathbf{u} + \mathbf{w}) = T(\mathbf{u}) + T(\mathbf{w})$, for $\mathbf{u} = (x_1, y_1, z_1)$ and $\mathbf{w} = (x_2, y_2, z_2)$?

1. $T(\mathbf{u} + \mathbf{w}) = \big(2(x_1 + x_2) + (y_1 + y_2),\ 2(y_1 + y_2) - (z_1 + z_2)\big)$, which regroups as $(2x_1 + y_1,\ 2y_1 - z_1) + (2x_2 + y_2,\ 2y_2 - z_2) = T(\mathbf{u}) + T(\mathbf{w})$.
2. $T(\mathbf{u} + \mathbf{w}) = T(\mathbf{u})$, because $T$ ignores $\mathbf{w}$.
3. Substitute $x = y = z = 1$ for both vectors and check that the two sides agree.
4. Check that $T(0, 0, 0) = (0, 0)$.
5. Check that $T(k\mathbf{u}) = kT(\mathbf{u})$ for every real $k$.

**Correct:** 1

**Solution:**
**Step:** Additivity is a statement for **all** vectors $\mathbf{u}$ and $\mathbf{w}$, so a proof uses general letters and ends with the two sides equal. A check with specific numbers, or with $T(\mathbf{0})$, shows a necessary condition at best.
**Step:** In option 1 we replace $(x, y, z)$ by the sum $\mathbf{u} + \mathbf{w}$, expand the brackets, and regroup the terms belonging to $\mathbf{u}$ and those belonging to $\mathbf{w}$. The result is exactly $T(\mathbf{u}) + T(\mathbf{w})$. This is a complete proof of property 2.
**Step:** Notice what makes option 1 a proof: nothing in it depends on particular numbers, so it covers every pair $\mathbf{u}, \mathbf{w}$ at once.
**Step:** Option 3 tests one example. Option 4 only shows $T(\mathbf{0}) = \mathbf{0}$, which every linear map has but many non-linear maps also have. Option 5 proves the other property (homogeneity), not additivity. Option 2 is simply false.

---

:: id=linear-transformation-22 kp=linear-transformation d=3 section=linear-transformation-sec4
? **From Algebra Midterm WS23/24.** To prove that $T(x, y, z) = (2x + y,\ 2y - z)$ is linear we must check two properties. Which argument correctly proves **homogeneity**, $T(k\mathbf{u}) = kT(\mathbf{u})$, for every real $k$ and $\mathbf{u} = (x, y, z)$?

1. $T(k\mathbf{u}) = (2kx + y,\ 2ky - z) = (k \cdot 2x + y,\ k \cdot 2y - z)$, which is $kT(\mathbf{u})$.
2. $T(k\mathbf{u}) = (2kx + ky,\ 2ky - kz) = k(2x + y,\ 2y - z) = kT(\mathbf{u})$.
3. $T(k\mathbf{u}) = (2kx + ky,\ 2ky - kz) = k^2(2x + y,\ 2y - z)$.
4. Take $k = 1$: $T(\mathbf{u}) = 1 \cdot T(\mathbf{u})$.
5. $T(\mathbf{u} + \mathbf{u}) = T(\mathbf{u}) + T(\mathbf{u})$, so $T(2\mathbf{u}) = 2T(\mathbf{u})$, and the same works for every $k$.

**Correct:** 2

**Solution:**
**Step:** To prove homogeneity we replace the input $(x, y, z)$ by $k\mathbf{u} = (kx, ky, kz)$ and apply the formula to **every** entry. Then we pull the common factor $k$ out.
**Step:** $T(kx, ky, kz) = (2(kx) + ky,\ 2(ky) - kz) = (2kx + ky,\ 2ky - kz) = k\,(2x + y,\ 2y - z) = kT(\mathbf{u})$. This is option 2, and it holds for every real $k$.
**Step:** A proof of homogeneity must work for every real $k$, which is why the letter $k$ stays general all the way through the computation.
**Step:** Option 1 scales only some of the variables (the $y$ and $z$ terms are left unscaled), so its middle expression is wrong. Option 3 computes $k^2$ by mistake. Option 4 checks a single value of $k$. Option 5 handles only $k = 2$ and uses additivity, which is not enough for every real $k$.

---

:: id=linear-transformation-23 kp=linear-transformation d=2 section=linear-transformation-sec4
? **From Algebra Final Exam WS22/23 Q1.** Consider the statement: "The map $T : \mathbb{R}^2 \to \mathbb{R}^2$, $T(x, y) = (x, y) + (1, 1)$, is a linear map." Which option is correct?

1. True, because $T$ adds the same vector to every input, so it preserves all structure.
2. True, because $T(\mathbf{v}) \neq \mathbf{0}$ for every nonzero vector $\mathbf{v}$.
3. False, because $T(0, 0) = (1, 1) \neq (0, 0)$, and a linear map must send $\mathbf{0}$ to $\mathbf{0}$.
4. False, because $T$ is not defined for negative $x$.
5. True, because $T(\mathbf{v} + \mathbf{w}) = T(\mathbf{v}) + T(\mathbf{w})$ holds for every pair of vectors.

**Correct:** 3

**Solution:**
**Step:** For a linear map $T$, $T(\mathbf{0}) = T(0 \cdot \mathbf{0}) = 0 \cdot T(\mathbf{0}) = \mathbf{0}$. So if a map sends $\mathbf{0}$ elsewhere, it cannot be linear.
**Step:** Here $T(0, 0) = (0, 0) + (1, 1) = (1, 1) \neq (0, 0)$. So the statement is false, option 3.
**Step:** Option 5 is false too. Take $\mathbf{v} = \mathbf{w} = (0, 0)$: $T(\mathbf{v} + \mathbf{w}) = (1, 1)$ but $T(\mathbf{v}) + T(\mathbf{w}) = (2, 2)$. Options 1 and 2 give reasons that are not part of the definition, and $T$ is defined for all inputs (option 4).

---

:: id=linear-transformation-24 kp=linear-transformation d=3 section=linear-transformation-sec4
? **From Algebra Midterm WS23/24.** Which of the following maps $T : \mathbb{R}^2 \to \mathbb{R}$ or $\mathbb{R}^2$ are linear?

1. $T(x, y) = (2x + 1,\ y)$
2. $T(x, y) = 2x - y$
3. $T(x, y) = \max\{x, y\}$
4. $T(x, y) = \sqrt{2}\,x + 3y$
5. $T(x, y) = (x - 3y,\ 5x)$

**Correct:** 2, 4, 5

**Solution:**
**Step:** A map is linear when each output entry is a sum of constant multiples of $x$ and $y$. Constants added on, maxima, products and powers destroy linearity.
**Step:** Map 1 has the constant $+1$ in the first entry, so $T(0, 0) = (1, 0) \neq \mathbf{0}$ and it is not linear. Map 3 fails scaling by a negative number: $\max\{-1, -2\} = -1$, but $-\max\{1, 2\} = -2$.
**Step:** Maps 2, 4 and 5 have entries $2x - y$, $\sqrt{2}\,x + 3y$, and $x - 3y$ and $5x$. Each is a constant multiple of $x$ plus a constant multiple of $y$. The coefficient $\sqrt{2}$ is just a real number, so it causes no problem. These satisfy both $T(k\mathbf{v}) = kT(\mathbf{v})$ and $T(\mathbf{v} + \mathbf{w}) = T(\mathbf{v}) + T(\mathbf{w})$.
**Step:** The linear maps are 2, 4 and 5.

---

:: id=linear-transformation-25 kp=linear-transformation d=2 section=linear-transformation-sec2
? **From Algebra Midterm WS23/24.** $T$ is a linear map with $T(\mathbf{u}) = \begin{bmatrix} 1 \\ 2 \end{bmatrix}$ and $T(\mathbf{v}) = \begin{bmatrix} -3 \\ 4 \end{bmatrix}$. Find $T(2\mathbf{u} - \mathbf{v})$.

Enter a $2 \times 1$ matrix.

**Answer:** \begin{pmatrix} 5 \\ 0 \end{pmatrix}

**Solution:**
**Step:** Linearity gives $T(a\mathbf{u} + b\mathbf{v}) = aT(\mathbf{u}) + bT(\mathbf{v})$. We write $2\mathbf{u} - \mathbf{v}$ with $a = 2$ and $b = -1$.
**Step:** $T(2\mathbf{u} - \mathbf{v}) = 2T(\mathbf{u}) - T(\mathbf{v}) = 2\begin{bmatrix} 1 \\ 2 \end{bmatrix} - \begin{bmatrix} -3 \\ 4 \end{bmatrix}$.
**Step:** Compute entry by entry: $2 \cdot 1 - (-3) = 5$ and $2 \cdot 2 - 4 = 0$. So $T(2\mathbf{u} - \mathbf{v}) = \begin{bmatrix} 5 \\ 0 \end{bmatrix}$. Subtracting $T(\mathbf{v})$ means the entry $-3$ turns into $+3$.

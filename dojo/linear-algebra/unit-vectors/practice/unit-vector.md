:: id=unit-vector-01 kp=unit-vector d=4 section=unit-vectors-sec2
? **From Algebra Exercise Sheet "Vectors" #3.** Let $\vec x = \begin{pmatrix} 1/3 \\ a \\ 1/3 \end{pmatrix}$. Find all values of $a$ for which $\vec x$ is a unit vector.

**Input:** $a =$
**Answer:** \frac{\sqrt{7}}{3}
**Input:** $a =$
**Answer:** -\frac{\sqrt{7}}{3}
**Order:** any

**Solution:**
**Step:** A unit vector is a vector of length $1$. For $\vec x = (x_1, x_2, x_3)$ that means $\sqrt{x_1^2 + x_2^2 + x_3^2} = 1$, or, squaring both sides, $x_1^2 + x_2^2 + x_3^2 = 1$.
**Step:** Substitute the components: $\left(\tfrac13\right)^2 + a^2 + \left(\tfrac13\right)^2 = 1$, which is $\tfrac19 + a^2 + \tfrac19 = 1$.
**Step:** Collect the numbers: $a^2 = 1 - \tfrac29 = \tfrac79$.
**Step:** Take the square root, keeping both signs: $a = \pm\dfrac{\sqrt7}{3}$. So the two values are $a = \dfrac{\sqrt7}{3}$ and $a = -\dfrac{\sqrt7}{3}$.
**Step:** Check with $a = \tfrac{\sqrt7}{3}$: the squares add up to $\tfrac19 + \tfrac79 + \tfrac19 = 1$. The negative value gives the same squares, so it works too.

---

:: id=unit-vector-02 kp=unit-vector d=1 section=unit-vectors-sec1
? The vector $\overrightarrow{AB}$ has magnitude $7$. The vector $\vec u = k\,\overrightarrow{AB}$ is a unit vector with the same direction as $\overrightarrow{AB}$. Find $k$.

**Answer:** \frac{1}{7}

**Solution:**
**Step:** The unit vector in the direction of a vector $\vec v$ is $\vec u = \dfrac{\vec v}{|\vec v|}$. The multiplier is therefore $k = \dfrac{1}{|\vec v|}$.
**Step:** Here the vector is $\overrightarrow{AB}$ and its length is $7$, so $k = \dfrac17$.
**Step:** Check: $|\vec u| = k \cdot 7 = 1$, and $k > 0$ so the direction is unchanged.

---

:: id=unit-vector-03 kp=unit-vector d=1 section=unit-vectors-sec1
? The vector $\vec w$ has magnitude $\tfrac14$. The vector $\vec u = k\vec w$ is a unit vector with the same direction as $\vec w$. Find $k$.

**Answer:** 4

**Solution:**
**Step:** For a non-zero vector $\vec w$, the unit vector in its direction is $\vec u = \dfrac{\vec w}{|\vec w|}$, so $k = \dfrac{1}{|\vec w|}$. We divide by the length.
**Step:** The length is $\tfrac14$, so $k = 1 \div \tfrac14 = 4$. Dividing by a fraction is the same as multiplying by its reciprocal.
**Step:** Check: $|\vec u| = 4 \cdot \tfrac14 = 1$. Here the vector was shorter than $1$, so the multiplier stretches it.

---

:: id=unit-vector-04 kp=unit-vector d=1 section=unit-vectors-sec2
? Find a unit vector parallel to $\vec a = \langle -3, 1, 4\rangle$. Write it as a column vector.

**Answer:** \begin{pmatrix} -\frac{3}{\sqrt{26}} \\ \frac{1}{\sqrt{26}} \\ \frac{4}{\sqrt{26}} \end{pmatrix}

**Solution:**
**Step:** The unit vector parallel to $\vec a$ is $\vec u = \dfrac{\vec a}{|\vec a|}$ with $|\vec a| = \sqrt{a_1^2 + a_2^2 + a_3^2}$. We find the length first and then divide every component by it.
**Step:** The length: $(-3)^2 + 1^2 + 4^2 = 9 + 1 + 16 = 26$, so $|\vec a| = \sqrt{26}$. This does not simplify, so we leave it as is.
**Step:** Divide each component by $\sqrt{26}$. The signs stay as they were, because we divide by a positive number: $\vec u = \dfrac{1}{\sqrt{26}}(-3, 1, 4)$.
**Step:** Check: the squares of the components add to $\tfrac{9 + 1 + 16}{26} = 1$.

---

:: id=unit-vector-05 kp=unit-vector d=1 section=unit-vectors-sec2
? Find a unit vector parallel to $\vec v = \begin{pmatrix} 0 \\ 5 \\ 0 \end{pmatrix}$.

**Answer:** \begin{pmatrix} 0 \\ 1 \\ 0 \end{pmatrix}

**Solution:**
**Step:** The unit vector in the direction of $\vec v$ is $\vec u = \dfrac{\vec v}{|\vec v|}$. First we need $|\vec v| = \sqrt{v_1^2 + v_2^2 + v_3^2}$.
**Step:** Only one component is non-zero, so $|\vec v| = \sqrt{0 + 25 + 0} = 5$. The length of an arrow along an axis is the size of its one non-zero component.
**Step:** Dividing by $5$ gives $\vec u = (0, 1, 0)$. This is the unit vector $\mathbf j$ along the positive $y$-axis, which is the direction $\vec v$ points in.

---

:: id=unit-vector-06 kp=unit-vector d=2 section=unit-vectors-sec2
? Find a unit vector parallel to $\vec a = \begin{pmatrix} 2 \\ 3 \\ 6 \end{pmatrix}$.

**Answer:** \begin{pmatrix} \frac{2}{7} \\ \frac{3}{7} \\ \frac{6}{7} \end{pmatrix}

**Solution:**
**Step:** The unit vector is $\vec u = \dfrac{1}{|\vec a|}\vec a$, where $|\vec a| = \sqrt{a_1^2 + a_2^2 + a_3^2}$.
**Step:** Compute the length: $2^2 + 3^2 + 6^2 = 4 + 9 + 36 = 49$, so $|\vec a| = 7$. The length is a whole number here, so there will be no root in the answer.
**Step:** Divide every component by $7$: $\vec u = \left(\tfrac27, \tfrac37, \tfrac67\right)$.
**Step:** Check: $\tfrac{4 + 9 + 36}{49} = 1$, so $\vec u$ does have length $1$.

---

:: id=unit-vector-07 kp=unit-vector d=2 section=unit-vectors-sec3
? Find a unit vector parallel to $\vec c$, the arrow from $A$ to $B$ in the picture. Write it as a column vector.

![Vector c drawn from A(2,1) to B(7,4) on x and y axes with dashed guides to the coordinates](https://posh-nightingale-269.convex.site/dojo/figures/303c69422f54251e.svg)

**Answer:** \begin{pmatrix} \frac{5}{\sqrt{34}} \\ \frac{3}{\sqrt{34}} \end{pmatrix}

**Solution:**
**Step:** For a vector drawn on axes the components are head minus tail, and the unit vector is $\vec u = \dfrac{\vec c}{|\vec c|}$ with $|\vec c| = \sqrt{c_1^2 + c_2^2}$.
**Step:** From the picture $A = (2, 1)$ and $B = (7, 4)$, so $\vec c = (7 - 2,\ 4 - 1) = (5, 3)$: five steps right and three up.
**Step:** The length is $|\vec c| = \sqrt{5^2 + 3^2} = \sqrt{34}$.
**Step:** Divide each component by it: $\vec u = \dfrac{1}{\sqrt{34}}(5, 3)$. Check: $\tfrac{25 + 9}{34} = 1$.

---

:: id=unit-vector-08 kp=unit-vector d=2 section=unit-vectors-sec3
? Find a unit vector parallel to $\vec p$, the arrow from $A$ to $B$ in the picture. Write it as a column vector.

![Vector p drawn from A(1,3) to B(5,1) on x and y axes with dashed guides to the coordinates](https://posh-nightingale-269.convex.site/dojo/figures/d0976c23acd02d18.svg)

**Answer:** \begin{pmatrix} \frac{2}{\sqrt{5}} \\ -\frac{1}{\sqrt{5}} \end{pmatrix}

**Solution:**
**Step:** Read the components as head minus tail, then divide by the length: $\vec u = \dfrac{\vec p}{|\vec p|}$.
**Step:** The tail is $A = (1, 3)$ and the head is $B = (5, 1)$, so $\vec p = (5 - 1,\ 1 - 3) = (4, -2)$. The arrow goes right and down, so the $y$-component is negative.
**Step:** The length is $|\vec p| = \sqrt{16 + 4} = \sqrt{20} = 2\sqrt5$.
**Step:** Divide: $\vec u = \dfrac{1}{2\sqrt5}(4, -2) = \left(\dfrac{2}{\sqrt5}, -\dfrac{1}{\sqrt5}\right)$. Check: $\tfrac{4 + 1}{5} = 1$.

---

:: id=unit-vector-09 kp=unit-vector d=3 section=unit-vectors-sec3
? In the picture, $\vec q$ is the arrow from $P$ to $Q$ and $\vec r$ is the arrow from $Q$ to $R$. Find a unit vector parallel to $\vec q + \vec r$. Write it as a column vector.

![Vector q from P(1,1) to Q(4,2) followed by vector r from Q(4,2) to R(5,6), with dashed guides to the coordinates](https://posh-nightingale-269.convex.site/dojo/figures/dec30d1bfc7a7555.svg)

**Answer:** \begin{pmatrix} \frac{4}{\sqrt{41}} \\ \frac{5}{\sqrt{41}} \end{pmatrix}

**Solution:**
**Step:** To get a unit vector of a sum, first find the sum as a single vector, then divide it by its length: $\vec u = \dfrac{\vec s}{|\vec s|}$ with $\vec s = \vec q + \vec r$.
**Step:** Read the components. $\vec q$ goes from $(1, 1)$ to $(4, 2)$, so $\vec q = (3, 1)$. $\vec r$ goes from $(4, 2)$ to $(5, 6)$, so $\vec r = (1, 4)$.
**Step:** Add them: $\vec s = (4, 5)$. This is the arrow from the tail of $\vec q$, $P(1, 1)$, to the head of $\vec r$, $R(5, 6)$, since $(5 - 1, 6 - 1) = (4, 5)$.
**Step:** Its length is $\sqrt{4^2 + 5^2} = \sqrt{41}$, so $\vec u = \dfrac{1}{\sqrt{41}}(4, 5)$.
**Step:** Check: $\tfrac{16 + 25}{41} = 1$. Note that $|\vec q| + |\vec r| = \sqrt{10} + \sqrt{17} \approx 7.3$ is not the length of the sum, which is $\sqrt{41} \approx 6.4$. Lengths do not add.

---

:: id=unit-vector-10 kp=unit-vector d=2 section=unit-vectors-sec4
? The vector $\vec a$ points due east with magnitude $7$ and the vector $\vec b$ points due south with magnitude $24$. Take east as the positive $x$ direction and north as the positive $y$ direction. Find a unit vector parallel to $\vec a + \vec b$, as a column vector.

**Answer:** \begin{pmatrix} \frac{7}{25} \\ -\frac{24}{25} \end{pmatrix}

**Solution:**
**Step:** First write the vectors in components, then add, then divide by the length of the sum: $\vec u = \dfrac{\vec a + \vec b}{|\vec a + \vec b|}$.
**Step:** East is $+x$ and south is $-y$, so $\vec a = (7, 0)$ and $\vec b = (0, -24)$. The sum is $\vec a + \vec b = (7, -24)$.
**Step:** The length is $\sqrt{49 + 576} = \sqrt{625} = 25$. It is not $7 + 24 = 31$, because the two vectors are at a right angle.
**Step:** Divide: $\vec u = \left(\tfrac{7}{25}, -\tfrac{24}{25}\right)$. Check: $\tfrac{49 + 576}{625} = 1$.

---

:: id=unit-vector-11 kp=unit-vector d=3 section=unit-vectors-sec4
? The vector $\vec a$ points due north-east with $|\vec a| = 10$, and the vector $\vec b$ points due south-east with $|\vec b| = 6$. The vector $\vec u = k(\vec a + \vec b)$, with $k > 0$, is a unit vector. Find $k$.

**Answer:** \frac{1}{\sqrt{136}}

**Solution:**
**Step:** For a unit vector parallel to $\vec s = \vec a + \vec b$ we need $k = \dfrac{1}{|\vec s|}$, so the whole job is to find the length of the sum.
**Step:** North-east and south-east are at $90^\circ$ to each other. So $\vec a$, $\vec b$ and $\vec a + \vec b$ form a right triangle with $\vec a + \vec b$ as the longest side, and $|\vec a + \vec b|^2 = |\vec a|^2 + |\vec b|^2$.
**Step:** Compute: $|\vec a + \vec b|^2 = 10^2 + 6^2 = 100 + 36 = 136$, so $|\vec a + \vec b| = \sqrt{136}$.
**Step:** Hence $k = \dfrac{1}{\sqrt{136}}$ (equal to $\dfrac{1}{2\sqrt{34}}$).
**Step:** Check with components. Take east as $x$ and north as $y$. Then $\vec a = 5\sqrt2\,(1, 1)$ and $\vec b = 3\sqrt2\,(1, -1)$, so $\vec a + \vec b = (8\sqrt2,\ 2\sqrt2)$. Its squared length is $128 + 8 = 136$. It matches.

---

:: id=unit-vector-12 kp=unit-vector d=4 section=unit-vectors-sec2
? Let $\vec a = \begin{pmatrix} 2 \\ -1 \\ 3 \end{pmatrix}$ and $\vec b = \begin{pmatrix} 2 \\ 1 \\ 0 \end{pmatrix}$. Find a unit vector parallel to $2\vec a - \vec b$.

**Answer:** \begin{pmatrix} \frac{2}{7} \\ -\frac{3}{7} \\ \frac{6}{7} \end{pmatrix}

**Solution:**
**Step:** The unit vector parallel to a vector $\vec s$ is $\vec s / |\vec s|$. Here $\vec s = 2\vec a - \vec b$ is given as an expression, so we must first compute it as one vector.
**Step:** Scale and subtract component by component: $2\vec a = (4, -2, 6)$, and $2\vec a - \vec b = (4 - 2,\ -2 - 1,\ 6 - 0) = (2, -3, 6)$.
**Step:** The length is $|\vec s| = \sqrt{2^2 + (-3)^2 + 6^2} = \sqrt{4 + 9 + 36} = \sqrt{49} = 7$.
**Step:** Divide every component by $7$: $\vec u = \left(\tfrac27, -\tfrac37, \tfrac67\right)$.
**Step:** Check: $\tfrac{4 + 9 + 36}{49} = 1$. A common slip is to normalize $\vec a$ and $\vec b$ separately and combine them, but the unit vector of a combination is not the combination of the unit vectors.

---

:: id=unit-vector-13 kp=unit-vector d=3 section=unit-vectors-sec2
? Let $A(1, -2, 3)$ and $B(4, 2, 15)$. Find a unit vector parallel to $\overrightarrow{AB}$. Write it as a column vector.

**Answer:** \begin{pmatrix} \frac{3}{13} \\ \frac{4}{13} \\ \frac{12}{13} \end{pmatrix}

**Solution:**
**Step:** The arrow $\overrightarrow{AB}$ has components "head minus tail", and the unit vector parallel to it is $\overrightarrow{AB} / |\overrightarrow{AB}|$.
**Step:** Components: $\overrightarrow{AB} = (4 - 1,\ 2 - (-2),\ 15 - 3) = (3, 4, 12)$.
**Step:** Length: $\sqrt{3^2 + 4^2 + 12^2} = \sqrt{9 + 16 + 144} = \sqrt{169} = 13$.
**Step:** Divide by $13$: $\vec u = \left(\tfrac{3}{13}, \tfrac{4}{13}, \tfrac{12}{13}\right)$. Check: $\tfrac{9 + 16 + 144}{169} = 1$.

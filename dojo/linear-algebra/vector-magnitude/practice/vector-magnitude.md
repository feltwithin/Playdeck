:: id=vector-magnitude-01 kp=vector-magnitude d=1 section=vector-magnitude-sec1
? **From Algebra Exercise Sheet "Vectors" #2.** Let $\vec a = \begin{pmatrix} 1 \\ 2 \\ 3 \end{pmatrix}$. Find the length $|\vec a|$ of $\vec a$. Give an exact value.

**Answer:** \sqrt{14}

**Solution:**
**Step:** The length of $\vec a = (a_1, a_2, a_3)$ is $|\vec a| = \sqrt{a_1^2 + a_2^2 + a_3^2}$. It is Pythagoras' theorem applied twice, once in the floor plane and once going up.
**Step:** Square each component: $1^2 = 1$, $2^2 = 4$, $3^2 = 9$.
**Step:** Add them and take the root: $1 + 4 + 9 = 14$, so $|\vec a| = \sqrt{14}$. Since $14 = 2 \cdot 7$ has no square factor, the root cannot be simplified.

---

:: id=vector-magnitude-02 kp=vector-magnitude d=2 section=vector-magnitude-sec2
? **From Algebra Exercise Sheet "Vectors" #4.** Find the distance between the points $A(0, 0, 1)$ and $B(1, 1, 2)$. Give an exact value.

**Answer:** \sqrt{3}

**Solution:**
**Step:** The distance between two points is the length of the vector joining them. The vector from $A$ to $B$ is head minus tail, $\overrightarrow{AB} = (b_1 - a_1,\ b_2 - a_2,\ b_3 - a_3)$, and its length is $\sqrt{v_1^2 + v_2^2 + v_3^2}$.
**Step:** Subtract: $\overrightarrow{AB} = (1 - 0,\ 1 - 0,\ 2 - 1) = (1, 1, 1)$.
**Step:** Apply the formula: $|\overrightarrow{AB}| = \sqrt{1^2 + 1^2 + 1^2} = \sqrt{3}$.
**Step:** This is the diagonal of a unit cube, which is a known length, $\sqrt{3} \approx 1.73$. That is a useful check.

---

:: id=vector-magnitude-03 kp=vector-magnitude d=3 section=vector-magnitude-sec1
? **From Algebra Exercise Sheet "Vectors" #5.** Let $\vec a = \begin{pmatrix} -2 \\ 3 \\ 1 \end{pmatrix}$, $\vec b = \begin{pmatrix} 0 \\ -1 \\ 4 \end{pmatrix}$ and $\vec c = \begin{pmatrix} 6 \\ -1 \\ 2 \end{pmatrix}$. Let $\vec x = -2\vec a + 3\vec b + 5\vec c$. Find $|\vec x|$. Give an exact value.

**Answer:** \sqrt{1752}

**Solution:**
**Step:** A length needs the vector's components first, so we build $\vec x$ with component-by-component arithmetic and then use $|\vec x| = \sqrt{x_1^2 + x_2^2 + x_3^2}$.
**Step:** Scale: $-2\vec a = (4, -6, -2)$, $3\vec b = (0, -3, 12)$, $5\vec c = (30, -5, 10)$. Add matching components: $\vec x = (34, -14, 20)$.
**Step:** Square the components: $34^2 = 1156$, $(-14)^2 = 196$, $20^2 = 400$. Their sum is $1156 + 196 + 400 = 1752$.
**Step:** So $|\vec x| = \sqrt{1752}$ (which can also be written $2\sqrt{438}$, since $1752 = 4 \cdot 438$). Check: $\sqrt{1752} \approx 41.9$, larger than the biggest component $34$, as the length must be.

---

:: id=vector-magnitude-04 kp=vector-magnitude d=3 section=vector-magnitude-sec1
? **From Algebra Exercise Sheet "Vectors" #5.** Let $\vec a = \begin{pmatrix} -2 \\ 3 \\ 1 \end{pmatrix}$, $\vec b = \begin{pmatrix} 0 \\ -1 \\ 4 \end{pmatrix}$ and $\vec c = \begin{pmatrix} 6 \\ -1 \\ 2 \end{pmatrix}$. Let $\vec y = 5(\vec b - 3\vec a) - 2\vec c$. Find $|\vec y|$. Give an exact value.

**Answer:** \sqrt{2629}

**Solution:**
**Step:** First find the components of $\vec y$, then apply $|\vec y| = \sqrt{y_1^2 + y_2^2 + y_3^2}$.
**Step:** Inside the bracket, $3\vec a = (-6, 9, 3)$ and $\vec b - 3\vec a = (6, -10, 1)$. Multiply by $5$ to get $(30, -50, 5)$, and subtract $2\vec c = (12, -2, 4)$: $\vec y = (18, -48, 1)$.
**Step:** Squares: $18^2 = 324$, $(-48)^2 = 2304$, $1^2 = 1$. The sum is $324 + 2304 + 1 = 2629$.
**Step:** So $|\vec y| = \sqrt{2629}$. The negative sign of $-48$ vanished in the square. Check: $\sqrt{2629} \approx 51.3$, a bit more than $48$.

---

:: id=vector-magnitude-05 kp=vector-magnitude d=3 section=vector-magnitude-sec1
? **From Algebra Exercise Sheet "Vectors" #5.** Let $\vec a = \begin{pmatrix} -2 \\ 3 \\ 1 \end{pmatrix}$, $\vec b = \begin{pmatrix} 0 \\ -1 \\ 4 \end{pmatrix}$ and $\vec c = \begin{pmatrix} 6 \\ -1 \\ 2 \end{pmatrix}$. Let $\vec z = 3(\vec a + \vec b) - 5(\vec b - \vec c) + \vec a$. Find $|\vec z|$. Give an exact value.

**Answer:** \sqrt{601}

**Solution:**
**Step:** The length formula needs components, so we first simplify $\vec z$ and then use $|\vec z| = \sqrt{z_1^2 + z_2^2 + z_3^2}$.
**Step:** $3(\vec a + \vec b) = 3(-2, 2, 5) = (-6, 6, 15)$ and $5(\vec b - \vec c) = 5(-6, 0, 2) = (-30, 0, 10)$. Then $\vec z = (-6, 6, 15) - (-30, 0, 10) + (-2, 3, 1) = (22, 9, 6)$.
**Step:** Square and add: $22^2 + 9^2 + 6^2 = 484 + 81 + 36 = 601$.
**Step:** So $|\vec z| = \sqrt{601}$. The number $601$ is prime, so nothing can be taken out of the root. Check: $\sqrt{601} \approx 24.5$, larger than $22$.

---

:: id=vector-magnitude-06 kp=vector-magnitude d=4 section=vector-magnitude-sec2
? **From Algebra Exercise Sheet "Vectors" #12.** Let $\vec a = \begin{pmatrix} 2 \\ 1 \\ -c \end{pmatrix}$ and $\vec b = \begin{pmatrix} 4 \\ -3 \\ 2 \end{pmatrix}$. Find all values of $c$ for which $|\vec a - \vec b| = \sqrt{29}$.

**Input:** $c =$
**Answer:** 1
**Input:** $c =$
**Answer:** -5
**Order:** any

**Solution:**
**Step:** We need the length of the difference to equal $\sqrt{29}$. The rule is $|\vec v| = \sqrt{v_1^2 + v_2^2 + v_3^2}$, so we first write $\vec a - \vec b$ in terms of $c$, then set its squared length equal to $29$.
**Step:** Subtract: $\vec a - \vec b = (2 - 4,\ 1 - (-3),\ -c - 2) = (-2, 4, -c - 2)$.
**Step:** Square and add: $(-2)^2 + 4^2 + (-c - 2)^2 = 4 + 16 + (c + 2)^2$. Setting this equal to $29$ gives $(c + 2)^2 = 9$.
**Step:** Take the square root, remembering both signs: $c + 2 = 3$ or $c + 2 = -3$. So $c = 1$ or $c = -5$.
**Step:** Check $c = -5$: then $\vec a - \vec b = (-2, 4, 3)$ and $4 + 16 + 9 = 29$. For $c = 1$ it is $(-2, 4, -3)$, with the same squares. Both work.

---

:: id=vector-magnitude-07 kp=vector-magnitude d=1 section=vector-magnitude-sec1
? Let $\vec b = \langle -5, 2, 6\rangle$. Find $|\vec b|$. Give an exact value.

**Answer:** \sqrt{65}

**Solution:**
**Step:** The magnitude of $\vec b = \langle b_1, b_2, b_3\rangle$ is $|\vec b| = \sqrt{b_1^2 + b_2^2 + b_3^2}$. Angle brackets just list the three components.
**Step:** Square each one, putting the negative in brackets: $(-5)^2 = 25$, $2^2 = 4$, $6^2 = 36$.
**Step:** The sum is $25 + 4 + 36 = 65$, so $|\vec b| = \sqrt{65}$. Since $65 = 5 \cdot 13$ has no square factor, this is already simplified.

---

:: id=vector-magnitude-08 kp=vector-magnitude d=1 section=vector-magnitude-sec1
? Let $\vec c = \langle 4, 4, 4\rangle$. Find $|\vec c|$. Give an exact value, simplified.

**Answer:** 4\sqrt{3}

**Solution:**
**Step:** Use $|\vec c| = \sqrt{c_1^2 + c_2^2 + c_3^2}$. All three components are equal here, so the three squares are equal too.
**Step:** $4^2 + 4^2 + 4^2 = 16 + 16 + 16 = 48$, so $|\vec c| = \sqrt{48}$.
**Step:** Simplify by taking out the largest square factor: $48 = 16 \cdot 3$, so $\sqrt{48} = 4\sqrt{3}$. In general $|\langle k, k, k\rangle| = |k|\sqrt{3}$.

---

:: id=vector-magnitude-09 kp=vector-magnitude d=2 section=vector-magnitude-sec2
? Let $A(3, -1, 5)$ and $B(-2, 4, 1)$. Find $|\overrightarrow{AB}|$. Give an exact value.

**Answer:** \sqrt{66}

**Solution:**
**Step:** To get a length from two points we first form $\overrightarrow{AB} = B - A$, head minus tail, and then take its magnitude $\sqrt{v_1^2 + v_2^2 + v_3^2}$.
**Step:** $\overrightarrow{AB} = (-2 - 3,\ 4 - (-1),\ 1 - 5) = (-5, 5, -4)$.
**Step:** The squares are $25$, $25$ and $16$, which add to $66$. So $|\overrightarrow{AB}| = \sqrt{66}$.
**Step:** Check by reversing the order: $\overrightarrow{BA} = (5, -5, 4)$ has the same squares, so the same length.

---

:: id=vector-magnitude-10 kp=vector-magnitude d=2 section=vector-magnitude-sec2
? Let $A(-4, 2, 7)$ and $B(2, -1, 1)$. Find $|\overrightarrow{AB}|$.

**Answer:** 9

**Solution:**
**Step:** The vector from $A$ to $B$ is head minus tail, and its length is the square root of the sum of the squared components.
**Step:** $\overrightarrow{AB} = (2 - (-4),\ -1 - 2,\ 1 - 7) = (6, -3, -6)$. Subtracting a negative coordinate adds, which is why the first entry is $6$.
**Step:** $|\overrightarrow{AB}| = \sqrt{36 + 9 + 36} = \sqrt{81} = 9$.
**Step:** The sum came out as a perfect square, so the length is a whole number. That is a good sign that no arithmetic slipped.

---

:: id=vector-magnitude-11 kp=vector-magnitude d=4 section=vector-magnitude-sec1
? Let $\vec v = \begin{pmatrix} 2 \\ k \\ -6 \end{pmatrix}$. Find all values of $k$ for which $|\vec v| = 7$.

**Input:** $k =$
**Answer:** 3
**Input:** $k =$
**Answer:** -3
**Order:** any

**Solution:**
**Step:** The magnitude formula is $|\vec v| = \sqrt{v_1^2 + v_2^2 + v_3^2}$. Here one component is unknown, so we write the formula with $k$ in it and solve for $k$. It is easier to square both sides first.
**Step:** The squared length is $2^2 + k^2 + (-6)^2 = 4 + k^2 + 36 = k^2 + 40$, and it must equal $7^2 = 49$.
**Step:** So $k^2 = 9$. The equation $k^2 = 9$ has two solutions, $k = 3$ and $k = -3$.
**Step:** Check: with $k = -3$ the squares are $4$, $9$, $36$, which add to $49$. Both signs give the same length, because only $k^2$ appears.

---

:: id=vector-magnitude-12 kp=vector-magnitude d=1 section=vector-magnitude-sec1
? Let $\vec d = \begin{pmatrix} 0 \\ -12 \\ 5 \end{pmatrix}$. Find $|\vec d|$.

**Answer:** 13

**Solution:**
**Step:** The length is $\sqrt{d_1^2 + d_2^2 + d_3^2}$. A zero component contributes nothing, so this is really the 2D Pythagorean theorem for the legs $12$ and $5$.
**Step:** $0^2 + (-12)^2 + 5^2 = 0 + 144 + 25 = 169$.
**Step:** $\sqrt{169} = 13$. This is the familiar $5$-$12$-$13$ right triangle.

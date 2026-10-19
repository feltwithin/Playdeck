:: id=area-cross-product-01 kp=area-cross-product d=1 section=area-cross-product-sec1
? Find the area of the parallelogram spanned by $\vec a = (1, -2, 2)$ and $\vec b = (3, 1, -1)$. Give the exact value.

**Answer:** 7\sqrt{2}

**Solution:**
**Step:** The area of the parallelogram spanned by $\vec a$ and $\vec b$ is the length of their cross product, $|\vec a\times\vec b| = |\vec a||\vec b|\sin\theta$. So we compute the cross product first.
**Step:** $\mathbf i$: $(-2)(-1) - 2\cdot 1 = 0$. $\mathbf j$: $-\big(1\cdot(-1) - 2\cdot 3\big) = 7$. $\mathbf k$: $1\cdot 1 - (-2)(3) = 7$. So $\vec a\times\vec b = (0, 7, 7)$.
**Step:** Its length is $\sqrt{0 + 49 + 49} = \sqrt{98} = 7\sqrt2$. That is the area. It is a parallelogram, so we do not halve it.

---

:: id=area-cross-product-02 kp=area-cross-product d=2 section=area-cross-product-sec1
? Find the area of the triangle spanned by $\vec a = (2, 1, 3)$ and $\vec b = (1, -2, 4)$. Give the exact value.

**Answer:** \frac{5\sqrt{6}}{2}

**Solution:**
**Step:** The triangle spanned by $\vec a$ and $\vec b$ is half of the parallelogram, so its area is $\tfrac12|\vec a\times\vec b|$.
**Step:** The cross product: $\mathbf i$: $1\cdot 4 - 3\cdot(-2) = 10$. $\mathbf j$: $-(2\cdot 4 - 3\cdot 1) = -5$. $\mathbf k$: $2\cdot(-2) - 1\cdot 1 = -5$. So $\vec a\times\vec b = (10, -5, -5)$.
**Step:** Its length is $\sqrt{100 + 25 + 25} = \sqrt{150} = 5\sqrt6$, using $150 = 25\cdot 6$.
**Step:** The triangle has half of this area: $\dfrac{5\sqrt6}{2}$.

---

:: id=area-cross-product-03 kp=area-cross-product d=2 section=area-cross-product-sec1
? **From Algebra Exercise Sheet "Vectors" #10.** A parallelogram has one vertex at $(1, 1, 1)$, and its two sides from that vertex are the vectors $(1, 2, 3)$ and $(-1, 0, 2)$. Find the area of the parallelogram. Give the exact value.

**Answer:** 3\sqrt{5}

**Solution:**
**Step:** The area of a parallelogram spanned by $\vec a$ and $\vec b$ is $|\vec a\times\vec b|$. Where the parallelogram sits in space does not matter, only its two side vectors, $\vec a = (1, 2, 3)$ and $\vec b = (-1, 0, 2)$.
**Step:** The cross product: $\mathbf i$: $2\cdot 2 - 3\cdot 0 = 4$. $\mathbf j$: $-\big(1\cdot 2 - 3\cdot(-1)\big) = -5$. $\mathbf k$: $1\cdot 0 - 2\cdot(-1) = 2$. So $\vec a\times\vec b = (4, -5, 2)$.
**Step:** Its length is $\sqrt{16 + 25 + 4} = \sqrt{45} = 3\sqrt5$. That is the area.

---

:: id=area-cross-product-04 kp=area-cross-product d=2 section=area-cross-product-sec1
? **From Algebra Exercise Sheet "Vectors" #10.** A parallelogram has one vertex at $O' = (1, 1, 1)$. Its two sides from $O'$ are the vectors $\vec a = (1, 2, 3)$ and $\vec b = (-1, 0, 2)$. Which list gives all four vertices?

1. $(1,1,1),\ (2,3,4),\ (0,1,3),\ (3,3,2)$
2. $(0,0,0),\ (1,2,3),\ (-1,0,2),\ (0,2,5)$
3. $(1,1,1),\ (2,3,4),\ (0,1,3),\ (1,3,6)$
4. $(1,1,1),\ (2,3,4),\ (0,1,3),\ (0,2,5)$
5. $(1,1,1),\ (2,3,4),\ (0,1,3),\ (1,-1,-4)$

**Correct:** 3

**Solution:**
**Step:** A parallelogram with corner $O'$ and sides $\vec a$ and $\vec b$ has four vertices: $O'$ itself, the end of the first side $O' + \vec a$, the end of the second side $O' + \vec b$, and the far corner $O' + \vec a + \vec b$, reached by walking along both sides.
**Step:** $O' + \vec a = (1,1,1) + (1,2,3) = (2, 3, 4)$ and $O' + \vec b = (1,1,1) + (-1,0,2) = (0, 1, 3)$.
**Step:** The far corner is $O' + \vec a + \vec b = (1,1,1) + (0, 2, 5) = (1, 3, 6)$. So option 3 is correct.
**Step:** Why the others fail. Option 1 uses $O' + \vec a - \vec b$ for the far corner. Option 2 forgets to add $O'$, so it describes the same parallelogram placed at the origin. Option 4 has the right first three corners but the far corner is $\vec a + \vec b$ with no $O'$ added. Option 5 goes back by both vectors, $O' - \vec a - \vec b$.

---

:: id=area-cross-product-05 kp=area-cross-product d=2 section=area-cross-product-sec2
? **From Algebra Exercise Sheet "Vectors" #15.** Let $A = (1, 1, 1)$, $B = (2, 2, 1)$ and $C = (2, 1, 2)$. Find the area of the triangle $ABC$. Give the exact value.

**Answer:** \frac{\sqrt{3}}{2}

**Solution:**
**Step:** The triangle's area is $\tfrac12|\overrightarrow{AB}\times\overrightarrow{AC}|$, using the two sides that leave $A$ (head minus tail).
**Step:** $\overrightarrow{AB} = (1, 1, 0)$ and $\overrightarrow{AC} = (1, 0, 1)$.
**Step:** The cross product: $\mathbf i$: $1\cdot 1 - 0\cdot 0 = 1$. $\mathbf j$: $-(1\cdot 1 - 0\cdot 1) = -1$. $\mathbf k$: $1\cdot 0 - 1\cdot 1 = -1$. So it is $(1, -1, -1)$, with length $\sqrt{1 + 1 + 1} = \sqrt3$.
**Step:** The area is half of that: $\dfrac{\sqrt3}{2}$.

---

:: id=area-cross-product-06 kp=area-cross-product d=2 section=area-cross-product-sec2
? Find the area of $\triangle ABC$ for $A(2, 0, 1)$, $B(3, 2, 3)$ and $C(2, 2, 2)$.

**Answer:** \frac{3}{2}

**Solution:**
**Step:** Take the sides from $A$: $\overrightarrow{AB} = (1, 2, 2)$ and $\overrightarrow{AC} = (0, 2, 1)$. The area is $\tfrac12|\overrightarrow{AB}\times\overrightarrow{AC}|$.
**Step:** The cross product: $\mathbf i$: $2\cdot 1 - 2\cdot 2 = -2$. $\mathbf j$: $-(1\cdot 1 - 2\cdot 0) = -1$. $\mathbf k$: $1\cdot 2 - 2\cdot 0 = 2$. So it is $(-2, -1, 2)$, with length $\sqrt{4 + 1 + 4} = 3$.
**Step:** The triangle is half the parallelogram, so its area is $\dfrac32$.

---

:: id=area-cross-product-07 kp=area-cross-product d=2 section=area-cross-product-sec2
? Find the area of $\triangle PQR$ for $P(0, 3, 1)$, $Q(1, 2, 3)$ and $R(-1, 4, 2)$. Give the exact value.

**Answer:** \frac{3\sqrt{2}}{2}

**Solution:**
**Step:** Take the sides from $P$: $\overrightarrow{PQ} = (1, -1, 2)$ and $\overrightarrow{PR} = (-1, 1, 1)$. The area is $\tfrac12|\overrightarrow{PQ}\times\overrightarrow{PR}|$.
**Step:** The cross product: $\mathbf i$: $(-1)(1) - 2\cdot 1 = -3$. $\mathbf j$: $-\big(1\cdot 1 - 2\cdot(-1)\big) = -3$. $\mathbf k$: $1\cdot 1 - (-1)(-1) = 0$. So it is $(-3, -3, 0)$, with length $\sqrt{18} = 3\sqrt2$.
**Step:** The area is $\dfrac{3\sqrt2}{2}$.

---

:: id=area-cross-product-08 kp=area-cross-product d=3 section=area-cross-product-sec2
? **From Algebra Exercise Sheet "Vectors" #11.** In a triangle $ABC$ let $P$, $Q$, $R$ be the midpoints of the sides $BC$, $CA$ and $AB$. The triangle $PQR$ is the "middle triangle". Which statement about the sides of $PQR$ is true?

1. Each side of $PQR$ is perpendicular to one side of $ABC$ and half as long.
2. Each side of $PQR$ is parallel to one side of $ABC$ and the same length.
3. Each side of $PQR$ is parallel to one side of $ABC$ and a third as long.
4. Each side of $PQR$ is parallel to one side of $ABC$ and half as long.
5. There is no fixed relation. It depends on the shape of $ABC$.

**Correct:** 4

**Solution:**
**Step:** The midpoint of a side is the average of its ends, so $P = \dfrac{B + C}{2}$, $Q = \dfrac{C + A}{2}$ and $R = \dfrac{A + B}{2}$ (as position vectors).
**Step:** Subtract to get the side $\overrightarrow{PQ}$: $Q - P = \dfrac{C + A}{2} - \dfrac{B + C}{2} = \dfrac{A - B}{2} = \tfrac12\overrightarrow{BA}$. The $C$ terms cancel.
**Step:** So $\overrightarrow{PQ}$ is a scalar multiple of $\overrightarrow{BA}$. A scalar multiple means parallel, and the factor $\tfrac12$ means half as long. The same works for the other two sides, so option 4 is correct.
**Step:** Why the others fail. Options 1 and 2 break the factor or the direction: the vector is $\tfrac12\overrightarrow{BA}$, not perpendicular to it and not the same length. Option 3 uses a wrong factor. Option 5 is false because the algebra above never used the shape of the triangle.

---

:: id=area-cross-product-09 kp=area-cross-product d=3 section=area-cross-product-sec3
? Find the length of the altitude $RH$ of $\triangle PQR$ for $P(1, 0, 1)$, $Q(3, 0, 2)$ and $R(2, 2, 1)$, where $H$ lies on $PQ$. Give the exact value.

**Answer:** \frac{\sqrt{105}}{5}

**Solution:**
**Step:** The altitude $RH$ stands on the base $PQ$. Since the area is $\tfrac12\cdot PQ\cdot RH$, we have $RH = \dfrac{|\overrightarrow{PQ}\times\overrightarrow{PR}|}{|\overrightarrow{PQ}|}$.
**Step:** $\overrightarrow{PQ} = (2, 0, 1)$ and $\overrightarrow{PR} = (1, 2, 0)$. The cross product: $\mathbf i$: $0\cdot 0 - 1\cdot 2 = -2$. $\mathbf j$: $-(2\cdot 0 - 1\cdot 1) = 1$. $\mathbf k$: $2\cdot 2 - 0\cdot 1 = 4$. So it is $(-2, 1, 4)$, with length $\sqrt{4 + 1 + 16} = \sqrt{21}$.
**Step:** The base is $|\overrightarrow{PQ}| = \sqrt{4 + 0 + 1} = \sqrt5$.
**Step:** $RH = \dfrac{\sqrt{21}}{\sqrt5} = \dfrac{\sqrt{105}}{5}$ after rationalising the denominator ($\approx 2.05$).

---

:: id=area-cross-product-10 kp=area-cross-product d=4 section=area-cross-product-sec3
? Find the length of the altitude from $A$ to the side $BC$ in $\triangle ABC$ for $A(2, 1, -1)$, $B(0, 3, 1)$ and $C(3, 2, 2)$. Give the exact value.

**Answer:** \frac{4\sqrt{66}}{11}

**Solution:**
**Step:** The altitude from $A$ lands on the side $BC$, so $BC$ is the base. The area is $\tfrac12\cdot BC\cdot h$, so $h = \dfrac{2\cdot\text{area}}{BC}$. Twice the area is $|\overrightarrow{AB}\times\overrightarrow{AC}|$, which we can compute from the two sides at $A$. Be careful: the base is $BC$, the side opposite $A$, not $AB$ or $AC$.
**Step:** $\overrightarrow{AB} = (-2, 2, 2)$ and $\overrightarrow{AC} = (1, 1, 3)$. The cross product: $\mathbf i$: $2\cdot 3 - 2\cdot 1 = 4$. $\mathbf j$: $-\big((-2)(3) - 2\cdot 1\big) = 8$. $\mathbf k$: $(-2)(1) - 2\cdot 1 = -4$. So it is $(4, 8, -4)$, with length $\sqrt{16 + 64 + 16} = \sqrt{96} = 4\sqrt6$.
**Step:** The base: $\overrightarrow{BC} = (3, -1, 1)$, so $BC = \sqrt{9 + 1 + 1} = \sqrt{11}$.
**Step:** $h = \dfrac{4\sqrt6}{\sqrt{11}} = \dfrac{4\sqrt{66}}{11}$ after rationalising ($\approx 2.95$).

---

:: id=area-cross-product-11 kp=area-cross-product d=4 section=area-cross-product-sec3
? Find the length of the altitude $QH$ of $\triangle PQR$ for $P(2, -1, 0)$, $Q(4, 1, 1)$ and $R(1, 3, -1)$, where $H$ lies on the line $PR$. Give the exact value.

**Answer:** \frac{\sqrt{274}}{6}

**Solution:**
**Step:** The altitude $QH$ stands on the side $PR$. Using the area, $QH = \dfrac{2\cdot\text{area}}{PR} = \dfrac{|\overrightarrow{PQ}\times\overrightarrow{PR}|}{|\overrightarrow{PR}|}$. The base is $PR$, the side opposite $Q$.
**Step:** $\overrightarrow{PQ} = (2, 2, 1)$ and $\overrightarrow{PR} = (-1, 4, -1)$. The cross product: $\mathbf i$: $2\cdot(-1) - 1\cdot 4 = -6$. $\mathbf j$: $-\big(2\cdot(-1) - 1\cdot(-1)\big) = 1$. $\mathbf k$: $2\cdot 4 - 2\cdot(-1) = 10$. So it is $(-6, 1, 10)$, with length $\sqrt{36 + 1 + 100} = \sqrt{137}$.
**Step:** The base is $|\overrightarrow{PR}| = \sqrt{1 + 16 + 1} = \sqrt{18} = 3\sqrt2$.
**Step:** $QH = \dfrac{\sqrt{137}}{3\sqrt2} = \dfrac{\sqrt{274}}{6}$ after multiplying top and bottom by $\sqrt2$ ($\approx 2.76$).

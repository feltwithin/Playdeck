## Welcome

This is the **exam set** for the Vectors lessons (Parts 1 and 2). It collects every question of Dr. Tran's exercise sheet **"Vectors"** (#1–#15), plus the vector questions of the **Practice Test WS19/20** and the **Midterm WS23/24**, each with a full worked solution.

**How the cards work.** Try each question on paper first. Then press **Reveal answer** to see the first step of the solution. If that was enough of a hint, go back to your own work. If not, press **Next step** for one more. **Show all** opens the full solution at once.

The set has four sections: arithmetic and length (6 questions), the plane (2), the dot product (7) and areas (3). Each section starts with a one-card reminder of the method.

Two keys on the sheet are wrong, and the solutions here say so: in #6 the length of $\vec a$ is $\sqrt5$, not $5$, and in #14 the values of $a$ and $b$ are swapped.

---

## Section 1: Arithmetic and Length

**The method.**

- Add, subtract and scale **component by component**. Brackets first, then scalar multiples, then sums.
- Length: $|\vec v| = \sqrt{v_1^2 + \dots + v_n^2}$. Distance: $|\overrightarrow{AB}|$ with $\overrightarrow{AB} = B - A$.
- A condition on a length (such as "$|\vec x| = 1$" or "$|\vec v| = \sqrt{29}$") is easiest to solve **squared**: the sum of squares equals the square of the number.

---

## Vectors #1

? Let $\vec a = (1, 2, 3)^T$ and $\vec b = (4, 5, 6)^T$. Compute (a) $3\vec a + 2\vec b$ and (b) $2\vec a - \vec b$.

**Step:** (a) Scale first: $3\vec a = (3, 6, 9)$ and $2\vec b = (8, 10, 12)$.

**Step:** Add matching components: $3\vec a + 2\vec b = (3 + 8,\ 6 + 10,\ 9 + 12) = (11, 16, 21)$.

**Step:** (b) $2\vec a = (2, 4, 6)$. Subtract $\vec b$: $(2 - 4,\ 4 - 5,\ 6 - 6) = (-2, -1, 0)$.

**Answer:** (a) $(11, 16, 21)^T$, (b) $(-2, -1, 0)^T$.

---

## Vectors #2 and #4

? (#2) Find the length of $\vec a = (1, 2, 3)^T$. (#4) Find the distance between the points $A = (0, 0, 1)$ and $B = (1, 1, 2)$.

**Step:** (#2) Square, add, take the root: $|\vec a| = \sqrt{1 + 4 + 9} = \sqrt{14}$.

**Step:** (#4) The distance is the length of $\overrightarrow{AB}$. Head minus tail: $\overrightarrow{AB} = (1 - 0,\ 1 - 0,\ 2 - 1) = (1, 1, 1)$.

**Step:** $|\overrightarrow{AB}| = \sqrt{1 + 1 + 1} = \sqrt3$.

**Answer:** $|\vec a| = \sqrt{14}$ and $d(A, B) = \sqrt3$.

---

## Vectors #5

? Let $\vec a = (-2, 3, 1)^T$, $\vec b = (0, -1, 4)^T$ and $\vec c = (6, -1, 2)^T$. Find the coordinates and the lengths of $\vec x = -2\vec a + 3\vec b + 5\vec c$, $\vec y = 5(\vec b - 3\vec a) - 2\vec c$ and $\vec z = 3(\vec a + \vec b) - 5(\vec b - \vec c) + \vec a$.

**Step:** $\vec x$: the three multiples are $-2\vec a = (4, -6, -2)$, $3\vec b = (0, -3, 12)$ and $5\vec c = (30, -5, 10)$. Their sum is $\vec x = (34, -14, 20)$.

**Step:** $\vec y$: the bracket first. $\vec b - 3\vec a = (0 + 6,\ -1 - 9,\ 4 - 3) = (6, -10, 1)$. Then $5(6, -10, 1) - 2\vec c = (30, -50, 5) - (12, -2, 4) = (18, -48, 1)$.

**Step:** $\vec z$: both brackets first. $\vec a + \vec b = (-2, 2, 5)$ and $\vec b - \vec c = (-6, 0, 2)$. Then $3(-2, 2, 5) - 5(-6, 0, 2) + (-2, 3, 1) = (-6, 6, 15) + (30, 0, -10) + (-2, 3, 1) = (22, 9, 6)$.

**Step:** Lengths. $|\vec x|^2 = 34^2 + 14^2 + 20^2 = 1156 + 196 + 400 = 1752$. $|\vec y|^2 = 324 + 2304 + 1 = 2629$. $|\vec z|^2 = 484 + 81 + 36 = 601$.

**Answer:** $\vec x = (34, -14, 20)$, $|\vec x| = \sqrt{1752} = 2\sqrt{438}$; $\vec y = (18, -48, 1)$, $|\vec y| = \sqrt{2629}$; $\vec z = (22, 9, 6)$, $|\vec z| = \sqrt{601}$.

---

## Vectors #12

? Let $\vec a = (2, 1, -c)^T$ and $\vec b = (4, -3, 2)^T$. For which values of $c$ is $|\vec a - \vec b| = \sqrt{29}$?

**Step:** Compute the vector first: $\vec a - \vec b = (2 - 4,\ 1 - (-3),\ -c - 2) = (-2, 4, -c - 2)$.

**Step:** Square the condition: $|\vec a - \vec b|^2 = 29$, so $(-2)^2 + 4^2 + (-c - 2)^2 = 29$.

**Step:** Since $(-c - 2)^2 = (c + 2)^2$: $4 + 16 + (c + 2)^2 = 29$, so $(c + 2)^2 = 9$.

**Step:** A square equals $9$ when the number is $3$ or $-3$: $c + 2 = 3$ gives $c = 1$, and $c + 2 = -3$ gives $c = -5$.

**Step:** Check $c = -5$: $\vec a - \vec b = (-2, 4, 3)$, with length $\sqrt{4 + 16 + 9} = \sqrt{29}$ ✓.

**Answer:** $c = 1$ or $c = -5$.

---

## Vectors #3

? For which $a$ is $\vec x = \left(\tfrac13,\ a,\ \tfrac13\right)^T$ a unit vector?

**Step:** A unit vector has length $1$, so $|\vec x|^2 = 1$.

**Step:** $\left(\tfrac13\right)^2 + a^2 + \left(\tfrac13\right)^2 = 1$, so $\tfrac29 + a^2 = 1$.

**Step:** $a^2 = \tfrac79$, so $a = \pm\sqrt{\tfrac79} = \pm\tfrac{\sqrt7}{3}$.

**Answer:** $a = \dfrac{\sqrt7}{3}$ or $a = -\dfrac{\sqrt7}{3}$.

---

## Section 2: Vectors in the Plane

**The method.**

- **Direction angle** of $(x, y)$: find the quadrant from the signs, then the reference angle $\alpha = \arctan\tfrac{|y|}{|x|}$. Quadrant I: $\alpha$; II: $180^\circ - \alpha$; III: $180^\circ + \alpha$; IV: $360^\circ - \alpha$.
- **Components** of a vector of length $r$ at angle $\theta$ (from the positive $x$-axis): $r(\cos\theta, \sin\theta)$.
- **Forces** add as vectors: components, add, then length and angle.

---

## Vectors #6

? Find the norm of $\vec a = (1, -2)^T$ and of $\vec b = (-3, 4)^T$, and the angle each makes with the positive $x$-axis.

**Step:** Norms: $|\vec a| = \sqrt{1 + 4} = \sqrt5$ and $|\vec b| = \sqrt{9 + 16} = 5$. (The sheet's key gives $5$ for $|\vec a|$. That is a slip: it is $\sqrt5 \approx 2.24$.)

**Step:** $\vec a = (1, -2)$ has $x > 0$ and $y < 0$: quadrant IV. Reference angle $\alpha = \arctan 2 \approx 63.43^\circ$, so $\varphi_a = 360^\circ - 63.43^\circ = 296.57^\circ$.

**Step:** $\vec b = (-3, 4)$ has $x < 0$ and $y > 0$: quadrant II. Reference angle $\alpha = \arctan\tfrac43 \approx 53.13^\circ$, so $\varphi_b = 180^\circ - 53.13^\circ = 126.87^\circ$.

**Answer:** $|\vec a| = \sqrt5$, $\varphi_a \approx 296.57^\circ$; $|\vec b| = 5$, $\varphi_b \approx 126.87^\circ$.

---

## Vectors #7

? Three forces act on a point: $|\vec F_1| = 4$ N at $45^\circ$, $|\vec F_2| = 3$ N at $120^\circ$ and $|\vec F_3| = 2$ N at $330^\circ$, all from the positive $x$-axis. (a) Find the coordinates of each force. (b) Find the resultant $\vec F = \vec F_1 + \vec F_2 + \vec F_3$. (c), (d) Find its magnitude and its angle.

**Step:** (a) Use $r(\cos\theta, \sin\theta)$. $\vec F_1 = 4\left(\tfrac{\sqrt2}{2}, \tfrac{\sqrt2}{2}\right) = (2\sqrt2, 2\sqrt2) \approx (2.828, 2.828)$.

**Step:** $\vec F_2 = 3\left(-\tfrac12, \tfrac{\sqrt3}{2}\right) = \left(-\tfrac32, \tfrac{3\sqrt3}{2}\right) \approx (-1.500, 2.598)$. The angle $120^\circ$ points left and up.

**Step:** $\vec F_3 = 2\left(\tfrac{\sqrt3}{2}, -\tfrac12\right) = (\sqrt3, -1) \approx (1.732, -1.000)$. The angle $330^\circ$ points right and slightly down.

**Step:** (b) Add the components: $F_x \approx 2.828 - 1.500 + 1.732 = 3.060$ and $F_y \approx 2.828 + 2.598 - 1.000 = 4.426$.

**Step:** (c) Magnitude: $|\vec F| = \sqrt{3.060^2 + 4.426^2} \approx \sqrt{28.96} \approx 5.381$ N.

**Step:** (d) Both components are positive (quadrant I), so the angle is $\arctan\tfrac{4.426}{3.060} \approx 55.34^\circ$.

**Answer:** $\vec F \approx (3.060,\ 4.426)$, $|\vec F| \approx 5.381$ N at $\approx 55.34^\circ$.

---

## Section 3: The Dot Product

**The method.**

- $\vec a \cdot \vec b = a_1b_1 + \dots + a_nb_n$, a **number**, in any $\mathbb{R}^n$.
- **Orthogonal** $\iff \vec a \cdot \vec b = 0$. With unknowns: each perpendicular pair gives one equation.
- **Angle:** $\cos\theta = \dfrac{\vec a \cdot \vec b}{|\vec a||\vec b|}$. At a corner, both vectors leave the corner.
- **Expansions:** $|\vec a \pm \vec b|^2 = |\vec a|^2 \pm 2\,\vec a \cdot \vec b + |\vec b|^2$, because $|\vec v|^2 = \vec v \cdot \vec v$.

---

## Vectors #8 and Practice Test WS19/20 Q1(a)

? (#8) Let $\vec a = (2, 1)$, $\vec b = (-1, 1)$ and $\vec c = (1, 0)$. Compute $\vec a \cdot \vec b$, $\vec a \cdot \vec c$ and $\vec b \cdot \vec c$. (PT Q1(a)) Find the inner product of $(1, -3, 2, 9)$ and $(2, -2, 1, 0)$.

**Step:** $\vec a \cdot \vec b = 2(-1) + 1 \cdot 1 = -1$.

**Step:** $\vec a \cdot \vec c = 2 \cdot 1 + 1 \cdot 0 = 2$, and $\vec b \cdot \vec c = (-1) \cdot 1 + 1 \cdot 0 = -1$. Dotting with $(1, 0)$ picks out the first component.

**Step:** (PT) Four products: $1 \cdot 2 + (-3)(-2) + 2 \cdot 1 + 9 \cdot 0 = 2 + 6 + 2 + 0 = 10$.

**Answer:** $\vec a \cdot \vec b = -1$, $\vec a \cdot \vec c = 2$, $\vec b \cdot \vec c = -1$; the inner product in PT Q1(a) is $10$.

---

## Vectors #9

? Let $\vec a = (-1, 1, 1)$, $\vec b = (2, 1, 3)$ and $\vec c = (-1, -1, 1)$. Which pairs of these vectors are orthogonal?

**Step:** Orthogonal means dot product $0$. There are three pairs, so compute three dot products.

**Step:** $\vec a \cdot \vec b = -2 + 1 + 3 = 2 \ne 0$.

**Step:** $\vec a \cdot \vec c = 1 - 1 + 1 = 1 \ne 0$.

**Step:** $\vec b \cdot \vec c = -2 - 1 + 3 = 0$.

**Answer:** Only $\vec b$ and $\vec c$ are orthogonal.

---

## Vectors #13

? Show that for all vectors $\vec a, \vec b$: (a) $|\vec a + \vec b|^2 - |\vec a - \vec b|^2 = 4\,\vec a \cdot \vec b$; (b) $|\vec a + \vec b|^2 + |\vec a - \vec b|^2 = 2|\vec a|^2 + 2|\vec b|^2$.

**Step:** Use $|\vec v|^2 = \vec v \cdot \vec v$ and expand like brackets, with $\vec a \cdot \vec b = \vec b \cdot \vec a$: $|\vec a + \vec b|^2 = (\vec a + \vec b) \cdot (\vec a + \vec b) = |\vec a|^2 + 2\,\vec a \cdot \vec b + |\vec b|^2$.

**Step:** In the same way, $|\vec a - \vec b|^2 = |\vec a|^2 - 2\,\vec a \cdot \vec b + |\vec b|^2$.

**Step:** (a) Subtract the two lines. $|\vec a|^2$ and $|\vec b|^2$ cancel, and $2\,\vec a \cdot \vec b - (-2\,\vec a \cdot \vec b) = 4\,\vec a \cdot \vec b$ is left.

**Step:** (b) Add the two lines. The terms $+2\,\vec a \cdot \vec b$ and $-2\,\vec a \cdot \vec b$ cancel, and $2|\vec a|^2 + 2|\vec b|^2$ is left.

**Step:** Check with numbers, $\vec a = (1, 2, 3)$ and $\vec b = (2, 1, -1)$: $|\vec a + \vec b|^2 = |(3, 3, 2)|^2 = 22$ and $|\vec a - \vec b|^2 = |(-1, 1, 4)|^2 = 18$. Then $22 - 18 = 4 = 4 \cdot 1 = 4\,\vec a \cdot \vec b$ ✓ and $22 + 18 = 40 = 2 \cdot 14 + 2 \cdot 6$ ✓.

**Answer:** Both identities follow from the two expansions. (b) is the **parallelogram law**: the squares of the two diagonals add up to the squares of the four sides.

---

## Vectors #14

? For which $a, b, c$ is $(a, -3, 2) \cdot (1, b, -4) = (a, -3, 2) \cdot (-2, 1, c) = (1, b, -4) \cdot (-2, 1, c) = 0$?

**Step:** Each dot product gives one linear equation: $a - 3b - 8 = 0$, $-2a - 3 + 2c = 0$ and $-2 + b - 4c = 0$.

**Step:** Write $a$ and $b$ in terms of $c$. The third equation gives $b = 4c + 2$. The first gives $a = 3b + 8 = 12c + 14$.

**Step:** Put these into the second equation: $-2(12c + 14) - 3 + 2c = -22c - 31 = 0$, so $c = -\tfrac{31}{22}$.

**Step:** Back-substitute: $b = 4\left(-\tfrac{31}{22}\right) + 2 = -\tfrac{40}{11}$ and $a = 3\left(-\tfrac{40}{11}\right) + 8 = -\tfrac{32}{11}$.

**Step:** Check the first equation: $-\tfrac{32}{11} + \tfrac{120}{11} - \tfrac{88}{11} = 0$ ✓. (The sheet's key swaps the values of $a$ and $b$. With $a = -\tfrac{40}{11}$ and $b = -\tfrac{32}{11}$ the first equation gives $-\tfrac{40}{11} + \tfrac{96}{11} - 8 \ne 0$.)

**Answer:** $a = -\dfrac{32}{11}$, $b = -\dfrac{40}{11}$, $c = -\dfrac{31}{22}$.

---

## Midterm WS23/24: Perpendicular Vectors

? Find $\lambda$ so that (i) $(2\lambda, 1, -\lambda, -1) \perp (1, 2, 3, 4)$, and (ii) $(1, 2, 3, 4) \perp (1 - \lambda,\ 2 - \lambda,\ 3 - \lambda,\ 4 - \lambda)$.

**Step:** (i) Perpendicular means dot product $0$: $2\lambda + 2 - 3\lambda - 4 = -\lambda - 2 = 0$, so $\lambda = -2$.

**Step:** Check (i): $(-4, 1, 2, -1) \cdot (1, 2, 3, 4) = -4 + 2 + 6 - 4 = 0$ ✓.

**Step:** (ii) $1(1 - \lambda) + 2(2 - \lambda) + 3(3 - \lambda) + 4(4 - \lambda) = 30 - 10\lambda = 0$, so $\lambda = 3$.

**Step:** Check (ii): $(1, 2, 3, 4) \cdot (-2, -1, 0, 1) = -2 - 2 + 0 + 4 = 0$ ✓.

**Answer:** (i) $\lambda = -2$; (ii) $\lambda = 3$.

---

## Section 4: Areas and Shapes

**The method.**

- $\vec a \times \vec b = (a_2b_3 - a_3b_2,\ a_3b_1 - a_1b_3,\ a_1b_2 - a_2b_1)$. Check: it is perpendicular to both.
- Parallelogram with sides $\vec a, \vec b$: area $|\vec a \times \vec b|$. Triangle $ABC$: $\tfrac12|\overrightarrow{AB} \times \overrightarrow{AC}|$.
- Corners of a parallelogram from corner $P$: $P$, $P + \vec a$, $P + \vec b$, $P + \vec a + \vec b$. Midpoint of $AB$: $\tfrac12(A + B)$.

---

## Vectors #10

? A parallelogram has one vertex at $(1, 1, 1)$, and its sides from that vertex are $\vec a = (1, 2, 3)$ and $\vec b = (-1, 0, 2)$. Find its four vertices and its area.

**Step:** Corners: $P = (1, 1, 1)$, $P + \vec a = (2, 3, 4)$ and $P + \vec b = (0, 1, 3)$.

**Step:** The far corner walks along both sides: $P + \vec a + \vec b = (1, 1, 1) + (0, 2, 5) = (1, 3, 6)$.

**Step:** Area: $\vec a \times \vec b = (2 \cdot 2 - 3 \cdot 0,\ 3 \cdot (-1) - 1 \cdot 2,\ 1 \cdot 0 - 2 \cdot (-1)) = (4, -5, 2)$.

**Step:** Check: $(4, -5, 2) \cdot (1, 2, 3) = 4 - 10 + 6 = 0$ ✓. Length: $\sqrt{16 + 25 + 4} = \sqrt{45} = 3\sqrt5$.

**Answer:** Vertices $(1, 1, 1)$, $(2, 3, 4)$, $(0, 1, 3)$, $(1, 3, 6)$; area $\sqrt{45} = 3\sqrt5$.

---

## Vectors #11

? In a triangle $ABC$, let $P$, $Q$ and $R$ be the midpoints of the sides $BC$, $CA$ and $AB$. What can you say about the edges of the "middle triangle" $PQR$?

**Step:** Write the midpoints as averages of position vectors: $P = \tfrac12(B + C)$, $Q = \tfrac12(C + A)$, $R = \tfrac12(A + B)$.

**Step:** One edge: $\overrightarrow{PQ} = Q - P = \tfrac12(C + A) - \tfrac12(B + C) = \tfrac12(A - B) = \tfrac12\overrightarrow{BA}$. The $C$ terms cancel.

**Step:** In the same way, $\overrightarrow{QR} = \tfrac12(B - C) = \tfrac12\overrightarrow{CB}$ and $\overrightarrow{RP} = \tfrac12(C - A) = \tfrac12\overrightarrow{AC}$.

**Step:** Each edge is a scalar multiple of an edge of $ABC$, so it is **parallel** to it. The factor $\tfrac12$ makes it **half as long**.

**Answer:** Each edge of $PQR$ is parallel to one edge of $ABC$ and half as long. (So $PQR$ has a quarter of the area of $ABC$.)

---

## Vectors #15

? Let $A = (1, 1, 1)$, $B = (2, 2, 1)$ and $C = (2, 1, 2)$. Find the angle $\angle(A, B, C)$ at $B$ and the area of the triangle $ABC$.

**Step:** Angle at $B$: both vectors leave $B$. $\overrightarrow{BA} = (-1, -1, 0)$ and $\overrightarrow{BC} = (0, -1, 1)$.

**Step:** $\overrightarrow{BA} \cdot \overrightarrow{BC} = 0 + 1 + 0 = 1$, and both lengths are $\sqrt2$. So $\cos\theta = \tfrac{1}{2}$ and $\theta = 60^\circ$.

**Step:** Area: from $A$, $\overrightarrow{AB} = (1, 1, 0)$ and $\overrightarrow{AC} = (1, 0, 1)$. The cross product is $(1 \cdot 1 - 0 \cdot 0,\ 0 \cdot 1 - 1 \cdot 1,\ 1 \cdot 0 - 1 \cdot 1) = (1, -1, -1)$.

**Step:** Its length is $\sqrt3$, so the triangle has area $\tfrac{\sqrt3}{2}$.

**Step:** Cross-check with the angle: area $= \tfrac12|\overrightarrow{BA}||\overrightarrow{BC}|\sin 60^\circ = \tfrac12 \cdot 2 \cdot \tfrac{\sqrt3}{2} = \tfrac{\sqrt3}{2}$ ✓. (All three sides have length $\sqrt2$: the triangle is equilateral.)

**Answer:** $\angle ABC = 60^\circ$ and the area is $\dfrac{\sqrt3}{2}$.

---

## Wrap-Up

The patterns of this set:

- **Arithmetic:** brackets, then multiples, then sums; component by component.
- **Length conditions:** square them. $|\vec x| = 1 \iff$ the squares add to $1$. A square root at the end gives **two** signs.
- **Direction in the plane:** quadrant first, then the reference angle. Components: $r(\cos\theta, \sin\theta)$. Forces: components, add, back to length and angle.
- **Dot product:** perpendicular $\iff$ $0$; one equation per perpendicular pair. Angle: $\cos\theta = \tfrac{\vec a \cdot \vec b}{|\vec a||\vec b|}$, both vectors from the corner.
- **Identities:** expand $|\vec a \pm \vec b|^2$ with $|\vec v|^2 = \vec v \cdot \vec v$, then add or subtract.
- **Areas:** $|\vec a \times \vec b|$ for a parallelogram, half for a triangle. Corners $P + \vec a + \vec b$; midpoints are averages.

Next: the **Linear Systems Exam Set**.

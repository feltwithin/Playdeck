---
topic: angle-between-vectors
title: The angle between two vectors
order: 70
kps:
  - key: angle-between-vectors
    title: "Finding the angle between two vectors from their components, from three points, or when a dot product is given"
    prerequisites: [dot-product/dot-product-components, vector-magnitude/vector-magnitude]
---

# Lesson: full
:: id=angle-between-vectors-lesson minutes=16 title="The angle between two vectors"

## Turning the dot product around
:: role=tutorial kp=angle-between-vectors

Put two vectors tail to tail, and they open up like a pair of scissors. The **angle** $\theta$ between them is the opening, always between $0^\circ$ and $180^\circ$.

![Two vectors a and b drawn from the same point, with the angle theta between them marked](https://posh-nightingale-269.convex.site/dojo/figures/d80bdac6f6e906b9.svg)

We already know two ways to write the dot product. With components it is a sum of products. With lengths and the angle it is

$$\vec a\cdot\vec b = |\vec a|\,|\vec b|\cos\theta.$$

The angle is the only unknown in the second formula, so we solve for it. Divide by $|\vec a||\vec b|$, then undo the cosine with $\arccos$ (the button $\cos^{-1}$ on a calculator):

$$\cos\theta = \frac{\vec a\cdot\vec b}{|\vec a|\,|\vec b|}, \qquad \theta = \arccos\!\left(\frac{\vec a\cdot\vec b}{|\vec a|\,|\vec b|}\right).$$

So there are three pieces to compute: the dot product (multiply matching components and add), and the two lengths (square the components, add, take the root). For example, with $\vec a = (2, 1, 2)$ and $\vec b = (1, -2, 2)$:

$$\vec a\cdot\vec b = 2 - 2 + 4 = 4, \qquad |\vec a| = \sqrt{4+1+4} = 3, \qquad |\vec b| = \sqrt{1+4+4} = 3,$$

$$\theta = \arccos\frac{4}{3\cdot 3} = \arccos\frac49 \approx 63.6^\circ.$$

Set your calculator to **degrees** before you press $\cos^{-1}$.

---

## Example: the angle from components
:: role=example kp=angle-between-vectors id=angle-between-vectors-sec1

Find the angle between $\vec a = (1, -2, 3)$ and $\vec b = (4, 0, -2)$. Round to $1$ decimal place.

**Step 1: recall the formula.** The angle between two non-zero vectors satisfies

$$\cos\theta = \frac{\vec a\cdot\vec b}{|\vec a|\,|\vec b|}.$$

**Step 2: the dot product.** Multiply matching components and add: $\vec a\cdot\vec b = (1)(4) + (-2)(0) + (3)(-2) = 4 + 0 - 6 = -2$.

**Step 3: the two lengths.**

$$|\vec a| = \sqrt{1 + 4 + 9} = \sqrt{14}, \qquad |\vec b| = \sqrt{16 + 0 + 4} = \sqrt{20}.$$

**Step 4: the cosine.**

$$\cos\theta = \frac{-2}{\sqrt{14}\,\sqrt{20}} = \frac{-2}{\sqrt{280}} = -\frac{1}{\sqrt{70}} \approx -0.1195.$$

**Step 5: undo the cosine.** $\theta = \arccos(-0.1195) \approx 96.9^\circ$.

**Step 6: check.** The dot product is negative, so $\cos\theta < 0$ and the angle must be obtuse (more than $90^\circ$). $96.9^\circ$ is.

---

:: role=check kp=angle-between-vectors id=angle-between-vectors-check-1a
? Find the angle between $\vec a = (5, -1, 2)$ and $\vec b = (1, 3, -2)$. Round to $1$ decimal place.

**Answer:** 95.6
**Tolerance:** 0.05

**Solution:**
**Step:** Use $\cos\theta = \dfrac{\vec a\cdot\vec b}{|\vec a||\vec b|}$. The dot product is $5\cdot 1 + (-1)(3) + 2\cdot(-2) = 5 - 3 - 4 = -2$.
**Step:** The lengths are $|\vec a| = \sqrt{25 + 1 + 4} = \sqrt{30}$ and $|\vec b| = \sqrt{1 + 9 + 4} = \sqrt{14}$, so $\cos\theta = \dfrac{-2}{\sqrt{30}\sqrt{14}} = \dfrac{-2}{\sqrt{420}} \approx -0.0976$.
**Step:** $\theta = \arccos(-0.0976) \approx 95.6^\circ$. It is just over $90^\circ$, as expected from the small negative dot product.

---

:: role=check kp=angle-between-vectors id=angle-between-vectors-check-1b
? Find the angle between $\vec a = \begin{pmatrix} 4 \\ 1 \end{pmatrix}$ and $\vec b = \begin{pmatrix} -2 \\ 6 \end{pmatrix}$. Round to $1$ decimal place.

**Answer:** 94.4
**Tolerance:** 0.05

**Solution:**
**Step:** The formula is the same in 2D: $\cos\theta = \dfrac{\vec a\cdot\vec b}{|\vec a||\vec b|}$, with two components in each sum. The dot product is $4(-2) + 1\cdot 6 = -8 + 6 = -2$.
**Step:** The lengths are $|\vec a| = \sqrt{16 + 1} = \sqrt{17}$ and $|\vec b| = \sqrt{4 + 36} = \sqrt{40}$, so $\cos\theta = \dfrac{-2}{\sqrt{17}\sqrt{40}} = \dfrac{-2}{\sqrt{680}} \approx -0.0767$.
**Step:** $\theta = \arccos(-0.0767) \approx 94.4^\circ$.

---

## The angle at a vertex of a triangle
:: role=tutorial kp=angle-between-vectors

Often the vectors are not given. Instead we get three points $A$, $B$, $C$ and are asked for an angle such as $\angle BAC$. The letter in the **middle** is the corner where the angle sits. So $\angle BAC$ is the angle at $A$, between the sides going from $A$ to $B$ and from $A$ to $C$.

![Triangle ABC with the vectors AB and AC drawn from A and the angle theta between them at A](https://posh-nightingale-269.convex.site/dojo/figures/9159c63f0d069ff3.svg)

Those two sides are the vectors $\overrightarrow{AB}$ and $\overrightarrow{AC}$. Both start at $A$, which is what the angle formula needs. A vector between two points is "head minus tail":

$$\overrightarrow{AB} = B - A, \qquad \overrightarrow{AC} = C - A.$$

Then we use the formula from before with these two vectors.

---

## Example: the angle from three points
:: role=example kp=angle-between-vectors id=angle-between-vectors-sec2

Find $\angle BAC$ for $A(1, 0, 2)$, $B(3, 1, 1)$ and $C(2, 4, 3)$. Round to $1$ decimal place.

**Step 1: pick the two vectors.** The angle is at $A$, so we need $\overrightarrow{AB}$ and $\overrightarrow{AC}$, each as head minus tail:

$$\overrightarrow{AB} = (3-1,\ 1-0,\ 1-2) = (2, 1, -1), \qquad \overrightarrow{AC} = (2-1,\ 4-0,\ 3-2) = (1, 4, 1).$$

**Step 2: recall the formula.** $\cos\theta = \dfrac{\overrightarrow{AB}\cdot\overrightarrow{AC}}{|\overrightarrow{AB}|\,|\overrightarrow{AC}|}$.

**Step 3: dot product and lengths.**

$$\overrightarrow{AB}\cdot\overrightarrow{AC} = 2 + 4 - 1 = 5, \qquad |\overrightarrow{AB}| = \sqrt{4 + 1 + 1} = \sqrt6, \qquad |\overrightarrow{AC}| = \sqrt{1 + 16 + 1} = \sqrt{18}.$$

**Step 4: cosine, then angle.**

$$\cos\theta = \frac{5}{\sqrt6\,\sqrt{18}} = \frac{5}{\sqrt{108}} \approx 0.4811, \qquad \theta = \arccos(0.4811) \approx 61.2^\circ.$$

**Step 5: check.** The dot product is positive, so the angle is acute, and $61.2^\circ$ is.

---

:: role=check kp=angle-between-vectors id=angle-between-vectors-check-2a
? Find $\angle BAC$ for $A(0, 1, 1)$, $B(2, 1, 3)$ and $C(1, -1, 3)$, in degrees.

**Answer:** 45

**Solution:**
**Step:** The angle is at $A$, so use $\overrightarrow{AB} = (2, 0, 2)$ and $\overrightarrow{AC} = (1, -2, 2)$ (head minus tail).
**Step:** The dot product is $2 + 0 + 4 = 6$. The lengths are $|\overrightarrow{AB}| = \sqrt8 = 2\sqrt2$ and $|\overrightarrow{AC}| = \sqrt{1 + 4 + 4} = 3$.
**Step:** $\cos\theta = \dfrac{6}{2\sqrt2\cdot 3} = \dfrac{1}{\sqrt2}$, which is a standard value, so $\theta = 45^\circ$ exactly.

---

:: role=check kp=angle-between-vectors id=angle-between-vectors-check-2b
? Find $\angle BAC$ for $A(1, 1, 4)$, $B(2, 3, 5)$ and $C(0, 2, 6)$, in degrees.

**Answer:** 60

**Solution:**
**Step:** The angle is at $A$, so use $\overrightarrow{AB} = (1, 2, 1)$ and $\overrightarrow{AC} = (-1, 1, 2)$.
**Step:** The dot product is $-1 + 2 + 2 = 3$, and both lengths are $\sqrt{1 + 4 + 1} = \sqrt6$ (the same, here, by coincidence).
**Step:** $\cos\theta = \dfrac{3}{\sqrt6\sqrt6} = \dfrac36 = \dfrac12$, so $\theta = 60^\circ$ exactly.

---

## When the dot product is given
:: role=tutorial kp=angle-between-vectors

Sometimes a component is an unknown $t$, but the problem tells us the value of the dot product. The dot product written with components is an expression in $t$, so setting it equal to the given value is an equation for $t$. Solve that first. Once $t$ is a number, the vectors are known and the angle comes from the usual formula.

---

## Example: the angle when the dot product is given
:: role=example kp=angle-between-vectors id=angle-between-vectors-sec3

Let $\vec a = (t, 3)$ and $\vec b = (4, t)$, and suppose $\vec a\cdot\vec b = -14$. Find the angle between them, to $1$ decimal place.

**Step 1: write the dot product in terms of $t$.** Multiply matching components: $\vec a\cdot\vec b = 4t + 3t = 7t$.

**Step 2: use the given value.** Set $7t = -14$, so $t = -2$.

**Step 3: write the vectors with $t$ filled in.** $\vec a = (-2, 3)$ and $\vec b = (4, -2)$. Check the dot product: $-8 - 6 = -14$. ✓

**Step 4: the lengths.** $|\vec a| = \sqrt{4 + 9} = \sqrt{13}$ and $|\vec b| = \sqrt{16 + 4} = \sqrt{20}$.

**Step 5: cosine, then angle.**

$$\cos\theta = \frac{-14}{\sqrt{13}\sqrt{20}} = \frac{-14}{\sqrt{260}} \approx -0.8682, \qquad \theta = \arccos(-0.8682) \approx 150.3^\circ.$$

---

:: role=check kp=angle-between-vectors id=angle-between-vectors-check-3a
? Let $\vec a = (t, 2, 1)$ and $\vec b = (3, t, -1)$, and suppose $\vec a\cdot\vec b = 9$. Find the angle between them, to $1$ decimal place.

**Answer:** 36.7
**Tolerance:** 0.05

**Solution:**
**Step:** Write the dot product with $t$ left in: $\vec a\cdot\vec b = 3t + 2t - 1 = 5t - 1$. Setting it equal to $9$ gives $5t = 10$, so $t = 2$.
**Step:** Now $\vec a = (2, 2, 1)$ and $\vec b = (3, 2, -1)$. Their lengths are $|\vec a| = \sqrt{4 + 4 + 1} = 3$ and $|\vec b| = \sqrt{9 + 4 + 1} = \sqrt{14}$.
**Step:** $\cos\theta = \dfrac{9}{3\sqrt{14}} = \dfrac{3}{\sqrt{14}} \approx 0.8018$, so $\theta = \arccos(0.8018) \approx 36.7^\circ$.

---

:: role=check kp=angle-between-vectors id=angle-between-vectors-check-3b
? Let $\vec a = (t, -3)$ and $\vec b = (2, t)$, and suppose $\vec a\cdot\vec b = -6$. Find the angle between them, to $1$ decimal place.

**Answer:** 98.1
**Tolerance:** 0.05

**Solution:**
**Step:** The dot product with $t$ left in is $\vec a\cdot\vec b = 2t - 3t = -t$. Setting $-t = -6$ gives $t = 6$.
**Step:** Now $\vec a = (6, -3)$ and $\vec b = (2, 6)$, with lengths $|\vec a| = \sqrt{36 + 9} = \sqrt{45}$ and $|\vec b| = \sqrt{4 + 36} = \sqrt{40}$.
**Step:** $\cos\theta = \dfrac{-6}{\sqrt{45}\sqrt{40}} = \dfrac{-6}{\sqrt{1800}} \approx -0.1414$, so $\theta = \arccos(-0.1414) \approx 98.1^\circ$.

---

# Lesson: recap
:: id=angle-between-vectors-recap minutes=3 title="Recap: the angle between two vectors"

## The angle in one minute
:: role=tutorial kp=angle-between-vectors

The angle between two non-zero vectors comes from $\cos\theta = \dfrac{\vec a\cdot\vec b}{|\vec a||\vec b|}$, so $\theta = \arccos(\cdots)$ with the calculator in degrees. A positive dot product means an acute angle, zero means $90^\circ$, negative means obtuse.

- **From points:** for $\angle BAC$ the corner is the middle letter, so use $\overrightarrow{AB} = B - A$ and $\overrightarrow{AC} = C - A$.
- **Dot product given:** write the dot product with the unknown, set it to the given value, solve, then compute the angle.

**Fresh example.** For $\vec a = (1, 2)$ and $\vec b = (3, -1)$: $\vec a\cdot\vec b = 1$, $|\vec a||\vec b| = \sqrt5\sqrt{10} = 5\sqrt2$, so $\cos\theta = \dfrac{1}{5\sqrt2}$ and $\theta \approx 81.9^\circ$.

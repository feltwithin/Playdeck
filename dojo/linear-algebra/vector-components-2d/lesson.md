---
topic: vector-components-2d
title: Components of a 2D vector from length and angle
order: 50
kps:
  - key: components-from-angle
    title: "Finding the components of a 2D vector from its magnitude and the angle it makes with an axis"
    prerequisites: [vector-direction-2d/direction-angle]
---

# Lesson: full
:: id=vector-components-2d-lesson minutes=18 title="Components of a 2D vector from length and angle"

## From length and angle to components
:: role=tutorial kp=components-from-angle

The last lesson went from components to an angle. Now we go the other way. Suppose we know a vector's length $|\vec a|$ and the angle $\theta$ it makes with the positive $x$-axis, and we want its components $(a_x, a_y)$.

![Vector a from the origin to A, making angle theta with the positive x-axis, with the right triangle O X A and its legs on the axes](https://posh-nightingale-269.convex.site/dojo/figures/ae92c5fafad4814f.svg)

Drop a vertical line from the head $A$ to the $x$-axis, meeting it at $X$. This makes the right triangle $OXA$. Its hypotenuse is the arrow itself, so $OA = |\vec a|$. Its legs are the components: $OX = a_x$ along the axis and $XA = a_y$ up from it.

In a right triangle, cosine is adjacent over hypotenuse and sine is opposite over hypotenuse. The side next to $\theta$ is $OX$, and the side opposite $\theta$ is $XA$, so

$$\cos\theta = \frac{OX}{|\vec a|}, \qquad \sin\theta = \frac{XA}{|\vec a|}.$$

Multiplying through by $|\vec a|$ gives the two components. For $|\vec a| = 6$ and $\theta = 40^\circ$ in the picture:

$$a_x = 6\cos 40^\circ \approx 4.60, \qquad a_y = 6\sin 40^\circ \approx 3.86.$$

When $\theta$ is not acute the triangle $OXA$ flips over, so we need care with which angle sits inside it. That is the next example.

---

## Example: a leg of the triangle
:: role=example kp=components-from-angle id=components-from-angle-sec1

![Vector a from the origin to A in the second quadrant at angle theta from the positive x-axis, with the foot X on the negative x-axis](https://posh-nightingale-269.convex.site/dojo/figures/55ab78d9ebfebaee.svg)

The vector $\vec a$ makes the angle $\theta = 125^\circ$ with the positive $x$-axis, as in the picture, and $|\vec a| = 5$. Find the length of $OX$. Round to $1$ decimal place.

**Step 1: find the angle inside the triangle.** The angle $\theta = 125^\circ$ is measured from the positive $x$-axis, but the triangle $OXA$ sits on the *negative* side. Its angle at $O$ is what is left of a straight line:

$$\angle XOA = 180^\circ - 125^\circ = 55^\circ.$$

**Step 2: choose the ratio.** $OX$ is the side adjacent to the $55^\circ$ angle and $OA = 5$ is the hypotenuse, so $OX = OA\cos 55^\circ$.

**Step 3: compute.**

$$OX = 5\cos 55^\circ \approx 5 \cdot 0.574 \approx 2.9.$$

**Step 4: check.** The vector leans $35^\circ$ to the left of vertical, so its horizontal part is also $5\sin 35^\circ \approx 2.9$, the same value by another route. In components, $a_x = 5\cos 125^\circ \approx -2.9$ has this size and is negative because the arrow points left.

---

:: role=check kp=components-from-angle id=components-from-angle-lesson-check-1a
? In the triangle $OXA$ built as above (with $X$ the foot of the perpendicular from the head of $\vec a$ to the $x$-axis), the vector $\vec a$ makes the angle $\theta = 140^\circ$ with the positive $x$-axis and $|\vec a| = 10$. Find the length of $XA$. Round to $1$ decimal place.

**Answer:** 6.4
**Tolerance:** 0.05

**Solution:**
**Step:** The angle inside the triangle at $O$ is $180^\circ - 140^\circ = 40^\circ$. $XA$ is the side opposite it, and $OA = 10$ is the hypotenuse, so $XA = 10\sin 40^\circ$.
**Step:** $10 \sin 40^\circ \approx 10 \cdot 0.643 \approx 6.4$. (This is also $|a_y|$, since $XA$ is the vertical leg.)

---

:: role=check kp=components-from-angle id=components-from-angle-lesson-check-1b
? The vector $\vec a$ makes the angle $\theta = 210^\circ$ with the positive $x$-axis and $|\vec a| = 6$. Let $X$ be the foot of the perpendicular from the head of $\vec a$ to the $x$-axis. Find the length of $OX$.

**Answer:** 3\sqrt{3}

**Solution:**
**Step:** $210^\circ$ is in the third quadrant, $30^\circ$ past the negative $x$-axis ($210^\circ - 180^\circ = 30^\circ$). So the angle inside the triangle $OXA$ at $O$ is $30^\circ$.
**Step:** $OX$ is adjacent to that angle and $OA = 6$ is the hypotenuse, so $OX = 6\cos 30^\circ = 6 \cdot \dfrac{\sqrt3}{2} = 3\sqrt3 \approx 5.2$.

---

## The general formulas
:: role=tutorial kp=components-from-angle

We do not need to draw a triangle each time. For *any* angle $\theta$ measured from the positive $x$-axis, in any quadrant,

$$a_x = |\vec a|\cos\theta, \qquad a_y = |\vec a|\sin\theta,$$

so $\vec a = \big(|\vec a|\cos\theta,\ |\vec a|\sin\theta\big)$. The signs sort themselves out: for $\theta = 125^\circ$ the cosine is negative, so $a_x < 0$ (left), and the sine is positive, so $a_y > 0$ (up). A negative angle such as $-52^\circ$ means "clockwise from the $x$-axis" and the same formulas still work.

Check your calculator is in **degree** mode when $\theta$ is given in degrees.

---

## Example: components from magnitude and direction
:: role=example kp=components-from-angle id=components-from-angle-sec2

Find the components of the vector $\vec a$ that makes the angle $\theta = -52^\circ$ with the positive $x$-axis and has $|\vec a| = 9$. Round to $1$ decimal place.

**Step 1: recall the formulas.** $a_x = |\vec a|\cos\theta$ and $a_y = |\vec a|\sin\theta$.

**Step 2: sketch the direction.** A negative angle means clockwise from the $x$-axis, so $\vec a$ points right and down (fourth quadrant). We expect $a_x > 0$ and $a_y < 0$.

**Step 3: compute each component.**

$$a_x = 9\cos(-52^\circ) \approx 9 \cdot 0.616 \approx 5.5$$

$$a_y = 9\sin(-52^\circ) \approx 9 \cdot (-0.788) \approx -7.1$$

**Step 4: write the vector.** $\vec a \approx \begin{pmatrix} 5.5 \\ -7.1 \end{pmatrix}$.

**Step 5: check.** The signs match our sketch, and $\sqrt{5.5^2 + 7.1^2} = \sqrt{30.25 + 50.41} \approx 8.98 \approx 9$.

---

:: role=check kp=components-from-angle id=components-from-angle-lesson-check-2a
? Find the components of the vector $\vec a$ that makes the angle $\theta = 210^\circ$ with the positive $x$-axis and has $|\vec a| = 8$.

**Input:** $a_x =$
**Answer:** -4\sqrt{3}
**Input:** $a_y =$
**Answer:** -4
**Tolerance:** 0.05

**Solution:**
**Step:** Use $a_x = |\vec a|\cos\theta$ and $a_y = |\vec a|\sin\theta$. In the third quadrant both cosine and sine are negative, so both components are negative.
**Step:** $\cos 210^\circ = -\dfrac{\sqrt3}{2}$ and $\sin 210^\circ = -\dfrac12$, so $a_x = 8\cdot\left(-\dfrac{\sqrt3}{2}\right) = -4\sqrt3 \approx -6.9$ and $a_y = 8 \cdot \left(-\dfrac12\right) = -4$.

---

:: role=check kp=components-from-angle id=components-from-angle-lesson-check-2b
? Find the components of the vector $\vec a$ that makes the angle $\theta = -35^\circ$ with the positive $x$-axis and has $|\vec a| = 20$. Round to $1$ decimal place.

**Input:** $a_x =$
**Answer:** 16.4
**Input:** $a_y =$
**Answer:** -11.5
**Tolerance:** 0.05

**Solution:**
**Step:** With $a_x = |\vec a|\cos\theta$ and $a_y = |\vec a|\sin\theta$: $a_x = 20\cos(-35^\circ) \approx 20 \cdot 0.819 \approx 16.4$.
**Step:** $a_y = 20\sin(-35^\circ) \approx 20 \cdot (-0.574) \approx -11.5$. The vector points right and down, matching the signs.

---

## Angles measured from the y-axis
:: role=tutorial kp=components-from-angle

The formulas are tied to the angle from the **positive $x$-axis**. If the angle is given from the **positive $y$-axis** instead, first convert it. For a vector pointing up and to the left, we start at the $y$-axis ($90^\circ$) and turn further counterclockwise by the given angle, so the $x$-axis angle is $\theta = 90^\circ + \theta'$, or $\dfrac{\pi}{2} + \theta'$ in radians. If the vector pointed up and to the right instead, we would turn clockwise and use $90^\circ - \theta'$.

So the question must say which side the vector is on. Then use the usual formulas. Angles in radians need the calculator in **radian** mode.

---

## Example: angle measured from the y-axis
:: role=example kp=components-from-angle id=components-from-angle-sec3

Find the components of the vector $\vec a$ that makes the angle $\theta' = \dfrac{\pi}{4}$ with the positive $y$-axis, pointing up and to the left, with $|\vec a| = 8$.

**Step 1: convert to an angle from the $x$-axis.** The vector is up and to the left, so we turn counterclockwise from the $y$-axis:

$$\theta = \frac{\pi}{2} + \frac{\pi}{4} = \frac{3\pi}{4}.$$

**Step 2: apply the formulas.**

$$a_x = 8\cos\frac{3\pi}{4} = 8 \cdot \left(-\frac{\sqrt2}{2}\right) = -4\sqrt2,$$

$$a_y = 8\sin\frac{3\pi}{4} = 8 \cdot \frac{\sqrt2}{2} = 4\sqrt2.$$

**Step 3: answer.** $\vec a = \begin{pmatrix} -4\sqrt2 \\ 4\sqrt2 \end{pmatrix}$.

**Step 4: check.** The vector is $45^\circ$ from the $y$-axis, so it is on the diagonal and its two components must have equal size, with $a_x < 0$ and $a_y > 0$.

---

:: role=check kp=components-from-angle id=components-from-angle-lesson-check-3a
? Find the components of the vector $\vec a$ that makes the angle $\dfrac{\pi}{6}$ with the positive $y$-axis, pointing up and to the left, with $|\vec a| = 12$.

**Input:** $a_x =$
**Answer:** -6
**Input:** $a_y =$
**Answer:** 6\sqrt{3}
**Tolerance:** 0.05

**Solution:**
**Step:** The angle from the $x$-axis is $\theta = \dfrac\pi2 + \dfrac\pi6 = \dfrac{2\pi}{3}$ (up and to the left).
**Step:** $a_x = 12\cos\dfrac{2\pi}{3} = 12 \cdot \left(-\dfrac12\right) = -6$ and $a_y = 12\sin\dfrac{2\pi}{3} = 12 \cdot \dfrac{\sqrt3}{2} = 6\sqrt3$. Check: the vector is only $30^\circ$ from vertical, so $a_y$ is the larger one.

---

:: role=check kp=components-from-angle id=components-from-angle-lesson-check-3b
? Find the components of the vector $\vec a$ that makes the angle $\dfrac{\pi}{5}$ with the positive $y$-axis, pointing up and to the left, with $|\vec a| = 20$. Round to $1$ decimal place.

**Input:** $a_x =$
**Answer:** -11.8
**Input:** $a_y =$
**Answer:** 16.2
**Tolerance:** 0.05

**Solution:**
**Step:** The angle from the $x$-axis is $\theta = \dfrac\pi2 + \dfrac\pi5 = \dfrac{7\pi}{10}$, which is $126^\circ$.
**Step:** $a_x = 20\cos\dfrac{7\pi}{10} \approx 20\cdot(-0.588) \approx -11.8$ and $a_y = 20\sin\dfrac{7\pi}{10} \approx 20 \cdot 0.809 \approx 16.2$. Check: $\sqrt{11.8^2 + 16.2^2} \approx 20.0$.

---

# Lesson: recap
:: id=vector-components-2d-recap minutes=4 title="Recap: components from length and angle"

## Components in one minute
:: role=tutorial kp=components-from-angle

If $\vec a$ makes the angle $\theta$ with the positive $x$-axis, then

$$a_x = |\vec a|\cos\theta, \qquad a_y = |\vec a|\sin\theta.$$

The signs come out on their own, for any quadrant and for negative angles. In a right-triangle picture, use the angle *inside* the triangle ($180^\circ - \theta$ in the second quadrant) and read the leg from cosine (adjacent) or sine (opposite). If the angle is from the $y$-axis, first convert: $\theta = 90^\circ + \theta'$ when the vector points up and left.

**Fresh example.** $|\vec a| = 10$ and $\theta = 120^\circ$: $a_x = 10\cos 120^\circ = -5$ and $a_y = 10\sin 120^\circ = 5\sqrt3 \approx 8.7$.

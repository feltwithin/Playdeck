---
topic: vector-direction-2d
title: The direction of a 2D vector
order: 40
kps:
  - key: direction-angle
    title: "Finding the angle a 2D vector makes with the positive x-axis or y-axis from its components"
    prerequisites: [vector-magnitude/vector-magnitude]
---

# Lesson: full
:: id=vector-direction-2d-lesson minutes=18 title="The direction of a 2D vector"

## The angle with the x-axis
:: role=tutorial kp=direction-angle

A vector in the plane has a length and a **direction**. We give the direction as an angle $\theta$, measured **counterclockwise from the positive $x$-axis** to the vector. The vector is always drawn with its tail at the origin.

![Vector a from the origin to A(4, 3), with the angle theta between the positive x-axis and a, and the foot X on the x-axis](https://posh-nightingale-269.convex.site/dojo/figures/18f18af88f371eff.svg)

Drop a vertical line from the head $A$ down to the $x$-axis, meeting it at $X$. That gives a right triangle $OXA$. The side next to $\theta$ is $OX = a_x$, and the side opposite $\theta$ is $XA = a_y$. In a right triangle, tangent is opposite over adjacent, so

$$\tan\theta = \frac{a_y}{a_x}.$$

For $\vec a = (4, 3)$ this gives $\tan\theta = \tfrac34$. To get $\theta$ itself we undo the tangent with $\arctan$ (on a calculator, $\tan^{-1}$, set to degrees).

When the vector points into the **first quadrant** (both components positive), the calculator's answer is exactly the angle we want:

$$\theta = \arctan\!\left(\frac{a_y}{a_x}\right).$$

---

## Example: a vector in the first quadrant
:: role=example kp=direction-angle id=direction-angle-sec1

Find the angle that $\vec a = \begin{pmatrix} 2 \\ 7 \end{pmatrix}$ makes with the positive $x$-axis. Round to $1$ decimal place.

**Step 1: recall the relation.** The angle $\theta$ with the positive $x$-axis satisfies $\tan\theta = \dfrac{a_y}{a_x}$.

**Step 2: substitute.** Here $a_x = 2$ and $a_y = 7$, so

$$\tan\theta = \frac{7}{2}.$$

**Step 3: pick the right solution.** Both components are positive, so $\vec a$ is in the first quadrant, where $\theta$ lies between $0^\circ$ and $90^\circ$. That is the range of the calculator's $\arctan$, so no adjustment is needed:

$$\theta = \arctan\!\left(\frac72\right) \approx 74.1^\circ.$$

**Step 4: check.** The vector rises more than three times as far as it runs, so it should be steeper than $45^\circ$. $74.1^\circ$ is.

---

:: role=check kp=direction-angle id=direction-angle-lesson-check-1a
? Find the angle that $\vec b = \begin{pmatrix} 6 \\ 5 \end{pmatrix}$ makes with the positive $x$-axis, in degrees. Round to $1$ decimal place.

**Answer:** 39.8
**Tolerance:** 0.05

**Solution:**
**Step:** The angle satisfies $\tan\theta = \dfrac{b_y}{b_x} = \dfrac56$. Both components are positive, so $\vec b$ is in the first quadrant and $\theta = \arctan\!\left(\tfrac56\right)$.
**Step:** The calculator gives $\theta \approx 39.8^\circ$. This is less than $45^\circ$, as it should be, because the vector runs further than it rises.

---

:: role=check kp=direction-angle id=direction-angle-lesson-check-1b
? Find the angle that $\vec c = \begin{pmatrix} \sqrt3 \\ 1 \end{pmatrix}$ makes with the positive $x$-axis, in degrees.

**Answer:** 30
**Tolerance:** 0.05

**Solution:**
**Step:** Here $\tan\theta = \dfrac{1}{\sqrt3}$, and both components are positive, so $\theta = \arctan\!\left(\tfrac{1}{\sqrt3}\right)$.
**Step:** $\dfrac{1}{\sqrt3}$ is a value from the standard triangle with angles $30^\circ$, $60^\circ$, $90^\circ$, so $\theta = 30^\circ$ exactly.

---

## The other three quadrants
:: role=tutorial kp=direction-angle

The relation $\tan\theta = a_y/a_x$ still holds in every quadrant, because it only uses the two components. The trouble is that $\arctan$ always returns an angle between $-90^\circ$ and $90^\circ$, and many different angles share the same tangent. Two angles $180^\circ$ apart have equal tangents. So the calculator's answer may be the wrong one of two possible angles, and we must correct it by looking at the quadrant:

- **2nd or 3rd quadrant** (the vector points left, $a_x < 0$): add $180^\circ$, so $\theta = \arctan\!\left(\dfrac{a_y}{a_x}\right) + 180^\circ$.
- **4th quadrant** ($a_x > 0$, $a_y < 0$): add $360^\circ$, so $\theta = \arctan\!\left(\dfrac{a_y}{a_x}\right) + 360^\circ$. This turns a negative angle into the same direction measured the full way round.

A quick way to avoid mistakes: sketch the vector first, decide the quadrant, then check your final angle falls in that quadrant's range ($0^\circ$–$90^\circ$, $90^\circ$–$180^\circ$, $180^\circ$–$270^\circ$ or $270^\circ$–$360^\circ$).

---

## Example: a vector in the second quadrant
:: role=example kp=direction-angle id=direction-angle-sec2

![Vector a pointing to (-3, 2) in the second quadrant, with the angle theta measured counterclockwise from the positive x-axis past 90 degrees](https://posh-nightingale-269.convex.site/dojo/figures/a35a2b3e23d1fd22.svg)

Find the angle that $\vec a = \begin{pmatrix} -3 \\ 2 \end{pmatrix}$ makes with the positive $x$-axis. Round to $1$ decimal place.

**Step 1: find the quadrant.** $a_x = -3 < 0$ and $a_y = 2 > 0$, so $\vec a$ points up and to the left: the **second quadrant**. The angle we want is between $90^\circ$ and $180^\circ$.

**Step 2: apply the tangent relation.**

$$\tan\theta = \frac{a_y}{a_x} = \frac{2}{-3} = -\frac23.$$

**Step 3: ask the calculator.** $\arctan\!\left(-\tfrac23\right) \approx -33.7^\circ$. That angle points down and to the right, which is the wrong way, but it has the right tangent.

**Step 4: shift into the correct quadrant.** The angles with this tangent are $-33.7^\circ + n \cdot 180^\circ$. We need one between $90^\circ$ and $180^\circ$, so take $n = 1$:

$$\theta \approx -33.7^\circ + 180^\circ = 146.3^\circ.$$

**Step 5: check.** $146.3^\circ$ is past $90^\circ$ and less than $180^\circ$, and the vector is steeper in its run (3 across) than its rise (2 up), so it sits closer to the negative $x$-axis than to the $y$-axis. $146.3^\circ$ is $33.7^\circ$ from $180^\circ$, which fits.

---

:: role=check kp=direction-angle id=direction-angle-lesson-check-2a
? Find the angle that $\vec b = \begin{pmatrix} -4 \\ -1 \end{pmatrix}$ makes with the positive $x$-axis, in degrees. Round to $1$ decimal place.

**Answer:** 194.0
**Tolerance:** 0.05

**Solution:**
**Step:** Both components are negative, so $\vec b$ is in the **third quadrant** and $\theta$ lies between $180^\circ$ and $270^\circ$. Also $\tan\theta = \dfrac{-1}{-4} = \dfrac14$.
**Step:** The calculator gives $\arctan\!\left(\tfrac14\right) \approx 14.0^\circ$, which is in the first quadrant, the wrong one. Add $180^\circ$: $\theta \approx 14.0^\circ + 180^\circ = 194.0^\circ$, which lies between $180^\circ$ and $270^\circ$.

---

:: role=check kp=direction-angle id=direction-angle-lesson-check-2b
? Find the angle that $\vec c = \begin{pmatrix} -1 \\ 5 \end{pmatrix}$ makes with the positive $x$-axis, in degrees. Round to $1$ decimal place.

**Answer:** 101.3
**Tolerance:** 0.05

**Solution:**
**Step:** $c_x < 0$ and $c_y > 0$, so $\vec c$ is in the **second quadrant** and $\theta$ lies between $90^\circ$ and $180^\circ$. The tangent is $\dfrac{5}{-1} = -5$.
**Step:** $\arctan(-5) \approx -78.7^\circ$. Add $180^\circ$ to land in the second quadrant: $\theta \approx -78.7^\circ + 180^\circ = 101.3^\circ$. The vector is nearly vertical and just leaning left, so an angle a little over $90^\circ$ is what we expect.

---

## Example: a vector in the fourth quadrant
:: role=example kp=direction-angle id=direction-angle-sec3

Find the angle that $\vec a = \begin{pmatrix} 1 \\ -1 \end{pmatrix}$ makes with the positive $x$-axis.

**Step 1: find the quadrant.** $a_x = 1 > 0$ and $a_y = -1 < 0$, so $\vec a$ points right and down: the **fourth quadrant**. The angle we want is between $270^\circ$ and $360^\circ$.

**Step 2: apply the tangent relation.**

$$\tan\theta = \frac{a_y}{a_x} = \frac{-1}{1} = -1.$$

**Step 3: ask the calculator.** $\arctan(-1) = -45^\circ$. This is the same direction as $\vec a$ but measured clockwise from the $x$-axis.

**Step 4: shift into the correct range.** To get an angle between $270^\circ$ and $360^\circ$, add $360^\circ$ (that is $n = 2$ in $-45^\circ + n \cdot 180^\circ$):

$$\theta = -45^\circ + 360^\circ = 315^\circ.$$

**Step 5: check.** $315^\circ$ is $45^\circ$ short of a full turn, so the vector sits $45^\circ$ below the positive $x$-axis, which is where $(1, -1)$ is.

---

:: role=check kp=direction-angle id=direction-angle-lesson-check-3a
? Find the angle that $\vec b = \begin{pmatrix} 2 \\ -5 \end{pmatrix}$ makes with the positive $x$-axis, in degrees. Round to $1$ decimal place.

**Answer:** 291.8
**Tolerance:** 0.05

**Solution:**
**Step:** $b_x > 0$ and $b_y < 0$, so $\vec b$ is in the **fourth quadrant** and $\theta$ lies between $270^\circ$ and $360^\circ$. The tangent is $\dfrac{-5}{2} = -2.5$.
**Step:** $\arctan(-2.5) \approx -68.2^\circ$. Add $360^\circ$: $\theta \approx -68.2^\circ + 360^\circ = 291.8^\circ$, which is between $270^\circ$ and $360^\circ$.

---

:: role=check kp=direction-angle id=direction-angle-lesson-check-3b
? Find the angle that $\vec c = \begin{pmatrix} 3 \\ -\sqrt3 \end{pmatrix}$ makes with the positive $x$-axis, in degrees.

**Answer:** 330
**Tolerance:** 0.05

**Solution:**
**Step:** The vector points right and down, so it is in the **fourth quadrant**. The tangent is $\dfrac{-\sqrt3}{3} = -\dfrac{1}{\sqrt3}$, which is the tangent of $-30^\circ$.
**Step:** Add $360^\circ$ to reach the range $270^\circ$ to $360^\circ$: $\theta = -30^\circ + 360^\circ = 330^\circ$.

---

## The angle with the y-axis
:: role=tutorial kp=direction-angle

Sometimes we want the angle between a vector and the **positive $y$-axis** instead. The positive $y$-axis sits at $90^\circ$ in our counterclockwise measure. So the plan is:

1. Find the angle $\theta$ from the positive $x$-axis, as above (taking it between $0^\circ$ and $360^\circ$).
2. The gap to the $y$-axis is $|\theta - 90^\circ|$.
3. Two arrows form an angle of at most $180^\circ$. If the gap is bigger than $180^\circ$, the short way round is the other way, so use $360^\circ$ minus the gap instead.

The question asks for the **smallest** angle, so this last step matters.

---

## Example: the angle with the y-axis
:: role=example kp=direction-angle id=direction-angle-sec4

![Vector a pointing to (3, -2) in the fourth quadrant, with the angle theta prime between the positive y-axis and a, passing over the positive x-axis](https://posh-nightingale-269.convex.site/dojo/figures/11d26e677803ad70.svg)

Find the smallest angle that $\vec a = \begin{pmatrix} 3 \\ -2 \end{pmatrix}$ makes with the positive $y$-axis. Round to $1$ decimal place.

**Step 1: the angle with the $x$-axis.** $a_x > 0$ and $a_y < 0$ is the fourth quadrant, and $\tan\theta = \dfrac{-2}{3}$. The calculator gives $\arctan\!\left(-\tfrac23\right) \approx -33.7^\circ$, and adding $360^\circ$ gives $\theta \approx 326.3^\circ$.

**Step 2: the gap to the $y$-axis.** The positive $y$-axis is at $90^\circ$, so the gap is $|326.3^\circ - 90^\circ| = 236.3^\circ$.

**Step 3: take the smaller angle.** $236.3^\circ$ is more than $180^\circ$, so the short way round is $360^\circ - 236.3^\circ = 123.7^\circ$.

**Step 4: check with the picture.** Going from the $y$-axis clockwise to the $x$-axis is $90^\circ$, and the vector is a further $33.7^\circ$ below the $x$-axis. Together that is $90^\circ + 33.7^\circ = 123.7^\circ$.

---

:: role=check kp=direction-angle id=direction-angle-lesson-check-4a
? Find the smallest angle that $\vec b = \begin{pmatrix} 2 \\ -2 \end{pmatrix}$ makes with the positive $y$-axis, in degrees.

**Answer:** 135
**Tolerance:** 0.05

**Solution:**
**Step:** The vector is in the fourth quadrant with $\tan\theta = -1$, so $\theta = -45^\circ + 360^\circ = 315^\circ$ from the positive $x$-axis.
**Step:** The gap to the $y$-axis at $90^\circ$ is $315^\circ - 90^\circ = 225^\circ$. That is more than $180^\circ$, so the smallest angle is $360^\circ - 225^\circ = 135^\circ$. (Picture: $90^\circ$ down to the $x$-axis, then $45^\circ$ more.)

---

:: role=check kp=direction-angle id=direction-angle-lesson-check-4b
? Find the smallest angle that $\vec c = \begin{pmatrix} 4 \\ -1 \end{pmatrix}$ makes with the positive $y$-axis, in degrees. Round to $1$ decimal place.

**Answer:** 104.0
**Tolerance:** 0.05

**Solution:**
**Step:** The vector is in the fourth quadrant, and $\arctan\!\left(-\tfrac14\right) \approx -14.0^\circ$. So it lies $14.0^\circ$ below the positive $x$-axis.
**Step:** The positive $y$-axis is $90^\circ$ above the $x$-axis, so the smallest angle between the $y$-axis and the vector is $90^\circ + 14.0^\circ = 104.0^\circ$.

---

# Lesson: recap
:: id=vector-direction-2d-recap minutes=4 title="Recap: the direction of a 2D vector"

## Direction in one minute
:: role=tutorial kp=direction-angle

The angle $\theta$ from the positive $x$-axis satisfies $\tan\theta = \dfrac{a_y}{a_x}$. Find the quadrant first. Then take $\arctan(a_y/a_x)$ and correct it: add nothing in the 1st quadrant, $180^\circ$ in the 2nd and 3rd, $360^\circ$ in the 4th. For the angle with the positive $y$-axis, take $|\theta - 90^\circ|$, and use $360^\circ$ minus that if it exceeds $180^\circ$.

**Fresh example.** For $\vec a = (-5, 5)$: second quadrant, $\tan\theta = -1$, $\arctan(-1) = -45^\circ$, so $\theta = 135^\circ$. The angle with the $y$-axis is $|135^\circ - 90^\circ| = 45^\circ$.

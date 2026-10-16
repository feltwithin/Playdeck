:: id=type-i-ii-regions-01 kp=type-i-ii-regions d=1 section=type-i-ii-regions-sec1
? Which of the following is a type I region?

1. The region between the circles $x^2 + y^2 = 1$ and $x^2 + y^2 = 9$.
2. The region inside the square with corners $(\pm 3, \pm 3)$ and outside the circle $x^2 + y^2 = 1$.
3. The region between the parabola $y = x^2$ and the line $y = 4$.
4. The region inside the circle $x^2 + y^2 = 9$ and outside the circle $(x - 1)^2 + y^2 = 1$.
5. None of the listed.

**Correct:** 3

**Solution:**
**Step:** A region is type I when every vertical line meets it in one piece: the line enters through a lower curve and leaves through an upper curve. So we test each option with a vertical line.

**Step:** Option 1 is a ring with a hole. The $y$-axis meets it in two pieces, $-3 \le y \le -1$ and $1 \le y \le 3$. So it is not type I. Option 2 also has a hole in the middle, so the $y$-axis again meets it in two pieces.

**Step:** Option 4 removes a small circle that sits inside the big one, touching $x = 0$ to $x = 2$. The vertical line $x = 1$ meets the big circle at $y = \pm\sqrt8$ and the small circle at $y = \pm 1$, so it crosses the region in two pieces. It is not type I.

**Step:** Option 3 has no hole. Every vertical line between $x = -2$ and $x = 2$ enters through the parabola and leaves through $y = 4$, in one piece:

$$\big\{-2 \le x \le 2,\ x^2 \le y \le 4\big\}.$$

So option 3 is type I, and the answer is not "None".

---

:: id=type-i-ii-regions-02 kp=type-i-ii-regions d=1 section=type-i-ii-regions-sec1
? Which of the following is a type I region?

1. The region between the circles $x^2 + y^2 = 4$ and $x^2 + y^2 = 25$.
2. The region inside the square $|x| \le 4,\ |y| \le 4$ and outside the square $|x| \le 1,\ |y| \le 1$.
3. The region inside the circle $x^2 + y^2 = 16$ and outside the circle $x^2 + (y - 2)^2 = 1$.
4. The triangle with corners $(0, 0)$, $(4, 0)$ and $(0, 3)$.
5. None of the listed.

**Correct:** 4

**Solution:**
**Step:** A region is type I when every vertical line meets it in one piece, so we test each option with the vertical line through its middle, $x = 0$.

**Step:** Option 1 is a ring. The line $x = 0$ meets it in the two pieces $-5 \le y \le -2$ and $2 \le y \le 5$, with the hole between them. Option 2 has a square hole, and the line $x = 0$ meets it in $-4 \le y \le -1$ and $1 \le y \le 4$.

**Step:** In option 3 the small circle has centre $(0, 2)$ and radius $1$, so it covers $1 \le y \le 3$ on the line $x = 0$. The line meets the region in $-4 \le y \le 1$ and $3 \le y \le 4$, two pieces. None of these three is type I.

**Step:** Option 4 is a triangle. Every vertical line between $x = 0$ and $x = 4$ enters at the $x$-axis and leaves through the slanted side, in one piece:

$$\Big\{0 \le x \le 4,\ 0 \le y \le 3 - \tfrac{3x}{4}\Big\}.$$

So the answer is option 4.

---

:: id=type-i-ii-regions-03 kp=type-i-ii-regions d=1 section=type-i-ii-regions-sec1
? A region is bounded by the lines $x = 1$ and $x = 3$, below by the line $y = x$ and above by the line $y = 2x$. Fill in its description as a type I region.

**Template:** $D = \big\{(x, y) : \blank{1} \le x \le \blank{3},\ \blank{x} \le y \le \blank{2x}\big\}$

**Solution:**
**Step:** A type I region has the form $\{a \le x \le b,\ g(x) \le y \le f(x)\}$: numbers for $x$ and functions of $x$ for $y$.

**Step:** The vertical lines give the numbers, $1 \le x \le 3$.

**Step:** A vertical arrow enters through the lower line $y = x$ and leaves through the upper line $y = 2x$. For positive $x$ we have $x \le 2x$, so the order is right. The region is $\{1 \le x \le 3,\ x \le y \le 2x\}$.

---

:: id=type-i-ii-regions-04 kp=type-i-ii-regions d=2 section=type-i-ii-regions-sec1
? A region is bounded by the lines $x = 0$ and $x = 1$, below by the curve $y = x^3$ and above by the line $y = 2x$. Fill in its description as a type I region.

**Template:** $D = \big\{(x, y) : \blank{0} \le x \le \blank{1},\ \blank{x^3} \le y \le \blank{2x}\big\}$

**Solution:**
**Step:** A type I region has the form $\{a \le x \le b,\ g(x) \le y \le f(x)\}$. We need the numbers $a$ and $b$ and the lower and upper functions.

**Step:** The vertical lines give $0 \le x \le 1$.

**Step:** A vertical arrow enters through the lower curve and leaves through the upper one. To decide which is lower, test $x = \tfrac12$: the cubic gives $\tfrac18$ and the line gives $1$. So the cubic is below.

**Step:** The region is $\{0 \le x \le 1,\ x^3 \le y \le 2x\}$.

---

:: id=type-i-ii-regions-05 kp=type-i-ii-regions d=2 section=type-i-ii-regions-sec1
? A region is bounded by the lines $x = 1$ and $x = 9$, below by the $x$-axis and above by the upper half of the curve $y^2 = x$. Fill in its description as a type I region.

**Template:** $D = \big\{(x, y) : \blank{1} \le x \le \blank{9},\ \blank{0} \le y \le \blank{\sqrt{x}}\big\}$

**Solution:**
**Step:** A type I region needs every curve written as $y = \dots$. The curve $y^2 = x$ gives $y = \pm\sqrt{x}$.

**Step:** The region uses the upper half, where $y \ge 0$, so we keep $y = \sqrt{x}$.

**Step:** The vertical lines give $1 \le x \le 9$. A vertical arrow enters at the $x$-axis, $y = 0$, and leaves through the curve $y = \sqrt{x}$.

**Step:** The region is $\{1 \le x \le 9,\ 0 \le y \le \sqrt{x}\}$.

---

:: id=type-i-ii-regions-06 kp=type-i-ii-regions d=3 section=type-i-ii-regions-sec1
? The finite region between the parabola $y = x^2$ and the line $y = 3x$. Fill in its description as a type I region.

**Template:** $D = \big\{(x, y) : \blank{0} \le x \le \blank{3},\ \blank{x^2} \le y \le \blank{3x}\big\}$

**Solution:**
**Step:** No vertical lines are given this time, so the $x$ limits come from where the two curves meet. A region between two curves is bounded by the points where they cross.

**Step:** Set the curves equal: $x^2 = 3x$, so $x^2 - 3x = 0$ and $x(x - 3) = 0$. The curves cross at $x = 0$ and $x = 3$, which gives $0 \le x \le 3$.

**Step:** To see which curve is lower, test $x = 1$: the parabola gives $1$ and the line gives $3$. So the parabola is below.

**Step:** A vertical arrow enters through $y = x^2$ and leaves through $y = 3x$. The region is $\{0 \le x \le 3,\ x^2 \le y \le 3x\}$.

---

:: id=type-i-ii-regions-07 kp=type-i-ii-regions d=3 section=type-i-ii-regions-sec1
? The finite region between the parabola $y = x^2$ and the line $y = x + 2$. Fill in its description as a type I region.

**Template:** $D = \big\{(x, y) : \blank{-1} \le x \le \blank{2},\ \blank{x^2} \le y \le \blank{x+2}\big\}$

**Solution:**
**Step:** The $x$ limits are where the curves cross. Set $x^2 = x + 2$, so $x^2 - x - 2 = 0$ and $(x - 2)(x + 1) = 0$.

**Step:** The curves cross at $x = -1$ and $x = 2$, which gives $-1 \le x \le 2$.

**Step:** To see which curve is lower, test $x = 0$: the parabola gives $0$ and the line gives $2$. So the parabola is below the line on the whole interval.

**Step:** A vertical arrow enters through $y = x^2$ and leaves through $y = x + 2$. The region is $\{-1 \le x \le 2,\ x^2 \le y \le x + 2\}$.

---

:: id=type-i-ii-regions-08 kp=type-i-ii-regions d=4 section=type-i-ii-regions-sec1
? The region inside the circle $x^2 + y^2 = 4$ and above the line $y = 1$. Fill in its description as a type I region.

**Template:** $D = \big\{(x, y) : \blank{-\sqrt{3}} \le x \le \blank{\sqrt{3}},\ \blank{1} \le y \le \blank{\sqrt{4-x^2}}\big\}$

**Solution:**
**Step:** The circle is not a function of $x$, so first write it that way. Solving $x^2 + y^2 = 4$ for $y$ gives $y = \pm\sqrt{4 - x^2}$. The region lies above the line $y = 1$, so it uses the upper half, $y = \sqrt{4 - x^2}$.

**Step:** Find where the line meets the circle. Put $y = 1$ into the circle: $x^2 + 1 = 4$, so $x^2 = 3$ and $x = \pm\sqrt3$. These are the left and right ends of the region, so $-\sqrt3 \le x \le \sqrt3$.

**Step:** A vertical arrow enters the region through the line $y = 1$ and leaves through the top of the circle. Check at $x = 0$: it runs from $1$ to $\sqrt4 = 2$, which is inside the circle. So $g(x) = 1$ and $f(x) = \sqrt{4 - x^2}$.

**Step:** The region is $\big\{-\sqrt3 \le x \le \sqrt3,\ 1 \le y \le \sqrt{4 - x^2}\big\}$.

---

:: id=type-i-ii-regions-09 kp=type-i-ii-regions d=1 section=type-i-ii-regions-sec2
? Which of the following is a type II region?

1. The region between the circles $x^2 + y^2 = 1$ and $x^2 + y^2 = 16$.
2. The region between the parabola $x = y^2$ and the line $x = 4$.
3. The region inside the square $|x| \le 3,\ |y| \le 3$ and outside the square $|x| \le 1,\ |y| \le 1$.
4. The region inside the circle $x^2 + y^2 = 9$ and outside the circle $(x - 1)^2 + y^2 = 1$.
5. None of the listed.

**Correct:** 2

**Solution:**
**Step:** A region is type II when every horizontal line meets it in one piece: the line enters through a left curve and leaves through a right curve. So we test each option with a horizontal line, and the $x$-axis is a good first choice.

**Step:** Option 1 is a ring. The $x$-axis meets it in two pieces, $-4 \le x \le -1$ and $1 \le x \le 4$. Option 3 has a square hole, and the $x$-axis meets it in $-3 \le x \le -1$ and $1 \le x \le 3$.

**Step:** In option 4 the small circle has centre $(1, 0)$ and radius $1$, so on the $x$-axis it covers $0 \le x \le 2$. The $x$-axis meets the region in $-3 \le x \le 0$ and $2 \le x \le 3$, two pieces. None of these is type II.

**Step:** Option 2 has no hole. A horizontal line at height $y$ between $-2$ and $2$ enters through the parabola $x = y^2$ and leaves through $x = 4$, in one piece:

$$\big\{-2 \le y \le 2,\ y^2 \le x \le 4\big\}.$$

So the answer is option 2.

---

:: id=type-i-ii-regions-10 kp=type-i-ii-regions d=1 section=type-i-ii-regions-sec2
? Which of the following is a type II region?

1. The triangle with corners $(0, 0)$, $(0, 5)$ and $(2, 0)$.
2. The region between the circles $x^2 + y^2 = 9$ and $x^2 + y^2 = 36$.
3. The region inside the circle $x^2 + y^2 = 25$ and outside the circle $(x + 2)^2 + y^2 = 1$.
4. The region inside the square $|x| \le 5,\ |y| \le 5$ and outside the square $|x| \le 2,\ |y| \le 2$.
5. None of the listed.

**Correct:** 1

**Solution:**
**Step:** A region is type II when every horizontal line meets it in one piece. We test each option with the $x$-axis.

**Step:** Option 2 is a ring, and the $x$-axis meets it in $-6 \le x \le -3$ and $3 \le x \le 6$. Option 4 has a square hole, and the $x$-axis meets it in $-5 \le x \le -2$ and $2 \le x \le 5$.

**Step:** In option 3 the small circle has centre $(-2, 0)$ and radius $1$, so on the $x$-axis it covers $-3 \le x \le -1$. The $x$-axis meets the region in $-5 \le x \le -3$ and $-1 \le x \le 5$, two pieces.

**Step:** Option 1 is a triangle. A horizontal line at height $y$ between $0$ and $5$ enters at the $y$-axis and leaves through the slanted side, in one piece:

$$\Big\{0 \le y \le 5,\ 0 \le x \le 2 - \tfrac{2y}{5}\Big\}.$$

So the answer is option 1.

---

:: id=type-i-ii-regions-11 kp=type-i-ii-regions d=1 section=type-i-ii-regions-sec2
? A region is bounded by the lines $y = 1$ and $y = 3$, on the left by the line $x = y$ and on the right by the line $x = 2y$. Fill in its description as a type II region.

**Template:** $D = \big\{(x, y) : \blank{1} \le y \le \blank{3},\ \blank{y} \le x \le \blank{2y}\big\}$

**Solution:**
**Step:** A type II region has the form $\{c \le y \le d,\ g(y) \le x \le f(y)\}$: numbers for $y$ and functions of $y$ for $x$.

**Step:** The horizontal lines give the numbers, $1 \le y \le 3$.

**Step:** A horizontal arrow enters through the left line $x = y$ and leaves through the right line $x = 2y$. For positive $y$ we have $y \le 2y$, so the order is right. The region is $\{1 \le y \le 3,\ y \le x \le 2y\}$.

---

:: id=type-i-ii-regions-12 kp=type-i-ii-regions d=2 section=type-i-ii-regions-sec2
? A region is bounded by the lines $y = 0$ and $y = 1$, on the left by the curve $x = y^2$ and on the right by the line $x = y$. Fill in its description as a type II region.

**Template:** $D = \big\{(x, y) : \blank{0} \le y \le \blank{1},\ \blank{y^2} \le x \le \blank{y}\big\}$

**Solution:**
**Step:** A type II region has the form $\{c \le y \le d,\ g(y) \le x \le f(y)\}$. The horizontal lines give $0 \le y \le 1$.

**Step:** The curves are already functions of $y$. To decide which is on the left, test $y = \tfrac12$: the parabola gives $x = \tfrac14$ and the line gives $x = \tfrac12$. So the parabola is on the left.

**Step:** A horizontal arrow enters through $x = y^2$ and leaves through $x = y$.

**Step:** The region is $\{0 \le y \le 1,\ y^2 \le x \le y\}$.

---

:: id=type-i-ii-regions-13 kp=type-i-ii-regions d=2 section=type-i-ii-regions-sec2
? A region is bounded by the $y$-axis, the line $y = 9$ and the right half of the parabola $y = x^2$. Fill in its description as a type II region.

**Template:** $D = \big\{(x, y) : \blank{0} \le y \le \blank{9},\ \blank{0} \le x \le \blank{\sqrt{y}}\big\}$

**Solution:**
**Step:** A type II region needs every curve written as $x = \dots$. The $y$-axis is $x = 0$. The parabola $y = x^2$ gives $x = \pm\sqrt{y}$.

**Step:** The region uses the right half, where $x \ge 0$, so we keep $x = \sqrt{y}$.

**Step:** The region starts at the origin, where the parabola meets the $y$-axis, and ends at the line $y = 9$. So $0 \le y \le 9$.

**Step:** A horizontal arrow enters at the $y$-axis, $x = 0$, and leaves through the parabola $x = \sqrt{y}$. The region is $\{0 \le y \le 9,\ 0 \le x \le \sqrt{y}\}$.

---

:: id=type-i-ii-regions-14 kp=type-i-ii-regions d=3 section=type-i-ii-regions-sec2
? The finite region between the line $y = 4x$ and the parabola $y = x^2$ with $x \ge 0$. Fill in its description as a type II region.

**Template:** $D = \big\{(x, y) : \blank{0} \le y \le \blank{16},\ \blank{y/4} \le x \le \blank{\sqrt{y}}\big\}$

**Solution:**
**Step:** For a type II description every curve must be written as $x = \dots$. The line $y = 4x$ gives $x = \dfrac{y}{4}$. The parabola $y = x^2$ with $x \ge 0$ gives $x = \sqrt{y}$.

**Step:** No horizontal lines are given, so find where the curves meet. Set $x^2 = 4x$, so $x(x - 4) = 0$. The curves meet at $x = 0$ and $x = 4$, that is at the points $(0, 0)$ and $(4, 16)$. So $0 \le y \le 16$.

**Step:** To see which curve is on the left, test $y = 4$: the line gives $x = 1$ and the parabola gives $x = 2$. So the line is on the left.

**Step:** A horizontal arrow enters through $x = \dfrac{y}{4}$ and leaves through $x = \sqrt{y}$. The region is $\{0 \le y \le 16,\ \tfrac{y}{4} \le x \le \sqrt{y}\}$.

---

:: id=type-i-ii-regions-15 kp=type-i-ii-regions d=3 section=type-i-ii-regions-sec2
? The finite region between the parabola $x = y^2$ and the line $x = y + 2$. Fill in its description as a type II region.

**Template:** $D = \big\{(x, y) : \blank{-1} \le y \le \blank{2},\ \blank{y^2} \le x \le \blank{y+2}\big\}$

**Solution:**
**Step:** Both curves are already functions of $y$, so the work is in the limits. They meet where $y^2 = y + 2$.

**Step:** Rearranging gives $y^2 - y - 2 = 0$, so $(y - 2)(y + 1) = 0$. The curves meet at $y = -1$ and $y = 2$, which gives $-1 \le y \le 2$.

**Step:** To see which curve is on the left, test $y = 0$: the parabola gives $x = 0$ and the line gives $x = 2$. So the parabola is on the left on the whole interval.

**Step:** A horizontal arrow enters through $x = y^2$ and leaves through $x = y + 2$. The region is $\{-1 \le y \le 2,\ y^2 \le x \le y + 2\}$.

---

:: id=type-i-ii-regions-16 kp=type-i-ii-regions d=4 section=type-i-ii-regions-sec2
? The region inside the circle $x^2 + y^2 = 4$ and to the right of the line $x = 1$. Fill in its description as a type II region.

**Template:** $D = \big\{(x, y) : \blank{-\sqrt{3}} \le y \le \blank{\sqrt{3}},\ \blank{1} \le x \le \blank{\sqrt{4-y^2}}\big\}$

**Solution:**
**Step:** A type II description needs every curve as $x = \dots$. Solving $x^2 + y^2 = 4$ for $x$ gives $x = \pm\sqrt{4 - y^2}$. The region lies to the right of $x = 1$, so it uses the right half, $x = \sqrt{4 - y^2}$.

**Step:** Find where the line meets the circle. Put $x = 1$ into the circle: $1 + y^2 = 4$, so $y^2 = 3$ and $y = \pm\sqrt3$. These are the lowest and highest points of the region, so $-\sqrt3 \le y \le \sqrt3$.

**Step:** A horizontal arrow enters through the line $x = 1$ and leaves through the right side of the circle. Check at $y = 0$: it runs from $1$ to $\sqrt4 = 2$, which is inside the circle. So $g(y) = 1$ and $f(y) = \sqrt{4 - y^2}$.

**Step:** The region is $\big\{-\sqrt3 \le y \le \sqrt3,\ 1 \le x \le \sqrt{4 - y^2}\big\}$.

---

:: id=type-i-ii-regions-17 kp=type-i-ii-regions d=2 section=type-i-ii-regions-sec3
? Which statements are true about the finite region between the parabola $y = x^2$ and the line $y = 9$?

I. It is a type I region.

II. It is a type II region.

III. It is neither type I nor type II.

1. I only
2. II only
3. III only
4. I and II only
5. II and III only

**Correct:** 4

**Solution:**
**Step:** The parabola meets the line $y = 9$ at $x = -3$ and $x = 3$, so the region is a bowl shape with its bottom at the origin.

**Step:** Vertical test. A vertical line at $x$ between $-3$ and $3$ enters through the parabola and leaves through $y = 9$, in one piece. So it is type I: $\{-3 \le x \le 3,\ x^2 \le y \le 9\}$.

**Step:** Horizontal test. A horizontal line at height $y$ between $0$ and $9$ enters through the left half of the parabola, $x = -\sqrt{y}$, and leaves through the right half, $x = \sqrt{y}$, in one piece. So it is type II: $\{0 \le y \le 9,\ -\sqrt{y} \le x \le \sqrt{y}\}$.

**Step:** The region passes both tests, so statements I and II are true and III is false.

---

:: id=type-i-ii-regions-18 kp=type-i-ii-regions d=1 section=type-i-ii-regions-sec3
? Which statements are true about the triangle with corners $(0, 0)$, $(3, 0)$ and $(0, 6)$?

I. It is a type I region.

II. It is a type II region.

III. It is neither type I nor type II.

1. II only
2. I and II only
3. III only
4. I only
5. II and III only

**Correct:** 2

**Solution:**
**Step:** The slanted side runs from $(3, 0)$ to $(0, 6)$, so its equation is $y = 6 - 2x$, or $x = 3 - \dfrac{y}{2}$.

**Step:** Vertical test. A vertical line at $x$ between $0$ and $3$ enters at the $x$-axis and leaves through the slanted side, in one piece. So it is type I: $\{0 \le x \le 3,\ 0 \le y \le 6 - 2x\}$.

**Step:** Horizontal test. A horizontal line at height $y$ between $0$ and $6$ enters at the $y$-axis and leaves through the slanted side, in one piece. So it is type II: $\{0 \le y \le 6,\ 0 \le x \le 3 - \tfrac{y}{2}\}$.

**Step:** The triangle is both, so I and II are true.

---

:: id=type-i-ii-regions-19 kp=type-i-ii-regions d=2 section=type-i-ii-regions-sec3
? Which statements are true about the region inside the square $|x| \le 4,\ |y| \le 4$ and outside the square $|x| \le 2,\ |y| \le 2$?

I. It is a type I region.

II. It is a type II region.

III. It is neither type I nor type II.

1. I only
2. II only
3. I and II only
4. II and III only
5. III only

**Correct:** 5

**Solution:**
**Step:** The region is a square frame: a big square with a square hole cut out of its middle.

**Step:** Vertical test. The $y$-axis meets the frame in two pieces, $-4 \le y \le -2$ and $2 \le y \le 4$, with the hole between them. So it is not type I.

**Step:** Horizontal test. The $x$-axis meets the frame in two pieces, $-4 \le x \le -2$ and $2 \le x \le 4$. So it is not type II.

**Step:** The frame fails both tests, so only statement III is true.

---

:: id=type-i-ii-regions-20 kp=type-i-ii-regions d=3 section=type-i-ii-regions-sec3
? Which statements are true about the region between the parabolas $y = x^2$ and $y = x^2 + 1$ for $-2 \le x \le 2$?

I. It is a type I region.

II. It is a type II region.

III. It is neither type I nor type II.

1. I only
2. II only
3. III only
4. I and II only
5. I and III only

**Correct:** 1

**Solution:**
**Step:** The region is a curved band one unit tall. Its upper edge is the lower edge moved up by $1$.

**Step:** Vertical test. A vertical line at $x$ between $-2$ and $2$ enters through $y = x^2$ and leaves through $y = x^2 + 1$, in one piece. So the band is type I: $\{-2 \le x \le 2,\ x^2 \le y \le x^2 + 1\}$.

**Step:** Horizontal test. Take the line $y = 3$. It is inside the band where $x^2 \le 3 \le x^2 + 1$, that is where $2 \le x^2 \le 3$. This gives $\sqrt2 \le |x| \le \sqrt3$, which is two separate pieces, one on each side of the $y$-axis. So the band is not type II.

**Step:** The band is type I and not type II. Only statement I is true.

---

:: id=type-i-ii-regions-21 kp=type-i-ii-regions d=3 section=type-i-ii-regions-sec3
? Which statements are true about the region between the parabolas $x = y^2$ and $x = y^2 + 1$ for $-2 \le y \le 2$?

I. It is a type I region.

II. It is a type II region.

III. It is neither type I nor type II.

1. I only
2. II only
3. III only
4. I and II only
5. I and III only

**Correct:** 2

**Solution:**
**Step:** The region is a band one unit wide, opening to the right. Its right edge is the left edge moved right by $1$.

**Step:** Horizontal test. A horizontal line at height $y$ between $-2$ and $2$ enters through $x = y^2$ and leaves through $x = y^2 + 1$, in one piece. So the band is type II: $\{-2 \le y \le 2,\ y^2 \le x \le y^2 + 1\}$.

**Step:** Vertical test. Take the line $x = 3$. It is inside the band where $y^2 \le 3 \le y^2 + 1$, that is where $2 \le y^2 \le 3$. This gives $\sqrt2 \le |y| \le \sqrt3$, two separate pieces, one above and one below the $x$-axis. So the band is not type I.

**Step:** The band is type II and not type I. Only statement II is true.

---

:: id=type-i-ii-regions-22 kp=type-i-ii-regions d=3 section=type-i-ii-regions-sec3
? Which statements are true about the finite region between the circles $x^2 + y^2 = 9$ and $x^2 + (y - 1)^2 = 1$?

I. It is a type I region.

II. It is a type II region.

III. It is neither type I nor type II.

1. II only
2. I and II only
3. III only
4. I only
5. II and III only

**Correct:** 3

**Solution:**
**Step:** The big circle has centre $(0, 0)$ and radius $3$. The small circle has centre $(0, 1)$ and radius $1$, so it covers $0 \le y \le 2$ on the $y$-axis and sits fully inside the big circle. The region is the big disc with a hole.

**Step:** Vertical test. The $y$-axis meets the region in two pieces, $-3 \le y \le 0$ and $2 \le y \le 3$, with the hole between them. So it is not type I.

**Step:** Horizontal test. Take the line $y = 1$. It meets the big circle at $x = \pm\sqrt8$ and the hole at $x = \pm 1$, so it meets the region in $-\sqrt8 \le x \le -1$ and $1 \le x \le \sqrt8$, two pieces. So it is not type II.

**Step:** It fails both tests, so only statement III is true.

---

:: id=type-i-ii-regions-23 kp=type-i-ii-regions d=4 section=type-i-ii-regions-sec3
? Which statements are true about the region between the circles $x^2 + y^2 = 1$ and $x^2 + y^2 = 9$ that lies in $x \ge 0$?

I. It is a type I region.

II. It is a type II region.

III. It is neither type I nor type II.

1. I only
2. II only
3. III only
4. I and II only
5. I and III only

**Correct:** 2

**Solution:**
**Step:** The region is the right half of a ring, shaped like a thick letter C opening to the left.

**Step:** Vertical test. Take the line $x = \tfrac12$. The small circle covers $|y| \le \sqrt{1 - \tfrac14} = \tfrac{\sqrt3}{2}$ there, and the big circle covers $|y| \le \sqrt{9 - \tfrac14}$. So the line meets the region in two pieces, one above the hole and one below it. The region is not type I.

**Step:** Horizontal test. A horizontal line at height $y$ with $|y| \le 1$ starts at the small circle, $x = \sqrt{1 - y^2}$, and ends at the big one, $x = \sqrt{9 - y^2}$. A line with $1 < |y| \le 3$ misses the small circle, so it starts at the $y$-axis, $x = 0$. Either way it is one piece.

**Step:** So the region is type II. Its left edge $g(y)$ is $\sqrt{1 - y^2}$ for $|y| \le 1$ and $0$ for larger $|y|$, which is continuous because both pieces are $0$ at $|y| = 1$. Only statement II is true.

---

:: id=type-i-ii-regions-24 kp=type-i-ii-regions d=3 section=type-i-ii-regions-sec3
? Which statements are true about the finite region between the line $y = x$ and the parabola $y = x^2$?

I. It is a type I region.

II. It is a type II region.

III. It is neither type I nor type II.

1. I only
2. II only
3. I and II only
4. III only
5. II and III only

**Correct:** 3

**Solution:**
**Step:** The curves meet where $x^2 = x$, at $x = 0$ and $x = 1$, so the corners are $(0, 0)$ and $(1, 1)$. Between them the line is above the parabola, since at $x = \tfrac12$ the line gives $\tfrac12$ and the parabola gives $\tfrac14$.

**Step:** Vertical test. A vertical line at $x$ between $0$ and $1$ enters through the parabola and leaves through the line, in one piece. So it is type I: $\{0 \le x \le 1,\ x^2 \le y \le x\}$.

**Step:** Horizontal test. A horizontal line at height $y$ between $0$ and $1$ enters through the line $x = y$ and leaves through the parabola $x = \sqrt{y}$, in one piece. So it is type II: $\{0 \le y \le 1,\ y \le x \le \sqrt{y}\}$.

**Step:** The region is both, so I and II are true.

---

:: id=type-i-ii-regions-25 kp=type-i-ii-regions d=4 section=type-i-ii-regions-sec3
? Which statements are true about the region between the parabolas $y = 1 - x^2$ and $y = 3 - x^2$ for $-1 \le x \le 1$?

I. It is a type I region.

II. It is a type II region.

III. It is neither type I nor type II.

1. I only
2. II only
3. III only
4. I and II only
5. II and III only

**Correct:** 1

**Solution:**
**Step:** The region is a band two units tall that bends like an upside-down bowl: its upper edge is its lower edge moved up by $2$.

**Step:** Vertical test. A vertical line at $x$ between $-1$ and $1$ enters through $y = 1 - x^2$ and leaves through $y = 3 - x^2$, in one piece. So the band is type I: $\{-1 \le x \le 1,\ 1 - x^2 \le y \le 3 - x^2\}$.

**Step:** Horizontal test. Take the line $y = 0.5$. It is inside the band where $1 - x^2 \le 0.5 \le 3 - x^2$. The first inequality needs $x^2 \ge 0.5$, and on $-1 \le x \le 1$ the second one always holds. So the line meets the band where $\tfrac{1}{\sqrt2} \le |x| \le 1$: two separate pieces, one on each side of the $y$-axis. The band is not type II.

**Step:** The band is type I and not type II. Only statement I is true.

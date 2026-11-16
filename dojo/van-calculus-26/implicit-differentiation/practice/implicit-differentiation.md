:: id=implicit-differentiation-01 kp=implicit-differentiation d=1 section=implicit-differentiation-sec1
? Find the slope of the tangent to the circle $x^2 + y^2 = 169$ at the point $(5, 12)$.

**Answer:** -\frac{5}{12}

**Solution:**
**Step:** Differentiate both sides with respect to $x$. The term $y^2$ is a function of a function, so the Chain Rule gives $2yy'$: $2x + 2yy' = 0$.
**Step:** Solve for $y'$: $y' = -\frac{x}{y}$.
**Step:** At $(5, 12)$ the slope is $-\frac{5}{12}$. The radius to that point has slope $\frac{12}{5}$, and the tangent is perpendicular to it, as expected for a circle.

---

:: id=implicit-differentiation-02 kp=implicit-differentiation d=2 section=implicit-differentiation-sec1
? **From Stewart §2.6 #5.** Find $\dfrac{dy}{dx}$ by implicit differentiation: $x^2 - 4xy + y^2 = 4$.

**Answer:** \frac{x-2y}{2x-y}

**Solution:**
**Step:** Differentiate both sides. The middle term is a product, so $\frac{d}{dx}(4xy) = 4y + 4xy'$: this gives $2x - 4y - 4xy' + 2yy' = 0$.
**Step:** Collect the $y'$ terms on one side: $y'(2y - 4x) = 4y - 2x$.
**Step:** Divide, and cancel the common factor $2$: $y' = \frac{2y - x}{y - 2x}$, which is the same as $\frac{x - 2y}{2x - y}$.

---

:: id=implicit-differentiation-03 kp=implicit-differentiation d=2 section=implicit-differentiation-sec1
? **From Stewart §2.6 #6.** Find $\dfrac{dy}{dx}$ by implicit differentiation: $2x^2 + xy - y^2 = 2$.

**Answer:** \frac{4x+y}{2y-x}

**Solution:**
**Step:** Differentiate both sides, using the Product Rule on $xy$ and the Chain Rule on $y^2$: $4x + y + xy' - 2yy' = 0$.
**Step:** Collect the $y'$ terms: $y'(x - 2y) = -(4x + y)$.
**Step:** Divide: $y' = -\frac{4x + y}{x - 2y} = \frac{4x + y}{2y - x}$.

---

:: id=implicit-differentiation-04 kp=implicit-differentiation d=3 section=implicit-differentiation-sec1
? **From Stewart §2.6 #7.** Find $\dfrac{dy}{dx}$ by implicit differentiation: $x^4 + x^2y^2 + y^3 = 5$.

**Answer:** -\frac{4x^3+2xy^2}{2x^2y+3y^2}

**Solution:**
**Step:** Differentiate term by term. The first term gives $4x^3$.
**Step:** The middle term is a product of $x^2$ and $y^2$: $\frac{d}{dx}(x^2y^2) = 2xy^2 + x^2\cdot 2yy'$. The last term gives $3y^2y'$.
**Step:** So $4x^3 + 2xy^2 + 2x^2yy' + 3y^2y' = 0$. Collect: $y'(2x^2y + 3y^2) = -(4x^3 + 2xy^2)$.
**Step:** Divide: $y' = -\frac{4x^3 + 2xy^2}{2x^2y + 3y^2}$.

---

:: id=implicit-differentiation-05 kp=implicit-differentiation d=3 section=implicit-differentiation-sec1
? **From Stewart §2.6 #8.** Find $\dfrac{dy}{dx}$ by implicit differentiation: $x^3 - xy^2 + y^3 = 1$.

**Answer:** \frac{y^2-3x^2}{3y^2-2xy}

**Solution:**
**Step:** Differentiate term by term. $x^3$ gives $3x^2$, and $y^3$ gives $3y^2y'$.
**Step:** The middle term is a product: $\frac{d}{dx}(xy^2) = y^2 + x\cdot 2yy'$. So $3x^2 - y^2 - 2xyy' + 3y^2y' = 0$.
**Step:** Collect the $y'$ terms: $y'(3y^2 - 2xy) = y^2 - 3x^2$.
**Step:** Divide: $y' = \frac{y^2 - 3x^2}{3y^2 - 2xy}$.

---

:: id=implicit-differentiation-06 kp=implicit-differentiation d=3 section=implicit-differentiation-sec2
? **From Stewart §2.6 #11.** Find $\dfrac{dy}{dx}$ by implicit differentiation: $y\cos x = x^2 + y^2$.

**Answer:** \frac{2x+y\sin x}{\cos x-2y}

**Solution:**
**Step:** The left side is a product of $y$ and $\cos x$: its derivative is $y'\cos x - y\sin x$.
**Step:** The right side gives $2x + 2yy'$. So $y'\cos x - y\sin x = 2x + 2yy'$.
**Step:** Collect the $y'$ terms on the left: $y'(\cos x - 2y) = 2x + y\sin x$.
**Step:** Divide by the bracket: $y' = \frac{2x + y\sin x}{\cos x - 2y}$. As usual, the slope depends on both $x$ and $y$.

---

:: id=implicit-differentiation-07 kp=implicit-differentiation d=3 section=implicit-differentiation-sec2
? **From Stewart §2.6 #18.** Find $\dfrac{dy}{dx}$ by implicit differentiation: $x\sin y + y\sin x = 1$.

**Answer:** -\frac{\sin y+y\cos x}{x\cos y+\sin x}

**Solution:**
**Step:** Both terms on the left are products, so each needs the Product Rule.
**Step:** $\frac{d}{dx}(x\sin y) = \sin y + x\cos y\;y'$, with the Chain Rule on $\sin y$. And $\frac{d}{dx}(y\sin x) = y'\sin x + y\cos x$.
**Step:** So $\sin y + x\cos y\;y' + y'\sin x + y\cos x = 0$. Collect: $y'(x\cos y + \sin x) = -(\sin y + y\cos x)$.
**Step:** Divide: $y' = -\frac{\sin y + y\cos x}{x\cos y + \sin x}$.

---

:: id=implicit-differentiation-08 kp=implicit-differentiation d=4 section=implicit-differentiation-sec1
? **From Stewart §2.6 #21.** If $f(x) + x^2[f(x)]^3 = 10$ and $f(1) = 2$, find $f'(1)$.

**Answer:** -\frac{16}{13}

**Solution:**
**Step:** Here $f(x)$ plays the role of $y$. Differentiate both sides; the second term is a product of $x^2$ and $[f(x)]^3$.
**Step:** $f'(x) + 2x[f(x)]^3 + x^2\cdot 3[f(x)]^2f'(x) = 0$.
**Step:** Substitute $x = 1$ and $f(1) = 2$: $f'(1) + 2\cdot 8 + 3\cdot 4\cdot f'(1) = 0$, that is $13f'(1) + 16 = 0$.
**Step:** So $f'(1) = -\frac{16}{13}$. Substituting numbers before solving is fine, and often quicker.

---

:: id=implicit-differentiation-09 kp=implicit-differentiation d=4 section=implicit-differentiation-sec2
? **From Stewart §2.6 #22.** If $g(x) + x\sin g(x) = x^2$, find $g'(0)$.

**Answer:** 0

**Solution:**
**Step:** First find $g(0)$: at $x = 0$ the equation reads $g(0) + 0 = 0$, so $g(0) = 0$.
**Step:** Differentiate both sides. The product $x\sin g(x)$ gives $\sin g(x) + x\cos g(x)\,g'(x)$: $g'(x) + \sin g(x) + x\cos g(x)\,g'(x) = 2x$.
**Step:** Substitute $x = 0$ and $g(0) = 0$: $g'(0) + \sin 0 + 0 = 0$.
**Step:** So $g'(0) = 0$: the curve $y = g(x)$ has a horizontal tangent at the origin.

---

:: id=implicit-differentiation-10 kp=implicit-differentiation d=4 section=implicit-differentiation-sec2
? **From Stewart §2.6 #12.** Find $\dfrac{dy}{dx}$ by implicit differentiation: $\cos(xy) = 1 + \sin y$.

**Answer:** -\frac{y\sin(xy)}{x\sin(xy)+\cos y}

**Solution:**
**Step:** The left side is a cosine of the inner function $xy$, whose derivative needs the Product Rule: $\frac{d}{dx}\cos(xy) = -\sin(xy)\,(y + xy')$.
**Step:** The right side gives $\cos y\;y'$. So $-y\sin(xy) - x\sin(xy)\,y' = \cos y\;y'$.
**Step:** Collect the $y'$ terms on the right: $-y\sin(xy) = y'\big(\cos y + x\sin(xy)\big)$.
**Step:** Divide: $y' = -\frac{y\sin(xy)}{x\sin(xy) + \cos y}$.

---

:: id=implicit-differentiation-11 kp=implicit-differentiation d=4 section=implicit-differentiation-sec2
? **From Stewart §2.6 #13.** Find $\dfrac{dy}{dx}$ by implicit differentiation: $\sqrt{x + y} = x^4 + y^4$.

**Answer:** \frac{8x^3\sqrt{x+y}-1}{1-8y^3\sqrt{x+y}}

**Solution:**
**Step:** The left side is a root of $x + y$, so the Chain Rule gives $\frac{1 + y'}{2\sqrt{x + y}}$. The right side gives $4x^3 + 4y^3y'$.
**Step:** Clear the fraction by multiplying both sides by $2\sqrt{x + y}$: $1 + y' = 8x^3\sqrt{x + y} + 8y^3\sqrt{x + y}\;y'$.
**Step:** Collect the $y'$ terms: $y'\left(1 - 8y^3\sqrt{x + y}\right) = 8x^3\sqrt{x + y} - 1$.
**Step:** Divide: $y' = \frac{8x^3\sqrt{x + y} - 1}{1 - 8y^3\sqrt{x + y}}$.

---

:: id=implicit-differentiation-12 kp=implicit-differentiation d=4 section=implicit-differentiation-sec1
? **From Stewart §2.6 #23.** Regard $y$ as the independent variable and $x$ as the dependent variable, and find $\dfrac{dx}{dy}$: $x^4y^2 - x^3y + 2xy^3 = 0$.

**Answer:** \frac{x^3-2x^4y-6xy^2}{4x^3y^2-3x^2y+2y^3}

**Solution:**
**Step:** The roles swap: now differentiate with respect to $y$, and every term in $x$ gets a factor $x' = \frac{dx}{dy}$.
**Step:** Each term is a product. $\frac{d}{dy}(x^4y^2) = 4x^3x'y^2 + 2x^4y$, $\frac{d}{dy}(x^3y) = 3x^2x'y + x^3$, $\frac{d}{dy}(2xy^3) = 2x'y^3 + 6xy^2$.
**Step:** So $4x^3y^2x' + 2x^4y - 3x^2yx' - x^3 + 2y^3x' + 6xy^2 = 0$. Collect: $x'(4x^3y^2 - 3x^2y + 2y^3) = x^3 - 2x^4y - 6xy^2$.
**Step:** Divide: $\frac{dx}{dy} = \frac{x^3 - 2x^4y - 6xy^2}{4x^3y^2 - 3x^2y + 2y^3}$.

---

:: id=implicit-differentiation-13 kp=implicit-differentiation d=5 section=implicit-differentiation-sec2
? **From Stewart §2.6 #15.** Find $\dfrac{dy}{dx}$ by implicit differentiation: $\tan\dfrac{x}{y} = x + y$.

**Answer:** \frac{y\sec^2\left(\frac{x}{y}\right)-y^2}{x\sec^2\left(\frac{x}{y}\right)+y^2}

**Solution:**
**Step:** The left side is a tangent of the inner function $\frac xy$. By the Quotient Rule, $\frac{d}{dx}\frac xy = \frac{y - xy'}{y^2}$.
**Step:** So the derivative of the left side is $\sec^2\!\left(\frac xy\right)\cdot\frac{y - xy'}{y^2}$, and the right side gives $1 + y'$.
**Step:** Write $S = \sec^2\!\left(\frac xy\right)$ and multiply both sides by $y^2$: $S(y - xy') = y^2 + y^2y'$.
**Step:** Collect the $y'$ terms: $Sy - y^2 = y'(Sx + y^2)$.
**Step:** Divide and put $S$ back: $y' = \frac{y\sec^2(x/y) - y^2}{x\sec^2(x/y) + y^2}$.

:: id=trig-derivatives-01 kp=trig-derivatives d=1 section=trig-derivatives-sec1
? **From Stewart §2.4 #4.** Differentiate $f(x) = 2\sec x - \csc x$.

**Answer:** 2\sec x\tan x+\csc x\cot x

**Solution:**
**Step:** Differentiate term by term with the table: $(\sec x)' = \sec x\tan x$ and $(\csc x)' = -\csc x\cot x$.
**Step:** The first term gives $2\sec x\tan x$. The second, with its minus sign, gives $-(-\csc x\cot x) = +\csc x\cot x$.
**Step:** So $f'(x) = 2\sec x\tan x + \csc x\cot x$. The two minus signs cancel; keeping track of them is the main task here.

---

:: id=trig-derivatives-02 kp=trig-derivatives d=2 section=trig-derivatives-sec1
? **From Stewart §2.4 #6.** Differentiate $g(t) = 4\sec t + \tan t$.

**Answer:** 4\sec t\tan t+\sec^2t

**Solution:**
**Step:** Use the sum and constant-multiple rules with the table of trigonometric derivatives.
**Step:** $(4\sec t)' = 4\sec t\tan t$ and $(\tan t)' = \sec^2 t$.
**Step:** So $g'(t) = 4\sec t\tan t + \sec^2 t$, which can be factored as $\sec t(4\tan t + \sec t)$.

---

:: id=trig-derivatives-03 kp=trig-derivatives d=2 section=trig-derivatives-sec1
? **From Stewart §2.4 #2.** Differentiate $f(x) = x\cos x + 2\tan x$.

**Answer:** \cos x-x\sin x+2\sec^2x

**Solution:**
**Step:** The first term is a product: by the Product Rule, $(x\cos x)' = 1 \cdot \cos x + x \cdot (-\sin x) = \cos x - x\sin x$.
**Step:** The second term is a constant multiple of $\tan x$: $(2\tan x)' = 2\sec^2 x$.
**Step:** Add: $f'(x) = \cos x - x\sin x + 2\sec^2 x$.

---

:: id=trig-derivatives-04 kp=trig-derivatives d=3 section=trig-derivatives-sec2
? **From Stewart §2.4 #5.** Differentiate $y = \sec\theta\tan\theta$.

**Answer:** \sec\theta\tan^2\theta+\sec^3\theta

**Solution:**
**Step:** A product of two trigonometric functions: use the Product Rule, $(fg)' = f'g + fg'$.
**Step:** $(\sec\theta)' = \sec\theta\tan\theta$ and $(\tan\theta)' = \sec^2\theta$.
**Step:** So $y' = \sec\theta\tan\theta \cdot \tan\theta + \sec\theta \cdot \sec^2\theta = \sec\theta\tan^2\theta + \sec^3\theta$.
**Step:** Using $\tan^2\theta = \sec^2\theta - 1$ this also equals $2\sec^3\theta - \sec\theta$; both forms are correct.

---

:: id=trig-derivatives-05 kp=trig-derivatives d=3 section=trig-derivatives-sec2
? **From Stewart §2.4 #8.** Differentiate $y = u(a\cos u + b\cot u)$, where $a$ and $b$ are constants.

**Answer:** a\cos u+b\cot u-au\sin u-bu\csc^2u

**Solution:**
**Step:** Product Rule with first factor $u$ (derivative $1$) and second factor $a\cos u + b\cot u$.
**Step:** The derivative of the second factor is $-a\sin u - b\csc^2 u$, using $(\cot u)' = -\csc^2 u$.
**Step:** So $y' = 1 \cdot (a\cos u + b\cot u) + u(-a\sin u - b\csc^2 u)$.
**Step:** Expanded: $y' = a\cos u + b\cot u - au\sin u - bu\csc^2 u$.

---

:: id=trig-derivatives-06 kp=trig-derivatives d=3 section=trig-derivatives-sec2
? **From Stewart §2.4 #9.** Differentiate $y = \dfrac{x}{2 - \tan x}$.

**Answer:** \frac{2-\tan x+x\sec^2x}{(2-\tan x)^2}

**Solution:**
**Step:** Quotient Rule with top $x$ (derivative $1$) and bottom $2 - \tan x$ (derivative $-\sec^2 x$).
**Step:** Numerator: $1 \cdot (2 - \tan x) - x \cdot (-\sec^2 x) = 2 - \tan x + x\sec^2 x$.
**Step:** So $y' = \frac{2 - \tan x + x\sec^2 x}{(2 - \tan x)^2}$.
**Step:** The minus sign in the rule meets the minus sign in the bottom's derivative and becomes a plus.

---

:: id=trig-derivatives-07 kp=trig-derivatives d=4 section=trig-derivatives-sec2
? **From Stewart §2.4 #12.** Differentiate $y = \dfrac{\cos x}{1 - \sin x}$ and simplify.

**Answer:** \frac{1}{1-\sin x}

**Solution:**
**Step:** Quotient Rule with top $\cos x$ (derivative $-\sin x$) and bottom $1 - \sin x$ (derivative $-\cos x$).
**Step:** Numerator: $-\sin x(1 - \sin x) - \cos x(-\cos x) = -\sin x + \sin^2 x + \cos^2 x$.
**Step:** Use $\sin^2 x + \cos^2 x = 1$: the numerator is $1 - \sin x$.
**Step:** It cancels one factor of the bottom $(1 - \sin x)^2$, so $y' = \frac{1}{1 - \sin x}$.

---

:: id=trig-derivatives-08 kp=trig-derivatives d=4 section=trig-derivatives-sec1
? **From Stewart §2.4 #31.** Let $f(x) = \dfrac{\tan x - 1}{\sec x}$. Simplify $f$ first, then find $f'(x)$.

**Answer:** \cos x+\sin x

**Solution:**
**Step:** Simplify before differentiating. Dividing by $\sec x$ is multiplying by $\cos x$: $f(x) = (\tan x - 1)\cos x = \sin x - \cos x$.
**Step:** Differentiate term by term: $(\sin x)' = \cos x$ and $(-\cos x)' = \sin x$.
**Step:** So $f'(x) = \cos x + \sin x$.
**Step:** Using the Quotient Rule directly gives the same result after simplification, but with much more algebra.

---

:: id=trig-derivatives-09 kp=trig-derivatives d=5 section=trig-derivatives-sec2
? **From Stewart §2.4 #30.** Let $f(t) = \sec t$. Find $f''\!\left(\frac{\pi}{4}\right)$.

**Answer:** 3\sqrt{2}

**Solution:**
**Step:** First derivative from the table: $f'(t) = \sec t\tan t$.
**Step:** Second derivative by the Product Rule: $f''(t) = (\sec t\tan t)\tan t + \sec t\sec^2 t = \sec t\tan^2 t + \sec^3 t$.
**Step:** At $\frac{\pi}{4}$: $\sec\frac{\pi}{4} = \sqrt2$ and $\tan\frac{\pi}{4} = 1$.
**Step:** So $f''\left(\frac{\pi}{4}\right) = \sqrt2 \cdot 1 + (\sqrt2)^3 = \sqrt2 + 2\sqrt2 = 3\sqrt2$.
**Step:** Check the size: $3\sqrt2 \approx 4.24$, positive, consistent with $\sec t$ curving upward on $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$.

---

:: id=trig-derivatives-10 kp=trig-derivatives d=4 section=trig-derivatives-sec2
? **From Stewart §2.4 #32.** Suppose $f\left(\frac{\pi}{3}\right) = 4$ and $f'\left(\frac{\pi}{3}\right) = -2$, and let $g(x) = f(x)\sin x$. Find $g'\left(\frac{\pi}{3}\right)$.

**Answer:** 2-\sqrt{3}

**Solution:**
**Step:** $g$ is a product, so $g'(x) = f'(x)\sin x + f(x)\cos x$.
**Step:** At $\frac{\pi}{3}$: $\sin\frac{\pi}{3} = \frac{\sqrt3}{2}$ and $\cos\frac{\pi}{3} = \frac12$.
**Step:** Substitute: $g'\left(\frac{\pi}{3}\right) = -2 \cdot \frac{\sqrt3}{2} + 4 \cdot \frac12 = -\sqrt3 + 2$.
**Step:** So the answer is $2 - \sqrt3 \approx 0.27$.

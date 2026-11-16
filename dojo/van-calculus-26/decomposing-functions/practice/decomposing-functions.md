:: id=decomposing-functions-01 kp=decomposing-functions d=1 section=decomposing-functions-sec1
? **From Stewart §1.3 #43.** Write $F(x) = (2x + x^2)^4$ as $f(g(x))$ with $f(x) = x^4$. Find $g(x)$.

**Answer:** 2x+x^2

**Solution:**
**Step:** To decompose, ask what you would compute first when evaluating $F$ at a number. That first computation is the inside function $g$.
**Step:** Here you would first compute $2x + x^2$ and then raise the result to the fourth power, which is $f$.
**Step:** So $g(x) = 2x + x^2$. Check: $f(g(x)) = (2x + x^2)^4 = F(x)$ ✓.

---

:: id=decomposing-functions-02 kp=decomposing-functions d=1 section=decomposing-functions-sec1
? **From Stewart §1.3 #44.** Write $F(x) = \cos^2 x$ as $f(g(x))$ with $f(x) = x^2$. Find $g(x)$.

**Answer:** \cos x

**Solution:**
**Step:** $\cos^2 x$ is shorthand for $(\cos x)^2$. Reading it as a computation: first take the cosine, then square.
**Step:** The squaring is the outside $f(x) = x^2$, so the inside is what gets squared.
**Step:** $g(x) = \cos x$. Check: $f(g(x)) = (\cos x)^2 = \cos^2 x$ ✓.

---

:: id=decomposing-functions-03 kp=decomposing-functions d=2 section=decomposing-functions-sec1
? **From Stewart §1.3 #45.** Write $F(x) = \dfrac{\sqrt[3]{x}}{1 + \sqrt[3]{x}}$ as $f(g(x))$ with $g(x) = \sqrt[3]{x}$. Find $f(x)$.

**Answer:** \frac{x}{1+x}

**Solution:**
**Step:** The inside $g(x) = \sqrt[3]{x}$ appears twice in $F$. The outside $f$ is what $F$ does with that value, wherever it appears.
**Step:** Replace each $\sqrt[3]{x}$ by a single letter, say $u$: $F$ becomes $\frac{u}{1 + u}$.
**Step:** So $f(x) = \frac{x}{1 + x}$. Check: $f(\sqrt[3]{x}) = \frac{\sqrt[3]{x}}{1 + \sqrt[3]{x}}$ ✓.

---

:: id=decomposing-functions-04 kp=decomposing-functions d=2 section=decomposing-functions-sec1
? **From Stewart §1.3 #46.** Write $F(x) = \sqrt[3]{\dfrac{x}{1 + x}}$ as $f(g(x))$ with $f(x) = \sqrt[3]{x}$. Find $g(x)$.

**Answer:** \frac{x}{1+x}

**Solution:**
**Step:** Compare with the previous exercise: the same two pieces appear, in the other order. Now the cube root is applied **last**, so it is the outside $f$.
**Step:** The inside is whatever the cube root is taken of: $g(x) = \frac{x}{1 + x}$.
**Step:** Check: $f(g(x)) = \sqrt[3]{\frac{x}{1 + x}}$ ✓. Swapping $f$ and $g$ gives a different function, because composition depends on order.

---

:: id=decomposing-functions-05 kp=decomposing-functions d=3 section=decomposing-functions-sec1
? **From Stewart §1.3 #47.** Write $u(t) = \sec(t^2)\tan(t^2)$ as $f(g(t))$ with $g(t) = t^2$. Find $f(t)$.

**Answer:** \sec t\tan t

**Solution:**
**Step:** The inside $g(t) = t^2$ appears in both factors. The outside is the rule applied to it, which you can see by replacing every $t^2$ with a single letter.
**Step:** Writing $u$ for $t^2$, the function becomes $\sec u \tan u$.
**Step:** So $f(t) = \sec t \tan t$. Check: $f(t^2) = \sec(t^2)\tan(t^2)$ ✓.
**Step:** A tempting wrong answer is $f(t) = \sec t$ alone, which forgets the second factor: $f$ must reproduce **all** of $u$.

---

:: id=decomposing-functions-06 kp=decomposing-functions d=2 section=decomposing-functions-sec1
? **From Stewart §1.3 #48.** Write $u(t) = \dfrac{\tan t}{1 + \tan t}$ as $f(g(t))$ with $g(t) = \tan t$. Find $f(t)$.

**Answer:** \frac{t}{1+t}

**Solution:**
**Step:** The inside $\tan t$ appears in the numerator and the denominator. Replace it by one letter to see the outside rule.
**Step:** With $u = \tan t$, the function is $\frac{u}{1 + u}$.
**Step:** So $f(t) = \frac{t}{1 + t}$, and $f(\tan t) = \frac{\tan t}{1 + \tan t}$ ✓.

---

:: id=decomposing-functions-07 kp=decomposing-functions d=3 section=decomposing-functions-sec2
? **From Stewart §1.3 #49.** Write $R(x) = \sqrt{\sqrt{x} - 1}$ as $f(g(h(x)))$ with $h(x) = \sqrt{x}$ and $f(x) = \sqrt{x}$. Find $g(x)$.

**Answer:** x-1

**Solution:**
**Step:** For three layers, list the computations in the order you would do them at a number: $h$ first, then $g$, then $f$.
**Step:** At $x = 16$: first $\sqrt{16} = 4$ (that is $h$), then $4 - 1 = 3$, then $\sqrt3$ (that is $f$).
**Step:** The middle computation subtracts $1$, so $g(x) = x - 1$.
**Step:** Check: $f(g(h(x))) = f(g(\sqrt x)) = f(\sqrt x - 1) = \sqrt{\sqrt x - 1}$ ✓.

---

:: id=decomposing-functions-08 kp=decomposing-functions d=3 section=decomposing-functions-sec2
? **From Stewart §1.3 #50.** Write $H(x) = \sqrt[8]{2 + \lvert x \rvert}$ as $f(g(h(x)))$ with $g(x) = 2 + x$ and $f(x) = \sqrt[8]{x}$. Find $h(x)$.

**Answer:** |x|

**Solution:**
**Step:** The innermost function $h$ is the first computation done to $x$. List the steps: something is done to $x$, then $2$ is added (that is $g$), then the eighth root is taken (that is $f$).
**Step:** Inside the root we see $2 + \lvert x \rvert$, so before adding $2$ we must have taken the absolute value.
**Step:** So $h(x) = \lvert x \rvert$, the absolute value.
**Step:** Check by composing back: $g(h(x)) = 2 + \lvert x \rvert$, and $f$ of that is $\sqrt[8]{2 + \lvert x \rvert}$ ✓. Taking $h(x) = x$ would leave the bars unexplained.

---

:: id=decomposing-functions-09 kp=decomposing-functions d=4 section=decomposing-functions-sec2
? **From Stewart §1.3 #51.** Write $S(t) = \sin^2(\cos t)$ as $f(g(h(t)))$ with $h(t) = \cos t$ and $f(t) = t^2$. Find $g(t)$.

**Answer:** \sin t

**Solution:**
**Step:** Rewrite to make the order of computation visible: $\sin^2(\cos t) = \big(\sin(\cos t)\big)^2$.
**Step:** At a number $t$: first $\cos t$ (that is $h$), then the sine of the result, then the square (that is $f$).
**Step:** The middle step takes the sine, so $g(t) = \sin t$.
**Step:** Check: $f(g(h(t))) = f(\sin(\cos t)) = \sin^2(\cos t)$ ✓. Reading $\sin^2$ as "sine of a square" would put the layers in the wrong order.

---

:: id=decomposing-functions-10 kp=decomposing-functions d=4 section=decomposing-functions-sec2
? Write $F(x) = e^{\sqrt{x^2 + 1}}$ as $f(g(h(x)))$ with $h(x) = x^2 + 1$ and $f(x) = e^x$. Find $g(x)$.

**Answer:** \sqrt{x}

**Solution:**
**Step:** List the computations from the inside out: first $x^2 + 1$ (that is $h$), then something, then $e$ raised to the result (that is $f$).
**Step:** In the exponent we see $\sqrt{x^2 + 1}$: after computing $x^2 + 1$ we take its square root.
**Step:** So the middle layer is the square root, $g(x) = \sqrt{x}$.
**Step:** Check: $f(g(h(x))) = f(\sqrt{x^2 + 1}) = e^{\sqrt{x^2 + 1}}$ ✓. This three-layer view is exactly what the chain rule will need in Chapter 3.

:: id=chains-inside-rules-01 kp=chains-inside-rules d=1 section=chains-inside-rules-sec1
? **From Stewart §2.5 #16.** Differentiate $f(t) = t\sin(\pi t)$.

**Answer:** \sin(\pi t)+\pi t\cos(\pi t)

**Solution:**
**Step:** The outer structure is a product of $u = t$ and $v = \sin(\pi t)$, so start with the Product Rule.
**Step:** The second factor is a composition: by the Chain Rule, $v' = \cos(\pi t)\cdot\pi$. And $u' = 1$.
**Step:** So $f'(t) = 1\cdot\sin(\pi t) + t\cdot\pi\cos(\pi t) = \sin(\pi t) + \pi t\cos(\pi t)$.

---

:: id=chains-inside-rules-02 kp=chains-inside-rules d=2 section=chains-inside-rules-sec2
? **From Stewart §2.5 #31.** Differentiate $y = \cos(\sec 4x)$.

**Answer:** -4\sec(4x)\tan(4x)\sin(\sec(4x))

**Solution:**
**Step:** Three layers from the outside in: $\cos$, then $\sec$, then $4x$.
**Step:** Cosine layer: $-\sin(\sec 4x)$, with the inside left alone. Secant layer: $\sec(4x)\tan(4x)$. Inner layer: $(4x)' = 4$.
**Step:** Multiply the three factors: $y' = -\sin(\sec 4x)\cdot\sec(4x)\tan(4x)\cdot 4 = -4\sec(4x)\tan(4x)\sin(\sec 4x)$.

---

:: id=chains-inside-rules-03 kp=chains-inside-rules d=2 section=chains-inside-rules-sec1
? **From Stewart §2.5 #15.** Differentiate $A(v) = v\sqrt[3]{1 + v^2}$ and write the answer as one fraction.

**Answer:** \frac{5v^2+3}{3(1+v^2)^{2/3}}

**Solution:**
**Step:** A product of $v$ and $(1 + v^2)^{1/3}$. The Chain Rule gives the second factor's derivative: $\frac13(1 + v^2)^{-2/3}\cdot 2v = \frac{2v}{3(1 + v^2)^{2/3}}$.
**Step:** Product Rule: $A'(v) = (1 + v^2)^{1/3} + v\cdot\frac{2v}{3(1 + v^2)^{2/3}}$.
**Step:** Write the first term over $3(1 + v^2)^{2/3}$: it becomes $\frac{3(1 + v^2)}{3(1 + v^2)^{2/3}}$, because $(1 + v^2)^{1/3}\cdot(1 + v^2)^{2/3} = 1 + v^2$.
**Step:** Add the numerators: $3 + 3v^2 + 2v^2 = 5v^2 + 3$, so $A'(v) = \frac{5v^2 + 3}{3(1 + v^2)^{2/3}}$.

---

:: id=chains-inside-rules-04 kp=chains-inside-rules d=3 section=chains-inside-rules-sec1
? **From Stewart §2.5 #17.** Differentiate $y = (2x - 3)^4(x^2 + x + 1)^5$ and factor the answer completely.

**Answer:** (2x-3)^3(x^2+x+1)^4(28x^2-12x-7)

**Solution:**
**Step:** A product of two powers. Each factor's derivative needs the Chain Rule: $\big[(2x - 3)^4\big]' = 4(2x - 3)^3\cdot 2 = 8(2x - 3)^3$ and $\big[(x^2 + x + 1)^5\big]' = 5(x^2 + x + 1)^4(2x + 1)$.
**Step:** Product Rule: $y' = 8(2x - 3)^3(x^2 + x + 1)^5 + 5(2x - 3)^4(x^2 + x + 1)^4(2x + 1)$.
**Step:** Both terms contain $(2x - 3)^3(x^2 + x + 1)^4$, the lower power of each base, so factor it out: what is left is $8(x^2 + x + 1) + 5(2x - 3)(2x + 1)$.
**Step:** Expand the bracket: $8x^2 + 8x + 8 + 5(4x^2 - 4x - 3) = 28x^2 - 12x - 7$.
**Step:** So $y' = (2x - 3)^3(x^2 + x + 1)^4(28x^2 - 12x - 7)$.

---

:: id=chains-inside-rules-05 kp=chains-inside-rules d=3 section=chains-inside-rules-sec1
? Differentiate $f(x) = \dfrac{x}{\sqrt{x^2 + 4}}$ and simplify.

**Answer:** \frac{4}{(x^2+4)^{3/2}}

**Solution:**
**Step:** The outer structure is a quotient, with $u = x$ and $v = \sqrt{x^2 + 4}$. The Chain Rule gives $v' = \frac{2x}{2\sqrt{x^2 + 4}} = \frac{x}{\sqrt{x^2 + 4}}$.
**Step:** Quotient Rule: $f'(x) = \frac{\sqrt{x^2 + 4} - x\cdot\frac{x}{\sqrt{x^2 + 4}}}{x^2 + 4}$.
**Step:** Multiply the top and bottom by $\sqrt{x^2 + 4}$ to clear the small fraction: the top becomes $(x^2 + 4) - x^2 = 4$.
**Step:** The bottom becomes $(x^2 + 4)\sqrt{x^2 + 4} = (x^2 + 4)^{3/2}$, so $f'(x) = \frac{4}{(x^2 + 4)^{3/2}}$.

---

:: id=chains-inside-rules-06 kp=chains-inside-rules d=3 section=chains-inside-rules-sec1
? **From Stewart §2.5 #28.** Differentiate $y = \dfrac{t^2}{\sqrt{t^3 + 1}}$ and simplify.

**Answer:** \frac{t^4+4t}{2(t^3+1)^{3/2}}

**Solution:**
**Step:** Quotient Rule with $u = t^2$, $u' = 2t$, and $v = \sqrt{t^3 + 1}$. The Chain Rule gives $v' = \frac{3t^2}{2\sqrt{t^3 + 1}}$.
**Step:** $y' = \frac{2t\sqrt{t^3 + 1} - t^2\cdot\frac{3t^2}{2\sqrt{t^3 + 1}}}{t^3 + 1}$.
**Step:** Multiply the top and bottom by $2\sqrt{t^3 + 1}$: the top becomes $4t(t^3 + 1) - 3t^4 = t^4 + 4t$.
**Step:** The bottom becomes $2(t^3 + 1)^{3/2}$, so $y' = \frac{t^4 + 4t}{2(t^3 + 1)^{3/2}}$.

---

:: id=chains-inside-rules-07 kp=chains-inside-rules d=3 section=chains-inside-rules-sec2
? **From Stewart §2.5 #33.** Differentiate $y = \sin\sqrt{1 + x^2}$.

**Answer:** \frac{x\cos\sqrt{1+x^2}}{\sqrt{1+x^2}}

**Solution:**
**Step:** Three layers from the outside in: $\sin$, then the square root, then $1 + x^2$.
**Step:** Sine layer: $\cos\sqrt{1 + x^2}$. Root layer: $\frac{1}{2\sqrt{1 + x^2}}$. Inner layer: $(1 + x^2)' = 2x$.
**Step:** Multiply: $y' = \cos\sqrt{1 + x^2}\cdot\frac{1}{2\sqrt{1 + x^2}}\cdot 2x$.
**Step:** The $2$s cancel, leaving $y' = \frac{x\cos\sqrt{1 + x^2}}{\sqrt{1 + x^2}}$.

---

:: id=chains-inside-rules-08 kp=chains-inside-rules d=4 section=chains-inside-rules-sec2
? **From Stewart §2.5 #37.** Differentiate $y = \cot^2(\sin\theta)$.

**Answer:** -2\cot(\sin\theta)\csc^2(\sin\theta)\cos\theta

**Solution:**
**Step:** Read $\cot^2(\sin\theta)$ as $\big[\cot(\sin\theta)\big]^2$. Layers from the outside in: the square, then $\cot$, then $\sin\theta$.
**Step:** Square layer: $2\cot(\sin\theta)$.
**Step:** Cotangent layer: $(\cot u)' = -\csc^2u$, giving $-\csc^2(\sin\theta)$. Inner layer: $(\sin\theta)' = \cos\theta$.
**Step:** Multiply: $y' = 2\cot(\sin\theta)\cdot\big(-\csc^2(\sin\theta)\big)\cdot\cos\theta = -2\cot(\sin\theta)\csc^2(\sin\theta)\cos\theta$.

---

:: id=chains-inside-rules-09 kp=chains-inside-rules d=4 section=chains-inside-rules-sec1
? **From Stewart §2.5 #21.** Differentiate $y = \left(\dfrac{u^3 - 1}{u^3 + 1}\right)^8$ and write the answer as one fraction.

**Answer:** \frac{48u^2(u^3-1)^7}{(u^3+1)^9}

**Solution:**
**Step:** The outer structure is a power: the whole fraction is the inner function. So $y' = 8\left(\frac{u^3 - 1}{u^3 + 1}\right)^7\cdot\left(\frac{u^3 - 1}{u^3 + 1}\right)'$.
**Step:** The inner derivative needs the Quotient Rule: $\frac{3u^2(u^3 + 1) - (u^3 - 1)3u^2}{(u^3 + 1)^2} = \frac{6u^2}{(u^3 + 1)^2}$.
**Step:** Multiply: $y' = 8\cdot\frac{(u^3 - 1)^7}{(u^3 + 1)^7}\cdot\frac{6u^2}{(u^3 + 1)^2}$.
**Step:** Combine: $y' = \frac{48u^2(u^3 - 1)^7}{(u^3 + 1)^9}$, since the powers of $u^3 + 1$ in the denominator add, $7 + 2 = 9$.

---

:: id=chains-inside-rules-10 kp=chains-inside-rules d=4 section=chains-inside-rules-sec2
? **From Stewart §2.5 #41.** Differentiate $y = \sqrt{x + \sqrt x}$.

**Answer:** \frac{1+\frac{1}{2\sqrt{x}}}{2\sqrt{x+\sqrt{x}}}

**Solution:**
**Step:** The outer layer is the big square root, with inner function $u = x + \sqrt x$. So $y' = \frac{u'}{2\sqrt u}$.
**Step:** The inner function is a sum, and its second term is itself a root: $u' = 1 + \frac{1}{2\sqrt x}$.
**Step:** Substitute: $y' = \frac{1 + \frac{1}{2\sqrt x}}{2\sqrt{x + \sqrt x}}$.
**Step:** If you like, multiply the top and bottom by $2\sqrt x$ to get the equivalent $\frac{2\sqrt x + 1}{4\sqrt x\sqrt{x + \sqrt x}}$.

---

:: id=chains-inside-rules-11 kp=chains-inside-rules d=4 section=chains-inside-rules-sec1
? **From Stewart §2.5 #57.** Find $f'(x)$ for $f(x) = x\sqrt{2 - x^2}$, as one fraction.

**Answer:** \frac{2-2x^2}{\sqrt{2-x^2}}

**Solution:**
**Step:** A product of $x$ and $\sqrt{2 - x^2}$. By the Chain Rule, $\left(\sqrt{2 - x^2}\right)' = \frac{-2x}{2\sqrt{2 - x^2}} = -\frac{x}{\sqrt{2 - x^2}}$.
**Step:** Product Rule: $f'(x) = \sqrt{2 - x^2} - \frac{x^2}{\sqrt{2 - x^2}}$.
**Step:** Over the common denominator $\sqrt{2 - x^2}$, the first term becomes $\frac{2 - x^2}{\sqrt{2 - x^2}}$.
**Step:** So $f'(x) = \frac{2 - x^2 - x^2}{\sqrt{2 - x^2}} = \frac{2 - 2x^2}{\sqrt{2 - x^2}}$. It is zero at $x = \pm1$, where the graph has horizontal tangents.

---

:: id=chains-inside-rules-12 kp=chains-inside-rules d=5 section=chains-inside-rules-sec2
? **From Stewart §2.5 #44.** Differentiate $y = \cos^4(\sin^3 x)$.

**Answer:** -12\cos^3(\sin^3x)\sin(\sin^3x)\sin^2x\cos x

**Solution:**
**Step:** Read the notation carefully: $y = \big[\cos\big((\sin x)^3\big)\big]^4$. From the outside in, the layers are: the 4th power, $\cos$, the cube, $\sin$.
**Step:** 4th-power layer: $4\cos^3(\sin^3x)$.
**Step:** Cosine layer: $-\sin(\sin^3x)$, with $\sin^3x$ still inside.
**Step:** Cube layer: $3\sin^2x$. Sine layer, the innermost: $\cos x$.
**Step:** Multiply the four factors: $y' = 4\cos^3(\sin^3x)\cdot\big(-\sin(\sin^3x)\big)\cdot 3\sin^2x\cdot\cos x = -12\cos^3(\sin^3x)\sin(\sin^3x)\sin^2x\cos x$.

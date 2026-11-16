:: id=conjugates-01 kp=limits-by-conjugates d=1 section=conjugates-sec1
? **From Stewart §1.6 #21.** Find $\lim_{h \to 0} \dfrac{\sqrt{9 + h} - 3}{h}$.

**Answer:** \frac{1}{6}

**Solution:**
**Step:** Substitution gives $\frac00$, and the top is a root minus a number, so multiply top and bottom by the conjugate $\sqrt{9 + h} + 3$.
**Step:** The top becomes $(9 + h) - 9 = h$, and the bottom $h(\sqrt{9 + h} + 3)$. Cancel $h$.
**Step:** What is left, $\frac{1}{\sqrt{9 + h} + 3}$, tends to $\frac{1}{6}$.

---

:: id=conjugates-02 kp=limits-by-conjugates d=2 section=conjugates-sec1
? **From Stewart Ch. 1 Review #35.** Find $\lim_{s \to 16} \dfrac{4 - \sqrt{s}}{s - 16}$.

**Answer:** -\frac{1}{8}

**Solution:**
**Step:** At $s = 16$ we get $\frac00$, with a root in a difference on top. Multiply by the conjugate $4 + \sqrt s$.
**Step:** The top becomes $16 - s = -(s - 16)$; the bottom becomes $(s - 16)(4 + \sqrt s)$.
**Step:** Cancel $s - 16$, keeping the minus sign: $\frac{-1}{4 + \sqrt s} \to \frac{-1}{8}$.

---

:: id=conjugates-03 kp=limits-by-conjugates d=3 section=conjugates-sec1
? **From Stewart §1.6 #27.** Find $\lim_{x \to 16} \dfrac{4 - \sqrt{x}}{16x - x^2}$.

**Answer:** \frac{1}{128}

**Solution:**
**Step:** Substitution gives $\frac{0}{256 - 256} = \frac00$. Factor the bottom first: $16x - x^2 = x(16 - x)$.
**Step:** Multiply the top by its conjugate: $(4 - \sqrt x)(4 + \sqrt x) = 16 - x$. Multiply the bottom by the same factor: $x(16 - x)(4 + \sqrt x)$.
**Step:** Cancel $16 - x$: $\frac{1}{x(4 + \sqrt x)}$.
**Step:** Substitute $x = 16$: $\frac{1}{16 \cdot 8} = \frac{1}{128}$.

---

:: id=conjugates-04 kp=limits-by-conjugates d=3 section=conjugates-sec1
? **From Stewart §1.6 #30.** Find $\lim_{x \to -4} \dfrac{\sqrt{x^2 + 9} - 5}{x + 4}$.

**Answer:** -\frac{4}{5}

**Solution:**
**Step:** At $x = -4$: $\sqrt{25} - 5 = 0$ over $0$. Multiply by the conjugate $\sqrt{x^2 + 9} + 5$.
**Step:** The top becomes $x^2 + 9 - 25 = x^2 - 16 = (x - 4)(x + 4)$.
**Step:** The bottom is now $(x + 4)(\sqrt{x^2 + 9} + 5)$, so cancel the common factor $x + 4$: $\frac{x - 4}{\sqrt{x^2 + 9} + 5}$.
**Step:** Substitute $x = -4$ into the simplified form: $\frac{-4 - 4}{\sqrt{25} + 5} = \frac{-8}{10} = -\frac45$.

---

:: id=conjugates-05 kp=limits-by-conjugates d=2 section=conjugates-sec2
? **From Stewart §1.6 #33.** Find $\lim_{x \to 0} \dfrac{x}{\sqrt{1 + 3x} - 1}$.

**Answer:** \frac{2}{3}

**Solution:**
**Step:** The root difference is in the denominator, so multiply top and bottom by its conjugate $\sqrt{1 + 3x} + 1$.
**Step:** The bottom becomes $(1 + 3x) - 1 = 3x$, and the top $x(\sqrt{1 + 3x} + 1)$.
**Step:** Cancel $x$: $\frac{\sqrt{1 + 3x} + 1}{3} \to \frac{2}{3}$.

---

:: id=conjugates-06 kp=limits-by-conjugates d=3 section=conjugates-sec1
? **From Stewart §1.6 #34.** Find $\lim_{x \to 0} \dfrac{\sqrt{3 + x} - \sqrt{3}}{x}$.

**Answer:** \frac{1}{2\sqrt{3}}

**Solution:**
**Step:** Substitution gives $\frac00$. The top is a difference of two roots; its conjugate is $\sqrt{3 + x} + \sqrt3$.
**Step:** Multiplying, the top becomes $(3 + x) - 3 = x$.
**Step:** Cancel $x$: $\frac{1}{\sqrt{3 + x} + \sqrt 3}$.
**Step:** Substitute: $\frac{1}{2\sqrt3} \approx 0.289$. It is the slope of $\sqrt x$ at $x = 3$.

---

:: id=conjugates-07 kp=limits-by-conjugates d=4 section=conjugates-sec2
? **From Stewart §1.5 #49.** Find $\lim_{x \to 1} \dfrac{x^3 - 1}{\sqrt{x} - 1}$.

**Answer:** 6

**Solution:**
**Step:** Substitution gives $\frac00$, with a root difference in the bottom. Multiply top and bottom by $\sqrt x + 1$: the bottom becomes $x - 1$.
**Step:** Factor the top to expose $x - 1$: $x^3 - 1 = (x - 1)(x^2 + x + 1)$.
**Step:** So the quotient is $\frac{(x - 1)(x^2 + x + 1)(\sqrt x + 1)}{x - 1} = (x^2 + x + 1)(\sqrt x + 1)$.
**Step:** Substitute $x = 1$: $3 \cdot 2 = 6$.

---

:: id=conjugates-08 kp=limits-by-conjugates d=4 section=conjugates-sec1
? **From Stewart Ch. 1 Review #34.** Find $\lim_{x \to 3} \dfrac{\sqrt{x + 6} - x}{x^3 - 3x^2}$.

**Answer:** -\frac{5}{54}

**Solution:**
**Step:** At $x = 3$: top $\sqrt9 - 3 = 0$, bottom $27 - 27 = 0$. Factor the bottom, $x^2(x - 3)$, and multiply by the top's conjugate $\sqrt{x + 6} + x$.
**Step:** The top becomes $(x + 6) - x^2 = -(x^2 - x - 6) = -(x - 3)(x + 2)$.
**Step:** Cancel $x - 3$: $\frac{-(x + 2)}{x^2(\sqrt{x + 6} + x)}$.
**Step:** Substitute $x = 3$: $\frac{-5}{9 \cdot 6} = -\frac{5}{54}$.

---

:: id=conjugates-09 kp=limits-by-conjugates d=5 section=conjugates-sec2
? **From Stewart §1.6 #64.** Find $\lim_{x \to 2} \dfrac{\sqrt{6 - x} - 2}{\sqrt{3 - x} - 1}$.

**Answer:** \frac{1}{2}

**Solution:**
**Step:** At $x = 2$ both top and bottom are $0$, and both are root differences. Multiply by **both** conjugates, $\sqrt{6 - x} + 2$ and $\sqrt{3 - x} + 1$.
**Step:** The top's conjugate turns it into $(6 - x) - 4 = 2 - x$. The bottom's conjugate turns it into $(3 - x) - 1 = 2 - x$.
**Step:** So the quotient equals $\frac{(2 - x)(\sqrt{3 - x} + 1)}{(2 - x)(\sqrt{6 - x} + 2)}$.
**Step:** Cancel $2 - x$: $\frac{\sqrt{3 - x} + 1}{\sqrt{6 - x} + 2}$.
**Step:** Substitute $x = 2$: $\frac{1 + 1}{2 + 2} = \frac12$.

---

:: id=conjugates-10 kp=limits-by-conjugates d=4 section=conjugates-sec1
? **From Stewart Ch. 1 Review #37.** Find $\lim_{x \to 0} \dfrac{1 - \sqrt{1 - x^2}}{x}$.

**Answer:** 0

**Solution:**
**Step:** Substitution gives $\frac{1 - 1}{0} = \frac00$. Multiply by the conjugate $1 + \sqrt{1 - x^2}$.
**Step:** The top becomes $1 - (1 - x^2) = x^2$, and the bottom becomes $x(1 + \sqrt{1 - x^2})$, left factored.
**Step:** Cancel one factor $x$ from top and bottom: $\frac{x}{1 + \sqrt{1 - x^2}}$ for $x \ne 0$.
**Step:** Substitute $x = 0$: $\frac{0}{1 + 1} = 0$. The $x^2$ on top beat the single $x$ in the bottom, so the limit is $0$.

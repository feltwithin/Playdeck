:: id=combining-fractions-01 kp=limits-by-combining-fractions d=2 section=combining-fractions-sec1
? **From Stewart §1.6 #24.** Find $\lim_{h \to 0} \dfrac{(3 + h)^{-1} - 3^{-1}}{h}$.

**Answer:** -\frac{1}{9}

**Solution:**
**Step:** Substitution gives $\frac00$. The top is a difference of reciprocals, $\frac{1}{3 + h} - \frac13$, so combine it over the common denominator $3(3 + h)$.
**Step:** $\frac{3 - (3 + h)}{3(3 + h)} = \frac{-h}{3(3 + h)}$. The factor $h$ has appeared.
**Step:** Divide by $h$ and cancel: $\frac{-1}{3(3 + h)}$, which tends to $\frac{-1}{9}$ as $h \to 0$.

---

:: id=combining-fractions-02 kp=limits-by-combining-fractions d=2 section=combining-fractions-sec1
? Find $\lim_{x \to 4} \dfrac{\frac1x - \frac14}{x - 4}$.

**Answer:** -\frac{1}{16}

**Solution:**
**Step:** Substitution gives $\frac{0}{0}$, and the top hides the factor in a difference of fractions. Combine over $4x$: $\frac1x - \frac14 = \frac{4 - x}{4x}$.
**Step:** Write $4 - x = -(x - 4)$, so the quotient is $\frac{-(x - 4)}{4x(x - 4)} = -\frac{1}{4x}$ for $x \ne 4$.
**Step:** Substitute: $-\frac{1}{16}$. The minus sign comes from the reversed factor; forgetting it gives $\frac{1}{16}$.

---

:: id=combining-fractions-03 kp=limits-by-combining-fractions d=3 section=combining-fractions-sec2
? **From Stewart §1.6 #26.** Find $\lim_{t \to 0} \left(\dfrac1t - \dfrac{1}{t^2 + t}\right)$.

**Answer:** 1

**Solution:**
**Step:** Both terms blow up as $t \to 0$, so this is $\infty - \infty$, which is undecided: combine the fractions.
**Step:** Factor the second denominator: $t^2 + t = t(t + 1)$. The common denominator is $t(t + 1)$.
**Step:** $\frac{t + 1}{t(t + 1)} - \frac{1}{t(t + 1)} = \frac{t}{t(t + 1)} = \frac{1}{t + 1}$ for $t \ne 0$.
**Step:** Substitute: $\frac{1}{0 + 1} = 1$.

---

:: id=combining-fractions-04 kp=limits-by-combining-fractions d=4 section=combining-fractions-sec2
? **From Stewart §1.6 #29.** Find $\lim_{t \to 0} \left(\dfrac{1}{t\sqrt{1 + t}} - \dfrac1t\right)$.

**Answer:** -\frac{1}{2}

**Solution:**
**Step:** This is $\infty - \infty$. Combine over $t\sqrt{1 + t}$: $\frac{1 - \sqrt{1 + t}}{t\sqrt{1 + t}}$, which is now $\frac00$.
**Step:** A root in the numerator calls for the conjugate: multiply top and bottom by $1 + \sqrt{1 + t}$. The top becomes $1 - (1 + t) = -t$.
**Step:** So the quotient is $\frac{-t}{t\sqrt{1 + t}(1 + \sqrt{1 + t})} = \frac{-1}{\sqrt{1 + t}(1 + \sqrt{1 + t})}$ for $t \ne 0$.
**Step:** Substitute $t = 0$: $\frac{-1}{1 \cdot 2} = -\frac12$. Combining and rationalising work together here.

---

:: id=combining-fractions-05 kp=limits-by-combining-fractions d=4 section=combining-fractions-sec1
? **From Stewart §1.6 #32.** Find $\lim_{h \to 0} \dfrac{\frac{1}{(x + h)^2} - \frac{1}{x^2}}{h}$, in terms of $x$.

**Answer:** -\frac{2}{x^3}

**Solution:**
**Step:** With $h$ as the variable, substitution gives $\frac00$. Combine the two fractions in the top over $x^2(x + h)^2$.
**Step:** The new numerator is $x^2 - (x + h)^2 = x^2 - x^2 - 2xh - h^2 = -h(2x + h)$.
**Step:** Divide by $h$: $\frac{-(2x + h)}{x^2(x + h)^2}$ for $h \ne 0$.
**Step:** Set $h = 0$: $\frac{-2x}{x^2 \cdot x^2} = -\frac{2}{x^3}$.
**Step:** This is the derivative of $\frac{1}{x^2} = x^{-2}$, which the power rule in Chapter 3 will give as $-2x^{-3}$ ✓.

---

:: id=combining-fractions-06 kp=limits-by-combining-fractions d=3 section=combining-fractions-sec2
? **From Stewart Ch. 1 Review #38.** Find $\lim_{x \to 1} \left(\dfrac{1}{x - 1} + \dfrac{1}{x^2 - 3x + 2}\right)$.

**Answer:** -1

**Solution:**
**Step:** Near $x = 1$ both terms blow up, so combine. Factor the second denominator: $x^2 - 3x + 2 = (x - 1)(x - 2)$.
**Step:** The common denominator is $(x - 1)(x - 2)$: $\frac{(x - 2) + 1}{(x - 1)(x - 2)} = \frac{x - 1}{(x - 1)(x - 2)}$.
**Step:** Cancel $x - 1$: $\frac{1}{x - 2}$ for $x \ne 1$.
**Step:** Substitute: $\frac{1}{1 - 2} = -1$. The two infinities have opposite signs on each side of $1$ and cancel to a finite value.

---

:: id=combining-fractions-07 kp=limits-by-combining-fractions d=1 section=combining-fractions-sec1
? Find $\lim_{h \to 0} \dfrac{\frac{1}{1 + h} - 1}{h}$.

**Answer:** -1

**Solution:**
**Step:** Substitution gives $\frac{1 - 1}{0} = \frac00$. Combine the top over $1 + h$: $\frac{1}{1 + h} - 1 = \frac{1 - (1 + h)}{1 + h} = \frac{-h}{1 + h}$.
**Step:** Divide by $h$: $\frac{-1}{1 + h}$ for $h \ne 0$.
**Step:** Set $h = 0$: the limit is $-1$, the slope of $\frac1x$ at $x = 1$.

---

:: id=combining-fractions-08 kp=limits-by-combining-fractions d=3 section=combining-fractions-sec1
? Find $\lim_{x \to -1} \dfrac{\frac{2}{x + 3} - 1}{x + 1}$.

**Answer:** -\frac{1}{2}

**Solution:**
**Step:** At $x = -1$ the top is $\frac22 - 1 = 0$ and the bottom $0$, so combine the top over $x + 3$.
**Step:** $\frac{2 - (x + 3)}{x + 3} = \frac{-1 - x}{x + 3} = \frac{-(x + 1)}{x + 3}$.
**Step:** Divide by $x + 1$ and cancel the common factor: $\frac{-1}{x + 3}$ for $x \ne -1$. The minus sign comes from $-1 - x = -(x + 1)$.
**Step:** Substitute $x = -1$ into the simplified form: $\frac{-1}{-1 + 3} = -\frac12$.

---

:: id=combining-fractions-09 kp=limits-by-combining-fractions d=4 section=combining-fractions-sec2
? Find $\lim_{x \to 2} \left(\dfrac{1}{x - 2} - \dfrac{4}{x^2 - 4}\right)$.

**Answer:** \frac{1}{4}

**Solution:**
**Step:** Both terms blow up near $2$: an $\infty - \infty$ form. Factor $x^2 - 4 = (x - 2)(x + 2)$, so the common denominator is $(x - 2)(x + 2)$.
**Step:** Combine: $\frac{(x + 2) - 4}{(x - 2)(x + 2)} = \frac{x - 2}{(x - 2)(x + 2)}$.
**Step:** Cancel $x - 2$: $\frac{1}{x + 2}$.
**Step:** Substitute: $\frac14$. Subtracting the limits separately ("$\infty - \infty = 0$") would be wrong.

---

:: id=combining-fractions-10 kp=limits-by-combining-fractions d=5 section=combining-fractions-sec1
? Find $\lim_{x \to 0} \dfrac{\frac{1}{x + 4} - \frac{1}{4 - x}}{x}$.

**Answer:** -\frac{1}{8}

**Solution:**
**Step:** Substitution gives $\frac{\frac14 - \frac14}{0} = \frac00$. Combine the two fractions in the top over $(x + 4)(4 - x)$.
**Step:** The new numerator is $(4 - x) - (x + 4) = -2x$, so the top is $\frac{-2x}{(x + 4)(4 - x)}$.
**Step:** Divide by $x$ and cancel: $\frac{-2}{(x + 4)(4 - x)}$ for $x \ne 0$.
**Step:** Substitute: $\frac{-2}{4 \cdot 4} = -\frac{2}{16} = -\frac18$.
**Step:** Check numerically: at $x = 0.01$ the original is $\frac{0.24938 - 0.25063}{0.01} \approx -0.125$ ✓.

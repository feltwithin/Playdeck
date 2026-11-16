:: id=difference-quotient-01 kp=difference-quotient d=2 section=difference-quotient-sec1
? **From Stewart §1.1 #27.** Let $f(x) = 4 + 3x - x^2$. Evaluate and simplify $\dfrac{f(3 + h) - f(3)}{h}$.

**Answer:** -3-h

**Solution:**
**Step:** A difference quotient $\frac{f(a + h) - f(a)}{h}$ is simplified in three moves: expand $f(a + h)$, subtract $f(a)$ so the $h$-free terms cancel, then factor out $h$ and cancel it. Here $a = 3$.
**Step:** $f(3) = 4 + 9 - 9 = 4$. Replacing $x$ by $(3 + h)$ gives $f(3 + h) = 4 + 9 + 3h - (9 + 6h + h^2) = 4 - 3h - h^2$.
**Step:** The top is $(4 - 3h - h^2) - 4 = -3h - h^2 = h(-3 - h)$. Dividing by $h$ leaves $-3 - h$.

---

:: id=difference-quotient-02 kp=difference-quotient d=3 section=difference-quotient-sec1
? **From Stewart §1.1 #28.** Let $f(x) = x^3$. Evaluate and simplify $\dfrac{f(a + h) - f(a)}{h}$.

**Answer:** 3a^2+3ah+h^2

**Solution:**
**Step:** Follow the recipe for a difference quotient: expand $f(a + h)$, subtract $f(a)$, factor out $h$, and cancel it with the denominator.
**Step:** Expand the cube with the binomial pattern $(a + h)^3 = a^3 + 3a^2h + 3ah^2 + h^3$.
**Step:** Subtract $f(a) = a^3$: the top becomes $3a^2h + 3ah^2 + h^3$. Every remaining term contains $h$, as it must.
**Step:** Factor out $h$: $h(3a^2 + 3ah + h^2)$, and cancel it with the denominator to get $3a^2 + 3ah + h^2$.
**Step:** As $h \to 0$ this tends to $3a^2$: a preview of the power rule $(x^3)' = 3x^2$ in Chapter 3.

---

:: id=difference-quotient-03 kp=difference-quotient d=3 section=difference-quotient-sec2
? **From Stewart §1.1 #29.** Let $f(x) = \dfrac{1}{x}$. Evaluate and simplify $\dfrac{f(x) - f(a)}{x - a}$.

**Answer:** -\frac{1}{ax}

**Solution:**
**Step:** This is the second form of the difference quotient, where the factor to cancel is $x - a$. With a fractional $f$, we first combine the top over a common denominator.
**Step:** The common denominator of $\frac1x$ and $\frac1a$ is $ax$: $\frac1x - \frac1a = \frac{a - x}{ax}$.
**Step:** Rewrite $a - x$ as $-(x - a)$, so the top is $\frac{-(x - a)}{ax}$.
**Step:** Dividing by $x - a$ cancels that factor, leaving $-\frac{1}{ax}$. Missing the minus sign is the usual slip; check with $a = 1$, $x = 2$: $\frac{\frac12 - 1}{1} = -\frac12$ ✓.

---

:: id=difference-quotient-04 kp=difference-quotient d=4 section=difference-quotient-sec2
? **From Stewart §1.1 #30.** Let $f(x) = \dfrac{x + 3}{x + 1}$. Evaluate and simplify $\dfrac{f(x) - f(1)}{x - 1}$.

**Answer:** -\frac{1}{x+1}

**Solution:**
**Step:** We must simplify a difference quotient of the form $\frac{f(x) - f(a)}{x - a}$ with $a = 1$. The plan: compute $f(1)$, combine $f(x) - f(1)$ into one fraction, then cancel the factor $x - 1$.
**Step:** $f(1) = \frac{1 + 3}{1 + 1} = \frac42 = 2$.
**Step:** Combine the top over the denominator $x + 1$: $f(x) - 2 = \frac{x + 3 - 2(x + 1)}{x + 1} = \frac{1 - x}{x + 1}$.
**Step:** Write $1 - x = -(x - 1)$ and divide by $x - 1$: the factor cancels and leaves $-\frac{1}{x + 1}$.
**Step:** Check with $x = 3$: $f(3) = \frac64 = \frac32$, so the quotient is $\frac{\frac32 - 2}{2} = -\frac14$, and $-\frac{1}{3 + 1} = -\frac14$ ✓.

---

:: id=difference-quotient-05 kp=difference-quotient d=1 section=difference-quotient-sec1
? Let $f(x) = 5x - 2$. Simplify $\dfrac{f(a + h) - f(a)}{h}$.

**Answer:** 5

**Solution:**
**Step:** The difference quotient measures the average rate of change. For a line we expect the answer to be its slope, the same over every interval, so this is a good first test of the recipe.
**Step:** $f(a + h) = 5(a + h) - 2 = 5a + 5h - 2$, and $f(a) = 5a - 2$. Subtracting, everything cancels except $5h$.
**Step:** $\frac{5h}{h} = 5$, the slope of the line, as expected.

---

:: id=difference-quotient-06 kp=difference-quotient d=2 section=difference-quotient-sec1
? Let $f(x) = x^2 + 2x$. Simplify $\dfrac{f(1 + h) - f(1)}{h}$.

**Answer:** 4+h

**Solution:**
**Step:** Use the three-move recipe with $a = 1$: expand $f(1 + h)$, subtract $f(1)$, then factor out and cancel $h$.
**Step:** $f(1) = 1 + 2 = 3$. And $f(1 + h) = (1 + 2h + h^2) + (2 + 2h) = 3 + 4h + h^2$.
**Step:** The top is $3 + 4h + h^2 - 3 = 4h + h^2 = h(4 + h)$, and dividing by $h$ gives $4 + h$.

---

:: id=difference-quotient-07 kp=difference-quotient d=3 section=difference-quotient-sec1
? Let $f(x) = 1 - 2x^2$. Simplify $\dfrac{f(a + h) - f(a)}{h}$.

**Answer:** -4a-2h

**Solution:**
**Step:** Simplify a difference quotient by expanding $f(a + h)$, subtracting $f(a)$ so the terms without $h$ cancel, and then cancelling the common factor $h$.
**Step:** $f(a + h) = 1 - 2(a + h)^2 = 1 - 2(a^2 + 2ah + h^2) = 1 - 2a^2 - 4ah - 2h^2$. The $-2$ multiplies **every** term of the square.
**Step:** Subtract $f(a) = 1 - 2a^2$: the top is $-4ah - 2h^2 = h(-4a - 2h)$.
**Step:** Cancel $h$ to get $-4a - 2h$. Distributing the $-2$ to only the first term, $-2a^2 + 4ah + h^2$, is the usual slip, and it gives the wrong sign on the $h$-terms.

---

:: id=difference-quotient-08 kp=difference-quotient d=3 section=difference-quotient-sec2
? Let $f(x) = \dfrac{3}{x}$. Simplify $\dfrac{f(x) - f(a)}{x - a}$.

**Answer:** -\frac{3}{ax}

**Solution:**
**Step:** In the form $\frac{f(x) - f(a)}{x - a}$ the factor to cancel is $x - a$. Because $f$ is a fraction, first combine the top into a single fraction.
**Step:** Over the common denominator $ax$: $\frac3x - \frac3a = \frac{3a - 3x}{ax} = \frac{3(a - x)}{ax}$.
**Step:** Write $a - x = -(x - a)$, so the top is $\frac{-3(x - a)}{ax}$.
**Step:** Dividing by $x - a$ cancels it: $-\frac{3}{ax}$. Compare with $f(x) = \frac2x$ in the lesson, which gave $-\frac{2}{ax}$: the constant on top just carries through.

---

:: id=difference-quotient-09 kp=difference-quotient d=4 section=difference-quotient-sec2
? Let $f(x) = \dfrac{1}{x^2}$. Simplify $\dfrac{f(x) - f(a)}{x - a}$.

**Answer:** -\frac{x+a}{a^2x^2}

**Solution:**
**Step:** For $\frac{f(x) - f(a)}{x - a}$ with a fractional $f$, combine the top over a common denominator, then look for the factor $x - a$ to cancel.
**Step:** $\frac{1}{x^2} - \frac{1}{a^2} = \frac{a^2 - x^2}{a^2x^2}$.
**Step:** Factor the difference of squares: $a^2 - x^2 = (a - x)(a + x) = -(x - a)(x + a)$.
**Step:** Divide by $x - a$: it cancels and leaves $-\frac{x + a}{a^2x^2}$.
**Step:** Check with $a = 1$, $x = 2$: $\frac{\frac14 - 1}{1} = -\frac34$, and $-\frac{3}{1 \cdot 4} = -\frac34$ ✓.

---

:: id=difference-quotient-10 kp=difference-quotient d=5 section=difference-quotient-sec2
? Let $f(x) = \dfrac{x}{x + 2}$. Simplify $\dfrac{f(a + h) - f(a)}{h}$.

**Answer:** \frac{2}{(a+h+2)(a+2)}

**Solution:**
**Step:** This is the $h$-form of the difference quotient with a fractional $f$. The plan: write both outputs, combine them over a common denominator, and the factor $h$ will appear on top so it can cancel.
**Step:** The outputs are $f(a + h) = \frac{a + h}{a + h + 2}$ and $f(a) = \frac{a}{a + 2}$. Their common denominator is $(a + h + 2)(a + 2)$.
**Step:** The combined numerator is $(a + h)(a + 2) - a(a + h + 2)$. Expand both: $a^2 + 2a + ah + 2h$ minus $a^2 + ah + 2a$.
**Step:** Almost everything cancels, leaving $2h$. So the top is $\frac{2h}{(a + h + 2)(a + 2)}$.
**Step:** Divide by $h$ to get $\frac{2}{(a + h + 2)(a + 2)}$. Check with $a = 0$, $h = 1$: $\frac{f(1) - f(0)}{1} = \frac13$, and $\frac{2}{3 \cdot 2} = \frac13$ ✓.

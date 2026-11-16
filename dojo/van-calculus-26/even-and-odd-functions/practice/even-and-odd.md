:: id=even-and-odd-01 kp=even-and-odd d=1 section=even-and-odd-sec1
? **From Stewart §1.1 #73.** Is $f(x) = \dfrac{x}{x^2 + 1}$ even, odd or neither?

1. Even
2. Odd
3. Neither
4. Both even and odd
5. Even for $x > 0$ only

**Correct:** 2

**Solution:**
**Step:** To test for symmetry, compute $f(-x)$ and compare it with $f(x)$ (even) and $-f(x)$ (odd).
**Step:** $f(-x) = \frac{-x}{(-x)^2 + 1} = \frac{-x}{x^2 + 1} = -f(x)$, because squaring removes the sign in the denominator.
**Step:** So $f$ is odd. The rule agrees: an odd numerator over an even denominator gives odd.

---

:: id=even-and-odd-02 kp=even-and-odd d=1 section=even-and-odd-sec1
? **From Stewart §1.1 #74.** Is $f(x) = \dfrac{x^2}{x^4 + 1}$ even, odd or neither?

1. Odd
2. Neither
3. Even
4. Both even and odd
5. Odd for $x < 0$ only

**Correct:** 3

**Solution:**
**Step:** Compute $f(-x)$ and compare with $f(x)$ and $-f(x)$.
**Step:** $(-x)^2 = x^2$ and $(-x)^4 = x^4$, so $f(-x) = \frac{x^2}{x^4 + 1} = f(x)$.
**Step:** So $f$ is even: only even powers of $x$ appear, top and bottom, and even over even is even.

---

:: id=even-and-odd-03 kp=even-and-odd d=2 section=even-and-odd-sec1
? **From Stewart §1.1 #75.** Is $f(x) = \dfrac{x}{x + 1}$ even, odd or neither?

1. Even
2. Odd
3. Neither
4. Both even and odd
5. Odd, because the numerator is odd

**Correct:** 3

**Solution:**
**Step:** Compute $f(-x) = \frac{-x}{-x + 1} = \frac{-x}{1 - x}$, and compare with $f(x) = \frac{x}{x + 1}$ and $-f(x) = \frac{-x}{x + 1}$.
**Step:** It matches neither. A numerical check settles it: $f(1) = \frac12$, but $f(-1)$ is undefined, so the domain is not even symmetric about $0$.
**Step:** A function whose domain is not symmetric about $0$ cannot be even or odd. The denominator $x + 1$ mixes an odd and an even power, which spoils option 5's reasoning.

---

:: id=even-and-odd-04 kp=even-and-odd d=2 section=even-and-odd-sec1
? **From Stewart §1.1 #76.** Is $f(x) = x \lvert x \rvert$ even, odd or neither?

1. Even, because $\lvert x \rvert$ is even
2. Odd
3. Neither
4. Both even and odd
5. Even, because the graph has a corner at $0$

**Correct:** 2

**Solution:**
**Step:** Compute $f(-x) = (-x)\lvert -x \rvert$. The absolute value ignores the sign, so $\lvert -x \rvert = \lvert x \rvert$.
**Step:** So $f(-x) = -x\lvert x \rvert = -f(x)$, and $f$ is odd.
**Step:** By the product rule for symmetry: $x$ is odd and $\lvert x \rvert$ is even, and odd · even = odd. Option 1 looks at only one factor.

---

:: id=even-and-odd-05 kp=even-and-odd d=2 section=even-and-odd-sec1
? **From Stewart §1.1 #77.** Is $f(x) = 1 + 3x^2 - x^4$ even, odd or neither?

1. Odd
2. Neither, because of the constant $1$
3. Even
4. Both even and odd
5. Neither, because the signs alternate

**Correct:** 3

**Solution:**
**Step:** For a polynomial, look at the powers: the constant $1$ is $x^0$, then $x^2$ and $x^4$. All the powers are even.
**Step:** Directly: $f(-x) = 1 + 3(-x)^2 - (-x)^4 = 1 + 3x^2 - x^4 = f(x)$.
**Step:** So $f$ is even. A constant counts as an even power, so it does not spoil the symmetry (option 2). The signs of the coefficients do not matter (option 5).

---

:: id=even-and-odd-06 kp=even-and-odd d=3 section=even-and-odd-sec1
? **From Stewart §1.1 #78.** Is $f(x) = 1 + 3x^3 - x^5$ even, odd or neither?

1. Odd, because $x^3$ and $x^5$ are odd
2. Even
3. Both even and odd
4. Neither
5. Odd for $x > 0$ only

**Correct:** 4

**Solution:**
**Step:** The powers here are $x^0$ (the constant $1$), $x^3$ and $x^5$: one even power mixed with odd ones.
**Step:** Compute $f(-x) = 1 - 3x^3 + x^5$. Compare: $f(x) = 1 + 3x^3 - x^5$ and $-f(x) = -1 - 3x^3 + x^5$.
**Step:** $f(-x)$ equals neither: it has $+1$ where $-f(x)$ has $-1$. So $f$ is neither even nor odd.
**Step:** Quick check: an odd function has $f(0) = 0$, but $f(0) = 1$. Option 1 forgets the constant term.

---

:: id=even-and-odd-07 kp=even-and-odd d=2 section=even-and-odd-sec2
? **From Stewart §1.1 #71.** The point $(5, 3)$ is on the graph of an **odd** function $f$. Which other point must be on the graph? Enter its coordinates.

**Input:** $x =$
**Answer:** -5
**Input:** $y =$
**Answer:** -3

**Solution:**
**Step:** Odd means $f(-x) = -f(x)$: flipping the sign of the input flips the sign of the output. Its graph is symmetric about the origin.
**Step:** $(5, 3)$ on the graph means $f(5) = 3$. Then $f(-5) = -f(5) = -3$.
**Step:** So $(-5, -3)$ is on the graph. For an **even** function the answer would be $(-5, 3)$, the mirror image in the $y$-axis.

---

:: id=even-and-odd-08 kp=even-and-odd d=3 section=even-and-odd-sec2
? **From Stewart §1.1 #79.** If $f$ and $g$ are both odd, what can you say about $f + g$?

1. It is always even.
2. It is always odd.
3. It is neither, in general.
4. It is the zero function.
5. It is even only if $f = g$.

**Correct:** 2

**Solution:**
**Step:** Test the sum $h = f + g$ with the definition: compute $h(-x)$.
**Step:** $h(-x) = f(-x) + g(-x) = -f(x) - g(x) = -\big(f(x) + g(x)\big) = -h(x)$.
**Step:** So the sum of two odd functions is odd; for example $x + x^3$.
**Step:** Option 1 is the rule for a **product** of two odd functions. Sums keep the type when both summands share it; only an even plus an odd is neither in general.

---

:: id=even-and-odd-09 kp=even-and-odd d=3 section=even-and-odd-sec2
? **From Stewart §1.1 #80.** If $f$ is even and $g$ is odd, what can you say about the product $fg$?

1. $fg$ is always even.
2. $fg$ is always odd.
3. $fg$ is neither even nor odd in general.
4. $fg$ is even only if $f(0) = 0$.
5. $fg$ is always the zero function.

**Correct:** 2

**Solution:**
**Step:** Test the product with the definition: $(fg)(-x) = f(-x)\,g(-x)$.
**Step:** Use each symmetry: $f(-x) = f(x)$ and $g(-x) = -g(x)$. So $(fg)(-x) = f(x)\cdot\big(-g(x)\big) = -(fg)(x)$.
**Step:** The product is odd; for example $x^2 \cdot x = x^3$.
**Step:** Think of the signs: even is $+1$ and odd is $-1$, and $(+1)(-1) = -1$. Option 3 is the rule for a **sum** of an even and an odd function.

---

:: id=even-and-odd-10 kp=even-and-odd d=4 section=even-and-odd-sec2
? **From Stewart §1.3 #65.** Suppose $g$ is an even function and $h = f \circ g$. Is $h$ always even?

1. Yes, $h$ is always even.
2. Only if $f$ is even.
3. Only if $f$ is odd.
4. No, $h$ is always odd.
5. No, $h$ is never even or odd.

**Correct:** 1

**Solution:**
**Step:** Test $h(x) = f(g(x))$ with the definition: compute $h(-x)$ and use what we know about $g$.
**Step:** $h(-x) = f\big(g(-x)\big)$. Because $g$ is even, $g(-x) = g(x)$.
**Step:** So $h(-x) = f\big(g(x)\big) = h(x)$, whatever $f$ is. The even inside function makes the inputs to $f$ the same for $x$ and $-x$.
**Step:** So $h$ is always even. For example $\sin(x^2)$ is even although $\sin$ is odd, which rules out options 2 and 3.

---

:: id=even-and-odd-11 kp=even-and-odd d=5 section=even-and-odd-sec2
? **From Stewart §1.3 #66.** Suppose $g$ is an odd function and $h = f \circ g$. If $f$ is odd, what is $h$? If $f$ is even, what is $h$?

1. $f$ odd gives $h$ odd; $f$ even gives $h$ even.
2. $f$ odd gives $h$ even; $f$ even gives $h$ odd.
3. Both cases give $h$ odd.
4. Both cases give $h$ even.
5. Neither case gives a symmetric $h$ in general.

**Correct:** 1

**Solution:**
**Step:** Compute $h(-x) = f\big(g(-x)\big)$. Because $g$ is odd, $g(-x) = -g(x)$, so $h(-x) = f\big(-g(x)\big)$.
**Step:** If $f$ is odd, $f(-u) = -f(u)$ with $u = g(x)$, so $h(-x) = -f(g(x)) = -h(x)$: $h$ is odd. Example: $\sin(x^3)$.
**Step:** If $f$ is even, $f(-u) = f(u)$, so $h(-x) = f(g(x)) = h(x)$: $h$ is even. Example: $\cos(x^3)$ or $(\sin x)^2$.
**Step:** So the outer function decides: with an odd inside, $h$ takes the type of $f$. Option 2 swaps the two cases.
**Step:** Compare with Stewart §1.3 #65: with an **even** inside function, $h$ is always even, whatever $f$ is.

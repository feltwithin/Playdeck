:: id=one-sided-limits-01 kp=one-sided-limits d=1 section=one-sided-limits-sec1
? **From Stewart §1.5 #1.** Suppose $\lim_{x \to 2} f(x) = 5$. Is it possible that $f(2) = 3$?

1. No, the limit must equal the value.
2. Yes, because the limit only describes $f(x)$ for $x$ near $2$, not at $2$.
3. No, because then the limit would be $3$.
4. Yes, but only if $f$ is not defined near $2$.
5. Only if $f$ is a polynomial.

**Correct:** 2

**Solution:**
**Step:** Recall the meaning: $\lim_{x \to 2} f(x) = 5$ says $f(x)$ is close to $5$ when $x$ is close to $2$ **but $x \ne 2$**.
**Step:** The value $f(2)$ is never used, so it can be anything, or not defined. For example, the line $y = x + 3$ with the point at $x = 2$ moved down to height $3$ has limit $5$ and value $3$.
**Step:** So yes. Option 5 describes the special case where limit and value **do** agree (continuity), which is not required.

---

:: id=one-sided-limits-02 kp=one-sided-limits d=2 section=one-sided-limits-sec1
? **From Stewart §1.6 #50.** Let $f(x) = \begin{cases} x^2 + 1, & x < 1, \\ (x - 2)^2, & x \ge 1. \end{cases}$ Find the one-sided limits at $1$.

**Input:** $\lim_{x \to 1^-} f(x) =$
**Answer:** 2
**Input:** $\lim_{x \to 1^+} f(x) =$
**Answer:** 1

**Solution:**
**Step:** The formula changes at $x = 1$, so each side uses its own piece.
**Step:** From the left ($x < 1$): $x^2 + 1 \to 1 + 1 = 2$.
**Step:** From the right ($x > 1$): $(x - 2)^2 \to (-1)^2 = 1$. Since $2 \ne 1$, the two-sided limit at $1$ does not exist.

---

:: id=one-sided-limits-03 kp=one-sided-limits d=3 section=one-sided-limits-sec1
? **From Stewart §1.5 #11.** Let $f(x) = 1 + x$ for $x < -1$, $f(x) = x^2$ for $-1 \le x < 1$, and $f(x) = 2 - x$ for $x \ge 1$. At which number $a$ does $\lim_{x \to a} f(x)$ **not** exist?

**Answer:** -1

**Solution:**
**Step:** Inside each piece the formula is a polynomial, so limits exist there. Only the break points $-1$ and $1$ can cause trouble; check the two sides at each.
**Step:** At $x = -1$: from the left $1 + x \to 0$, from the right $x^2 \to 1$. Different, so the limit does not exist.
**Step:** At $x = 1$: from the left $x^2 \to 1$, from the right $2 - x \to 1$. Equal, so the limit exists and is $1$.
**Step:** So the only problem point is $a = -1$. The graph has a jump there and a corner, but no break, at $x = 1$.

---

:: id=one-sided-limits-04 kp=one-sided-limits d=2 section=one-sided-limits-sec1
? **From Stewart §1.6 #51.** Let $g(t) = 4 - \frac12 t$ for $t < 2$ and $g(t) = \sqrt{t + c}$ for $t \ge 2$. Find $c$ so that $\lim_{t \to 2} g(t)$ exists.

**Answer:** 7

**Solution:**
**Step:** The limit at the break point $t = 2$ exists exactly when the two one-sided limits are equal. So compute both, keeping $c$ as a letter.
**Step:** From the left: $4 - \frac12 \cdot 2 = 3$. From the right: $\sqrt{2 + c}$.
**Step:** Set them equal: $\sqrt{2 + c} = 3$, so $2 + c = 9$ and $c = 7$.
**Step:** Check: with $c = 7$ the right side is $\sqrt{9} = 3$ ✓, so both sides approach $3$.

---

:: id=one-sided-limits-05 kp=one-sided-limits d=3 section=one-sided-limits-sec1
? **From Stewart §1.6 #53.** Let $f(x) = \lfloor x \rfloor$. Find $\lim_{x \to -2^+} f(x)$ and $\lim_{x \to -2.4} f(x)$.

**Input:** $\lim_{x \to -2^+} \lfloor x \rfloor =$
**Answer:** -2
**Input:** $\lim_{x \to -2.4} \lfloor x \rfloor =$
**Answer:** -3

**Solution:**
**Step:** The floor is a staircase that jumps at every integer. Away from integers it is constant; at an integer the two sides differ.
**Step:** Just to the right of $-2$ (say $-1.9$), the floor is $-2$. So $\lim_{x \to -2^+} \lfloor x \rfloor = -2$. (From the left it is $-3$, so the two-sided limit at $-2$ does not exist.)
**Step:** Near $-2.4$, every $x$ lies between $-3$ and $-2$, where the floor is constantly $-3$. A constant has itself as its limit, so the limit is $-3$.
**Step:** The trap is "dropping the decimals": the floor of a negative non-integer is the integer **below** it.

---

:: id=one-sided-limits-06 kp=one-sided-limits d=2 section=one-sided-limits-sec2
? **From Stewart §1.6 #41.** Find $\lim_{x \to 3} \big(2x + \lvert x - 3 \rvert\big)$.

**Answer:** 6

**Solution:**
**Step:** An absolute value only forces a one-sided analysis when it causes different formulas on the two sides **that lead to different limits**. Here it is added, not divided, so check whether each piece simply approaches its value.
**Step:** As $x \to 3$ from either side, $2x \to 6$ and $\lvert x - 3 \rvert \to 0$ (the distance from $x$ to $3$ shrinks to $0$).
**Step:** So the sum approaches $6 + 0 = 6$ from both sides, and the limit is $6$.

---

:: id=one-sided-limits-07 kp=one-sided-limits d=3 section=one-sided-limits-sec2
? **From Stewart §1.6 #42.** Find $\lim_{x \to -6} \dfrac{2x + 12}{\lvert x + 6 \rvert}$.

1. $2$
2. $-2$
3. $0$
4. It does not exist: the left limit is $-2$ and the right limit is $2$.
5. It does not exist: the limit is $\infty$.

**Correct:** 4

**Solution:**
**Step:** The inside of the bars is $0$ at $x = -6$, so the two sides must be checked separately. Factor the top: $2x + 12 = 2(x + 6)$.
**Step:** For $x > -6$, $\lvert x + 6 \rvert = x + 6$, and the quotient is $2$.
**Step:** For $x < -6$, $\lvert x + 6 \rvert = -(x + 6)$, and the quotient is $-2$.
**Step:** The one-sided limits $-2$ and $2$ differ, so the limit does not exist. Options 1 and 2 report only one side; the quotient stays bounded, so option 5 is wrong too.

---

:: id=one-sided-limits-08 kp=one-sided-limits d=4 section=one-sided-limits-sec2
? **From Stewart §1.6 #43.** Find $\lim_{x \to 0.5^-} \dfrac{2x - 1}{\lvert 2x^3 - x^2 \rvert}$.

**Answer:** -4

**Solution:**
**Step:** Factor inside the bars to see where its sign changes: $2x^3 - x^2 = x^2(2x - 1)$, so $\lvert 2x^3 - x^2 \rvert = x^2\lvert 2x - 1 \rvert$, because $x^2 \ge 0$.
**Step:** We approach $0.5$ from the left, where $2x - 1 < 0$. So $\lvert 2x - 1 \rvert = -(2x - 1)$.
**Step:** The quotient becomes $\frac{2x - 1}{x^2 \cdot (-(2x - 1))} = -\frac{1}{x^2}$, after cancelling $2x - 1$.
**Step:** As $x \to 0.5$, $-\frac{1}{x^2} \to -\frac{1}{0.25} = -4$.
**Step:** From the right the bars would give $+\frac{1}{x^2} \to 4$, so the two-sided limit does not exist; the question asks only for the left side.

---

:: id=one-sided-limits-09 kp=one-sided-limits d=4 section=one-sided-limits-sec2
? **From Stewart §1.6 #44.** Find $\lim_{x \to -2} \dfrac{2 - \lvert x \rvert}{2 + x}$.

**Answer:** 1

**Solution:**
**Step:** Near $x = -2$, the inputs are negative, so the bars can be removed with one formula: $\lvert x \rvert = -x$ for every $x$ close to $-2$. No split is needed.
**Step:** The quotient becomes $\frac{2 - (-x)}{2 + x} = \frac{2 + x}{2 + x}$.
**Step:** For $x \ne -2$ this is exactly $1$, so the limit is $1$.
**Step:** The point of the exercise: only the sign of $x$ near $-2$ matters, and it is negative on **both** sides of $-2$.

---

:: id=one-sided-limits-10 kp=one-sided-limits d=4 section=one-sided-limits-sec2
? **From Stewart §1.6 #49.** Let $g(x) = \dfrac{x^2 + x - 6}{\lvert x - 2 \rvert}$. Find the one-sided limits at $2$.

**Input:** $\lim_{x \to 2^+} g(x) =$
**Answer:** 5
**Input:** $\lim_{x \to 2^-} g(x) =$
**Answer:** -5

**Solution:**
**Step:** Factor the top: $x^2 + x - 6 = (x + 3)(x - 2)$. The bars switch at $x = 2$, so treat the sides separately.
**Step:** For $x > 2$: $\lvert x - 2 \rvert = x - 2$, so $g(x) = x + 3 \to 5$.
**Step:** For $x < 2$: $\lvert x - 2 \rvert = -(x - 2)$, so $g(x) = -(x + 3) \to -5$.
**Step:** The two-sided limit does not exist, since $5 \ne -5$. The graph is two half-lines that jump at $x = 2$.

---

:: id=one-sided-limits-11 kp=one-sided-limits d=5 section=one-sided-limits-sec1
? **From Stewart §1.6 #52.** Let $g(x) = x$ for $x < 1$, $g(x) = 3$ for $x = 1$, $g(x) = 2 - x^2$ for $1 < x \le 2$, and $g(x) = x - 3$ for $x > 2$. Find $\lim_{x \to 1} g(x)$ and $\lim_{x \to 2^+} g(x)$.

**Input:** $\lim_{x \to 1} g(x) =$
**Answer:** 1
**Input:** $\lim_{x \to 2^+} g(x) =$
**Answer:** -1

**Solution:**
**Step:** At each break point, compute the two sides with their own pieces. The isolated value $g(1) = 3$ does not affect the limit at $1$.
**Step:** At $x = 1$: from the left $x \to 1$; from the right $2 - x^2 \to 1$. Both equal $1$, so $\lim_{x \to 1} g(x) = 1$, even though $g(1) = 3$.
**Step:** At $x = 2$ from the right: the piece is $x - 3$, which approaches $-1$.
**Step:** From the left at $2$, $2 - x^2 \to -2$, so the two-sided limit at $2$ would not exist; but the right-hand limit is $-1$.
**Step:** The graph has a hole-and-dot at $x = 1$ (limit $1$, value $3$) and a jump at $x = 2$.

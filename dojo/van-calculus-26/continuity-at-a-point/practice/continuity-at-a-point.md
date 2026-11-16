:: id=continuity-point-01 kp=continuity-at-a-point d=1 section=continuity-point-sec1
? **From Stewart §1.8 #1.** Which equation expresses that $f$ is continuous at $4$?

1. $f(4) = 0$
2. $\lim_{x \to 4} f(x) = f(4)$
3. $\lim_{x \to 4^-} f(x) = 4$
4. $\lim_{x \to \infty} f(x) = f(4)$
5. $f(4) = 4$

**Correct:** 2

**Solution:**
**Step:** The definition of continuity at a point $a$ is $\lim_{x \to a} f(x) = f(a)$: the limit exists, the value exists, and they are equal.
**Step:** With $a = 4$ this is $\lim_{x \to 4} f(x) = f(4)$.
**Step:** Option 3 uses only one side and the wrong target; options 1 and 5 say nothing about the behaviour near $4$.

---

:: id=continuity-point-02 kp=continuity-at-a-point d=2 section=continuity-point-sec2
? **From Stewart §1.8 #11.** Let $f(x) = (x + 2x^3)^4$. Find $\lim_{x \to -1} f(x)$, which shows $f$ is continuous at $-1$.

**Answer:** 81

**Solution:**
**Step:** By the definition we need $\lim_{x \to -1} f(x) = f(-1)$. A polynomial raised to a power allows direct substitution by the limit laws (power law and polynomial substitution).
**Step:** The inside at $x = -1$: $-1 + 2(-1)^3 = -1 - 2 = -3$.
**Step:** So the limit is $(-3)^4 = 81$, which equals $f(-1)$: $f$ is continuous at $-1$.

---

:: id=continuity-point-03 kp=continuity-at-a-point d=2 section=continuity-point-sec2
? **From Stewart §1.8 #13.** Let $p(v) = 2\sqrt{3v^2 + 1}$. Find $\lim_{v \to 1} p(v)$.

**Answer:** 4

**Solution:**
**Step:** The root law and direct substitution apply, since the inside is positive at $v = 1$.
**Step:** The inside is $3 + 1 = 4$, so $\sqrt4 = 2$, and $p$ tends to $2 \cdot 2 = 4$.
**Step:** This equals $p(1) = 4$, so $p$ is continuous at $1$ by the definition.

---

:: id=continuity-point-04 kp=continuity-at-a-point d=3 section=continuity-point-sec2
? **From Stewart §1.8 #14.** Let $f(x) = 3x^4 - 5x + \sqrt[3]{x^2 + 4}$. Find $\lim_{x \to 2} f(x)$.

**Answer:** 40

**Solution:**
**Step:** Each part is continuous at $2$ (a polynomial, and a cube root of a polynomial), so the sum and root laws allow substitution.
**Step:** The polynomial part at $x = 2$: $3 \cdot 2^4 - 5 \cdot 2 = 48 - 10 = 38$.
**Step:** The root part at $x = 2$: the inside is $2^2 + 4 = 8$, and $\sqrt[3]{8} = 2$ because $2^3 = 8$.
**Step:** The limit is $38 + 2 = 40 = f(2)$, so $f$ is continuous at $2$.

---

:: id=continuity-point-05 kp=continuity-at-a-point d=2 section=continuity-point-sec1
? **From Stewart §1.8 #18.** Let $f(x) = \dfrac{1}{x + 2}$ for $x \ne -2$, and $f(-2) = 1$. Which condition for continuity at $-2$ fails?

1. $f(-2)$ is not defined.
2. $\lim_{x \to -2} f(x)$ does not exist (it is infinite).
3. The limit exists but differs from $f(-2)$.
4. No condition fails: $f$ is continuous at $-2$.
5. $f$ is not a function.

**Correct:** 2

**Solution:**
**Step:** Go through the three conditions in order. Condition 1: $f(-2) = 1$ is now defined, so it holds.
**Step:** Condition 2: near $-2$, $\frac{1}{x + 2}$ is one over a small number, so it blows up ($-\infty$ from the left, $\infty$ from the right). The limit does not exist.
**Step:** So condition 2 fails. Assigning a value at $-2$ cannot repair a vertical asymptote.

---

:: id=continuity-point-06 kp=continuity-at-a-point d=3 section=continuity-point-sec1
? **From Stewart §1.8 #19.** Let $f(x) = 1 - x^2$ for $x < 1$, and $f(x) = \dfrac{1}{x}$ for $x \ge 1$. Why is $f$ discontinuous at $1$?

1. $f(1)$ is not defined.
2. The one-sided limits at $1$ are $0$ and $1$, so the limit does not exist.
3. The limit is $1$ but $f(1) = 0$.
4. The limit is infinite.
5. $\frac1x$ is not continuous anywhere.

**Correct:** 2

**Solution:**
**Step:** At the break point $x = 1$, compute each side with its own piece.
**Step:** From the left: $1 - x^2 \to 0$. From the right: $\frac1x \to 1$.
**Step:** The one-sided limits differ, so $\lim_{x \to 1} f(x)$ does not exist and condition 2 fails.
**Step:** $f(1) = 1$ is defined (option 1 is false); the graph has a jump of height $1$ at $x = 1$.

---

:: id=continuity-point-07 kp=continuity-at-a-point d=3 section=continuity-point-sec2
? **From Stewart §1.8 #20.** Let $f(x) = \dfrac{x^2 - x}{x^2 - 1}$ for $x \ne 1$, and $f(1) = 1$. Find $\lim_{x \to 1} f(x)$.

**Answer:** \frac{1}{2}

**Solution:**
**Step:** Substituting $1$ into the formula gives $\frac00$, so simplify: $\frac{x(x - 1)}{(x - 1)(x + 1)} = \frac{x}{x + 1}$ for $x \ne 1$.
**Step:** The limit is $\frac{1}{2}$.
**Step:** Compare with the assigned value: $f(1) = 1 \ne \frac12$. Condition 3 fails, so $f$ is discontinuous at $1$.
**Step:** Changing the single value to $f(1) = \frac12$ would make $f$ continuous there; such a discontinuity is called removable.

---

:: id=continuity-point-08 kp=continuity-at-a-point d=3 section=continuity-point-sec1
? **From Stewart §1.8 #21.** Let $f(x) = \cos x$ for $x < 0$, $f(0) = 0$, and $f(x) = 1 - x^2$ for $x > 0$. Find $\lim_{x \to 0} f(x)$.

**Answer:** 1

**Solution:**
**Step:** At $x = 0$ check both sides with their own pieces, and the value separately.
**Step:** From the left: $\cos x \to \cos 0 = 1$. From the right: $1 - x^2 \to 1$. The sides agree, so the limit is $1$.
**Step:** The value is $f(0) = 0 \ne 1$, so condition 3 fails: $f$ is discontinuous at $0$.
**Step:** The graph approaches the height $1$ from both sides, but the dot at $x = 0$ sits at height $0$.

---

:: id=continuity-point-09 kp=continuity-at-a-point d=4 section=continuity-point-sec1
? **From Stewart §1.8 #40.** Let $f(x) = \sin x$ for $x < \frac{\pi}{4}$ and $f(x) = \cos x$ for $x \ge \frac{\pi}{4}$. Which statement is true?

1. $f$ is continuous at $\frac{\pi}{4}$, since both one-sided limits and $f\left(\frac{\pi}{4}\right)$ equal $\frac{\sqrt2}{2}$.
2. $f$ is discontinuous at $\frac{\pi}{4}$, since the pieces are different functions.
3. $f$ is discontinuous at $\frac{\pi}{4}$, since the left limit is $0$.
4. $f$ is continuous at $\frac{\pi}{4}$ only from the right.
5. $f$ is discontinuous at $\frac{\pi}{4}$, since $\sin x \ne \cos x$ there.

**Correct:** 1

**Solution:**
**Step:** At the break point $\frac{\pi}{4}$, check the three conditions. Value: $f\left(\frac{\pi}{4}\right) = \cos\frac{\pi}{4} = \frac{\sqrt2}{2}$ (second piece, since $\ge$).
**Step:** From the left: $\sin x \to \sin\frac{\pi}{4} = \frac{\sqrt2}{2}$. From the right: $\cos x \to \frac{\sqrt2}{2}$.
**Step:** Both sides agree with each other and with the value, so all three conditions hold: $f$ is continuous at $\frac{\pi}{4}$.
**Step:** Different formulas on the two sides do not cause a discontinuity by themselves (option 2); only a mismatch in the values does. At $\frac{\pi}{4}$ sine and cosine are in fact equal, which is why this break point was chosen (option 5 is false).

---

:: id=continuity-point-10 kp=continuity-at-a-point d=4 section=continuity-point-sec2
? Let $h(x) = \dfrac{x^3 - 1}{x - 1}$ for $x \ne 1$, and $h(1) = 3$. Find $\lim_{x \to 1} h(x)$ and decide whether $h$ is continuous at $1$.

1. The limit is $3$, and $h$ is continuous at $1$.
2. The limit is $1$, and $h$ is discontinuous at $1$.
3. The limit does not exist, so $h$ is discontinuous at $1$.
4. The limit is $3$, but $h$ is discontinuous at $1$.
5. The limit is $0$, and $h$ is discontinuous at $1$.

**Correct:** 1

**Solution:**
**Step:** Condition 1: $h(1) = 3$ is assigned, so it is defined. For the limit, substitution into the formula gives $\frac00$, so factor.
**Step:** $x^3 - 1 = (x - 1)(x^2 + x + 1)$, so $h(x) = x^2 + x + 1$ for $x \ne 1$, and the limit is $1 + 1 + 1 = 3$.
**Step:** Condition 3: the limit $3$ equals the assigned value $h(1) = 3$.
**Step:** All three conditions hold, so $h$ is continuous at $1$: the value was assigned exactly to fill the hole.

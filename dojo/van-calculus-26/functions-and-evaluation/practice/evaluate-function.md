:: id=evaluate-function-01 kp=evaluate-function d=1 section=evaluate-function-sec2
? **From Stewart §1.1 #25.** If $f(x) = 3x^2 - x + 2$, find $f(2)$.

**Answer:** 12

**Solution:**
**Step:** To evaluate a function, replace every $x$ in its formula by the input, written in brackets. Here the input is $2$, so we compute $f(2) = 3(2)^2 - (2) + 2$.
**Step:** Work the power first: $(2)^2 = 4$, so the first term is $3 \cdot 4 = 12$. The formula then reads $12 - 2 + 2$.
**Step:** Add and subtract from left to right: $12 - 2 + 2 = 12$. So $f(2) = 12$.

---

:: id=evaluate-function-02 kp=evaluate-function d=2 section=evaluate-function-sec2
? **From Stewart §1.1 #25.** If $f(x) = 3x^2 - x + 2$, find $f(-2)$.

**Answer:** 16

**Solution:**
**Step:** Replace every $x$ by $(-2)$, keeping the brackets so the signs stay right: $f(-2) = 3(-2)^2 - (-2) + 2$.
**Step:** The square of a negative number is positive: $(-2)^2 = 4$, so the first term is $3 \cdot 4 = 12$. Subtracting $(-2)$ means adding $2$.
**Step:** So $f(-2) = 12 + 2 + 2 = 16$. Without brackets, $3 \cdot -2^2$ would be read as $-12$ and give the wrong value $-8$.

---

:: id=evaluate-function-03 kp=evaluate-function d=2 section=evaluate-function-sec2
? **From Stewart §1.1 #25.** If $f(x) = 3x^2 - x + 2$, find $f(-a)$ in terms of $a$.

**Answer:** 3a^2+a+2

**Solution:**
**Step:** The input is now the expression $-a$. Replace every $x$ by $(-a)$ in brackets: $f(-a) = 3(-a)^2 - (-a) + 2$.
**Step:** Simplify each term: $(-a)^2 = a^2$, because squaring removes the minus sign, so the first term is $3a^2$. The middle term $-(-a)$ becomes $+a$.
**Step:** Collect: $f(-a) = 3a^2 + a + 2$. Compare with $f(a) = 3a^2 - a + 2$: only the sign of the odd-power term changed, which is a good check.

---

:: id=evaluate-function-04 kp=evaluate-function d=3 section=evaluate-function-sec2
? **From Stewart §1.1 #25.** If $f(x) = 3x^2 - x + 2$, find and simplify $f(a + 1)$.

**Answer:** 3a^2+5a+4

**Solution:**
**Step:** Evaluating at an expression works like evaluating at a number: replace every $x$ by $(a + 1)$ in brackets, giving $f(a + 1) = 3(a + 1)^2 - (a + 1) + 2$.
**Step:** Expand the square first: $(a + 1)^2 = a^2 + 2a + 1$, so $3(a + 1)^2 = 3a^2 + 6a + 3$. Every term of the square is multiplied by $3$.
**Step:** The minus sign in front of the bracket applies to both terms: $-(a + 1) = -a - 1$.
**Step:** Collect like terms: $3a^2 + 6a + 3 - a - 1 + 2 = 3a^2 + 5a + 4$.
**Step:** Check with $a = 1$: directly $f(2) = 12$ (from the formula), and $3 + 5 + 4 = 12$ ✓. Note that $f(a + 1)$ is not $f(a) + 1 = 3a^2 - a + 3$.

---

:: id=evaluate-function-05 kp=evaluate-function d=3 section=evaluate-function-sec2
? **From Stewart §1.1 #25.** If $f(x) = 3x^2 - x + 2$, find $f(2a)$, simplified.

**Answer:** 12a^2-2a+2

**Solution:**
**Step:** $f(2a)$ means the input is $2a$: replace every $x$ by $(2a)$ in brackets, so $f(2a) = 3(2a)^2 - (2a) + 2$.
**Step:** The bracket is squared as a whole: $(2a)^2 = 4a^2$, not $2a^2$. So the first term is $3 \cdot 4a^2 = 12a^2$.
**Step:** The other terms are $-2a$ and $+2$, so $f(2a) = 12a^2 - 2a + 2$.
**Step:** Compare with $2f(a) = 2(3a^2 - a + 2) = 6a^2 - 2a + 4$. Doubling the input and doubling the output give different functions of $a$, which is exactly the point of this part of the exercise.

---

:: id=evaluate-function-06 kp=evaluate-function d=3 section=evaluate-function-sec2
? **From Stewart §1.1 #25.** If $f(x) = 3x^2 - x + 2$, find and simplify $f(a + h)$.

**Answer:** 3a^2+6ah+3h^2-a-h+2

**Solution:**
**Step:** Replace every $x$ by $(a + h)$ in brackets: $f(a + h) = 3(a + h)^2 - (a + h) + 2$. This is the expression that will start every derivative in Chapter 3.
**Step:** Expand the square: $(a + h)^2 = a^2 + 2ah + h^2$. Multiplying each term by $3$ gives $3a^2 + 6ah + 3h^2$.
**Step:** Distribute the minus sign over both terms of the bracket: $-(a + h) = -a - h$.
**Step:** Collect everything: $f(a + h) = 3a^2 + 6ah + 3h^2 - a - h + 2$.
**Step:** Check with $a = 1$, $h = 1$: directly $f(2) = 12$, and the formula gives $3 + 6 + 3 - 1 - 1 + 2 = 12$ ✓.

---

:: id=evaluate-function-07 kp=evaluate-function d=2 section=evaluate-function-sec2
? Let $g(t) = \dfrac{t + 4}{t - 1}$. Find $g(3)$.

**Answer:** \frac{7}{2}

**Solution:**
**Step:** The function uses the letter $t$, but the rule is the same: replace every $t$ by the input $3$. So $g(3) = \dfrac{3 + 4}{3 - 1}$.
**Step:** Work the top and the bottom separately: the numerator is $7$ and the denominator is $2$.
**Step:** So $g(3) = \dfrac72$. Leave it as an exact fraction; $3.5$ is the same number.

---

:: id=evaluate-function-08 kp=evaluate-function d=1 section=evaluate-function-sec1
? Which of these rules makes $y$ a function of $x$?

1. $y^2 = x$
2. $x^2 + y^2 = 9$
3. $y = x^2 - 4x$
4. $\lvert y \rvert = x + 2$
5. $y^4 = x^2 + 1$

**Correct:** 3

**Solution:**
**Step:** A rule makes $y$ a function of $x$ when each input $x$ gives **at most one** output $y$. So we look for a rule where $y$ is determined by $x$, and test the others with one input.
**Step:** Option 3 gives $y$ directly as a formula in $x$: one input, one output, so it is a function.
**Step:** The others all allow two outputs. In option 1, $x = 4$ gives $y = \pm 2$. In option 2, $x = 0$ gives $y = \pm 3$. In option 4, $x = 0$ gives $\lvert y \rvert = 2$, so $y = \pm 2$. In option 5, $x = 0$ gives $y^4 = 1$, so $y = \pm 1$.

---

:: id=evaluate-function-09 kp=evaluate-function d=3 section=evaluate-function-sec1
? A relation is given as a list of input–output pairs. Which list describes a function?

1. $(1, 4), (2, 5), (1, 6), (3, 7)$
2. $(0, 2), (1, 2), (2, 2), (3, 2)$
3. $(5, 1), (5, 2), (5, 3), (5, 4)$
4. $(-1, 0), (0, 1), (1, 0), (0, -1)$
5. $(2, 3), (4, 5), (2, 7), (6, 9)$

**Correct:** 2

**Solution:**
**Step:** A function may not send one input to two different outputs. So in each list, look for an $x$-value that appears twice with different $y$-values.
**Step:** List 1 sends $1$ to both $4$ and $6$; list 3 sends $5$ to four outputs; list 4 sends $0$ to both $1$ and $-1$; list 5 sends $2$ to both $3$ and $7$. None of these is a function.
**Step:** List 2 uses each input once. Every output is $2$, but that is allowed: different inputs may share an output. So list 2 is a function (a constant one).
**Step:** The trap is to reject list 2 because of the repeated output. Repeated outputs are fine; repeated inputs with different outputs are not.

---

:: id=evaluate-function-10 kp=evaluate-function d=4 section=evaluate-function-sec2
? **From Stewart §1.1 #26.** A spherical balloon with radius $r$ inches has volume $V(r) = \frac43\pi r^3$. Find a function that gives the amount of air needed to inflate the balloon from a radius of $r$ inches to a radius of $r + 1$ inches.

**Answer:** \frac{4}{3}\pi(3r^2+3r+1)

**Solution:**
**Step:** The air needed is the volume at the new radius minus the volume at the old one, so we must compute $V(r + 1) - V(r)$. This means evaluating $V$ at the expression $r + 1$.
**Step:** Replace $r$ by $(r + 1)$: $V(r + 1) = \frac43\pi(r + 1)^3$. Expand the cube with the pattern $(u + 1)^3 = u^3 + 3u^2 + 3u + 1$, so $(r + 1)^3 = r^3 + 3r^2 + 3r + 1$.
**Step:** Subtract $V(r) = \frac43\pi r^3$. Both volumes share the factor $\frac43\pi$, so
$$V(r + 1) - V(r) = \frac43\pi\left(r^3 + 3r^2 + 3r + 1 - r^3\right).$$
**Step:** The $r^3$ terms cancel, leaving $\frac43\pi(3r^2 + 3r + 1)$ cubic inches.
**Step:** Check with $r = 0$: inflating from nothing to radius $1$ needs $V(1) = \frac43\pi$, and the formula gives $\frac43\pi(0 + 0 + 1)$ ✓.

---

:: id=evaluate-function-11 kp=evaluate-function d=4 section=evaluate-function-sec1
? **From Stewart §1.1 #53.** The curve $x + (y - 1)^2 = 0$ is not the graph of a function of $x$, but its **bottom half** is. Find a formula for the function whose graph is the bottom half.

**Answer:** 1-\sqrt{-x}

**Solution:**
**Step:** The whole curve fails the vertical line test: solving for $y$ will give two values for most $x$, one above and one below. Each half, taken alone, gives one $y$ per $x$, so each half is a function. We solve for $y$ and keep the lower value.
**Step:** Isolate the square: $(y - 1)^2 = -x$. This needs $-x \ge 0$, so $x \le 0$.
**Step:** Take square roots, remembering both signs: $y - 1 = \pm\sqrt{-x}$, so $y = 1 \pm \sqrt{-x}$.
**Step:** The plus sign gives the points with $y \ge 1$ (top half) and the minus sign the points with $y \le 1$ (bottom half). So the bottom half is $f(x) = 1 - \sqrt{-x}$, for $x \le 0$.
**Step:** Check: at $x = -4$ we get $y = 1 - 2 = -1$, and indeed $-4 + (-1 - 1)^2 = -4 + 4 = 0$ ✓.

---

:: id=evaluate-function-12 kp=evaluate-function d=4 section=evaluate-function-sec1
? **From Stewart §1.1 #54.** The circle $x^2 + (y - 2)^2 = 4$ is not the graph of a function of $x$, but its **top half** is. Find a formula for the function whose graph is the top half.

**Answer:** 2+\sqrt{4-x^2}

**Solution:**
**Step:** A circle fails the vertical line test, because a vertical line through its middle meets it twice. Keeping only the top half leaves one point above each $x$, so the top half is a function. We solve the equation for $y$ and choose the larger value.
**Step:** Isolate the square: $(y - 2)^2 = 4 - x^2$, which needs $4 - x^2 \ge 0$, that is $-2 \le x \le 2$.
**Step:** Take square roots with both signs: $y - 2 = \pm\sqrt{4 - x^2}$, so $y = 2 \pm \sqrt{4 - x^2}$.
**Step:** The top half has $y \ge 2$ (the centre's height), so we take the plus sign: $f(x) = 2 + \sqrt{4 - x^2}$, for $-2 \le x \le 2$.
**Step:** Check: at $x = 0$ the formula gives $2 + 2 = 4$, the top of the circle of radius $2$ centred at $(0, 2)$ ✓.

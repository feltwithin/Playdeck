:: id=choosing-constant-01 kp=choosing-a-constant d=1 section=choosing-constant-sec1
? **From Stewart §1.8 #45.** For what value of $c$ is $f(x) = \begin{cases} cx^2 + 2x, & x < 2, \\ x^3 - cx, & x \ge 2 \end{cases}$ continuous on $(-\infty, \infty)$?

**Answer:** \frac{2}{3}

**Solution:**
**Step:** Each piece is a polynomial, continuous on its own interval, so the only condition is at the break point $x = 2$: left limit = right limit = $f(2)$.
**Step:** Left: $c \cdot 4 + 4 = 4c + 4$. Right and value: $8 - 2c$.
**Step:** Set them equal: $4c + 4 = 8 - 2c$, so $6c = 4$ and $c = \frac23$.

---

:: id=choosing-constant-02 kp=choosing-a-constant d=2 section=choosing-constant-sec1
? Find $k$ so that $f(x) = \begin{cases} kx - 1, & x \le 3, \\ x^2 + k, & x > 3 \end{cases}$ is continuous everywhere.

**Answer:** 5

**Solution:**
**Step:** Both pieces are polynomials, so continuity can only fail at $x = 3$. There we need the left value to equal the right limit.
**Step:** Left and value: $3k - 1$. Right: $9 + k$.
**Step:** Solve $3k - 1 = 9 + k$: $2k = 10$, so $k = 5$. Check: $15 - 1 = 14 = 9 + 5$ ✓.

---

:: id=choosing-constant-03 kp=choosing-a-constant d=3 section=choosing-constant-sec1
? Find $a$ so that $f(x) = \begin{cases} \dfrac{x^2 - 9}{x - 3}, & x \ne 3, \\ a, & x = 3 \end{cases}$ is continuous at $3$.

**Answer:** 6

**Solution:**
**Step:** Continuity at $3$ needs $f(3) = \lim_{x \to 3} f(x)$. The value is $a$, so we need the limit of the first piece.
**Step:** Substitution gives $\frac00$; factor: $\frac{(x - 3)(x + 3)}{x - 3} = x + 3$ for $x \ne 3$.
**Step:** The simplified form $x + 3$ is a line, so its limit at $3$ is its value: $3 + 3 = 6$.
**Step:** So $a = 6$: the assigned value fills the hole exactly, and the graph becomes the whole line $y = x + 3$.

---

:: id=choosing-constant-04 kp=choosing-a-constant d=3 section=choosing-constant-sec1
? Find $c$ so that $g(x) = \begin{cases} e^{x} + c, & x < 0, \\ \cos x - 2, & x \ge 0 \end{cases}$ is continuous everywhere.

**Answer:** -2

**Solution:**
**Step:** $e^x + c$ and $\cos x - 2$ are continuous everywhere, so only the break point $x = 0$ matters.
**Step:** Left: $e^0 + c = 1 + c$. Right and value: $\cos 0 - 2 = 1 - 2 = -1$.
**Step:** Continuity at $0$ needs the left limit to equal the value: $1 + c = -1$, so $c = -2$.
**Step:** Check: with $c = -2$ the left piece $e^x - 2$ tends to $1 - 2 = -1$ as $x \to 0^-$, matching the value $\cos 0 - 2 = -1$ ✓.

---

:: id=choosing-constant-05 kp=choosing-a-constant d=4 section=choosing-constant-sec2
? **From Stewart §1.8 #46.** Find $a$ and $b$ that make
$$f(x) = \begin{cases} \dfrac{x^2 - 4}{x - 2}, & x < 2, \\ ax^2 - bx + 3, & 2 \le x < 3, \\ 2x - a + b, & x \ge 3 \end{cases}$$
continuous everywhere.

**Input:** $a =$
**Answer:** \frac{1}{2}
**Input:** $b =$
**Answer:** \frac{1}{2}

**Solution:**
**Step:** Two unknowns, two break points: write the continuity equation at $x = 2$ and at $x = 3$.
**Step:** At $2$: the left piece is undefined at $2$ itself, so use its limit, $\frac{(x - 2)(x + 2)}{x - 2} = x + 2 \to 4$. The middle piece gives $4a - 2b + 3$. So $4a - 2b + 3 = 4$, that is $4a - 2b = 1$.
**Step:** At $3$: the middle piece gives $9a - 3b + 3$, the right piece $6 - a + b$. So $9a - 3b + 3 = 6 - a + b$, that is $10a - 4b = 3$.
**Step:** Solve: doubling the first equation gives $8a - 4b = 2$; subtract from the second: $2a = 1$, so $a = \frac12$. Then $4 \cdot \frac12 - 2b = 1$ gives $b = \frac12$.
**Step:** Check at $3$: $\frac92 - \frac32 + 3 = 6$ and $6 - \frac12 + \frac12 = 6$ ✓.

---

:: id=choosing-constant-06 kp=choosing-a-constant d=4 section=choosing-constant-sec2
? Find $a$ and $b$ so that $f(x) = \begin{cases} 2x + a, & x < 1, \\ x^2 + b, & 1 \le x \le 2, \\ ax + 3, & x > 2 \end{cases}$ is continuous everywhere.

**Input:** $a =$
**Answer:** 2
**Input:** $b =$
**Answer:** 3

**Solution:**
**Step:** Two unknowns and two break points: write one continuity equation at each break point, then solve the system.
**Step:** At $x = 1$: left $2 + a$, right and value $1 + b$. So $2 + a = 1 + b$, that is $b = a + 1$.
**Step:** At $x = 2$: left and value $4 + b$, right $2a + 3$. So $4 + b = 2a + 3$, that is $b = 2a - 1$.
**Step:** Equate the two expressions for $b$: $a + 1 = 2a - 1$, so $a = 2$ and $b = 3$.
**Step:** Check both break points: at $1$, $2 + 2 = 4$ and $1 + 3 = 4$ ✓; at $2$, $4 + 3 = 7$ and $4 + 3 = 7$ ✓.

---

:: id=choosing-constant-07 kp=choosing-a-constant d=2 section=choosing-constant-sec1
? **From Stewart §1.6 #51.** Let $g(t) = 4 - \frac12 t$ for $t < 2$ and $g(t) = \sqrt{t + c}$ for $t \ge 2$. Find $c$ so that $g$ is continuous at $2$.

**Answer:** 7

**Solution:**
**Step:** At the break point $t = 2$, the left limit must equal the right limit and the value $g(2)$, which here uses the root piece.
**Step:** Left: $4 - 1 = 3$. Right and value: $\sqrt{2 + c}$.
**Step:** $\sqrt{2 + c} = 3$ gives $2 + c = 9$, so $c = 7$, and the root is defined there since $2 + 7 > 0$.

---

:: id=choosing-constant-08 kp=choosing-a-constant d=5 section=choosing-constant-sec1
? **From Stewart §1.8 #47.** Suppose $f$ and $g$ are continuous functions with $g(2) = 6$ and $\lim_{x \to 2} \big[3f(x) + f(x)g(x)\big] = 36$. Find $f(2)$.

**Answer:** 4

**Solution:**
**Step:** Because $f$ and $g$ are continuous at $2$, every limit at $2$ built from them equals the value at $2$: $\lim_{x \to 2} [3f(x) + f(x)g(x)] = 3f(2) + f(2)g(2)$.
**Step:** Substitute $g(2) = 6$: $3f(2) + 6f(2) = 9f(2)$.
**Step:** The problem says this limit equals $36$, so $9f(2) = 36$, and dividing by $9$ gives $f(2) = 4$.
**Step:** Check: $3 \cdot 4 + 4 \cdot 6 = 12 + 24 = 36$ ✓, so the value $f(2) = 4$ reproduces the given limit.
**Step:** Without continuity we could not replace the limit by values; continuity is exactly the license to substitute.

---

:: id=choosing-constant-09 kp=choosing-a-constant d=3 section=choosing-constant-sec1
? Find $m$ so that $f(x) = \begin{cases} \dfrac{x^2 + 3x - 10}{x - 2}, & x < 2, \\ mx + 1, & x \ge 2 \end{cases}$ is continuous everywhere.

**Answer:** 3

**Solution:**
**Step:** The left piece is a rational function, continuous for $x < 2$; the right piece is a line. So only $x = 2$ matters.
**Step:** Left limit: the formula gives $\frac00$ at $2$, so factor: $\frac{(x + 5)(x - 2)}{x - 2} = x + 5 \to 7$.
**Step:** Right limit and value: the line $mx + 1$ at $x = 2$ gives $2m + 1$.
**Step:** Set the two sides equal, $2m + 1 = 7$, so $2m = 6$ and $m = 3$. Check: $3 \cdot 2 + 1 = 7$ ✓.

---

:: id=choosing-constant-10 kp=choosing-a-constant d=4 section=choosing-constant-sec2
? Let $f(x) = \begin{cases} a\sin x + b, & x < 0, \\ x + 2, & 0 \le x \le \pi, \\ a\cos x + b, & x > \pi. \end{cases}$ Find $a$ and $b$ so that $f$ is continuous everywhere.

**Input:** $a =$
**Answer:** -\pi
**Input:** $b =$
**Answer:** 2

**Solution:**
**Step:** One equation per break point. At $x = 0$: left $a\sin 0 + b = b$, right and value $0 + 2 = 2$. So $b = 2$.
**Step:** At $x = \pi$: left and value $\pi + 2$, right $a\cos\pi + b = -a + b$. So $-a + b = \pi + 2$.
**Step:** Substitute $b = 2$: $-a + 2 = \pi + 2$, so $a = -\pi$.
**Step:** Check at $\pi$: $-(-\pi) + 2 = \pi + 2$ ✓.

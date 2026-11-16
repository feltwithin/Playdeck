:: id=limits-by-factoring-01 kp=limits-by-factoring d=1 section=limits-by-factoring-sec1
? **From Stewart §1.6 #12.** Find $\lim_{x \to -3} \dfrac{x^2 + 3x}{x^2 - x - 12}$.

**Answer:** \frac{3}{7}

**Solution:**
**Step:** Substitute first: the top is $9 - 9 = 0$ and the bottom $9 + 3 - 12 = 0$. $\frac00$ means rewrite: factor and cancel.
**Step:** $\frac{x(x + 3)}{(x - 4)(x + 3)}$; cancel $x + 3$ (allowed, since $x \ne -3$ in a limit) to get $\frac{x}{x - 4}$.
**Step:** Substitute: $\frac{-3}{-7} = \frac37$.

---

:: id=limits-by-factoring-02 kp=limits-by-factoring d=2 section=limits-by-factoring-sec1
? **From Stewart §1.6 #15.** Find $\lim_{t \to -3} \dfrac{t^2 - 9}{2t^2 + 7t + 3}$.

**Answer:** \frac{6}{5}

**Solution:**
**Step:** Substitution gives $\frac{0}{18 - 21 + 3} = \frac00$, so factor both parts. The top is a difference of squares, $(t - 3)(t + 3)$.
**Step:** The bottom must contain $t + 3$ too: $2t^2 + 7t + 3 = (2t + 1)(t + 3)$.
**Step:** Cancel $t + 3$: the quotient is $\frac{t - 3}{2t + 1}$.
**Step:** Substitute $t = -3$: $\frac{-6}{-5} = \frac65$.

---

:: id=limits-by-factoring-03 kp=limits-by-factoring d=2 section=limits-by-factoring-sec1
? **From Stewart §1.6 #16.** Find $\lim_{x \to -1} \dfrac{2x^2 + 3x + 1}{x^2 - 2x - 3}$.

**Answer:** \frac{1}{4}

**Solution:**
**Step:** At $x = -1$: top $2 - 3 + 1 = 0$, bottom $1 + 2 - 3 = 0$. So $\frac00$, and $x + 1$ divides both.
**Step:** Factor: $2x^2 + 3x + 1 = (2x + 1)(x + 1)$ and $x^2 - 2x - 3 = (x - 3)(x + 1)$.
**Step:** Cancel $x + 1$ and substitute: $\frac{2(-1) + 1}{-1 - 3} = \frac{-1}{-4} = \frac14$.

---

:: id=limits-by-factoring-04 kp=limits-by-factoring d=3 section=limits-by-factoring-sec1
? **From Stewart §1.6 #19.** Find $\lim_{x \to -2} \dfrac{x + 2}{x^3 + 8}$.

**Answer:** \frac{1}{12}

**Solution:**
**Step:** Substitution gives $\frac{0}{-8 + 8} = \frac00$. The bottom is a sum of cubes, which always contains the factor $x + 2$ here.
**Step:** Use $x^3 + a^3 = (x + a)(x^2 - ax + a^2)$ with $a = 2$: $x^3 + 8 = (x + 2)(x^2 - 2x + 4)$.
**Step:** Cancel $x + 2$: the quotient is $\frac{1}{x^2 - 2x + 4}$.
**Step:** Substitute: $\frac{1}{4 + 4 + 4} = \frac{1}{12}$.

---

:: id=limits-by-factoring-05 kp=limits-by-factoring d=3 section=limits-by-factoring-sec1
? **From Stewart §1.6 #20.** Find $\lim_{t \to 1} \dfrac{t^4 - 1}{t^3 - 1}$.

**Answer:** \frac{4}{3}

**Solution:**
**Step:** Substitution gives $\frac00$, so $t - 1$ divides both. Factor each completely.
**Step:** $t^4 - 1 = (t^2 - 1)(t^2 + 1) = (t - 1)(t + 1)(t^2 + 1)$, and $t^3 - 1 = (t - 1)(t^2 + t + 1)$.
**Step:** Cancel $t - 1$: $\frac{(t + 1)(t^2 + 1)}{t^2 + t + 1}$.
**Step:** Substitute $t = 1$: $\frac{2 \cdot 2}{3} = \frac43$.

---

:: id=limits-by-factoring-06 kp=limits-by-factoring d=2 section=limits-by-factoring-sec1
? **From Stewart §1.6 #14.** What is $\lim_{x \to 4} \dfrac{x^2 + 3x}{x^2 - x - 12}$?

1. $\frac{4}{7}$
2. $1$
3. $0$
4. It does not exist: the top tends to $28$ and the bottom to $0$.
5. $\frac{3}{7}$

**Correct:** 4

**Solution:**
**Step:** Always substitute first to see which case you are in. At $x = 4$ the top is $16 + 12 = 28$ and the bottom $16 - 4 - 12 = 0$.
**Step:** Non-zero over zero is not $\frac00$: the top has no factor $x - 4$, so nothing cancels.
**Step:** The quotient grows without bound near $4$ (with opposite signs on the two sides), so the limit does not exist. Options 1 and 5 come from cancelling a factor that is not there.

---

:: id=limits-by-factoring-07 kp=limits-by-factoring d=2 section=limits-by-factoring-sec2
? **From Stewart §1.6 #18.** Find $\lim_{h \to 0} \dfrac{(2 + h)^3 - 8}{h}$.

**Answer:** 12

**Solution:**
**Step:** Substitution gives $\frac00$. Expand the cube so the constant term can cancel: $(2 + h)^3 = 8 + 12h + 6h^2 + h^3$.
**Step:** The top is $12h + 6h^2 + h^3 = h(12 + 6h + h^2)$.
**Step:** Cancel $h$ (allowed, since $h \ne 0$ in the limit) to get $12 + 6h + h^2$, then set $h = 0$: the limit is $12$.

---

:: id=limits-by-factoring-08 kp=limits-by-factoring d=3 section=limits-by-factoring-sec2
? **From Stewart §1.5 #22.** Find $\lim_{h \to 0} \dfrac{(2 + h)^5 - 32}{h}$.

**Answer:** 80

**Solution:**
**Step:** Substitution gives $\frac00$. Expand $(2 + h)^5$ with the binomial theorem; only the terms up to $h^1$ will survive the limit, but all terms need an $h$ to cancel.
**Step:** $(2 + h)^5 = 32 + 5 \cdot 2^4 h + 10 \cdot 2^3 h^2 + 10 \cdot 2^2 h^3 + 5 \cdot 2 h^4 + h^5 = 32 + 80h + 80h^2 + 40h^3 + 10h^4 + h^5$.
**Step:** Subtract $32$ and divide by $h$: $80 + 80h + 40h^2 + 10h^3 + h^4$.
**Step:** Set $h = 0$: the limit is $80$. (It is the slope of $x^5$ at $x = 2$, which will be $5 \cdot 2^4 = 80$.)

---

:: id=limits-by-factoring-09 kp=limits-by-factoring d=4 section=limits-by-factoring-sec1
? **From Stewart §1.5 #24.** Find $\lim_{p \to -1} \dfrac{1 + p^9}{1 + p^{15}}$.

**Answer:** \frac{3}{5}

**Solution:**
**Step:** At $p = -1$: $1 + (-1)^9 = 0$ and $1 + (-1)^{15} = 0$. So $\frac00$, and $p + 1$ divides both.
**Step:** An odd power plus one factors as $1 + p^n = (1 + p)(1 - p + p^2 - \dots + p^{n - 1})$, a bracket with $n$ alternating terms.
**Step:** Cancel $1 + p$. At $p = -1$, every term of each bracket equals $+1$ (the signs and the powers of $-1$ cancel), so the brackets are $9$ and $15$.
**Step:** The limit is $\frac{9}{15} = \frac35$.
**Step:** Check numerically: at $p = -0.99$ the quotient is about $0.61$, close to $0.6$ ✓.

---

:: id=limits-by-factoring-10 kp=limits-by-factoring d=4 section=limits-by-factoring-sec1
? **From Stewart §1.6 #28.** Find $\lim_{x \to 2} \dfrac{x^2 - 4x + 4}{x^4 - 3x^2 - 4}$.

**Answer:** 0

**Solution:**
**Step:** Substitution gives $\frac{0}{16 - 12 - 4} = \frac00$. Factor both parts.
**Step:** The top is a perfect square: $(x - 2)^2$. The bottom is a quadratic in $x^2$: $x^4 - 3x^2 - 4 = (x^2 - 4)(x^2 + 1) = (x - 2)(x + 2)(x^2 + 1)$.
**Step:** Cancel one factor $x - 2$: $\frac{x - 2}{(x + 2)(x^2 + 1)}$.
**Step:** Now substitute: $\frac{0}{4 \cdot 5} = 0$. The top had $x - 2$ twice and the bottom only once, so a zero remains on top.

---

:: id=limits-by-factoring-11 kp=limits-by-factoring d=5 section=limits-by-factoring-sec1
? **From Stewart §1.6 #65.** Find the number $a$ for which $\lim_{x \to -2} \dfrac{3x^2 + ax + a + 3}{x^2 + x - 2}$ exists, and the value of the limit.

**Input:** $a =$
**Answer:** 15
**Input:** limit $=$
**Answer:** -1

**Solution:**
**Step:** The bottom $x^2 + x - 2 = (x + 2)(x - 1)$ is $0$ at $x = -2$. For the limit to exist (be finite), the top must also be $0$ there; otherwise we get non-zero over zero.
**Step:** Set the top to $0$ at $x = -2$: $12 - 2a + a + 3 = 0$, so $15 - a = 0$ and $a = 15$.
**Step:** With $a = 15$ the top is $3x^2 + 15x + 18 = 3(x^2 + 5x + 6) = 3(x + 2)(x + 3)$.
**Step:** Cancel $x + 2$: $\frac{3(x + 3)}{x - 1}$, which at $x = -2$ gives $\frac{3}{-3} = -1$.
**Step:** So $a = 15$ and the limit is $-1$.

---

:: id=limits-by-factoring-12 kp=limits-by-factoring d=3 section=limits-by-factoring-sec1
? **From Stewart Ch. 1 Review #33.** Find $\lim_{u \to 1} \dfrac{u^4 - 1}{u^3 + 5u^2 - 6u}$.

**Answer:** \frac{4}{7}

**Solution:**
**Step:** At $u = 1$: top $0$, bottom $1 + 5 - 6 = 0$. So $\frac00$; factor out $u - 1$ from both.
**Step:** Top: $u^4 - 1 = (u - 1)(u + 1)(u^2 + 1)$. Bottom: $u(u^2 + 5u - 6) = u(u + 6)(u - 1)$.
**Step:** Cancel $u - 1$: $\frac{(u + 1)(u^2 + 1)}{u(u + 6)}$.
**Step:** Substitute $u = 1$: $\frac{2 \cdot 2}{1 \cdot 7} = \frac47$.

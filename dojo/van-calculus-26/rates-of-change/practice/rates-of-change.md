:: id=rates-of-change-01 kp=rates-of-change d=1 section=rates-of-change-sec2
? **From Stewart §1.4 #5.** A ball thrown upward has height $y = 40t - 16t^2$ feet after $t$ seconds. Find its average velocity over $[2, 2.1]$, in ft/s.

**Answer:** -25.6

**Solution:**
**Step:** Average velocity is the change in position divided by the time elapsed: $\frac{y(2.1) - y(2)}{0.1}$.
**Step:** $y(2) = 80 - 64 = 16$ and $y(2.1) = 84 - 16 \cdot 4.41 = 84 - 70.56 = 13.44$, so the change is $-2.56$ ft.
**Step:** Dividing by $0.1$ s gives $-25.6$ ft/s: on average the ball moves down at $25.6$ ft/s over this interval.

---

:: id=rates-of-change-02 kp=rates-of-change d=2 section=rates-of-change-sec2
? **From Stewart §2.1 #13.** For the same ball, $y = 40t - 16t^2$, find the instantaneous velocity at $t = 2$, in ft/s.

**Answer:** -24

**Solution:**
**Step:** The velocity is the limit of the average velocity: $v(2) = \lim_{h \to 0} \frac{y(2 + h) - y(2)}{h}$.
**Step:** Expand: $y(2 + h) = 80 + 40h - 16(4 + 4h + h^2) = 16 - 24h - 16h^2$, and $y(2) = 16$.
**Step:** The quotient is $\frac{-24h - 16h^2}{h} = -24 - 16h$, which tends to $-24$ as $h \to 0$. So $v(2) = -24$ ft/s.

---

:: id=rates-of-change-03 kp=rates-of-change d=2 section=rates-of-change-sec1
? **From Stewart §1.4 #3.** The point $P(2, -1)$ lies on $y = \dfrac{1}{1 - x}$. Find the slope of the tangent at $P$.

**Answer:** 1

**Solution:**
**Step:** The tangent slope is the limit of secant slopes: $m = \lim_{x \to 2} \frac{f(x) - f(2)}{x - 2}$ with $f(x) = \frac{1}{1 - x}$ and $f(2) = -1$.
**Step:** Combine the top: $\frac{1}{1 - x} + 1 = \frac{1 + 1 - x}{1 - x} = \frac{2 - x}{1 - x}$.
**Step:** Divide by $x - 2$: since $2 - x = -(x - 2)$, the secant slope is $\frac{-1}{1 - x} = \frac{1}{x - 1}$.
**Step:** As $x \to 2$ this tends to $\frac{1}{1} = 1$. So the tangent line is $y = (x - 2) - 1 = x - 3$.

---

:: id=rates-of-change-04 kp=rates-of-change d=3 section=rates-of-change-sec2
? **From Stewart §2.1 #14.** On Mars, a rock thrown upward has height $H = 10t - 1.86t^2$ metres after $t$ seconds. Find its velocity after $1$ second, in m/s.

**Answer:** 6.28

**Solution:**
**Step:** Velocity is the limit of the average velocity, $v(1) = \lim_{h \to 0} \frac{H(1 + h) - H(1)}{h}$.
**Step:** $H(1) = 10 - 1.86 = 8.14$. And $H(1 + h) = 10 + 10h - 1.86(1 + 2h + h^2) = 8.14 + 6.28h - 1.86h^2$.
**Step:** The quotient is $\frac{6.28h - 1.86h^2}{h} = 6.28 - 1.86h$.
**Step:** As $h \to 0$ it tends to $6.28$ m/s: the rock is still rising after one second.

---

:: id=rates-of-change-05 kp=rates-of-change d=3 section=rates-of-change-sec2
? **From Stewart §2.1 #15.** A particle moves with $s = \dfrac{1}{t^2}$ metres after $t$ seconds. Find its velocity at $t = 2$, in m/s.

**Answer:** -\frac{1}{4}

**Solution:**
**Step:** Find the velocity at a general time $a$ first, $v(a) = \lim_{h \to 0} \frac{s(a + h) - s(a)}{h}$, then put $a = 2$.
**Step:** Combine the top: $\frac{1}{(a + h)^2} - \frac{1}{a^2} = \frac{a^2 - (a + h)^2}{a^2(a + h)^2} = \frac{-2ah - h^2}{a^2(a + h)^2}$.
**Step:** Divide by $h$: $\frac{-2a - h}{a^2(a + h)^2}$, which tends to $\frac{-2a}{a^4} = -\frac{2}{a^3}$.
**Step:** At $a = 2$: $v(2) = -\frac{2}{8} = -\frac14$ m/s. The negative sign means the particle moves back towards the origin.

---

:: id=rates-of-change-06 kp=rates-of-change d=2 section=rates-of-change-sec2
? **From Stewart §2.1 #16.** A particle has position $s = \frac12 t^2 - 6t + 23$ feet. Find its average velocity over $[8, 10]$, in ft/s.

**Answer:** 3

**Solution:**
**Step:** Average velocity is $\frac{s(10) - s(8)}{10 - 8}$, the slope of the secant of the position graph.
**Step:** $s(10) = 50 - 60 + 23 = 13$ and $s(8) = 32 - 48 + 23 = 7$.
**Step:** So the average velocity is $\frac{13 - 7}{2} = 3$ ft/s.

---

:: id=rates-of-change-07 kp=rates-of-change d=4 section=rates-of-change-sec2
? **From Stewart §2.1 #16.** For $s = \frac12 t^2 - 6t + 23$, find the instantaneous velocity at $t = 8$, in ft/s.

**Answer:** 2

**Solution:**
**Step:** The instantaneous velocity is $v(8) = \lim_{h \to 0} \frac{s(8 + h) - s(8)}{h}$, with $s(8) = 7$.
**Step:** Expand: $s(8 + h) = \frac12(64 + 16h + h^2) - 48 - 6h + 23 = 7 + 2h + \frac12 h^2$.
**Step:** The quotient is $\frac{2h + \frac12 h^2}{h} = 2 + \frac12 h$.
**Step:** As $h \to 0$, $v(8) = 2$ ft/s. It lies between the average velocities on $[6, 8]$ (which is $1$) and on $[8, 10]$ (which is $3$), as it should.

---

:: id=rates-of-change-08 kp=rates-of-change d=3 section=rates-of-change-sec2
? **From Stewart §2.1 #43.** A particle moves with $s = 80t - 6t^2$ metres. Find its velocity at $t = 4$, in m/s.

**Answer:** 32

**Solution:**
**Step:** Use the limit definition of velocity at $t = 4$: $\lim_{h \to 0} \frac{s(4 + h) - s(4)}{h}$.
**Step:** $s(4) = 320 - 96 = 224$. $s(4 + h) = 320 + 80h - 6(16 + 8h + h^2) = 224 + 32h - 6h^2$.
**Step:** The quotient is $32 - 6h$, which tends to $32$.
**Step:** So $v(4) = 32$ m/s; the speed is also $32$ m/s, because the velocity is positive.

---

:: id=rates-of-change-09 kp=rates-of-change d=4 section=rates-of-change-sec1
? **From Stewart §2.1 #51.** A company's cost of producing $x$ units is $C(x) = 5000 + 10x + 0.05x^2$ dollars. Find the average rate of change of $C$ when production goes from $100$ to $105$ units, in dollars per unit.

**Answer:** 20.25

**Solution:**
**Step:** The average rate of change over $[100, 105]$ is $\frac{C(105) - C(100)}{105 - 100}$.
**Step:** $C(100) = 5000 + 1000 + 500 = 6500$. $C(105) = 5000 + 1050 + 0.05 \cdot 11025 = 6050 + 551.25 = 6601.25$.
**Step:** The change is $101.25$ dollars over $5$ units, so the rate is $\frac{101.25}{5} = 20.25$ dollars per unit.
**Step:** As the interval shrinks the average rate approaches the instantaneous rate $C'(100) = 20$ dollars per unit (the marginal cost).

---

:: id=rates-of-change-10 kp=rates-of-change d=5 section=rates-of-change-sec1
? **From Stewart §2.1 #51.** With $C(x) = 5000 + 10x + 0.05x^2$, find the instantaneous rate of change of $C$ at $x = 100$, in dollars per unit.

**Answer:** 20

**Solution:**
**Step:** The instantaneous rate is the limit of the average rate: $\lim_{h \to 0} \frac{C(100 + h) - C(100)}{h}$.
**Step:** $C(100 + h) = 5000 + 1000 + 10h + 0.05(10000 + 200h + h^2) = 6500 + 20h + 0.05h^2$.
**Step:** Subtract $C(100) = 6500$ and divide by $h$: $20 + 0.05h$.
**Step:** As $h \to 0$ the rate tends to $20$ dollars per unit.
**Step:** Compare: over $[100, 105]$ the average was $20.25$ and over $[100, 101]$ it is $20.05$; they approach $20$ from above.

---

:: id=rates-of-change-11 kp=rates-of-change d=1 section=rates-of-change-sec1
? **From Stewart Ch. 2 Review #1.** The position of a particle is $s = 1 + 2t + \frac14 t^2$ metres. Find its average velocity over $[1, 3]$, in m/s.

**Answer:** 3

**Solution:**
**Step:** Average velocity over $[1, 3]$ is $\frac{s(3) - s(1)}{3 - 1}$.
**Step:** $s(3) = 1 + 6 + \frac94 = 9.25$ and $s(1) = 1 + 2 + \frac14 = 3.25$.
**Step:** So the average velocity is $\frac{9.25 - 3.25}{2} = \frac{6}{2} = 3$ m/s, the slope of the secant joining the two points of the position graph.

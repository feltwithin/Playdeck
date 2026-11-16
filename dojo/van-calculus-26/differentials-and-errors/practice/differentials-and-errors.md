:: id=differentials-and-errors-01 kp=differentials-and-errors d=1 section=differentials-and-errors-sec1
? **From Stewart §2.9 #11.** The differential of $y = (x^2 - 3)^{-2}$ has the form $dy = (\dots)\,dx$. Enter the expression that multiplies $dx$.

**Answer:** -\frac{4x}{(x^2-3)^3}

**Solution:**
**Step:** The differential is $dy = f'(x)\,dx$, so the expression multiplying $dx$ is just the derivative $f'(x)$.
**Step:** By the Chain Rule with inner function $x^2 - 3$: $f'(x) = -2(x^2 - 3)^{-3}\cdot 2x$.
**Step:** So $dy = -\frac{4x}{(x^2 - 3)^3}\,dx$, and the factor is $-\frac{4x}{(x^2 - 3)^3}$.

---

:: id=differentials-and-errors-02 kp=differentials-and-errors d=2 section=differentials-and-errors-sec1
? **From Stewart §2.9 #15.** For $y = \tan x$, find $dy$ when $x = \frac\pi4$ and $dx = -0.1$.

**Answer:** -0.2
**Tolerance:** 0.0005

**Solution:**
**Step:** The differential is $dy = \sec^2 x\,dx$, because $(\tan x)' = \sec^2 x$.
**Step:** At $x = \frac\pi4$: $\cos\frac\pi4 = \frac{1}{\sqrt2}$, so $\sec^2\frac\pi4 = 2$.
**Step:** Multiply by the change: $dy = 2\cdot(-0.1) = -0.2$. A negative $dx$ on an increasing function gives a negative $dy$.

---

:: id=differentials-and-errors-03 kp=differentials-and-errors d=2 section=differentials-and-errors-sec1
? **From Stewart §2.9 #17.** For $y = \sqrt{3 + x^2}$, find $dy$ when $x = 1$ and $dx = -0.1$.

**Answer:** -0.05
**Tolerance:** 0.0005

**Solution:**
**Step:** By the Chain Rule, $f'(x) = \frac{2x}{2\sqrt{3 + x^2}} = \frac{x}{\sqrt{3 + x^2}}$.
**Step:** At $x = 1$: $f'(1) = \frac{1}{\sqrt4} = \frac12$.
**Step:** Multiply by the change: $dy = \frac12\cdot(-0.1) = -0.05$. The actual change, $\sqrt{3.81} - 2 \approx -0.048$, is close to it.

---

:: id=differentials-and-errors-04 kp=differentials-and-errors d=2 section=differentials-and-errors-sec1
? **From Stewart §2.9 #19.** For $y = x^2 - 4x$, $x = 3$ and $\Delta x = 0.5$, find the actual change $\Delta y$.

**Answer:** 1.25
**Tolerance:** 0.0005

**Solution:**
**Step:** The actual change is new value minus old value: $\Delta y = f(3.5) - f(3)$.
**Step:** $f(3.5) = 12.25 - 14 = -1.75$ and $f(3) = 9 - 12 = -3$.
**Step:** So $\Delta y = -1.75 - (-3) = 1.25$. For comparison, the differential is $dy = (2x - 4)\,dx = 2\cdot 0.5 = 1$.

---

:: id=differentials-and-errors-05 kp=differentials-and-errors d=3 section=differentials-and-errors-sec1
? **From Stewart §2.9 #18.** For $y = \dfrac{x + 1}{x - 1}$, find $dy$ when $x = 2$ and $dx = 0.05$.

**Answer:** -0.1
**Tolerance:** 0.0005

**Solution:**
**Step:** Differentiate with the Quotient Rule: $f'(x) = \frac{(x - 1) - (x + 1)}{(x - 1)^2} = -\frac{2}{(x - 1)^2}$.
**Step:** At $x = 2$: $f'(2) = -\frac{2}{1} = -2$.
**Step:** Multiply by the change: $dy = -2\cdot 0.05 = -0.1$.
**Step:** Check with the actual change: $f(2.05) - f(2) = \frac{3.05}{1.05} - 3 \approx -0.095$, close to $dy$.

---

:: id=differentials-and-errors-06 kp=differentials-and-errors d=3 section=differentials-and-errors-sec1
? **From Stewart §2.9 #16.** For $y = \cos\pi x$, find $dy$ when $x = \frac13$ and $dx = -0.02$. Give three decimal places.

**Answer:** 0.054
**Tolerance:** 0.0005

**Solution:**
**Step:** By the Chain Rule, $f'(x) = -\pi\sin\pi x$.
**Step:** At $x = \frac13$: $\sin\frac\pi3 = \frac{\sqrt3}{2}$, so $f'\left(\frac13\right) = -\frac{\pi\sqrt3}{2}$.
**Step:** Multiply by the change: $dy = -\frac{\pi\sqrt3}{2}\cdot(-0.02) = 0.01\pi\sqrt3$.
**Step:** Numerically, $0.01\cdot 3.14159\cdot 1.73205 \approx 0.054$. The two minus signs cancel, so $y$ increases.

---

:: id=differentials-and-errors-07 kp=differentials-and-errors d=3 section=differentials-and-errors-sec1
? **From Stewart §2.9 #12.** The differential of $y = \theta^2\sin 2\theta$ has the form $dy = (\dots)\,d\theta$. Enter the expression that multiplies $d\theta$.

**Answer:** 2\theta\sin(2\theta)+2\theta^2\cos(2\theta)

**Solution:**
**Step:** The factor multiplying $d\theta$ is the derivative $\frac{dy}{d\theta}$.
**Step:** The function is a product of $\theta^2$ and $\sin 2\theta$, so use the Product Rule.
**Step:** The second factor needs the Chain Rule: $(\sin 2\theta)' = 2\cos 2\theta$.
**Step:** So $\frac{dy}{d\theta} = 2\theta\sin 2\theta + \theta^2\cdot 2\cos 2\theta$, and $dy = \big(2\theta\sin 2\theta + 2\theta^2\cos 2\theta\big)\,d\theta$.

---

:: id=differentials-and-errors-08 kp=differentials-and-errors d=3 section=differentials-and-errors-sec2
? **From Stewart §2.9 #31.** The edge of a cube is measured as $30$ cm with a possible error of $0.1$ cm. Use differentials to estimate the maximum possible error in the computed volume, in cm³.

**Answer:** 270

**Solution:**
**Step:** The volume is $V = x^3$, so the differential is $dV = 3x^2\,dx$.
**Step:** Substitute $x = 30$ and $dx = 0.1$: $dV = 3\cdot 900\cdot 0.1$.
**Step:** So the maximum error is about $270$ cm³.
**Step:** As a relative error that is $\frac{270}{27\,000} = 0.01 = 1\%$, three times the $\frac{0.1}{30} \approx 0.33\%$ error in the edge.

---

:: id=differentials-and-errors-09 kp=differentials-and-errors d=3 section=differentials-and-errors-sec2
? **From Stewart §2.9 #32.** The radius of a circular disk is $24$ cm, with a possible error of $0.2$ cm. Use differentials to estimate the maximum error in the computed area, in cm². Give an exact answer in terms of $\pi$.

**Answer:** 9.6\pi

**Solution:**
**Step:** The area is $A = \pi r^2$, so the differential is $dA = 2\pi r\,dr$.
**Step:** Substitute $r = 24$ and $dr = 0.2$: $dA = 2\pi\cdot 24\cdot 0.2$.
**Step:** So the maximum error is $9.6\pi \approx 30.2$ cm², in the same units as the area.
**Step:** The relative error is $\frac{dA}{A} = 2\cdot\frac{0.2}{24} = \frac{1}{60} \approx 1.7\%$.

---

:: id=differentials-and-errors-10 kp=differentials-and-errors d=4 section=differentials-and-errors-sec2
? **From Stewart §2.9 #31.** The edge of a cube is measured as $30$ cm with a possible error of $0.1$ cm. Use differentials to estimate the maximum error in the computed **surface area**, in cm².

**Answer:** 36

**Solution:**
**Step:** A cube has six square faces, so its surface area is $S = 6x^2$.
**Step:** Differentiate: $dS = 12x\,dx$.
**Step:** Substitute $x = 30$ and $dx = 0.1$: $dS = 12\cdot 30\cdot 0.1 = 36$ cm².
**Step:** The relative error is $\frac{36}{5400} = \frac{1}{150} \approx 0.67\%$, twice the error in the edge, because $S$ depends on the square of $x$.

---

:: id=differentials-and-errors-11 kp=differentials-and-errors d=4 section=differentials-and-errors-sec2
? **From Stewart §2.9 #33.** The circumference of a sphere is measured as $84$ cm with a possible error of $0.5$ cm. Use differentials to estimate the maximum error in the computed surface area, in cm². Give an exact answer.

**Answer:** \frac{84}{\pi}

**Solution:**
**Step:** The measurement is the circumference $C = 2\pi r$, so convert it to the radius: $r = \frac{84}{2\pi} = \frac{42}{\pi}$, with error $dr = \frac{0.5}{2\pi} = \frac{1}{4\pi}$.
**Step:** The surface area is $S = 4\pi r^2$, so $dS = 8\pi r\,dr$.
**Step:** Substitute: $dS = 8\pi\cdot\frac{42}{\pi}\cdot\frac{1}{4\pi} = \frac{336}{4\pi}$.
**Step:** So the maximum error is $\frac{84}{\pi} \approx 26.7$ cm².

---

:: id=differentials-and-errors-12 kp=differentials-and-errors d=4 section=differentials-and-errors-sec2
? **From Stewart §2.9 #34.** Use differentials to estimate the amount of paint, in m³, needed to apply a coat $0.05$ cm thick to a hemispherical dome with diameter $50$ m. Give an exact answer in terms of $\pi$.

**Answer:** 0.625\pi

**Solution:**
**Step:** The paint is a thin shell, so its volume is the change in the dome's volume when the radius grows by the thickness: $dV$ with $V = \frac23\pi r^3$.
**Step:** Work in metres: $r = 25$ m and $dr = 0.05$ cm $= 0.0005$ m. Mixing units is the usual mistake here.
**Step:** Differentiate: $dV = 2\pi r^2\,dr = 2\pi\cdot 625\cdot 0.0005$.
**Step:** So about $0.625\pi \approx 1.96$ m³ of paint is needed.

---

:: id=differentials-and-errors-13 kp=differentials-and-errors d=5 section=differentials-and-errors-sec2
? **From Stewart §2.9 #36.** One side of a right triangle is known to be $20$ cm long, and the opposite angle is measured as $30^\circ$ with a possible error of $\pm1^\circ$. Use differentials to estimate the error in the computed hypotenuse, in cm, to two decimal places.

**Answer:** 1.21
**Tolerance:** 0.005

**Solution:**
**Step:** With angle $\theta$ opposite the side of $20$, $\sin\theta = \frac{20}{h}$, so the hypotenuse is $h = \frac{20}{\sin\theta} = 20\csc\theta$.
**Step:** Differentiate: $dh = -20\csc\theta\cot\theta\,d\theta$. The error in the angle must be in radians: $d\theta = 1^\circ = \frac{\pi}{180}$.
**Step:** At $\theta = \frac\pi6$: $\csc\frac\pi6 = 2$ and $\cot\frac\pi6 = \sqrt3$, so $|dh| = 20\cdot 2\sqrt3\cdot\frac{\pi}{180} = \frac{2\sqrt3\pi}{9}$.
**Step:** Numerically, $\frac{2\cdot 1.73205\cdot 3.14159}{9} \approx 1.21$ cm.
**Step:** The relative error is $\frac{dh}{h} = \cot\theta\,d\theta = \sqrt3\cdot\frac{\pi}{180} \approx 0.03$, about $3\%$ of $h = 40$ cm.

:: id=lines-and-linear-models-01 kp=lines-and-linear-models d=2 section=lines-and-linear-models-sec1
? **From Stewart §1.1 #51.** Find a formula for the line segment joining $(1, -3)$ and $(5, 7)$. Enter the right-hand side of $y = mx + b$ (the segment is the part with $1 \le x \le 5$).

**Answer:** \frac{5}{2}x-\frac{11}{2}

**Solution:**
**Step:** A segment is a piece of a line, so first find the line through the two endpoints. Its slope is $m = \frac{y_2 - y_1}{x_2 - x_1} = \frac{7 - (-3)}{5 - 1} = \frac{10}{4} = \frac52$.
**Step:** Point-slope form through $(1, -3)$: $y = \frac52(x - 1) - 3 = \frac52 x - \frac52 - 3 = \frac52 x - \frac{11}{2}$.
**Step:** Check the other end: $x = 5$ gives $\frac{25}{2} - \frac{11}{2} = 7$ ✓. The segment is this line restricted to $1 \le x \le 5$.

---

:: id=lines-and-linear-models-02 kp=lines-and-linear-models d=2 section=lines-and-linear-models-sec1
? **From Stewart §1.1 #52.** Find a formula for the line segment joining $(-5, 10)$ and $(7, -10)$. Enter the right-hand side of $y = mx + b$.

**Answer:** -\frac{5}{3}x+\frac{5}{3}

**Solution:**
**Step:** Find the line through the endpoints. The slope is $m = \frac{-10 - 10}{7 - (-5)} = \frac{-20}{12} = -\frac53$: the line falls.
**Step:** Point-slope form through $(-5, 10)$: $y = -\frac53(x + 5) + 10 = -\frac53 x - \frac{25}{3} + \frac{30}{3} = -\frac53 x + \frac53$.
**Step:** Check with $(7, -10)$: $-\frac{35}{3} + \frac53 = -\frac{30}{3} = -10$ ✓. The segment is the part with $-5 \le x \le 7$.

---

:: id=lines-and-linear-models-03 kp=lines-and-linear-models d=1 section=lines-and-linear-models-sec1
? **From Stewart §1.2 #7(c).** Find the linear function with slope $2$ whose graph passes through $(2, 1)$. Enter the right-hand side of $y = mx + b$.

**Answer:** 2x-3

**Solution:**
**Step:** When the slope and one point are known, use point-slope form $y = m(x - x_A) + y_A$, with $m = 2$ and $(x_A, y_A) = (2, 1)$.
**Step:** Substitute: $y = 2(x - 2) + 1 = 2x - 4 + 1 = 2x - 3$.
**Step:** Check: at $x = 2$, $2 \cdot 2 - 3 = 1$ ✓, and the coefficient of $x$ is the slope $2$ ✓.

---

:: id=lines-and-linear-models-04 kp=lines-and-linear-models d=2 section=lines-and-linear-models-sec1
? **From Stewart §1.2 #8.** What do all members of the family of linear functions $f(x) = 1 + m(x + 3)$ have in common?

1. They all have slope $1$.
2. They all pass through the point $(-3, 1)$.
3. They all pass through the point $(3, 1)$.
4. They all have $y$-intercept $1$.
5. They are all parallel.

**Correct:** 2

**Solution:**
**Step:** Compare with point-slope form $y = m(x - x_A) + y_A$. Here $x - x_A = x + 3$ means $x_A = -3$, and the added constant is $y_A = 1$.
**Step:** So every member is the line of slope $m$ through $(-3, 1)$. Check: $f(-3) = 1 + m \cdot 0 = 1$ for every $m$.
**Step:** The slope $m$ varies, so the lines are not parallel (option 5) and do not share a slope (option 1). Their $y$-intercept is $f(0) = 1 + 3m$, which changes with $m$. Option 3 misreads the sign inside the bracket.

---

:: id=lines-and-linear-models-05 kp=lines-and-linear-models d=2 section=lines-and-linear-models-sec2
? **From Stewart §1.2 #12.** The global average surface temperature is modelled by $T = 0.02t + 8.50$, where $T$ is in °C and $t$ is years since 1900. Use the model to predict the temperature, in °C, in the year 2100.

**Answer:** 12.5

**Solution:**
**Step:** In a linear model the slope is the rate (here $0.02$ °C per year) and the intercept the value at $t = 0$ (here $8.50$ °C in 1900). To predict, substitute the input.
**Step:** The input is years **since 1900**, so 2100 is $t = 200$, not $2100$.
**Step:** $T = 0.02 \cdot 200 + 8.50 = 4 + 8.50 = 12.5$ °C. Substituting $t = 2100$ would give a meaningless $50.5$ °C.

---

:: id=lines-and-linear-models-06 kp=lines-and-linear-models d=3 section=lines-and-linear-models-sec2
? **From Stewart §1.2 #13.** For a child of age $a$ years, a drug dose is $c = 0.0417D(a + 1)$ mg, where $D$ is the adult dose. Take $D = 200$ mg. What is the dose, in mg, for a newborn ($a = 0$)?

**Answer:** 8.34

**Solution:**
**Step:** With $D = 200$, the dose is $c = 0.0417 \cdot 200 \cdot (a + 1) = 8.34(a + 1) = 8.34a + 8.34$. This is linear in $a$, with slope $8.34$ mg per year of age.
**Step:** A newborn has $a = 0$, so the dose is the intercept of the line.
**Step:** $c(0) = 8.34 \cdot 1 = 8.34$ mg.
**Step:** Interpretation: the dose starts at $8.34$ mg at birth and rises by $8.34$ mg with every year of age. Here slope and intercept happen to be equal because of the factor $a + 1$.

---

:: id=lines-and-linear-models-07 kp=lines-and-linear-models d=2 section=lines-and-linear-models-sec2
? **From Stewart §1.2 #16.** Jason leaves Detroit at 2:00 pm and drives at a constant speed west along I-94. He passes Ann Arbor, $40$ mi from Detroit, at 2:50 pm. Express the distance $d$ travelled, in miles, as a function of the time $t$ elapsed, in hours. Enter the right-hand side of $d = \dots$

**Answer:** 48t

**Solution:**
**Step:** Constant speed means a linear model $d = mt + b$, where the slope $m$ is the speed. At $t = 0$ he has travelled nothing, so $b = 0$.
**Step:** Convert the time to hours: $50$ minutes is $\frac{50}{60} = \frac56$ h. So the slope is $m = \frac{40}{5/6} = 48$ mi/h.
**Step:** So $d = 48t$. Using minutes by mistake would give a slope of $0.8$ mi per minute, which is the same speed in other units, but the question asks for hours.

---

:: id=lines-and-linear-models-08 kp=lines-and-linear-models d=4 section=lines-and-linear-models-sec2
? **From Stewart §1.2 #17.** Crickets chirp $113$ times per minute at $70$ °F and $173$ times per minute at $80$ °F. Assuming the temperature $T$ is a linear function of the number $N$ of chirps per minute, estimate the temperature, in °F, when they chirp $150$ times per minute.

**Answer:** \frac{457}{6}
**Tolerance:** 0.06

**Solution:**
**Step:** Identify the variables carefully: the **output** is the temperature $T$ and the **input** is the chirp rate $N$. So the model is $T = mN + b$, and the data points are $(N, T) = (113, 70)$ and $(173, 80)$.
**Step:** The slope is $m = \frac{80 - 70}{173 - 113} = \frac{10}{60} = \frac16$ °F per chirp per minute.
**Step:** Point-slope form: $T = \frac16(N - 113) + 70$.
**Step:** At $N = 150$: $T = \frac{37}{6} + 70 = \frac{457}{6} \approx 76.2$ °F.
**Step:** Check: $150$ lies between $113$ and $173$, so $T$ should lie between $70$ and $80$ ✓. Modelling $N$ as a function of $T$ would give the slope $6$ and invite an upside-down calculation.

---

:: id=lines-and-linear-models-09 kp=lines-and-linear-models d=2 section=lines-and-linear-models-sec2
? **From Stewart §1.2 #18.** A factory finds it costs $\$2200$ to make $100$ chairs in one day and $\$4800$ to make $300$ chairs in one day. Assuming the relation is linear, express the cost $C$ as a function of the number $x$ of chairs.

**Answer:** 13x+900

**Solution:**
**Step:** Model $C = mx + b$. The data give two equations: $2200 = 100m + b$ and $4800 = 300m + b$.
**Step:** Subtract the first from the second so that $b$ cancels: $2600 = 200m$, so $m = 13$. Back-substitute: $b = 2200 - 1300 = 900$.
**Step:** So $C(x) = 13x + 900$. The slope $\$13$ is the cost of each extra chair; the intercept $\$900$ is the daily fixed cost, paid even when no chairs are made.

---

:: id=lines-and-linear-models-10 kp=lines-and-linear-models d=4 section=lines-and-linear-models-sec2
? **From Stewart §1.2 #19.** At the surface of the ocean the water pressure is $15$ lb/in², the same as the air pressure. Below the surface it increases by $4.34$ lb/in² for every $10$ ft of descent. At what depth, in feet, is the pressure $100$ lb/in²? Round to one decimal place.

**Answer:** 195.9
**Tolerance:** 0.06

**Solution:**
**Step:** Pressure grows at a constant rate with depth, so the model is linear: $P = md + b$, with $d$ the depth in feet. At the surface $d = 0$ and $P = 15$, so $b = 15$.
**Step:** The rate is $4.34$ lb/in² per $10$ ft, that is $m = 0.434$ lb/in² per foot. So $P = 0.434d + 15$.
**Step:** This time the output is given and the input is unknown: set $0.434d + 15 = 100$, so $0.434d = 85$.
**Step:** $d = \frac{85}{0.434} \approx 195.9$ ft. Using $4.34$ per foot (forgetting the $10$ ft) would give only about $19.6$ ft.

---

:: id=lines-and-linear-models-11 kp=lines-and-linear-models d=3 section=lines-and-linear-models-sec2
? **From Stewart §1.2 #20.** The monthly cost of driving a car depends on the distance driven. Lynn found that it cost her $\$380$ to drive $480$ mi in May and $\$460$ to drive $800$ mi in June. Assuming a linear relation, predict the cost, in dollars, of driving $1500$ mi in a month.

**Answer:** 635

**Solution:**
**Step:** Model $C = md + b$ with $d$ in miles. The data points are $(480, 380)$ and $(800, 460)$.
**Step:** Slope: $m = \frac{460 - 380}{800 - 480} = \frac{80}{320} = \frac14$ dollar per mile.
**Step:** Intercept: $b = 380 - \frac14 \cdot 480 = 380 - 120 = 260$, the monthly cost of owning the car even when it is not driven. So $C = \frac14 d + 260$.
**Step:** Predict: $C(1500) = 375 + 260 = 635$ dollars.

---

:: id=lines-and-linear-models-12 kp=lines-and-linear-models d=4 section=lines-and-linear-models-sec2
? A company's profit is linear in the number of units sold. Selling $200$ units gives a profit of $\$1000$ and selling $500$ units gives $\$4600$. How many units must it sell to break even (profit $0$)? Round up to a whole number of units.

**Answer:** 117

**Solution:**
**Step:** Model the profit as $P = mx + b$ with $x$ units. The data give $1000 = 200m + b$ and $4600 = 500m + b$.
**Step:** Subtract: $3600 = 300m$, so $m = 12$ dollars per unit. Then $b = 1000 - 2400 = -1400$: the fixed cost, a loss when nothing is sold.
**Step:** Break even means $P = 0$: $12x - 1400 = 0$, so $x = \frac{1400}{12} \approx 116.7$.
**Step:** At $116$ units the profit is still negative ($-8$ dollars), so the company must sell $117$ units. Forgetting the intercept would give $\frac{1000}{12} \approx 83$.

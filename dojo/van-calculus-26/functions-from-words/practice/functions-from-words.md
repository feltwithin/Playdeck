:: id=functions-from-words-01 kp=functions-from-words d=2 section=functions-from-words-sec1
? **From Stewart §1.1 #57.** A rectangle has perimeter $20$ m. Express its area $A$ as a function of the length $L$ of one of its sides.

**Answer:** 10L-L^2

**Solution:**
**Step:** Name the variables: one side is $L$ and the other is $W$. The facts are the perimeter, $2L + 2W = 20$, and the area, $A = LW$.
**Step:** Eliminate $W$: from the perimeter, $W = 10 - L$. Substituting gives $A = L(10 - L) = 10L - L^2$.
**Step:** Both sides must be positive, so $L > 0$ and $10 - L > 0$: the domain is $0 < L < 10$. Check with a $5 \times 5$ square: area $25$, and $50 - 25 = 25$ ✓.

---

:: id=functions-from-words-02 kp=functions-from-words d=2 section=functions-from-words-sec1
? **From Stewart §1.1 #58.** A rectangle has area $16$ m². Express its perimeter $P$ as a function of the length $L$ of one of its sides.

**Answer:** 2L+\frac{32}{L}

**Solution:**
**Step:** Let the sides be $L$ and $W$. The given fact is the area, $LW = 16$, and the quantity we want is $P = 2L + 2W$.
**Step:** Eliminate $W$ using the area: $W = \frac{16}{L}$. Then $P = 2L + 2 \cdot \frac{16}{L} = 2L + \frac{32}{L}$.
**Step:** A side length must be positive, so the domain is $L > 0$. Check with the $4 \times 4$ square: perimeter $16$, and $8 + 8 = 16$ ✓.

---

:: id=functions-from-words-03 kp=functions-from-words d=3 section=functions-from-words-sec1
? **From Stewart §1.1 #59.** Express the area of an equilateral triangle as a function of the length $x$ of a side.

**Answer:** \frac{\sqrt{3}}{4}x^2

**Solution:**
**Step:** The area of a triangle is $\frac12 \cdot \text{base} \cdot \text{height}$. The base is $x$, so we need the height in terms of $x$; that is the variable to eliminate.
**Step:** The height drops from the top vertex to the midpoint of the base, splitting the triangle into two right triangles with hypotenuse $x$ and short side $\frac x2$.
**Step:** By Pythagoras, $\text{height}^2 = x^2 - \left(\frac x2\right)^2 = \frac34 x^2$, so the height is $\frac{\sqrt3}{2}x$.
**Step:** The area is $\frac12 \cdot x \cdot \frac{\sqrt3}{2}x = \frac{\sqrt3}{4}x^2$, for $x > 0$. Check with $x = 2$: height $\sqrt3$, area $\sqrt3$, and $\frac{\sqrt3}{4} \cdot 4 = \sqrt3$ ✓.

---

:: id=functions-from-words-04 kp=functions-from-words d=3 section=functions-from-words-sec1
? **From Stewart §1.1 #60.** A closed rectangular box with volume $8$ ft³ has length twice the width. Express the height $h$ of the box as a function of the width $w$.

**Answer:** \frac{4}{w^2}

**Solution:**
**Step:** Name the dimensions: width $w$, length $2w$ (twice the width), height $h$. The one fact given is the volume.
**Step:** The volume of a box is length times width times height: $2w \cdot w \cdot h = 2w^2h$, and this equals $8$.
**Step:** Solve for $h$: $h = \frac{8}{2w^2} = \frac{4}{w^2}$.
**Step:** The width must be positive, so the domain is $w > 0$. Check with $w = 1$: the box is $2 \times 1 \times 4$, with volume $8$ ✓.

---

:: id=functions-from-words-05 kp=functions-from-words d=4 section=functions-from-words-sec1
? **From Stewart §1.1 #61.** A box with an open top has a square base and volume $2$ m³. Express its surface area $S$ as a function of the length $x$ of a side of the base.

**Answer:** x^2+\frac{8}{x}

**Solution:**
**Step:** Name the dimensions: base $x \times x$ and height $h$. The facts are the volume, $x^2h = 2$, and the surface area of an open box, which is the base plus four sides: $S = x^2 + 4xh$.
**Step:** The height is the variable to eliminate. From the volume, $h = \frac{2}{x^2}$.
**Step:** Substitute into the surface area: each side has area $xh = x \cdot \frac{2}{x^2} = \frac2x$, so the four sides give $\frac8x$.
**Step:** So $S(x) = x^2 + \frac8x$, for $x > 0$. Counting a lid as well would add another $x^2$, but this box is open.

---

:: id=functions-from-words-06 kp=functions-from-words d=5 section=functions-from-words-sec1
? **From Stewart §1.1 #62.** A Norman window is a rectangle with a semicircle on top, whose diameter is the width $x$ of the rectangle. If the perimeter of the window is $30$ ft, express the area $A$ of the window as a function of $x$.

**Answer:** 15x-\frac{x^2}{2}-\frac{\pi x^2}{8}

**Solution:**
**Step:** Name the variables: width $x$ and rectangle height $y$. The semicircle has radius $\frac x2$. We are given the perimeter and want the area, so $y$ must be eliminated.
**Step:** The perimeter runs along the bottom ($x$), the two sides ($2y$) and the curved arc, which is half a circle's circumference: $\frac12 \cdot \pi x = \frac{\pi x}{2}$. So $x + 2y + \frac{\pi x}{2} = 30$, giving $y = 15 - \frac x2 - \frac{\pi x}{4}$.
**Step:** The area is the rectangle plus the half disc: $A = xy + \frac12\pi\left(\frac x2\right)^2 = xy + \frac{\pi x^2}{8}$.
**Step:** Substitute $y$: $xy = 15x - \frac{x^2}{2} - \frac{\pi x^2}{4}$, so $A = 15x - \frac{x^2}{2} - \frac{\pi x^2}{4} + \frac{\pi x^2}{8} = 15x - \frac{x^2}{2} - \frac{\pi x^2}{8}$.
**Step:** For the domain we need $x > 0$ and $y > 0$; the second gives $x < \frac{60}{\pi + 2}$. The common slip is to add the full circle's perimeter instead of half of it.

---

:: id=functions-from-words-07 kp=functions-from-words d=4 section=functions-from-words-sec1
? **From Stewart §1.1 #63.** A box with an open top is made from a $12$ in by $20$ in piece of cardboard by cutting equal squares of side $x$ from each corner and folding up the sides. Express the volume $V$ of the box as a function of $x$.

**Answer:** x(12-2x)(20-2x)

**Solution:**
**Step:** Draw the cardboard and the four corner squares. When the sides are folded up, the height of the box is $x$, the side of each cut square.
**Step:** Each dimension of the base loses one square at each end, that is $2x$ in total: the base is $(12 - 2x)$ by $(20 - 2x)$.
**Step:** The volume is length times width times height: $V(x) = x(12 - 2x)(20 - 2x)$.
**Step:** All three dimensions must be positive: $x > 0$ and $12 - 2x > 0$, so $0 < x < 6$. Check with $x = 1$: the box is $10 \times 18 \times 1$, volume $180$, and $1 \cdot 10 \cdot 18 = 180$ ✓.

---

:: id=functions-from-words-08 kp=functions-from-words d=2 section=functions-from-words-sec2
? **From Stewart §1.1 #64.** A cell phone plan costs $\$35$ a month, which includes $400$ free minutes, and charges $10$ cents for each additional minute. What is the monthly cost, in dollars, for $520$ minutes of use?

**Answer:** 47

**Solution:**
**Step:** The cost is piecewise with a threshold at $400$ minutes: $C(x) = 35$ for $0 \le x \le 400$, and $C(x) = 35 + 0.10(x - 400)$ above it, since only the minutes beyond $400$ are charged.
**Step:** $520 > 400$, so use the second piece. The extra minutes are $520 - 400 = 120$.
**Step:** $C(520) = 35 + 0.10 \cdot 120 = 35 + 12 = 47$ dollars. Charging $10$ cents for all $520$ minutes would wrongly add $52$.

---

:: id=functions-from-words-09 kp=functions-from-words d=3 section=functions-from-words-sec2
? **From Stewart §1.1 #65.** On a highway the minimum speed is $40$ mi/h and the maximum is $65$ mi/h. The fine is $\$15$ for each mile per hour above the maximum or below the minimum. What is the fine, in dollars, for driving at $80$ mi/h?

**Answer:** 225

**Solution:**
**Step:** The fine $F(x)$ at speed $x$ is piecewise with two thresholds: $15(40 - x)$ for $0 \le x < 40$, $0$ for $40 \le x \le 65$, and $15(x - 65)$ for $65 < x$. Only the miles per hour **outside** the legal band are fined.
**Step:** $80 > 65$, so the third piece applies. The speed is $80 - 65 = 15$ mi/h over the maximum.
**Step:** $F(80) = 15 \cdot 15 = 225$ dollars.
**Step:** A common slip is $15 \cdot 80 = 1200$, which fines every mile per hour, including the legal ones.

---

:: id=functions-from-words-10 kp=functions-from-words d=2 section=functions-from-words-sec2
? **From Stewart §1.1 #66.** An electricity company charges a base rate of $\$10$ a month, plus $6$ cents per kWh for the first $1200$ kWh and $7$ cents per kWh for all usage over $1200$ kWh. What is the monthly cost, in dollars, of using $2000$ kWh?

**Answer:** 138

**Solution:**
**Step:** Build the cost slice by slice. Up to $1200$ kWh, $E(x) = 10 + 0.06x$, so the first $1200$ kWh cost $10 + 72 = 82$. Above $1200$, $E(x) = 82 + 0.07(x - 1200)$.
**Step:** $2000 > 1200$, so use the second piece: the usage beyond the threshold is $800$ kWh.
**Step:** $E(2000) = 82 + 0.07 \cdot 800 = 82 + 56 = 138$ dollars. Charging $7$ cents on all $2000$ kWh gives $150$, which is the trap.

---

:: id=functions-from-words-11 kp=functions-from-words d=3 section=functions-from-words-sec2
? **From Stewart §1.1 #67.** In a certain country there is no tax on income up to $\$10{,}000$. Income over $\$10{,}000$ is taxed at $10\%$ up to an income of $\$20{,}000$, and income over $\$20{,}000$ is taxed at $15\%$. How much tax, in dollars, is due on an income of $\$14{,}000$?

**Answer:** 400

**Solution:**
**Step:** Tax brackets charge each **slice** of income at its own rate. Write the tax $T(I)$ piecewise: $0$ up to $10{,}000$; then $0.10(I - 10{,}000)$ up to $20{,}000$; then $1000 + 0.15(I - 20{,}000)$ above that.
**Step:** $\$14{,}000$ lies in the middle bracket, so only the part above $\$10{,}000$ is taxed: $14{,}000 - 10{,}000 = 4{,}000$.
**Step:** $T(14{,}000) = 0.10 \cdot 4{,}000 = 400$ dollars.
**Step:** Taxing the whole income at $10\%$ would give $1400$, which ignores the tax-free first slice.

---

:: id=functions-from-words-12 kp=functions-from-words d=4 section=functions-from-words-sec2
? **From Stewart §1.1 #67.** With the same tax rules (no tax up to $\$10{,}000$, $10\%$ on income between $\$10{,}000$ and $\$20{,}000$, $15\%$ on income over $\$20{,}000$), how much tax, in dollars, is due on an income of $\$26{,}000$?

**Answer:** 1900

**Solution:**
**Step:** Brackets tax each slice at its own rate, so split $\$26{,}000$ into the three slices: $10{,}000$ tax-free, $10{,}000$ at $10\%$, and the rest above $20{,}000$ at $15\%$.
**Step:** The middle slice gives $0.10 \cdot 10{,}000 = 1000$. The top slice is $26{,}000 - 20{,}000 = 6{,}000$, giving $0.15 \cdot 6{,}000 = 900$.
**Step:** The total tax is $0 + 1000 + 900 = 1900$ dollars.
**Step:** Taxing the whole income at $15\%$ gives $3900$, which is not how brackets work: moving into a higher bracket only raises the rate on the money above the threshold.

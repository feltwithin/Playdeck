---
topic: scatter-diagrams
title: Scatter Plots
order: 72
kps:
  - key: scatter-diagrams
    title: Constructing and reading scatter diagrams
    from: [sample-correlation]
---

# Lesson: full
:: id=scatter-diagrams-lesson minutes=20 title="Scatter Plots"

## Pairs of measurements: the scatter diagram
:: role=tutorial kp=scatter-diagrams

Often each unit gives *two* numbers: a sensor's temperature and its response time, a board's line speed and its number of defects. To see how the two numbers relate, draw a **scatter diagram**: one dot per unit, placed at the point $(x, y)$ made from its pair of values.

Decide which variable goes where. The variable you set, or that you think drives the other, goes on the horizontal axis ($x$, the *independent* or explanatory variable). The one that responds goes on the vertical axis ($y$, the *dependent* or response variable). Label each axis with the name and unit, and give each an even scale.

Unlike a time-sequence plot, the dots in a scatter diagram are **not joined**. They are separate observations, and what matters is the shape of the cloud they make.

If the values on an axis all sit far from zero, such as temperatures between $100$ and $150$, you do not have to start the axis at $0$. Start it near the smallest value instead, so the dots spread across the page instead of bunching in one corner. Mark the break on the axis (a small zig-zag) so a reader knows the scale does not start at zero.

---

## Example: constructing a scatter diagram
:: role=example kp=scatter-diagrams id=scatter-diagrams-sec1

A lab soaks five boards in a cleaning bath for different times and measures the contaminant left on each, in parts per million.

| Soak time (h) | 1 | 2 | 4 | 5 | 7 |
|---|---|---|---|---|---|
| Contaminant (ppm) | 12 | 10 | 8 | 6 | 4 |

**Step 1: assign the axes.** The lab chose the soak time, and the contaminant is the response, so soak time goes on the horizontal axis and contaminant on the vertical axis.

**Step 2: choose the scales.** The soak times run from $1$ to $7$, so a horizontal scale from $0$ to $8$ works. The contaminant runs from $4$ to $12$, so a vertical scale from $0$ to $14$ in steps of $2$ works.

**Step 3: plot one dot per board.** The pairs are $(1, 12), (2, 10), (4, 8), (5, 6), (7, 4)$. For each, go right to the soak time and up to the contaminant, and mark a dot.

![Scatter diagram of five points sloping downward from (1, 12) to (7, 4)](https://posh-nightingale-269.convex.site/dojo/figures/2e0cddda77b606da.svg)

**Reading it.** The dots slope downward: the longer the soak, the less contaminant is left.

---

:: role=check kp=scatter-diagrams id=sample-correlation-lesson-check-1
? A lab etches six wafers for different times and measures the etch depth.

| Etch time (s) | 5 | 10 | 15 | 20 | 25 | 30 |
|---|---|---|---|---|---|---|
| Depth ($\mu$m) | 2 | 4 | 4 | 8 | 10 | 12 |

Four points are already on the grid. Add the two missing points, for $15$ s and $25$ s.

**Plot:** x 0 to 30 step 5 "Etch time (s)"; y 0 to 12 step 2 "Depth (µm)"; given (5,2) (10,4) (20,8) (30,12)
**Answer:** (15,4) (25,10)

**Solution:**
**Step:** Recall how a scatter diagram is drawn and read: one dot at $(x, y)$ per pair, with $x$ on the horizontal axis and $y$ on the vertical axis. Each wafer is one dot. For the $15$ s wafer, go right to $15$ and up to the depth $4$, giving $(15, 4)$. For the $25$ s wafer, go right to $25$ and up to $10$, giving $(25, 10)$.

---

## Example: reading values off a scatter diagram
:: role=example kp=scatter-diagrams id=scatter-diagrams-sec2

Nine VS-100 sensors were tested at different temperatures, and the scatter diagram shows each sensor's response time. No two dots share the same temperature or the same response time.

![Scatter diagram of nine points drifting downward as the temperature rises from 20 to 60, with response times from 70 down to 25](https://posh-nightingale-269.convex.site/dojo/figures/9c83b0fe49f0b820.svg)

**Question 1: what was the response time of the sensor tested at $40\,^\circ$C?** Find $40$ on the horizontal axis and go straight up to the dot above it. Then go straight across to the vertical axis. The dot is level with $40$, so the response time was $40$ ms.

**Question 2: at what temperature was the sensor with a response time of $65$ ms tested?** This time start on the vertical axis. Find $65$ and go straight across to the dot on that level. Then go straight down to the horizontal axis. The dot is above $25$, so the sensor was tested at $25\,^\circ$C.

**Check.** Each answer should lead back to the same dot from the other direction. For the dot at $(40, 40)$, the temperature is $40$ and the response time is $40$.

---

:: role=check kp=scatter-diagrams id=sample-correlation-lesson-check-2
? Six concrete specimens were cured for different times and their strength was measured. No two dots share a cure time or a strength.

![Scatter diagram of six points rising from (2, 10) to (12, 80)](https://posh-nightingale-269.convex.site/dojo/figures/55adf80233218ec6.svg)

**Input:** Strength of the specimen cured for $10$ hours (MPa):
**Answer:** 60
**Input:** Cure time of the specimen with strength $20$ MPa (h):
**Answer:** 4

**Solution:**
**Step:** Recall how a scatter diagram is drawn and read: one dot at $(x, y)$ per pair, with $x$ on the horizontal axis and $y$ on the vertical axis. For the first question, find $10$ on the horizontal axis, go up to the dot and across: its strength is $60$ MPa. For the second, find $20$ on the vertical axis, go across to the dot and down: its cure time is $4$ hours.

---

## Example: judging statements about a scatter diagram
:: role=example kp=scatter-diagrams id=scatter-diagrams-sec3

A line produces circuit boards at different speeds. The scatter diagram shows the number of defects on each of nine boards against the line speed. No two dots overlap.

![Scatter diagram of nine boards: two at 20 units per minute (4 and 8 defects), two at 30 (9 and 12), and one at 40 with 14 defects](https://posh-nightingale-269.convex.site/dojo/figures/a9c3f49b0c6eacc4.svg)

Decide whether each statement is true.

I. Exactly two boards were produced at $20$ units per minute.

II. No board had more than $12$ defects.

III. Exactly one board had $9$ defects.

**Statement I.** Find $20$ on the horizontal axis and count the dots in that column. There are two, at heights $4$ and $8$. Statement I is **true**.

**Statement II.** Look for any dot above the level $12$. The dot at line speed $40$ has $14$ defects, so there is a board with more than $12$. Statement II is **false**.

**Statement III.** Find $9$ on the vertical axis and count the dots on that level. There is exactly one, at line speed $30$. Statement III is **true**.

Only I and III are true.

---

:: role=check kp=scatter-diagrams id=sample-correlation-lesson-check-3
? Eight machines were surveyed: the scatter diagram shows each machine's age and its latest repair cost. No two dots overlap.

![Scatter diagram of eight machines: two aged 2 years (costs 6 and 10), two aged 5 years (costs 12 and 14)](https://posh-nightingale-269.convex.site/dojo/figures/a54309db1e6708ba.svg)

Which statements are true?

I. Exactly two machines are $5$ years old.

II. No machine cost less than $\$400$ to repair.

III. Exactly one machine cost $\$1200$ to repair.

The vertical axis is in hundreds of dollars.

1. I only
2. II only
3. I and II only
4. I and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** Recall how a scatter diagram is drawn and read: one dot at $(x, y)$ per pair, with $x$ on the horizontal axis and $y$ on the vertical axis. Statement I: two dots sit above age $5$, at costs $12$ and $14$. True.
**Step:** Statement II: the lowest dot is at cost $4$ (hundred), which is $\$400$, so no machine cost less than that. True.
**Step:** Statement III: the level $12$ has two dots, at ages $5$ and $6$, so two machines cost $\$1200$, not one. False. Only I and II are true.

---

# Lesson: recap
:: id=scatter-diagrams-recap minutes=3 title="Scatter plots: recap"

## Scatter diagrams
:: role=tutorial kp=scatter-diagrams

A scatter diagram has one dot per unit at $(x, y)$: the variable you set goes on the horizontal axis, and the dots are not joined. Read a value by going straight from one axis to the dot and across to the other. A pattern rising to the right is positive, falling is negative, and a shapeless cloud shows no association.

---
topic: distribution-shape
title: Interpreting Distribution Shape
order: 53
kps:
  - key: shape-and-outliers
    title: Shape, skew, clusters, gaps and outliers
    prerequisites: [histograms-and-polygons/histograms-polygons, median-and-quartiles/median-and-mode, mode/mode, mean-and-variance/sample-mean]
    from: [distribution-shape]
---

# Lesson: full
:: id=distribution-shape-lesson minutes=40 title="Interpreting distribution shape"

## Describing a distribution
:: role=tutorial kp=shape-and-outliers

A graph is useful only when you can say in words what it shows. Scan it with four questions.

- **Centre.** Where is a typical value? On a histogram, look at the tallest bar or bars.
- **Spread.** How far do the values range, from the lowest class that has data to the highest?
- **Clusters and gaps.** Where do the values bunch up, and are there empty stretches?
- **Unusual values.** Is any value far from the rest?

Then say what it means in context: "most settling times are between $60$ and $80$ ms" is a statement about the sensors, which is the point of drawing the graph.

---

## Clusters, gaps and outliers
:: role=tutorial kp=shape-and-outliers

A **cluster** is a region where the values are tightly concentrated. It shows up as a run of tall bars. A **gap** is a region where there are no values, which is a run of empty classes. An **outlier** is a value that sits unusually far from the main body of the data.

On a graph alone we call such a value a **potential outlier**: the picture is evidence that it is separated from the rest, but a formal rule is needed to confirm it. The next topic supplies one. For now, a value is a potential outlier if a gap separates it from the main group.

A clear sign of a potential outlier is a small bar on its own on the far side of a gap. An isolated bar that sits next to the cluster, with no gap, is just the tail of the distribution.

---

## Example: clusters, gaps and a potential outlier
:: role=example kp=shape-and-outliers id=distribution-shape-sec1

The histogram shows the daily downtime, in minutes, of a test server over $23$ days. Describe the clusters, the gap and any potential outlier.

![Histogram with tall bars over 0 to 30, no bars from 30 to 70, and one short bar over 70 to 80](https://posh-nightingale-269.convex.site/dojo/figures/bf0d96453ed4b462.svg)

**Cluster.** The tall bars are over $0$ to $30$ minutes, with frequencies $5$, $10$ and $7$. So most days, $22$ of $23$, have under $30$ minutes of downtime.

**Gap.** The classes from $30$ to $70$ are empty. That is four classes with no days at all, a stretch of $40$ minutes.

**Potential outlier.** One day lies in the class $70$ to $80$. It is separated from the main group by the gap, so it is a potential outlier.

**In context.** The server is usually down for under half an hour, but one day was far worse. That day is worth investigating, because a day this different usually has its own cause.

---

:: role=check kp=shape-and-outliers id=distribution-shape-lesson-check-1
? The histogram shows the number of retries per upload.

![Histogram with bars over 20 to 60 and one lone short bar over 90 to 100](https://posh-nightingale-269.convex.site/dojo/figures/a975e5e03710c23f.svg)

A single observation forms a potential outlier. Give the lower boundary of its class.

**Answer:** 90

**Solution:**
**Step:** Recall that an outlier is a value separated from the main body of the data by a gap. The main group occupies $20$ to $60$, then the classes from $60$ to $90$ are empty, and one short bar sits alone over $90$ to $100$. That separated bar is the potential outlier, and its class starts at $90$.

---

:: role=check kp=shape-and-outliers id=distribution-shape-lesson-check-1b
? The histogram shows the number of defects per wafer.

![Histogram with one short bar over 0 to 10, empty classes from 10 to 40, then bars over 40 to 80](https://posh-nightingale-269.convex.site/dojo/figures/c3230d64bedd3605.svg)

How many empty classes make up the gap?

**Answer:** 3

**Solution:**
**Step:** Recall that an outlier is a value separated from the main body of the data by a gap. The short bar is over $0$ to $10$ and the main group starts at $40$. The classes $10$ to $20$, $20$ to $30$ and $30$ to $40$ have no bars, so the gap is $3$ classes wide.

---

## Shape: symmetric, skewed, unimodal
:: role=tutorial kp=shape-and-outliers

The overall shape is named by what the tails do.

- A distribution is **symmetric** if the left and right sides are approximate mirror images.
- It is **right-skewed** (positively skewed) if the right tail is longer, so most values are low with a few large ones. Waiting times and repair times are typical examples.
- It is **left-skewed** (negatively skewed) if the left tail is longer, so most values are high with a few small ones. Battery lifetimes with an early-failure tail are an example.

![Symmetric histogram with a single central peak](https://posh-nightingale-269.convex.site/dojo/figures/c68006fcc17ebdfb.svg)

![Right-skewed histogram: tallest bar near the left, long tail to the right](https://posh-nightingale-269.convex.site/dojo/figures/1e68fcd247d062f9.svg)

![Left-skewed histogram: tallest bar near the right, long tail to the left](https://posh-nightingale-269.convex.site/dojo/figures/d53cf41bfdcb9d03.svg)

**Name the side of the tail, not the side of the hump.** Right-skewed means the *tail* points right. The peak is on the left.

We also count peaks: **unimodal** has one clear peak, **bimodal** has two, and a **uniform** distribution has bars of roughly equal height with no peak.

A good description has two parts: the shape you see, and what it says in context. "Right-skewed and unimodal" tells you that most wait times are short and a few are much longer.

---

## Example: shape in context
:: role=example kp=shape-and-outliers id=distribution-shape-sec2

A histogram of the offset voltage, in mV, of $60$ VS-100 sensors is roughly symmetric with one central peak. Complete the description and say what it means for the sensors.

![Symmetric histogram with a single central peak](https://posh-nightingale-269.convex.site/dojo/figures/c68006fcc17ebdfb.svg)

**Symmetric.** The two sides are approximately mirror images. For a symmetric distribution the mean and the median are approximately equal, and both sit at the centre.

**Unimodal.** There is a single central peak, so the data are unimodal.

**In context.** Because the data bunch around one central peak, most sensors have offsets near the centre, and the farther from the centre an offset is, the rarer it is. One typical offset describes the whole batch well, so the mean or median is a sensible summary. That would not be so for a bimodal distribution, where a single centre falls in the valley between the groups and describes almost no sensor.

---

:: role=check kp=shape-and-outliers id=distribution-shape-lesson-check-2
? A histogram of the repair times, in hours, of $80$ machines is unimodal with a long tail to the right. Which statement is correct?

1. The distribution is left-skewed, and most machines took a long time to repair.
2. The distribution is right-skewed, and most machines were repaired quickly while a few took much longer.
3. The distribution is symmetric, so the mean and median are about equal.
4. The distribution is bimodal, with two groups of machines.
5. The distribution is uniform, because every repair time is about equally common.

**Correct:** 2

**Solution:**
**Step:** Recall that skew is named by the side of the long tail: a long right tail is right-skewed, a long left tail is left-skewed. The skew is named by the longer tail, and this tail is on the right, so the distribution is right-skewed. The hump is on the left, which means most repair times are short, and the long right tail is the few machines that took much longer. One peak makes it unimodal, which rules out options 4 and 5.

---

:: role=check kp=shape-and-outliers id=distribution-shape-lesson-check-2b
? A histogram of battery lifetimes, in hours, is unimodal with a long tail to the left. Which statement is correct?

1. The distribution is right-skewed, and most batteries failed early.
2. The distribution is symmetric, with equal tails on both sides.
3. The distribution is left-skewed, and most batteries lasted a long time while a few failed early.
4. The distribution is uniform, with no single most common lifetime.
5. The distribution is bimodal, with batteries in two groups.

**Correct:** 3

**Solution:**
**Step:** Recall that skew is named by the side of the long tail: a long right tail is right-skewed, a long left tail is left-skewed. The tail points left, so the distribution is left-skewed. The tall bars are therefore on the right, which means most lifetimes are long, and the left tail is the few batteries that failed early. A single peak makes it unimodal.

---

## Outliers on a dot plot
:: role=tutorial kp=shape-and-outliers

A **dot plot** puts one dot for each observation above a number line, stacking dots when values repeat. It suits small data sets because every value stays visible.

An outlier on a dot plot is a dot far to the left or right of the main group, usually with an empty stretch between. The number of outliers is the number of such separated dots, and an outlier is *not* the end of an otherwise continuous run of dots, however long that run is.

---

## Example: finding outliers on a dot plot
:: role=example kp=shape-and-outliers id=distribution-shape-sec3

The dot plot shows the percentage yield of $14$ production lots. How many outliers does it have, and what is their value?

![Dot plot with a main group from 26 to 32 and one dot far to the right at 62](https://posh-nightingale-269.convex.site/dojo/figures/8d182eac37da54dd.svg)

**Find the main group.** Most dots are bunched between $26$ and $32$, with the tallest stacks around $28$ and $29$.

**Look for separated dots.** One dot sits at $62$, far to the right of the group with a long empty stretch in between. Nothing is separated on the left, where the dots continue smoothly down to $26$.

**Answer.** There is $1$ outlier, with value $62$.

**Check.** The remaining thirteen dots span only $6$ units, $26$ to $32$, so a dot $30$ units beyond that is clearly unusual.

---

:: role=check kp=shape-and-outliers id=distribution-shape-lesson-check-3
? The dot plot shows the leakage current of $14$ transistors, in nA.

![Dot plot with a main group from 8 to 14 and two dots at 31 and 33](https://posh-nightingale-269.convex.site/dojo/figures/e76b54cd0483e84a.svg)

How many outliers does it have?

**Answer:** 2

**Solution:**
**Step:** Recall that an outlier is a value separated from the main body of the data by a gap. The main group runs from $8$ to $14$. Two dots, at $31$ and $33$, are far to the right of it with an empty stretch between. Both are separated from the group, so there are $2$ outliers.

---

:: role=check kp=shape-and-outliers id=distribution-shape-lesson-check-3b
? The dot plot shows the voltage drop across $13$ connectors, in mV.

![Dot plot with a main group from 19 to 24 and one dot far to the left at 2](https://posh-nightingale-269.convex.site/dojo/figures/639ac1efaefe0db2.svg)

What is the value of the outlier?

**Answer:** 2

**Solution:**
**Step:** Recall that an outlier is a value separated from the main body of the data by a gap. The main group runs from $19$ to $24$. The only dot separated from it is the one far to the left, at $2$, so the outlier is $2$ mV.

---

## Skew on a dot plot
:: role=tutorial kp=shape-and-outliers

The same tail rule works on a dot plot. A **tail** is the part that stretches away from the main cluster.

- If the **left tail** is longer, the distribution is **left-skewed**.
- If the **right tail** is longer, it is **right-skewed**.
- If the two tails match, it is **symmetric**.

Compare the lengths of the two stretches beyond the tallest part of the plot. A short tail and a long tail on opposite sides is skew. Two equally long tails is symmetry.

---

## Example: identifying skew on a dot plot
:: role=example kp=shape-and-outliers id=distribution-shape-sec4

The dot plot shows the number of hours that each of $22$ engineers spent on a design review. Describe the shape.

![Dot plot with most dots at 8 to 10 and a tail stretching left toward 3](https://posh-nightingale-269.convex.site/dojo/figures/9b7981843d65a1c6.svg)

**Find the bulk.** The tallest stacks are at $8$, $9$ and $10$ hours, on the right.

**Compare the tails.** To the right of the bulk, the data stops at $10$. To the left, the dots thin out through $7$, $6$ and $5$ and end with a single dot at $3$.

**Conclusion.** The long tail is on the left, so the distribution is **left-skewed**. Most engineers spent a long time on the review, and a few spent much less.

---

:: role=check kp=shape-and-outliers id=distribution-shape-lesson-check-4
? The dot plot shows the number of repeat visits by $18$ customers.

![Dot plot with most dots at 1 and 2 and a tail stretching right toward 6](https://posh-nightingale-269.convex.site/dojo/figures/5681c8faa398c057.svg)

What is the shape of the distribution?

1. Left-skewed.
2. Right-skewed.
3. Symmetric.
4. Bimodal.
5. Uniform.

**Correct:** 2

**Solution:**
**Step:** Recall that the shape of a distribution is symmetric, left-skewed (long left tail) or right-skewed (long right tail). Most dots are at $1$ and $2$, and the dots thin out toward $6$ on the right. The longer tail is on the right, so the distribution is right-skewed. There is one clear peak, which rules out bimodal.

---

:: role=check kp=shape-and-outliers id=distribution-shape-lesson-check-4b
? The dot plot shows the number of faults per board for $19$ boards.

![Dot plot with a tallest stack at 5 and matching tails on both sides](https://posh-nightingale-269.convex.site/dojo/figures/b3cb801b686723b3.svg)

What is the shape of the distribution?

1. Left-skewed.
2. Right-skewed.
3. Symmetric.
4. Bimodal.
5. Uniform.

**Correct:** 3

**Solution:**
**Step:** Recall that the shape of a distribution is symmetric, left-skewed (long left tail) or right-skewed (long right tail). The tallest stack is at $5$, and the dots on the left, $4$, $3$ and $2$, mirror those on the right, $6$, $7$ and $8$. The two tails are the same length, so the distribution is symmetric and unimodal.

---

## The mean and median of a symmetric distribution
:: role=tutorial kp=shape-and-outliers

For a **symmetric** distribution, the mean and the median are equal, and both lie at the **midpoint** of the distribution, the number halfway between the smallest and largest values:

$$\text{midpoint} = \frac{\text{smallest} + \text{largest}}{2}.$$

Symmetry is what makes this work: every value to the left of the midpoint is matched by one the same distance to the right, so the data balances exactly at the midpoint, and half of the values lie on each side of it.

The shortcut needs a distribution that really is symmetric. If it is skewed, the midpoint is not the mean, as the next example shows.

---

## Example: mean and median of a symmetric dot plot
:: role=example kp=shape-and-outliers id=distribution-shape-sec5

The dot plot is perfectly symmetric. Find its mean and median.

![Symmetric dot plot from 6 to 18 with its tallest stack at 12](https://posh-nightingale-269.convex.site/dojo/figures/2274861d06cc8f45.svg)

**Use symmetry.** The plot is a mirror image, so the mean and median are equal and both lie at the midpoint.

**Find the midpoint.** The smallest value is $6$ and the largest is $18$:

$$\frac{6 + 18}{2} = \frac{24}{2} = 12.$$

**Mean $= 12$ and median $= 12$.**

**Check.** The tallest stack is at $12$ too, which fits a symmetric single-peak shape.

---

:: role=check kp=shape-and-outliers id=distribution-shape-lesson-check-5
? The dot plot is symmetric.

![Symmetric dot plot from 20 to 36 with its tallest stack at 28](https://posh-nightingale-269.convex.site/dojo/figures/4db274c9f965097d.svg)

Find the mean and the median.

**Input:** Mean:
**Answer:** 28
**Input:** Median:
**Answer:** 28

**Solution:**
**Step:** Recall that for a symmetric distribution $\text{mean} = \text{median} = \dfrac{\min + \max}{2}$. For a symmetric distribution both lie at the midpoint of the smallest and largest values: $\dfrac{20 + 36}{2} = 28$. So the mean and the median are both $28$.

---

:: role=check kp=shape-and-outliers id=distribution-shape-lesson-check-5b
? The dot plot is symmetric.

![Symmetric dot plot from 10 to 35 with dots at 10, 15, 20, 25, 30, 35](https://posh-nightingale-269.convex.site/dojo/figures/12276d836e301190.svg)

Find the mean and the median.

**Input:** Mean:
**Answer:** 22.5
**Input:** Median:
**Answer:** 22.5

**Solution:**
**Step:** Recall that for a symmetric distribution $\text{mean} = \text{median} = \dfrac{\min + \max}{2}$. The smallest value is $10$ and the largest is $35$, so the midpoint is $\dfrac{10 + 35}{2} = 22.5$. The distribution is symmetric, so the mean and the median are both $22.5$. The midpoint does not have to be a data value.

---

## How skew moves the mean
:: role=tutorial kp=shape-and-outliers

When the distribution is skewed, the long tail stretches the range, so the midpoint $\dfrac{\min + \max}{2}$ is pulled out toward the tail, while most of the data is bunched on the other side. The mean follows the bulk of the data, so it ends up on the bulk's side of the midpoint.

- **Right-skewed:** most values are on the left, so the mean falls **below** the midpoint.
- **Left-skewed:** most values are on the right, so the mean falls **above** the midpoint.

The mean also reacts to the extreme values in the tail, which the median ignores because it depends only on position. So the mean is pulled toward the tail, *past* the median. For a right-skewed distribution $\text{mean} > \text{median}$, and for a left-skewed one $\text{mean} < \text{median}$.

---

## Example: where does the mean fall?
:: role=example kp=shape-and-outliers id=distribution-shape-sec6

The dot plot shows how many minutes each of $22$ students spent on an exercise.

![Dot plot from 5 to 35 with most dots at 25 to 35 and a tail to the left](https://posh-nightingale-269.convex.site/dojo/figures/34c4f86361a7bf19.svg)

Decide whether each statement is true.

I. The distribution is approximately symmetric.

II. The mean equals $20$ minutes.

III. The mean is greater than $20$ minutes.

IV. The mean is less than $20$ minutes.

**Statement I.** The plot has a long tail on the left and the bulk at $25$ to $35$ on the right. It is left-skewed, so **I is false**.

**The midpoint.** The data run from $5$ to $35$, so the midpoint is $\dfrac{5 + 35}{2} = 20$. For a symmetric plot this would be the mean.

**Statements II, III, IV.** This plot is left-skewed, so most of the data sits to the right of the midpoint. The mean is therefore above $20$. **III is true**, and II and IV are false.

**Check by calculation.** The sum is $5 + 2(15) + 3(20) + 5(25) + 6(30) + 5(35) = 575$ over $22$ students, which is about $26.1$. That agrees with III.

---

:: role=check kp=shape-and-outliers id=distribution-shape-lesson-check-6
? The dot plot shows the number of faults on each of $18$ boards.

![Dot plot from 1 to 6 with most dots at 1 and 2 and a tail to the right](https://posh-nightingale-269.convex.site/dojo/figures/807c08a05187b7a8.svg)

The smallest value is $1$ and the largest is $6$, so the midpoint is $3.5$. Where does the mean lie?

1. Exactly at $3.5$.
2. Below $3.5$.
3. Above $3.5$.
4. At the tallest stack, $1$.
5. It cannot be estimated from the plot.

**Correct:** 2

**Solution:**
**Step:** Recall that a long right tail pulls the mean above the median ($\text{mean} > \text{median}$), and a long left tail pulls it below ($\text{mean} < \text{median}$). The plot has a long tail to the right, so it is right-skewed. The long tail stretches the range and pulls the midpoint $3.5$ out to the right, but most of the data lies to the left of it, so the mean is below $3.5$. A calculation gives $\dfrac{44}{18} \approx 2.4$.

---

:: role=check kp=shape-and-outliers id=distribution-shape-lesson-check-6b
? The dot plot shows the scores of $19$ units in a burn-in test.

![Dot plot from 10 to 60 with most dots at 40 to 60 and a tail to the left](https://posh-nightingale-269.convex.site/dojo/figures/f410b1e212b458e5.svg)

The smallest value is $10$ and the largest is $60$, so the midpoint is $35$. Where does the mean lie?

1. Exactly at $35$.
2. Below $35$.
3. Above $35$.
4. At the tallest stack, $60$.
5. It cannot be estimated from the plot.

**Correct:** 3

**Solution:**
**Step:** Recall that a long right tail pulls the mean above the median ($\text{mean} > \text{median}$), and a long left tail pulls it below ($\text{mean} < \text{median}$). The long tail is on the left, so the plot is left-skewed. Most of the data is to the right of the midpoint $35$, and so the mean is above $35$. A calculation gives $\dfrac{850}{19} \approx 44.7$.

---

# Lesson: recap
:: id=distribution-shape-recap minutes=5 title="Interpreting distribution shape: recap"

## Shape, skew and outliers
:: role=tutorial kp=shape-and-outliers

Read a graph for centre, spread, clusters, gaps and unusual values. A cluster is a run of tall bars, a gap is a run of empty classes, and a potential outlier is a value separated from the main group by a gap. Name the skew by the longer tail: right tail means right-skewed. A symmetric distribution has mean equal to median, both at the midpoint $\dfrac{\min + \max}{2}$. Skew pulls the mean away from the midpoint toward the bulk of the data: right skew puts the mean below the midpoint, left skew puts it above. Compared with the median, the mean is pulled toward the tail: mean above median for right skew, below for left skew.

---

## Example: shape and mean
:: role=example kp=shape-and-outliers

A dot plot has values from $2$ to $14$ and is symmetric about its centre. The midpoint is $\dfrac{2 + 14}{2} = 8$, so the mean and the median are both $8$. If the same range had a long tail on the right, the mean would be below $8$, and it would also be above the median, because the tail's large values pull the mean up and leave the median alone.


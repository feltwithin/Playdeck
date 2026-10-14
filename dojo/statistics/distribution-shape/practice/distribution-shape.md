:: id=distribution-shape-01 kp=shape-and-outliers d=2 section=distribution-shape-sec1
? The histogram shows the settling times, in milliseconds, of a batch of sensors.

![Histogram over 0 to 70 with the tallest bars over 30 to 50](https://posh-nightingale-269.convex.site/dojo/figures/556e61e8af881da4.svg)

Which of the following statements about its centre and spread are supported by the graph?

I. A typical value lies near the classes with the tallest bars.

II. The values range from about $0$ ms to about $70$ ms.

III. The centre of the distribution is at the largest value.

1. I only
2. II and III only
3. I and II only
4. I, II and III
5. III only

**Correct:** 3

**Solution:**
**Step:** Recall how to describe a distribution. The **centre** is a typical value, where the tallest bars or stacks are; the **spread** is how far the values range; the **shape** is symmetric, left-skewed (a long tail on the left) or right-skewed (a long tail on the right), possibly with several peaks; an **outlier** is a value separated from the main body.
**Step:** Statement I: the centre is a typical value, and on a histogram the tallest bars show where the values are most common. The tallest bars are over $30$ to $50$, so a typical value is near $40$. I is supported.
**Step:** Statement II: the spread runs from the lowest class that has data to the highest. The first bar starts at $0$ and the last bar ends at $70$, so the values range from about $0$ to $70$ ms. II is supported.
**Step:** Statement III: the largest value is in the last class, $60$ to $70$, where the bar is short. The centre is not at an extreme value, so III is not supported.
**Step:** I and II are supported and III is not, which is option 3.

---

:: id=distribution-shape-02 kp=shape-and-outliers d=3 section=distribution-shape-sec3
? The dot plot shows the cycle times, in seconds, of twelve machine runs.

![Dot plot with a main group from 12 to 18 and one dot at 41](https://posh-nightingale-269.convex.site/dojo/figures/48306fc03a34e666.svg)

One value is a potential outlier. What is it?

**Answer:** 41

**Solution:**
**Step:** Recall the definition. An **outlier** is a value separated from the main body of the data by a gap.
**Step:** An outlier is a value separated from the main body of the data. So we find where most of the dots are, and then look for a dot that sits apart from them.
**Step:** Most dots lie between $12$ and $18$, forming a continuous run with no breaks. Every dot in this run is touching its neighbours, so none of them is an outlier, even though $12$ is the smallest value.
**Step:** One dot sits at $41$, far to the right, with an empty stretch from $18$ to $41$ in between. That separation makes $41$ the potential outlier.
**Step:** We say "potential" because a graph alone only suggests the separation. The next topic gives a formal rule that can confirm it.

---

:: id=distribution-shape-03 kp=shape-and-outliers d=3 section=distribution-shape-sec3
? The dot plot shows the contact resistances, in milliohms, of fourteen connectors.

![Dot plot with a main group from 40 to 46 and one dot far to the left at 18](https://posh-nightingale-269.convex.site/dojo/figures/c670c0e34cd6c151.svg)

One value is a potential outlier. What is it?

**Answer:** 18

**Solution:**
**Step:** Recall the definition. An **outlier** is a value separated from the main body of the data by a gap.
**Step:** First find the main group. The dots from $40$ to $46$ form one continuous cluster, with the tallest stacks at $42$ and $43$.
**Step:** Now look on both sides of the cluster for a dot that stands apart. On the right, the dots end at $46$ and there is nothing beyond. On the left, there is a long empty stretch below $40$, and a single dot at $18$.
**Step:** The dot at $18$ is separated from the cluster by about $22$ units, while the whole cluster only spans $6$ units. So the potential outlier is $18$.
**Step:** An outlier can be on either side. Here it is a low value, so it is easy to miss if you only look for large values.

---

:: id=distribution-shape-04 kp=shape-and-outliers d=2 section=distribution-shape-sec1
? The histogram shows the number of retries per upload for a set of uploads.

![Histogram with one short bar over 10 to 20, empty classes from 20 to 60, then tall bars over 60 to 100](https://posh-nightingale-269.convex.site/dojo/figures/f4df5dba8cc3ff8d.svg)

Which of the following statements about its clusters, gaps and outliers are supported by the graph?

I. Most of the values are concentrated in a single cluster of adjacent classes.

II. There is a gap, where several classes contain no values.

III. No value is separated from the main group.

1. I and II only
2. I only
3. II and III only
4. I, II and III
5. III only

**Correct:** 1

**Solution:**
**Step:** Recall how to describe a distribution. The **centre** is where the tallest bars are; the **shape** is symmetric, left-skewed (a long tail on the left) or right-skewed (a long tail on the right), possibly with several peaks.
**Step:** Statement I: the tall bars are over $60$ to $100$, four classes in a row. Almost all the data lies there, so there is a single cluster of adjacent classes. I is supported.
**Step:** Statement II: the classes from $20$ to $60$ have no bars, so no values lie in them. That empty stretch is a gap, so II is supported.
**Step:** Statement III: one short bar sits over $10$ to $20$, on the far side of the gap from the cluster. That value is separated from the main group, so it is a potential outlier, and III is not supported.
**Step:** I and II are supported, which is option 1.

---

:: id=distribution-shape-05 kp=shape-and-outliers d=3 section=distribution-shape-sec1
? The histogram shows the response times, in milliseconds, of a server.

![Histogram with two groups of bars, over 0 to 30 and over 50 to 80, and empty classes between](https://posh-nightingale-269.convex.site/dojo/figures/7a4747616fe45d0d.svg)

Which of the following statements are supported by the graph?

I. The values form two separate clusters.

II. The gap between the clusters covers three empty classes.

III. A value in the left cluster is a potential outlier.

1. I only
2. I and II only
3. II and III only
4. I, II and III
5. III only

**Correct:** 1

**Solution:**
**Step:** Recall how to describe a distribution. The **shape** is symmetric, left-skewed (a long tail on the left) or right-skewed (a long tail on the right), and it is **bimodal** when there are two separate peaks.
**Step:** Statement I: there is a group of bars over $0$ to $30$ and another over $50$ to $80$, with nothing between them. So there are two clusters, and I is supported.
**Step:** Statement II: the empty classes are $30$ to $40$ and $40$ to $50$. That is two classes, not three, so II is not supported. Count the empty bars, not the numbers on the axis.
**Step:** Statement III: the left cluster has $3 + 8 + 6 = 17$ values, which is a large group. A potential outlier is a lone value far from the main body. Here neither cluster is a few stray values, so III is not supported.
**Step:** Only I is supported, which is option 1.

---

:: id=distribution-shape-06 kp=shape-and-outliers d=1 section=distribution-shape-sec2
? The histogram shows the lifetimes of a batch of components.

![Bimodal histogram with peaks over 10 to 20 and 50 to 60](https://posh-nightingale-269.convex.site/dojo/figures/8fdb460c0bfa8d15.svg)

Which of the following best describes its overall shape?

1. Left-skewed with a single peak.
2. Roughly symmetric with a single peak.
3. Right-skewed with a single peak.
4. Roughly symmetric with two peaks.
5. Uniform, with no clear peak.

**Correct:** 4

**Solution:**
**Step:** Recall how to describe a distribution. The **shape** is symmetric, left-skewed (a long tail on the left) or right-skewed (a long tail on the right); one peak is **unimodal**, two peaks are **bimodal**.
**Step:** Start by counting the peaks. The bars rise to a tall bar over $10$ to $20$, fall to a short bar over $30$ to $40$, and rise again to a tall bar over $50$ to $60$. There are two peaks, which rules out options 1, 2 and 3, which all have a single peak.
**Step:** The two peaks have similar heights, and the shape is not flat, so it is not uniform. That removes option 5.
**Step:** The two halves are roughly mirror images of each other, so the shape is roughly symmetric with two peaks, which is option 4.

---

:: id=distribution-shape-07 kp=shape-and-outliers d=2 section=distribution-shape-sec2
? The histogram shows the lengths of a batch of cut wires.

![Roughly flat histogram: all bars have similar heights](https://posh-nightingale-269.convex.site/dojo/figures/d35e198522b707b5.svg)

Which of the following best describes its overall shape?

1. Left-skewed with a single peak.
2. Roughly symmetric with a single peak.
3. Right-skewed with a single peak.
4. Roughly symmetric with two peaks.
5. Uniform, with no clear peak.

**Correct:** 5

**Solution:**
**Step:** Recall how to describe a distribution. The **shape** is symmetric, left-skewed or right-skewed; a **uniform** shape has bars of about equal height, so no value is more common than another.
**Step:** Scan the bars: their heights are all about the same, between $6$ and $7$, with no bar clearly taller than the rest.
**Step:** A single peak, left or right skew, or two peaks would each need some bars to stand out above the others. Here none does, so options 1 to 4 are ruled out.
**Step:** A distribution whose bars are about the same height has all values about equally common. It is called uniform, which is option 5.

---

:: id=distribution-shape-08 kp=shape-and-outliers d=2 section=distribution-shape-sec2
? The histogram shows the waiting times, in minutes, of customers at a service counter.

![Right-skewed histogram of wait times in minutes](https://posh-nightingale-269.convex.site/dojo/figures/d70493d47e3e5d65.svg)

Which of the following statements about its shape and meaning in context are true?

I. The distribution is right-skewed, with a longer tail toward long waiting times.

II. Most customers had relatively short waiting times.

III. The distribution has two peaks.

1. I only
2. I and II only
3. II and III only
4. I, II and III
5. III only

**Correct:** 2

**Solution:**
**Step:** Recall how to describe a distribution. The **shape** is symmetric, left-skewed (a long tail on the left) or right-skewed (a long tail on the right): the tail points to the side where the bars shrink gradually.
**Step:** Statement I: the tallest bars are on the left, at $5$ to $15$ minutes, and the bars then shrink gradually toward the right, ending around $35$ to $40$ minutes. The longer tail is on the right, so the distribution is right-skewed, and I is true.
**Step:** Statement II: the tall bars are over the short waiting times, so most customers waited a short time, and the long waits are rare. II is true.
**Step:** Statement III: the bars rise to a single tallest bar and then fall, with no second rise, so there is one peak. III is false.
**Step:** I and II are true, which is option 2.

---

:: id=distribution-shape-09 kp=shape-and-outliers d=1 section=distribution-shape-sec3
? The dot plot shows the number of wafers rejected per day on thirteen days.

![Dot plot with a main group from 24 to 28, one dot at 3 and one dot at 52](https://posh-nightingale-269.convex.site/dojo/figures/69de1349000fb74f.svg)

How many outliers does the data set have?

**Answer:** 2

**Solution:**
**Step:** Recall the definition. An **outlier** is a value separated from the main body of the data by a gap.
**Step:** Outliers are dots that are far to the left or right of the main group. First find the main group: most of the dots are between $24$ and $28$.
**Step:** There is one dot at $3$, far to the left of the group, and one dot at $52$, far to the right. Each has a long empty stretch between it and the cluster.
**Step:** Count them: $1 + 1 = 2$ outliers. Remember that outliers on both sides all count.

---

:: id=distribution-shape-10 kp=shape-and-outliers d=3 section=distribution-shape-sec3
? The dot plot shows the number of faults on each of $18$ boards.

![Dot plot with dots spread continuously from 4 to 12 and no separated dots](https://posh-nightingale-269.convex.site/dojo/figures/8e9145986a04a852.svg)

How many outliers does the data set have?

**Answer:** 0

**Solution:**
**Step:** Recall the definition. An **outlier** is a value separated from the main body of the data by a gap.
**Step:** An outlier is a dot that is separated from the main group by an empty stretch. We look for a dot that does not touch the run of the others.
**Step:** The dots run from $4$ all the way to $12$ and every value from $4$ to $12$ has at least one dot, so there is no empty stretch anywhere.
**Step:** A wide range is not the same as an outlier. The data are spread out, but the spread is continuous, with no isolated dot, so there are $0$ outliers.
**Step:** Here the extreme dots at $4$ and $12$ belong to the main body, since each is joined to the next value by a dot.

---

:: id=distribution-shape-11 kp=shape-and-outliers d=2 section=distribution-shape-sec3
? The dot plot shows the percentage yield of fifteen production lots.

![Dot plot with a main group from 50 to 56 and separate dots at 20, 85 and 90](https://posh-nightingale-269.convex.site/dojo/figures/83e0a9635a97aca3.svg)

What are the outliers?

1. $85$ and $90$ only
2. $20$ only
3. $50$ only
4. $20$ and $90$ only
5. $20$, $85$ and $90$

**Correct:** 5

**Solution:**
**Step:** Recall the definition. An **outlier** is a value separated from the main body of the data by a gap.
**Step:** The main group is the run of dots from $50$ to $56$. Any dot separated from that run by an empty stretch is an outlier.
**Step:** On the left, one dot at $20$ is far below $50$. On the right, there are two dots, at $85$ and $90$, both far above $56$, with a long gap between them and the main group.
**Step:** The two dots at $85$ and $90$ are close to each other, but each one is still far from the main group, so both count. The outliers are $20$, $85$ and $90$, which is option 5.

---

:: id=distribution-shape-12 kp=shape-and-outliers d=1 section=distribution-shape-sec4
? The dot plot shows the number of design reviews attended by a group of engineers, one dot per engineer.

![Dot plot with most dots at 6 to 8 and a tail to the left toward 1](https://posh-nightingale-269.convex.site/dojo/figures/c64e9f3dd0edd1a1.svg)

What is the shape of the distribution?

1. None of the other options describes the shape.
2. The distribution is symmetric.
3. The distribution is right-skewed.
4. The distribution is both left-skewed and symmetric.
5. The distribution is left-skewed.

**Correct:** 5

**Solution:**
**Step:** Recall how to describe a distribution. The **centre** is where the tallest stacks are, and the **shape** is symmetric, left-skewed (a long tail on the left) or right-skewed (a long tail on the right).
**Step:** Find the bulk of the data first: the tallest stacks are at $6$, $7$ and $8$, on the right of the plot.
**Step:** Compare the two tails. Nothing lies to the right of $8$, while on the left the dots thin out gradually through $5$, $4$, $3$ and $2$ down to $1$. The left tail is the long one.
**Step:** The distribution is named by its longer tail, so it is left-skewed, which is option 5. A distribution cannot be both left-skewed and symmetric, which rules out option 4.

---

:: id=distribution-shape-13 kp=shape-and-outliers d=1 section=distribution-shape-sec4
? The dot plot shows the number of repeat calls from each of a group of customers, one dot per customer.

![Dot plot with most dots at 1 to 3 and a tail to the right toward 8](https://posh-nightingale-269.convex.site/dojo/figures/1b888f50a83a5c71.svg)

What is the shape of the distribution?

1. The distribution is symmetric.
2. The distribution is right-skewed and symmetric.
3. The distribution is left-skewed and symmetric.
4. The distribution is right-skewed.
5. The distribution is left-skewed.

**Correct:** 4

**Solution:**
**Step:** Recall how to describe a distribution. The **centre** is where the tallest stacks are, and the **shape** is symmetric, left-skewed (a long tail on the left) or right-skewed (a long tail on the right).
**Step:** The tallest stacks are at $2$ and $3$, on the left of the plot, so most customers made only a few calls.
**Step:** The two tails are very different. On the left the dots stop at $1$, only a short way from the peak. On the right they continue, thinly, to $8$, so the right tail is the long one.
**Step:** The distribution is right-skewed, which is option 4. The options that say it is also symmetric are impossible, because a symmetric distribution has equal tails.

---

:: id=distribution-shape-14 kp=shape-and-outliers d=1 section=distribution-shape-sec5
? The dot plot shows a symmetric data set.

![Symmetric dot plot from 12 to 24 with its tallest stack at 18](https://posh-nightingale-269.convex.site/dojo/figures/c90f31dcaf606d31.svg)

Find the mean and the median.

**Input:** Mean:
**Answer:** 18
**Input:** Median:
**Answer:** 18

**Solution:**
**Step:** Recall how the mean and median compare. For a symmetric distribution
$$\text{mean} = \text{median} = \frac{\min + \max}{2},$$
the midpoint of the distribution; a long tail pulls the mean toward it but barely moves the median.
**Step:** The plot is symmetric, so the mean and the median are equal, and both lie at the midpoint of the distribution, halfway between the smallest and largest values.
**Step:** The smallest value is $12$ and the largest is $24$, so

$$\frac{12 + 24}{2} = 18.$$

**Step:** The mean and the median are both $18$. This agrees with the picture: $18$ is where the tallest stack is, and each side is a mirror image of the other.

---

:: id=distribution-shape-15 kp=shape-and-outliers d=2 section=distribution-shape-sec5
? The dot plot shows a symmetric data set.

![Symmetric dot plot from 5 to 9 with its tallest stack at 7](https://posh-nightingale-269.convex.site/dojo/figures/f68507817f81e7c5.svg)

Find the mean and the median.

**Input:** Mean:
**Answer:** 7
**Input:** Median:
**Answer:** 7

**Solution:**
**Step:** Recall how the mean and median compare. For a symmetric distribution
$$\text{mean} = \text{median} = \frac{\min + \max}{2},$$
the midpoint of the distribution; a long tail pulls the mean toward it but barely moves the median.
**Step:** Because the data set is symmetric, the mean and the median are equal, and they are at the midpoint between the smallest and largest values.
**Step:** The smallest value is $5$ and the largest is $9$, so the midpoint is $\dfrac{5 + 9}{2} = 7$.
**Step:** So the mean and the median are both $7$. We did not need to count dots, because symmetry has already told us where the balance point is.

---

:: id=distribution-shape-16 kp=shape-and-outliers d=2 section=distribution-shape-sec5
? The dot plot shows a symmetric data set.

![Symmetric dot plot with dots at 10, 20, 30, 45, 55 and 65](https://posh-nightingale-269.convex.site/dojo/figures/19ca4928babbc460.svg)

Find the mean and the median.

**Input:** Mean:
**Answer:** 37.5
**Input:** Median:
**Answer:** 37.5

**Solution:**
**Step:** Recall how the mean and median compare. For a symmetric distribution
$$\text{mean} = \text{median} = \frac{\min + \max}{2},$$
the midpoint of the distribution; a long tail pulls the mean toward it but barely moves the median.
**Step:** The plot is symmetric, so the mean and median are equal and lie at the midpoint of the distribution.
**Step:** The smallest value is $10$ and the largest is $65$, so the midpoint is

$$\frac{10 + 65}{2} = \frac{75}{2} = 37.5.$$

**Step:** The mean and the median are both $37.5$. Notice that no dot is at $37.5$: the middle of a symmetric data set does not have to be a data value.
**Step:** As a check on the symmetry, the dots at $10$ and $65$ are each $27.5$ from $37.5$, and the dots at $30$ and $45$ are each $7.5$ from it.

---

:: id=distribution-shape-17 kp=shape-and-outliers d=3 section=distribution-shape-sec6
? The dot plot shows the number of units each of $18$ operators tested in a shift.

![Dot plot with most dots at 6 and 7 and a tail to the left toward 2](https://posh-nightingale-269.convex.site/dojo/figures/fe8f02cb7a6e02e6.svg)

The smallest value is $2$ and the largest is $7$. Which of the following statements are true?

I. The distribution is approximately symmetric.

II. The mean is less than $4.5$.

III. The mean is greater than $4.5$.

1. I only
2. II only
3. I and II only
4. III only
5. I and III only

**Correct:** 4

**Solution:**
**Step:** Recall how to describe a distribution. The **shape** is symmetric, left-skewed (a long tail on the left) or right-skewed (a long tail on the right); the skew is named for the side of the tail, not the side of the peak.
**Step:** Statement I: most dots are at $6$ and $7$, and the plot has a long tail to the left. It is left-skewed, not symmetric, so I is false.
**Step:** The midpoint of the range is $\dfrac{2 + 7}{2} = 4.5$. If the plot were symmetric, the mean would be exactly there.
**Step:** The tail on the left stretches the range, but most of the data is bunched on the right, above the midpoint. So the mean is greater than $4.5$. That makes III true and II false.
**Step:** A calculation confirms it: the sum is $2 + 3 + 8 + 15 + 30 + 42 = 100$, so the mean is $\dfrac{100}{18} \approx 5.6 > 4.5$. Only III is true, which is option 4.

---

:: id=distribution-shape-18 kp=shape-and-outliers d=3 section=distribution-shape-sec6
? The dot plot shows the number of minutes each of $20$ technicians took to finish an inspection.

![Dot plot from 20 to 45 with most dots at 20 and 25 and a tail to the right](https://posh-nightingale-269.convex.site/dojo/figures/40aa3a6b0ac0fb49.svg)

The smallest value is $20$ and the largest is $45$. Which of the following statements are true?

I. The distribution is symmetric.

II. The mean equals $32.5$.

III. The mean is greater than $32.5$.

IV. The mean is less than $32.5$.

1. I only
2. II only
3. III only
4. IV only
5. I and II only

**Correct:** 4

**Solution:**
**Step:** Recall how to describe a distribution. The **shape** is symmetric, left-skewed (a long tail on the left) or right-skewed (a long tail on the right); the skew is named for the side of the tail, not the side of the peak.
**Step:** Statement I: the tallest stacks are on the left, at $20$ and $25$, and the dots thin out toward $45$ on the right. The right tail is longer, so the distribution is right-skewed, and I is false.
**Step:** The midpoint of the range is $\dfrac{20 + 45}{2} = 32.5$. This is the mean only for a symmetric distribution, so II is false.
**Step:** For a right-skewed plot, most of the data lies to the left of the midpoint, so the mean is less than $32.5$. That makes IV true and III false.
**Step:** Check with the sum: $6(20) + 5(25) + 4(30) + 2(35) + 2(40) + 45 = 560$, and $\dfrac{560}{20} = 28 < 32.5$. Only IV is true, which is option 4.

---

:: id=distribution-shape-19 kp=shape-and-outliers d=3 section=distribution-shape-sec6
? A histogram of the response times of a service has a mean of $48.2$ ms and a median of $52.0$ ms. Which shape is most likely?

1. Right-skewed, because the mean is below the median.
2. Left-skewed, because the mean is below the median.
3. Symmetric, because the mean and median are close.
4. Right-skewed, because the mean is pulled toward the longer left tail.
5. Bimodal, because the mean and median differ.

**Correct:** 2

**Solution:**
**Step:** Recall how the mean and median compare. The mean $\bar{x} = \frac{1}{n}\sum x_i$ uses the size of every value, so a long tail pulls it toward the tail. The median depends only on position. Right-skewed: mean $>$ median. Left-skewed: mean $<$ median. Symmetric: mean $=$ median.
**Step:** The mean uses the size of every value, so a long tail pulls it toward the tail. The median depends only on position, so it barely moves. A mean that is *lower* than the median therefore points to a tail on the low side.
**Step:** Here the mean, $48.2$, is lower than the median, $52.0$, so the long tail is on the left. A long left tail means the distribution is left-skewed.
**Step:** That is option 2. Option 1 uses the right reasoning for the wrong name, since skew is named for the tail's side, and option 4 names the skew by the wrong side. Option 3 would need the two to be nearly equal, and a difference of $3.8$ is not small here.
**Step:** The two statistics alone can only suggest the skew, and the graph confirms it. A difference between the mean and median does not say anything about the number of peaks, which rules out option 5.

---

:: id=distribution-shape-20 kp=shape-and-outliers d=4 section=distribution-shape-sec6
? Nine start-up times, in minutes, are

$$4, \quad 5, \quad 5, \quad 6, \quad 6, \quad 7, \quad 7, \quad 8, \quad 40.$$

The value $40$ is an outlier and is removed from the data. Find how much the mean decreases and how much the median changes. Give the mean to $2$ decimal places.

**Input:** Mean decreases by:
**Answer:** 3.78
**Tolerance:** 0.01
**Input:** Median changes by:
**Answer:** 0

**Solution:**
**Step:** Recall the mean and the median of $n$ values:
$$\bar{x} = \frac{1}{n}\sum_{i=1}^{n} x_i, \qquad \text{median} = \text{the middle value of the sorted data (the mean of the two middle values if } n \text{ is even)}.$$
**Step:** First find both statistics with the outlier included. The sum is $4 + 5 + 5 + 6 + 6 + 7 + 7 + 8 + 40 = 88$, so the mean is $\dfrac{88}{9} \approx 9.78$. With $n = 9$ the median is the fifth value, which is $6$.
**Step:** Now remove $40$. The sum is $48$ and there are $8$ values, so the mean is $\dfrac{48}{8} = 6$. With $n = 8$ the median is the mean of the fourth and fifth values, $6$ and $6$, which is $6$.
**Step:** The mean fell from $9.78$ to $6$, a decrease of $\dfrac{88}{9} - 6 = \dfrac{34}{9} \approx 3.78$. The median went from $6$ to $6$, a change of $0$.
**Step:** This is the difference between the two statistics. One extreme value dragged the mean up by almost $4$ minutes, which is more than half the typical time, and the median did not notice. That is why the median is called resistant, and why the mean is pulled toward a tail.
**Step:** Check: the new mean $6$ is the same as the median, as for a roughly symmetric data set.

---

:: id=distribution-shape-21 kp=shape-and-outliers d=5 section=distribution-shape-sec5
? The dot plot shows $15$ values and is symmetric.

![Symmetric dot plot from 25 to 55 with dots stacked 1, 2, 3, 3, 3, 2, 1 at 25, 30, 35, 40, 45, 50, 55](https://posh-nightingale-269.convex.site/dojo/figures/c3f04e3b9bdf98e3.svg)

One more dot is added at $70$. Find the new mean and the new median.

**Input:** New mean:
**Answer:** 41.875
**Input:** New median:
**Answer:** 40

**Solution:**
**Step:** Recall how the mean and median compare. For a symmetric distribution mean $=$ median $= \dfrac{\min + \max}{2}$; adding a far-away dot pulls the mean toward it much more than the median.
**Step:** Before the new dot, the plot is symmetric, so its mean and median both equal the midpoint $\dfrac{25 + 55}{2} = 40$. With $15$ values the sum is $15 \times 40 = 600$.
**Step:** The mean of the new data. Adding $70$ gives a sum of $600 + 70 = 670$ over $16$ values:

$$\frac{670}{16} = 41.875.$$

**Step:** The median of the new data. With $16$ values the median is the mean of the $8$th and $9$th values. The new dot is larger than all the others, so it goes at the end and the first $15$ positions are unchanged. Counting the stacks, positions $7$, $8$ and $9$ are the three dots at $40$.
**Step:** So the $8$th and $9$th values are both $40$, and the median is $\dfrac{40 + 40}{2} = 40$.
**Step:** The mean moved from $40$ to $41.875$ but the median did not move. The new value is on the right, so the data is now slightly right-skewed, and the mean is above the median, as the tail rule predicts.

---

:: id=distribution-shape-22 kp=shape-and-outliers d=4 section=distribution-shape-sec5
? A symmetric data set has a smallest value of $12$ and a mean of $30$. Find the largest value.

**Answer:** 48

**Solution:**
**Step:** Recall how the mean and median compare. For a symmetric distribution
$$\text{mean} = \text{median} = \frac{\min + \max}{2}.$$
**Step:** For a symmetric data set the mean lies at the midpoint, halfway between the smallest and largest values, so $\text{mean} = \dfrac{\text{smallest} + \text{largest}}{2}$. We are using that rule in reverse, to find an end point.
**Step:** Substitute what we know, with the largest value written as $L$:

$$30 = \frac{12 + L}{2}.$$

**Step:** Multiply both sides by $2$ to get $60 = 12 + L$, then subtract $12$ to get $L = 48$.
**Step:** Check: the midpoint of $12$ and $48$ is $\dfrac{12 + 48}{2} = 30$. The mean is $30$, as given, and the two ends are each $18$ from it.

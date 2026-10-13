:: id=sample-proportion-01 kp=sample-proportion d=1 section=sample-proportion-sec1
? In a sample of $200$ capacitors, $18$ fail the leakage test. Find the sample proportion that fail.

**Answer:** 0.09

**Solution:**
**Step:** The sample proportion is the count with the property divided by the sample size: $\hat{p} = \dfrac{x}{n}$. Here $x = 18$ capacitors fail and $n = 200$.
**Step:** Substitute: $\hat{p} = \dfrac{18}{200}$.
**Step:** $\hat{p} = 0.09$, which means $9\%$ of the sample fail.

---

:: id=sample-proportion-02 kp=sample-proportion d=1 section=sample-proportion-sec1
? A sample of $60$ welds is inspected, and $45$ pass. Find the sample proportion that pass.

**Answer:** 0.75

**Solution:**
**Step:** Recall the sample proportion:
$$\hat{p} = \frac{x}{n},$$
where $x$ is the number of observations with the property and $n$ is the sample size.
**Step:** The property we are counting is "passes", so $x = 45$ and $n = 60$.
**Step:** $\hat{p} = \dfrac{45}{60}$, which simplifies by dividing top and bottom by $15$ to $\dfrac{3}{4}$.
**Step:** As a decimal, $\hat{p} = 0.75$, or $75\%$ of the sample passed.

---

:: id=sample-proportion-03 kp=sample-proportion d=2 section=sample-proportion-sec1
? Of $150$ chips tested, $33$ fail burn-in. What percentage of the sample fail?

**Answer:** 22

**Solution:**
**Step:** First find the sample proportion: $\hat{p} = \dfrac{x}{n} = \dfrac{33}{150}$.
**Step:** Dividing gives $\hat{p} = 0.22$.
**Step:** To express a proportion as a percentage, multiply by $100$: $0.22 \times 100 = 22$, so $22\%$ of the sample fail.

---

:: id=sample-proportion-04 kp=sample-proportion d=2 section=sample-proportion-sec2
? Ten sensor offsets, in millivolts, are

$$4.8, \quad 5.3, \quad 5.1, \quad 6.2, \quad 4.9, \quad 5.0, \quad 6.5, \quad 5.2, \quad 5.8, \quad 4.7.$$

Find the sample proportion of offsets greater than $5.5$ mV.

**Answer:** 0.3

**Solution:**
**Step:** Recall the sample proportion:
$$\hat{p} = \frac{x}{n},$$
where $x$ is the number of observations with the property and $n$ is the sample size.
**Step:** The data aren't already classified, so we classify them: an offset has the property if it is greater than $5.5$.
**Step:** Going through the list, the offsets above $5.5$ are $6.2$, $6.5$ and $5.8$. All the others are at most $5.3$. So $x = 3$.
**Step:** There are $n = 10$ offsets, so $\hat{p} = \dfrac{3}{10} = 0.3$.

---

:: id=sample-proportion-05 kp=sample-proportion d=2 section=sample-proportion-sec3
? A sample of $250$ units has a sample proportion defective of $0.06$. How many units in the sample are defective?

**Answer:** 15

**Solution:**
**Step:** The sample proportion is $\hat{p} = \dfrac{x}{n}$. We know $\hat{p}$ and $n$ and want $x$, so rearrange: $x = \hat{p}\, n$.
**Step:** Substitute: $x = 0.06 \times 250$.
**Step:** $x = 15$ defective units. Check: $\dfrac{15}{250} = 0.06$. ✓

---

:: id=sample-proportion-06 kp=sample-proportion d=2 section=sample-proportion-sec1
? In a sample of $200$ bolts, $188$ meet the specification. Find the sample proportion that do **not** meet it.

**Answer:** 0.06

**Solution:**
**Step:** Recall the sample proportion:
$$\hat{p} = \frac{x}{n},$$
where $x$ is the number of observations with the property and $n$ is the sample size.
**Step:** Be careful which group is being asked about. We are given the count that meet the specification, but the question asks for the ones that don't.
**Step:** The number that fail is $200 - 188 = 12$. So $x = 12$ and $n = 200$.
**Step:** $\hat{p} = \dfrac{12}{200} = 0.06$. Equivalently, $1 - \dfrac{188}{200} = 1 - 0.94 = 0.06$.

---

:: id=sample-proportion-07 kp=sample-proportion d=3 section=sample-proportion-sec2
? The numbers of packets dropped in twelve one-minute tests are

$$14, \quad 9, \quad 22, \quad 17, \quad 25, \quad 11, \quad 19, \quad 30, \quad 16, \quad 21, \quad 13, \quad 18.$$

Find the sample proportion of tests with at most $16$ dropped packets, to two decimal places.

**Answer:** 0.42
**Tolerance:** 0.005

**Solution:**
**Step:** Recall the sample proportion:
$$\hat{p} = \frac{x}{n},$$
where $x$ is the number of observations with the property and $n$ is the sample size.
**Step:** "At most $16$" means $16$ or fewer, so the value $16$ itself counts.
**Step:** The tests with $16$ or fewer dropped packets are those with $14, 9, 11, 16$ and $13$. Check the rest are above $16$: $22, 17, 25, 19, 30, 21, 18$ are. That gives $x = 5$ qualifying tests and $7$ others, for $12$ in total.
**Step:** $\hat{p} = \dfrac{5}{12} = 0.4167\ldots$
**Step:** Rounded to two decimal places, $\hat{p} \approx 0.42$.

---

:: id=sample-proportion-08 kp=sample-proportion d=3 section=sample-proportion-sec3
? In a sample, $21$ items are defective and the sample proportion defective is $0.07$. How many items are in the sample?

**Answer:** 300

**Solution:**
**Step:** We know $x = 21$ and $\hat{p} = 0.07$, and the unknown is $n$. Start from $\hat{p} = \dfrac{x}{n}$.
**Step:** Solve for $n$ by multiplying both sides by $n$ and then dividing both sides by $\hat{p}$, which gives $n = \dfrac{x}{\hat{p}}$.
**Step:** Substitute: $n = \dfrac{21}{0.07} = 300$.
**Step:** Check: $\dfrac{21}{300} = 0.07$. ✓

---

:: id=sample-proportion-09 kp=sample-proportion d=3 section=sample-proportion-sec1
? A first sample of $400$ units is $3\%$ defective, and a second sample of $600$ units is $2\%$ defective. Find the sample proportion defective when the two samples are combined.

**Answer:** 0.024

**Solution:**
**Step:** Recall the sample proportion, and that a combined sample pools counts and sizes:
$$\hat{p} = \frac{x}{n}, \qquad \hat{p}_{\text{all}} = \frac{x_1 + x_2}{n_1 + n_2}.$$
**Step:** Don't average the percentages, because the samples have different sizes. Convert each proportion back to a count first.
**Step:** The first sample has $0.03 \times 400 = 12$ defective units, and the second has $0.02 \times 600 = 12$.
**Step:** The combined sample has $12 + 12 = 24$ defective units out of $400 + 600 = 1000$.
**Step:** $\hat{p} = \dfrac{24}{1000} = 0.024$, which is $2.4\%$. It is closer to $2\%$ than to $3\%$ because the second sample is larger.

---

:: id=sample-proportion-10 kp=sample-proportion d=3 section=sample-proportion-sec1
? On shift A, $5$ of $125$ parts are defective. On shift B, $9$ of $180$ parts are defective. Find the sample proportion defective on shift B minus the sample proportion defective on shift A.

**Answer:** 0.01

**Solution:**
**Step:** Recall the sample proportion:
$$\hat{p} = \frac{x}{n},$$
where $x$ is the number of observations with the property and $n$ is the sample size.
**Step:** Compute each shift's proportion separately, since the sample sizes differ. For shift A, $\hat{p}_A = \dfrac{5}{125} = 0.04$.
**Step:** For shift B, $\hat{p}_B = \dfrac{9}{180} = 0.05$.
**Step:** Subtract: $\hat{p}_B - \hat{p}_A = 0.05 - 0.04 = 0.01$.
**Step:** Shift B has the higher proportion defective, although the difference is only one percentage point. The raw counts ($9$ versus $5$) overstate the gap because shift B inspected more parts.

---

:: id=sample-proportion-11 kp=sample-proportion d=4 section=sample-proportion-sec2
? Twenty wafer thicknesses, in micrometres, are

$$4.9, \; 5.2, \; 5.0, \; 4.7, \; 5.3, \; 5.1, \; 4.8, \; 5.4, \; 5.0, \; 4.6, \; 5.2, \; 5.5, \; 4.9, \; 5.1, \; 5.0, \; 4.8, \; 5.3, \; 4.5, \; 5.2, \; 5.0.$$

A wafer is within specification if its thickness is between $4.8$ and $5.2$ inclusive. Find the sample proportion within specification.

**Answer:** 0.65

**Solution:**
**Step:** Recall the sample proportion:
$$\hat{p} = \frac{x}{n},$$
where $x$ is the number of observations with the property and $n$ is the sample size.
**Step:** "Between $4.8$ and $5.2$ inclusive" includes both ends, so $4.8$ and $5.2$ themselves are in specification. Mark each value as you go through the list.
**Step:** The values outside the range are $4.7$, $5.3$, $5.4$, $4.6$, $5.5$, $5.3$ and $4.5$, which is $7$ wafers.
**Step:** Counting the complement is easier here: $20 - 7 = 13$ wafers are within specification.
**Step:** $\hat{p} = \dfrac{13}{20} = 0.65$.
**Step:** Check by listing the $13$ qualifying values: $4.9, 5.2, 5.0, 5.1, 4.8, 5.0, 5.2, 4.9, 5.1, 5.0, 4.8, 5.2, 5.0$, and counting them again.

---

:: id=sample-proportion-12 kp=sample-proportion d=4 section=sample-proportion-sec1
? A link test counts the bit errors in each of $50$ packets:

| bit errors | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| packets | 21 | 12 | 8 | 5 | 4 |

Find the sample proportion of packets with at least one bit error.

**Answer:** 0.58

**Solution:**
**Step:** Recall the sample proportion:
$$\hat{p} = \frac{x}{n},$$
where $x$ is the number of observations with the property and $n$ is the sample size.
**Step:** "At least one error" means $1$ or more, so it covers every column except the first. The property is "has at least one bit error".
**Step:** Add those frequencies: $12 + 8 + 5 + 4 = 29$ packets. Equivalently, take the total away from the error-free packets: $50 - 21 = 29$.
**Step:** The sample size is $n = 50$, so $\hat{p} = \dfrac{29}{50}$.
**Step:** $\hat{p} = 0.58$, so $58\%$ of the packets had at least one bit error.

---

:: id=sample-proportion-13 kp=sample-proportion d=4 section=sample-proportion-sec3
? A sample of $250$ units has a sample proportion defective of $0.08$. A rework step repairs $12$ of the defective units. What is the sample proportion defective afterwards?

**Answer:** 0.032

**Solution:**
**Step:** Recall the sample proportion, and rearrange it for the count:
$$\hat{p} = \frac{x}{n} \quad\Longleftrightarrow\quad x = \hat{p}\, n.$$
**Step:** Convert the proportion into a count. The number defective before rework is $x = \hat{p}\, n = 0.08 \times 250 = 20$.
**Step:** The rework fixes $12$ of them, so $20 - 12 = 8$ remain defective. The sample size doesn't change: it is still $250$ units.
**Step:** The new proportion is $\hat{p} = \dfrac{8}{250}$.
**Step:** $\hat{p} = 0.032$, or $3.2\%$, down from $8\%$.

---

:: id=sample-proportion-14 kp=sample-proportion d=5 section=sample-proportion-sec1
? A first sample of $80$ units contains $6$ defective ones. A second sample of $120$ more units contains $4$ defective ones. Find the sample proportion defective of all the units taken together.

**Answer:** 0.05

**Solution:**
**Step:** Recall the sample proportion, and that a combined sample pools counts and sizes:
$$\hat{p} = \frac{x}{n}, \qquad \hat{p}_{\text{all}} = \frac{x_1 + x_2}{n_1 + n_2}.$$
**Step:** Treat the two samples as one larger sample, because proportions of samples of different sizes can't be averaged directly.
**Step:** The combined number of defective units is $6 + 4 = 10$.
**Step:** The combined sample size is $80 + 120 = 200$.
**Step:** $\hat{p} = \dfrac{10}{200} = 0.05$.
**Step:** Check why averaging would fail. The two sample proportions are $\dfrac{6}{80} = 0.075$ and $\dfrac{4}{120} \approx 0.033$, and their plain average is about $0.054$, which is not $0.05$. The second sample is larger, so it pulls the combined value lower.

---

:: id=sample-proportion-15 kp=sample-proportion d=5 section=sample-proportion-sec3
? In a sample of $350$ units, the sample proportion that pass inspection is $0.94$. How many units failed?

**Answer:** 21

**Solution:**
**Step:** Recall the sample proportion, and that the proportions of a property and its opposite add to $1$:
$$\hat{p} = \frac{x}{n}, \qquad \hat{p}_{\text{fail}} = 1 - \hat{p}_{\text{pass}}.$$
**Step:** The proportion given is for units that **pass**, but the question asks for the number that **fail**. Plan to find the number that pass and subtract, or the proportion that fail first.
**Step:** The proportion that fail is $1 - 0.94 = 0.06$.
**Step:** Use $x = \hat{p}\, n$ with the failing proportion: $x = 0.06 \times 350$.
**Step:** $x = 21$ units failed in the sample.
**Step:** Check by the other route: $0.94 \times 350 = 329$ passed, and $350 - 329 = 21$. ✓

---

:: id=sample-proportion-16 kp=sample-proportion d=1 section=sample-proportion-sec1
? In a sample of $48$ connectors, $12$ have a bent pin. Find the sample proportion with a bent pin.

**Answer:** 0.25

**Solution:**
**Step:** Recall the sample proportion:
$$\hat{p} = \frac{x}{n},$$
where $x$ is the number of observations with the property and $n$ is the sample size.
**Step:** The count with the property (a bent pin) is $x = 12$, and the sample size is $n = 48$.
**Step:** $\hat{p} = \dfrac{12}{48}$, which reduces to $\dfrac14$ since $12 \times 4 = 48$.
**Step:** As a decimal, $\hat{p} = 0.25$, so a quarter of the sample have a bent pin.

---

:: id=sample-proportion-17 kp=sample-proportion d=1 section=sample-proportion-sec1
? In a sample of $140$ light bulbs, $7$ are faulty. Find the sample proportion that are faulty.

**Answer:** 0.05

**Solution:**
**Step:** The sample proportion is $\hat{p} = \dfrac{x}{n}$, where $x$ is the number in the sample with the property and $n$ is the sample size.
**Step:** Here the property is "faulty", so $x = 7$, and the sample size is $n = 140$.
**Step:** $\hat{p} = \dfrac{7}{140} = 0.05$, so $5\%$ of the sampled bulbs are faulty.

---

:: id=sample-proportion-18 kp=sample-proportion d=2 section=sample-proportion-sec3
? A sample of $400$ parts has a sample proportion defective of $0.035$. How many parts in the sample are defective?

**Answer:** 14

**Solution:**
**Step:** From $\hat{p} = \dfrac{x}{n}$, multiplying both sides by $n$ gives the count: $x = \hat{p}\,n$.
**Step:** Here $\hat{p} = 0.035$ and $n = 400$, so $x = 0.035 \times 400 = 14$.
**Step:** So $14$ parts are defective. Check: $\dfrac{14}{400} = 0.035$, and a count must be a whole number, which $14$ is.

---

:: id=sample-proportion-19 kp=sample-proportion d=2 section=sample-proportion-sec1
? In a sample of $90$ customers, $36$ did **not** renew their subscription. Find the sample proportion that did renew.

**Answer:** 0.6

**Solution:**
**Step:** The question asks about the customers who renewed, so first count them. Those who did not renew number $36$, so $90 - 36 = 54$ renewed.
**Step:** The sample proportion is $\hat{p} = \dfrac{x}{n}$ with $x = 54$ and $n = 90$.
**Step:** $\hat{p} = \dfrac{54}{90} = 0.6$. Equivalently, $1 - \dfrac{36}{90} = 1 - 0.4 = 0.6$, since every customer either renewed or did not.

---

:: id=sample-proportion-20 kp=sample-proportion d=3 section=sample-proportion-sec3
? In a survey sample, $27$ people said they cycle to work, which is a sample proportion of $0.15$. How many people are in the sample?

**Answer:** 180

**Solution:**
**Step:** This time we know the count $x$ and the proportion $\hat{p}$, and we want the sample size $n$. Start from $\hat{p} = \dfrac{x}{n}$.
**Step:** Multiply both sides by $n$ and divide by $\hat{p}$ to get $n = \dfrac{x}{\hat{p}}$.
**Step:** With $x = 27$ and $\hat{p} = 0.15$: $n = \dfrac{27}{0.15} = 180$ people.
**Step:** Check: $\dfrac{27}{180} = 0.15$. A common slip is to multiply instead, $27 \times 0.15 = 4.05$, which is not even a whole number of people.

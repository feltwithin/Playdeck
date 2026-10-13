:: id=median-and-mode-01 kp=median-and-mode d=1 section=median-and-mode-sec1
? Find the median of the data set:

$$17, \quad 9, \quad 23, \quad 12, \quad 15$$

**Answer:** 15

**Solution:**
**Step:** Recall the median. Sort the $n$ values as $x_{(1)} \le x_{(2)} \le \dots \le x_{(n)}$. If $n$ is odd, the median is the single middle value; if $n$ is even, it is the mean of the two middle values:
$$\text{median} = \begin{cases} x_{((n+1)/2)} & n \text{ odd},\\[4pt] \dfrac{x_{(n/2)} + x_{(n/2+1)}}{2} & n \text{ even}.\end{cases}$$
**Step:** The median is the middle value of the sorted list, so sort first: $9, 12, 15, 17, 23$.
**Step:** There are $n = 5$ values, an odd number, so there is one middle value, in position $\dfrac{5+1}{2} = 3$.
**Step:** The third value is $15$. Two values lie below it and two above, which confirms it is in the middle.

---

:: id=median-and-mode-02 kp=median-and-mode d=1 section=median-and-mode-sec1
? Find the median of the data set:

$$25, \quad 31, \quad 22, \quad 28, \quad 35, \quad 19, \quad 30$$

**Answer:** 28

**Solution:**
**Step:** Recall the median. Sort the $n$ values as $x_{(1)} \le x_{(2)} \le \dots \le x_{(n)}$. If $n$ is odd, the median is the single middle value; if $n$ is even, it is the mean of the two middle values:
$$\text{median} = \begin{cases} x_{((n+1)/2)} & n \text{ odd},\\[4pt] \dfrac{x_{(n/2)} + x_{(n/2+1)}}{2} & n \text{ even}.\end{cases}$$
**Step:** The list isn't sorted, and the median is defined on the sorted list. Sorted: $19, 22, 25, 28, 30, 31, 35$.
**Step:** There are $n = 7$ values, so the middle is position $\dfrac{7+1}{2} = 4$.
**Step:** The fourth value is $28$. Three values are below it and three above.

---

:: id=median-and-mode-03 kp=median-and-mode d=2 section=median-and-mode-sec1
? A technician counts the defective dice on each of seven wafers:

$$6, \quad 2, \quad 6, \quad 4, \quad 9, \quad 2, \quad 5$$

Find the median number of defective dice per wafer.

**Answer:** 5

**Solution:**
**Step:** Recall the median. Sort the $n$ values as $x_{(1)} \le x_{(2)} \le \dots \le x_{(n)}$. If $n$ is odd, the median is the single middle value; if $n$ is even, it is the mean of the two middle values:
$$\text{median} = \begin{cases} x_{((n+1)/2)} & n \text{ odd},\\[4pt] \dfrac{x_{(n/2)} + x_{(n/2+1)}}{2} & n \text{ even}.\end{cases}$$
**Step:** We want the middle count once the wafers are ranked by number of defects, so sort the counts, keeping repeats: $2, 2, 4, 5, 6, 6, 9$.
**Step:** With $n = 7$ the middle is position $4$.
**Step:** The fourth count is $5$, so the median is $5$ defective dice. Notice that the repeated values ($2$ twice, $6$ twice) each take up two places in the list; dropping the repeats would have shifted the middle.

---

:: id=median-and-mode-04 kp=median-and-mode d=2 section=median-and-mode-sec1
? Seven VS-100 sensors have settling times, in milliseconds, of

$$12.4, \quad 11.8, \quad 13.1, \quad 12.9, \quad 11.5, \quad 12.2, \quad 13.0.$$

Find the median settling time.

**Answer:** 12.4

**Solution:**
**Step:** Recall the median. Sort the $n$ values as $x_{(1)} \le x_{(2)} \le \dots \le x_{(n)}$. If $n$ is odd, the median is the single middle value; if $n$ is even, it is the mean of the two middle values:
$$\text{median} = \begin{cases} x_{((n+1)/2)} & n \text{ odd},\\[4pt] \dfrac{x_{(n/2)} + x_{(n/2+1)}}{2} & n \text{ even}.\end{cases}$$
**Step:** Sort the times from smallest to largest: $11.5, 11.8, 12.2, 12.4, 12.9, 13.0, 13.1$. Compare decimals digit by digit from the left, so $12.2 < 12.4 < 12.9$.
**Step:** There are $n = 7$ times, so the median sits in position $4$.
**Step:** The fourth time is $12.4$ ms. It is the original first reading, which shows that the median doesn't need to be the "middle" of the list as given.

---

:: id=median-and-mode-05 kp=median-and-mode d=1 section=median-and-mode-sec2
? Find the median of the data set:

$$8, \quad 3, \quad 10, \quad 5, \quad 12, \quad 6$$

**Answer:** 7

**Solution:**
**Step:** Recall the median. Sort the $n$ values as $x_{(1)} \le x_{(2)} \le \dots \le x_{(n)}$. If $n$ is odd, the median is the single middle value; if $n$ is even, it is the mean of the two middle values:
$$\text{median} = \begin{cases} x_{((n+1)/2)} & n \text{ odd},\\[4pt] \dfrac{x_{(n/2)} + x_{(n/2+1)}}{2} & n \text{ even}.\end{cases}$$
**Step:** Sort the data: $3, 5, 6, 8, 10, 12$.
**Step:** There are $n = 6$ values, an even number, so no single value is in the middle. The two middle values are in positions $3$ and $4$: they are $6$ and $8$.
**Step:** The median is their mean: $\dfrac{6 + 8}{2} = 7$.

---

:: id=median-and-mode-06 kp=median-and-mode d=2 section=median-and-mode-sec2
? Eight batteries last the following number of hours:

$$41, \quad 37, \quad 44, \quad 39, \quad 45, \quad 38, \quad 43, \quad 40.$$

Find the median lifetime.

**Answer:** 40.5

**Solution:**
**Step:** Recall the median. Sort the $n$ values as $x_{(1)} \le x_{(2)} \le \dots \le x_{(n)}$. If $n$ is odd, the median is the single middle value; if $n$ is even, it is the mean of the two middle values:
$$\text{median} = \begin{cases} x_{((n+1)/2)} & n \text{ odd},\\[4pt] \dfrac{x_{(n/2)} + x_{(n/2+1)}}{2} & n \text{ even}.\end{cases}$$
**Step:** Sort the lifetimes: $37, 38, 39, 40, 41, 43, 44, 45$.
**Step:** With $n = 8$, an even number, the median is the mean of the two middle values, in positions $4$ and $5$. Those are $40$ and $41$.
**Step:** $\dfrac{40 + 41}{2} = 40.5$ hours. The median is not one of the batteries' lifetimes, which is normal when $n$ is even and the two middle values differ.

---

:: id=median-and-mode-07 kp=median-and-mode d=3 section=median-and-mode-sec2
? Ten tensile tests give breaking strengths, in kN, of

$$52, \quad 47, \quad 55, \quad 49, \quad 51, \quad 47, \quad 58, \quad 53, \quad 50, \quad 56.$$

Find the median strength.

**Answer:** 51.5

**Solution:**
**Step:** Recall the median. Sort the $n$ values as $x_{(1)} \le x_{(2)} \le \dots \le x_{(n)}$. If $n$ is odd, the median is the single middle value; if $n$ is even, it is the mean of the two middle values:
$$\text{median} = \begin{cases} x_{((n+1)/2)} & n \text{ odd},\\[4pt] \dfrac{x_{(n/2)} + x_{(n/2+1)}}{2} & n \text{ even}.\end{cases}$$
**Step:** The median comes from the sorted list, so sort all ten values, keeping both $47$'s: $47, 47, 49, 50, 51, 52, 53, 55, 56, 58$. Check that the count is still $10$.
**Step:** With $n = 10$ the list splits into two halves of five, and the median is the mean of the values in positions $5$ and $6$.
**Step:** Those values are $51$ and $52$, so the median is $\dfrac{51 + 52}{2} = 51.5$ kN.
**Step:** Sense check: five values are at or below $51$ and five are at or above $52$, so $51.5$ lies between the two halves.

---

:: id=median-and-mode-08 kp=median-and-mode d=4 section=median-and-mode-sec2
? A temperature sensor's drift from its nominal output, in $^\circ$C, is recorded thirteen times:

$$-0.4, \quad 1.2, \quad 0.3, \quad -1.1, \quad 0.8, \quad 0.3, \quad -0.6, \quad 1.5, \quad -0.2, \quad 0.9, \quad -0.9, \quad 0.1, \quad 0.6.$$

Find the median drift.

**Answer:** 0.3

**Solution:**
**Step:** Recall the median. Sort the $n$ values as $x_{(1)} \le x_{(2)} \le \dots \le x_{(n)}$. If $n$ is odd, the median is the single middle value; if $n$ is even, it is the mean of the two middle values:
$$\text{median} = \begin{cases} x_{((n+1)/2)} & n \text{ odd},\\[4pt] \dfrac{x_{(n/2)} + x_{(n/2+1)}}{2} & n \text{ even}.\end{cases}$$
**Step:** Negative numbers sort by size on the number line, so $-1.1$ is the smallest and $-0.2$ is the largest of the negatives. Sorted: $-1.1, -0.9, -0.6, -0.4, -0.2, 0.1, 0.3, 0.3, 0.6, 0.8, 0.9, 1.2, 1.5$.
**Step:** Count to make sure nothing was lost: there are $13$ values, and the list above has $13$.
**Step:** With $n = 13$ the median is in position $\dfrac{13+1}{2} = 7$.
**Step:** The seventh value is $0.3$ (the first of the two $0.3$'s). Six values are below it and six above, so the median drift is $0.3\ ^\circ$C.

---

:: id=median-and-mode-09 kp=median-and-mode d=5 section=median-and-mode-sec2
? Sixteen requests to a service take the following times, in milliseconds:

$$120, \quad 95, \quad 101, \quad 98, \quad 640, \quad 104, \quad 99, \quad 97, \quad 110, \quad 102, \quad 96, \quad 105, \quad 100, \quad 99, \quad 103, \quad 98.$$

Find the median response time.

**Answer:** 100.5

**Solution:**
**Step:** Recall the median. Sort the $n$ values as $x_{(1)} \le x_{(2)} \le \dots \le x_{(n)}$. If $n$ is odd, the median is the single middle value; if $n$ is even, it is the mean of the two middle values:
$$\text{median} = \begin{cases} x_{((n+1)/2)} & n \text{ odd},\\[4pt] \dfrac{x_{(n/2)} + x_{(n/2+1)}}{2} & n \text{ even}.\end{cases}$$
**Step:** Sort all sixteen times, keeping repeats ($98$ twice, $99$ twice): $95, 96, 97, 98, 98, 99, 99, 100, 101, 102, 103, 104, 105, 110, 120, 640$.
**Step:** There are $n = 16$ values, so the median is the mean of the values in positions $\dfrac{16}{2} = 8$ and $9$.
**Step:** Position $8$ holds $100$ and position $9$ holds $101$.
**Step:** The median is $\dfrac{100 + 101}{2} = 100.5$ ms.
**Step:** The slow request at $640$ ms does not affect the median at all: it would give the same answer if that request took $64\,000$ ms. The mean of these times is about $135$ ms, pulled up by that one request, so the median describes a typical request far better.

---

:: id=median-and-mode-10 kp=median-and-mode d=1 section=median-and-mode-sec3
? Find the mode of the data set:

$$3, \quad 3, \quad 4, \quad 4, \quad 4, \quad 4, \quad 5, \quad 7, \quad 7$$

**Answer:** 4

**Solution:**
**Step:** Recall the definition: the **mode** is the value with the highest frequency, $\text{mode} = \arg\max_x f(x)$, where $f(x)$ is the number of times $x$ occurs. A data set can have more than one mode (a tie), or none if every value occurs equally often.
**Step:** The mode is the value that occurs most often, so tally each value: $3$ appears twice, $4$ appears four times, $5$ once, $7$ twice.
**Step:** The largest tally is $4$ occurrences, belonging to the value $4$.
**Step:** The mode is $4$ (the value), not the number of times it occurs.

---

:: id=median-and-mode-11 kp=median-and-mode d=1 section=median-and-mode-sec3
? Find the mode of the data set:

$$9, \quad 2, \quad 5, \quad 9, \quad 7, \quad 9, \quad 2, \quad 6$$

**Answer:** 9

**Solution:**
**Step:** Recall the definition: the **mode** is the value with the highest frequency, $\text{mode} = \arg\max_x f(x)$, where $f(x)$ is the number of times $x$ occurs. A data set can have more than one mode (a tie), or none if every value occurs equally often.
**Step:** The data are not sorted, so tally carefully, value by value: $2$ appears twice, $5$ once, $6$ once, $7$ once, $9$ three times.
**Step:** Add the tallies to check nothing was missed: $2 + 1 + 1 + 1 + 3 = 8$, which is the number of values.
**Step:** The largest tally is $3$, for the value $9$, so the mode is $9$.

---

:: id=median-and-mode-12 kp=median-and-mode d=2 section=median-and-mode-sec3
? Find the mode of the data set:

$$11, \quad 4, \quad 11, \quad 4, \quad 11, \quad 15, \quad 4, \quad 11$$

**Answer:** 11

**Solution:**
**Step:** Recall the definition: the **mode** is the value with the highest frequency, $\text{mode} = \arg\max_x f(x)$, where $f(x)$ is the number of times $x$ occurs. A data set can have more than one mode (a tie), or none if every value occurs equally often.
**Step:** Tally each distinct value: $4$ appears three times, $11$ appears four times, and $15$ appears once.
**Step:** Check the total: $3 + 4 + 1 = 8$, the number of values in the list.
**Step:** The value with the largest tally is $11$ (four times), so the mode is $11$. It beats $4$ by a single occurrence, so a quick glance can mislead: counting is safer.

---

:: id=median-and-mode-13 kp=median-and-mode d=1 section=median-and-mode-sec4
? The data set below has exactly two modes. Find them.

$$2, \quad 2, \quad 2, \quad 6, \quad 7, \quad 8, \quad 8, \quad 8, \quad 9$$

**Input:** $\text{mode} =$
**Answer:** 2
**Input:** $\text{mode} =$
**Answer:** 8
**Order:** any

**Solution:**
**Step:** Recall the definition: the **mode** is the value with the highest frequency, $\text{mode} = \arg\max_x f(x)$, where $f(x)$ is the number of times $x$ occurs. A data set can have more than one mode (a tie), or none if every value occurs equally often.
**Step:** Tally each value: $2$ appears three times, $6$ once, $7$ once, $8$ three times, $9$ once.
**Step:** The top tally is $3$, and two different values reach it.
**Step:** Both are modes: $2$ and $8$. When values tie for the top tally, every one of them is a mode.

---

:: id=median-and-mode-14 kp=median-and-mode d=2 section=median-and-mode-sec4
? The data set below has exactly two modes. Find them.

$$7, \quad 3, \quad 9, \quad 3, \quad 7, \quad 2, \quad 5$$

**Input:** $\text{mode} =$
**Answer:** 3
**Input:** $\text{mode} =$
**Answer:** 7
**Order:** any

**Solution:**
**Step:** Recall the definition: the **mode** is the value with the highest frequency, $\text{mode} = \arg\max_x f(x)$, where $f(x)$ is the number of times $x$ occurs. A data set can have more than one mode (a tie), or none if every value occurs equally often.
**Step:** Tally the unsorted list: $2$ appears once, $3$ twice, $5$ once, $7$ twice, $9$ once. The tallies add to $7$, matching the number of values.
**Step:** The top tally is $2$, reached by both $3$ and $7$.
**Step:** The two modes are $3$ and $7$. They are not next to each other in the data as given, which is one more reason to tally rather than scan.

---

:: id=median-and-mode-15 kp=median-and-mode d=3 section=median-and-mode-sec4
? The data set below has exactly two modes. Find them.

$$1.5, \quad 2.0, \quad 1.5, \quad 2.5, \quad 2.0, \quad 3.0, \quad 1.5, \quad 2.0, \quad 4.0$$

**Input:** $\text{mode} =$
**Answer:** 1.5
**Input:** $\text{mode} =$
**Answer:** 2.0
**Order:** any

**Solution:**
**Step:** Recall the definition: the **mode** is the value with the highest frequency, $\text{mode} = \arg\max_x f(x)$, where $f(x)$ is the number of times $x$ occurs. A data set can have more than one mode (a tie), or none if every value occurs equally often.
**Step:** Decimals are values like any others, so tally them. $1.5$ appears three times, $2.0$ three times, and each of $2.5$, $3.0$, $4.0$ once.
**Step:** The tallies add to $3 + 3 + 1 + 1 + 1 = 9$, the number of values, so nothing was missed.
**Step:** The top tally is $3$, shared by $1.5$ and $2.0$.
**Step:** Both are modes: $1.5$ and $2.0$. Note that $2.5$ is not a mode just because it falls between them: the mode depends on counts, not on position.

---

:: id=median-and-mode-16 kp=median-and-mode d=2 section=median-and-mode-sec5
? A packer records the number of sensors in each of nine boxes:

$$12, \quad 10, \quad 12, \quad 11, \quad 12, \quad 10, \quad 14, \quad 12, \quad 11.$$

Find the mode of the number of sensors per box.

**Answer:** 12

**Solution:**
**Step:** Recall the definition: the **mode** is the value with the highest frequency, $\text{mode} = \arg\max_x f(x)$, where $f(x)$ is the number of times $x$ occurs. A data set can have more than one mode (a tie), or none if every value occurs equally often.
**Step:** The question asks for the box size that occurs most often, so tally the box sizes: $10$ occurs twice, $11$ twice, $12$ four times, $14$ once.
**Step:** The tallies add to $2 + 2 + 4 + 1 = 9$, which is the number of boxes.
**Step:** The largest tally belongs to $12$, so the mode is $12$ sensors per box.

---

:: id=median-and-mode-17 kp=median-and-mode d=3 section=median-and-mode-sec5
? A line inspector counts the defects on each of twelve boards:

$$0, \quad 2, \quad 1, \quad 0, \quad 0, \quad 3, \quad 1, \quad 0, \quad 2, \quad 0, \quad 1, \quad 4.$$

Find the mode of the number of defects per board.

**Answer:** 0

**Solution:**
**Step:** Recall the definition: the **mode** is the value with the highest frequency, $\text{mode} = \arg\max_x f(x)$, where $f(x)$ is the number of times $x$ occurs. A data set can have more than one mode (a tie), or none if every value occurs equally often.
**Step:** We want the defect count that occurs on the most boards. Tally the counts: $0$ occurs five times, $1$ three times, $2$ twice, $3$ once, $4$ once.
**Step:** Check the total: $5 + 3 + 2 + 1 + 1 = 12$ boards.
**Step:** The largest tally is $5$, for the count $0$.
**Step:** The mode is $0$ defects. It is a perfectly good answer: the mode is the most common value, and here the most common board has no defects at all. Do not confuse it with "no mode".

---

:: id=median-and-mode-18 kp=median-and-mode d=2 section=median-and-mode-sec5
? A technician records the number of rejected units in each of seven shifts:

$$3, \quad 5, \quad 4, \quad 3, \quad 6, \quad 5, \quad 2.$$

The data set has exactly two modes. Find them.

**Input:** $\text{mode} =$
**Answer:** 3
**Input:** $\text{mode} =$
**Answer:** 5
**Order:** any

**Solution:**
**Step:** Recall the definition: the **mode** is the value with the highest frequency, $\text{mode} = \arg\max_x f(x)$, where $f(x)$ is the number of times $x$ occurs. A data set can have more than one mode (a tie), or none if every value occurs equally often.
**Step:** Tally the rejection counts: $2$ occurs once, $3$ twice, $4$ once, $5$ twice, $6$ once.
**Step:** The top tally is $2$ shifts, shared by two different counts.
**Step:** Both are modes: $3$ and $5$. Each of those two rejection counts occurred on two different shifts, and no other count did.

---

:: id=median-and-mode-19 kp=median-and-mode d=4 section=median-and-mode-sec5
? The number of failed login attempts in each of fifteen hours is

$$4, \quad 2, \quad 7, \quad 4, \quad 9, \quad 7, \quad 2, \quad 5, \quad 4, \quad 7, \quad 2, \quad 8, \quad 1, \quad 6, \quad 3.$$

The data set has exactly three modes. Find them.

**Input:** $\text{mode} =$
**Answer:** 2
**Input:** $\text{mode} =$
**Answer:** 4
**Input:** $\text{mode} =$
**Answer:** 7
**Order:** any

**Solution:**
**Step:** Recall the definition: the **mode** is the value with the highest frequency, $\text{mode} = \arg\max_x f(x)$, where $f(x)$ is the number of times $x$ occurs. A data set can have more than one mode (a tie), or none if every value occurs equally often.
**Step:** With fifteen unsorted values, tally in order of value to avoid losing track. The counts are: $1$ once, $2$ three times, $3$ once, $4$ three times, $5$ once, $6$ once, $7$ three times, $8$ once, $9$ once.
**Step:** Check that the tallies add up to the number of hours: $1 + 3 + 1 + 3 + 1 + 1 + 3 + 1 + 1 = 15$.
**Step:** The top tally is $3$, and three different values reach it: $2$, $4$ and $7$.
**Step:** All three are modes. There is no limit to how many modes a data set can have: every value tied for the highest count is one.

---

:: id=median-and-mode-20 kp=median-and-mode d=5 section=median-and-mode-sec5
? Twenty VS-100 units have output offsets, in millivolts, of

$$14, \quad 12, \quad 15, \quad 12, \quad 13, \quad 14, \quad 16, \quad 12, \quad 14, \quad 13, \quad 15, \quad 12, \quad 14, \quad 17, \quad 13, \quad 12, \quad 15, \quad 14, \quad 13, \quad 18.$$

The data set has exactly two modes. Find them.

**Input:** $\text{mode} =$
**Answer:** 12
**Input:** $\text{mode} =$
**Answer:** 14
**Order:** any

**Solution:**
**Step:** Recall the definition: the **mode** is the value with the highest frequency, $\text{mode} = \arg\max_x f(x)$, where $f(x)$ is the number of times $x$ occurs. A data set can have more than one mode (a tie), or none if every value occurs equally often.
**Step:** Twenty values is too many to eyeball, so tally systematically, one distinct value at a time, scanning the whole list for each: $12$ appears five times, $13$ four times, $14$ five times, $15$ three times, and each of $16$, $17$ and $18$ once.
**Step:** Check the tallies against the number of units: $5 + 4 + 5 + 3 + 1 + 1 + 1 = 20$.
**Step:** The highest tally is $5$. Two values reach it, $12$ and $14$.
**Step:** The value $13$ comes close with four occurrences, but close does not count: a value is a mode only if its tally equals the maximum.
**Step:** The modes are $12$ mV and $14$ mV.

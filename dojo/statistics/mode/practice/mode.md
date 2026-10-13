:: id=median-and-mode-10 kp=mode d=1 section=mode-sec1
? Find the mode of the data set:

$$3, \quad 3, \quad 4, \quad 4, \quad 4, \quad 4, \quad 5, \quad 7, \quad 7$$

**Answer:** 4

**Solution:**
**Step:** Recall the definition: the **mode** is the value with the highest frequency, $\text{mode} = \arg\max_x f(x)$, where $f(x)$ is the number of times $x$ occurs. A data set can have more than one mode (a tie), or none if every value occurs equally often.
**Step:** The mode is the value that occurs most often, so tally each value: $3$ appears twice, $4$ appears four times, $5$ once, $7$ twice.
**Step:** The largest tally is $4$ occurrences, belonging to the value $4$.
**Step:** The mode is $4$ (the value), not the number of times it occurs.

---

:: id=median-and-mode-11 kp=mode d=1 section=mode-sec1
? Find the mode of the data set:

$$9, \quad 2, \quad 5, \quad 9, \quad 7, \quad 9, \quad 2, \quad 6$$

**Answer:** 9

**Solution:**
**Step:** Recall the definition: the **mode** is the value with the highest frequency, $\text{mode} = \arg\max_x f(x)$, where $f(x)$ is the number of times $x$ occurs. A data set can have more than one mode (a tie), or none if every value occurs equally often.
**Step:** The data are not sorted, so tally carefully, value by value: $2$ appears twice, $5$ once, $6$ once, $7$ once, $9$ three times.
**Step:** Add the tallies to check nothing was missed: $2 + 1 + 1 + 1 + 3 = 8$, which is the number of values.
**Step:** The largest tally is $3$, for the value $9$, so the mode is $9$.

---

:: id=median-and-mode-12 kp=mode d=2 section=mode-sec1
? Find the mode of the data set:

$$11, \quad 4, \quad 11, \quad 4, \quad 11, \quad 15, \quad 4, \quad 11$$

**Answer:** 11

**Solution:**
**Step:** Recall the definition: the **mode** is the value with the highest frequency, $\text{mode} = \arg\max_x f(x)$, where $f(x)$ is the number of times $x$ occurs. A data set can have more than one mode (a tie), or none if every value occurs equally often.
**Step:** Tally each distinct value: $4$ appears three times, $11$ appears four times, and $15$ appears once.
**Step:** Check the total: $3 + 4 + 1 = 8$, the number of values in the list.
**Step:** The value with the largest tally is $11$ (four times), so the mode is $11$. It beats $4$ by a single occurrence, so a quick glance can mislead: counting is safer.

---

:: id=median-and-mode-13 kp=mode d=1 section=mode-sec2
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

:: id=median-and-mode-14 kp=mode d=2 section=mode-sec2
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

:: id=median-and-mode-15 kp=mode d=3 section=mode-sec2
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

:: id=median-and-mode-16 kp=mode d=2 section=mode-sec3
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

:: id=median-and-mode-17 kp=mode d=3 section=mode-sec3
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

:: id=median-and-mode-18 kp=mode d=2 section=mode-sec3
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

:: id=median-and-mode-19 kp=mode d=4 section=mode-sec3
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

:: id=median-and-mode-20 kp=mode d=5 section=mode-sec3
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

---

:: id=mode-01 kp=mode d=1 section=mode-sec1
? Find the mode of the data set:

$$3, \quad 5, \quad 5, \quad 6, \quad 5, \quad 8, \quad 3$$

**Answer:** 5

**Solution:**
**Step:** Recall the definition: the **mode** is the value with the highest frequency, $\text{mode} = \arg\max_x f(x)$, where $f(x)$ is the number of times $x$ occurs. A data set can have more than one mode (a tie), or none if every value occurs equally often.
**Step:** Tally each value: $3$ appears twice, $5$ three times, $6$ once and $8$ once.
**Step:** The largest tally is $3$, and only the value $5$ reaches it.
**Step:** So the mode is $5$. It is the value that occurs most often, not the number of times it occurs.

---

:: id=mode-02 kp=mode d=2 section=mode-sec1
? Find the mode of the data set:

$$12, \quad 15, \quad 12, \quad 18, \quad 15, \quad 12, \quad 20, \quad 15, \quad 12$$

**Answer:** 12

**Solution:**
**Step:** Recall the definition: the **mode** is the value with the highest frequency, $\text{mode} = \arg\max_x f(x)$, where $f(x)$ is the number of times $x$ occurs. A data set can have more than one mode (a tie), or none if every value occurs equally often.
**Step:** Tally each value: $12$ appears four times, $15$ three times, $18$ once and $20$ once.
**Step:** Check the total: $4 + 3 + 1 + 1 = 9$, the number of values, so nothing was missed.
**Step:** The top tally is $4$, for the value $12$. The value $15$ comes second with three, which is not enough, so the single mode is $12$.

---

:: id=mode-03 kp=mode d=3 section=mode-sec1
? Ten resistors are measured, and their tolerances, as a percentage of the nominal value, are

$$0.25, \quad 0.30, \quad 0.25, \quad 0.35, \quad 0.30, \quad 0.25, \quad 0.40, \quad 0.30, \quad 0.25, \quad 0.35.$$

Find the mode.

**Answer:** 0.25

**Solution:**
**Step:** Recall the definition: the **mode** is the value with the highest frequency, $\text{mode} = \arg\max_x f(x)$, where $f(x)$ is the number of times $x$ occurs. A data set can have more than one mode (a tie), or none if every value occurs equally often.
**Step:** Decimals are tallied like any other values. $0.25$ appears four times, $0.30$ three times, $0.35$ twice and $0.40$ once.
**Step:** Check the total: $4 + 3 + 2 + 1 = 10$, the number of resistors.
**Step:** The largest tally is $4$, and only $0.25$ reaches it.
**Step:** So the mode is $0.25\%$. A sorted list would make the counting easier, but the mode itself depends only on the tallies, not on the order.

---

:: id=mode-04 kp=mode d=4 section=mode-sec1
? A call centre records the number of calls answered in each of sixteen fifteen-minute slots:

$$7, \quad 9, \quad 8, \quad 7, \quad 10, \quad 9, \quad 7, \quad 8, \quad 9, \quad 11, \quad 7, \quad 9, \quad 8, \quad 7, \quad 10, \quad 6.$$

Find the mode.

**Answer:** 7

**Solution:**
**Step:** Recall the definition: the **mode** is the value with the highest frequency, $\text{mode} = \arg\max_x f(x)$, where $f(x)$ is the number of times $x$ occurs. A data set can have more than one mode (a tie), or none if every value occurs equally often.
**Step:** Sixteen values is too many to judge by eye, so tally one distinct value at a time, scanning the whole list for each. $6$ appears once, $7$ five times, $8$ three times, $9$ four times, $10$ twice and $11$ once.
**Step:** Check the tallies against the number of slots: $1 + 5 + 3 + 4 + 2 + 1 = 16$.
**Step:** The highest tally is $5$, reached only by $7$. The value $9$ is close with four, but close is not a tie.
**Step:** So the single mode is $7$ calls per slot.

---

:: id=mode-05 kp=mode d=2 section=mode-sec2
? The data set below has exactly two modes. Find them.

$$3, \quad 8, \quad 3, \quad 6, \quad 8, \quad 1, \quad 9$$

**Input:** $\text{mode} =$
**Answer:** 3
**Input:** $\text{mode} =$
**Answer:** 8
**Order:** any

**Solution:**
**Step:** Recall the definition: the **mode** is the value with the highest frequency, $\text{mode} = \arg\max_x f(x)$, where $f(x)$ is the number of times $x$ occurs. A data set can have more than one mode (a tie), or none if every value occurs equally often.
**Step:** Tally each value: $1$ once, $3$ twice, $6$ once, $8$ twice, $9$ once.
**Step:** The top tally is $2$, and two values reach it: $3$ and $8$.
**Step:** Both are modes. When values tie for the top tally, we report every one of them.

---

:: id=mode-06 kp=mode d=3 section=mode-sec2
? The data set below has exactly three modes. Find them.

$$21, \quad 24, \quad 21, \quad 27, \quad 24, \quad 30, \quad 27, \quad 21, \quad 24, \quad 27, \quad 33$$

**Input:** $\text{mode} =$
**Answer:** 21
**Input:** $\text{mode} =$
**Answer:** 24
**Input:** $\text{mode} =$
**Answer:** 27
**Order:** any

**Solution:**
**Step:** Recall the definition: the **mode** is the value with the highest frequency, $\text{mode} = \arg\max_x f(x)$, where $f(x)$ is the number of times $x$ occurs. A data set can have more than one mode (a tie), or none if every value occurs equally often.
**Step:** Tally each value: $21$ appears three times, $24$ three times, $27$ three times, and $30$ and $33$ once each.
**Step:** Check the total: $3 + 3 + 3 + 1 + 1 = 11$, the number of values.
**Step:** The top tally is $3$, and three different values reach it.
**Step:** So the modes are $21$, $24$ and $27$. A data set can have as many modes as there are values tied for the highest count.

---

:: id=mode-07 kp=mode d=4 section=mode-sec2
? A thermostat's error, in degrees Celsius, is logged fourteen times:

$$-2, \quad 1, \quad 0, \quad -2, \quad 3, \quad 1, \quad -1, \quad 0, \quad 1, \quad -2, \quad 4, \quad 0, \quad 1, \quad -2.$$

The data set has exactly two modes. Find them.

**Input:** $\text{mode} =$
**Answer:** -2
**Input:** $\text{mode} =$
**Answer:** 1
**Order:** any

**Solution:**
**Step:** Recall the definition: the **mode** is the value with the highest frequency, $\text{mode} = \arg\max_x f(x)$, where $f(x)$ is the number of times $x$ occurs. A data set can have more than one mode (a tie), or none if every value occurs equally often.
**Step:** Negative values and $0$ are tallied like any other values. Go through the distinct values in order: $-2$ appears four times, $-1$ once, $0$ three times, $1$ four times, $3$ once and $4$ once.
**Step:** Check the tallies against the number of readings: $4 + 1 + 3 + 4 + 1 + 1 = 14$.
**Step:** The highest tally is $4$, reached by $-2$ and by $1$. The value $0$ has three, one short of the top.
**Step:** So the modes are $-2\,^\circ$C and $1\,^\circ$C. Take care to keep the minus sign: $2$ does not appear in the data at all.

---

:: id=mode-08 kp=mode d=2 section=mode-sec3
? A team scored the following numbers of goals in its last eight matches:

$$2, \quad 1, \quad 3, \quad 2, \quad 0, \quad 2, \quad 1, \quad 4$$

Find the mode of the number of goals per match.

**Answer:** 2

**Solution:**
**Step:** Recall the definition: the **mode** is the value with the highest frequency, $\text{mode} = \arg\max_x f(x)$, where $f(x)$ is the number of times $x$ occurs. A data set can have more than one mode (a tie), or none if every value occurs equally often.
**Step:** We want the goal count that occurred in the most matches. Tally the counts: $0$ once, $1$ twice, $2$ three times, $3$ once and $4$ once.
**Step:** Check the total: $1 + 2 + 3 + 1 + 1 = 8$ matches.
**Step:** The largest tally is $3$, for the count $2$. So the mode is $2$ goals: the team most often scored twice.

---

:: id=mode-09 kp=mode d=3 section=mode-sec3
? A help desk logs the number of complaints received on each of ten days:

$$4, \quad 2, \quad 5, \quad 2, \quad 3, \quad 4, \quad 6, \quad 1, \quad 4, \quad 2$$

The data set has exactly two modes. Find them.

**Input:** $\text{mode} =$
**Answer:** 2
**Input:** $\text{mode} =$
**Answer:** 4
**Order:** any

**Solution:**
**Step:** Recall the definition: the **mode** is the value with the highest frequency, $\text{mode} = \arg\max_x f(x)$, where $f(x)$ is the number of times $x$ occurs. A data set can have more than one mode (a tie), or none if every value occurs equally often.
**Step:** We want the complaint counts that occurred on the most days. The days themselves are not being counted, only how many complaints each day had.
**Step:** Tally the counts: $1$ once, $2$ three times, $3$ once, $4$ three times, $5$ once and $6$ once. They add to $10$, one per day.
**Step:** The top tally is $3$, shared by the counts $2$ and $4$.
**Step:** So the modes are $2$ and $4$ complaints per day.

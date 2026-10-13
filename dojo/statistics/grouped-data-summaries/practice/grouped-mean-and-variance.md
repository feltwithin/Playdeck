:: id=grouped-mean-and-variance-01 kp=grouped-mean-and-variance d=1 section=grouped-mean-and-variance-sec1
? The response times of $20$ servers are grouped as follows:

| time (ms) | $0 \le x < 10$ | $10 \le x < 20$ | $20 \le x < 30$ | $30 \le x < 40$ |
|---|---|---|---|---|
| frequency | 4 | 7 | 5 | 4 |

Assuming the times within each class are spread evenly, estimate the mean response time.

**Answer:** 19.5

**Solution:**
**Step:** Recall how to estimate the mean from a grouped table. With class midpoints $m_i$ and class frequencies $f_i$,
$$\bar{x} \approx \frac{\sum f_i m_i}{\sum f_i},$$
where $\sum f_i = n$ is the total count.
**Step:** The individual times are lost, so we estimate by treating every observation in a class as if it sat at the class midpoint. The midpoints are $5, 15, 25, 35$.
**Step:** Multiply each midpoint by its frequency: $5 \cdot 4 = 20$, $15 \cdot 7 = 105$, $25 \cdot 5 = 125$, $35 \cdot 4 = 140$. These add to $390$.
**Step:** The frequencies add to $n = 20$, so $\bar{x} \approx \dfrac{390}{20} = 19.5$ ms.

---

:: id=grouped-mean-and-variance-02 kp=grouped-mean-and-variance d=1 section=grouped-mean-and-variance-sec1
? The waiting times of $20$ customers at a service desk are grouped as follows:

| wait (min) | $0 \le x < 5$ | $5 \le x < 10$ | $10 \le x < 20$ |
|---|---|---|---|
| frequency | 5 | 10 | 5 |

Assuming the waits within each class are spread evenly, estimate the mean wait, to one decimal place.

**Answer:** 8.1
**Tolerance:** 0.05

**Solution:**
**Step:** Recall how to estimate the mean from a grouped table. With class midpoints $m_i$ and class frequencies $f_i$,
$$\bar{x} \approx \frac{\sum f_i m_i}{\sum f_i},$$
where $\sum f_i = n$ is the total count.
**Step:** The classes have different widths, so find each midpoint from its own endpoints: $\tfrac{0+5}{2} = 2.5$, $\tfrac{5+10}{2} = 7.5$ and $\tfrac{10+20}{2} = 15$.
**Step:** The products $f_i m_i$ are $5 \cdot 2.5 = 12.5$, $10 \cdot 7.5 = 75$ and $5 \cdot 15 = 75$, which add to $162.5$.
**Step:** With $n = 20$, $\bar{x} \approx \dfrac{162.5}{20} = 8.125 \approx 8.1$ min.

---

:: id=grouped-mean-and-variance-03 kp=grouped-mean-and-variance d=2 section=grouped-mean-and-variance-sec1
? The tensile strengths of $35$ steel samples, in MPa, are grouped as follows:

| strength | $100 \le x < 120$ | $120 \le x < 140$ | $140 \le x < 160$ | $160 \le x < 180$ |
|---|---|---|---|---|
| frequency | 3 | 11 | 14 | 7 |

Estimate the mean strength, to one decimal place.

**Answer:** 144.3
**Tolerance:** 0.05

**Solution:**
**Step:** Recall how to estimate the mean from a grouped table. With class midpoints $m_i$ and class frequencies $f_i$,
$$\bar{x} \approx \frac{\sum f_i m_i}{\sum f_i},$$
where $\sum f_i = n$ is the total count.
**Step:** The midpoints are $110, 130, 150, 170$. Using them as the values, the estimate is a weighted mean with the frequencies as weights.
**Step:** The products are $3 \cdot 110 = 330$, $11 \cdot 130 = 1430$, $14 \cdot 150 = 2100$ and $7 \cdot 170 = 1190$, adding to $5050$.
**Step:** The frequencies add to $n = 35$, so $\bar{x} \approx \dfrac{5050}{35} = 144.29 \approx 144.3$ MPa.

---

:: id=grouped-mean-and-variance-04 kp=grouped-mean-and-variance d=3 section=grouped-mean-and-variance-sec1
? The completion times of $45$ jobs, in minutes, are grouped as follows:

| time | $0 \le x < 10$ | $10 \le x < 20$ | $20 \le x < 30$ | $30 \le x < 40$ | $40 \le x < 50$ | $50 \le x < 60$ |
|---|---|---|---|---|---|---|
| frequency | 2 | 7 | 15 | 12 | 6 | 3 |

Estimate the mean completion time, to one decimal place.

**Answer:** 29.9
**Tolerance:** 0.05

**Solution:**
**Step:** Recall how to estimate the mean from a grouped table. With class midpoints $m_i$ and class frequencies $f_i$,
$$\bar{x} \approx \frac{\sum f_i m_i}{\sum f_i},$$
where $\sum f_i = n$ is the total count.
**Step:** Six classes of width $10$ have midpoints $5, 15, 25, 35, 45, 55$. First confirm the count: $2 + 7 + 15 + 12 + 6 + 3 = 45$ jobs.
**Step:** The products $f_i m_i$ are $10, 105, 375, 420, 270, 165$.
**Step:** Their sum is $10 + 105 + 375 + 420 + 270 + 165 = 1345$.
**Step:** $\bar{x} \approx \dfrac{1345}{45} = 29.89 \approx 29.9$ minutes. This falls in the $20$–$30$ class with the largest frequency and just below the $30$ boundary, which is where we would expect it.

---

:: id=grouped-mean-and-variance-05 kp=grouped-mean-and-variance d=2 section=grouped-mean-and-variance-sec1
? A histogram of $15$ overnight temperature readings, in $^\circ$C, has four bars:

| class | $-10 \le x < -5$ | $-5 \le x < 0$ | $0 \le x < 5$ | $5 \le x < 10$ |
|---|---|---|---|---|
| bar height (frequency) | 2 | 4 | 6 | 3 |

Assuming the readings within each class are spread evenly, estimate the mean temperature, to one decimal place.

**Answer:** 0.8
**Tolerance:** 0.05

**Solution:**
**Step:** Recall how to estimate the mean from a grouped table. With class midpoints $m_i$ and class frequencies $f_i$,
$$\bar{x} \approx \frac{\sum f_i m_i}{\sum f_i},$$
where $\sum f_i = n$ is the total count.
**Step:** A histogram's bar heights are the frequencies, so this is a grouped frequency table. The midpoints are $-7.5, -2.5, 2.5, 7.5$. Keep the signs: the first two are negative.
**Step:** The products are $2 \cdot (-7.5) = -15$, $4 \cdot (-2.5) = -10$, $6 \cdot 2.5 = 15$ and $3 \cdot 7.5 = 22.5$. Their sum is $-15 - 10 + 15 + 22.5 = 12.5$.
**Step:** With $n = 15$, $\bar{x} \approx \dfrac{12.5}{15} = 0.83 \approx 0.8$ $^\circ$C. The positive and negative classes nearly cancel, so a mean close to zero fits.

---

:: id=grouped-mean-and-variance-06 kp=grouped-mean-and-variance d=2 section=grouped-mean-and-variance-sec1
? A histogram of the lifetimes of $30$ LEDs, in hundreds of hours, has three bars:

| class | $0 \le x < 20$ | $20 \le x < 40$ | $40 \le x < 60$ |
|---|---|---|---|
| bar height (frequency) | 7 | 13 | 10 |

Estimate the mean lifetime.

**Answer:** 32

**Solution:**
**Step:** Recall how to estimate the mean from a grouped table. With class midpoints $m_i$ and class frequencies $f_i$,
$$\bar{x} \approx \frac{\sum f_i m_i}{\sum f_i},$$
where $\sum f_i = n$ is the total count.
**Step:** Read each bar as a class with its frequency. The midpoints are $10, 30, 50$.
**Step:** The products are $7 \cdot 10 = 70$, $13 \cdot 30 = 390$ and $10 \cdot 50 = 500$, adding to $960$.
**Step:** The frequencies add to $n = 30$, so $\bar{x} \approx \dfrac{960}{30} = 32$ hundred hours.

---

:: id=grouped-mean-and-variance-07 kp=grouped-mean-and-variance d=3 section=grouped-mean-and-variance-sec1
? A histogram of $40$ delivery times, in minutes, has five bars. The last bar is wider than the others:

| class | $20 \le x < 30$ | $30 \le x < 40$ | $40 \le x < 50$ | $50 \le x < 60$ | $60 \le x < 80$ |
|---|---|---|---|---|---|
| bar height (frequency) | 3 | 8 | 13 | 10 | 6 |

Estimate the mean delivery time, to two decimal places.

**Answer:** 47.75
**Tolerance:** 0.005

**Solution:**
**Step:** Recall how to estimate the mean from a grouped table. With class midpoints $m_i$ and class frequencies $f_i$,
$$\bar{x} \approx \frac{\sum f_i m_i}{\sum f_i},$$
where $\sum f_i = n$ is the total count.
**Step:** Read the frequencies off the bars and check they add to $3 + 8 + 13 + 10 + 6 = 40$ deliveries.
**Step:** The midpoints are $25, 35, 45, 55$ and, for the wide last class, $\tfrac{60 + 80}{2} = 70$.
**Step:** The products are $75, 280, 585, 550, 420$, adding to $1910$.
**Step:** $\bar{x} \approx \dfrac{1910}{40} = 47.75$ minutes.

---

:: id=grouped-mean-and-variance-08 kp=grouped-mean-and-variance d=1 section=grouped-mean-and-variance-sec3
? The deviations (in mm) of $16$ machined parts from nominal are grouped as follows:

| class | $0 \le x < 10$ | $10 \le x < 20$ | $20 \le x < 30$ |
|---|---|---|---|
| frequency | 3 | 10 | 3 |

Assuming the values within each class are spread evenly, the estimated mean is $\bar{x} = 15$. Estimate the sample variance $s^2$.

**Answer:** 40

**Solution:**
**Step:** Recall the variance formula for grouped data, with class midpoints $m_i$, frequencies $f_i$, estimated mean $\bar{x}$ and $n = \sum f_i$:
$$s^2 \approx \frac{\sum f_i (m_i - \bar{x})^2}{n - 1}.$$
**Step:** The midpoints are $5, 15, 25$, so the deviations from $\bar{x} = 15$ are $-10, 0, 10$.
**Step:** Square each deviation and weight it by the class frequency: $3 \cdot 100 = 300$, $10 \cdot 0 = 0$ and $3 \cdot 100 = 300$. The sum is $600$.
**Step:** Here $n = 3 + 10 + 3 = 16$, and we divide by $n - 1 = 15$: $s^2 \approx \dfrac{600}{15} = 40$ mm$^2$.

---

:: id=grouped-mean-and-variance-09 kp=grouped-mean-and-variance d=1 section=grouped-mean-and-variance-sec3
? The lengths of $21$ cables are grouped as follows, in centimetres:

| class | $0 \le x < 20$ | $20 \le x < 40$ | $40 \le x < 60$ |
|---|---|---|---|
| frequency | 5 | 11 | 5 |

The estimated mean is $30$. Estimate the sample variance.

**Answer:** 200

**Solution:**
**Step:** Recall the variance formula for grouped data, with class midpoints $m_i$, frequencies $f_i$, estimated mean $\bar{x}$ and $n = \sum f_i$:
$$s^2 \approx \frac{\sum f_i (m_i - \bar{x})^2}{n - 1}.$$
**Step:** The midpoints are $10, 30, 50$, and the deviations from the mean of $30$ are $-20, 0, 20$.
**Step:** The weighted squared deviations are $5 \cdot 400 = 2000$, $11 \cdot 0 = 0$ and $5 \cdot 400 = 2000$, adding to $4000$.
**Step:** The frequencies add to $n = 21$, so divide by $n - 1 = 20$: $s^2 \approx \dfrac{4000}{20} = 200$ cm$^2$.

---

:: id=grouped-mean-and-variance-10 kp=grouped-mean-and-variance d=2 section=grouped-mean-and-variance-sec3
? A supermarket records how long $16$ customers spend at the checkout. The times, in minutes, are grouped as follows:

| class | $0 \le x < 4$ | $4 \le x < 8$ | $8 \le x < 12$ |
|---|---|---|---|
| frequency | 3 | 6 | 7 |

The estimated mean is $7$ minutes. Estimate the sample variance.

**Answer:** 9.6

**Solution:**
**Step:** Recall the variance formula for grouped data, with class midpoints $m_i$, frequencies $f_i$, estimated mean $\bar{x}$ and $n = \sum f_i$:
$$s^2 \approx \frac{\sum f_i (m_i - \bar{x})^2}{n - 1}.$$
**Step:** The midpoints of the three classes are $2, 6, 10$. Subtract the mean of $7$ to get the deviations: $-5, -1, 3$.
**Step:** Square them to get $25, 1, 9$, and weight by the frequencies $3, 6, 7$: $75$, $6$ and $63$. The sum is $144$.
**Step:** With $n = 16$, divide by $n - 1 = 15$: $s^2 \approx \dfrac{144}{15} = 9.6$ min$^2$.

---

:: id=grouped-mean-and-variance-11 kp=grouped-mean-and-variance d=2 section=grouped-mean-and-variance-sec3
? The times between failures of a pump, in hours, are grouped for $16$ failures:

| class | $0 \le x < 15$ | $15 \le x < 30$ | $30 \le x < 45$ |
|---|---|---|---|
| frequency | 2 | 4 | 10 |

The estimated mean is $30$ hours. Estimate the sample variance.

**Answer:** 120

**Solution:**
**Step:** Recall the variance formula for grouped data, with class midpoints $m_i$, frequencies $f_i$, estimated mean $\bar{x}$ and $n = \sum f_i$:
$$s^2 \approx \frac{\sum f_i (m_i - \bar{x})^2}{n - 1}.$$
**Step:** The midpoints are $7.5, 22.5, 37.5$ and the deviations from $30$ are $-22.5, -7.5, 7.5$.
**Step:** The squared deviations are $506.25$, $56.25$ and $56.25$. Multiply by the frequencies: $2 \cdot 506.25 = 1012.5$, $4 \cdot 56.25 = 225$ and $10 \cdot 56.25 = 562.5$.
**Step:** The sum is $1012.5 + 225 + 562.5 = 1800$.
**Step:** With $n = 16$, $s^2 \approx \dfrac{1800}{15} = 120$ hours$^2$.

---

:: id=grouped-mean-and-variance-12 kp=grouped-mean-and-variance d=3 section=grouped-mean-and-variance-sec3
? Twenty-one resistors are grouped by error in ohms:

| class | $0 \le x < 10$ | $10 \le x < 20$ | $20 \le x < 30$ | $30 \le x < 40$ |
|---|---|---|---|---|
| frequency | 2 | 3 | 9 | 7 |

The estimated mean is $25$. Estimate the sample variance.

**Answer:** 90

**Solution:**
**Step:** Recall the variance formula for grouped data, with class midpoints $m_i$, frequencies $f_i$, estimated mean $\bar{x}$ and $n = \sum f_i$:
$$s^2 \approx \frac{\sum f_i (m_i - \bar{x})^2}{n - 1}.$$
**Step:** The midpoints are $5, 15, 25, 35$, so the deviations from $25$ are $-20, -10, 0, 10$.
**Step:** The squared deviations are $400, 100, 0, 100$.
**Step:** Weight by the frequencies: $2 \cdot 400 = 800$, $3 \cdot 100 = 300$, $9 \cdot 0 = 0$ and $7 \cdot 100 = 700$. The sum is $1800$.
**Step:** The frequencies add to $n = 21$, so $s^2 \approx \dfrac{1800}{20} = 90$.

---

:: id=grouped-mean-and-variance-13 kp=grouped-mean-and-variance d=3 section=grouped-mean-and-variance-sec3
? The surface roughness of $20$ machined parts is grouped as follows:

| class | $0 \le x < 10$ | $10 \le x < 20$ | $20 \le x < 30$ |
|---|---|---|---|
| frequency | 4 | 10 | 6 |

Estimate the sample variance, to one decimal place.

**Answer:** 51.6
**Tolerance:** 0.05

**Solution:**
**Step:** Recall the grouped-data estimates, with class midpoints $m_i$, frequencies $f_i$ and $n = \sum f_i$:
$$\bar{x} \approx \frac{\sum f_i m_i}{n}, \qquad s^2 \approx \frac{\sum f_i (m_i - \bar{x})^2}{n - 1}.$$
**Step:** No mean is given, so estimate it first. The midpoints are $5, 15, 25$, the products are $20, 150, 150$, which add to $320$, and $n = 20$. So $\bar{x} \approx \dfrac{320}{20} = 16$.
**Step:** Now the deviations of the midpoints from $16$ are $-11, -1, 9$, with squares $121, 1, 81$.
**Step:** Weight by the frequencies: $4 \cdot 121 = 484$, $10 \cdot 1 = 10$ and $6 \cdot 81 = 486$, adding to $980$.
**Step:** Divide by $n - 1 = 19$: $s^2 \approx \dfrac{980}{19} = 51.58 \approx 51.6$.

---

:: id=grouped-mean-and-variance-14 kp=grouped-mean-and-variance d=2 section=grouped-mean-and-variance-sec4
? The delays of $16$ messages, in milliseconds, are grouped as follows:

| class | $0 \le x < 10$ | $10 \le x < 20$ | $20 \le x < 30$ |
|---|---|---|---|
| frequency | 6 | 4 | 6 |

Assuming the delays within each class are spread evenly, the estimated mean is $15$ ms. Estimate the standard deviation, to one decimal place.

**Answer:** 8.9
**Tolerance:** 0.05

**Solution:**
**Step:** Recall that $s = \sqrt{s^2}$, and the grouped-data variance with class midpoints $m_i$, frequencies $f_i$, estimated mean $\bar{x}$ and $n = \sum f_i$:
$$s^2 \approx \frac{\sum f_i (m_i - \bar{x})^2}{n - 1}.$$
**Step:** The standard deviation is the square root of the variance, so find the variance first. The midpoints $5, 15, 25$ deviate from $15$ by $-10, 0, 10$.
**Step:** The weighted squared deviations are $6 \cdot 100 = 600$, $0$ and $6 \cdot 100 = 600$, which add to $1200$.
**Step:** With $n = 16$, $s^2 \approx \dfrac{1200}{15} = 80$.
**Step:** $s \approx \sqrt{80} = 8.94 \approx 8.9$ ms.

---

:: id=grouped-mean-and-variance-15 kp=grouped-mean-and-variance d=2 section=grouped-mean-and-variance-sec4
? The currents drawn by $21$ motors, in amperes, are grouped as follows:

| class | $0 \le x < 4$ | $4 \le x < 8$ | $8 \le x < 12$ |
|---|---|---|---|
| frequency | 6 | 9 | 6 |

The estimated mean is $6$ A. Estimate the standard deviation, to one decimal place.

**Answer:** 3.1
**Tolerance:** 0.05

**Solution:**
**Step:** Recall that $s = \sqrt{s^2}$, and the grouped-data variance with class midpoints $m_i$, frequencies $f_i$, estimated mean $\bar{x}$ and $n = \sum f_i$:
$$s^2 \approx \frac{\sum f_i (m_i - \bar{x})^2}{n - 1}.$$
**Step:** The midpoints are $2, 6, 10$, with deviations $-4, 0, 4$ from the mean of $6$.
**Step:** The weighted squared deviations are $6 \cdot 16 = 96$, $9 \cdot 0 = 0$ and $6 \cdot 16 = 96$, adding to $192$.
**Step:** The variance is $s^2 \approx \dfrac{192}{20} = 9.6$ A$^2$.
**Step:** Take the square root: $s \approx \sqrt{9.6} = 3.10 \approx 3.1$ A.

---

:: id=grouped-mean-and-variance-16 kp=grouped-mean-and-variance d=3 section=grouped-mean-and-variance-sec4
? Twenty-one sensors are grouped by temperature drift ($^\circ$C):

| class | $0 \le x < 20$ | $20 \le x < 40$ | $40 \le x < 60$ |
|---|---|---|---|
| frequency | 7 | 7 | 7 |

The estimated mean is $30$. Estimate the standard deviation, to one decimal place.

**Answer:** 16.7
**Tolerance:** 0.05

**Solution:**
**Step:** Recall that $s = \sqrt{s^2}$, and the grouped-data variance with class midpoints $m_i$, frequencies $f_i$, estimated mean $\bar{x}$ and $n = \sum f_i$:
$$s^2 \approx \frac{\sum f_i (m_i - \bar{x})^2}{n - 1}.$$
**Step:** The midpoints $10, 30, 50$ deviate from $30$ by $-20, 0, 20$.
**Step:** The squared deviations are $400, 0, 400$, and each is multiplied by $7$ sensors, giving $2800, 0, 2800$. The sum is $5600$.
**Step:** With $n = 21$, $s^2 \approx \dfrac{5600}{20} = 280$.
**Step:** $s \approx \sqrt{280} = 16.73 \approx 16.7$ $^\circ$C. Because the sensors are spread evenly across three classes, a standard deviation of about $17$ with class widths of $20$ is reasonable.

---

:: id=grouped-mean-and-variance-17 kp=grouped-mean-and-variance d=3 section=grouped-mean-and-variance-sec4
? Twenty-one coupons are grouped by thickness (in micrometres):

| class | $0 \le x < 10$ | $10 \le x < 20$ | $20 \le x < 30$ | $30 \le x < 40$ |
|---|---|---|---|---|
| frequency | 2 | 4 | 7 | 8 |

The estimated mean is $25$. Estimate the standard deviation.

**Answer:** 10

**Solution:**
**Step:** Recall that $s = \sqrt{s^2}$, and the grouped-data variance with class midpoints $m_i$, frequencies $f_i$, estimated mean $\bar{x}$ and $n = \sum f_i$:
$$s^2 \approx \frac{\sum f_i (m_i - \bar{x})^2}{n - 1}.$$
**Step:** The midpoints are $5, 15, 25, 35$ and the deviations from $25$ are $-20, -10, 0, 10$.
**Step:** Square and weight: $2 \cdot 400 = 800$, $4 \cdot 100 = 400$, $7 \cdot 0 = 0$ and $8 \cdot 100 = 800$. The sum is $2000$.
**Step:** The frequencies add to $n = 21$, so $s^2 \approx \dfrac{2000}{20} = 100$.
**Step:** $s \approx \sqrt{100} = 10$ micrometres.

---

:: id=grouped-mean-and-variance-18 kp=grouped-mean-and-variance d=4 section=grouped-mean-and-variance-sec4
? The tensile strengths of $35$ steel samples, in MPa, are grouped as follows:

| strength | $100 \le x < 120$ | $120 \le x < 140$ | $140 \le x < 160$ | $160 \le x < 180$ |
|---|---|---|---|---|
| frequency | 3 | 11 | 14 | 7 |

Estimate the standard deviation, to one decimal place.

**Answer:** 17.9
**Tolerance:** 0.05

**Solution:**
**Step:** Recall the shortcut form of the grouped-data variance, with class midpoints $m_i$, frequencies $f_i$ and $n = \sum f_i$:
$$s^2 \approx \frac{\sum f_i m_i^2 - \frac{(\sum f_i m_i)^2}{n}}{n - 1}.$$
**Step:** The mean is not given and it isn't a round number, so use the shortcut form, which avoids ugly deviations. The midpoints are $110, 130, 150, 170$.
**Step:** The products $f_i m_i$ add to $330 + 1430 + 2100 + 1190 = 5050$, and $n = 35$.
**Step:** The sum of $f_i m_i^2$ is $3 \cdot 12100 + 11 \cdot 16900 + 14 \cdot 22500 + 7 \cdot 28900 = 36300 + 185900 + 315000 + 202300 = 739500$.
**Step:** The correction term is $\dfrac{5050^2}{35} = 728642.9$, so the numerator is $739500 - 728642.9 = 10857.1$.
**Step:** Divide by $n - 1 = 34$: $s^2 \approx 319.3$, and $s \approx \sqrt{319.3} = 17.87 \approx 17.9$ MPa.

---

:: id=grouped-mean-and-variance-19 kp=grouped-mean-and-variance d=4 section=grouped-mean-and-variance-sec4
? The lifetimes of $45$ bearings, in thousands of hours, are grouped as follows:

| time | $2 \le x < 4$ | $4 \le x < 6$ | $6 \le x < 8$ | $8 \le x < 10$ | $10 \le x < 14$ |
|---|---|---|---|---|---|
| frequency | 5 | 12 | 16 | 9 | 3 |

Estimate the standard deviation, to one decimal place.

**Answer:** 2.3
**Tolerance:** 0.05

**Solution:**
**Step:** Recall the grouped-data estimates, with class midpoints $m_i$, frequencies $f_i$ and $n = \sum f_i$:
$$\bar{x} \approx \frac{\sum f_i m_i}{n}, \qquad s^2 \approx \frac{\sum f_i (m_i - \bar{x})^2}{n - 1}.$$
**Step:** The midpoints are $3, 5, 7, 9, 12$; the last class is wider, with midpoint $\tfrac{10+14}{2} = 12$. Check $n = 5 + 12 + 16 + 9 + 3 = 45$.
**Step:** The products $f_i m_i$ add to $15 + 60 + 112 + 81 + 36 = 304$, so the mean is about $6.76$.
**Step:** Use the shortcut form. The sum of $f_i m_i^2$ is $5 \cdot 9 + 12 \cdot 25 + 16 \cdot 49 + 9 \cdot 81 + 3 \cdot 144 = 45 + 300 + 784 + 729 + 432 = 2290$.
**Step:** The correction is $\dfrac{304^2}{45} = 2053.7$, so the numerator is $2290 - 2053.7 = 236.3$.
**Step:** $s^2 \approx \dfrac{236.3}{44} = 5.37$ and $s \approx 2.32 \approx 2.3$ thousand hours.

---

:: id=grouped-mean-and-variance-20 kp=grouped-mean-and-variance d=5 section=grouped-mean-and-variance-sec4
? A histogram of $40$ delivery times, in minutes, has five bars. The last bar is wider than the others:

| class | $20 \le x < 30$ | $30 \le x < 40$ | $40 \le x < 50$ | $50 \le x < 60$ | $60 \le x < 80$ |
|---|---|---|---|---|---|
| bar height (frequency) | 3 | 8 | 13 | 10 | 6 |

Estimate the standard deviation, to one decimal place.

**Answer:** 12.9
**Tolerance:** 0.05

**Solution:**
**Step:** Recall the grouped-data estimates, with class midpoints $m_i$, frequencies $f_i$ and $n = \sum f_i$:
$$\bar{x} \approx \frac{\sum f_i m_i}{n}, \qquad s^2 \approx \frac{\sum f_i (m_i - \bar{x})^2}{n - 1}.$$
**Step:** Read the frequencies off the bars ($n = 40$) and find the midpoints: $25, 35, 45, 55$ and $70$ for the wide last class.
**Step:** The products $f_i m_i$ are $75, 280, 585, 550, 420$, which add to $1910$ and give a mean of $47.75$.
**Step:** For the spread, the sum of $f_i m_i^2$ is $3 \cdot 625 + 8 \cdot 1225 + 13 \cdot 2025 + 10 \cdot 3025 + 6 \cdot 4900 = 1875 + 9800 + 26325 + 30250 + 29400 = 97650$.
**Step:** The correction term is $\dfrac{1910^2}{40} = 91202.5$, so the numerator is $97650 - 91202.5 = 6447.5$.
**Step:** Divide by $n - 1 = 39$: $s^2 \approx 165.3$, and $s \approx \sqrt{165.3} = 12.86 \approx 12.9$ minutes.
**Step:** The wide last class makes the answer less reliable than usual, because we assume its six deliveries sit at $70$ when they could be anywhere from $60$ to $80$.

---

:: id=grouped-mean-and-variance-21 kp=grouped-mean-and-variance d=5 section=grouped-mean-and-variance-sec4
? The cycle times of $40$ machine runs, in seconds, are grouped as follows:

| class | $0 \le x < 4$ | $4 \le x < 8$ | $8 \le x < 12$ | $12 \le x < 16$ | $16 \le x < 24$ |
|---|---|---|---|---|---|
| frequency | 3 | 9 | 14 | 8 | 6 |

Estimate the standard deviation, to one decimal place.

**Answer:** 5.2
**Tolerance:** 0.05

**Solution:**
**Step:** Recall the grouped-data estimates, with class midpoints $m_i$, frequencies $f_i$ and $n = \sum f_i$:
$$\bar{x} \approx \frac{\sum f_i m_i}{n}, \qquad s^2 \approx \frac{\sum f_i (m_i - \bar{x})^2}{n - 1}.$$
**Step:** The midpoints are $2, 6, 10, 14, 20$ (the last class is eight seconds wide, so its midpoint is $20$).
**Step:** The products $f_i m_i$ are $6, 54, 140, 112, 120$, which add to $432$. With $n = 40$ the estimated mean is $10.8$ s.
**Step:** The sum of $f_i m_i^2$ is $3 \cdot 4 + 9 \cdot 36 + 14 \cdot 100 + 8 \cdot 196 + 6 \cdot 400 = 12 + 324 + 1400 + 1568 + 2400 = 5704$.
**Step:** The correction term is $\dfrac{432^2}{40} = 4665.6$, so the numerator is $5704 - 4665.6 = 1038.4$.
**Step:** $s^2 \approx \dfrac{1038.4}{39} = 26.6$, so $s \approx \sqrt{26.6} = 5.16 \approx 5.2$ s.

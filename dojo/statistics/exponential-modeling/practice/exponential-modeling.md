:: id=exponential-modeling-01 kp=exponential-modeling d=1 section=exponential-modeling-sec1
? Which of these could be modeled by an exponential distribution?

I. The distance between two consecutive potholes along a long road.

II. The number of potholes in a one-kilometre stretch.

III. The age of a car driving on the road.

1. II only
2. I and II only
3. I only
4. III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** The exponential distribution models a continuous wait or gap between events that occur independently at a constant average rate. For each statement we ask: is it a continuous gap between events, and are there events behind it?
**Step:** I is the distance between consecutive potholes. Potholes are events scattered along the road at a roughly constant rate, and the quantity is the gap between two of them, so it fits.
**Step:** II is a count of potholes in a fixed stretch. A count is a whole number, so it is discrete and does not fit. III is the age of a car: there is no stream of events with a constant rate behind it, so it does not fit.
**Step:** Only I qualifies, so the answer is option 3, "I only".

---

:: id=exponential-modeling-02 kp=exponential-modeling d=1 section=exponential-modeling-sec1
? Which of these could be modeled by an exponential distribution?

I. The number of cars that pass a sensor in five minutes.

II. The time between two consecutive cars passing the sensor.

III. The height of the driver in a passing car.

1. I only
2. I and II only
3. III only
4. II only
5. II and III only

**Correct:** 4

**Solution:**
**Step:** The exponential distribution models a continuous time (or distance) between events that happen independently at a constant average rate, such as cars passing a sensor.
**Step:** I counts cars in a fixed window, which is discrete, so it fails. II is the continuous time between consecutive cars, so it fits. III is the height of a person, a measurement with no events behind it, so it fails.
**Step:** Only II qualifies, so the answer is "II only". Check: the one statement that fits is the only one phrased as a time between events.

---

:: id=exponential-modeling-03 kp=exponential-modeling d=2 section=exponential-modeling-sec1
? Which of these could be modeled by an exponential distribution?

I. The number of emails in an inbox at noon.

II. The time until the next email arrives.

III. The time between two consecutive emails.

1. I only
2. II and III only
3. I and II only
4. III only
5. I, II and III

**Correct:** 2

**Solution:**
**Step:** The exponential distribution models a continuous wait between events that occur independently at a constant average rate. Emails arriving over the day can be treated as such events.
**Step:** I is a count at a single moment, which is discrete, so it does not fit. II is the wait until the next arrival, so it fits.
**Step:** III is the gap between two consecutive arrivals. That is also a wait between events, so it fits too. (By the memoryless property, the wait from any moment to the next email has the same distribution as the gap between two emails.)
**Step:** II and III qualify, so the answer is option 2, "II and III only".

---

:: id=exponential-modeling-04 kp=exponential-modeling d=2 section=exponential-modeling-sec1
? Which of these could be modeled by an exponential distribution?

I. The time between two successive meteor sightings in a dark-sky reserve.

II. The number of meteors seen in one hour.

III. The distance between two consecutive flaws along an optical fibre.

1. I only
2. I and II only
3. II and III only
4. III only
5. I and III only

**Correct:** 5

**Solution:**
**Step:** The exponential distribution models a continuous wait or gap, in time or in distance, between events that occur independently at a constant average rate.
**Step:** I is the time between sightings, a continuous wait between random events, so it fits. II is a count of sightings in an hour, which is discrete, so it does not.
**Step:** III is a distance between consecutive flaws. Flaws scattered along a fibre are events along a length, and the gap between two of them is continuous, so it fits.
**Step:** I and III qualify, so the answer is option 5, "I and III only".

---

:: id=exponential-modeling-05 kp=exponential-modeling d=3 section=exponential-modeling-sec1
? Which of these could be modeled by an exponential distribution?

1. The time between two consecutive customers reaching a checkout counter during a steady stretch of the day.
2. The number of customers who reach the checkout counter between 2 pm and 3 pm.
3. The distance between two consecutive typos in a long manuscript.
4. The time until the next particle hits a detector.
5. The height of the next customer to reach the counter.

**Correct:** 1, 3, 4

**Solution:**
**Step:** The exponential distribution models a continuous wait or gap between events that occur independently at a constant average rate. Test each option against that description.
**Step:** Options 1 and 4 are times between random arrivals (customers, particles), which are continuous waits, so they fit. Option 3 is a distance between random typos, a continuous gap between events along a length, so it fits.
**Step:** Option 2 is a count of customers in an hour, a discrete number, so it does not fit. Option 5 is a person's height, a measurement with no event stream behind it, so it does not fit.
**Step:** The qualifying options are 1, 3 and 4. Check: all three are phrased as "time/distance between or until an event", and the two that are not are a count and a measurement.

---

:: id=exponential-modeling-06 kp=exponential-modeling d=1 section=exponential-modeling-sec2
? Buses arrive at a stop continuously in time, independently, and at a constant average rate of one bus every $12$ minutes. Find the probability that the next bus arrives within the next $5$ minutes. Round the answer to $4$ decimal places.

**Answer:** 0.3408
**Tolerance:** 0.0001

**Solution:**
**Step:** Arrivals are independent at a constant average rate, so the wait $X$ until the next bus is exponential. For $X \sim \text{Exp}(\lambda)$ the probability of a wait below $a$ is
$$P(X < a) = \int_0^a \lambda e^{-\lambda x}\,dx = 1 - e^{-\lambda a}.$$
**Step:** One bus every $12$ minutes gives $\lambda = \tfrac1{12}$ per minute. The time is in minutes as well, so the units agree and $a = 5$.
**Step:** Then $\lambda a = \tfrac5{12}$, so $P(X < 5) = 1 - e^{-5/12}$.
**Step:** $e^{-5/12} \approx 0.6592$, so $P \approx 1 - 0.6592 = 0.3408$. Check: the mean wait is $12$ minutes and $5$ is well under it, so a probability under one half is right.

---

:: id=exponential-modeling-07 kp=exponential-modeling d=2 section=exponential-modeling-sec2
? A weather station records a lightning strike continuously in time, independently, and at a constant average rate of $0.4$ strikes per minute. Find the probability that the next strike occurs within the next $3$ minutes. Round the answer to $4$ decimal places.

**Answer:** 0.6988
**Tolerance:** 0.0001

**Solution:**
**Step:** The wait $X$ until the next strike is exponential with rate $\lambda = 0.4$ per minute, given directly as a rate. For $X \sim \text{Exp}(\lambda)$,
$$P(X < a) = 1 - e^{-\lambda a}.$$
**Step:** The question is in minutes, the same unit as the rate, so $a = 3$ and $\lambda a = 0.4 \cdot 3 = 1.2$.
**Step:** $P(X < 3) = 1 - e^{-1.2}$, and $e^{-1.2} \approx 0.3012$, so $P \approx 0.6988$.
**Step:** Check: the mean wait is $\tfrac1{0.4} = 2.5$ minutes, and $3$ minutes is a little above it, so a probability near seven tenths is right.

---

:: id=exponential-modeling-08 kp=exponential-modeling d=3 section=exponential-modeling-sec2
? A computer component registers an error continuously in time, independently, and at a constant average rate of one error every $25$ days. Find the probability that the next error occurs between $3$ and $10$ days from now. Round the answer to $4$ decimal places.

**Answer:** 0.2166
**Tolerance:** 0.0001

**Solution:**
**Step:** The wait $X$ until the next error is exponential. For $X \sim \text{Exp}(\lambda)$ and $0 \le a < b$, the probability of landing in an interval is the area between the two ends:
$$P(a < X < b) = \int_a^b \lambda e^{-\lambda x}\,dx = e^{-\lambda a} - e^{-\lambda b}.$$
**Step:** One error every $25$ days gives $\lambda = \tfrac1{25}$ per day. The interval is $a = 3$ to $b = 10$ days, in the same unit.
**Step:** The exponents are $\lambda a = \tfrac3{25} = 0.12$ and $\lambda b = \tfrac{10}{25} = 0.4$, so $P = e^{-0.12} - e^{-0.4}$.
**Step:** $e^{-0.12} \approx 0.8869$ and $e^{-0.4} \approx 0.6703$, so $P \approx 0.2166$.
**Step:** Check: the interval is short compared with the mean wait of $25$ days, so a probability of about one fifth is sensible, and the answer is positive because the smaller $x$ gives the larger exponential.

---

:: id=exponential-modeling-09 kp=exponential-modeling d=3 section=exponential-modeling-sec2
? A call centre receives calls continuously in time, independently, and at a constant average rate of $45$ calls per hour. Find the probability that the next call arrives within the next $40$ seconds. Round the answer to $4$ decimal places.

**Answer:** 0.3935
**Tolerance:** 0.0001

**Solution:**
**Step:** The wait $X$ until the next call is exponential, and for $X \sim \text{Exp}(\lambda)$ we have $P(X < a) = 1 - e^{-\lambda a}$. The rate is per hour but the time is in seconds, so we must make the units agree before computing.
**Step:** There are $3600$ seconds in an hour, so $\lambda = \tfrac{45}{3600} = 0.0125$ per second.
**Step:** With $a = 40$ seconds, $\lambda a = 0.0125 \cdot 40 = 0.5$, so $P(X < 40) = 1 - e^{-0.5}$.
**Step:** $e^{-0.5} \approx 0.6065$, so $P \approx 0.3935$.
**Step:** Check: the mean wait is $80$ seconds, so $40$ seconds is half the mean and the probability is a bit under half. Using $45$ with $40$ directly would have given $e^{-1800}$ territory, so the unit conversion is essential.

---

:: id=exponential-modeling-10 kp=exponential-modeling d=3 section=exponential-modeling-sec2
? A radioactive source emits a particle continuously in time, independently, and at a constant average rate of one particle every $0.8$ seconds. Find the probability that the next particle is emitted between $0.5$ and $2$ seconds from now. Round the answer to $4$ decimal places.

**Answer:** 0.4532
**Tolerance:** 0.0001

**Solution:**
**Step:** The wait $X$ until the next emission is exponential. For $X \sim \text{Exp}(\lambda)$ and $0 \le a < b$,
$$P(a < X < b) = e^{-\lambda a} - e^{-\lambda b}.$$
**Step:** One particle every $0.8$ seconds gives $\lambda = \tfrac1{0.8} = 1.25$ per second. The interval is $a = 0.5$ to $b = 2$ seconds.
**Step:** The exponents are $\lambda a = 1.25 \cdot 0.5 = 0.625$ and $\lambda b = 1.25 \cdot 2 = 2.5$, so $P = e^{-0.625} - e^{-2.5}$.
**Step:** $e^{-0.625} \approx 0.5353$ and $e^{-2.5} \approx 0.0821$, so $P \approx 0.4532$.
**Step:** Check: the mean wait is $0.8$ seconds, which lies inside the interval, so a probability near one half is right.

---

:: id=exponential-modeling-11 kp=exponential-modeling d=4 section=exponential-modeling-sec2
? Tornadoes strike a region continuously in time, independently, and at a constant average rate of one every $3$ years. Find the probability that the next tornado strikes between $6$ months and $2$ years from now. Round the answer to $4$ decimal places.

**Answer:** 0.3331
**Tolerance:** 0.0001

**Solution:**
**Step:** The wait $X$ until the next tornado is exponential. For $X \sim \text{Exp}(\lambda)$ and $0 \le a < b$, $P(a < X < b) = e^{-\lambda a} - e^{-\lambda b}$. The rate is in years but one end of the interval is in months, so we convert first.
**Step:** One tornado every $3$ years gives $\lambda = \tfrac13$ per year. Six months is $a = 0.5$ years, and $b = 2$ years.
**Step:** The exponents are $\lambda a = \tfrac{0.5}{3} = \tfrac16$ and $\lambda b = \tfrac23$, so $P = e^{-1/6} - e^{-2/3}$.
**Step:** $e^{-1/6} \approx 0.8465$ and $e^{-2/3} \approx 0.5134$, so $P \approx 0.3331$.
**Step:** Check: if we had left $a$ as $6$ (months mixed with years), $e^{-2}$ would be smaller than $e^{-2/3}$ and the "probability" would come out negative, which is a quick way to spot a unit error.

---

:: id=exponential-modeling-12 kp=exponential-modeling d=2 section=exponential-modeling-sec3
? A river gauge records a flood continuously in time, independently, and at a constant average rate of one flood every $5$ years. Find the probability that the next flood is more than $8$ years away. Round the answer to $4$ decimal places.

**Answer:** 0.2019
**Tolerance:** 0.0001

**Solution:**
**Step:** The wait $X$ until the next flood is exponential. For $X \sim \text{Exp}(\lambda)$ the upper tail is
$$P(X > a) = \int_a^\infty \lambda e^{-\lambda x}\,dx = e^{-\lambda a},$$
because the antiderivative $-e^{-\lambda x}$ tends to $0$ at the upper end.
**Step:** One flood every $5$ years gives $\lambda = \tfrac15$ per year, and $a = 8$ years in the same unit, so $\lambda a = \tfrac85 = 1.6$.
**Step:** $P(X > 8) = e^{-1.6} \approx 0.2019$.
**Step:** Check: $8$ years is above the mean wait of $5$ years, so a probability a bit under one quarter fits.

---

:: id=exponential-modeling-13 kp=exponential-modeling d=3 section=exponential-modeling-sec3
? Meteors in a shower appear continuously in time, independently, and at a constant average rate of $2$ meteors per hour. Find the probability that no meteor appears for at least $90$ minutes. Round the answer to $4$ decimal places.

**Answer:** 0.0498
**Tolerance:** 0.0001

**Solution:**
**Step:** "No meteor for at least $90$ minutes" means the wait $X$ until the next meteor is at least $90$ minutes. For $X \sim \text{Exp}(\lambda)$, $P(X \ge a) = e^{-\lambda a}$.
**Step:** The rate is per hour, so express the time in hours too: $90$ minutes is $a = 1.5$ hours.
**Step:** Then $\lambda a = 2 \cdot 1.5 = 3$, so $P = e^{-3} \approx 0.0498$.
**Step:** Check: the mean wait is $\tfrac12$ hour, so $90$ minutes is three times the mean, and a probability of about five percent is right.

---

:: id=exponential-modeling-14 kp=exponential-modeling d=3 section=exponential-modeling-sec3
? A web server receives requests continuously in time, independently, and at a constant average rate of $30$ requests per hour. Find the probability that the next request takes more than $5$ minutes to arrive. Round the answer to $4$ decimal places.

**Answer:** 0.0821
**Tolerance:** 0.0001

**Solution:**
**Step:** The wait $X$ until the next request is exponential, and $P(X > a) = e^{-\lambda a}$. The rate is per hour and the time is in minutes, so convert one of them.
**Step:** $30$ requests per hour is $\lambda = \tfrac{30}{60} = 0.5$ per minute.
**Step:** With $a = 5$ minutes, $\lambda a = 0.5 \cdot 5 = 2.5$, so $P(X > 5) = e^{-2.5}$.
**Step:** $e^{-2.5} \approx 0.0821$. Check: the mean wait is $2$ minutes, so $5$ minutes is much longer than typical and a probability of about eight percent is right.

---

:: id=exponential-modeling-15 kp=exponential-modeling d=3 section=exponential-modeling-sec3
? An elevator is called continuously in time, independently, and at a constant average rate of once every $40$ minutes. Find the probability that it is not called for more than $1.5$ hours. Round the answer to $4$ decimal places.

**Answer:** 0.1054
**Tolerance:** 0.0001

**Solution:**
**Step:** The wait $X$ until the next call is exponential, and the upper tail is $P(X > a) = e^{-\lambda a}$. The mean is given in minutes and the time in hours, so convert before computing.
**Step:** $1.5$ hours is $90$ minutes. Once every $40$ minutes gives $\lambda = \tfrac1{40}$ per minute, so $\lambda a = \tfrac{90}{40} = 2.25$.
**Step:** $P(X > 90) = e^{-2.25} \approx 0.1054$.
**Step:** Check: $90$ minutes is a bit more than twice the mean wait of $40$, so about ten percent is reasonable.

---

:: id=exponential-modeling-16 kp=exponential-modeling d=4 section=exponential-modeling-sec3
? A seismograph detects a tremor continuously in time, independently, and at a constant average rate of $0.15$ tremors per day. Find the probability that no tremor is detected for more than two weeks. Round the answer to $4$ decimal places.

**Answer:** 0.1225
**Tolerance:** 0.0001

**Solution:**
**Step:** No tremor for more than two weeks means the wait $X$ until the next tremor exceeds two weeks. For $X \sim \text{Exp}(\lambda)$, $P(X > a) = e^{-\lambda a}$, with $\lambda$ and $a$ in the same unit.
**Step:** The rate is per day, so convert the time to days: two weeks is $a = 14$ days.
**Step:** Then $\lambda a = 0.15 \cdot 14 = 2.1$, so $P(X > 14) = e^{-2.1}$.
**Step:** $e^{-2.1} \approx 0.1225$.
**Step:** Check: the mean wait is $\tfrac1{0.15} \approx 6.67$ days, so two weeks is about twice the mean, and a probability near one in eight fits.

---

:: id=exponential-modeling-17 kp=exponential-modeling d=4 section=exponential-modeling-sec3
? Potholes appear along a road at a constant average rate of $3$ potholes per kilometre, independently of one another. Find the probability that the next pothole is more than $800$ metres away. Round the answer to $4$ decimal places.

**Answer:** 0.0907
**Tolerance:** 0.0001

**Solution:**
**Step:** The distance $X$ to the next pothole is exponential, with the rate counted per unit of length. For $X \sim \text{Exp}(\lambda)$, $P(X > a) = e^{-\lambda a}$, and $\lambda$ and $a$ must use the same length unit.
**Step:** The rate is per kilometre, so convert the distance: $800$ metres is $a = 0.8$ km.
**Step:** Then $\lambda a = 3 \cdot 0.8 = 2.4$, so $P(X > 0.8) = e^{-2.4}$.
**Step:** $e^{-2.4} \approx 0.0907$.
**Step:** Check: the mean gap is $\tfrac13$ km, so $0.8$ km is $2.4$ times the mean, and a probability of about nine percent is right.

---

:: id=exponential-modeling-18 kp=exponential-modeling d=1 section=exponential-modeling-sec4
? A card reader fails continuously in time, independently, and at a constant average rate of $3$ failures per hour. It has worked for $10$ minutes without failing. Find the probability that it works at least $20$ more minutes without failing. Round the answer to $4$ decimal places.

**Answer:** 0.3679
**Tolerance:** 0.0001

**Solution:**
**Step:** The wait $X$ until the next failure is exponential, and it is memoryless:
$$P(X > s + t \mid X > s) = P(X > t) = e^{-\lambda t}.$$
So the $s = 10$ minutes already survived drop out, and only the extra $t = 20$ minutes matter.
**Step:** Convert the rate to minutes: $3$ per hour is $\lambda = \tfrac{3}{60} = 0.05$ per minute.
**Step:** Then $\lambda t = 0.05 \cdot 20 = 1$, so $P = e^{-1} \approx 0.3679$.
**Step:** Check: the mean time to failure is $20$ minutes, so asking for a further $20$ gives the classic value $e^{-1}$.

---

:: id=exponential-modeling-19 kp=exponential-modeling d=2 section=exponential-modeling-sec4
? A bus arrives continuously in time, independently, and at a constant average rate of one bus every $15$ minutes. You have already waited $20$ minutes. Find the probability that the bus arrives within the next $10$ minutes. Round the answer to $4$ decimal places.

**Answer:** 0.4866
**Tolerance:** 0.0001

**Solution:**
**Step:** The wait $X$ is exponential, and by the memoryless property
$$P(X \le s + t \mid X > s) = 1 - e^{-\lambda t},$$
so the $s = 20$ minutes already waited do not matter. The extra time is $t = 10$.
**Step:** One bus every $15$ minutes gives $\lambda = \tfrac1{15}$ per minute, so $\lambda t = \tfrac{10}{15} = \tfrac23$.
**Step:** $P = 1 - e^{-2/3}$, and $e^{-2/3} \approx 0.5134$, so $P \approx 0.4866$.
**Step:** Check: this is the chance that a fresh wait is under $10$ minutes against a mean of $15$, a little under one half.

---

:: id=exponential-modeling-20 kp=exponential-modeling d=3 section=exponential-modeling-sec4
? A server approves connection requests continuously in time, independently, and at a constant average rate of $1.5$ requests per minute. A user has been waiting for $40$ seconds. Find the probability that they wait at least $30$ more seconds. Round the answer to $4$ decimal places.

**Answer:** 0.4724
**Tolerance:** 0.0001

**Solution:**
**Step:** The wait $X$ is exponential, and the memoryless property gives $P(X > s + t \mid X > s) = e^{-\lambda t}$. The $40$ seconds already spent drop out, and the extra time is $t = 30$ seconds.
**Step:** The rate is per minute and the time is in seconds, so convert the time: $t = 30$ seconds $= 0.5$ minutes.
**Step:** Then $\lambda t = 1.5 \cdot 0.5 = 0.75$, so $P = e^{-0.75}$.
**Step:** $e^{-0.75} \approx 0.4724$.
**Step:** Check: the mean wait is $40$ seconds, so a further $30$ seconds is a bit less than the mean, and a probability just under one half fits.

---

:: id=exponential-modeling-21 kp=exponential-modeling d=3 section=exponential-modeling-sec4
? A radioactive particle decays continuously in time, independently, at a constant average rate of $0.8$ decays per millisecond. It has survived for $2$ milliseconds. Find the probability that it decays within the next $1.5$ milliseconds. Round the answer to $4$ decimal places.

**Answer:** 0.6988
**Tolerance:** 0.0001

**Solution:**
**Step:** The decay time $X$ is exponential, and the memoryless property gives $P(X \le s + t \mid X > s) = 1 - e^{-\lambda t}$. The $s = 2$ ms already survived drop out, and the extra time is $t = 1.5$ ms.
**Step:** The rate is $\lambda = 0.8$ per millisecond and the time is in milliseconds, so $\lambda t = 0.8 \cdot 1.5 = 1.2$.
**Step:** $P = 1 - e^{-1.2}$, and $e^{-1.2} \approx 0.3012$, so $P \approx 0.6988$.
**Step:** Check: the mean decay time is $1.25$ ms, so $1.5$ ms more is longer than the mean, and a probability well above one half is right.

---

:: id=exponential-modeling-22 kp=exponential-modeling d=5 section=exponential-modeling-sec4
? A support line connects callers continuously in time, independently, and at a constant average rate of $12$ callers per hour. A caller has been on hold for $1$ hour and $5$ minutes. Find the probability that they are connected within the next $1.5$ minutes. Round the answer to $4$ decimal places.

**Answer:** 0.2592
**Tolerance:** 0.0001

**Solution:**
**Step:** The hold time $X$ is exponential. The memoryless property says that for a wait that has already lasted $s$,
$$P(X \le s + t \mid X > s) = 1 - e^{-\lambda t}.$$
The long hold of $s = 65$ minutes is a distraction: it drops out, and only the extra time $t = 1.5$ minutes matters.
**Step:** Put the rate in minutes: $12$ per hour is $\lambda = \tfrac{12}{60} = 0.2$ per minute.
**Step:** Then $\lambda t = 0.2 \cdot 1.5 = 0.3$, so $P = 1 - e^{-0.3}$.
**Step:** $e^{-0.3} \approx 0.7408$, so $P \approx 0.2592$.
**Step:** Check: the mean hold is $5$ minutes and we ask about $1.5$ of them, so a probability of about one quarter fits. The answer is the same as for a caller who has just joined the line, which is the point of the memoryless property.

---

:: id=exponential-modeling-23 kp=exponential-modeling d=5 section=exponential-modeling-sec4
? A customer's wait for service is exponential, with a mean wait of $20$ minutes. The customer has already waited $35$ minutes. Find the probability that the total wait exceeds $47$ minutes. Round the answer to $4$ decimal places.

**Answer:** 0.5488
**Tolerance:** 0.0001

**Solution:**
**Step:** The wait $X$ is exponential, and the question asks for $P(X > 47 \mid X > 35)$. The memoryless property says
$$P(X > s + t \mid X > s) = e^{-\lambda t},$$
where $s$ is the time already waited and $s + t$ is the larger time in the event.
**Step:** Read the two times: $s = 35$ and $s + t = 47$, so the extra time is $t = 47 - 35 = 12$ minutes. Note that the question gives the *total* wait, not the extra wait, so we must subtract.
**Step:** A mean wait of $20$ minutes gives $\lambda = \tfrac1{20}$ per minute, so $\lambda t = \tfrac{12}{20} = 0.6$.
**Step:** $P = e^{-0.6} \approx 0.5488$.
**Step:** Check: this equals $P(X > 12)$ for a fresh wait against a mean of $20$, so a probability a little over one half is right.

---

:: id=exponential-modeling-24 kp=exponential-modeling d=4 section=exponential-modeling-sec4
? A fish bites continuously in time, independently, and at a constant average rate of one bite every $25$ minutes. An angler has waited $1.5$ hours without a bite. Find the probability that a fish bites within the next $20$ minutes. Round the answer to $4$ decimal places.

**Answer:** 0.5507
**Tolerance:** 0.0001

**Solution:**
**Step:** The wait $X$ is exponential, and the memoryless property gives $P(X \le s + t \mid X > s) = 1 - e^{-\lambda t}$. The $1.5$ hours already waited drop out, and the extra time is $t = 20$ minutes.
**Step:** One bite every $25$ minutes gives $\lambda = \tfrac1{25}$ per minute, in the same unit as $t$, so $\lambda t = \tfrac{20}{25} = 0.8$.
**Step:** $P = 1 - e^{-0.8}$, and $e^{-0.8} \approx 0.4493$, so $P \approx 0.5507$.
**Step:** Check: after a long dry spell the chance is the same as for a fresh start, and $20$ minutes is a bit under the mean of $25$, so a bit over one half is right.

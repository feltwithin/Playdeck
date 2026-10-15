:: id=packet-delay-01 kp=packet-delay d=1 section=packet-delay-sec1
? **From K&R Knowledge Check §1.4 Q1 (matching, row 1).** Which component of packet delay is described by this: the time needed to perform an integrity check, look up packet information in a local table and move the packet from an input link to an output link in a router?

1. Processing delay
2. Queueing delay
3. Transmission delay
4. Propagation delay
5. Round-trip time

**Correct:** 1

**Solution:**
**Step:** Look at where the time is spent. The description is about work done inside the router: a header check, a table lookup and moving the packet to an output link.
**Step:** Work done by the router on the packet is the processing delay. It is typically on the order of microseconds or less.
**Step:** Queueing is waiting for the output link, transmission is pushing bits into the link, and propagation is travel along the link. The round-trip time is not one of the four components.

---

:: id=packet-delay-02 kp=packet-delay d=1 section=packet-delay-sec1
? **From K&R Knowledge Check §1.4 Q1 (matching, row 2).** Which component of packet delay is described by this: the time spent waiting in packet buffers for link transmission?

1. Processing delay
2. Queueing delay
3. Transmission delay
4. Propagation delay
5. Transmission rate

**Correct:** 2

**Solution:**
**Step:** The description is about waiting in a buffer, with nothing being sent yet.
**Step:** The wait in the output buffer for the link to become free is the queueing delay. It depends on how congested the link is.
**Step:** Transmission delay starts only when the packet's own bits begin to be pushed into the link. The other options do not involve waiting.

---

:: id=packet-delay-03 kp=packet-delay d=1 section=packet-delay-sec1
? **From K&R Knowledge Check §1.4 Q1 (matching, row 3).** Which component of packet delay is described by this: the time spent transmitting a packet's bits into the link?

1. Processing delay
2. Queueing delay
3. Transmission delay
4. Propagation delay
5. Total end-to-end delay

**Correct:** 3

**Solution:**
**Step:** The description is about pushing the bits into the link, which takes as long as the link needs to emit L bits at rate R.
**Step:** That time, L / R, is the transmission delay.
**Step:** Propagation is different: it starts after the bits are on the wire and measures their travel along the link.

---

:: id=packet-delay-04 kp=packet-delay d=1 section=packet-delay-sec1
? **From K&R Knowledge Check §1.4 Q1 (matching, row 4).** Which component of packet delay is described by this: the time needed for bits to physically propagate through the transmission medium from one end of a link to the other?

1. Processing delay
2. Queueing delay
3. Transmission delay
4. Propagation delay
5. Handshake delay

**Correct:** 4

**Solution:**
**Step:** The description is about the travel time of a bit along the medium, from one end of the link to the other.
**Step:** That is the propagation delay, which equals the link length divided by the propagation speed.
**Step:** It does not depend on how many bits the packet has or on the link rate, and this separates it from the transmission delay.

---

:: id=packet-delay-05 kp=packet-delay d=2 section=packet-delay-sec2
? **From K&R Knowledge Check §1.4 Q2.** Suppose a packet is L = 1500 bytes long (one byte = 8 bits), and a link transmits at R = 1 Gbps (that is, 1,000,000,000 bits per second). What is the transmission delay for this packet?

1. .0015 secs
2. .0000015 secs
3. .00012 secs
4. 666,666 secs
5. .000012 secs

**Correct:** 5

**Solution:**
**Step:** Convert the length to bits first. L = 1500 bytes x 8 = 12,000 bits.
**Step:** Divide by the rate: 12,000 / 1,000,000,000 = 0.000012 s, which is 12 microseconds.
**Step:** Option 3 comes from using a rate of 100 Mbps, option 2 from forgetting the factor 8 (1500 / 10^9), and option 4 inverts the ratio (R / L). So the answer is .000012 secs.

---

:: id=packet-delay-06 kp=packet-delay d=2 section=packet-delay-sec2
? **From K&R Knowledge Check §1.4 Q3.** Suppose a packet is L = 1200 bytes long (one byte = 8 bits), and a link transmits at R = 100 Mbps (100,000,000 bits per second). What is the transmission delay for this packet?

1. .000015 secs
2. .00096 secs
3. .000096 secs
4. 8,333 secs
5. .0012 secs

**Correct:** 3

**Solution:**
**Step:** Convert the packet length to bits: 1200 bytes x 8 = 9,600 bits.
**Step:** Divide by the rate: 9,600 / 100,000,000 = 0.000096 s, which is 96 microseconds.
**Step:** Option 2 is ten times too large, which comes from an arithmetic slip with the powers of ten. Option 4 inverts the ratio, and option 5 is the length in bytes over 10^6, which skips the factor 8. So the answer is .000096 secs.

---

:: id=packet-delay-07 kp=packet-delay d=3 section=packet-delay-sec2
? **From K&R Knowledge Check §1.4 Q4 (the original figure replaced by text).** Consider a network with three links in series. Link 2 has a transmission rate of 100 Mbps. Assume a packet is 8000 bits long. What is the transmission delay at link 2?

1. 8 x 10^(-5) secs
2. 12,500 secs
3. .00096 secs
4. 100 secs
5. 12.5 secs

**Correct:** 1

**Solution:**
**Step:** The transmission delay on a link is L / R. The packet has L = 8000 bits, and the rate of link 2 is R = 100 Mbps = 10^8 bits per second.
**Step:** Compute 8000 / 10^8 = 8 x 10^3 / 10^8 = 8 x 10^(-5) s, which is 80 microseconds.
**Step:** Option 2 is R / L and is not a time at all. Options 3, 4 and 5 are powers-of-ten slips or use a different rate.
**Step:** The lengths of the links and the other rates in the figure do not matter for this question, because transmission delay depends on the packet and on the one link only. So the answer is 8 x 10^(-5) secs.

---

:: id=packet-delay-08 kp=packet-delay d=3 section=packet-delay-sec2
? **From K&R Knowledge Check §1.4 Q5 (the figure replaced by text; padded to five options).** Link 2 of a path is 1,000 km (10^6 m) long. The speed of light propagation on each link is 3 x 10^8 m/s. What is the propagation delay along link 2?

1. .0033 secs
2. 3 secs
3. .33 secs
4. 3 x 10^8 secs
5. .000033 secs

**Correct:** 1

**Solution:**
**Step:** The propagation delay is the distance divided by the propagation speed: d / s.
**Step:** Here d = 10^6 m and s = 3 x 10^8 m/s, so the delay is 10^6 / (3 x 10^8) = 1 / 300 = 0.0033 s, about 3.3 ms.
**Step:** Option 4 is the speed itself, and options 2 and 3 invert or misplace the powers of ten. Option 5 (added to reach five options) is what you get with a distance of 10 km.
**Step:** The packet length plays no role here, which is the main difference from transmission delay. So the answer is .0033 secs.

---

:: id=packet-delay-09 kp=packet-delay d=1 section=packet-delay-sec1
? Which of the four delays does a router add that depends directly on the **length of the packet in bits**?

1. Transmission delay
2. Propagation delay
3. Processing delay
4. Queueing delay when the queue is empty
5. None of them

**Correct:** 1

**Solution:**
**Step:** Pick out the delay formulas. Transmission delay is L / R, so it grows in proportion to the packet length L.
**Step:** Propagation delay is distance divided by speed and does not involve the packet size. Processing is a header lookup of fixed work.
**Step:** An empty queue gives no waiting at all. So only transmission delay depends directly on L.

---

:: id=packet-delay-10 kp=packet-delay d=5 section=packet-delay-sec2
? A student summarises the four delays of a packet on one link. Which statements are correct?

1. Transmission delay depends on the packet length and the link rate.
2. Propagation delay depends on the link length and the signal speed in the medium.
3. Queueing delay depends on how congested the output link is.
4. Increasing the link rate shortens propagation delay.
5. Processing delay is usually much larger than a transatlantic propagation delay.

**Correct:** 1, 2, 3

**Solution:**
**Step:** Check each statement against the formulas and the definitions. Transmission delay is L / R, so it depends on the packet length and the rate, which makes option 1 true.
**Step:** Propagation delay is d / s, the length over the speed in the medium, which makes option 2 true.
**Step:** Queueing delay is the time spent waiting for earlier packets, and it rises with congestion, which makes option 3 true.
**Step:** Option 4 is false because a higher rate only makes the bits leave faster and does not make them travel faster. Option 5 is false because processing is microseconds, while crossing the Atlantic costs tens of milliseconds.
**Step:** So the correct statements are options 1, 2 and 3.

---

:: id=packet-delay-11 kp=packet-delay d=2 section=packet-delay-sec2
? A packet is sent on a link. Then the packet is replaced by one twice as long, with the same link. What happens to the delays on the link?

1. Transmission delay doubles and propagation delay stays the same.
2. Both double.
3. Propagation delay doubles and transmission delay stays the same.
4. Neither changes.
5. Both are halved.

**Correct:** 1

**Solution:**
**Step:** Transmission delay is L / R. With L doubled and R unchanged, it doubles.
**Step:** Propagation delay is d / s, which depends only on the link. The link did not change, so it stays the same.
**Step:** Options 2 and 3 move the doubling to the wrong delay, and options 4 and 5 ignore the change in L.

---

:: id=packet-delay-12 kp=packet-delay d=3 section=packet-delay-sec2
? A packet of 1500 bytes is sent over a 3,000 km link of rate 10 Mbps. The signal speed is 2 x 10^8 m/s. Ignoring queueing and processing, about how long until the **last bit** arrives at the other end?

1. About 16.2 ms
2. About 1.2 ms
3. About 15 ms
4. About 162 ms
5. About 0.0162 ms

**Correct:** 1

**Solution:**
**Step:** Compute the transmission delay. L = 1500 x 8 = 12,000 bits, so L / R = 12,000 / 10^7 = 0.0012 s = 1.2 ms.
**Step:** Compute the propagation delay. d = 3 x 10^6 m, so d / s = 3 x 10^6 / (2 x 10^8) = 0.015 s = 15 ms.
**Step:** The last bit leaves the sender after 1.2 ms and then needs 15 ms to travel, so the total is 1.2 + 15 = 16.2 ms.
**Step:** Option 2 is only the transmission delay, option 3 is only the propagation delay, and options 4 and 5 are powers-of-ten errors.

---

:: id=packet-delay-13 kp=packet-delay d=3 section=packet-delay-sec2
? A company upgrades its link between two continents from 100 Mbps to 1 Gbps. Users still see an almost unchanged round-trip time for small requests. What is the best explanation?

1. Small packets already had a tiny transmission delay, and the propagation delay across the ocean is unchanged by the faster rate.
2. The faster link adds processing delay.
3. The cable became shorter.
4. Faster links always lose more packets.
5. The requests were stored in the router longer.

**Correct:** 1

**Solution:**
**Step:** Think about the size of each delay for a small packet. A 1,000-bit request takes only 10 microseconds on a 100 Mbps link, which is negligible.
**Step:** The propagation delay across an ocean is tens of milliseconds, and it depends on distance and signal speed only.
**Step:** The upgrade cut a delay that was already tiny and left the dominant one untouched, so the RTT hardly changes.
**Step:** Options 2 to 5 do not follow from a higher rate.

---

:: id=packet-delay-14 kp=packet-delay d=4 section=packet-delay-sec2
? A caravan of 10 cars goes from one toll booth to another 50 km away. A booth serves one car every 6 seconds and the cars drive at 100 km/h. How long after the first car starts to be served has the whole caravan lined up at the second booth? (Ignore any other waiting.)

1. About 31 minutes
2. About 62 minutes
3. About 60 seconds
4. About 30 minutes
5. About 3 hours

**Correct:** 1

**Solution:**
**Step:** The booth is the transmitter. Serving 10 cars at 6 seconds each takes 60 seconds, which is the transmission delay.
**Step:** The last car then drives 50 km at 100 km/h, which takes half an hour, or 30 minutes. This is the propagation delay.
**Step:** The caravan is lined up after 1 minute + 30 minutes = 31 minutes.
**Step:** Option 2 is the answer for the original numbers (100 km), option 3 forgets the driving and option 4 forgets the booth.

---

:: id=packet-delay-15 kp=packet-delay d=3 section=packet-delay-sec3
? A router output link has R = 10 Mbps. Packets are 10,000 bits long and arrive at an average of 800 packets per second. What is the traffic intensity?

1. 0.8
2. 8
3. 0.08
4. 1.25
5. 80

**Correct:** 1

**Solution:**
**Step:** The traffic intensity is L x a / R. The arriving bit rate is L x a = 10,000 x 800 = 8,000,000 bits per second, which is 8 Mbps.
**Step:** Divide by the link rate: 8 / 10 = 0.8. The link is 80% loaded on average.
**Step:** An intensity below 1 means the average load fits within the capacity, though queues will be noticeable at 0.8.
**Step:** Option 4 is R divided by the arrival rate, which inverts the ratio. Options 2, 3 and 5 are powers-of-ten errors.

---

:: id=packet-delay-16 kp=packet-delay d=4 section=packet-delay-sec3
? On the link from the previous question (R = 10 Mbps, 10,000-bit packets), the arrival rate grows from 800 to 1,100 packets per second and stays there. What happens?

1. The intensity is 1.1, so the queue grows without bound and packets are eventually dropped.
2. The delay is a little higher, but it settles at a constant value.
3. The link rate adapts to 11 Mbps.
4. Packets are sent faster than they arrive.
5. Nothing, since the intensity is close to 1.

**Correct:** 1

**Solution:**
**Step:** Compute the new intensity. L x a = 10,000 x 1,100 = 11 Mbps, so L x a / R = 11 / 10 = 1.1.
**Step:** An intensity above 1 means that, on average, more bits arrive than the link can send every second.
**Step:** The excess accumulates, so the queue grows more and more, and the delay grows with it.
**Step:** Router buffers are finite, so once they fill, arriving packets are lost. Option 2 describes an intensity below 1, and options 3 and 4 are not possible.

---

:: id=packet-delay-17 kp=packet-delay d=3 section=packet-delay-sec3
? A link has an average traffic intensity of only 0.3, yet its packets sometimes wait in a queue. Which explanation is correct?

1. Packets can arrive in bursts that briefly exceed the rate at which the link can send.
2. An intensity below 1 means that queueing is impossible.
3. The link wastes bandwidth on queueing by design.
4. Propagation delay causes queues.
5. The packets have been reordered.

**Correct:** 1

**Solution:**
**Step:** The traffic intensity is an average. Individual packets do not arrive evenly spaced.
**Step:** If several packets arrive close together, they arrive faster than the link can send for a short time, and the later ones wait behind the earlier ones.
**Step:** So queueing occurs even at low average load, only with a short queue.
**Step:** Option 2 is false for this reason, and option 4 confuses queueing with propagation. Option 5 describes something unrelated to queueing.

---

:: id=packet-delay-18 kp=packet-delay d=4 section=packet-delay-sec4
? In a traceroute output, the RTT to hop 8 is smaller than the RTT to hop 7, even though hop 8 is farther along the path. What is the most likely reason?

1. Queueing delay is not constant, so the probes to hop 7 may have met more queueing than the probes to hop 8.
2. Hop 8 is physically closer to the source.
3. Traceroute is broken.
4. Packets travel faster than light.
5. Hop 8 did not receive the probes.

**Correct:** 1

**Solution:**
**Step:** Each RTT contains the propagation and transmission delays along the whole path to that router, plus queueing delay along the way.
**Step:** The queueing delay changes from moment to moment. Probes to hop 7 might have hit a congested moment, while probes to hop 8 did not.
**Step:** So an RTT can decrease with distance, as the lecture notes.
**Step:** The other options do not follow: hop 8 is farther along the path, and a missing reply would give stars rather than a small number.

---

:: id=packet-delay-19 kp=packet-delay d=2 section=packet-delay-sec4
? How does traceroute measure the delay to the third router on a path?

1. It sends three probe packets towards the third router and measures the round-trip time of each reply.
2. It asks the router to report its own clock.
3. It sends one very large packet and times it.
4. It measures the length of the cable.
5. It counts the number of queued packets at the router.

**Correct:** 1

**Solution:**
**Step:** Recall the method: for each hop, traceroute sends three packets whose destination is that router on the path.
**Step:** The router replies to each probe, and the program records the round-trip time from sending the probe until receiving the reply.
**Step:** It reports the three values for the hop. It does not need the router's clock, the cable length or the queue contents.

---

:: id=packet-delay-20 kp=packet-delay d=5 section=packet-delay-sec3
? Link X has R = 100 Mbps and carries 90 Mbps of traffic on average. Link Y has R = 10 Mbps and carries 5 Mbps of traffic on average. Assuming similar burstiness, which statement is correct?

1. Link X has the longer average queueing delay, because its intensity is 0.9 against 0.5 for Y.
2. Link Y has the longer delay, because it is slower.
3. They have the same delay, since both are under capacity.
4. Link X has the shorter delay, since it carries more traffic.
5. Delay depends only on the link length.

**Correct:** 1

**Solution:**
**Step:** Queueing delay depends on the traffic intensity, which is the load divided by the capacity, and not on the absolute rate.
**Step:** For X the intensity is 90 / 100 = 0.9. For Y it is 5 / 10 = 0.5.
**Step:** The delay curve rises sharply as the intensity approaches 1, so X at 0.9 has a much longer average queue than Y at 0.5.
**Step:** Y is slower, which makes its transmission delay per packet larger, but this is a different component. Option 3 ignores the shape of the curve.
**Step:** So link X has the longer average queueing delay.

---

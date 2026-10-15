:: id=circuit-switching-01 kp=circuit-switching d=2 section=circuit-switching-sec1
? **From K&R Knowledge Check §1.3 Q3 (shortened to five options).** Which of the characteristics below are associated with the technique of **circuit switching**?

1. Frequency Division Multiplexing (FDM) and Time Division Multiplexing (TDM) are two approaches for implementing this technique.
2. Reserves resources needed for a call from source to destination.
3. This technique was the basis for telephone call switching during the 20th century and into the beginning of this century.
4. Resources are used on demand, not reserved in advance.
5. Data may be queued before being transmitted due to other users' data that is also queueing for transmission.

**Correct:** 1, 2, 3

**Solution:**
**Step:** Recall that circuit switching works with calls: the resources a call needs are allocated along its path before the call starts, and they are dedicated to it.
**Step:** FDM and TDM are the two ways of dividing a link into circuits (option 1). Reserving resources from source to destination is the defining feature (option 2), and telephone networks used this technique for many decades (option 3).
**Step:** Options 4 and 5 describe packet switching, where resources are used on demand and packets can queue. The original question has seven options, and its other options appear in other items here. The answer is options 1, 2 and 3.

---

:: id=circuit-switching-02 kp=circuit-switching d=3 section=circuit-switching-sec1
? **From K&R Knowledge Check §1.3 Q4.** Consider a circuit-switched network with four circuit switches A, B, C and D. There are 20 circuits between A and B, 19 circuits between B and C, 15 circuits between C and D, and 16 circuits between D and A. What is the maximum number of connections that can be ongoing in the network at any one time?

1. 39
2. 20
3. 16
4. 31
5. 70

**Correct:** 5

**Solution:**
**Step:** Recall that each call reserves one circuit on every link along its path. The most calls arise when each call uses as few links as possible.
**Step:** The four switches form a ring, so a call between two neighbouring switches uses just one link. Calls A to B use only the A-B circuits (20), B to C use only the B-C circuits (19), C to D use the C-D circuits (15), and D to A use the D-A circuits (16).
**Step:** These sets of circuits are disjoint, so all of them can be busy at once: 20 + 19 + 15 + 16 = 70 connections.
**Step:** Options 1 to 4 are smaller totals that come from forcing calls onto longer paths or counting only some links, which leaves circuits unused. So the answer is 70.

---

:: id=circuit-switching-03 kp=circuit-switching d=3 section=circuit-switching-sec2
? **From K&R Knowledge Check §1.3 Q7 (matching, first scenario).** Five users are multiplexed over a channel of 10 Mbps. Each user generates traffic at an average rate of 2 Mbps, generating traffic at a rate of 2 Mbps when transmitting. Which is better?

1. Circuit switching.
2. Packet switching.
3. Neither works well in this overload scenario.
4. Both work equally well, since the average traffic fits.
5. It depends on the number of routers.

**Correct:** 1

**Solution:**
**Step:** Look at how each user behaves. Each user sends at a constant 2 Mbps, so the users are not bursty: they are never idle.
**Step:** Circuit switching reserves 2 Mbps per user, and 5 users need 5 x 2 = 10 Mbps, which exactly fits the channel. Each call gets its rate with no queueing and no loss.
**Step:** Packet switching gains from idle periods, and there are none. With the channel fully used, any fluctuation causes queues, and it adds the possibility of delay and loss for no benefit. So circuit switching is better.
**Step:** Option 3 is wrong because the load exactly fits the channel. Option 4 ignores the delay and loss risk, and option 5 is unrelated.

---

:: id=circuit-switching-04 kp=circuit-switching d=4 section=circuit-switching-sec2
? **From K&R Knowledge Check §1.3 Q7 (matching, second scenario).** Five users are multiplexed over a channel of 10 Mbps. Each user generates traffic at an average rate of 0.21 Mbps, generating traffic at a rate of 15 Mbps when transmitting. Which is better?

1. Circuit switching.
2. Packet switching.
3. Neither works well in this overload scenario.
4. Both work equally well, because each user's average is tiny.
5. It depends on the number of routers.

**Correct:** 2

**Solution:**
**Step:** Look at the pattern. Each user transmits in short bursts at a high rate, and is idle most of the time: the average is 0.21 Mbps against a burst rate of 15 Mbps.
**Step:** Circuit switching would have to reserve the 15 Mbps peak for each user, which exceeds the whole 10 Mbps channel, so it could not support even one user. Most of any reservation would also sit idle.
**Step:** Packet switching reserves nothing, and the five averages total only 5 x 0.21 = 1.05 Mbps, far below 10 Mbps. Bursts rarely overlap, so queues stay short, and a user in a burst can use the whole channel.
**Step:** Option 3 is wrong because the average load is low. Option 4 ignores that circuit switching fails on the peak rate, and option 5 is unrelated. So packet switching is better.

---

:: id=circuit-switching-05 kp=circuit-switching d=4 section=circuit-switching-sec2
? **From K&R Knowledge Check §1.3 Q7 (matching, third scenario).** Five users are multiplexed over a channel of 10 Mbps. Each user generates traffic at an average rate of 2.1 Mbps, generating traffic at a rate of 15 Mbps when transmitting. Which is better?

1. Circuit switching.
2. Packet switching.
3. Neither works well in this overload scenario.
4. Both work equally well.
5. It depends on the number of routers.

**Correct:** 3

**Solution:**
**Step:** Add up the average demand. Five users at 2.1 Mbps each average 5 x 2.1 = 10.5 Mbps.
**Step:** That is more than the 10 Mbps channel can carry, even on average. Circuit switching also fails, since the 15 Mbps peak of one user already exceeds the channel.
**Step:** Packet switching cannot help either: when average arrivals exceed the service rate, queues grow without bound and packets are lost.
**Step:** So the channel is overloaded under both techniques. Options 1 and 2 each fail for the reasons above, option 4 is false, and option 5 is unrelated.

---

:: id=circuit-switching-06 kp=circuit-switching d=1 section=circuit-switching-sec1
? What does a circuit-switched network allocate before a call starts?

1. All the resources the call needs along its path from source to destination.
2. Only a place in a queue.
3. Nothing at all.
4. Only an IP address.
5. A forwarding table in each host.

**Correct:** 1

**Solution:**
**Step:** Recall that circuit switching is built around the idea of a call. Before the call starts, the network sets it up.
**Step:** All of the resources the call will need are allocated to it along the whole path. They stay dedicated to the call until it ends.
**Step:** Option 3 is what packet switching does, option 2 is how packets wait, and options 4 and 5 are unrelated to circuit switching.

---

:: id=circuit-switching-07 kp=circuit-switching d=1 section=circuit-switching-sec1
? Which delay can a circuit-switched call still experience inside the network?

1. Propagation delay.
2. Queueing delay.
3. Packet loss delay.
4. Buffer-overflow delay.
5. Contention delay with other users' data.

**Correct:** 1

**Solution:**
**Step:** Recall what reservation removes. Because the call has capacity of its own, it never waits behind other users' data.
**Step:** So there is no queueing delay, no loss from overflowing buffers, and no contention. Bits still have to travel along the links.
**Step:** The time for them to travel is propagation delay, and reservation cannot remove it, so option 1 is the one that remains.

---

:: id=circuit-switching-08 kp=circuit-switching d=2 section=circuit-switching-sec1
? How does **FDM** share a link among calls?

1. Each call gets its own narrow frequency band, which it can use continuously.
2. Each call gets time slots in turn.
3. Calls take turns at random.
4. All calls transmit in the same band at once.
5. Each call gets a separate cable.

**Correct:** 1

**Solution:**
**Step:** Recall that frequency division multiplexing divides the electromagnetic or optical spectrum into narrow frequency bands.
**Step:** Each call is allocated one band and can transmit continuously at the rate that band allows.
**Step:** Option 2 describes TDM, which divides time into slots. Option 3 and option 4 describe no reservation, and option 5 describes separate physical links.

---

:: id=circuit-switching-09 kp=circuit-switching d=2 section=circuit-switching-sec1
? How does **TDM** share a link among calls?

1. Time is divided into slots, and each call gets a periodic set of slots in which it can send at the higher rate of the whole band.
2. Each call gets a narrow frequency band.
3. Calls send whenever they like.
4. Each call is given a separate router.
5. Calls share packets equally.

**Correct:** 1

**Solution:**
**Step:** Recall that time division multiplexing divides time into slots.
**Step:** Each call is allocated a periodic set of slots. A source can transmit only during its slots, but then it does so at the higher maximum rate of the wider band.
**Step:** Option 2 describes FDM. Options 3, 4 and 5 are not forms of reserved sharing.

---

:: id=circuit-switching-10 kp=circuit-switching d=2 section=circuit-switching-sec2
? What is the main drawback of circuit switching for bursty data?

1. Reserved capacity is wasted whenever the call is idle, and no one else can use it.
2. Packets are lost when buffers overflow.
3. Packets suffer variable queueing delay.
4. Routers need forwarding tables.
5. It needs no call setup.

**Correct:** 1

**Solution:**
**Step:** Recall that circuit switching dedicates resources to a call, whether or not the call is sending anything.
**Step:** Bursty data has long idle periods. During them the reserved bandwidth is unused, and no other call can borrow it, so the network is inefficient.
**Step:** Options 2 and 3 are drawbacks of packet switching, option 4 is not tied to circuit switching, and option 5 is false because circuit switching does need a setup.

---

:: id=circuit-switching-11 kp=circuit-switching d=3 section=circuit-switching-sec2
? A 1 Gbps link is shared by users who each need 100 Mbps when active. With circuit switching, how many users can it support?

1. 10
2. 35
3. 100
4. 1
5. Unlimited

**Correct:** 1

**Solution:**
**Step:** Circuit switching reserves each user's full rate, whether or not the user is active.
**Step:** Each user needs 100 Mbps, and the link is 1 Gbps = 1000 Mbps.
**Step:** The number of users is 1000 / 100 = 10. The 11th user would be refused.
**Step:** Option 2 is the number packet switching can admit when users are active 10% of the time. Options 3, 4 and 5 do not come from the division.

---

:: id=circuit-switching-12 kp=circuit-switching d=3 section=circuit-switching-sec2
? What is "statistical multiplexing gain"?

1. The ability of packet switching to support more users than circuit switching, because users are rarely all active at once.
2. A guarantee that no packet is ever lost.
3. The speed-up caused by FDM.
4. The saving from not using a forwarding table.
5. The rate at which TDM slots rotate.

**Correct:** 1

**Solution:**
**Step:** Recall the 1 Gbps example. Circuit switching admits 10 users, but packet switching admits 35 with only a very small chance of congestion.
**Step:** That extra capacity comes from statistics: when users are active only part of the time, it is unlikely that more than a few are active together.
**Step:** The performance gain from this is the statistical multiplexing gain of packet switching.
**Step:** Option 2 is false, and options 3, 4 and 5 are unrelated to it.

---

:: id=circuit-switching-13 kp=circuit-switching d=3 section=circuit-switching-sec2
? When is packet switching especially well suited?

1. When sources send data in bursts and are idle in between.
2. When every source sends at a constant rate all the time.
3. When no one ever shares a link.
4. When every call must have a guaranteed rate.
5. When the network has only one user.

**Correct:** 1

**Solution:**
**Step:** Recall what packet switching offers: no call setup and no reservation. A host just starts sending when it has data.
**Step:** That suits bursty sources, since the link is not held while a source is idle, and the idle time of one source can be used by others.
**Step:** Option 2 removes the idle time, and the gain with it. Option 4 asks for guarantees that packet switching does not give.
**Step:** Options 3 and 5 remove sharing, which is where the gain comes from.

---

:: id=circuit-switching-14 kp=circuit-switching d=3 section=circuit-switching-sec1
? A telephone call is set up over a circuit-switched network in which one link on the path has no free circuit. What happens?

1. The call is blocked, because every link on the path must provide a circuit.
2. The call is queued like a packet and sent late.
3. The call is split into packets and sent anyway.
4. The call uses a circuit from another call.
5. The link is made faster to fit the call.

**Correct:** 1

**Solution:**
**Step:** Recall that a call needs resources on every link from source to destination.
**Step:** If any link on the path has no free circuit, the reservation cannot be completed.
**Step:** The call is therefore refused, or blocked.
**Step:** Circuit switching does not queue calls like packets, borrow circuits from other calls, or speed up a link, so options 2 to 5 are wrong.

---

:: id=circuit-switching-15 kp=circuit-switching d=4 section=circuit-switching-sec2
? With 35 users, each active 10% of the time at 100 Mbps, a 1 Gbps packet-switched link has queues growing when more than 10 are active at once. The probability is about 0.0004. What does that mean in practice?

1. About 4 hundredths of one percent of the time, queues build, so users almost always get full rate.
2. Users get full rate only 0.04% of the time.
3. Queues are present 96% of the time.
4. Ten of the 35 users are always blocked.
5. The link fails 4% of the time.

**Correct:** 1

**Solution:**
**Step:** Read the number as a fraction of time: 0.0004 is 0.04%, which is four hundredths of one percent.
**Step:** That is the fraction of time when more than 10 of the 35 users are active together, which is the only time a queue forms.
**Step:** So for the other 99.96% of the time everyone who is active gets the full rate. Option 2 reverses the meaning of the probability.
**Step:** Options 3, 4 and 5 misread the number and describe things the example does not say.

---

:: id=circuit-switching-16 kp=circuit-switching d=4 section=circuit-switching-sec2
? A provider wants to carry phone calls that need a steady rate with no variation in delay. Another provider carries web browsing. Which is the best choice for each?

1. Circuit switching suits the steady calls; packet switching suits the web browsing.
2. Packet switching suits the calls; circuit switching suits web browsing.
3. Circuit switching suits both.
4. Packet switching suits both, with no differences.
5. Neither, since both need queues.

**Correct:** 1

**Solution:**
**Step:** Match the traffic to the technique. Steady calls need a guaranteed rate and low variation in delay, which reservation provides.
**Step:** Web browsing is bursty, with idle time between page loads. Reserving a circuit for it would waste capacity, whereas packet switching shares capacity efficiently.
**Step:** Option 2 swaps them, options 3 and 4 ignore the traffic difference, and option 5 is false because circuit switching has no queues.
**Step:** So option 1 is the best match.

---

:: id=circuit-switching-17 kp=circuit-switching d=4 section=circuit-switching-sec1
? A call is carried by TDM on a link that has 4 slots per frame, with one slot given to this call. What does the call experience?

1. It sends only in its own slot, once per frame, but at the high rate of the whole band.
2. It sends continuously, at one quarter of the rate.
3. It queues behind other users' packets.
4. It shares its slot with three other calls.
5. It can send in any slot.

**Correct:** 1

**Solution:**
**Step:** Recall that TDM divides time into slots and gives each call a periodic set of them.
**Step:** The call may transmit only during its own slot, which comes round once per frame. While its slot lasts, it can use the full, wider band, so it sends at the higher maximum rate.
**Step:** Option 2 describes FDM-like continuous use of a narrow band. Option 3 is packet switching.
**Step:** Options 4 and 5 break the idea that slots are dedicated to calls.

---

:: id=circuit-switching-18 kp=circuit-switching d=5 section=circuit-switching-sec2
? A 10 Mbps link serves N users. Each user, when active, sends at 1 Mbps and is active 10% of the time. Which statements are correct?

1. Circuit switching supports at most 10 users.
2. Packet switching can admit more than 10 users, because users rarely overlap.
3. Packet switching with 10 or fewer active users at the same time has no queue build-up.
4. Admitting a very large number of users, such as 1000, with packet switching still keeps queues short.
5. Circuit switching with 10 users has no queueing delay.

**Correct:** 1, 2, 3, 5

**Solution:**
**Step:** Circuit switching reserves 1 Mbps per user, so 10 Mbps supports 10 users, which makes option 1 true.
**Step:** Packet switching reserves nothing, and users are active only 10% of the time, so more than 10 can be admitted (option 2). When at most 10 users are active at once, arrivals do not exceed 10 Mbps, so no queue builds (option 3).
**Step:** With 10 circuit-switched users, each has its own reserved capacity, so there is no queueing delay (option 5).
**Step:** With 1000 users, about 100 are active on average, which is 100 Mbps arriving at a 10 Mbps link. The queue would grow without bound, so option 4 is false.
**Step:** So the correct options are 1, 2, 3 and 5.

---

:: id=circuit-switching-19 kp=circuit-switching d=5 section=circuit-switching-sec2
? Which argument for packet switching over circuit switching is correct, and which cost does it ignore?

1. Packet switching supports more bursty users on the same link (statistical multiplexing), but it accepts the possibility of queueing delay and loss.
2. Packet switching removes all delay and loss, but supports fewer users.
3. Packet switching reserves more bandwidth than circuit switching, but is cheaper.
4. Packet switching needs call setup, which circuit switching avoids.
5. Packet switching and circuit switching support exactly the same number of users in all cases.

**Correct:** 1

**Solution:**
**Step:** List the benefits of packet switching. It needs no call setup or reservation, and it makes efficient use of a link for bursty users.
**Step:** The efficiency is the statistical multiplexing gain: on the same link, more users can be admitted because they are rarely all active at the same time.
**Step:** The cost is that nothing is reserved, so when too many users are active at once, packets queue and can be dropped. TCP reacts to that congestion by slowing the sender.
**Step:** Options 2, 3 and 4 invert the properties of the two techniques. Option 5 ignores the difference.
**Step:** Only option 1 states the benefit together with its cost.

---

:: id=circuit-switching-20 kp=circuit-switching d=5 section=circuit-switching-sec1
? A student reasons: "Circuit switching must be wasteful, so nobody should use it." Which counterpoints are valid?

1. For steady traffic with no idle periods, reserved capacity is fully used.
2. Reservation gives guaranteed capacity, with no queueing delay or loss inside the network.
3. Telephone networks relied on it for most of the 20th century.
4. It makes the link faster than its transmission rate.
5. It avoids propagation delay.

**Correct:** 1, 2, 3

**Solution:**
**Step:** Identify the claim: circuit switching is wasteful. This is true only when calls are idle for much of the time.
**Step:** If traffic is steady, nothing reserved is idle, so no capacity is wasted (option 1). Reservation also guarantees a rate with no queueing delay or loss inside the network (option 2), and telephone networks used it for decades (option 3).
**Step:** Option 4 is false: a link's rate is a property of the link, and reservation cannot make it faster.
**Step:** Option 5 is false: bits still need time to travel along the links.
**Step:** So the valid counterpoints are options 1, 2 and 3.

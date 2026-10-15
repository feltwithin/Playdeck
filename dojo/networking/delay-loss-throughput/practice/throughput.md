:: id=throughput-01 kp=throughput d=1 section=throughput-sec1
? **From K&R Knowledge Check §1.4 Q6 (the figure replaced by text; padded to five options).** A sender and a receiver are connected by two links in series, one of 10 Mbps and one of 1.5 Mbps. What is the maximum throughput achievable between sender and receiver?

1. 10 Mbps
2. 1.5 Mbps
3. 11.5 Mbps
4. 5.75 Mbps
5. 15 Mbps

**Correct:** 2

**Solution:**
**Step:** The two links are in series, so every bit must cross both of them one after the other.
**Step:** The end-to-end throughput can therefore be no greater than the rate of the slower link: min(10, 1.5) = 1.5 Mbps.
**Step:** The sum (11.5 Mbps) and the average (5.75 Mbps, added to reach five options) both treat the links as if their capacities could be added, which is wrong for links in series. So the answer is 1.5 Mbps.

---

:: id=throughput-02 kp=throughput d=2 section=throughput-sec2
? **From K&R Knowledge Check §1.4 Q7.** Four servers are connected to four different clients over four three-hop paths. The four pairs share a common middle hop with a transmission capacity of R = 300 Mbps. The four links from the servers to the shared link have a capacity of Rs = 50 Mbps. Each of the four links from the shared link to a client has a capacity of Rc = 90 Mbps. What is the maximum achievable end-to-end throughput, in Mbps, for each of the four pairs, assuming the middle link is fairly shared and all servers send at their maximum rate?

1. 25
2. 50
3. 75
4. 90
5. 300

**Correct:** 2

**Solution:**
**Step:** Find the rate each connection can get on each of the three links. The server link gives Rs = 50 Mbps and the client link gives Rc = 90 Mbps.
**Step:** The middle link is shared fairly by 4 connections, so each gets 300 / 4 = 75 Mbps there.
**Step:** The end-to-end throughput is the minimum of the three: min(50, 75, 90) = 50 Mbps.
**Step:** Option 3 is the share of the middle link, option 4 is the client link, and option 5 is the whole shared link. So the answer is 50 Mbps for each pair.

---

:: id=throughput-03 kp=throughput d=2 section=throughput-sec2
? **From K&R Knowledge Check §1.4 Q8.** In the same scenario (Rs = 50 Mbps, R = 300 Mbps shared by four pairs, Rc = 90 Mbps), with all servers sending at their maximum rate, what is the utilisation of the server links (capacity Rs)?

1. 1.00
2. 0.67
3. 0.56
4. 0.50
5. 0.25

**Correct:** 1

**Solution:**
**Step:** Utilisation is the traffic carried by a link divided by its capacity. First find the traffic: each pair achieves 50 Mbps end to end.
**Step:** Each server link carries the whole 50 Mbps of its pair, and its capacity is 50 Mbps.
**Step:** The utilisation is 50 / 50 = 1.00. The server links are fully used, which is why they are the bottleneck.

---

:: id=throughput-04 kp=throughput d=3 section=throughput-sec2
? **From K&R Knowledge Check §1.4 Q9.** In the same scenario, with all servers sending at their maximum rate, what is the utilisation of the shared link (capacity R = 300 Mbps)?

1. 1.00
2. 0.67
3. 0.56
4. 0.25
5. 0.17

**Correct:** 2

**Solution:**
**Step:** The shared link carries the traffic of all four pairs. Each pair sends at 50 Mbps.
**Step:** The total is 4 x 50 = 200 Mbps, against a capacity of 300 Mbps.
**Step:** The utilisation is 200 / 300 = 0.67 (rounded to two decimals).
**Step:** The shared link has spare capacity, because the server links limit each pair before the middle link does.

---

:: id=throughput-05 kp=throughput d=3 section=throughput-sec2
? **From K&R Knowledge Check §1.4 Q10.** In the same scenario, with all servers sending at their maximum rate, what is the utilisation of the client links (capacity Rc = 90 Mbps)?

1. 1.00
2. 0.67
3. 0.56
4. 0.50
5. 0.17

**Correct:** 3

**Solution:**
**Step:** Each client link carries only the traffic of its own pair, which is the pair's end-to-end throughput of 50 Mbps.
**Step:** Its capacity is Rc = 90 Mbps.
**Step:** The utilisation is 50 / 90 = 0.5555..., which rounds to 0.56.
**Step:** The client links are the least used of the three kinds, so there is plenty of spare capacity there.

---

:: id=throughput-06 kp=throughput d=1 section=throughput-sec1
? What is **throughput**?

1. The rate, in bits per second, at which bits are transferred between a sender and a receiver.
2. The time a packet needs to cross a link.
3. The number of routers on a path.
4. The size of a packet.
5. The length of a router queue.

**Correct:** 1

**Solution:**
**Step:** Recall that throughput is a rate, so its unit is bits per second.
**Step:** It describes how fast bits are actually delivered from sender to receiver, which is different from a delay, which is a time.
**Step:** Options 2, 3, 4 and 5 are a delay, a count, a size and a queue length, none of which is a rate.

---

:: id=throughput-07 kp=throughput d=1 section=throughput-sec1
? What is the difference between instantaneous and average throughput?

1. Instantaneous throughput is the rate at a given moment; average throughput is the rate over a longer period.
2. Instantaneous throughput is measured only on wireless links.
3. Average throughput is always higher.
4. They are the same thing under a different name.
5. Instantaneous throughput counts only packets that are lost.

**Correct:** 1

**Solution:**
**Step:** Throughput depends on the time interval over which it is measured.
**Step:** Over a very short interval we get the instantaneous throughput, and over a long interval, such as a whole download, we get the average.
**Step:** Neither one is tied to a medium, and neither one is always larger than the other.

---

:: id=throughput-08 kp=throughput d=2 section=throughput-sec1
? A path consists of three links in series with rates 8 Mbps, 3 Mbps and 12 Mbps. What is the end-to-end throughput for a large transfer?

1. 3 Mbps
2. 8 Mbps
3. 12 Mbps
4. 23 Mbps
5. 7.7 Mbps

**Correct:** 1

**Solution:**
**Step:** The links are in series, so the slowest of them limits the flow.
**Step:** The minimum of 8, 3 and 12 is 3 Mbps.
**Step:** The sum (23 Mbps) and the mean (7.7 Mbps) are wrong because faster links cannot push more bits through the slow one.

---

:: id=throughput-09 kp=throughput d=2 section=throughput-sec1
? A 200 Mbit file is sent over a path whose slowest link is 4 Mbps and all other links are faster. About how long does the transfer take?

1. About 50 s
2. About 0.02 s
3. About 800 s
4. About 4 s
5. About 200 s

**Correct:** 1

**Solution:**
**Step:** The throughput is limited to the bottleneck rate, 4 Mbps.
**Step:** The time is the amount of data divided by the rate: 200 Mbit / 4 Mbps = 50 s.
**Step:** Option 2 inverts the ratio, and option 3 multiplies instead of dividing. Options 4 and 5 do not use the bottleneck rate correctly.

---

:: id=throughput-10 kp=throughput d=3 section=throughput-sec1
? A server has a 20 Mbps link and a client has a 5 Mbps access link. The server's link is upgraded to 100 Mbps. What happens to the download speed?

1. It does not change: it stays at 5 Mbps, limited by the client's link.
2. It rises to 100 Mbps.
3. It rises to 25 Mbps.
4. It rises to 60 Mbps.
5. It drops because the link is longer.

**Correct:** 1

**Solution:**
**Step:** Find the bottleneck before and after the upgrade. Before: min(20, 5) = 5 Mbps. After: min(100, 5) = 5 Mbps.
**Step:** The client's access link was already the bottleneck, and it was not touched.
**Step:** Faster bits at the server only wait in the router before the thin link.
**Step:** Options 2 to 4 assume the rates add up or that the fastest link counts, and option 5 invents a link-length effect.

---

:: id=throughput-11 kp=throughput d=3 section=throughput-sec1
? A path has links of 10 Mbps, 4 Mbps and 25 Mbps in series. You can upgrade only one link to 50 Mbps. Which upgrade increases the end-to-end throughput?

1. The 4 Mbps link.
2. The 10 Mbps link.
3. The 25 Mbps link.
4. Any of them equally.
5. None of them.

**Correct:** 1

**Solution:**
**Step:** The throughput now is min(10, 4, 25) = 4 Mbps, with the 4 Mbps link as bottleneck.
**Step:** Upgrading the 10 or 25 Mbps link leaves the minimum at 4 Mbps. Upgrading the 4 Mbps link makes the minimum min(10, 50, 25) = 10 Mbps.
**Step:** Only a change to the bottleneck link raises the throughput.
**Step:** Options 4 and 5 are wrong for this reason, since the other two upgrades change nothing.

---

:: id=throughput-12 kp=throughput d=3 section=throughput-sec2
? Ten server-client pairs share one middle link of R = 100 Mbps divided fairly. Every server link and client link has a capacity of 30 Mbps. What is the throughput of each pair?

1. 10 Mbps
2. 30 Mbps
3. 100 Mbps
4. 60 Mbps
5. 3 Mbps

**Correct:** 1

**Solution:**
**Step:** The fair share of the middle link is R / 10 = 100 / 10 = 10 Mbps for each connection.
**Step:** The throughput is min(30, 10, 30) = 10 Mbps.
**Step:** The shared link is the bottleneck here, because its share is smaller than both edge links.
**Step:** Option 2 forgets the sharing, and option 3 gives every pair the whole shared link.

---

:: id=throughput-13 kp=throughput d=3 section=throughput-sec2
? In the previous question, only 2 of the 10 pairs are active and each can use the shared link's capacity fairly. What is the throughput of an active pair now?

1. 30 Mbps
2. 50 Mbps
3. 10 Mbps
4. 100 Mbps
5. 60 Mbps

**Correct:** 1

**Solution:**
**Step:** With 2 active connections, the fair share of the middle link is 100 / 2 = 50 Mbps for each.
**Step:** The throughput is min(30, 50, 30) = 30 Mbps.
**Step:** The edge links are now the bottleneck, because 30 Mbps is smaller than the share of 50 Mbps.
**Step:** Option 2 forgets the edge links, and option 3 uses the old number of connections.

---

:: id=throughput-14 kp=throughput d=4 section=throughput-sec2
? Which statements about bottleneck links are correct?

1. The end-to-end throughput of a path cannot exceed the capacity of its bottleneck link.
2. In practice the bottleneck is often an access link at the edge.
3. A shared core link of capacity R divided fairly among N connections gives each R / N.
4. Upgrading a link that is not the bottleneck always raises the throughput.
5. Adding the capacities of the links gives the path's throughput.

**Correct:** 1, 2, 3

**Solution:**
**Step:** The bits cross every link, so the slowest link limits the flow, which makes option 1 true.
**Step:** Core links are fast, so R / N is often larger than the edge link rates, and the access links become the bottleneck, which makes option 2 true.
**Step:** A fairly shared link gives each of N connections an equal share, R / N, which makes option 3 true.
**Step:** Option 4 is false because the minimum does not change until the bottleneck is improved. Option 5 is false because capacities of links in series are never added.

---

:: id=throughput-15 kp=throughput d=4 section=throughput-sec2
? Four pairs share a middle link of 120 Mbps fairly. Each server link is 50 Mbps and each client link is 20 Mbps. Which link limits each pair, and what is the throughput?

1. The client link, at 20 Mbps.
2. The shared link, at 30 Mbps.
3. The server link, at 50 Mbps.
4. The shared link, at 120 Mbps.
5. The client link, at 70 Mbps.

**Correct:** 1

**Solution:**
**Step:** List the rates a pair can get: the server link allows 50 Mbps and the client link allows 20 Mbps.
**Step:** The shared link gives each of the 4 pairs 120 / 4 = 30 Mbps.
**Step:** The minimum of 50, 30 and 20 is 20 Mbps, which is the rate of the client link.
**Step:** The middle link's share (30 Mbps) is larger than 20, so it is not the bottleneck. Option 2 would need the share to be the smallest of the three.

---

:: id=throughput-16 kp=throughput d=4 section=throughput-sec1
? In the water-pipe analogy for throughput, what do the pipes and their widths stand for?

1. The links of the path and their transmission rates.
2. The routers and their memory.
3. The packets and their size.
4. The protocols and their number of fields.
5. The users and their passwords.

**Correct:** 1

**Solution:**
**Step:** Map the analogy. Fluid flowing along pipes in series stands for bits flowing along links in series.
**Step:** The width of a pipe decides how much fluid it can carry per second. This is the transmission rate of the link.
**Step:** The flow through pipes in series is set by the narrowest pipe, which is the bottleneck link.
**Step:** The other options name things that have no width or flow, so they cannot play the part of the pipes.

---

:: id=throughput-17 kp=throughput d=4 section=throughput-sec2
? A home access link of 25 Mbps is shared fairly by four devices, each streaming a video that needs 8 Mbps. The video servers and the rest of the path are fast. What do users most likely see?

1. Buffering, because each stream gets only 25 / 4 = 6.25 Mbps, which is less than 8 Mbps.
2. Smooth video, since 25 is bigger than 8.
3. Smooth video, because each stream gets 25 Mbps.
4. The videos run twice as fast.
5. Only the first device works.

**Correct:** 1

**Solution:**
**Step:** The access link is the bottleneck, and the four streams share it fairly.
**Step:** Each stream gets about 25 / 4 = 6.25 Mbps of the link.
**Step:** The video needs 8 Mbps, which is more than 6.25 Mbps, so the player runs out of data and has to buffer.
**Step:** Option 2 compares the video rate with the whole link, ignoring that the link is shared.

---

:: id=throughput-18 kp=throughput d=5 section=throughput-sec2
? Six pairs share a middle link of R = 180 Mbps fairly. Each server link is Rs = 40 Mbps and each client link is Rc = 100 Mbps. All servers send at their maximum rate. Which link type is fully utilised?

1. The shared link: each pair gets 30 Mbps, and 6 x 30 = 180 Mbps fills it.
2. The server links, since they are the slowest.
3. The client links.
4. All of them.
5. None of them.

**Correct:** 1

**Solution:**
**Step:** The fair share of the shared link is 180 / 6 = 30 Mbps for each pair.
**Step:** The throughput of each pair is min(40, 30, 100) = 30 Mbps, so the shared link is the bottleneck.
**Step:** Utilisation of the shared link: it carries 6 x 30 = 180 Mbps of 180 Mbps, which is 1.00.
**Step:** The server links carry 30 of 40 Mbps (0.75) and the client links carry 30 of 100 Mbps (0.30), so they are not full.
**Step:** The slowest link is not always the bottleneck once the sharing is taken into account. Here the fully used link is the shared one.

---

:: id=throughput-19 kp=throughput d=3 section=throughput-sec1
? What is the difference between a link's transmission rate and the throughput of a transfer over a path containing it?

1. The transmission rate is a capacity of one link; the throughput is what the whole path actually delivers, limited by its slowest link and by sharing.
2. They are always equal.
3. Throughput is always higher than the transmission rate.
4. Transmission rate is measured in seconds.
5. Throughput only counts the first link.

**Correct:** 1

**Solution:**
**Step:** The transmission rate R of a link is how fast it can push bits into the wire. It is a property of that link.
**Step:** Throughput is a property of the whole transfer: bits per second delivered end to end, which cannot exceed the slowest link on the path, and is lower when links are shared.
**Step:** So the two are equal only when that link is the only limit.
**Step:** Options 2 and 3 therefore fail, and option 5 ignores all the other links.

---

:: id=throughput-20 kp=throughput d=5 section=throughput-sec1
? A path has three links of 100 Mbps, 12 Mbps and 20 Mbps in series. A 60 Mbit file is sent. Then the 12 Mbps link is doubled to 24 Mbps. How long does the file take before and after?

1. Before 5 s, after 3 s.
2. Before 5 s, after 2.5 s.
3. Before 0.6 s, after 0.3 s.
4. Before 3 s, after 3 s.
5. Before 5 s, after 5 s.

**Correct:** 1

**Solution:**
**Step:** Before the upgrade the throughput is min(100, 12, 20) = 12 Mbps. The time is 60 / 12 = 5 s.
**Step:** After the upgrade the rates are 100, 24 and 20 Mbps, and the minimum is now 20 Mbps, because the third link becomes the bottleneck.
**Step:** The time is 60 / 20 = 3 s.
**Step:** Option 2 assumes the throughput doubled to 24 Mbps, but the 20 Mbps link prevents it. The improvement is limited by the next-slowest link.
**Step:** So the file takes 5 s before and 3 s after.

---

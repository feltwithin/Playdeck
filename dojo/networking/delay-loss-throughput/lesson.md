---
topic: delay-loss-throughput
title: Delay, Loss and Throughput
order: 40
kps:
  - key: packet-delay
    title: The four packet delays, traffic intensity and traceroute
    prerequisites: [packet-switching, links-and-media]
  - key: throughput
    title: End-to-end throughput and the bottleneck link
    prerequisites: [packet-delay]
---

# Lesson: full
:: id=delay-loss-throughput-lesson minutes=22 title="Delay, loss and throughput"

## The four components of delay
:: role=tutorial kp=packet-delay

A packet is delayed at every router on its path. The delay at one router (a **nodal delay**) has four components.

1. **Processing delay.** The time to look up the forwarding table, move the packet through the switch and do some integrity checks. It is on the order of microseconds or less.
2. **Queueing delay.** The time the packet waits in the buffer of the output link before its turn to be transmitted. It depends on the congestion level of that link.
3. **Transmission delay.** The time to push all the bits of the packet into the link. For a packet of L bits on a link of rate R, it is **L / R**.
4. **Propagation delay.** The time for a bit to travel from the sending end of the link to the receiving end. It depends on the length of the link and the speed of the medium, which is close to the speed of light.

Propagation delays are small on a short link but you can notice them on long ones. A bit going to a geostationary satellite takes about 270 ms. A transatlantic link adds about 30 ms.

---

## Example: naming the delay in four situations
:: role=example kp=packet-delay id=packet-delay-sec1

Four things happen to packets on a path. Decide which of the four delays each one is.

**Situation 1.** A router checks the packet's header for errors and looks up the output link. This is work done inside the router on the packet. It is the **processing delay**.

**Situation 2.** A packet sits in the output buffer because three other packets are being sent first. It is waiting for its turn. It is the **queueing delay**.

**Situation 3.** A 12,000-bit packet is sent on a 10 Mbps link. The router is pushing bits out one after another, and it needs 12,000 / 10,000,000 = 0.0012 s = 1.2 ms. It is the **transmission delay**, equal to L / R.

**Situation 4.** The last bit has left the sender and is now travelling along 2,000 km of fibre. It is on the wire, and the time depends on the distance, not on the packet size. It is the **propagation delay**.

**Result.** Processing and queueing happen inside the router. Transmission is about pushing the bits into the link. Propagation is about the bits travelling along the link.

---

:: role=check kp=packet-delay id=packet-delay-check-1a
? A router waits for a free output link before it can start sending a packet. Which delay is this?

1. Queueing delay.
2. Propagation delay.
3. Transmission delay.
4. Processing delay.
5. Nodal delay does not include it.

**Correct:** 1

**Solution:**
**Step:** Recall what each delay measures. The waiting time in the output buffer is the time before transmission starts.
**Step:** That waiting time is the queueing delay, and it depends on how congested the output link is.
**Step:** Transmission is the time to push the bits out once the packet's turn comes, and propagation is the travel time on the wire. Processing is the lookup and checking work inside the router.

---

:: role=check kp=packet-delay id=packet-delay-check-1b
? Which expression gives the transmission delay of a packet of L bits on a link of rate R bits per second?

1. L / R
2. R / L
3. L x R
4. The link length divided by the speed of light.
5. The number of packets in the queue times L.

**Correct:** 1

**Solution:**
**Step:** The transmission delay is the time to push all L bits into the link, and the link pushes R bits every second.
**Step:** So the time is the number of bits divided by the number of bits per second: L / R.
**Step:** Option 4 is the propagation delay. Options 2 and 3 do not have units of seconds, and option 5 relates to the queueing delay.

---

## Transmission versus propagation: the caravan
:: role=tutorial kp=packet-delay

Students often mix up transmission delay and propagation delay. An analogy helps. A caravan of 10 cars travels between two toll booths 100 km apart. The cars are the bits, the caravan is the packet, and serving a car at a booth is like transmitting a bit.

Suppose the booth takes 12 seconds to serve a car and cars drive at 100 km/h. The time to push the whole caravan through the first booth is 10 x 12 = 120 seconds. That is the transmission delay. Then the last car drives 100 km at 100 km/h, which takes 1 hour. That is the propagation delay. The caravan is lined up at the second booth after 2 minutes + 60 minutes = **62 minutes**.

The two delays depend on different things. Transmission delay depends on the packet size and the rate (L / R). Propagation delay depends on the distance and the speed in the medium (d / s). Making the link faster shortens the first one but never the second.

---

## Example: a 1,000 km link with two rates
:: role=example kp=packet-delay id=packet-delay-sec2

A packet of 8,000 bits is sent over a link of length 1,000 km. The signal speed is 2 x 10^8 m/s. Compare a 1 Mbps link and a 100 Mbps link.

**Propagation delay.** The distance is 1,000 km = 10^6 m. So d / s = 10^6 / (2 x 10^8) = 0.005 s = 5 ms. It does not depend on the rate.

**Transmission delay at 1 Mbps.** L / R = 8,000 / 10^6 = 0.008 s = 8 ms.

**Transmission delay at 100 Mbps.** L / R = 8,000 / (100 x 10^6) = 0.00008 s = 0.08 ms.

**Totals.** At 1 Mbps the last bit arrives after about 8 + 5 = 13 ms. At 100 Mbps it arrives after about 0.08 + 5 = 5.08 ms.

**Result.** A faster link cut the transmission delay by a factor of 100. The propagation delay stayed 5 ms, so on the fast link propagation dominates.

---

:: role=check kp=packet-delay id=packet-delay-check-2a
? In the example, the link rate is increased from 100 Mbps to 1 Gbps. What happens to the propagation delay?

1. It stays 5 ms, because it depends on distance and speed, not on rate.
2. It drops to 0.5 ms.
3. It drops to 0.05 ms.
4. It doubles.
5. It becomes zero.

**Correct:** 1

**Solution:**
**Step:** Recall what propagation delay depends on: the link length and the propagation speed.
**Step:** Neither changes when the rate changes, so the propagation delay stays d / s = 5 ms.
**Step:** Only the transmission delay L / R shrinks when R grows. Options 2 and 3 apply the rate change to the wrong delay.

---

:: role=check kp=packet-delay id=packet-delay-check-2b
? In the caravan analogy, which quantity corresponds to the transmission delay?

1. The 120 seconds taken to serve all 10 cars at the booth.
2. The 1 hour the last car drives to the next booth.
3. The 100 km distance between booths.
4. The speed of 100 km/h.
5. The 62 minutes in total.

**Correct:** 1

**Solution:**
**Step:** Map the analogy. Serving a car at a booth is like pushing a bit into the link.
**Step:** Pushing all the cars through the booth is pushing the whole packet into the link, which took 10 x 12 = 120 seconds.
**Step:** The hour of driving is the propagation delay, and 62 minutes is both together.

---

## Queueing delay and traffic intensity
:: role=tutorial kp=packet-delay

The other delays are fixed for a given packet and link, but queueing delay changes from packet to packet. To get a feeling for it, let **a** be the average packet arrival rate in packets per second, **L** the packet length in bits and **R** the link rate. The bits arrive at an average rate of L x a. The ratio

**traffic intensity = L x a / R**

compares the arriving work with the capacity to do it.

- If the traffic intensity is **near 0**, the link is almost always idle when a packet arrives, and the average queueing delay is small.
- As it **approaches 1**, the average delay grows quickly. A burst of arrivals makes a long queue, and queueing delay becomes large.
- If it is **greater than 1**, more work arrives than can be sent. The queue grows without bound, so the average delay is infinite, and eventually the finite buffer overflows and packets are lost.

Roads behave the same way: a motorway at 50% capacity flows, and at 99% it jams.

---

## Example: computing the traffic intensity
:: role=example kp=packet-delay id=packet-delay-sec3

A router output link has R = 1 Mbps. Packets are L = 1,000 bits long. Find the traffic intensity for arrival rates of 500, 900 and 1,200 packets per second.

**The bit arrival rate.** It is L x a. For a = 500 packets per second, 1,000 x 500 = 500,000 bits per second = 0.5 Mbps.

**Intensity at 500 packets per second.** L x a / R = 0.5 / 1 = 0.5. Half of the capacity is used. Queues are short.

**Intensity at 900 packets per second.** 1,000 x 900 / 10^6 = 0.9. The link is almost saturated, so the average queueing delay is already large.

**Intensity at 1,200 packets per second.** 1,000 x 1,200 / 10^6 = 1.2. The work arriving is above the capacity, so the queue keeps growing and packets will eventually be dropped.

**Result.** The delay does not grow evenly with the load. It stays small for a long time and then rises very fast as the intensity approaches 1.

---

:: role=check kp=packet-delay id=packet-delay-check-3a
? The traffic intensity on a link rises from 0.5 to 0.99. What is the best description of the average queueing delay?

1. It grows very quickly as the intensity gets close to 1.
2. It roughly doubles.
3. It stays the same, because delay depends only on the link length.
4. It falls, since the link is busy.
5. It becomes exactly zero.

**Correct:** 1

**Solution:**
**Step:** Recall the shape of the curve: the average queueing delay is small for low intensity and rises steeply near 1.
**Step:** Going from 0.5 to 0.99 takes the link from comfortable to nearly saturated, so the delay rises many times over, not just twice.
**Step:** Option 3 mixes up queueing with propagation delay, and options 4 and 5 go the wrong way.

---

:: role=check kp=packet-delay id=packet-delay-check-3b
? What happens on average if the traffic intensity stays above 1?

1. The queue grows without bound, so delay is unbounded and packets are eventually lost when the buffer is full.
2. The delay is constant at the transmission delay.
3. The link automatically becomes faster.
4. Packets are delivered faster since more are waiting.
5. Nothing, since intensity above 1 is impossible.

**Correct:** 1

**Solution:**
**Step:** An intensity above 1 means that on average more bits arrive each second than the link can send.
**Step:** The difference accumulates in the queue, so the backlog gets longer and the waiting time grows without limit.
**Step:** Real buffers are finite, so once they are full, arriving packets are dropped.

---

## Traceroute: measuring delays on a real path
:: role=tutorial kp=packet-delay

**Traceroute** is a program that measures delay along a path. It sends three packets to the first-hop router, and then three to the second-hop router, and so on until the destination. Each router replies, and the program measures the **round-trip time (RTT)** from sending a packet until its reply arrives. It displays the three RTTs for each hop.

Some points help to read the output.

- RTTs to the first routers are tiny (about 1 ms), because they are inside the local network.
- A big jump between two hops usually shows a long link, such as an ocean crossing, whose propagation delay is large.
- An RTT can **decrease** at a later hop. Queueing delay changes from moment to moment, so a farther router can answer faster than a nearer one.
- A row of stars means that a router did not reply, so no RTT could be measured.

Delay is not the only problem: when router buffers fill up, packets are lost, and under heavy congestion the loss can be 10 to 20 percent. Chapter 3 shows how hosts detect and recover from loss.

---

## Example: reading a traceroute
:: role=example kp=packet-delay id=packet-delay-sec4

A traceroute from Amherst to a server in France shows these lines.

| Hop | RTTs (ms) |
|---|---|
| 1 | 1, 1, 2 |
| 2 | 1, 1, 2 |
| 6 | 22, 22, 22 (router in Washington DC) |
| 9 | 105, 105, 106 (router in France) |
| 10 | * * * |

**Hops 1 and 2.** They are around 1 ms, so these routers are close, inside the university network.

**Between hops 6 and 9.** The RTT jumps from 22 ms to 105 ms. About 80 ms were added in a few hops, and the reason is the long link across the Atlantic. Its propagation delay is large.

**Hop 10.** Three stars mean that this router did not answer the probes. We learn nothing about its delay, but the trace may continue past it.

**Result.** Traceroute shows where on a path the delay is added. Short hops are cheap, and an ocean crossing is expensive.

---

:: role=check kp=packet-delay id=packet-delay-check-4a
? Why does the RTT jump from 22 ms to 105 ms between two hops of the trace?

1. A long link, here across the Atlantic, adds a large propagation delay.
2. The router at the second hop has a slow processing unit.
3. The packet was reduced in size.
4. The local network ran out of addresses.
5. The first router asked for a retransmission.

**Correct:** 1

**Solution:**
**Step:** An RTT difference of about 80 ms appears over a short part of the path, so the added time is not a router's microsecond-scale processing.
**Step:** A long physical link adds propagation delay. An ocean crossing adds tens of milliseconds each way.
**Step:** Options 2 to 5 would not add that much, or they describe things traceroute does not show.

---

:: role=check kp=packet-delay id=packet-delay-check-4b
? What does a line of three stars (* * *) in a traceroute output mean?

1. That router did not reply, so no RTT was measured for it.
2. That router has zero delay.
3. The destination has been reached.
4. The packets were all delivered to the host.
5. The path is circular.

**Correct:** 1

**Solution:**
**Step:** Traceroute prints an RTT only when the router sends back a reply.
**Step:** A star stands for a missing reply, for example because the router is set not to answer such packets.
**Step:** That says nothing about the router's delay, and later hops may still respond.

---

## Throughput and the bottleneck link
:: role=tutorial kp=throughput

**Throughput** is the rate, in bits per second, at which bits are transferred between a sender and a receiver. It can be measured at one instant (**instantaneous throughput**) or averaged over a longer time (**average throughput**).

Think of a pipe carrying water. The sender pours fluid into the first pipe, and each link on the path is a pipe that can carry fluid at its own rate. On a path of several links in series, the flow can be no greater than what the **thinnest pipe** carries. This slowest link is the **bottleneck link**.

If the first link has rate Rs and the second has rate Rc, the end-to-end throughput is **min(Rs, Rc)**. For a path with more links it is the minimum of all link rates.

---

## Example: a file over two links
:: role=example kp=throughput id=throughput-sec1

A server sends a large file to a client. The link at the server has rate Rs = 20 Mbps and the link at the client has rate Rc = 5 Mbps. Then the access link of the client is upgraded to 100 Mbps.

**Before the upgrade.** The path is two links in series. min(20, 5) = 5 Mbps. The client link is the bottleneck. The server could send at 20 Mbps, but the extra bits would only pile up at the router before the thin link.

**After the upgrade.** The rates are Rs = 20 Mbps and Rc = 100 Mbps. Now min(20, 100) = 20 Mbps. The server link has become the bottleneck.

**File time.** For a 100 Mbit file, the time is the file size divided by the throughput. Before: 100 / 5 = 20 s. After: 100 / 20 = 5 s.

**Result.** Only improving the bottleneck helps. Upgrading a link that was not the bottleneck changes nothing until another link becomes the slowest.

---

:: role=check kp=throughput id=throughput-check-1a
? A path has links of 10 Mbps, 2 Mbps and 40 Mbps in series. What is the maximum end-to-end throughput?

1. 2 Mbps
2. 10 Mbps
3. 40 Mbps
4. 52 Mbps
5. 17.3 Mbps

**Correct:** 1

**Solution:**
**Step:** The throughput of links in series is limited by the slowest link.
**Step:** The minimum of 10, 2 and 40 is 2 Mbps.
**Step:** Adding the rates (option 4) or averaging them (option 5) is wrong, since the bits must pass through every link.

---

:: role=check kp=throughput id=throughput-check-1b
? The bottleneck link of a path is the one that...

1. has the smallest transmission rate on the path.
2. is the longest.
3. has the most routers.
4. is the first link.
5. is closest to the receiver.

**Correct:** 1

**Solution:**
**Step:** Recall the pipe analogy: the narrowest pipe limits how much fluid flows through.
**Step:** In networks, the bottleneck link is the link with the smallest transmission rate along the path.
**Step:** Its length or position does not matter. Only the rate does.

---

## Sharing a link between connections
:: role=tutorial kp=throughput

In a real network, many connections share links. Suppose 10 servers send to 10 clients. Each server has a dedicated link of rate Rs, each client has a dedicated link of rate Rc, and in the middle there is one shared link of rate R. If the shared link divides its rate fairly among the 10 connections, each one gets R / 10 there.

A connection passes through three pipes in series, so its throughput is **min(Rs, Rc, R / 10)**.

In practice Rs or Rc is usually smaller than R / N. So the bottleneck is usually at the **edge** of the network, in the access links, not in the core.

---

## Example: four pairs sharing a middle link
:: role=example kp=throughput id=throughput-sec2

Four servers send to four clients over four three-hop paths. Each server link has Rs = 50 Mbps, each client link has Rc = 90 Mbps, and the shared middle link has R = 300 Mbps, divided equally.

**The middle link's share.** With 4 connections, each gets 300 / 4 = 75 Mbps.

**The three rates.** The server link gives 50 Mbps, the shared link 75 Mbps, and the client link 90 Mbps.

**Throughput.** min(50, 75, 90) = 50 Mbps for each pair. The bottleneck is the server link, at the edge.

**Utilisation.** Utilisation of a link is the traffic it carries divided by its rate. The server links carry 50 of 50 Mbps, which is 1.00. The shared link carries 4 x 50 = 200 of 300 Mbps, which is 0.67. The client links carry 50 of 90 Mbps, which is 0.56.

**Result.** The bottleneck links are fully used, and the faster links have unused capacity.

---

:: role=check kp=throughput id=throughput-check-2a
? In the example, the shared link is upgraded to 1,000 Mbps. What is the throughput of each pair now?

1. 50 Mbps, because the server link is still the bottleneck.
2. 250 Mbps.
3. 90 Mbps.
4. 1,000 Mbps.
5. 75 Mbps.

**Correct:** 1

**Solution:**
**Step:** With R = 1,000 Mbps, each connection's share of the middle link is 1,000 / 4 = 250 Mbps.
**Step:** The throughput is min(50, 250, 90) = 50 Mbps. The upgrade did not touch the bottleneck.
**Step:** Option 5 is the old share of the shared link, and options 2 to 4 ignore the server link.

---

:: role=check kp=throughput id=throughput-check-2b
? Where is the bottleneck link usually found in practice?

1. At the edge of the network, in the access links.
2. In the middle of the network core, always.
3. Only on the satellite links.
4. At the destination's disk.
5. There is never a bottleneck.

**Correct:** 1

**Solution:**
**Step:** Core links carry many connections but have very high rates, so each connection's share of R / N is large.
**Step:** The access links at the edge have much lower rates and are usually smaller than R / N.
**Step:** So, in practice, it is Rs or Rc that limits the connection.

---

# Lesson: recap
:: id=delay-loss-throughput-recap minutes=5 title="Delay, loss and throughput: recap"

## Packet delay
:: role=tutorial kp=packet-delay

A packet suffers four delays at a router: **processing** (lookup and checks), **queueing** (waiting for the output link), **transmission** (L / R to push the bits out) and **propagation** (distance / speed). Only queueing varies with congestion. With **traffic intensity** L x a / R near 1 the delay explodes, and above 1 the queue grows without bound and packets are lost. **Traceroute** shows the RTT to each router on the path.

---

## Example: 1,000 km at 1 Mbps
:: role=example kp=packet-delay

An 8,000-bit packet on a 1 Mbps link: transmission 8 ms. Over 1,000 km at 2 x 10^8 m/s: propagation 5 ms. At 100 Mbps the transmission drops to 0.08 ms and the propagation stays at 5 ms.

---

## Throughput
:: role=tutorial kp=throughput

**Throughput** is the rate at which bits move between sender and receiver. On a path it is limited by the **bottleneck link**, the one with the lowest rate. If a link is shared by N connections, each gets about R / N, so throughput is min(Rs, Rc, R / N). The bottleneck is usually at the network edge.

---

## Example: four pairs
:: role=example kp=throughput

With Rs = 50, Rc = 90 and a shared R = 300 Mbps among 4 pairs: min(50, 75, 90) = 50 Mbps each.

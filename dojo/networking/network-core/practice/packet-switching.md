:: id=packet-switching-01 kp=packet-switching d=1 section=packet-switching-sec1
? **From K&R Knowledge Check §1.3 Q1.** Choose the one of the following two definitions that makes the correct distinction between routing versus forwarding.

1. Routing is the local action of moving arriving packets from a router's input link to the appropriate router output link, while forwarding is the global action of determining the source-destination paths taken by packets.
2. Forwarding is the local action of moving arriving packets from a router's input link to the appropriate router output link, while routing is the global action of determining the source-destination paths taken by packets.
3. Forwarding and routing are both local actions inside one router, and differ only in speed.
4. Routing is done by hosts and forwarding is done by links.
5. Forwarding determines the paths taken by packets, and routing builds the output links.

**Correct:** 2

**Solution:**
**Step:** Recall that forwarding is a local action, done inside one router for each arriving packet, and routing is a global action that decides the end-to-end paths.
**Step:** Option 2 states this correctly: forwarding moves a packet from an input link to the right output link, and routing determines the paths packets take from source to destination.
**Step:** Option 1 swaps the two definitions. The site's original question offers only options 1 and 2. Options 3, 4 and 5 are added here: they ignore the local-versus-global distinction or assign the jobs to the wrong devices.

---

:: id=packet-switching-02 kp=packet-switching d=2 section=packet-switching-sec2
? **From K&R Knowledge Check §1.3 Q2 (shortened to five options).** Which of the characteristics below are associated with the technique of **packet switching**?

1. Data may be queued before being transmitted due to other users' data that is also queueing for transmission.
2. Frequency Division Multiplexing (FDM) and Time Division Multiplexing (TDM) are two approaches for implementing this technique.
3. Resources are used on demand, not reserved in advance.
4. Reserves resources needed for a call from source to destination.
5. Congestion loss and variable end-to-end delays are possible with this technique.

**Correct:** 1, 3, 5

**Solution:**
**Step:** Recall that packet switching reserves nothing in advance: packets are sent into the network and compete for links as they go.
**Step:** Because resources are used on demand, packets may queue behind other users' packets (option 1), and congestion can cause loss and variable delay (option 5). Option 3 says that resources are used on demand.
**Step:** Options 2 and 4 describe circuit switching, which reserves resources for a call and implements them with FDM or TDM. The original question has seven options; the two it also marks correct (the Internet uses this technique, and the telephone network used the other) appear in other items here. The answer is options 1, 3 and 5.

---

:: id=packet-switching-03 kp=packet-switching d=1 section=packet-switching-sec1
? What do hosts do with an application message before sending it into a packet-switched network?

1. Divide it into chunks and put each chunk in a packet.
2. Reserve a circuit for it.
3. Send it as a single block no matter how large.
4. Turn it into a forwarding table.
5. Give it to the router to divide up.

**Correct:** 1

**Solution:**
**Step:** Recall how packet switching starts. The end hosts take application-level messages and divide them into chunks of data.
**Step:** Each chunk is put inside a packet and sent into the network, and the packets are forwarded along a path from source to destination.
**Step:** Option 2 is circuit switching. Option 3 skips chunking, option 4 confuses messages with tables, and option 5 gives the job to the wrong place.

---

:: id=packet-switching-04 kp=packet-switching d=1 section=packet-switching-sec1
? What does a router look at in an arriving packet to decide the output link?

1. The destination address.
2. The colour of the cable.
3. The name of the sender's ISP only.
4. The size of the buffer.
5. The number of packets queued.

**Correct:** 1

**Solution:**
**Step:** Recall how forwarding works. When a packet arrives, the router looks inside it for the destination address.
**Step:** It then looks that address up in its forwarding table, and sends the packet out on the output link that leads towards the destination.
**Step:** The other options are not what the table is keyed on, so they cannot decide the output link.

---

:: id=packet-switching-05 kp=packet-switching d=2 section=packet-switching-sec1
? Where do the contents of a router's forwarding table come from?

1. From routing algorithms, which compute the paths and so the per-router tables.
2. From each arriving packet, which carries the table.
3. From the host that sent the packet.
4. From the cable manufacturer.
5. They are typed in for each packet.

**Correct:** 1

**Solution:**
**Step:** Recall that routing is the global action of determining source-to-destination paths.
**Step:** Routing algorithms compute these paths, and in doing so they compute the local forwarding tables that each router needs to realise the end-to-end paths.
**Step:** Options 2 and 3 would put the table in the packet or the host, which is not how the core works. Options 4 and 5 are not sources of tables.

---

:: id=packet-switching-06 kp=packet-switching d=2 section=packet-switching-sec2
? What does **store-and-forward** mean for a packet switch?

1. The switch must receive the entire packet before it starts transmitting it on the next link.
2. The switch stores the packet permanently for later.
3. The switch forwards each bit the moment it arrives.
4. The switch stores only packet headers.
5. The switch forwards packets in the order of their sizes.

**Correct:** 1

**Solution:**
**Step:** Recall that the bits of a packet arrive over a link and are gathered at the receiving end.
**Step:** Only when the complete packet has been received can the router forward it on to the next hop. This is store-and-forward.
**Step:** Option 2 is storage without forwarding, option 3 is the opposite of storing, and options 4 and 5 describe things store-and-forward does not say.

---

:: id=packet-switching-07 kp=packet-switching d=2 section=packet-switching-sec2
? When does a packet queue form at a router's output link?

1. When the arrival rate of bits exceeds the output link's transmission rate for some period of time.
2. Whenever any packet arrives.
3. Only when the router is turned off.
4. Only when the output link is faster than the input link.
5. Never, because routers send instantly.

**Correct:** 1

**Solution:**
**Step:** Recall that queueing happens whenever work arrives faster than a service facility can serve it.
**Step:** At a router, the work is the arriving bits and the service is the output link's transmission rate. If arrivals exceed the rate for a while, a queue builds.
**Step:** Option 2 is too broad, since one packet arriving at an idle link does not wait. Option 4 reverses the condition, and options 3 and 5 are false.

---

:: id=packet-switching-08 kp=packet-switching d=2 section=packet-switching-sec1
? Which of these statements are true?

1. Forwarding is a local action in one router.
2. Routing is a global action that determines end-to-end paths.
3. Every router has its own forwarding table.
4. Forwarding tables are identical in all routers.
5. Routing decides which output link each individual packet uses in a router, one at a time.

**Correct:** 1, 2, 3

**Solution:**
**Step:** Recall the two functions in the core. Forwarding is local and uses a table, while routing is global and computes paths.
**Step:** Options 1, 2 and 3 repeat exactly those facts: there is a forwarding table in each of the millions of routers.
**Step:** Option 4 is false, since each router needs the entries for its own output links. Option 5 describes forwarding, not routing. The answer is options 1, 2 and 3.

---

:: id=packet-switching-09 kp=packet-switching d=3 section=packet-switching-sec2
? A router's input links total 300 Mbps of arriving traffic during a burst, and its only output link is 100 Mbps. What is the most likely outcome if the burst continues for a long time?

1. The queue at the output grows until the buffer is full, and then packets are dropped.
2. The input links slow down by themselves with no packets lost.
3. The router sends at 300 Mbps.
4. The output link becomes faster over time.
5. Packets are delivered more quickly because there are more of them.

**Correct:** 1

**Solution:**
**Step:** Compare the arrival and departure rates. 300 Mbps arrive, and at most 100 Mbps can be sent.
**Step:** The difference of 200 Mbps accumulates in the output queue, so the queue grows and queueing delay increases.
**Step:** Router memory is finite, so a long burst fills the buffer, and further arriving packets are dropped.
**Step:** Option 2 and option 3 ignore the limit of the output link. Option 4 is unrelated and option 5 reverses the effect of load on delay.

---

:: id=packet-switching-10 kp=packet-switching d=3 section=packet-switching-sec2
? A company's servers connect to its router at 1 Gbps, and the router's link to the Internet is 100 Mbps. During nightly backups many servers send at once, and users complain of delays and lost data. What is the most likely cause?

1. A queue forms at the router's output to the Internet because arrivals exceed 100 Mbps, causing delay and loss.
2. The 1 Gbps links are broken.
3. The servers have no forwarding tables.
4. Packets cannot be routed to the Internet at night.
5. The router uses circuit switching.

**Correct:** 1

**Solution:**
**Step:** Look for the bottleneck. Traffic comes in over fast 1 Gbps links, but the only way out is a 100 Mbps link.
**Step:** When many servers send at the same time, the arrival rate at the router can exceed 100 Mbps. The extra packets wait in the output queue, which causes delay.
**Step:** When the buffer fills, packets are dropped, which explains the lost data.
**Step:** Option 2 is not supported by anything described. Option 3 mixes up hosts and routers. Option 4 and option 5 are not features of a packet-switched router.

---

:: id=packet-switching-11 kp=packet-switching d=3 section=packet-switching-sec1
? A road closure forces a driver to change the whole planned route from city A to city B. Which function does this correspond to in a network?

1. Routing, because the end-to-end path changes.
2. Forwarding, because a single exit is chosen.
3. Queueing, because there is a jam.
4. Store-and-forward, because the driver stops.
5. Circuit switching, because a lane is reserved.

**Correct:** 1

**Solution:**
**Step:** Decide whether the change is local or global. The driver changes the overall path from the origin to the destination.
**Step:** A change in the end-to-end path is a global decision, which is routing. A network that finds a failed link recomputes paths in the same way.
**Step:** Forwarding is the local choice of an exit at one interchange, so option 2 describes the wrong scope.
**Step:** Options 3, 4 and 5 name other mechanisms that the scenario does not describe.

---

:: id=packet-switching-12 kp=packet-switching d=3 section=packet-switching-sec2
? A router receives a large packet over a slow link. When can it begin sending that packet out on the next link?

1. Only after the whole packet has been received.
2. As soon as the first bit arrives.
3. After the next packet arrives.
4. Never, until the destination replies.
5. After half of the packet has arrived.

**Correct:** 1

**Solution:**
**Step:** Recall the store-and-forward rule. The router gathers the bits of the packet as they arrive.
**Step:** It can forward the packet only once it has received the complete packet.
**Step:** So it cannot start with the first bit or the middle, which rules out options 2 and 5.
**Step:** It also does not wait for another packet or for the destination, which rules out options 3 and 4.

---

:: id=packet-switching-13 kp=packet-switching d=3 section=packet-switching-sec2
? Which of these are consequences of a router's memory being finite?

1. A long queue can fill the buffer.
2. An arriving packet may find no space and be dropped.
3. Packet loss can occur even though no link is broken.
4. Packets can never be delayed.
5. The router stops forwarding forever.

**Correct:** 1, 2, 3

**Solution:**
**Step:** Recall that queued packets are stored in router memory, and there is only so much of it.
**Step:** If the queue grows long enough, the memory is exhausted. An arriving packet then finds nowhere to be stored and is dropped, even though every link is working.
**Step:** Option 4 is false: queueing exists precisely because packets are delayed.
**Step:** Option 5 is false: a full buffer only drops arrivals, it does not stop the router. The answer is options 1, 2 and 3.

---

:: id=packet-switching-14 kp=packet-switching d=4 section=packet-switching-sec2
? Router R has an input link of 10 Mbps and an output link of 100 Mbps. Router S has an input link of 100 Mbps and an output link of 10 Mbps. Under heavy traffic, which statement is correct?

1. A queue is likely to form at S's output, but not at R's output, because R's output is faster than its input.
2. A queue is likely at R's output, because the output is faster.
3. Queues form at both, because both have an input and an output.
4. Queues form at neither, because rates do not matter.
5. Queues form at R's input and S's input.

**Correct:** 1

**Solution:**
**Step:** Apply the rule: a queue forms at an output link when arrivals exceed that link's rate.
**Step:** At R, at most 10 Mbps can arrive and the output can send 100 Mbps, so arrivals never exceed the service rate and packets are sent straight on.
**Step:** At S, up to 100 Mbps can arrive and the output sends only 10 Mbps, so arrivals can exceed the rate and a queue builds at S's output.
**Step:** Options 2 and 5 put the queue in the wrong place, option 3 ignores the rates, and option 4 contradicts the rule.

---

:: id=packet-switching-15 kp=packet-switching d=4 section=packet-switching-sec2
? A user measures the time for packets to travel to a server, and finds it varies a lot from one moment to the next, even though the path is the same. What is the most likely explanation?

1. Queueing delay at routers on the path changes with the traffic at each moment.
2. The forwarding tables change with every packet.
3. The packets are circuit-switched.
4. The path has a different number of hosts each time.
5. Bits travel at random speeds in fibre.

**Correct:** 1

**Solution:**
**Step:** Note what stays fixed: the path is the same, so the links and routers are the same.
**Step:** What changes is how many other packets are waiting at each router at that moment. A packet may arrive at an empty queue, or behind many packets, so its waiting time varies.
**Step:** That variable waiting time is the queueing delay, which is why end-to-end delays are variable in packet switching.
**Step:** Option 2 is not what happens per packet, option 3 would remove the variation, and options 4 and 5 make up causes.

---

:: id=packet-switching-16 kp=packet-switching d=4 section=packet-switching-sec2
? Which actions would reduce packet loss at a congested router output?

1. Replacing the output link with a faster link.
2. Senders slowing down when they detect congestion.
3. Sending less traffic through that router.
4. Making the input links faster.
5. Deleting the forwarding table.

**Correct:** 1, 2, 3

**Solution:**
**Step:** Loss happens because the queue fills when arrivals exceed the output rate for too long. To reduce it, either raise the output rate or lower the arrival rate.
**Step:** A faster output link drains the queue faster. If senders slow down, as TCP does when it detects congestion, or less traffic is routed through the router, arrivals fall.
**Step:** Faster input links (option 4) would allow even more traffic to arrive, which makes it worse.
**Step:** Deleting the forwarding table (option 5) would stop forwarding altogether. The answer is options 1, 2 and 3.

---

:: id=packet-switching-17 kp=packet-switching d=4 section=packet-switching-sec1
? Which pair correctly maps the road-trip analogy onto the network?

1. Choosing the route from San Jose to Northampton is routing; taking the right exit at an interchange is forwarding.
2. Choosing the route is forwarding; taking an exit is routing.
3. Both are forwarding, because both involve roads.
4. Both are routing, because both involve choices.
5. Neither has an analogue in networks.

**Correct:** 1

**Solution:**
**Step:** Identify the scope of each action in the trip. The overall route from the origin to the destination is global.
**Step:** The choice at one interchange, moving from the input road to an output road using the destination as a guide, is local.
**Step:** Global is routing, and local is forwarding, so option 1 is correct.
**Step:** Options 2, 3 and 4 swap or merge the two, and option 5 is false: the analogy was chosen to show the difference.

---

:: id=packet-switching-18 kp=packet-switching d=5 section=packet-switching-sec2
? Hosts A and B each send to R1 over 100 Mbps links, and R1 sends to R2 over a 1.5 Mbps link. Initially only A is sending, at 1 Mbps. Then B starts sending at 1 Mbps too. What happens?

1. Before B starts there is no sustained queue; after B starts, arrivals (2 Mbps) exceed 1.5 Mbps, so a queue builds and eventually packets are dropped.
2. Nothing changes, because the access links are fast.
3. A queue builds even before B starts, because the input is 100 Mbps.
4. After B starts, the output link speeds up to 2 Mbps.
5. After B starts, R1 uses circuit switching.

**Correct:** 1

**Solution:**
**Step:** Compare arrivals with the output rate, which is what matters for queueing. The output link sends at 1.5 Mbps.
**Step:** With only A sending at 1 Mbps, arrivals (1 Mbps) are below 1.5 Mbps, so packets wait only briefly and no sustained queue builds up. The 100 Mbps access link rate is the capacity of the input link, not the rate A actually sends.
**Step:** When B also sends at 1 Mbps, arrivals become 2 Mbps, which is above 1.5 Mbps. The excess of 0.5 Mbps accumulates in the output queue.
**Step:** The buffer is finite, so if this continues, it fills and arriving packets are dropped.
**Step:** Option 2 ignores the output rate, option 3 confuses link capacity with sending rate, and options 4 and 5 describe changes that do not occur.

---

:: id=packet-switching-19 kp=packet-switching d=5 section=packet-switching-sec2
? A student summarises packet switching. Which statements in the summary are correct?

1. Packets from different users share links without any reservation.
2. A router forwards a packet only after receiving all its bits.
3. Packets can be delayed in queues and lost when buffers overflow.
4. Packet switching guarantees that no packet is ever lost.
5. Each packet follows a reserved path set up before it is sent.

**Correct:** 1, 2, 3

**Solution:**
**Step:** Test each statement against the definition. Packet switching reserves nothing, and packets from different users share the same links.
**Step:** Store-and-forward means that a router forwards a packet only once it has fully received it, so option 2 is true.
**Step:** Queues and finite buffers mean delay and loss are possible, so option 3 is true.
**Step:** Option 4 contradicts option 3, because loss is possible when buffers overflow.
**Step:** Option 5 describes circuit switching, where resources are reserved before the call. So the correct statements are options 1, 2 and 3.

---

:: id=packet-switching-20 kp=packet-switching d=5 section=packet-switching-sec1
? A router has no forwarding-table entry for the destination address of an arriving packet. Which statements correctly describe the situation in terms of forwarding and routing?

1. Forwarding cannot pick an output link from the table for this packet.
2. Filling in a correct entry is the job of routing, which computes paths and forwarding tables.
3. Forwarding is the local lookup, so the missing entry is a problem with the table's contents, not with the router's links.
4. The packet will be routed by the packet itself.
5. Routing happens at the same time scale as forwarding, one lookup per packet.

**Correct:** 1, 2, 3

**Solution:**
**Step:** Recall that forwarding uses the table: it reads the destination address and looks it up.
**Step:** With no entry, the lookup cannot choose an output link, so forwarding fails for that packet (option 1).
**Step:** The table's contents are produced by routing, the global computation of paths, so fixing the gap is routing's job (option 2). The missing entry says nothing about whether the links work (option 3).
**Step:** Option 4 gives the packet a job it does not have. Option 5 is false, because routing computes paths for the network as a whole, while forwarding happens per packet.
**Step:** So the correct statements are options 1, 2 and 3.

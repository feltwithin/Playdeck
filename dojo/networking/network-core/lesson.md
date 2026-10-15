---
topic: network-core
title: The Network Core
order: 30
kps:
  - key: packet-switching
    title: Packet switching, forwarding and routing, queueing and loss
    prerequisites: [internet-components]
  - key: circuit-switching
    title: Circuit switching and statistical multiplexing
    prerequisites: [packet-switching]
  - key: internet-structure
    title: The Internet as a network of networks
    prerequisites: [packet-switching, access-networks]
---

# Lesson: full
:: id=network-core-lesson minutes=22 title="The network core"

## Forwarding and routing
:: role=tutorial kp=packet-switching

The **network core** is the set of routers, joined by links, that sits between the access networks. Its operation rests on **packet switching**. Hosts at the edge take an application message, divide it into chunks, put each chunk in a packet and send the packets into the network. Each packet is passed from router to router along a path from the source to the destination.

A router does two different jobs. **Forwarding** (also called switching) is a **local** action. When a packet arrives on an input link, the router reads the destination address in the packet, looks it up in its **forwarding table**, and sends the packet out on the output link that leads towards that destination. Every router in the Internet has its own forwarding table.

**Routing** is a **global** action. It determines the whole path a packet takes from source to destination. Routing algorithms compute these paths, and in doing so they compute the forwarding tables that each router uses.

A road trip is a good analogy. Choosing the overall route from San Jose to Northampton is routing. Choosing which exit to take at each interchange, using the sign for your destination, is forwarding.

---

## Example: one packet crosses three routers
:: role=example kp=packet-switching id=packet-switching-sec1

A packet addressed to host Z leaves host A. It passes routers R1, R2 and R3 and then reaches Z. Each router has a forwarding table that maps destination addresses to output links.

**At R1.** The packet arrives on R1's link from A. R1 looks at the destination address (Z) in the packet, finds Z in its forwarding table, and sends the packet out on the output link towards R2. This is forwarding: a local decision using one table lookup.

**At R2 and R3.** The same thing happens at R2 and R3, each using its own table. None of them knows the whole path. Each only knows which output link to use for Z.

**Where the tables came from.** Nobody typed these entries by hand for each packet. A routing algorithm worked out the paths between sources and destinations across the whole network and filled in the tables. That is routing: a global computation that determines the end-to-end path.

**Result.** Routing determines the path (A, R1, R2, R3, Z). Forwarding is what each router does, hop by hop, to follow it.

---

:: role=check kp=packet-switching id=packet-switching-check-1a
? Which statement correctly distinguishes forwarding from routing?

1. Forwarding moves an arriving packet to the right output link of one router; routing determines the paths packets take from source to destination.
2. Forwarding determines the paths from source to destination; routing moves packets inside one router.
3. They are two names for the same action.
4. Forwarding is done only by hosts; routing is done only by links.
5. Routing looks up the forwarding table for each packet; forwarding builds the table.

**Correct:** 1

**Solution:**
**Step:** Recall that forwarding is the local action and routing is the global action.
**Step:** Forwarding is moving a packet from a router's input link to the appropriate output link, using the forwarding table. Routing is determining the source-to-destination paths, which in turn fill the forwarding tables.
**Step:** Option 2 and option 5 swap the two jobs. Option 3 ignores the local-versus-global difference, and option 4 assigns the jobs to devices that do not do them.

---

:: role=check kp=packet-switching id=packet-switching-check-1b
? In the road-trip analogy, which action corresponds to forwarding?

1. Taking the correct exit at an interchange.
2. Choosing in advance the whole route from city to city.
3. Printing the map.
4. Paying a toll.
5. Filling the fuel tank.

**Correct:** 1

**Solution:**
**Step:** Recall the analogy. The overall route chosen from the starting city to the destination is the global choice, which is routing.
**Step:** At each interchange the driver moves from an input road to an output road. That local step is forwarding.
**Step:** Option 2 is routing. Options 3, 4 and 5 are not part of the analogy.

---

## Store-and-forward, queueing and loss
:: role=tutorial kp=packet-switching

A link with transmission rate R pushes a packet of L bits onto the wire in L / R seconds. A router cannot forward a packet until it has received the **whole** packet. The bits arriving over a link are gathered up until the full packet is there, and only then is it sent on to the next hop. This is **store-and-forward**.

Now suppose a router receives from two links, each at 100 Mbps, and sends on one output link of only 1.5 Mbps. If packets arrive faster than the output link can transmit them, the extra packets wait in a **queue** (a buffer) at the router's output. Queueing happens whenever work arrives faster than a service facility can serve it, as at a supermarket checkout. Packets in a queue experience **queueing delay**.

Memory in a router is finite. If the queue grows until the buffer is full, an arriving packet finds no space and is **dropped**, or lost. Delay and loss are the price of packet switching, and they are a major source of headaches for network protocols.

---

## Example: two hosts share a slow link
:: role=example kp=packet-switching id=packet-switching-sec2

Hosts A and B are each connected to router R1 by a 100 Mbps link. R1 connects to R2 by a 1.5 Mbps link. A and B both send at their full rate for a while.

**Arriving rate.** Up to 100 Mbps arrive from A and up to 100 Mbps from B, so up to 200 Mbps could arrive at R1 in total.

**Departure rate.** R1 can send onto the R1-R2 link at only 1.5 Mbps. So the arrival rate is far above what the output link can transmit.

**What happens.** The excess packets wait in the queue at R1's output, so each new packet waits behind the ones before it. This is queueing delay. R1 also uses store-and-forward: it waits for each packet to be fully received before sending it on.

**When memory fills.** If the overload lasts, R1's buffer fills up. New arrivals then find no space and are dropped. These are the lost packets.

**Result.** The slow output link is the bottleneck. The queue forms at the output, not at the input links, and delay and loss follow from arrivals exceeding the output rate.

---

:: role=check kp=packet-switching id=packet-switching-check-2a
? In the example, where does the queue build up, and why?

1. At R1's output towards R2, because packets arrive faster than the 1.5 Mbps link can send them.
2. At hosts A and B, because 100 Mbps is slow.
3. At R2's input, because R2 reads packets slowly.
4. Nowhere, because routers have infinite memory.
5. At R1's input links, because they are shared.

**Correct:** 1

**Solution:**
**Step:** Recall when queues form: whenever the arrival rate to an output link exceeds that link's transmission rate for some time.
**Step:** The arrivals into R1 can reach 200 Mbps, while the output link can transmit only 1.5 Mbps. So packets wait to be sent on that output link.
**Step:** Option 2 and option 5 put the queue before the bottleneck. Option 3 puts it on the wrong side. Option 4 is false, since router memory is finite.

---

:: role=check kp=packet-switching id=packet-switching-check-2b
? What happens to a packet that arrives when R1's buffer is completely full?

1. It is dropped (lost).
2. It is forwarded immediately, jumping the queue.
3. It waits at the sender host forever.
4. It is stored in R2's memory.
5. It is turned into a circuit.

**Correct:** 1

**Solution:**
**Step:** Recall that a router's memory for queued packets is limited.
**Step:** When the queue has grown until that memory is used up, an arriving packet finds no space to be stored.
**Step:** In that case the packet is dropped or lost at that router. The other options describe things that routers do not do.

---

## Circuit switching
:: role=tutorial kp=circuit-switching

Before packet switching, telephone networks used **circuit switching**. A circuit-switched network has the notion of a **call**. Before the call starts, the network allocates **all the resources** the call needs along its path, from source to destination. Those circuits are dedicated to that call, like a wire from source to destination.

So there is no queueing, no loss, and no delay other than propagation, because the capacity is reserved for the call. The catch is that the reserved capacity is wasted whenever the call is idle: no other call can use it.

Circuit switching is implemented in one of two ways. **Frequency division multiplexing (FDM)** divides the spectrum into narrow frequency bands, and each call gets one band, which it uses continuously. **Time division multiplexing (TDM)** divides time into slots, and each call gets a periodic set of slots, in which it can send at the higher rate of the whole band.

---

## Example: a call on a network with four circuits per link
:: role=example kp=circuit-switching id=circuit-switching-sec1

Three links join four switches in a row: link 1 (S1-S2), link 2 (S2-S3), link 3 (S3-S4). Each link has 4 circuits. Call X runs from S1 to S4.

**Setup.** Before X starts, the network reserves one circuit on link 1, one on link 2 and one on link 3. That is 3 circuits for one call.

**During the call.** Those 3 circuits belong to X alone. Even if X goes quiet while its users think, no other call can use them. They are idle but still reserved.

**Capacity left.** Each link has 4 circuits, so each link still has 3 free. Three more calls from S1 to S4 could still be set up, but the fifth call from S1 to S4 would be blocked.

**Result.** Call X sees no queueing and no loss, but it ties up 3 circuits for its whole duration. This is the benefit and the cost of reservation.

---

:: role=check kp=circuit-switching id=circuit-switching-check-1a
? Call X is silent for 20 seconds. What happens to the circuits it holds?

1. They stay reserved for X and cannot be used by any other call.
2. They are released immediately to other calls.
3. They are converted into packets.
4. They are shared equally by X and its neighbours.
5. The call is dropped.

**Correct:** 1

**Solution:**
**Step:** Recall that in circuit switching, the resources are allocated before the call starts and dedicated to that call.
**Step:** The circuits stay reserved for the whole call, whether or not X is sending data.
**Step:** So the idle capacity is wasted and cannot be used by others. Option 2 describes packet-switching behaviour. Options 3, 4 and 5 do not follow from circuit switching.

---

:: role=check kp=circuit-switching id=circuit-switching-check-1b
? A call is set up on a circuit-switched path. Which of these can it avoid, compared with packet switching?

1. Queueing delay and loss inside the network.
2. Propagation delay.
3. The need to reserve resources.
4. Any inefficiency in the use of link capacity.
5. The need for links.

**Correct:** 1

**Solution:**
**Step:** Recall that circuit switching reserves capacity for the call, so the call does not wait behind other users' data.
**Step:** That means no queueing and no loss inside the network. Propagation delay remains, because bits still take time to travel.
**Step:** Option 3 is the opposite of what circuit switching does, and option 4 is false because idle reserved capacity is wasted. Option 5 is false because circuits are made of link capacity.

---

## Sharing a link: statistical multiplexing
:: role=tutorial kp=circuit-switching

Compare the two approaches on one numerical case. A 1 Gbps link is shared by users. Each user, when active, sends at 100 Mbps, but a user is active only 10% of the time and idle 90%.

With circuit switching, each user needs 100 Mbps reserved, so the link supports at most 1 Gbps / 100 Mbps = **10 users**, whether they are active or not.

With packet switching, 10 simultaneously active users still just fit. Queues start to grow only when more than 10 users are active at the same moment. With 35 users the probability of that is about 0.0004, which is less than four hundredths of one percent. So packet switching lets 35 users in, not just 10, with only a tiny chance of delay or loss. This gain is called the **statistical multiplexing gain**.

Packet switching is great for **bursty** data, where a source only occasionally has data to send. There is no call setup and no reservation. Its price is possible congestion, delay and loss, which protocols such as TCP react to by slowing the sender.

---

## Example: the same link, two designs
:: role=example kp=circuit-switching id=circuit-switching-sec2

A 1 Gbps link serves a neighbourhood. Each user needs 100 Mbps when active and is active 10% of the time. The provider compares two designs.

**Circuit-switched design.** Each user gets a reserved 100 Mbps. 1000 / 100 = 10 users fit. An 11th user is refused (blocked), even though most users are idle at any instant.

**Packet-switched design.** No capacity is reserved. With 10 or fewer active users, all of them get their full 100 Mbps. With 35 users admitted, more than 10 are active at once for only about 0.04% of the time.

**Compare.** Packet switching serves 35 users on the same link, 3.5 times as many. In exchange, in that rare 0.04% of the time the queue grows and some packets may be delayed or dropped.

**Result.** Because the data is bursty, the statistical multiplexing gain is large. If the users were active all the time, the gain would disappear.

---

:: role=check kp=circuit-switching id=circuit-switching-check-2a
? In the example, why can packet switching admit 35 users while circuit switching admits only 10?

1. Users are active only 10% of the time, so more than 10 are rarely active at the same moment.
2. Packet switching makes the link faster than 1 Gbps.
3. Packet switching reserves more capacity.
4. Circuit switching cannot use the link at all.
5. Packet switching removes all queueing.

**Correct:** 1

**Solution:**
**Step:** Circuit switching reserves 100 Mbps per user, so a 1 Gbps link supports 10 users, busy or idle.
**Step:** Packet switching reserves nothing. Since each user is active only 10% of the time, the chance that more than 10 of 35 are active together is tiny (about 0.0004).
**Step:** Option 2 and option 3 change the link or the reservation, which is not what happens. Option 4 is false, and option 5 is false: queues do form, just rarely.

---

:: role=check kp=circuit-switching id=circuit-switching-check-2b
? If every user were active all the time, what would happen to the packet-switching advantage?

1. It would disappear, because the demand would exceed the link rate for admitted users beyond 10.
2. It would grow, because more packets means more multiplexing.
3. It would stay exactly the same.
4. Circuit switching would become worse than packet switching.
5. Packet switching would stop using queues.

**Correct:** 1

**Solution:**
**Step:** The gain comes from users being idle most of the time, so their active periods rarely overlap.
**Step:** If all users are active all the time, 11 or more users together ask for more than the link's 1 Gbps. The queue would grow without end, and the overload would delay and drop packets.
**Step:** So the number that can be served well is about 10, the same as circuit switching. Options 2 and 3 ignore this, and options 4 and 5 are not what happens.

---

## Why a network of networks?
:: role=tutorial kp=internet-structure

Millions of access ISPs must reach each other. One idea is to connect every access ISP directly to every other, but that needs about **N squared** links for N ISPs, which does not scale when N is in the millions.

A second idea is a single **global transit ISP**, a backbone to which every access ISP connects, so one access ISP reaches another through it. That was how it began. But if this is a viable business, competitors appear, and the competing backbones must also be interconnected.

When two networks connect directly to exchange traffic, they **peer**. The places where several networks meet to peer are **Internet exchange points (IXPs)**, also called peering points.

---

## Example: from a full mesh to a hierarchy
:: role=example kp=internet-structure id=internet-structure-sec1

A country has 1,000 access ISPs. Three designs are proposed.

**Full mesh.** Every ISP links to every other. That is roughly 1,000 x 999 / 2 = about 500,000 links, each to be built and managed. The count grows as N squared, so doubling N roughly quadruples the links.

**One global transit ISP.** Each of the 1,000 access ISPs links once to the backbone. That is 1,000 links, which scales linearly. Any access ISP reaches any other through the backbone.

**Competition.** Two rival backbones appear. Access ISPs choose between them, so the two backbones must be interconnected, or an ISP on one could not reach an ISP on the other. They peer, possibly at an exchange point.

**Result.** Moving from a mesh to a backbone drops the link count from about N squared to about N, and competing backbones keep the system connected by peering.

---

:: role=check kp=internet-structure id=internet-structure-check-1a
? Why does connecting every access ISP directly to every other access ISP not scale?

1. The number of links grows as N squared, which is huge when N is in the millions.
2. It is too slow, since links have no capacity.
3. Access ISPs cannot be connected directly by any link.
4. It would need only N links, which is too few.
5. It would be illegal in every country.

**Correct:** 1

**Solution:**
**Step:** With N ISPs, each ISP would need a link to each of the other N - 1, so about N times (N - 1) / 2 links in total.
**Step:** That grows as N squared. For N in the millions, the number of links would be astronomically large.
**Step:** Option 4 gets the formula wrong, and options 2, 3 and 5 invent reasons that have nothing to do with the number of links.

---

:: role=check kp=internet-structure id=internet-structure-check-1b
? What does it mean for two networks to **peer**?

1. They are directly interconnected to exchange traffic.
2. One buys all of the other's hardware.
3. They merge into a single owner.
4. They share the same IP addresses.
5. One acts as a host for the other.

**Correct:** 1

**Solution:**
**Step:** Recall the definition. A network peers with another when the two are directly interconnected.
**Step:** The locations where several networks meet to peer are Internet exchange points, also called peering points.
**Step:** Options 2 and 3 describe a change of ownership, which peering does not involve. Options 4 and 5 are not part of the definition.

---

## The structure of today's Internet
:: role=tutorial kp=internet-structure

Today's Internet looks like this. At the centre is a small number of large, well-connected networks called **tier-1 ISPs** (for example Level 3, Sprint, AT&T, NTT), with national and international coverage. They peer with each other. Closer to the edge are **regional networks** that interconnect, peer with each other and connect to tier-1 providers. At the very edge are the **access networks**.

**Content provider networks** such as Google, Microsoft, Amazon and Akamai run their own global networks, bringing their services and content close to the end users. They connect to access and regional ISPs, and sometimes bypass the tier-1 and regional ISPs.

A tier-1 network is made of **points of presence (PoPs)**: collections of routers where customer networks, other PoPs of the same provider and peer networks connect.

---

## Example: where does a video request go?
:: role=example kp=internet-structure id=internet-structure-sec2

Lena, on a university network, watches a video served from a content provider's own global network.

**At the edge.** Lena's laptop is in the university's access network, which connects to a regional network.

**Via the content provider.** The content provider has placed servers close to users and connects directly to the regional network at an exchange point. The video request and the stream travel through that direct connection.

**What is skipped.** The traffic does not need to climb through a tier-1 ISP. This is the "bypass" that content provider networks use, which shortens the path and avoids paying a middle network.

**Result.** The Internet is a network of networks of many types: access, regional, tier-1 and content provider networks, joined by peering and by customer-provider links.

---

:: role=check kp=internet-structure id=internet-structure-check-2a
? Which statements are true of today's Internet?

1. Tier-1 ISPs sit at the centre, with national and international coverage.
2. Regional networks interconnect and connect to tier-1 providers.
3. Content provider networks may bypass tier-1 and regional ISPs.
4. There is one global transit ISP that all access ISPs buy from.
5. Every pair of access ISPs is joined by a direct link.

**Correct:** 1, 2, 3

**Solution:**
**Step:** Recall the structure. A small number of tier-1 ISPs sit at the centre, regional networks sit closer to the edge, and access networks sit at the edge.
**Step:** Content provider networks, such as Google's, run their own private networks to bring content close to users, and they can bypass the tier-1 and regional ISPs.
**Step:** Option 4 describes the early single-backbone model, and option 5 is the full mesh that does not scale. So the answer is options 1, 2 and 3.

---

:: role=check kp=internet-structure id=internet-structure-check-2b
? What is a point of presence (PoP)?

1. A collection of routers in a provider's network where customers, other PoPs and peers connect.
2. A single host that stores web pages.
3. A protocol for peering.
4. A type of access link.
5. A person who runs the network.

**Correct:** 1

**Solution:**
**Step:** Recall that a tier-1 ISP's map shows nodes joined by links across the country and abroad.
**Step:** Each such node is a collection of routers that together form a point of presence. Links connect the PoP to customer networks, to other PoPs and to peering networks.
**Step:** Options 2 to 5 name things that are not a collection of routers.

---

# Lesson: recap
:: id=network-core-recap minutes=5 title="The network core: recap"

## Packet switching
:: role=tutorial kp=packet-switching

The core is routers and links using **packet switching**. **Forwarding** is local: a router uses its forwarding table to send an arriving packet to the right output link. **Routing** is global: it determines the paths and computes the forwarding tables. A router is **store-and-forward**: it receives the whole packet before sending it on. When packets arrive faster than the output link can send, they queue; when the buffer is full they are dropped.

---

## Example: the slow bottleneck
:: role=example kp=packet-switching

Two 100 Mbps links feed a router with a 1.5 Mbps output. The queue forms at the output, delay grows, and packets are lost when memory runs out.

---

## Circuit switching
:: role=tutorial kp=circuit-switching

**Circuit switching** reserves resources for a call along its path (using FDM or TDM), so there is no queueing or loss, but idle capacity is wasted. **Packet switching** reserves nothing, so it is efficient for bursty data (statistical multiplexing gain), at the price of possible delay and loss.

---

## Example: 10 versus 35 users
:: role=example kp=circuit-switching

A 1 Gbps link with 100 Mbps users supports 10 users by circuit switching. With users active 10% of the time, packet switching supports 35, with queues forming rarely.

---

## Network of networks
:: role=tutorial kp=internet-structure

The Internet is a **network of networks**. Access ISPs connect to regional networks and tier-1 ISPs, which peer with each other, often at exchange points. Content providers run their own networks close to users. A full mesh would need about N squared links, so a hierarchy is used.

---

## Example: counting links
:: role=example kp=internet-structure

1,000 ISPs in a full mesh need about 500,000 links. Each connected to one backbone needs 1,000.

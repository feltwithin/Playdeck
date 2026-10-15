:: id=packet-switching-origins-01 kp=packet-switching-origins d=1 section=packet-switching-origins-sec1
? What does it mean to say that computer traffic is **bursty**?

1. It has periods of activity followed by periods of inactivity.
2. It is sent at a perfectly constant rate.
3. It is always encrypted.
4. It only travels over wireless links.
5. It never contains more than one packet.

**Correct:** 1

**Solution:**
**Step:** Think of a user at a terminal: they send a command, then read the result for a while, then send another. The traffic comes in bursts with quiet gaps.
**Step:** That is what bursty means, and it is the property that made packet switching attractive for computers.
**Step:** A constant rate is the property of voice, which suited circuit switching. The other options describe things that have nothing to do with the pattern of the traffic.

---

:: id=packet-switching-origins-02 kp=packet-switching-origins d=1 section=packet-switching-origins-sec1
? Which network was the dominant communication network in 1961, and what switching technique did it use?

1. The telephone network, using circuit switching.
2. The Web, using packet switching.
3. ARPANET, using circuit switching.
4. Ethernet, using frames.
5. Cellular data, using packet radio.

**Correct:** 1

**Solution:**
**Step:** Recall the starting point of the lecture: in 1961 the world's dominant network was the telephone network.
**Step:** It used circuit switching to carry information from sender to receiver, which fits voice because voice is generated and sent at a constant rate.
**Step:** ARPANET was only planned in 1967, and the Web came in the 1990s, so they cannot be the 1961 network.

---

:: id=packet-switching-origins-03 kp=packet-switching-origins d=1 section=packet-switching-origins-sec2
? What was ARPANET?

1. The first packet-switched computer network, and the oldest direct ancestor of the Internet.
2. The first web browser.
3. A cellular network.
4. An encryption protocol.
5. A search engine.

**Correct:** 1

**Solution:**
**Step:** ARPA published a plan for ARPANET in 1967.
**Step:** It became the world's first packet-switched computer network, and the Internet descends directly from it.
**Step:** The browser, the search engine and cellular networks came much later or are unrelated.

---

:: id=packet-switching-origins-04 kp=packet-switching-origins d=1 section=packet-switching-origins-sec2
? What does **internetworking** mean in the lecture?

1. Building a network of networks, so that separate networks can be connected together.
2. Building a single larger network from scratch.
3. Sending email.
4. Copying a web page.
5. Installing a router in a home.

**Correct:** 1

**Solution:**
**Step:** In 1974 Cerf and Kahn published the principles of what they called internetting.
**Step:** The aim was to connect separate networks that already existed, such as ARPANET, a packet satellite network and a packet radio network.
**Step:** The result is a network of networks, which is the structure of today's Internet.

---

:: id=packet-switching-origins-05 kp=packet-switching-origins d=1 section=packet-switching-origins-sec2
? Which of these is one of the four principles of Cerf and Kahn's internetworking?

1. Best effort service.
2. Guaranteed delivery in every network.
3. A single owner for all networks.
4. Per-connection state in every router.
5. Changing the inside of every network.

**Correct:** 1

**Solution:**
**Step:** The four principles are minimalism and autonomy, best effort, stateless routing and decentralized control.
**Step:** Best effort is the second of them: the network may lose or delay packets, and it promises only to try.
**Step:** The other options are the opposite of the principles: guaranteed delivery, central ownership, per-connection state and internal changes.

---

:: id=packet-switching-origins-06 kp=packet-switching-origins d=2 section=packet-switching-origins-sec1
? Why did packet switching match computers better than circuit switching?

1. A circuit would sit idle during the quiet periods of bursty traffic, while packets let others use the link then.
2. Packets are always faster than circuits on any link.
3. Circuits cannot carry data.
4. Computers cannot send voice.
5. Packet switching removes the need for links.

**Correct:** 1

**Solution:**
**Step:** A circuit reserves capacity for the whole session. For a user who is active only a fraction of the time, that reserved capacity is wasted in the gaps.
**Step:** With packets, a user who is quiet sends nothing and uses no capacity, so the link is shared by whoever has data to send.
**Step:** Option 2 is not a claim made for packets, and option 3 is false because circuits do carry data.

---

:: id=packet-switching-origins-07 kp=packet-switching-origins d=2 section=packet-switching-origins-sec1
? Which statements about the early work on packet switching are correct?

1. Leonard Kleinrock used queueing theory to show that packet-switched networks handle bursty traffic well.
2. Paul Baran at RAND studied packet switching for military networks by 1964.
3. Researchers at the National Physical Laboratory in England also developed packet-switching ideas.
4. All three groups worked together from the start.
5. Packet switching was first invented for the World Wide Web.

**Correct:** 1, 2, 3

**Solution:**
**Step:** The lecture names three groups: Kleinrock (queueing theory, bursty traffic), Baran (military networks) and the National Physical Laboratory.
**Step:** Options 1, 2 and 3 describe these three contributions.
**Step:** The groups were unaware of each other's work, so option 4 is false, and the Web came about thirty years later, so option 5 is false.

---

:: id=packet-switching-origins-08 kp=packet-switching-origins d=2 section=packet-switching-origins-sec2
? What was the Network Control Protocol (NCP), completed in 1972?

1. The first host-to-host protocol, and a direct ancestor of TCP and IP.
2. The first email program.
3. A web browser.
4. A wireless standard.
5. A search protocol.

**Correct:** 1

**Solution:**
**Step:** In 1972, ARPANET had a protocol for two hosts to communicate with each other. It was called NCP.
**Step:** It is the direct ancestor of TCP and IP, which were standardised in the early 1980s.
**Step:** The first email program was written the same year by Ray Tomlinson, so option 2 is a different 1972 event.

---

:: id=packet-switching-origins-09 kp=packet-switching-origins d=3 section=packet-switching-origins-sec2
? In the early 1970s ALOHAnet, a packet satellite network, a packet radio network and ARPANET each worked on their own. Why did this lead to the work on internetworking?

1. The networks were separate and could not talk to each other, so an architecture to connect them was needed.
2. Every one of them had stopped working.
3. They all used the same technology, so merging them was trivial.
4. The telephone network had replaced them.
5. A law required all networks to be the same.

**Correct:** 1

**Solution:**
**Step:** Look at the situation: several packet networks, each built on its own technology, each standalone.
**Step:** A user on one network could not reach a host on another. The time was ripe for an architecture that connects networks together.
**Step:** That architecture was set out by Cerf and Kahn in 1974.
**Step:** The networks were working, and they were different, so options 2 and 3 are wrong. Telephone replacement and legal requirements are not part of the history.

---

:: id=packet-switching-origins-10 kp=packet-switching-origins d=3 section=packet-switching-origins-sec2
? Which internetworking principle is shown when a new kind of network joins the Internet without anyone changing the inside of the networks already connected?

1. Minimalism and autonomy.
2. Stateless routing.
3. Best effort service.
4. Decentralized control.
5. Circuit reservation.

**Correct:** 1

**Solution:**
**Step:** The key words are "without changing the inside of the networks already connected".
**Step:** Minimalism and autonomy means that networks can be interconnected with no internal changes, and each keeps its own technology.
**Step:** Stateless routing is about routers not keeping per-connection records. Best effort is about delivery promises. Decentralized control is about who manages the networks.
**Step:** A quick test for this principle is to ask whether any network had to be modified to join. If none had to, minimalism and autonomy is at work.

---

:: id=packet-switching-origins-11 kp=packet-switching-origins d=3 section=packet-switching-origins-sec2
? Which internetworking principle is shown by the fact that a router forwards each packet independently, with no record of the conversation it belongs to?

1. Stateless routing.
2. Minimalism and autonomy.
3. Best effort service.
4. Decentralized control.
5. Circuit switching.

**Correct:** 1

**Solution:**
**Step:** The key words are "forwards each packet independently" and "no record of the conversation".
**Step:** Having no per-connection record is what stateless means. The router needs only the address in the packet to decide where it goes.
**Step:** Best effort is about promises of delivery, and circuit switching is the opposite approach, because a circuit does keep state for each call.
**Step:** A quick test for this principle is to ask whether a router must remember anything about a conversation between packets. If not, the routing is stateless.

---

:: id=packet-switching-origins-12 kp=packet-switching-origins d=3 section=packet-switching-origins-sec2
? Why can the Internet's best-effort service still carry applications that need reliable delivery?

1. Reliability can be added at the end hosts, for example by a transport protocol that retransmits lost packets.
2. The routers secretly guarantee delivery.
3. Applications that need reliability cannot use the Internet.
4. Packets are never lost.
5. The network encrypts packets so they cannot be lost.

**Correct:** 1

**Solution:**
**Step:** Best effort means the network may lose or delay packets and promises nothing more.
**Step:** An application that needs reliability can get it from the hosts: the transport protocol at the end notices a loss and sends the data again.
**Step:** This keeps the network simple, which matches minimalism, and puts extra work at the edge only for the applications that need it.
**Step:** So the network stays simple and fast to build, and the cost of reliability is paid only by the applications that need it, which is the trade-off Cerf and Kahn chose.

---

:: id=packet-switching-origins-13 kp=packet-switching-origins d=3 section=packet-switching-origins-sec2
? Which pairs of event and year are correct?

1. First packet-switching plan for ARPANET published, 1967.
2. First host-to-host protocol (NCP) completed, 1972.
3. Cerf and Kahn's paper on internetworking, 1974.
4. Ethernet invented by Bob Metcalfe, 1976.
5. The Web invented at CERN, 1957.

**Correct:** 1, 2, 3, 4

**Solution:**
**Step:** Go through the dates given in the lecture: 1967 for the ARPANET plan, 1972 for NCP and the first email program, 1974 for the internetworking paper, and 1976 for Ethernet.
**Step:** Options 1 to 4 each match.
**Step:** The Web was invented at CERN in the early 1990s, not in 1957, so option 5 is wrong. Put the events in order to see how the pieces came together.
**Step:** A useful habit is to line the events up on a timeline: packets in the early 1960s, ARPANET in 1967, NCP in 1972, internetworking in 1974, Ethernet in 1976.

---

:: id=packet-switching-origins-14 kp=packet-switching-origins d=3 section=packet-switching-origins-sec1
? A telephone call needs a steady stream of voice samples. A programmer's terminal session sends a short command every minute. Which statement compares them correctly?

1. The call suits a reserved circuit, while the terminal session suits packets because its traffic is bursty.
2. The call suits packets, and the terminal session suits a reserved circuit.
3. Both suit a reserved circuit equally.
4. Neither can be carried by any network.
5. Both must be sent as one large packet.

**Correct:** 1

**Solution:**
**Step:** Voice is generated and sent at a constant rate, so the capacity reserved by a circuit is used all the time.
**Step:** The terminal session is active for a very small part of the time, so a reserved circuit would be idle almost always.
**Step:** Packets let the long quiet periods be used by other users, which is why packet switching suits the second case.
**Step:** In short, match the traffic pattern to the technique: constant rate to circuits, bursty to packets.

---

:: id=packet-switching-origins-15 kp=packet-switching-origins d=4 section=packet-switching-origins-sec1
? The telephone network was already more than 100 years old when ARPANET was planned. Which lesson from it carried into computer networking?

1. It had already met the problems of switching and routing, so those problems were old, even if the solutions changed.
2. It proved that packet switching was impossible.
3. It showed that computers never need networks.
4. It supplied the Web.
5. It was the first to use Wi-Fi.

**Correct:** 1

**Solution:**
**Step:** The lecture points out that the telephone network had to deal with issues like switching and routing, and gives a switch installed in Paris in 1879 as an example.
**Step:** Those problems are the same ones that computer networks face: how to move information from a source to a destination through intermediate nodes.
**Step:** What changed was the technique. Computers needed to share links among bursty users, which led to packet switching.
**Step:** The telephone network did not prove anything about packets, did not supply the Web, and had no Wi-Fi.

---

:: id=packet-switching-origins-16 kp=packet-switching-origins d=4 section=packet-switching-origins-sec2
? Packet radio, developed by DARPA in the 1970s, is described in the lecture as the ancestor of which modern technology?

1. Today's cellular data networks.
2. Fibre-to-the-home.
3. The telephone switch.
4. Wired Ethernet.
5. The Domain Name System.

**Correct:** 1

**Solution:**
**Step:** In the early to mid 1970s, DARPA built a packet satellite network and a packet radio network besides ARPANET.
**Step:** The packet radio network sent packets over radio links, which is the idea behind sending data over today's cellular networks.
**Step:** Ethernet was invented separately by Metcalfe in 1976, and DNS came in 1983.
**Step:** The 1970s networks show that packet switching was not tied to one kind of link, which is why an internetworking architecture was needed.

---

:: id=packet-switching-origins-17 kp=packet-switching-origins d=4 section=packet-switching-origins-sec2
? Decentralized control is one of the internetworking principles. What follows from it for the Internet?

1. Each network can be run by its own operator, and no single party controls the whole.
2. A single company approves every packet.
3. All networks must use the same hardware.
4. Routers cannot be changed.
5. Networks can connect only if they pay the same fee.

**Correct:** 1

**Solution:**
**Step:** Decentralized control means that nobody is in charge of the whole network of networks.
**Step:** Each network is managed by its own operator, which fits with the autonomy of each network in the first principle.
**Step:** This makes the Internet easy to extend, since a new network needs to follow the common protocols but needs nobody's approval of its inside.
**Step:** The other options propose the opposite: a single approver, forced hardware, frozen routers, or a fee.

---

:: id=packet-switching-origins-18 kp=packet-switching-origins d=4 section=packet-switching-origins-sec1
? A designer in 1965 says "give each user a circuit; it is simple". Which argument from the history answers this best?

1. Computer users are bursty, so reserved circuits are idle most of the time, while packets share the link.
2. Circuits are illegal.
3. Telephones are cheaper than computers.
4. Packets travel faster than light.
5. The Web needs circuits.

**Correct:** 1

**Solution:**
**Step:** The designer's idea works well for a constant stream, as in telephone calls, but computer users are active only for short periods.
**Step:** Kleinrock's queueing theory showed that packet-switched networks handle such bursty traffic well.
**Step:** In a packet network, the quiet periods of one user are used by others, so the same link supports more users.
**Step:** The other options are not arguments that the history makes.

---

:: id=packet-switching-origins-19 kp=packet-switching-origins d=4 section=packet-switching-origins-sec2
? By the end of the 1970s, ARPANET had about 200 nodes, and in 1972 it had 15. What is the best reading of this?

1. The network was growing quickly even before the standard protocols of the 1980s.
2. The network was shrinking.
3. The network had become commercial.
4. The Web was in use.
5. The network had been decommissioned.

**Correct:** 1

**Solution:**
**Step:** Compare the numbers: 15 nodes in 1972 and 200 by the end of the decade is more than a thirteen-fold increase in about eight years.
**Step:** This growth happened before TCP/IP was standardised in the early 1980s, and before the Web in the 1990s.
**Step:** The network was neither shrinking nor commercial, and ARPANET was decommissioned only in 1991.
**Step:** So the 1970s growth is evidence of demand for networking, which the 1980s protocols then supported.

---

:: id=packet-switching-origins-20 kp=packet-switching-origins d=5 section=packet-switching-origins-sec2
? Which of the following correctly link an internetworking principle to its consequence?

1. Minimalism and autonomy: a packet radio network and a satellite network can join without changing their insides.
2. Best effort: a packet may be lost or delayed, and the network does not hide it.
3. Stateless routing: a router needs no record of each conversation to forward a packet.
4. Decentralized control: each network is run by its own operator.
5. Best effort: the network guarantees that every packet arrives, in order.

**Correct:** 1, 2, 3, 4

**Solution:**
**Step:** Take each principle in turn and ask what it means in practice.
**Step:** Minimalism and autonomy means no internal changes are required, so different networks can be joined (option 1).
**Step:** Best effort means no promise: loss and delay are possible and are not hidden (option 2). That is why option 5 is wrong, since it claims a guarantee.
**Step:** Stateless routing means each packet is forwarded on its own, without a per-conversation record (option 3).
**Step:** Decentralized control means no single party runs the whole, and each network keeps its own operator (option 4).

---

---
topic: internet-history
title: A Short History of Computer Networking
order: 70
kps:
  - key: packet-switching-origins
    title: "From the telephone network to ARPANET and internetworking (1961 to 1980)"
    prerequisites: [circuit-switching]
  - key: internet-growth
    title: "From TCP/IP to the Web and today's Internet (1980s to the present)"
    prerequisites: [packet-switching-origins, internet-structure]
---

# Lesson: full
:: id=internet-history-lesson minutes=16 title="A short history of computer networking"

## Why packet switching was invented
:: role=tutorial kp=packet-switching-origins

Some of the ideas in this course are new, but others come from research done 60 years ago, thirty years before the Internet. Some are older still: the telephone network is more than 100 years old and already had to deal with switching and routing. The history can be told in a few stages, and the first starts in 1961.

In 1961 the telephone network was the dominant communication network in the world. It used **circuit switching**, which suits voice because voice is generated and sent at a constant rate. In the 1960s there was a new question: how should computers be connected so that geographically distributed users could share them? The traffic from a computer user is **bursty**: periods of activity followed by periods of inactivity. A reserved circuit would sit idle in the quiet periods.

The first paper on packet switching came from Leonard Kleinrock, who used queueing theory to show that packet-switched networks handle bursty traffic well. By 1964 Paul Baran at RAND was studying packet switching for military networks, and researchers at the National Physical Laboratory in England were developing the same ideas. Three groups, unaware of each other, became the inventors of packet switching.

---

## Example: why bursty traffic favours packets
:: role=example kp=packet-switching-origins id=packet-switching-origins-sec1

A user at a terminal sends a command, waits a long time reading the result, and sends another. The computer is active about 10% of the time. Compare two designs for a link shared by many such users.

**Design 1: a circuit for each user.** Each user gets a reserved share of the link for the whole session, so the link is idle for that user 90% of the time. The capacity that is reserved is wasted most of the time.

**Design 2: packets.** Users send packets only when they have data. The link is used by whoever has something to send, and a user who is quiet uses nothing.

**Which fits?** The traffic is bursty, so design 2 uses the link far better. This is the argument that Kleinrock's queueing theory made precise.

**Result.** Packet switching was a good match for computer traffic, which is bursty, in the same way that circuit switching was a good match for voice, which is at a constant rate.

---

:: role=check kp=packet-switching-origins id=packet-switching-origins-check-1a
? Why did packet switching suit computer users better than circuit switching?

1. Computer traffic is bursty, and packets use the link only when data is sent.
2. Computers send data at a perfectly constant rate.
3. Circuits cannot carry any data.
4. Packet switching needs no links.
5. Telephones had been invented later.

**Correct:** 1

**Solution:**
**Step:** Recall the property of the traffic: periods of activity followed by periods of inactivity, which is called bursty.
**Step:** A reserved circuit stays idle in the quiet periods, while packets let other users use the link in the meantime.
**Step:** Option 2 states the property of voice, not of computer traffic. Options 3, 4 and 5 are not true.

---

:: role=check kp=packet-switching-origins id=packet-switching-origins-check-1b
? What is notable about the invention of packet switching in the early 1960s?

1. Three research groups developed the ideas without knowing of each other's work.
2. It was invented by one person in one week.
3. It was invented after the Web.
4. It was first used in a cellular network.
5. It was described only in the 1990s.

**Correct:** 1

**Solution:**
**Step:** The lecture names three groups: Kleinrock at MIT, Baran at RAND, and the National Physical Laboratory in England.
**Step:** Each worked without knowing about the others, which the lecture describes as something being "in the air".
**Step:** The other options give wrong dates or wrong places.

---

## ARPANET and the idea of internetworking
:: role=tutorial kp=packet-switching-origins

In 1967 ARPA published a plan for **ARPANET**, the first packet-switched computer network and the oldest direct ancestor of the Internet. In 1972 the first host-to-host protocol, the **Network Control Protocol (NCP)**, was completed, and it is a direct ancestor of TCP and IP. Ray Tomlinson wrote the first email program that year, and ARPANET had grown to 15 nodes.

ARPANET was a single standalone network. Other standalone packet networks appeared in the early to mid 1970s: **ALOHAnet**, a microwave network linking universities in Hawaii; a packet satellite network and a packet radio network built by DARPA (an ancestor of cellular data networks); and CYCLADES in France. The networks could not talk to each other, so the time was ripe for an architecture to connect networks.

In 1974 Vint Cerf and Bob Kahn published the principles of **internetworking**, how to build a network of networks. Four principles defined the Internet architecture: **minimalism and autonomy** (networks can be interconnected with no internal changes), a **best effort** service model, **stateless routing**, and **decentralized control**. In 1976 Bob Metcalfe invented Ethernet, and by the end of the decade ARPANET had 200 nodes.

---

## Example: connecting two networks that are different inside
:: role=example kp=packet-switching-origins id=packet-switching-origins-sec2

A packet radio network and a packet satellite network each work on their own. A host on one wants to send data to a host on the other. Apply Cerf and Kahn's principles.

**Step 1: do we change the inside of either network?** No. Minimalism and autonomy mean that each network keeps its own technology, and the interconnection must work with no internal changes.

**Step 2: what do we promise about delivery?** Only best effort. A packet may be lost or delayed in either network, and the internetwork does not hide that.

**Step 3: does the interconnection remember individual flows?** No. Routing is stateless, so each packet is forwarded on its own, with no per-connection record.

**Step 4: who controls the whole?** Nobody. Control is decentralized, and each network is managed by its own operator.

**Result.** The same four principles let very different networks join, which is why the Internet could grow so large.

---

:: role=check kp=packet-switching-origins id=packet-switching-origins-check-2a
? Which is NOT one of the four internetworking principles of Cerf and Kahn mentioned in the lecture?

1. A central operator that controls every network.
2. Minimalism and autonomy.
3. Best effort service.
4. Stateless routing.
5. Decentralized control.

**Correct:** 1

**Solution:**
**Step:** List the four principles: minimalism and autonomy, best effort, stateless routing and decentralized control.
**Step:** Options 2 to 5 are those four principles.
**Step:** A central operator contradicts the principle of decentralized control, so option 1 is the one that is not a principle.

---

:: role=check kp=packet-switching-origins id=packet-switching-origins-check-2b
? What was ARPANET?

1. The first packet-switched computer network, and the oldest direct ancestor of the Internet.
2. The first Web browser.
3. A telephone company's circuit-switched network.
4. A search engine.
5. An email protocol of the 1980s.

**Correct:** 1

**Solution:**
**Step:** ARPA published its plan for ARPANET in 1967.
**Step:** It was the first packet-switched computer network, and it was a single standalone network at first.
**Step:** The Web came later, in the early 1990s, and email on ARPANET started with Tomlinson's program in 1972.

---

## The protocols of the 1980s
:: role=tutorial kp=internet-growth

The 1980s standardised the suite of ARPANET protocols that is still used today. **TCP and IP** were standardised in the early 1980s. **SMTP**, the email protocol, was developed in 1982, and it is still the defining protocol for email. The **Domain Name System (DNS)**, which maps a human-readable name such as gaia.cs.umass.edu to a 32-bit IP address, was developed in 1983. SMTP and DNS are application-layer protocols.

In the late 1980s TCP was extended with **host-based congestion control**, which lets a host lower its sending rate when it notices packet loss or delay caused by congestion. Other networks grew around ARPANET: BITNET (email and file transfer among universities in the northeast), CSNET (for computer science researchers without access to ARPANET), and in 1986 NSFNET, which gave access to NSF-sponsored supercomputing centres. NSFNET became a primary backbone linking regional networks. By the end of the 1980s about 100,000 hosts were connected to this network of networks.

---

## Example: placing a protocol in its decade
:: role=example kp=internet-growth id=internet-growth-sec1

A student must decide which of three problems each 1980s development solved.

**Problem 1: users cannot remember the 32-bit address of each host.** DNS (1983) maps names to addresses.

**Problem 2: users need a standard way to send mail between hosts.** SMTP (1982).

**Problem 3: senders keep overloading the network and packets are lost.** Congestion control added to TCP in the late 1980s, in which a host lowers its sending rate when it notices loss or delay.

**Result.** Each of these still operates today, which shows how much of the architecture was in place before the Web.

---

:: role=check kp=internet-growth id=internet-growth-check-1a
? What does the Domain Name System (DNS) do?

1. Maps a human-readable host name to an IP address.
2. Encrypts email messages.
3. Controls the sending rate of TCP.
4. Connects wireless devices to a router.
5. Draws web pages.

**Correct:** 1

**Solution:**
**Step:** DNS was developed in 1983 to solve the problem of remembering numerical addresses.
**Step:** It maps a name such as gaia.cs.umass.edu to a 32-bit IP address.
**Step:** SMTP is the email protocol, and the sending rate is controlled by TCP's congestion control, so options 2 and 3 are different protocols.

---

:: role=check kp=internet-growth id=internet-growth-check-1b
? What did the congestion-control extension to TCP in the late 1980s let a host do?

1. Decrease its sending rate when it notices packet loss or delay due to congestion.
2. Send data faster without any limit.
3. Avoid using IP addresses.
4. Send email without SMTP.
5. Make DNS names shorter.

**Correct:** 1

**Solution:**
**Step:** Congestion appears as packet loss or growing delay.
**Step:** A host-based mechanism lets each sender notice this and slow down, which relieves the network.
**Step:** The mechanism has nothing to do with addresses, email or names, so options 3, 4 and 5 are unrelated.

---

## The Web and the commercial Internet
:: role=tutorial kp=internet-growth

In the early 1990s the network moved towards commercialisation. ARPANET was decommissioned in 1991. NSFNET lifted its restrictions on commercial use, and was decommissioned in 1995. New businesses, **Internet service providers** like the tier-1 providers, grew up to carry backbone traffic.

The main event of the 1990s was the **World Wide Web**, invented at CERN by Tim Berners-Lee in the early 1990s, building on hypertext ideas from the 1940s. Its four key components are **HTML** (the markup language for web documents), **HTTP** (its application-layer protocol), a **web server** and a **browser**. Use of the Web exploded in the late 1990s, and network security became a critical issue. Between 1989 and 1999 the number of hosts grew from 100,000 to about 50 million, and backbone speeds went from a few megabits per second to gigabits per second.

---

## Example: reading growth numbers
:: role=example kp=internet-growth id=internet-growth-sec2

Between 1989 and 1999 the number of hosts grew from 100,000 to about 50 million. How large is the growth, and what does it say?

**Step 1: the ratio.** 50,000,000 / 100,000 = 500, so the number of hosts grew 500-fold in 10 years.

**Step 2: what is the average yearly factor?** 500 to the power 1/10 is about 1.86, so the number of hosts nearly doubled every year.

**Step 3: what else changed?** Backbone speeds went from a few Mbps to Gbps, which is a growth of roughly a thousand times.

**Step 4: what made this possible?** The Web gave ordinary people a reason to connect, and commercial ISPs were allowed to sell access once the restrictions on commercial use were lifted.

**Result.** The 1990s turned a research network into a commercial one, with growth that was both in users and in capacity.

---

:: role=check kp=internet-growth id=internet-growth-check-2a
? Which are the four key components of the Web named in the lecture?

1. HTML, HTTP, a web server and a browser.
2. TCP, IP, DNS and SMTP.
3. Ethernet, ARPANET, NSFNET and BITNET.
4. Firewall, router, switch and modem.
5. Packets, frames, segments and bits.

**Correct:** 1

**Solution:**
**Step:** The Web was invented at CERN by Tim Berners-Lee in the early 1990s.
**Step:** Its four key components are a markup language (HTML), an application-layer protocol (HTTP), a server and a browser.
**Step:** The other options are lists of protocols, networks, devices and data units from other parts of the course.

---

:: role=check kp=internet-growth id=internet-growth-check-2b
? What changed in the early 1990s that allowed the Internet to become commercial?

1. NSFNET lifted its restrictions on commercial use, and ISPs sprang up to carry backbone traffic.
2. The telephone network was switched off.
3. ARPANET was created.
4. Ethernet was invented.
5. TCP and IP were standardised.

**Correct:** 1

**Solution:**
**Step:** Until then the acceptable-use policy of the networks said they were not for commercial purposes.
**Step:** Once NSFNET lifted that rule and ISPs began carrying backbone traffic, selling Internet access became possible.
**Step:** ARPANET (1967), Ethernet (1976) and TCP/IP standardisation (early 1980s) are earlier events.

---

## The Internet since 2000
:: role=tutorial kp=internet-growth

From the 2000s on, **broadband** access reached the home at tens to hundreds of megabits per second. In 2008 **software-defined networking (SDN)** was defined, which the course covers later. High-speed wireless access spread: first Wi-Fi, then 4G, and soon 5G.

Content providers such as Google, Facebook and Microsoft built their **own global backbone networks**, bypassing the commercial tier-1 ISPs to connect close to end users and give near-instant access to search, social media and video. Enterprises moved their services to the **cloud**, with Amazon Web Services and Microsoft Azure. And with the rise of smartphones, mobility became central: since 2017 there have been more mobile devices than fixed devices connected to the Internet.

---

## Example: why a content provider builds its own network
:: role=example kp=internet-growth id=internet-growth-sec3

A video company sends a lot of traffic to users all over the world. It can pay tier-1 ISPs to carry the traffic, or build its own network.

**Step 1: what does the company want?** Near-instant access for users, with its content close to them.

**Step 2: what does a private backbone give?** It lets the company connect directly to the access networks near users, so traffic does not have to cross the transit ISPs of the network of networks.

**Step 3: what does it avoid?** The delays and fees of the commercial tier-1 ISPs on the path.

**Result.** This is why large content providers appear as networks of their own in the structure of today's Internet.

---

:: role=check kp=internet-growth id=internet-growth-check-3a
? Why do large content providers build their own backbone networks?

1. To bypass the tier-1 ISPs and connect close to end users for near-instant access.
2. Because tier-1 ISPs were decommissioned in 1995.
3. Because only content providers may use fibre.
4. To replace Ethernet.
5. To remove the need for DNS.

**Correct:** 1

**Solution:**
**Step:** Content providers want users to reach search, social media and video as fast as possible.
**Step:** A private backbone connected near the users bypasses the commercial tier-1 ISPs on the path.
**Step:** Tier-1 ISPs were not decommissioned (NSFNET was), and the other options have no link to the reason.

---

:: role=check kp=internet-growth id=internet-growth-check-3b
? Which statement about the Internet since 2017 is correct?

1. There are more mobile devices than fixed devices connected to it.
2. There are only fixed devices connected to it.
3. Mobile phones cannot connect to it.
4. All traffic must pass a single backbone.
5. Wi-Fi has been removed.

**Correct:** 1

**Solution:**
**Step:** The lecture notes the rise of smartphones and the emphasis on mobility.
**Step:** Since 2017, mobile devices outnumber fixed ones.
**Step:** The other options contradict this or invent facts about backbones and Wi-Fi.

---

# Lesson: recap
:: id=internet-history-recap minutes=6 title="History of networking and the Chapter 1 wrap-up"

## Origins
:: role=tutorial kp=packet-switching-origins

Bursty computer traffic led to **packet switching** in the early 1960s (Kleinrock, Baran, NPL). ARPANET (1967) became the first packet network, with NCP in 1972. In 1974 Cerf and Kahn set the internetworking principles: minimalism and autonomy, best effort, stateless routing and decentralized control.

---

## Example: one principle
:: role=example kp=packet-switching-origins

Best effort means the network does not promise delivery. Reliability is added at the end hosts when needed, as TCP does.

---

## Growth
:: role=tutorial kp=internet-growth

The 1980s gave TCP/IP, SMTP, DNS and TCP congestion control. The 1990s gave commercialisation and the Web (HTML, HTTP, server, browser). Since 2000: broadband, SDN (2008), wireless (Wi-Fi, 4G, 5G), content-provider backbones, the cloud, and more mobile than fixed devices since 2017.

---

## Example: placing events
:: role=example kp=internet-growth

DNS: 1983. NSFNET decommissioned: 1995. The Web: early 1990s. SDN: 2008.

---

## Chapter 1 in one page
:: role=tutorial kp=internet-growth

Chapter 1 asked what the Internet is and what a protocol is. It then covered the network edge (hosts and access networks), the core (packet switching, circuit switching, and the network of networks), performance (loss, delay and throughput), layered architecture with encapsulation, networks under attack, and the history of networking. The goal was the big picture and the vocabulary, and the next chapters study each layer in detail.

---

## Example: tracing the chapter
:: role=example kp=internet-growth

A web request touches most of the chapter: access network (edge), packet switching through routers (core), four kinds of delay (performance), headers added at each layer (encapsulation), and possible attacks on the way (security).

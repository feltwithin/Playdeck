---
topic: network-edge
title: The Network Edge
order: 20
kps:
  - key: access-networks
    title: Access networks (cable, DSL, home, wireless, enterprise)
    prerequisites: [internet-components]
  - key: links-and-media
    title: Packet transmission and physical media
    prerequisites: [access-networks]
---

# Lesson: full
:: id=network-edge-lesson minutes=18 title="The network edge"

## Access networks: cable and DSL
:: role=tutorial kp=access-networks

An **access network** is the network that connects a host (or a whole home or office network) to the first router on its way into the wider Internet. It is the first hop. There are three families: **residential** (homes), **institutional** (companies, schools, cities) and **mobile** (cellular carriers and Wi-Fi). For every access network ask two questions: how fast is it (its **transmission rate**), and how much of it must a user **share** with other users?

**Cable access.** A physical cable joins many homes to one **cable head end**. Signals to and from each house travel at different frequencies, just as FM radio stations share the air, so they do not interfere. Splitting a cable into frequency bands is called **frequency division multiplexing (FDM)**. There are only so many frequencies, so neighbours often share one. Cable is a **shared medium**: if your neighbour is downloading heavily, you may get less.

**DSL (digital subscriber line).** DSL reuses the **twisted-pair** telephone line that already runs into the house. The line goes straight to a **central office**, so nobody else shares that stretch with you: the capacity is dedicated. The catch is distance. The rate drops as the line gets longer, and beyond roughly three miles DSL does not work at all.

Both are **asymmetric**: the downstream direction (to the home) is faster than the upstream direction (from the home), because most households consume more data than they produce. Typical cable rates are 40 Mbps to 1.2 Gbps down and 30 to 100 Mbps up. Typical DSL rates are 24 to 52 Mbps down and 3.5 to 16 Mbps up.

---

## Example: choosing between two offers
:: role=example kp=access-networks id=access-networks-sec1

Dana is moving to a flat. Two offers arrive. Offer A is cable. Offer B is DSL over the flat's old phone line, which runs 2 miles to the central office. Dana wants to know what to expect from each.

**Sharing.** Cable puts Dana on a cable shared with neighbours, with frequency bands divided among them. Dana's speed in the evening can fall if neighbours are all streaming. DSL gives Dana a dedicated line to the central office, so neighbours do not take capacity on that stretch.

**Distance.** DSL speed depends strongly on the distance from the central office. Two miles is under the limit of about three miles, so DSL works, but at a lower rate than a short line would give. Cable has no such limit, because the cable reaches the head end by a different route.

**Direction.** Both offers are asymmetric. Dana will see a much faster download than upload on each. That suits someone who mostly watches and browses, but it would disappoint someone who uploads large video files.

**Result.** The cable offer may peak higher but is shared. The DSL offer is dedicated but limited by distance. Neither is simply "better": the two questions, how fast and how much shared, give different answers for each.

---

:: role=check kp=access-networks id=access-networks-check-1a
? A neighbour on the same cable network as Dana starts downloading a huge game all evening. Which statement about Dana's cable access is correct?

1. Dana's speed may drop, because the cable and its frequencies are shared with neighbours.
2. Nothing changes, because every home gets its own dedicated cable to the head end.
3. Dana's speed drops only if Dana is also downloading, because FDM separates users completely.
4. Dana's speed rises, because the neighbour's data uses a different frequency band.
5. Dana's speed drops because the cable is symmetric.

**Correct:** 1

**Solution:**
**Step:** Recall that a cable access network is a shared medium: one physical cable joins many homes to a head end, and bands of frequencies are split among users.
**Step:** There are only so many frequencies, so neighbours can end up sharing one. When a neighbour uses a lot of capacity, less is left for Dana, so Dana's speed may drop.
**Step:** Option 2 describes DSL, not cable. Option 3 assumes sharing never happens, which is false when frequencies run out. Option 4 and option 5 are not reasons that make sense: symmetry is unrelated to sharing.

---

:: role=check kp=access-networks id=access-networks-check-1b
? Dana's DSL line is much longer than the limit of about three miles. What happens?

1. DSL cannot be used on that line.
2. DSL works at the same speed, since DSL is not affected by distance.
3. DSL is shared with neighbours, so it slows down.
4. DSL switches to FDM and keeps its full speed.
5. DSL becomes symmetric.

**Correct:** 1

**Solution:**
**Step:** Recall that DSL uses the telephone line to the central office, and its rate depends strongly on how long that line is.
**Step:** Beyond about three miles the line is too long for DSL to work, so it cannot be used at all on that line.
**Step:** Option 2 ignores the distance limit. Option 3 mixes up DSL with cable: DSL is dedicated. Options 4 and 5 invent behaviours that DSL does not have.

---

## Home, wireless and enterprise networks
:: role=tutorial kp=access-networks

A **home network** has a cable or DSL link coming in. A **modem** (modulator-demodulator) sits at the house end of that link. A **router** connects the modem to devices inside the home over wired **Ethernet** (typically 100 Mbps or 1 Gbps) and over **Wi-Fi** (tens to hundreds of Mbps). Often the modem, router, Wi-Fi and Ethernet ports are all in one box.

**Wireless access** comes in two classes. A **wireless LAN** (Wi-Fi, the **IEEE 802.11** family) reaches about 10 to 100 metres from an **access point**, at about 11 to 450 Mbps. It is standardised by the IEEE, not by the IETF. **Wide-area cellular** (3G, 4G, 5G) is run by mobile carriers, reaches tens of kilometres from a **base station**, and gives roughly 1 to tens of Mbps per user.

An **enterprise network** looks like a home network on a larger scale: wired Ethernet plus Wi-Fi, but with many switches and routers for the large number of devices. A **data-centre network** connects huge numbers of servers to each other and to the Internet at hundreds of gigabits per second.

---

## Example: a coffee shop with a home office upstairs
:: role=example kp=access-networks id=access-networks-sec2

Kai runs a coffee shop with an office above it. The shop's cable modem and one combined router box serve everything. Customers sit in the shop, and the office computer is wired.

**The combined box.** The cable link from the ISP ends at the modem. The router then serves devices over two kinds of link. The office computer uses a wired Ethernet cable and reaches 1 Gbps. Customers use Wi-Fi from the same box, at tens to hundreds of Mbps.

**Wi-Fi range.** Wi-Fi works over roughly 10 to 100 metres from an access point. A customer on the pavement 150 metres away will not connect. A phone's cellular link would still work, because a cellular base station reaches tens of kilometres.

**Who writes the standard.** Wi-Fi follows the 802.11 standards, which come from the IEEE. The cellular carrier, not the shop, operates the 4G network that a customer's phone falls back on.

**Result.** One physical shop uses a residential-style cable access link, a wired Ethernet segment, a Wi-Fi network and, for some customers, a cellular network. Each differs in rate, range and who runs it.

---

:: role=check kp=access-networks id=access-networks-check-2a
? A customer is 150 metres from the shop's Wi-Fi access point and cannot connect, but their phone still has internet through its carrier. Why?

1. A cellular base station reaches tens of kilometres, far more than Wi-Fi's tens to a hundred metres.
2. Cellular is wired, so it is not limited by distance.
3. Wi-Fi is standardised by the IETF, which limits it to 10 metres.
4. Cellular networks are shared, so they are faster than Wi-Fi.
5. The Wi-Fi access point only serves wired devices.

**Correct:** 1

**Solution:**
**Step:** Recall the two classes of wireless access. A wireless LAN such as Wi-Fi reaches about 10 to 100 metres, while a cellular network reaches tens of kilometres from a base station.
**Step:** The customer is outside the Wi-Fi range, but is well inside the cellular base station's range, so only the phone's carrier link works.
**Step:** Option 2 is wrong because cellular is wireless. Option 3 gets the standards body wrong: Wi-Fi is IEEE 802.11. Option 4 confuses range with speed. Option 5 is not how a Wi-Fi access point works.

---

:: role=check kp=access-networks id=access-networks-check-2b
? Which link in Kai's setup is most likely to run at 1 Gbps?

1. The wired Ethernet cable from the router to the office computer.
2. The 4G link of a customer's phone.
3. The Wi-Fi link of a distant customer.
4. The link from the base station to a phone 20 km away.
5. The satellite link used by the carrier.

**Correct:** 1

**Solution:**
**Step:** Recall typical rates. Wired Ethernet in a home or office runs at 100 Mbps or 1 Gbps, Wi-Fi at tens to hundreds of Mbps, and cellular at roughly 1 to tens of Mbps per user.
**Step:** So the only link in the list that typically reaches 1 Gbps is the wired Ethernet cable to the office computer.
**Step:** Wi-Fi at a distance and cellular links are in the tens of Mbps or lower, and the satellite link is not part of this setup.

---

## Sending a packet into the access link
:: role=tutorial kp=links-and-media

When a host has a large file to send, it cuts the data into smaller chunks. It adds a **header** to each chunk, and the chunk plus its header is a **packet**. The header carries information that protocols need. A typical packet is about 1500 bytes. Call its length **L bits**.

The host then pushes the packet into the access link, bit by bit, at the link's **transmission rate R** (bits per second). R is also called the link **capacity** or **bandwidth**. It depends on the type of link: gigabits per second on wired Ethernet, a few Mbps or less on cellular.

Sending an L-bit packet into a link at rate R takes **L / R** seconds. A longer packet takes longer, and a faster link takes less time. This is only the time to push the bits in, and we count other delays later.

---

## Example: the same packet on two links
:: role=example kp=links-and-media id=links-and-media-sec1

A laptop sends one packet of L = 12,000 bits (1500 bytes). First it goes onto a 100 Mbps wired Ethernet link. Then the same packet goes onto a 4 Mbps cellular link.

**Ethernet.** R = 100 Mbps = 100,000,000 bits per second. The time to put the packet on the link is L / R = 12,000 / 100,000,000 = 0.00012 seconds, which is 0.12 ms.

**Cellular.** R = 4 Mbps = 4,000,000 bits per second. The time is L / R = 12,000 / 4,000,000 = 0.003 seconds, which is 3 ms.

**Comparison.** The same packet takes 25 times longer on the cellular link, because the link is 25 times slower. The packet did not change. Only R did.

**Rule.** For a fixed L, the transmission time scales inversely with R: faster link, shorter time. For a fixed R, it scales directly with L: bigger packet, longer time.

---

:: role=check kp=links-and-media id=links-and-media-check-1a
? The laptop doubles the packet length L but stays on the same link. What happens to the time to push the packet into the link?

1. It doubles.
2. It halves.
3. It stays the same.
4. It quadruples.
5. It depends on the host's brand.

**Correct:** 1

**Solution:**
**Step:** Recall the formula: transmission time is L / R.
**Step:** The link has not changed, so R is the same. L doubles, so L / R doubles.
**Step:** Option 2 would apply to doubling R, not L. Option 3 ignores L. Option 4 squares the effect without reason, and option 5 has nothing to do with the formula.

---

:: role=check kp=links-and-media id=links-and-media-check-1b
? The same packet is moved from a 10 Mbps link to a 1 Gbps link. How does the time to push it into the link change?

1. It falls to one hundredth, because R is 100 times larger.
2. It rises 100 times, because R is bigger.
3. It does not change, since L is the same.
4. It falls to one tenth, because 1 Gbps is 10 times 100 Mbps.
5. It is the same, because both are called bandwidth.

**Correct:** 1

**Solution:**
**Step:** The time is L / R, so with L fixed the time depends only on R.
**Step:** 1 Gbps is 1000 Mbps, which is 100 times 10 Mbps. So R grows by a factor of 100.
**Step:** L / R therefore shrinks by a factor of 100, to one hundredth of its old value. Option 2 reverses the direction, option 3 ignores R, option 4 uses the wrong ratio, and option 5 misreads what bandwidth means here.

---

## Physical media
:: role=tutorial kp=links-and-media

Bits travel as signals through a **physical medium**. **Guided media** are physical cables where the signal follows the wire: **twisted pair**, **coaxial cable** and **optical fibre**. **Unguided media** carry signals through open space: radio and satellite.

**Twisted pair** (two insulated copper wires twisted together, used for telephone lines and Ethernet cables) runs from hundreds of Mbps up to Gbps and is susceptible to electromagnetic noise. **Coaxial cable** carries cable access into the home, at hundreds of Mbps. **Optical fibre** carries pulses of light at hundreds of Gbps and more with very low error rates, which makes it close to ideal, but its transmitters and receivers cost more than for copper.

**Wireless** links encode bits onto a signal in some frequency band. There is no wire, and transmissions are **broadcast**: any device nearby may receive them, so interference and eavesdropping are concerns. Radio is a harsh environment: signals fade with distance, bounce off or are blocked by objects, and suffer noise from motors and microwave ovens. Examples: Wi-Fi (up to hundreds of Mbps, tens of metres), 4G cellular (tens of Mbps, up to about 10 miles), Bluetooth (1 to 2 Mbps, about 5 to 10 metres), terrestrial microwave and satellite (tens of Mbps). A signal to a geostationary satellite has a noticeable **propagation delay** of about 270 ms.

---

## Example: choosing media for three jobs
:: role=example kp=links-and-media id=links-and-media-sec2

A small firm must pick a medium for three jobs. Job 1 is a link between two data-centre rooms that must carry as much data as possible with very few errors. Job 2 is a cable to each desk in an office, as cheaply as possible, at about 1 Gbps. Job 3 is a connection for headphones, over 2 metres.

**Job 1.** The firm wants the highest rate and the lowest error rate, and cost matters less. Optical fibre runs at hundreds of Gbps with very low error rates. Its transmitters and receivers cost more, but that is acceptable here.

**Job 2.** Twisted pair (an Ethernet cable) reaches gigabit rates at low cost. It is more exposed to electromagnetic noise than fibre, but over office distances that is fine.

**Job 3.** Bluetooth is a low-rate, short-range wireless link (1 to 2 Mbps, 5 to 10 metres), which is plenty for audio and avoids a cable.

**Result.** There is no single best medium. The choice depends on rate, error rate, distance and cost.

---

:: role=check kp=links-and-media id=links-and-media-check-2a
? A telecom company needs a long-haul link with the highest transmission rate and the lowest bit error rate, and cost is secondary. Which medium fits best?

1. Optical fibre.
2. Twisted pair.
3. Coaxial cable.
4. Wi-Fi.
5. A satellite channel.

**Correct:** 1

**Solution:**
**Step:** Recall the strengths of each medium. Fibre carries light pulses at hundreds of Gbps and above with very low error rates.
**Step:** Twisted pair and coaxial cable top out at hundreds of Mbps up to a few Gbps, and are more susceptible to noise.
**Step:** Wi-Fi and satellite are wireless, so they have lower rates and higher error rates, and satellite adds about 270 ms of propagation delay. Fibre wins when rate and error rate matter most.

---

:: role=check kp=links-and-media id=links-and-media-check-2b
? Why is eavesdropping a bigger concern on a Wi-Fi link than on a fibre link?

1. Wireless transmissions are broadcast, so any nearby device may be able to receive them.
2. Wi-Fi uses copper, which leaks signal.
3. Wi-Fi is not standardised, so anyone can read it.
4. Fibre links are always encrypted.
5. Wi-Fi is slower, so it is easier to read.

**Correct:** 1

**Solution:**
**Step:** Recall that a wireless link has no physical wire: bits are carried by a signal in the open air, and the signal is broadcast.
**Step:** Any device within range can pick up the same signal, so eavesdropping and interference are concerns. A fibre carries pulses of light inside a glass strand, which a bystander cannot simply receive.
**Step:** Option 2 is wrong because Wi-Fi uses radio, not copper. Option 3 is wrong because Wi-Fi follows the IEEE 802.11 standards. Option 4 states something that is not true of fibre, and option 5 confuses speed with receivability.

---

# Lesson: recap
:: id=network-edge-recap minutes=4 title="The network edge: recap"

## Access networks
:: role=tutorial kp=access-networks

An **access network** connects a host or home network to the first router. **Cable** is shared and uses FDM; **DSL** is dedicated over the telephone line to the central office but depends on distance (about three miles at most). Both are asymmetric. A home network joins a modem and router to Ethernet and Wi-Fi. Wi-Fi (IEEE 802.11) reaches tens of metres; cellular reaches tens of kilometres at lower per-user rates. Enterprise and data-centre networks use many switches and routers, with data centres at hundreds of Gbps.

---

## Example: shared or dedicated?
:: role=example kp=access-networks

A busy evening slows a cable user because neighbours share the cable. A DSL user in the same street keeps the dedicated line to the central office, but a DSL user too far from the central office cannot use DSL.

---

## Packets and media
:: role=tutorial kp=links-and-media

A host cuts data into packets of L bits and pushes each into a link at rate R, which takes L / R seconds. Guided media are twisted pair, coax and fibre. Fibre has the highest rates and lowest error rates. Wireless is broadcast, so it is open to interference and eavesdropping, and a geostationary satellite adds about 270 ms of propagation delay.

---

## Example: halving the time
:: role=example kp=links-and-media

Doubling R halves L / R. Doubling L doubles it.

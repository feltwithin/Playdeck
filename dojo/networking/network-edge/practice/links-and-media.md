:: id=links-and-media-01 kp=links-and-media d=2 section=links-and-media-sec2
? **From K&R Knowledge Check §1.2 Q2.** Which of the following physical layer technologies has the highest transmission rate and lowest bit error rate in practice?

1. Coaxial cable
2. 802.11 Wi-Fi channel
3. Fibre optic cable
4. Satellite channel
5. Twisted pair (e.g., CAT5, CAT6)

**Correct:** 3

**Solution:**
**Step:** Recall the strengths of each medium. Fibre carries pulses of light at hundreds of Gbps and more, and has very low error rates, so it is close to ideal for communication.
**Step:** Twisted pair and coaxial cable run at hundreds of Mbps up to a few Gbps, and are more susceptible to electromagnetic noise.
**Step:** Wi-Fi and satellite are wireless, so their signals fade, bounce and pick up noise, which raises error rates and lowers practical rates. Fibre is the answer. The 4G/5G cellular option in the original list is wireless for the same reason.

---

:: id=links-and-media-02 kp=links-and-media d=1 section=links-and-media-sec1
? A host sends a large file. What does it do with the data before pushing it into the access link?

1. Cuts it into chunks and adds a header to each, making packets.
2. Sends it as one single huge block.
3. Encrypts it and deletes the header.
4. Sends only the header.
5. Waits for the router to cut it up.

**Correct:** 1

**Solution:**
**Step:** Recall the sending side. The host takes the data it wants to send, such as a large file, and breaks it into smaller chunks.
**Step:** It then adds extra information to each chunk in a packet header, whose contents a protocol specifies. The chunk plus its header is the packet.
**Step:** Option 2 skips the chunking. Options 3 and 4 get the header wrong, since the header is added, not removed. Option 5 gives the job to the router, but the host does it before sending.

---

:: id=links-and-media-03 kp=links-and-media d=1 section=links-and-media-sec1
? In "L/R", what do L and R stand for?

1. L is the packet length in bits and R is the link transmission rate in bits per second.
2. L is the link length and R is the router speed.
3. L is the latency and R is the loss rate.
4. L is the number of links and R is the number of routers.
5. L is the packet length in bytes and R is the packet count.

**Correct:** 1

**Solution:**
**Step:** Recall that the time to push a packet into a link is the number of bits to send divided by how fast bits are sent.
**Step:** The number of bits is the packet length L, and the speed is the link's transmission rate R in bits per second.
**Step:** The other options attach the symbols to quantities that are not in this formula: link length, latency, loss rate, counts of links or routers, or packet count.

---

:: id=links-and-media-04 kp=links-and-media d=2 section=links-and-media-sec1
? Which names refer to the same quantity as the link's transmission rate R?

1. Link capacity.
2. Link bandwidth (informally).
3. Bits per second the link can carry.
4. Packet length L.
5. Propagation delay.

**Correct:** 1, 2, 3

**Solution:**
**Step:** Recall that R is how fast bits can be pushed into the link, measured in bits per second.
**Step:** It is called the link transmission rate, and informally the link capacity or link bandwidth. Options 1, 2 and 3 are all ways of naming this one quantity.
**Step:** Option 4, L, is the packet length, which is a different quantity. Option 5 is a delay (the time a bit takes to travel), not a rate. So the answer is options 1, 2 and 3.

---

:: id=links-and-media-05 kp=links-and-media d=2 section=links-and-media-sec1
? For a given packet, what happens to the time to push it into a link when the link's rate R is **halved**?

1. It doubles.
2. It halves.
3. It stays the same.
4. It quadruples.
5. It becomes zero.

**Correct:** 1

**Solution:**
**Step:** The time is L / R, so with L fixed the time is inversely proportional to R.
**Step:** Halving R means dividing by half as much, so the result doubles.
**Step:** Option 2 would be right if R doubled. Option 3 ignores R. Option 4 and option 5 do not follow from the formula.

---

:: id=links-and-media-06 kp=links-and-media d=1 section=links-and-media-sec2
? Which of these are **guided** media?

1. Twisted pair.
2. Coaxial cable.
3. Optical fibre.
4. Radio waves.
5. A satellite channel.

**Correct:** 1, 2, 3

**Solution:**
**Step:** Recall that guided media are physical wires or cables that the signal follows, and unguided media let the signal spread freely.
**Step:** Twisted pair, coaxial cable and optical fibre are all cables, so they are guided.
**Step:** Radio waves and satellite channels propagate through open space, so they are unguided. The answer is options 1, 2 and 3.

---

:: id=links-and-media-07 kp=links-and-media d=1 section=links-and-media-sec2
? What does an optical fibre carry?

1. Pulses of light.
2. Electrical voltages along a copper wire.
3. Radio waves.
4. Sound waves.
5. Water pressure.

**Correct:** 1

**Solution:**
**Step:** Recall the three guided media. Twisted pair and coaxial cable carry electrical signals on copper, and optical fibre carries light.
**Step:** In a fibre, each bit is a pulse of light travelling down a glass strand, which is why the signal is so clean.
**Step:** Option 2 describes copper cables, option 3 is wireless, and options 4 and 5 are not used for data links.

---

:: id=links-and-media-08 kp=links-and-media d=2 section=links-and-media-sec2
? Why do wireless links need so much work at the physical layer?

1. The signals fade with distance, are reflected or blocked by objects, and pick up noise from motors and microwave ovens.
2. Wireless uses very slow clocks.
3. Wireless signals cannot be broadcast.
4. Wireless is always encrypted.
5. Wireless needs a separate cable per device.

**Correct:** 1

**Solution:**
**Step:** Recall that wireless is a harsh environment, since there is no wire to confine the signal.
**Step:** Radio signals fade as they travel, bounce off or are blocked by objects, and suffer interference from noise sources such as motors and microwave ovens. Getting bits through reliably therefore needs a lot of work at the physical layer.
**Step:** Option 3 is backwards, since wireless transmissions are broadcast. Options 2, 4 and 5 invent reasons.

---

:: id=links-and-media-09 kp=links-and-media d=2 section=links-and-media-sec2
? Which statement about copper twisted pair is correct?

1. It carries Ethernet and DSL, and is susceptible to electromagnetic noise.
2. It carries light pulses.
3. It is a wireless medium.
4. It always runs at hundreds of Gbps.
5. It is used only for cable access.

**Correct:** 1

**Solution:**
**Step:** Recall that twisted pair is two insulated copper wires twisted together. It once carried only telephone signals and now also carries Ethernet and DSL.
**Step:** Its rates are hundreds of Mbps up to Gbps, and the copper picks up electromagnetic noise. Option 1 states all of that.
**Step:** Option 2 is fibre, option 3 is wrong because twisted pair is a wire, option 4 is far above its rates, and option 5 mixes it up with coaxial cable.

---

:: id=links-and-media-10 kp=links-and-media d=3 section=links-and-media-sec1
? A host sends packets of 12,000 bits. On link X (R = 100 Mbps) and link Y (R = 25 Mbps), how do the push-in times compare?

1. Link Y takes 4 times longer than link X.
2. Link X takes 4 times longer than link Y.
3. They take the same time, because L is the same.
4. Link Y takes 16 times longer.
5. Link Y takes 2 times longer.

**Correct:** 1

**Solution:**
**Step:** The time is L / R. L is the same for both, so only R matters.
**Step:** The ratio of rates is 100 / 25 = 4, so link X is 4 times faster. Time is inversely proportional to R, so link Y takes 4 times longer.
**Step:** Option 2 reverses it. Option 3 ignores R.
**Step:** Options 4 and 5 give ratios that do not match 100 / 25. So link Y takes 4 times longer.

---

:: id=links-and-media-11 kp=links-and-media d=3 section=links-and-media-sec1
? A file is cut into more, smaller packets (but the same total bits) and sent over one link. Which statement about the **transmission time of one packet** is correct?

1. Each packet takes less time to push in than the larger ones would, because L is smaller.
2. Each packet takes more time, because there are more of them.
3. The time per packet is unchanged, because R is the same.
4. The time per packet is unchanged, because the total bits are the same.
5. Smaller packets make the link faster.

**Correct:** 1

**Solution:**
**Step:** The time to push one packet is L / R. Making packets smaller reduces L.
**Step:** R is the link's rate and does not change, so each smaller packet takes less time.
**Step:** The total time to send all the packets is a different question. Option 2 mixes in the number of packets, and option 3 and option 4 ignore that L changed.
**Step:** Option 5 is wrong because the link rate R is a property of the link, not of the packets. So each packet takes less time.

---

:: id=links-and-media-12 kp=links-and-media d=3 section=links-and-media-sec2
? A server farm needs a cable between two racks, 2 metres apart, at 10 Gbps. Cost matters most. Which is the best match?

1. Twisted pair or a similar copper cable, because it is cheap and the distance is short.
2. A geostationary satellite link.
3. Bluetooth.
4. A cellular link.
5. Coaxial cable from the cable operator.

**Correct:** 1

**Solution:**
**Step:** The requirements are a short run, a high rate and low cost.
**Step:** Copper cables are cheap compared with fibre, whose transmitters and receivers cost more, and short distances limit the noise problems of copper.
**Step:** A satellite adds about 270 ms of delay and lower rates. Bluetooth and cellular are wireless and slower.
**Step:** Cable-operator coaxial cable is for access, not rack-to-rack links. Copper fits best.

---

:: id=links-and-media-13 kp=links-and-media d=3 section=links-and-media-sec2
? Why does an Internet connection through a geostationary satellite feel "laggy" even when its transmission rate is tens of Mbps?

1. The propagation delay to a geostationary satellite is noticeable, about 270 ms.
2. The transmission rate R of a satellite is always smaller than 1 Kbps.
3. A satellite link has to be shared between all packets.
4. Satellites are wired.
5. Satellites use fibre.

**Correct:** 1

**Solution:**
**Step:** Recall that the delay of a link has more than one part. The transmission time is L / R, and the propagation delay is the time for a bit to travel from sender to receiver.
**Step:** A geostationary satellite is so far away that the propagation delay alone is about 270 ms, which is noticeable however fast the link is.
**Step:** Option 2 contradicts the tens-of-Mbps rate. Option 3 is not the explanation.
**Step:** Options 4 and 5 are wrong because a satellite link is wireless. So the propagation delay explains the lag.

---

:: id=links-and-media-14 kp=links-and-media d=3 section=links-and-media-sec2
? Which statements about wireless transmissions are true?

1. They are broadcast, so any nearby device might receive them.
2. They raise eavesdropping and interference concerns.
3. Signals may be reflected off or blocked by objects.
4. Wireless always has a lower bit error rate than fibre.
5. Wireless needs no frequency band.

**Correct:** 1, 2, 3

**Solution:**
**Step:** Recall the nature of a wireless link. Bits are carried by a signal in some frequency band of the electromagnetic spectrum, with no wire to confine it.
**Step:** Because the signal spreads, any device nearby may receive it, which raises eavesdropping and interference concerns. Objects can reflect or block the signal.
**Step:** Option 4 is false, since fibre has very low error rates.
**Step:** Option 5 is false, since every wireless link uses a frequency band. The answer is options 1, 2 and 3.

---

:: id=links-and-media-15 kp=links-and-media d=4 section=links-and-media-sec1
? Two packets of equal length L are sent into one link of rate R, one after the other, back to back. How long does the **second** packet take to be completely pushed into the link, counting from the moment the first packet started?

1. 2L / R, because the link pushes in one packet at a time at rate R.
2. L / R, because the packets are pushed in at the same time.
3. L / (2R), because two packets double the rate.
4. 2L / R only if the packets are different hosts.
5. It cannot be known without the propagation delay.

**Correct:** 1

**Solution:**
**Step:** Recall that a link pushes bits in at rate R, so one packet of L bits takes L / R seconds.
**Step:** The second packet can only start once the first one has been fully pushed in, since the link has one rate R and bits go in one after another.
**Step:** So the first finishes at L / R and the second at L / R + L / R = 2L / R.
**Step:** Option 2 treats the link as having separate lanes. Option 3 wrongly doubles R. Option 4 adds an irrelevant condition, and option 5 mixes in propagation delay, which is a different delay.

---

:: id=links-and-media-16 kp=links-and-media d=4 section=links-and-media-sec2
? A hospital wants to connect a ward to the main building 300 metres away with a link that must be reliable and very fast. Cost is not the main concern. Which choice is best, and why?

1. Optical fibre, because it has very high rates and very low error rates.
2. Bluetooth, because it replaces cables.
3. A satellite link, because it needs no cable.
4. Wi-Fi, because it is standardised.
5. Twisted pair, because it is immune to noise.

**Correct:** 1

**Solution:**
**Step:** List the needs: reliable (low error rates), very fast, and cost not the main concern.
**Step:** Optical fibre carries light at hundreds of Gbps with very low error rates. Its drawback is that its transmitters and receivers cost more, which matters less here.
**Step:** Bluetooth has a range of only 5 to 10 metres, so it cannot cover 300 metres. A satellite adds about 270 ms of delay and wireless errors. Wi-Fi is subject to fading and interference.
**Step:** Twisted pair is susceptible to electromagnetic noise, so option 5's claim is false. Fibre is the best choice.

---

:: id=links-and-media-17 kp=links-and-media d=4 section=links-and-media-sec2
? A student says: "Wireless is the best medium, because it needs no cables and so avoids all the problems of wires." Which problems does the student overlook?

1. Fading, blocking by objects and noise from motors and microwaves.
2. Broadcast transmissions that other devices can receive.
3. Generally lower rates than fibre.
4. That wireless never works indoors.
5. That wireless needs a copper wire anyway.

**Correct:** 1, 2, 3

**Solution:**
**Step:** Test the claim by listing the costs of leaving the wire. Without a physical medium, the signal is exposed to the environment.
**Step:** Signals fade with distance, are reflected or blocked by objects, and pick up noise, so errors are more likely. They are also broadcast, so nearby devices can receive them, which raises eavesdropping and interference concerns. Wireless links also run at lower rates than fibre.
**Step:** Option 4 is too strong, since Wi-Fi works indoors.
**Step:** Option 5 is false, since the radio link itself does not need a wire. The answer is options 1, 2 and 3.

---

:: id=links-and-media-18 kp=links-and-media d=5 section=links-and-media-sec1
? A sender has a 1,200,000-bit file to send in packets of L = 12,000 bits over a link with R = 12 Mbps. Which statements are correct?

1. The file needs 100 packets.
2. Pushing one packet into the link takes 1 ms.
3. Pushing all packets, one after another, takes 100 ms.
4. If R is doubled to 24 Mbps, the time for all packets drops to 50 ms.
5. If L is doubled, the number of packets doubles.

**Correct:** 1, 2, 3, 4

**Solution:**
**Step:** Count packets: 1,200,000 / 12,000 = 100 packets, so option 1 is true.
**Step:** One packet takes L / R = 12,000 / 12,000,000 = 0.001 s = 1 ms, so option 2 is true.
**Step:** One after another, 100 packets take 100 x 1 ms = 100 ms, so option 3 is true. At R = 24 Mbps each packet takes 0.5 ms, so all 100 take 50 ms, which makes option 4 true.
**Step:** If L doubles, the file needs half as many packets, not twice as many, so option 5 is false.
**Step:** The correct options are 1, 2, 3 and 4.

---

:: id=links-and-media-19 kp=links-and-media d=5 section=links-and-media-sec2
? A company chooses between fibre (cost: high; rate: hundreds of Gbps; error rate: very low) and Wi-Fi (cost: low; rate: hundreds of Mbps; error rate: higher) for each of three jobs: a backbone between two data centres, laptops in a meeting room, and a printer cable between desks. Which allocation fits best?

1. Fibre for the data-centre backbone; Wi-Fi for the meeting-room laptops; copper cable for the desk printer.
2. Wi-Fi for the backbone; fibre for the laptops; copper for the printer.
3. Wi-Fi for all three, because it needs no cables.
4. Fibre for all three, because it has the lowest error rate.
5. Copper for the backbone, because it is cheapest.

**Correct:** 1

**Solution:**
**Step:** Match each job to the property that matters most for it. The backbone needs maximum rate and the lowest error rate.
**Step:** The meeting-room laptops need mobility and no cables, and tolerate Wi-Fi's lower rate and higher error rate.
**Step:** A printer cable between desks needs only a modest rate over a short distance, so cheap copper is enough.
**Step:** Option 2 puts the fast job on a slow, error-prone medium. Option 3 and option 4 ignore cost and mobility trade-offs. Option 5 chooses cost over the rate and error rate the backbone needs.
**Step:** So option 1 is the best allocation.

---

:: id=links-and-media-20 kp=links-and-media d=5 section=links-and-media-sec2
? A user says their satellite Internet has "fast speed but slow response". A technician explains using two quantities. Which explanation is correct?

1. The transmission rate R is high (bits are pushed in quickly), but the propagation delay to a geostationary satellite is about 270 ms, which makes responses slow.
2. R is low, so downloads are slow, and the propagation delay is zero.
3. Both R and propagation delay are determined by the packet length L.
4. Propagation delay depends on R, so a high R removes it.
5. The satellite link is wired and shares a cable with neighbours.

**Correct:** 1

**Solution:**
**Step:** Separate the two ideas in the user's complaint. "Fast speed" is the transmission rate R. "Slow response" is the time between sending and getting a reply.
**Step:** On a satellite link R can be tens of Mbps, so bulk data goes quickly. But a signal to a geostationary satellite and back must travel a very long way, giving a propagation delay of about 270 ms each way, which delays every reply.
**Step:** Option 2 claims a low R, which contradicts the user.
**Step:** Option 3 and option 4 confuse the two quantities, since propagation delay does not depend on R or L.
**Step:** Option 5 is false because satellite is wireless. So option 1 explains both observations.

:: id=access-networks-01 kp=access-networks d=2 section=access-networks-sec2
? **From K&R Knowledge Check §1.2 Q1 (matching, Ethernet).** Match the access network with the approximate speeds that a subscriber might experience. Which description matches **Ethernet**?

1. Wireless, up to 10's Kbps per device.
2. Wired. Up to 1 Tbps per link.
3. Wired. Up to 10's of Mbps downstream per user.
4. Wired. Up to 100's Gbps per link.
5. Wireless. Up to 10's Mbps per device.

**Correct:** 4

**Solution:**
**Step:** Recall that Ethernet is a wired technology, so the match must be one of the wired descriptions. In a home or office it runs at 100 Mbps or 1 Gbps, and in data centres at hundreds of Gbps per link.
**Step:** Option 4, "wired, up to 100's Gbps per link", covers that whole range, so it is the match for Ethernet.
**Step:** Options 1 and 5 are wireless, so they cannot describe a cable. Option 3 describes a downstream-per-user rate such as DSL. Option 2 gives a rate (up to 1 Tbps) that is higher than any Ethernet link in the chapter.

---

:: id=access-networks-02 kp=access-networks d=2 section=access-networks-sec2
? **From K&R Knowledge Check §1.2 Q1 (matching, 802.11 WiFi).** Match the access network with the approximate speeds that a subscriber might experience. Which description matches **802.11 Wi-Fi**?

1. Wired. Up to 10's of Mbps downstream per user.
2. Wireless, up to 10's Kbps per device.
3. Wireless. 10's to 100's of Mbps per device.
4. Wired. Up to 100's Gbps per link.
5. Wired. Up to 10's to 100's of Mbps downstream per user.

**Correct:** 3

**Solution:**
**Step:** Recall that Wi-Fi (the IEEE 802.11 family) is a wireless LAN. It reaches roughly 10 to 100 metres from an access point at about 11 to 450 Mbps.
**Step:** That is "tens to hundreds of Mbps per device", which is option 3.
**Step:** Options 1, 4 and 5 are wired, so they cannot be Wi-Fi. Option 2 is wireless but only tens of Kbps, far below what Wi-Fi delivers.

---

:: id=access-networks-03 kp=access-networks d=2 section=access-networks-sec1
? **From K&R Knowledge Check §1.2 Q1 (matching, cable access network).** Match the access network with the approximate speeds that a subscriber might experience. Which description matches a **cable access network**?

1. Wired. Up to 10's of Mbps downstream per user.
2. Wired. Up to 10's to 100's of Mbps downstream per user.
3. Wireless. 10's to 100's of Mbps per device.
4. Wired. Up to 1 Tbps per link.
5. Wireless. Up to 10's Mbps per device.

**Correct:** 2

**Solution:**
**Step:** Recall that cable uses a physical cable to the home, so the match is wired, and it is asymmetric, so the rate is quoted per user in the downstream direction.
**Step:** Typical cable rates are 40 Mbps to 1.2 Gbps downstream. That is tens to hundreds of Mbps, which is option 2.
**Step:** Option 1 gives a lower range that fits DSL better. Options 3 and 5 are wireless. Option 4 is a link rate that no home access network reaches.

---

:: id=access-networks-04 kp=access-networks d=2 section=access-networks-sec1
? **From K&R Knowledge Check §1.2 Q1 (matching, Digital Subscriber Line).** Match the access network with the approximate speeds that a subscriber might experience. Which description matches **Digital Subscriber Line (DSL)**?

1. Wired. Up to 10's of Mbps downstream per user.
2. Wired. Up to 10's to 100's of Mbps downstream per user.
3. Wireless, up to 10's Kbps per device.
4. Wired. Up to 100's Gbps per link.
5. Wireless. 10's to 100's of Mbps per device.

**Correct:** 1

**Solution:**
**Step:** Recall that DSL reuses the telephone line, so it is wired, and it is asymmetric, so the rate is quoted downstream per user.
**Step:** Typical DSL rates are 24 to 52 Mbps downstream. That is tens of Mbps, which is option 1.
**Step:** Option 2 includes hundreds of Mbps, which is what cable can reach but DSL typically cannot. Options 3 and 5 are wireless, and option 4 is a data-centre-scale link rate.

---

:: id=access-networks-05 kp=access-networks d=2 section=access-networks-sec2
? **From K&R Knowledge Check §1.2 Q1 (matching, 4G cellular LTE).** Match the access network with the approximate speeds that a subscriber might experience. Which description matches **4G cellular LTE**?

1. Wired. Up to 10's of Mbps downstream per user.
2. Wireless, up to 10's Kbps per device.
3. Wireless. 10's to 100's of Mbps per device.
4. Wired. Up to 100's Gbps per link.
5. Wireless. Up to 10's Mbps per device.

**Correct:** 5

**Solution:**
**Step:** Recall that cellular access is wireless and operated by a mobile carrier. A user typically gets 1 to tens of Mbps.
**Step:** That is "wireless, up to tens of Mbps per device", which is option 5.
**Step:** Option 3 is the Wi-Fi description with hundreds of Mbps. Option 2 is far too slow for 4G. Options 1 and 4 are wired.

---

:: id=access-networks-06 kp=access-networks d=1 section=access-networks-sec1
? What does an **access network** connect?

1. A host or a home or office network to the first router on its path into the Internet.
2. Two tier-1 ISPs to each other.
3. Every router in the Internet to every other router.
4. A web server to its database.
5. A phone to its charger.

**Correct:** 1

**Solution:**
**Step:** Recall the definition. An access network is the first hop: it connects an end system, or a home or office network, to the first router on its path into the larger Internet.
**Step:** Option 1 says exactly that, so it is the answer.
**Step:** Option 2 describes a link between backbone networks, option 3 describes the whole Internet rather than one access network, and options 4 and 5 are not network connections to the Internet at all.

---

:: id=access-networks-07 kp=access-networks d=1 section=access-networks-sec1
? In a cable access network, how do the signals of different homes avoid interfering with each other?

1. Each is sent on a different frequency, as with FM radio stations (frequency division multiplexing).
2. Each home uses its own physical cable all the way to the head end.
3. Homes take turns sending, one second each.
4. Each home sends only at night.
5. They do interfere, and the head end sorts them out afterwards.

**Correct:** 1

**Solution:**
**Step:** Recall that a cable joins many homes to a single head end, and the signals share it.
**Step:** The cable is divided into frequency bands, like FM radio stations, so signals at different frequencies do not interfere. This is frequency division multiplexing (FDM).
**Step:** Option 2 would be a dedicated line, which is DSL's property. Options 3 and 4 invent schedules that cable does not use, and option 5 contradicts the point of using separate frequencies.

---

:: id=access-networks-08 kp=access-networks d=2 section=access-networks-sec1
? Which of these statements about cable and DSL access are true?

1. Cable users may have to share a frequency with neighbours.
2. A DSL line goes to a central office without sharing capacity with neighbours on that stretch.
3. Both cable and DSL are typically asymmetric, with faster downstream than upstream.
4. DSL rate does not depend on the length of the line.
5. Cable access is dedicated to one home, so neighbours never affect it.

**Correct:** 1, 2, 3

**Solution:**
**Step:** Recall the two residential types. Cable is a shared medium divided by frequency, and DSL is a dedicated line over the telephone wire to the central office.
**Step:** Options 1 and 2 state exactly that. Option 3 is also true: both are designed with more downstream capacity because homes consume more data than they produce.
**Step:** Option 4 is false because DSL rates depend strongly on distance to the central office. Option 5 is false because cable is shared. The answer is options 1, 2 and 3.

---

:: id=access-networks-09 kp=access-networks d=2 section=access-networks-sec1
? Why are residential access networks usually **asymmetric**, with higher downstream than upstream rates?

1. Households tend to consume more data than they produce.
2. Wires can only carry data in one direction at a time.
3. Upstream signals travel further than downstream ones.
4. Regulations forbid fast uploads.
5. Asymmetry only happens when the neighbours are online.

**Correct:** 1

**Solution:**
**Step:** Recall what asymmetric means: the downstream direction (to the home) has a higher rate than the upstream direction (from the home).
**Step:** The design follows typical use: people mostly watch, browse and download, and produce less data than they take in. So more capacity is given to the downstream direction.
**Step:** Option 2 and option 3 are physical claims that are not the reason. Option 4 invents a regulation, and option 5 confuses asymmetry with sharing.

---

:: id=access-networks-10 kp=access-networks d=3 section=access-networks-sec1
? Priya lives 4 miles from the nearest telephone central office. Her building has an old copper phone line, and she asks for DSL. What is the most likely outcome?

1. DSL probably won't work, because the line is longer than about three miles.
2. DSL works at full speed, because the line is dedicated.
3. DSL works but is shared with her neighbours, so it is slow.
4. DSL works at cable speeds, because copper is the same wire.
5. DSL works only for uploads.

**Correct:** 1

**Solution:**
**Step:** Recall the two properties of DSL. The line is dedicated to the home, and the rate depends strongly on the distance from the central office.
**Step:** Priya's line is 4 miles, which is beyond the practical limit of about three miles, so the signal is too weak to carry DSL.
**Step:** Being dedicated does not help when the line is too long, so option 2 is wrong. Option 3 mixes DSL up with cable, whose capacity is the one shared with neighbours.
**Step:** Option 4 ignores that DSL rates fall with distance, and option 5 makes up a direction rule. So option 1 is the likely outcome.

---

:: id=access-networks-11 kp=access-networks d=3 section=access-networks-sec1
? Every evening at 8 pm, a cable customer's video calls stutter, but a friend on DSL in the same street has no problem at the same hour. What is the most likely cause?

1. The cable is shared, and neighbours on the same frequency are using much of its capacity at that hour.
2. DSL uses fibre, which is faster.
3. Cable is wireless, so evening weather affects it.
4. DSL uses broadcast, so everyone gets the same speed.
5. The friend's modem is a router.

**Correct:** 1

**Solution:**
**Step:** Look at what is different. The symptom depends on the time of day, and only the cable user suffers.
**Step:** A cable access network is a shared medium, so when many neighbours use it at the same time, each gets less. DSL uses a dedicated line to the central office, so the friend's share does not fall.
**Step:** Option 2 is false because DSL uses twisted-pair copper. Option 3 is false because cable is a wire. Option 4 reverses the facts, and option 5 is not an explanation.
**Step:** So the sharing of the cable explains the symptom.

---

:: id=access-networks-12 kp=access-networks d=3 section=access-networks-sec2
? What is the main job of a home **modem**, compared with the home **router**?

1. The modem sits at the end of the cable or DSL link; the router connects the home's wired and Wi-Fi devices to it.
2. The modem stores web pages; the router makes Wi-Fi faster.
3. The modem is a host; the router is a link.
4. The modem and router are always two separate boxes.
5. The modem assigns a frequency to each neighbour.

**Correct:** 1

**Solution:**
**Step:** Recall the home network picture. A cable or DSL link comes in from the ISP, and at the house end there is a modem (modulator-demodulator).
**Step:** The router is connected to the modem and has wired Ethernet and wireless links to the devices in the home.
**Step:** So the modem handles the access link and the router serves the inside of the home. Often both are in one box, which rules out option 4.
**Step:** Options 2, 3 and 5 invent roles: neither device stores web pages, and the modem does not assign frequencies to neighbours.

---

:: id=access-networks-13 kp=access-networks d=1 section=access-networks-sec2
? Which organisation standardises Wi-Fi?

1. The IEEE, in the 802.11 family of protocols.
2. The IETF, in its RFCs.
3. The mobile carriers, in their contracts.
4. Each ISP separately.
5. Nobody. Wi-Fi has no standard.

**Correct:** 1

**Solution:**
**Step:** Recall that Wi-Fi is a wireless LAN technology, defined by a protocol family numbered 802.11.
**Step:** That family is standardised by the IEEE, not by the IETF, which writes the Internet's own protocols as RFCs.
**Step:** Options 3 and 4 name parties that run networks, not the standards body. Option 5 is wrong because the standard is what lets devices from different makers interoperate.

---

:: id=access-networks-14 kp=access-networks d=3 section=access-networks-sec2
? A farmer needs Internet access at a field 5 km from the nearest cell tower, with no Wi-Fi access point nearby. Which access type can possibly reach the field?

1. Cellular, because base stations reach tens of kilometres.
2. Wi-Fi, because it reaches several kilometres.
3. Bluetooth, because it replaces cables.
4. Twisted-pair Ethernet, because it needs no tower.
5. None of these, because wireless is always limited to 10 metres.

**Correct:** 1

**Solution:**
**Step:** Compare the ranges. Wi-Fi reaches about 10 to 100 metres from its access point, and Bluetooth only about 5 to 10 metres. Cellular reaches tens of kilometres from the base station.
**Step:** The field is 5 km from the tower, which is well inside cellular range and far beyond Wi-Fi or Bluetooth range.
**Step:** Twisted pair would need a physical cable the whole way, and the question rules out running one.
**Step:** Option 5 gives a limit that does not apply to cellular. So cellular is the answer.

---

:: id=access-networks-15 kp=access-networks d=3 section=access-networks-sec2
? How does a typical **enterprise network** differ from a home network?

1. It has many switches and routers to handle a large number of devices, with both Ethernet and Wi-Fi.
2. It uses only Wi-Fi.
3. It has no routers.
4. It is always cellular.
5. It connects only one device.

**Correct:** 1

**Solution:**
**Step:** Recall that a home network is one modem and router (often in one box) serving a few devices over Ethernet and Wi-Fi.
**Step:** An enterprise network is like that on a larger scale: still Ethernet plus Wi-Fi, but with many switches and routers to serve the large number of devices.
**Step:** Options 2 and 4 restrict the network to a single technology, which is not so.
**Step:** Option 3 contradicts the need for routers, and option 5 contradicts the idea of a network. So option 1 is the difference.

---

:: id=access-networks-16 kp=access-networks d=4 section=access-networks-sec2
? Classify each of these into the three families of access network (residential, institutional, mobile). Which statements are correct?

1. A cable link into a house is residential.
2. A university campus network is institutional.
3. A 4G cellular link is mobile.
4. A DSL line is mobile because the phone is analog.
5. A company's office network is residential because staff live nearby.

**Correct:** 1, 2, 3

**Solution:**
**Step:** Recall the three families. Residential networks serve homes, institutional networks are run by companies, schools or municipalities, and mobile networks are run by cellular carriers.
**Step:** A cable link into a house is residential, a university campus network is institutional, and a 4G link is run by a mobile carrier, so it is mobile.
**Step:** A DSL line is another residential access network, so option 4 is wrong. A company's office network is institutional whatever the staff's addresses, so option 5 is wrong.
**Step:** So options 1, 2 and 3 are correct.

---

:: id=access-networks-17 kp=access-networks d=4 section=access-networks-sec1
? A customer on a plan advertising "500 Mbps down, 20 Mbps up" says: "Uploading photos is 25 times slower than downloading them, so my modem must be faulty." What is the best reply?

1. The plan is asymmetric by design, because residential users tend to download far more than they upload.
2. The modem is faulty, because upload and download rates must be equal.
3. Cable is symmetric, so the fault is in the cable.
4. The plan is dedicated, so upload should match download.
5. Wi-Fi caps uploads at 20 Mbps.

**Correct:** 1

**Solution:**
**Step:** Read the plan: 500 Mbps downstream and 20 Mbps upstream, a ratio of 25 to 1.
**Step:** Residential access networks are designed to be asymmetric because households consume more data than they produce. So the customer's observation matches the plan and is not a fault.
**Step:** Option 2 and option 3 assume symmetry, which cable and DSL typically do not offer. Option 4 is false: dedicated capacity does not mean equal directions.
**Step:** Option 5 invents a Wi-Fi cap. The best reply is option 1.

---

:: id=access-networks-18 kp=access-networks d=4 section=access-networks-sec1
? A block of 60 flats is served either by one shared cable or by 60 individual DSL lines of 2 miles each to the central office. At peak hour every household streams video. Which statement is most accurate?

1. Cable users compete for shared capacity and may see slowdowns, while each DSL user keeps a dedicated line (at a distance-limited rate).
2. DSL users compete for shared capacity, while cable users each have a dedicated line.
3. Both are shared and behave identically.
4. Neither is affected by the number of users.
5. DSL is faster than cable in every case.

**Correct:** 1

**Solution:**
**Step:** Recall how each is built. Cable is a shared medium, with frequencies divided among the homes on that cable. DSL gives each home its own twisted-pair line to the central office.
**Step:** At peak hour all 60 households use their link. On the shared cable, the total capacity is divided among them, so each may get less. On DSL, each line is dedicated, so the number of neighbours does not change a household's share of its own line.
**Step:** DSL rates depend on distance, and 2 miles is within the limit, so each household gets a rate set by its own line.
**Step:** Option 2 swaps the two. Option 3 and option 4 ignore the difference. Option 5 overclaims, since cable can reach higher peak rates.

---

:: id=access-networks-19 kp=access-networks d=5 section=access-networks-sec2
? An office has 300 desks. Each desk has a wired connection. Visitors use Wi-Fi in a meeting room 20 metres away from the nearest access point. Staff phones also use the carrier's 4G network on the pavement outside. Which statements are correct?

1. The wired desks are most likely to see rates of 100 Mbps to 1 Gbps.
2. Wi-Fi in the meeting room is within the usual range of an access point (about 10 to 100 metres).
3. The phones outside use a base station, and cellular rates are typically lower per user than wired Ethernet.
4. The office needs several switches and routers for 300 desks.
5. The 4G network is standardised by the IEEE as 802.11.

**Correct:** 1, 2, 3, 4

**Solution:**
**Step:** Take each statement against the chapter's facts. Wired Ethernet in offices runs at 100 Mbps or 1 Gbps, so option 1 is true.
**Step:** Wi-Fi reaches roughly 10 to 100 metres from an access point, and the meeting room is 20 metres away, so option 2 is true.
**Step:** Phones on 4G connect through a cellular base station operated by the carrier, at about 1 to tens of Mbps per user, below wired Ethernet. So option 3 is true.
**Step:** An enterprise network typically has multiple switches and routers to handle many devices, so option 4 is true.
**Step:** Option 5 is false. 802.11 is the family of Wi-Fi standards, and cellular networks are run by carriers under their own standards. So the answer is options 1, 2, 3 and 4.

---

:: id=access-networks-20 kp=access-networks d=5 section=access-networks-sec1
? A student writes: "DSL is slower than cable, so cable is always the better choice for a household." Which of these points shows the flaw in this argument?

1. Cable is shared with neighbours, so its actual speed at busy hours can be lower than its peak, while DSL is dedicated.
2. DSL is wireless, so it is more flexible.
3. Cable cannot be installed anywhere that DSL works.
4. DSL has no distance limit.
5. DSL and cable run at exactly the same speeds.

**Correct:** 1

**Solution:**
**Step:** Identify the claim: cable is "always" better because DSL's typical rates are lower. The word "always" is what needs to be tested.
**Step:** A cable's rated speed is what one user can get when the cable is free. Because the cable is shared, the speed at busy hours can fall.
**Step:** DSL's capacity is dedicated, although it depends on distance from the central office. So which is better depends on the household's situation, not on peak rates alone.
**Step:** Option 2 is false because DSL runs over copper phone wire. Option 3 invents a restriction. Option 4 is false because DSL has a distance limit of about three miles, and option 5 is contradicted by the typical rates.
**Step:** So the flaw is the one in option 1.

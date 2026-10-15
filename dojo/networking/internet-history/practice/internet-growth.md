:: id=internet-growth-01 kp=internet-growth d=1 section=internet-growth-sec1
? What does the **Domain Name System (DNS)** do?

1. It maps a human-readable host name to an IP address.
2. It sends email between servers.
3. It slows down a sender when the network is congested.
4. It draws the pages of a website.
5. It connects a phone to a Wi-Fi access point.

**Correct:** 1

**Solution:**
**Step:** DNS was developed in 1983. People prefer names such as gaia.cs.umass.edu, but the network forwards packets using IP addresses.
**Step:** DNS is the system that maps a name to the 32-bit IP address.
**Step:** Email belongs to SMTP, rate control to TCP congestion control, and page drawing to the browser.

---

:: id=internet-growth-02 kp=internet-growth d=1 section=internet-growth-sec1
? What is **SMTP**?

1. The Internet's email protocol, developed in 1982.
2. The protocol for web pages.
3. A link-layer protocol of Ethernet.
4. A kind of cellular network.
5. A type of firewall.

**Correct:** 1

**Solution:**
**Step:** SMTP stands for Simple Mail Transfer Protocol and it was developed in 1982.
**Step:** It is still the defining protocol for email, and it is an application-layer protocol.
**Step:** The protocol for web pages is HTTP, which came later with the Web.

---

:: id=internet-growth-03 kp=internet-growth d=1 section=internet-growth-sec2
? Who invented the World Wide Web, and where?

1. Tim Berners-Lee, at CERN, in the early 1990s.
2. Bob Metcalfe, at MIT, in 1976.
3. Vint Cerf, at ARPA, in 1974.
4. Len Kleinrock, at UCLA, in 1961.
5. Ray Tomlinson, at ARPA, in 1972.

**Correct:** 1

**Solution:**
**Step:** The lecture says the Web was invented at CERN by Tim Berners-Lee in the early 1990s, building on hypertext ideas from the 1940s.
**Step:** The other names match other events: Ethernet (Metcalfe), internetworking (Cerf and Kahn), queueing theory for packets (Kleinrock) and email (Tomlinson).
**Step:** Matching each person to his contribution is a quick way to fix the timeline in memory.

---

:: id=internet-growth-04 kp=internet-growth d=1 section=internet-growth-sec2
? Which are the four key components of the Web?

1. HTML, HTTP, a web server and a browser.
2. TCP, UDP, IP and DNS.
3. Router, switch, modem and cable.
4. Frame, datagram, segment and message.
5. Firewall, sniffer, botnet and password.

**Correct:** 1

**Solution:**
**Step:** A web page is written in HTML, transferred with the application-layer protocol HTTP, stored on a web server and displayed by a browser.
**Step:** Those are the four key components named in the lecture.
**Step:** The other lists belong to other topics: transport and network protocols, devices, data units and security.

---

:: id=internet-growth-05 kp=internet-growth d=1 section=internet-growth-sec3
? Since 2017, what is true about the devices connected to the Internet?

1. There are more mobile devices than fixed devices.
2. There are more fixed devices than mobile devices.
3. There are no mobile devices.
4. All devices are fixed.
5. Mobile devices cannot use Wi-Fi.

**Correct:** 1

**Solution:**
**Step:** The lecture highlights the rise of smartphones and the emphasis on mobility.
**Step:** Since 2017, mobile devices outnumber fixed devices connected to the Internet.
**Step:** Mobile devices use Wi-Fi as well as cellular networks, so the other options are false.

---

:: id=internet-growth-06 kp=internet-growth d=2 section=internet-growth-sec1
? What did the late-1980s extension to TCP add?

1. Host-based congestion control, so a host lowers its sending rate when it notices loss or delay from congestion.
2. Email delivery.
3. A map of names to addresses.
4. Encryption of all packets.
5. A new physical medium.

**Correct:** 1

**Solution:**
**Step:** Congestion shows up as packet loss and growing delay.
**Step:** The extension to TCP lets each sending host notice this and decrease its sending rate, which relieves the network.
**Step:** Names to addresses is DNS, and email is SMTP, so those are different developments of the same decade.

---

:: id=internet-growth-07 kp=internet-growth d=2 section=internet-growth-sec2
? Which statements about the end of ARPANET and NSFNET are correct?

1. ARPANET was decommissioned in 1991.
2. NSFNET lifted its restrictions on commercial use in the early 1990s.
3. NSFNET was decommissioned in 1995.
4. ISPs, like the tier-1 providers, sprang up to carry backbone traffic.
5. ARPANET and NSFNET are still the only backbones today.

**Correct:** 1, 2, 3, 4

**Solution:**
**Step:** The lecture gives the sequence: ARPANET decommissioned in 1991, NSFNET opening to commercial use, and NSFNET decommissioned in 1995.
**Step:** Commercial ISPs appeared to carry the backbone traffic.
**Step:** Both ARPANET and NSFNET were closed, so option 5 is wrong, and today's Internet is a network of many networks.

---

:: id=internet-growth-08 kp=internet-growth d=2 section=internet-growth-sec1
? Which statement about BITNET, CSNET and NSFNET in the 1980s is correct?

1. They were networks created to link universities and researchers.
2. They were the first web browsers.
3. They were encryption standards.
4. They were wireless standards.
5. They were search engines.

**Correct:** 1

**Solution:**
**Step:** BITNET linked universities in the northeast for email and file transfer. CSNET linked computer science researchers who had no access to ARPANET.
**Step:** NSFNET, from 1986, gave access to the NSF supercomputing centres and became a backbone linking regional networks.
**Step:** None of them was a browser, an encryption standard, a wireless standard or a search engine.

---

:: id=internet-growth-09 kp=internet-growth d=2 section=internet-growth-sec3
? What is the role of software-defined networking (SDN), defined in 2008?

1. It is a new way of controlling networks, which the course studies later.
2. It is the first email protocol.
3. It is the name of the first browser.
4. It is a type of cable.
5. It is the end of the Internet.

**Correct:** 1

**Solution:**
**Step:** The lecture lists SDN among the developments since 2000 and says it will be studied in a later chapter.
**Step:** It is a way of controlling and programming the network, not an application, a cable or the end of the Internet.
**Step:** Email protocols and browsers are 1980s and 1990s developments.

---

:: id=internet-growth-10 kp=internet-growth d=3 section=internet-growth-sec2
? Between 1989 and 1999 the number of hosts grew from 100,000 to about 50 million. About how many times larger is that?

1. About 500 times.
2. About 5 times.
3. About 50 times.
4. About 5,000 times.
5. About 50,000 times.

**Correct:** 1

**Solution:**
**Step:** Divide the later number by the earlier one: 50,000,000 / 100,000.
**Step:** Cancelling five zeros gives 500, so the number of hosts grew 500-fold in ten years.
**Step:** Dividing 50 million by 100,000 is the step where a slip of one factor of 10 gives the wrong options 50 or 5,000.
**Step:** The growth was both in users, with the Web, and in capacity, since backbones went from a few megabits to gigabits per second.

---

:: id=internet-growth-11 kp=internet-growth d=3 section=internet-growth-sec1
? A user types a name such as gaia.cs.umass.edu in the browser. Which 1980s development makes it possible for the network to find the host?

1. DNS, which maps the name to an IP address.
2. SMTP, which maps the name to a file.
3. NSFNET, which draws the page.
4. BITNET, which encrypts the name.
5. TCP congestion control, which assigns the address.

**Correct:** 1

**Solution:**
**Step:** The network forwards packets by IP address, but the user typed a name.
**Step:** Something must translate between the two. That is what DNS does, and it was developed in 1983.
**Step:** SMTP carries email, NSFNET was a backbone network, BITNET linked universities, and congestion control slows a sender. None of these translates names.
**Step:** This is the same mapping the browser uses every time you follow a link: the name is looked up first, and only then are packets sent to the address it returns.

---

:: id=internet-growth-12 kp=internet-growth d=3 section=internet-growth-sec2
? Which change in the early 1990s turned the Internet from a research network into a commercial one?

1. NSFNET lifted its limits on commercial use, and ISPs began to sell backbone and access service.
2. The Web was banned.
3. ARPANET was created.
4. Ethernet was invented.
5. The telephone network was shut down.

**Correct:** 1

**Solution:**
**Step:** Before this change the acceptable-use policy of the networks said they were not to be used for commercial purposes, not even for advertising.
**Step:** When NSFNET lifted that restriction, companies could sell Internet service, and ISPs such as the tier-1 providers appeared.
**Step:** ARPANET (1967) and Ethernet (1976) were much earlier, and the Web helped the growth rather than being banned.
**Step:** The Web then spread quickly on top of this, because there were now ISPs that anyone could pay to get connected.

---

:: id=internet-growth-13 kp=internet-growth d=3 section=internet-growth-sec3
? Why did large content providers such as Google, Facebook and Microsoft build their own global backbone networks?

1. To bypass the commercial tier-1 ISPs and connect close to end users, for near-instant access to their services.
2. Because tier-1 ISPs were decommissioned in 1995.
3. Because the law forbids ISPs from carrying video.
4. Because Ethernet cannot carry content.
5. To avoid having any users.

**Correct:** 1

**Solution:**
**Step:** Content providers want social media, search and video to respond as quickly as possible for their users.
**Step:** A private backbone lets them reach the access networks near users without crossing the tier-1 ISPs on the way.
**Step:** NSFNET was decommissioned in 1995, not tier-1 ISPs, so option 2 is wrong. The other options invent reasons.
**Step:** In the structure of the network of networks, this puts large content providers next to the ISPs as networks of their own.

---

:: id=internet-growth-14 kp=internet-growth d=3 section=internet-growth-sec3
? Which of the following developments belong to the period from 2000 to the present?

1. Broadband access into homes at tens to hundreds of Mbps.
2. High-speed wireless access: Wi-Fi, 4G and, increasingly, 5G.
3. Enterprises running their services in the cloud.
4. Content providers building their own backbones.
5. The standardisation of TCP and IP.

**Correct:** 1, 2, 3, 4

**Solution:**
**Step:** Sort each development by decade using the lecture.
**Step:** Broadband, high-speed wireless, the cloud and private content backbones are all described as developments since 2000.
**Step:** TCP and IP were standardised in the early 1980s, so option 5 belongs to an earlier period.
**Step:** A good way to remember is to split the lecture into before and after 2000: the 1980s protocols and 1990s Web come first, and broadband, wireless, cloud and SDN come after.

---

:: id=internet-growth-15 kp=internet-growth d=3 section=internet-growth-sec1
? Which application-layer protocols were developed in the early 1980s, and which problems did they solve?

1. SMTP for email (1982) and DNS for names (1983).
2. HTTP for the Web (1982) and HTML for pages (1983).
3. TCP for congestion (1982) and IP for names (1983).
4. NSFNET for email (1982) and BITNET for names (1983).
5. Ethernet for email (1982) and Wi-Fi for names (1983).

**Correct:** 1

**Solution:**
**Step:** The two application-layer protocols named for the early 1980s are SMTP, in 1982, and DNS, in 1983.
**Step:** SMTP solved the problem of moving email between hosts, and DNS solved the problem of using names in place of numerical addresses.
**Step:** HTTP and HTML came with the Web in the early 1990s, and TCP and IP are transport and network protocols. NSFNET and BITNET are networks, and Ethernet and Wi-Fi are link technologies.
**Step:** Each of these also shows a layer in action: both are application-layer protocols that run on top of TCP and IP, so they depended on the network layer being in place first.

---

:: id=internet-growth-16 kp=internet-growth d=4 section=internet-growth-sec2
? The number of hosts grew from 100,000 (1989) to about 50 million (1999). Which average yearly growth fits that, to the nearest simple description?

1. Nearly doubling every year.
2. Growing by 1% a year.
3. Staying the same.
4. Falling by half every year.
5. Growing by exactly 100,000 hosts a year.

**Correct:** 1

**Solution:**
**Step:** The total growth factor over ten years is 50,000,000 / 100,000 = 500.
**Step:** If the number doubled every year, ten years would give 2 to the power 10 = 1,024, and 500 is a little less than that. So the average yearly factor is slightly under 2 (about 1.86).
**Step:** A 1% rise a year would give about 1.1 times in ten years, and 100,000 hosts a year would give only 1.1 million.
**Step:** Staying the same or falling contradicts the growth in the lecture.

---

:: id=internet-growth-17 kp=internet-growth d=4 section=internet-growth-sec1
? Why is it notable that SMTP, DNS and the TCP and IP standards are from the 1980s?

1. Much of the architecture still used today was in place before the Web existed.
2. They were replaced by the Web in the 1990s.
3. They are no longer used.
4. They were invented after the cloud.
5. They were created for smartphones.

**Correct:** 1

**Solution:**
**Step:** TCP and IP were standardised in the early 1980s, SMTP in 1982 and DNS in 1983, all before the Web of the early 1990s.
**Step:** The lecture notes that the protocols of this period are still used today, so the Web was built on a stack that already existed.
**Step:** The Web did not replace them. It used them: HTTP runs over TCP and IP, and the browser uses DNS to find the server.
**Step:** The cloud and smartphones came decades later.

---

:: id=internet-growth-18 kp=internet-growth d=4 section=internet-growth-sec3
? Compare the Internet at the end of the 1980s and in the late 1990s. Which statement is correct?

1. In the late 1990s there were many more hosts, much faster backbones, and security had become a critical issue.
2. In the late 1990s there were fewer hosts than in the 1980s.
3. Backbones got slower between 1989 and 1999.
4. Security was not a concern in the 1990s.
5. The Web was invented after 1999.

**Correct:** 1

**Solution:**
**Step:** The lecture gives numbers: from about 100,000 hosts in 1989 to about 50 million in 1999, and backbone speeds from a few Mbps to Gbps.
**Step:** At the same time the use of the Web exploded, and network security became a critical issue.
**Step:** The Web was invented in the early 1990s, before 1999.
**Step:** Option 2 fails on the numbers, option 3 fails on the speeds, and option 4 and 5 contradict the lecture's account of the exploding Web.

---

:: id=internet-growth-19 kp=internet-growth d=4 section=internet-growth-sec3
? Which pair correctly describes how access and content changed after 2000?

1. Broadband reached homes at tens to hundreds of Mbps, while content providers built private backbones to get close to users.
2. Access became slower, and content providers shut down.
3. Home access stayed at a few kilobits per second, and the cloud disappeared.
4. Only fixed devices were connected, and backbones were removed.
5. Content providers stopped using the Internet.

**Correct:** 1

**Solution:**
**Step:** There were changes both at the edge and in the core of the network of networks.
**Step:** At the edge, broadband reached the home and wireless access spread. In the core, content providers connected near users with their own backbones.
**Step:** The two changes work together: faster access lets users take advantage of content delivered from nearby.
**Step:** The other options state the opposite of the trends in the lecture.

---

:: id=internet-growth-20 kp=internet-growth d=5 section=internet-growth-sec2
? Put these events in order from earliest to latest: (a) NSFNET is decommissioned, (b) SDN is defined, (c) DNS is developed, (d) ARPANET is decommissioned. Which order is correct?

1. c, d, a, b
2. d, c, a, b
3. c, a, d, b
4. b, c, d, a
5. c, d, b, a

**Correct:** 1

**Solution:**
**Step:** Find the year of each event in the lecture: DNS was developed in 1983, ARPANET was decommissioned in 1991, NSFNET was decommissioned in 1995, and SDN was defined in 2008.
**Step:** Sort the years: 1983, 1991, 1995, 2008. That gives the events in the order c, d, a, b.
**Step:** Check the common slip in option 2, which puts ARPANET before DNS. ARPANET was already running in the 1970s, but its decommissioning came much later, in 1991.
**Step:** Check option 5, which puts SDN before NSFNET's end. SDN is from 2008, well after 1995, so it comes last.
**Step:** The sequence also tells a story: the 1980s protocols come first, then the old research networks are closed as commercial ISPs take over, and new control ideas such as SDN come last.

---

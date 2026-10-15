:: id=network-threats-01 kp=network-threats d=1 section=network-threats-sec1
? What is a **packet sniffer**?

1. A program that records copies of the packets passing by on a shared medium.
2. A router that drops packets with the wrong address.
3. A program that increases a host's sending rate.
4. A device that encrypts packets for the sender.
5. A protocol that tells hosts which route to use.

**Correct:** 1

**Solution:**
**Step:** Think about what a bad actor can do on a shared medium such as a wireless channel. Every device in range receives the signal, so it can keep a copy.
**Step:** A packet sniffer is the tool that records those copies. Wireshark is a well-known example, and it is also used for legitimate study of protocols.
**Step:** The other options describe a filter, a rate control, an encryption device and a routing protocol. None of them records passing traffic.

---

:: id=network-threats-02 kp=network-threats d=1 section=network-threats-sec2
? What is **IP spoofing**?

1. Sending a packet with a false source address so that it appears to come from someone else.
2. Copying the packets that pass by on a wireless channel.
3. Sending so many packets to a server that it cannot answer real users.
4. Encrypting a packet so that nobody can read it.
5. Splitting a message into several packets.

**Correct:** 1

**Solution:**
**Step:** The word spoof means to fake. Spoofing is a fake claim about who a packet comes from.
**Step:** The sender fills in the source address field, so a bad actor who can inject packets can write any address there.
**Step:** Option 2 is sniffing and option 3 is denial of service. Options 4 and 5 are normal operations, not attacks.

---

:: id=network-threats-03 kp=network-threats d=1 section=network-threats-sec3
? What is a **denial-of-service (DoS)** attack?

1. An attack that overloads a server, host or network so that real users cannot be served.
2. An attack that reads passwords from packets on a shared channel.
3. An attack that changes the contents of a message on its way.
4. An attack that guesses the encryption key of a message.
5. An attack that sends an email claiming to be from a bank.

**Correct:** 1

**Solution:**
**Step:** The name says what the attack aims for: denying service to the legitimate users.
**Step:** It does this by giving the target so much work, such as fake HTTP requests or packets that need heavy processing, that it cannot keep up with real requests.
**Step:** Option 2 is sniffing, option 3 is tampering, option 4 attacks encryption and option 5 is phishing.

---

:: id=network-threats-04 kp=network-threats d=1 section=network-threats-sec1
? Why did the original Internet architecture have so little security?

1. It was designed for a group of mutually trusting users, and security was not a critical design criterion.
2. Its designers did not know that computers could be misused at all.
3. Security cannot be added to any network architecture.
4. The first networks had no links, so there was nothing to protect.
5. Security was left out to make links faster.

**Correct:** 1

**Solution:**
**Step:** The original vision was a group of mutually trusting users attached to a transparent network. In that setting, defending against hostile users was not a design goal.
**Step:** The designers were not naive about security. It was simply not a critical criterion for the use they pictured at the time.
**Step:** Option 3 is wrong because security by design is an active research area, and option 5 gives a reason that nobody claims.

---

:: id=network-threats-05 kp=network-threats d=2 section=network-threats-sec1
? Hosts A, B and C share one wireless channel. B sends a packet to A, and C only listens. What happens to the packet that A receives?

1. It arrives as normal, and A cannot tell that C copied it.
2. It is deleted by C, so A never receives it.
3. It arrives with C's address as the source.
4. It arrives encrypted by C.
5. It arrives twice because C forwards it.

**Correct:** 1

**Solution:**
**Step:** On a shared medium, every device in range receives the signal. C's copy is a second reception of the same signal, not a replacement of it.
**Step:** Nothing in the channel is changed by C listening, so the packet reaches A as sent.
**Step:** Because sniffing is passive, A has no sign of it. This is why it is hard to detect and why protection must come from encryption and not from detection.

---

:: id=network-threats-06 kp=network-threats d=2 section=network-threats-sec2
? A packet arrives at A with the source address "B". What can A conclude from the address alone?

1. Nothing certain: any sender can write any source address in a packet it injects.
2. B certainly sent the packet.
3. The packet was routed along the shortest path from B.
4. The packet was not read by anyone on the way.
5. The packet has the correct contents.

**Correct:** 1

**Solution:**
**Step:** The source address is a field in the packet, written by whoever builds the packet.
**Step:** A bad actor that can inject packets with any content can put B's address there. The field is a claim and not a proof.
**Step:** The address says nothing about the route, about who read the packet, or about whether its contents are correct.

---

:: id=network-threats-07 kp=network-threats d=2 section=network-threats-sec3
? Which of the following are examples of denial-of-service attacks?

1. Flooding a web server with a huge number of fake HTTP requests.
2. Sending a router a continuous stream of packets that require exceptional processing, such as traceroute probes.
3. Copying passwords from packets on a shared wireless channel.
4. Taking over thousands of hosts and making them all send traffic to one victim.
5. Sending a packet with the source address of another host.

**Correct:** 1, 2, 4

**Solution:**
**Step:** A DoS attack works by overloading something with work. Look for the options where the target is made busy.
**Step:** Option 1 overloads a server, option 2 overloads a router with packets that need extra processing, and option 4 is a distributed version (DDoS) of the same idea.
**Step:** Option 3 is sniffing and option 5 is spoofing. They do not overload the target, so they are different attacks.

---

:: id=network-threats-08 kp=network-threats d=2 section=network-threats-sec1
? Which statement about a packet sniffer is true?

1. It is a passive attack, so it changes nothing in the network.
2. It must be placed on the sender's computer to work.
3. It can read only packets addressed to the sniffer.
4. It always slows down the network.
5. It works only on cables and never on wireless channels.

**Correct:** 1

**Solution:**
**Step:** A sniffer receives copies of packets that were already going by. It does not alter, delay or delete them.
**Step:** That makes it passive. The sender and the receiver carry on as if nothing happened.
**Step:** Wireless channels are the textbook case of a medium where sniffing is easy, so option 5 is wrong, and the sniffer works on any device that can receive the signal, not just the sender's.

---

:: id=network-threats-09 kp=network-threats d=3 section=network-threats-sec1
? A cafe offers open Wi-Fi without a password. A customer logs in to a website that sends the password in plain text over the connection. Which attack is the biggest risk, and why?

1. Sniffing, because any device in range receives a copy of the plain-text packets.
2. Spoofing, because the website's IP address is hidden.
3. Denial of service, because open Wi-Fi has no capacity.
4. Tampering, because a firewall is always missing.
5. No attack, because only the cafe owner can read the packets.

**Correct:** 1

**Solution:**
**Step:** Open Wi-Fi is a shared medium, and every device in range receives the signals sent by every other device.
**Step:** A plain-text password inside those signals is readable by any packet sniffer in range. The customer cannot see that this has happened.
**Step:** The risk does not come from the website's address, from capacity or from the cafe owner. It comes from the combination of a shared channel and unencrypted contents.
**Step:** The lesson is to ask which attacks the setting allows before choosing a defense. Open Wi-Fi with plain text allows sniffing, so the fix is encryption.

---

:: id=network-threats-10 kp=network-threats d=3 section=network-threats-sec2
? A server accepts commands only from its administrator's address. An attacker who does not know the password sends a command with the administrator's address as the source. Why might the server obey?

1. The server trusts the source address field, which the attacker was free to write.
2. The attacker's packet travelled faster than normal.
3. The attacker's packet was larger than the others.
4. The server cannot receive packets from other hosts.
5. The administrator's address cannot be seen on the network.

**Correct:** 1

**Solution:**
**Step:** The rule "accept commands from the administrator's address" treats the address as proof of identity.
**Step:** The source address is filled in by the sender, so the attacker simply wrote the administrator's address.
**Step:** The fault is in the rule, not in speed, packet size or visibility. The server should require authentication, such as a secret that only the administrator has.
**Step:** Check the other options against this. Speed, size and visibility of the administrator's address are not what let the command through. Only the unverified claim of identity does.

---

:: id=network-threats-11 kp=network-threats d=3 section=network-threats-sec3
? A web server handles 8,000 requests per second. An attacker controls 2,000 hosts, and each sends 10 fake requests per second. What will real users most likely experience?

1. Slow responses and dropped requests, because 20,000 requests per second is more than the server can handle.
2. Normal service, because each host sends only 10 requests per second.
3. Faster service, because there are more requests.
4. Normal service, because the fake requests are rejected before they join the queue.
5. A complete loss of power at the server.

**Correct:** 1

**Solution:**
**Step:** Add up the attack traffic: 2,000 hosts x 10 requests per second = 20,000 requests per second.
**Step:** The server can handle 8,000 per second, so the load is more than twice its capacity.
**Step:** Real requests wait in the same queue as fake ones, so users see long waits or dropped requests. Each host looks harmless by itself, which is why option 2 is the trap.
**Step:** Compare with the capacity: 20,000 / 8,000 = 2.5, so the load is two and a half times what the server can handle, and the queue grows without bound while the attack lasts.

---

:: id=network-threats-12 kp=network-threats d=3 section=network-threats-sec3
? Why can a **distributed** DoS (DDoS) attack not be stopped by blocking one source address?

1. The traffic comes from many different hosts, so most of it would still arrive.
2. The attack uses one very large packet.
3. A DDoS attack needs no source at all.
4. Blocking an address always blocks the whole Internet.
5. A DDoS attack travels only inside a router.

**Correct:** 1

**Solution:**
**Step:** In a DDoS attack, an attacker first takes over many hosts, then makes them all send traffic to the same victim.
**Step:** If you block one of them, the load falls by only a small share, and the other hosts keep sending.
**Step:** Packets do have sources, and blocking one address does not affect the rest of the Internet, so the other options are wrong.
**Step:** This is why defenses against DDoS look at the pattern of the total traffic and not at one address, and why a single block rule is not enough.

---

:: id=network-threats-13 kp=network-threats d=3 section=network-threats-sec2
? How does IP spoofing relate to a phishing email?

1. Both rely on a false claim about who the sender is, which the receiver has no reason to believe.
2. Both copy traffic from a shared channel.
3. Both overload a server with requests.
4. Both are defenses against attacks.
5. Both happen only on wireless networks.

**Correct:** 1

**Solution:**
**Step:** A phishing email says it is from your bank or a colleague. A spoofed packet says it is from another host. In both cases, the identity is a claim made by the sender.
**Step:** The lecture's point is that nothing makes the claim true just because the message arrived. A person or a piece of software should not believe it without proof.
**Step:** Neither copies traffic or overloads a server. They are not defenses, and neither is limited to wireless networks.
**Step:** So the way to defend is the same in both cases: do not treat a claimed identity as proof, and ask the sender for evidence that a bad actor cannot fake.

---

:: id=network-threats-14 kp=network-threats d=3 section=network-threats-sec1
? Which are valid assumptions about what a bad actor can do in a network?

1. Get copies of packets that pass by on a shared medium.
2. Inject packets with any content, including a fake source address.
3. Overload a device by sending it more work than it can handle.
4. Always read the contents of any packet, even encrypted ones, instantly.
5. Be physically present inside every router.

**Correct:** 1, 2, 3

**Solution:**
**Step:** The lecture lists the capabilities to assume: sniff packets on shared media, inject packets with any content, and overload a device.
**Step:** Options 1, 2 and 3 are those three capabilities.
**Step:** Option 4 would make encryption pointless, and option 5 is not assumed. A realistic threat model is strong but not unlimited, and the defenses are designed against the three real capabilities.
**Step:** Defenses are designed against these capabilities, so a good habit is to ask of every design which of the three an attacker could use against it.

---

:: id=network-threats-15 kp=network-threats d=3 section=network-threats-sec3
? A router in the core is receiving a steady stream of packets that each need heavy extra processing, and ordinary traffic is being delayed. Which attack is this?

1. A denial-of-service attack on the router.
2. Packet sniffing.
3. IP spoofing.
4. A phishing email.
5. A digital signature check.

**Correct:** 1

**Solution:**
**Step:** The symptom is that normal traffic is delayed because the router is busy with extra work. That is the signature of an overload.
**Step:** The lecture gives this very example: a router inundated with packets that need exceptional processing, like traceroute probes.
**Step:** Sniffing and spoofing do not overload a router, and a phishing email is not a network attack at all. A signature check is a defense.
**Step:** The diagnosis rests on the effect (delay caused by extra processing) and not on the sender, which could be one host or thousands.

---

:: id=network-threats-16 kp=network-threats d=4 section=network-threats-sec2
? An attacker at C sends A a packet whose source address is B. A replies to that packet. Where does A's reply go, and what does this suggest about the attacker's aim?

1. To B, so the attacker at C does not see the reply unless C is also sniffing.
2. To C, because the reply always goes to the real sender.
3. To nobody, because replies cannot be sent.
4. To every host in the network.
5. To the router only, which discards it.

**Correct:** 1

**Solution:**
**Step:** A answers the address in the source field of the packet it received, because that is where the packet says it came from.
**Step:** The source field is B, so the reply goes to B and not to C. C will not see it unless C can also sniff on the path.
**Step:** This shows that spoofing often serves an aim that does not need the reply: for instance, getting A to act on a command, or making B receive unwanted traffic. It also shows that the attacker is not the same as the address in the packet.
**Step:** Option 2 is wrong because the spoofed packet's reply is not addressed to C. Options 3 and 4 invent behaviour that the Internet does not have.

---

:: id=network-threats-17 kp=network-threats d=4 section=network-threats-sec3
? A web server's operators see the traffic from 30,000 different addresses, each at a perfectly normal rate, while the server is overwhelmed. Which diagnosis fits best?

1. A DDoS attack from a botnet, since the harm is in the total and each source looks normal.
2. A sniffer on the server's link.
3. A single misconfigured host sending too much traffic.
4. A spoofing attack that reads the server's passwords.
5. Normal growth in the number of users, so there is no attack.

**Correct:** 1

**Solution:**
**Step:** The overload exists even though no single source is sending too much. The problem is the sum of many small senders.
**Step:** That pattern is typical of a botnet. Each taken-over host acts like a normal client, which makes filtering by source difficult.
**Step:** One misconfigured host would stand out by its rate, and a sniffer or password theft would not overload the server. Option 5 cannot be ruled out from the numbers alone, but it is a legitimate-load explanation and not a diagnosis of an attack, so the best fit among attacks is DDoS.
**Step:** A useful check is to look at the symptom. If users complain that the service is slow or down, suspect an overload. If nothing seems wrong but secrets leak, suspect a sniffer.

---

:: id=network-threats-18 kp=network-threats d=4 section=network-threats-sec1
? Compare sniffing with a denial-of-service attack. Which statement is correct?

1. Sniffing is passive and hard to notice, while a DoS attack is active and its effects are quickly visible.
2. Sniffing is always visible, while a DoS attack is always invisible.
3. Both attacks need the attacker to change the contents of packets.
4. Both attacks work only against encrypted traffic.
5. Both attacks are defended against with a speed limit on links.

**Correct:** 1

**Solution:**
**Step:** Sniffing copies packets without changing anything, so nobody on the path sees a change. A DoS attack makes the service slow or unavailable, and users notice.
**Step:** The two attacks aim at different things: sniffing at confidentiality, DoS at availability.
**Step:** Neither needs to change the contents of packets, and encryption does not stop either: it hides the contents from a sniffer but a flood still overloads the server.
**Step:** Neither attack needs the contents to be changed, and a speed limit on links addresses neither confidentiality nor availability, so options 3 to 5 do not apply.

---

:: id=network-threats-19 kp=network-threats d=4 section=network-threats-sec2
? A company filters incoming packets and accepts only those whose source address is on its list of partner addresses. Which statement is true?

1. A spoofing attacker can bypass this by writing a partner's address as the source.
2. It fully protects against spoofing, since only partners can write those addresses.
3. It stops sniffing on the company's wireless channel.
4. It blocks all denial-of-service attacks.
5. It protects the contents of the packets from tampering.

**Correct:** 1

**Solution:**
**Step:** The filter trusts the source address, and the attacker can choose the source address.
**Step:** If the attacker writes a partner's address, the packet passes the filter. The filter checks a claim and not an identity.
**Step:** The filter has no effect on a sniffer, so option 3 is wrong. A flood from spoofed partner addresses would pass it too, so option 4 is wrong, and it does nothing to detect tampering.
**Step:** The lesson is to prove identity with a secret that the attacker does not have, such as a password or a key, and not with a field the attacker controls.

---

:: id=network-threats-20 kp=network-threats d=5 section=network-threats-sec3
? An attacker controls 4,000 hosts. A server can handle 12,000 requests per second, and real users send 2,000 requests per second in total. What is the smallest rate per attacking host that makes the total demand exceed the server's capacity, and what happens to real users?

1. More than 2.5 requests per second per host; real requests queue behind fake ones and many are dropped.
2. More than 10 requests per second per host; real users are unaffected until then.
3. More than 3 requests per second per host; real users are not affected at all.
4. More than 0.5 requests per second per host; the server crashes at once.
5. Any rate above 0; the server is always overloaded.

**Correct:** 1

**Solution:**
**Step:** The server has 12,000 requests per second of capacity and the real users use 2,000, so the attackers need to supply more than 12,000 - 2,000 = 10,000 requests per second to push the total above capacity.
**Step:** Spread over 4,000 hosts, that is more than 10,000 / 4,000 = 2.5 requests per second per host.
**Step:** Above that rate, the total demand is greater than capacity, so the queue grows and real requests wait or are dropped. Each host still sends only a small, normal-looking rate, which is why the attack is hard to filter.
**Step:** Option 2 forgets to subtract the real traffic, and option 3 has the arithmetic wrong, since 3 per host also overloads the server but 3 is not the smallest rate.
**Step:** Options 4 and 5 are not supported by the numbers: below 2.5 requests per second per host the server copes.

---

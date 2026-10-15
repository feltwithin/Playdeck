:: id=network-defenses-01 kp=network-defenses d=1 section=network-defenses-sec2
? **From K&R Knowledge Check §1.6 Q1 (matching, row 1).** Which security defense is described as specialized "middleboxes" filtering or blocking traffic, and inspecting packet contents?

1. Access control
2. Digital signatures
3. Authentication
4. Encryption
5. Firewall

**Correct:** 5

**Solution:**
**Step:** Look at the key words: middleboxes, filtering or blocking traffic, inspecting packet contents. The defense is a device placed in the network that decides what may pass.
**Step:** That is a firewall. Firewalls sit in the edge and core networks and can be programmed to let only certain users or certain types of traffic in or out.
**Step:** Access control limits what users may do, authentication proves identity, encryption hides contents and signatures detect changes. None of them is a filtering device.

---

:: id=network-defenses-02 kp=network-defenses d=1 section=network-defenses-sec1
? **From K&R Knowledge Check §1.6 Q1 (matching, row 2).** Which security defense provides confidentiality by encoding contents?

1. Access control
2. Digital signatures
3. Authentication
4. Encryption
5. Firewall

**Correct:** 4

**Solution:**
**Step:** Confidentiality means that only the intended receiver can read the contents. The way to achieve it is to encode the contents so that others cannot read them.
**Step:** That is encryption. A sniffer that copies the packet gets only the encoded form.
**Step:** Digital signatures protect against changes and identify the sender, but they do not hide the contents.

---

:: id=network-defenses-03 kp=network-defenses d=1 section=network-defenses-sec1
? **From K&R Knowledge Check §1.6 Q1 (matching, row 3).** Which security defense is used to detect tampering or changing of message contents, and to identify the originator of a message?

1. Access control
2. Digital signatures
3. Authentication
4. Encryption
5. Firewall

**Correct:** 2

**Solution:**
**Step:** Two jobs are named: detect that the contents were changed, and identify who sent the message.
**Step:** A digital signature lets the receiver know that the data was sent by a given digital identity and that it was not changed on the way.
**Step:** Encryption hides the contents but does not by itself show who sent them, and authentication proves identity in a session but does not detect changes in a message.

---

:: id=network-defenses-04 kp=network-defenses d=1 section=network-defenses-sec2
? **From K&R Knowledge Check §1.6 Q1 (matching, row 4).** Which security defense is described as limiting the use of resources or capabilities to given users?

1. Access control
2. Digital signatures
3. Authentication
4. Encryption
5. Firewall

**Correct:** 1

**Solution:**
**Step:** The key words are limiting the use of resources to given users. It is a question of who may do what.
**Step:** That is access control. It specifies who can take what actions on which resources.
**Step:** Authentication is the step that proves who the user is. Access control uses it, but the limiting itself is access control.

---

:: id=network-defenses-05 kp=network-defenses d=1 section=network-defenses-sec1
? **From K&R Knowledge Check §1.6 Q1 (matching, row 5).** Which security defense is described as proving you are who you say you are?

1. Access control
2. Digital signatures
3. Authentication
4. Encryption
5. Firewall

**Correct:** 3

**Solution:**
**Step:** The key words are proving you are who you say you are. This is about identity.
**Step:** That is authentication. A password is the simplest form, and the SIM card in a phone gives a hardware identity.
**Step:** Access control decides what an identified user may do, which is a separate step that comes after identity is known.

---

:: id=network-defenses-06 kp=network-defenses d=1 section=network-defenses-sec1
? Which attack is **authentication** the main defense against?

1. Spoofing, where a sender falsely claims to be someone else.
2. Sniffing, where packets are copied on a shared channel.
3. Packet loss caused by a full queue.
4. A slow link between two routers.
5. A wrong subnet mask.

**Correct:** 1

**Solution:**
**Step:** Authentication means making someone prove who they are before they get a service.
**Step:** Spoofing is the attack where someone pretends to be another party, so a proof of identity directly defends against it.
**Step:** Sniffing is answered by encryption. Packet loss, slow links and subnet masks are not attacks.

---

:: id=network-defenses-07 kp=network-defenses d=1 section=network-defenses-sec1
? Which attack is **encryption** the main defense against?

1. Sniffing, since a copied packet cannot be read.
2. Spoofing, since the source address is hidden.
3. Denial of service, since encrypted packets are smaller.
4. Queueing delay at a router.
5. Packet loss on a wireless link.

**Correct:** 1

**Solution:**
**Step:** Encryption encodes the contents of packets so that only someone with the right key can read them.
**Step:** A sniffer can still copy the packet, but what it copies is unreadable. This is how encryption provides confidentiality.
**Step:** Encryption does not make packets smaller, does not prove identity, and does not remove delay or loss.

---

:: id=network-defenses-08 kp=network-defenses d=2 section=network-defenses-sec1
? A message arrives with an extra zero added to the payment amount, and nothing in the transmission failed. Which defense would have let the receiver detect this?

1. A digital signature on the message.
2. A stronger password for the sender.
3. A firewall at the sender's edge.
4. A faster link between the hosts.
5. A larger buffer at the router.

**Correct:** 1

**Solution:**
**Step:** The problem is that the contents were changed on the way, which is tampering.
**Step:** A digital signature lets the receiver check that the data is unchanged and that it came from the claimed identity. A changed amount would fail the check.
**Step:** A password proves identity once, a firewall filters traffic, and link speed and buffer size have no relation to the contents.

---

:: id=network-defenses-09 kp=network-defenses d=2 section=network-defenses-sec2
? On a university campus, you must log in before you can use the wireless network. Which two defenses does this combine?

1. Authentication and access control.
2. Encryption and firewall.
3. Digital signatures and sniffing.
4. Spoofing and DoS.
5. Firewall and sniffing.

**Correct:** 1

**Solution:**
**Step:** The login proves who you are, which is authentication.
**Step:** Only users who pass that check are allowed to use the network, which is access control.
**Step:** Encryption, signatures and firewalls may also be used on the campus, but they are not what this login does. Sniffing, spoofing and DoS are attacks, not defenses.

---

:: id=network-defenses-10 kp=network-defenses d=2 section=network-defenses-sec2
? Where do firewalls sit in the network?

1. In both edge and core networks.
2. Only inside end hosts.
3. Only inside the physical cable.
4. Only in the top layer of the stack.
5. Nowhere; they are a software license.

**Correct:** 1

**Solution:**
**Step:** A firewall is placed where traffic passes, so that it can look at the traffic and decide what to block.
**Step:** The lecture states that firewalls sit in both edge and core networks, and can be programmed to let only certain users or traffic types in or out.
**Step:** A firewall is not tied to one host, one cable or one layer, so the other options are wrong.

---

:: id=network-defenses-11 kp=network-defenses d=2 section=network-defenses-sec1
? Which statement about **digital signatures** is correct?

1. They let a receiver check who sent the data and that it was not changed.
2. They hide the data so no one can read it.
3. They limit which users may use a network.
4. They filter packets at the edge of a network.
5. They increase the speed of a link.

**Correct:** 1

**Solution:**
**Step:** A digital signature ties the data to a digital identity.
**Step:** The receiver can use that tie to check two things: that the data was sent by that identity, and that it was not tampered with on the way.
**Step:** Hiding data is encryption, limiting users is access control, and filtering is the job of a firewall.

---

:: id=network-defenses-12 kp=network-defenses d=3 section=network-defenses-sec1
? A customer sends their card number to a shop over open Wi-Fi. The shop must be sure that (a) nobody in the cafe can read the number and (b) the message really came from this customer. Which pair of defenses fits?

1. Encryption for (a), and authentication or a digital signature for (b).
2. Firewall for (a), and encryption for (b).
3. Access control for (a), and a firewall for (b).
4. A digital signature for (a), and encryption for (b).
5. No defense can help on open Wi-Fi.

**Correct:** 1

**Solution:**
**Step:** Requirement (a) is confidentiality, which is the job of encryption. A sniffer in the cafe would copy only encoded contents.
**Step:** Requirement (b) is knowing who the sender is. Authentication or a digital signature gives that proof.
**Step:** Options 2, 3 and 4 swap the jobs: a firewall does not hide contents, and a signature does not hide contents. Open Wi-Fi is exactly where these defenses are needed.
**Step:** Always split the requirements first and match one defense to each, because no single defense covers confidentiality and identity together.

---

:: id=network-defenses-13 kp=network-defenses d=3 section=network-defenses-sec2
? Which of the following describe what a firewall can do?

1. Block certain types of traffic from entering a network.
2. Let only certain users' traffic through.
3. Inspect packet contents to decide what to block.
4. Make every packet unreadable to a sniffer in the same cafe.
5. Prove who wrote a message.

**Correct:** 1, 2, 3

**Solution:**
**Step:** A firewall filters, blocks and inspects traffic at the point where it sits.
**Step:** Options 1, 2 and 3 are things that the lecture says a firewall can be programmed to do.
**Step:** Unreadable packets need encryption, and proof of authorship needs a digital signature. A firewall does neither.
**Step:** A firewall works on traffic as it passes through one point, so it can filter and inspect there, but it cannot change what the endpoints do with the data.

---

:: id=network-defenses-14 kp=network-defenses d=3 section=network-defenses-sec2
? A school wants only enrolled students to use its printers. Which defense is the right one, and what does it rely on?

1. Access control, which relies on authentication to know who is asking.
2. Encryption, which relies on packet loss.
3. A digital signature, which relies on a firewall.
4. A packet sniffer, which relies on a fast link.
5. IP spoofing, which relies on access control.

**Correct:** 1

**Solution:**
**Step:** The school wants to limit a resource, the printers, to a given group of users. That is the definition of access control.
**Step:** To decide whether the person asking is an enrolled student, the system first needs the person to prove who they are, which is authentication.
**Step:** The other options pair terms that have no such dependency. Spoofing and sniffing are attacks, not defenses.
**Step:** In general, access control is only as good as the authentication under it: if anyone can pretend to be an enrolled student, the limit on the printers means nothing.

---

:: id=network-defenses-15 kp=network-defenses d=3 section=network-defenses-sec1
? Why is encryption alone not enough to defend against spoofing?

1. Encrypting a packet does not prove who sent it, so a spoofer can still claim another identity.
2. Encrypted packets cannot be sent through routers.
3. Encryption makes the source address visible to everyone.
4. Encryption makes the spoofer's packets faster.
5. Spoofing only happens on unencrypted wireless channels.

**Correct:** 1

**Solution:**
**Step:** Encryption provides confidentiality: the contents are unreadable to others. It says nothing on who created the packet.
**Step:** A spoofer can encrypt their own packet and still write another host's address as the source. The receiver must check the identity by another method.
**Step:** The defense for identity is authentication, or a digital signature when the data must also be shown to be unchanged.
**Step:** So a secure design combines the defenses: encryption for confidentiality plus authentication or signatures for identity, each covering a different part of the threat.

---

:: id=network-defenses-16 kp=network-defenses d=3 section=network-defenses-sec2
? What does **security by design** mean?

1. Building the network architecture so that security is part of it from the start.
2. Adding a firewall after the first attack.
3. Making all packets the same size.
4. Giving every user the same password.
5. Turning off the network at night.

**Correct:** 1

**Solution:**
**Step:** The phrase is about when security is considered. In security by design, it is a goal of the architecture and not a patch.
**Step:** The lecture compares this to buildings that are built from the start so as to enable security.
**Step:** Adding a firewall after an attack is the opposite approach. It is the catch-up that the original Internet had to do.
**Step:** Designing in security at the start is an active research topic, because retrofitting defenses onto a network built on trust is hard and always lags behind new attacks.

---

:: id=network-defenses-17 kp=network-defenses d=4 section=network-defenses-sec2
? A company puts a firewall at the edge of its network that blocks everything except web traffic to its web server. An employee then uses the company's open wireless network to log in to the web server with a plain-text password. Which statement is correct?

1. The firewall does not prevent a sniffer on the wireless channel from reading the password.
2. The firewall encrypts the password before it is sent.
3. The firewall proves the employee's identity to the server.
4. The firewall makes the wireless channel private.
5. The firewall detects any tampering with the password.

**Correct:** 1

**Solution:**
**Step:** The firewall sits at the edge, where traffic enters or leaves the network. It filters traffic there, but the wireless channel inside the network is shared by every device in range.
**Step:** A sniffer in range copies the plain-text password from the channel before the firewall is involved at all.
**Step:** A defense matches a threat. Sniffing needs encryption, identity needs authentication, and tampering needs signatures. A firewall provides none of these.
**Step:** So the firewall helps with filtering unwanted traffic, but it leaves this password exposed.

---

:: id=network-defenses-18 kp=network-defenses d=4 section=network-defenses-sec1
? Compare authentication and a digital signature. Which statement is correct?

1. Authentication proves who a party is when it asks for a service, while a digital signature ties a specific piece of data to an identity and shows it was not changed.
2. They are two names for the same defense.
3. Authentication hides data, and a digital signature proves identity only.
4. A digital signature limits who can use a resource, and authentication filters traffic.
5. Authentication detects tampering, and a digital signature encrypts the data.

**Correct:** 1

**Solution:**
**Step:** Authentication is about the party: "prove you are who you say you are", for example with a password.
**Step:** A digital signature is about a piece of data: it shows that the data was sent by a given digital identity and that it has not been changed.
**Step:** Hiding data is encryption, limiting resources is access control, and filtering is the job of a firewall. These are not the roles of the two defenses compared here.
**Step:** A quick test is to ask what each defense gives: authentication gives a verified party, a signature gives verified data, so both can be used together on a payment.

---

:: id=network-defenses-19 kp=network-defenses d=4 section=network-defenses-sec1
? Match each attack to a defense that addresses it. Which pairing is fully correct?

1. Sniffing: encryption. Spoofing: authentication. Tampering: digital signatures.
2. Sniffing: authentication. Spoofing: encryption. Tampering: firewall.
3. Sniffing: digital signatures. Spoofing: firewall. Tampering: encryption.
4. Sniffing: access control. Spoofing: digital signatures. Tampering: authentication.
5. Sniffing: firewall. Spoofing: encryption. Tampering: access control.

**Correct:** 1

**Solution:**
**Step:** Sniffing copies packets, and the harm is that the contents can be read. Encoding the contents, which is encryption, removes that harm.
**Step:** Spoofing is a false claim of identity, so proof of identity, which is authentication, defeats it.
**Step:** Tampering is a change to the data on the way. A digital signature lets the receiver detect it.
**Step:** The other options give a defense to an attack it does not address. For example, a firewall filters traffic but does not stop a copy being made on a shared channel.

---

:: id=network-defenses-20 kp=network-defenses d=5 section=network-defenses-sec2
? A hospital network has: a login for staff, patient records readable only by doctors, a device at the network edge that blocks all traffic except from approved servers, and every record is sent in encoded form. Which of the following statements about this setup are true?

1. The staff login is authentication.
2. Letting only doctors read the records is access control.
3. The edge device is a firewall.
4. Sending the records in encoded form gives confidentiality against sniffers.
5. The setup makes a distributed denial-of-service attack impossible.

**Correct:** 1, 2, 3, 4

**Solution:**
**Step:** Match each element to its definition. A login makes users prove who they are, which is authentication (option 1).
**Step:** Limiting a resource to given users, here the records to doctors, is access control (option 2).
**Step:** A device at the edge that blocks all traffic except from approved servers is a firewall (option 3).
**Step:** Encoded records are encrypted, so a sniffer that copies them cannot read them. That is confidentiality (option 4).
**Step:** Option 5 is false. A firewall can block unwanted traffic, but a flood from many approved or spoofed sources, or one that is larger than the link, can still overload a server. None of the four defenses makes a DDoS attack impossible.

---

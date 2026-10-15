---
topic: networks-under-attack
title: Networks Under Attack
order: 60
kps:
  - key: network-threats
    title: "What attackers can do to a network: sniffing, spoofing and denial of service"
    prerequisites: [layering]
  - key: network-defenses
    title: "Defenses: authentication, encryption, digital signatures, access control and firewalls"
    prerequisites: [network-threats]
---

# Lesson: full
:: id=networks-under-attack-lesson minutes=14 title="Networks under attack"

## A network built on trust
:: role=tutorial kp=network-threats

The original Internet architecture was not designed with security in mind. The vision was a group of **mutually trusting users** attached to a transparent network. The designers were not naive: security simply was not a critical design criterion for the use they pictured. Today the field is still catching up.

Three questions drive network security. How can bad actors attack a network? How can we defend against those attacks? How can we design architectures that are immune to attacks, which is called **security by design**?

Start with the attacks, and begin with the assumption that a bad actor can get a copy of the packets that pass by on a **shared medium**, such as a wireless channel. A **packet sniffer** is a program that does exactly this: it records the packets that go by. Wireshark is a well-known one. The assumption has a second half. A bad actor can also **inject** packets of their own into the network, with any content they like.

---

## Example: who can read the traffic?
:: role=example kp=network-threats id=network-threats-sec1

Hosts A, B and C share one wireless channel. B sends a packet to A. C is a bad actor who only listens.

**Step 1: can C receive B's packet?** The channel is shared, so every device in range receives the signal. C gets a copy of the packet.

**Step 2: did anything stop the packet from reaching A?** No. C only copied what was passing by. A receives the packet normally and has no sign that C was listening.

**Step 3: what can C do with the copy?** C can read everything in it that is not encrypted: passwords, messages, addresses.

**Result.** This is **packet sniffing**. It is a passive attack: it changes nothing in the network, which makes it hard to detect.

---

:: role=check kp=network-threats id=network-threats-check-1a
? What is a packet sniffer?

1. A program that records copies of the packets passing by on a shared medium.
2. A router that drops suspicious packets.
3. A program that makes a host send packets faster.
4. A device that repairs damaged links.
5. A protocol that assigns IP addresses.

**Correct:** 1

**Solution:**
**Step:** Recall the first thing a bad actor can do on a shared medium: get copies of packets that pass by.
**Step:** The tool that does this is a packet sniffer, and Wireshark is an example.
**Step:** The other options describe a filter, a speed-up, a repair and an address service. None of them records passing traffic.

---

:: role=check kp=network-threats id=network-threats-check-1b
? Why is sniffing hard for A and B to notice?

1. The sniffer only copies the packets, so A and B still receive them normally.
2. The sniffer deletes every packet it reads.
3. The sniffer replaces B's address with its own.
4. The sniffer switches off the wireless channel.
5. The sniffer slows the packets by a fixed time.

**Correct:** 1

**Solution:**
**Step:** Sniffing is passive. The attacker listens to a signal that was going to reach everyone in range anyway.
**Step:** Nothing is deleted, changed or delayed, so A and B see nothing unusual.
**Step:** Options 2, 3, 4 and 5 describe attacks that would be visible, because they change what A receives.

---

## Pretending to be someone else
:: role=tutorial kp=network-threats

Because a bad actor can inject packets with any content, a packet can carry a **fake source address**. This is **IP spoofing**. A packet arrives at A saying "I am from B", and A has no way to confirm it by looking at the packet alone.

It is the same idea as a **phishing** email that claims to come from your bank or a colleague. There is no reason to believe a message just because it arrived, and there is no reason for a piece of network equipment or software to believe a packet just because it says who it is from. The defence has to come from somewhere other than the claim itself.

---

## Example: a packet that claims to come from B
:: role=example kp=network-threats id=network-threats-sec2

C sends A a packet whose source address field says "B". A has a rule: accept commands only from B.

**Step 1: what does the packet say?** The source field is B.

**Step 2: who actually sent it?** C. The source address is a field that the sender fills in, and C filled in B's address.

**Step 3: what does A do?** If A trusts the field, A accepts the command as if B had sent it.

**Step 4: what would make A safe?** A needs a way to check the sender's identity that C cannot fake, such as a secret that only B knows. That is authentication, which the next sections cover.

**Result.** A source address alone proves nothing. Spoofing works whenever a receiver treats an unauthenticated claim as true.

---

:: role=check kp=network-threats id=network-threats-check-2a
? A packet arrives at A with source address B. What can A safely conclude from that alone?

1. Nothing for certain: the sender can write any source address.
2. B certainly sent it.
3. The packet was encrypted.
4. The packet took the shortest path.
5. The packet cannot have been changed.

**Correct:** 1

**Solution:**
**Step:** The source address is part of the packet's contents, and the sender writes it.
**Step:** A bad actor who can inject packets can write any address there, so the field is a claim and not a proof.
**Step:** Nothing in the packet says whether it was encrypted, routed well, or left unchanged on the way.

---

:: role=check kp=network-threats id=network-threats-check-2b
? Which everyday event is closest in idea to IP spoofing?

1. A phishing email that claims to come from your bank.
2. A friend reading over your shoulder.
3. A shop running out of stock.
4. A road closed for repairs.
5. A letter delayed in the post.

**Correct:** 1

**Solution:**
**Step:** Spoofing is a false claim about who the sender is.
**Step:** A phishing email makes the same false claim: it says it is from your bank, and it is not.
**Step:** Reading over a shoulder is more like sniffing. The other options are delays or shortages and involve no false identity.

---

## Overloading a target
:: role=tutorial kp=network-threats

A **denial-of-service (DoS) attack** gives a server, host or network so much work that it cannot serve real users. A web server can be flooded with fake HTTP requests. A router can be flooded with packets that need heavy processing, such as the traceroute probes you saw earlier.

Attackers often first break into many hosts around the Internet and then make them all attack the same victim at once. This is a **distributed denial-of-service (DDoS) attack**, and the group of taken-over hosts is a **botnet**. A DDoS attack is hard to stop by blocking a single source, because the traffic comes from thousands of different places.

---

## Example: a flood on a web server
:: role=example kp=network-threats id=network-threats-sec3

A web server can handle 10,000 requests per second. An attacker controls 5,000 hosts, and each sends 20 fake requests per second to the server.

**Step 1: the attack rate.** 5,000 x 20 = 100,000 requests per second.

**Step 2: compare with capacity.** 100,000 is ten times what the server can handle.

**Step 3: what do real users see?** Their requests join the same queue as the fake ones, so they wait very long or get dropped. The service is, in effect, denied.

**Step 4: can we block it by blocking one source?** No. Each host sends only 20 requests per second, which looks like normal use, and the total comes from 5,000 places.

**Result.** The harm comes from the volume. A distributed attack is hard to filter because no single source stands out.

---

:: role=check kp=network-threats id=network-threats-check-3a
? What is the main goal of a denial-of-service attack?

1. To make a service unavailable by overloading it with work.
2. To read other people's private messages.
3. To prove who sent a message.
4. To compress the packets on a link.
5. To find the shortest route to a host.

**Correct:** 1

**Solution:**
**Step:** A DoS attack does not need to learn secrets or change messages. Its aim is to use up the target's resources.
**Step:** When the target is busy handling fake work, real users cannot be served.
**Step:** Option 2 describes sniffing. Options 3, 4 and 5 are not attacks.

---

:: role=check kp=network-threats id=network-threats-check-3b
? Why is a DDoS attack harder to stop than a DoS attack from one machine?

1. The traffic comes from many hosts, so blocking one source does not stop it.
2. The packets are always encrypted.
3. The attacker uses a faster router.
4. Each packet is larger than normal.
5. DDoS attacks use only one protocol.

**Correct:** 1

**Solution:**
**Step:** In a DDoS attack, many taken-over hosts send traffic to the same victim.
**Step:** Blocking one of them removes only a small share of the load, and the rest keep coming.
**Step:** The other options are not what makes the attack distributed.

---

## Matching a defense to a threat
:: role=tutorial kp=network-defenses

Each threat has a standard defense.

- **Spoofing** is answered by **authentication**: you must prove who you are before you get a service. A password is the simplest form. The SIM card in a phone gives a hardware identity.
- **Sniffing** is answered by **encryption**: the packet contents are encoded so that anyone who copies the packet cannot read it. This gives **confidentiality**.
- **Tampering** with data on the way is answered by **digital signatures**: a technique that lets the receiver know that the data was sent by a given digital identity and has not been changed.

---

## Example: choosing the defense
:: role=example kp=network-defenses id=network-defenses-sec1

For each situation, pick the defense that fits best.

**Situation 1: an attacker at a café reads your web traffic over the shared Wi-Fi.** The attack is sniffing. Encrypting the contents means the copy the attacker gets is unreadable.

**Situation 2: someone sends your bank a request that claims to come from you.** The attack is spoofing. The bank should make the sender prove who they are, which is authentication.

**Situation 3: an attacker changes the amount in a payment on its way to the bank.** The attack is tampering. A digital signature lets the bank detect the change and also tells it who the sender is.

**Result.** Match the defense to the attack: encryption for sniffing, authentication for spoofing, digital signatures for tampering.

---

:: role=check kp=network-defenses id=network-defenses-check-1a
? Which defense gives confidentiality by encoding the contents of packets?

1. Encryption
2. Authentication
3. Digital signatures
4. Access control
5. Firewall

**Correct:** 1

**Solution:**
**Step:** Confidentiality means that only the intended receiver can read the contents.
**Step:** Encryption encodes the contents so that someone who sniffs a copy of the packet cannot read it.
**Step:** The other defenses prove identity, detect changes, restrict use or filter traffic. None of them hides the contents.

---

:: role=check kp=network-defenses id=network-defenses-check-1b
? A receiver needs to know both that a message was not changed and who sent it. Which defense does this?

1. Digital signatures
2. Encryption alone
3. A firewall
4. Access control
5. A packet sniffer

**Correct:** 1

**Solution:**
**Step:** Two needs are named: detect tampering and identify the sender.
**Step:** A digital signature lets the receiver check that the data came from a given digital identity and was not changed on the way.
**Step:** Encryption on its own hides the contents but does not by itself prove who sent them or that they are unchanged.

---

## Limiting who can do what
:: role=tutorial kp=network-defenses

Two more defenses control who may use the network at all.

**Access control** limits the use of resources or capabilities to given users. It specifies who may take what action, and makes someone prove who they are first. On a campus, you authenticate to the wireless network before you can use it.

A **firewall** is a specialised piece of hardware, or software, that inspects traffic and can block it. Firewalls sit in both edge and core networks and can be programmed to let only certain users or certain types of traffic in or out of a network. They are one kind of **middlebox**.

Finally, the best long-term answer is **security by design**: build the architecture so that security is part of it from the start, and not a patch added after the attacks begin.

---

## Example: protecting a campus network
:: role=example kp=network-defenses id=network-defenses-sec2

A university wants to stop outsiders from using its wireless network, and to stop a flood of unwanted traffic from reaching its web server.

**Step 1: outsiders using the wireless network.** The university requires each user to authenticate with a campus account. Only authenticated users are given access. This is access control, which depends on authentication.

**Step 2: the unwanted traffic.** A firewall at the edge of the campus network blocks traffic types that should never reach the server, and only lets the allowed traffic through.

**Step 3: what the firewall does not do.** It does not encrypt the traffic on the wireless channel. A sniffer in range of the campus network could still copy unencrypted packets.

**Result.** Each defense covers one part of the problem. A secure network combines several defenses.

---

:: role=check kp=network-defenses id=network-defenses-check-2a
? Which statement best describes access control?

1. It limits the use of resources to given users, who first prove who they are.
2. It encodes the contents of packets.
3. It makes the network faster.
4. It records every packet on the channel.
5. It replaces the source address of packets.

**Correct:** 1

**Solution:**
**Step:** Access control answers the question of who may use which resource.
**Step:** To decide that, it has to know who the user is, so it relies on authentication.
**Step:** Encoding is encryption, recording is sniffing, and rewriting a source address is spoofing.

---

:: role=check kp=network-defenses id=network-defenses-check-2b
? Where can a firewall be placed, and what can it do?

1. In edge or core networks, to block or allow traffic by user or by type.
2. Only on a user's laptop, to speed up downloads.
3. Only on a link, to amplify the signal.
4. Only at the physical layer, to encode bits.
5. Nowhere in the Internet, because it is only a theory.

**Correct:** 1

**Solution:**
**Step:** Firewalls are real devices placed in networks to control what traffic enters and leaves.
**Step:** They can be programmed to let only certain users or traffic types in or out, and they can sit in the edge or in the core.
**Step:** The other options describe performance or signal functions that a firewall does not have.

---

# Lesson: recap
:: id=networks-under-attack-recap minutes=4 title="Networks under attack: recap"

## Threats
:: role=tutorial kp=network-threats

The original Internet assumed trusting users, so security came later. A bad actor can **sniff** packets on a shared medium, **spoof** packets with a fake source address, and launch **DoS** or **DDoS** attacks that overload a target with work.

---

## Example: classifying an attack
:: role=example kp=network-threats

Copying packets from a Wi-Fi channel: sniffing. Sending a packet with someone else's source address: spoofing. 5,000 hosts flooding one server: DDoS.

---

## Defenses
:: role=tutorial kp=network-defenses

**Authentication** answers spoofing, **encryption** answers sniffing (confidentiality), **digital signatures** detect tampering and identify the sender, **access control** limits who can use what, and **firewalls** filter traffic at the edge and core. **Security by design** builds security in from the start.

---

## Example: matching
:: role=example kp=network-defenses

A café eavesdropper: encryption. A fake request claiming to be you: authentication. A changed payment amount: digital signature. Unwanted traffic into a campus: firewall.

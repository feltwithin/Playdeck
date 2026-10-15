:: id=internet-components-01 kp=internet-components d=2 section=internet-components-sec2
? **From K&R Knowledge Check §1.1 Q1.** Which of the following descriptions correspond to a "nuts-and-bolts" view of the Internet?

1. A collection of billions of computing devices and packet switches interconnected by links.
2. A platform for building network applications.
3. A "network of networks".
4. A collection of hardware and software components executing protocols that define the format and the order of messages exchanged between two or more communicating entities, as well as the actions taken on the transmission and/or receipt of a message or other event.
5. A place I go for information, entertainment, and to communicate with people.

**Correct:** 1, 3, 4

**Solution:**
**Step:** Recall the two views. The **nuts-and-bolts view** describes the Internet by its components: hosts, packet switches, links, networks and the protocols they run. The **services view** describes what the Internet does for the people and programs that use it.
**Step:** Option 1 lists the components (devices, packet switches, links). Option 3 describes how the components are grouped into independently run networks. Option 4 describes the hardware and software that run protocols. All three are descriptions of what the Internet is made of.
**Step:** Option 2 says what applications get from the Internet, and option 5 says what a person gets from it. Both are about the service it provides, not its parts, so they belong to the services view. The answer is options 1, 3 and 4.

---

:: id=internet-components-02 kp=internet-components d=2 section=internet-components-sec3
? **From K&R Knowledge Check §1.1 Q2.** Which of the following descriptions correspond to a "services" view of the Internet?

1. A collection of billions of computing devices and packet switches interconnected by links.
2. A collection of hardware and software components executing protocols that define the format and the order of messages exchanged between two or more communicating entities, as well as the actions taken on the transmission and/or receipt of a message or other event.
3. A platform for building network applications.
4. A "network of networks".
5. A place I go for information, entertainment, and to communicate with people.

**Correct:** 3, 5

**Solution:**
**Step:** Recall that the **services view** asks what the Internet provides to the programs and people that use it, while the nuts-and-bolts view lists its components.
**Step:** Option 3 says the Internet is a platform on which applications are built, which is the programs' side of the service. Option 5 says what a person uses the Internet for: information, entertainment and communication. Both describe a service that is provided.
**Step:** Options 1, 2 and 4 each describe what the Internet is made of: devices and links, protocol-executing hardware and software, and a collection of networks. Those are the nuts-and-bolts view. The answer is options 3 and 5.

---

:: id=internet-components-03 kp=internet-components d=1 section=internet-components-sec1
? Which of these devices are **hosts** (end systems)?

1. A smartphone.
2. A games console.
3. A router in an ISP's core network.
4. An optical fibre cable.
5. A smart doorbell.

**Correct:** 1, 2, 5

**Solution:**
**Step:** Recall that a **host** (end system) is a device at the edge of the network where data is created or consumed. A **packet switch** only forwards packets, and a **link** only carries them.
**Step:** A smartphone, a games console and a smart doorbell each run applications that send or receive data of their own, so each is a host. Anything digital can be a host, not only computers.
**Step:** The ISP core router passes other people's packets along, so it is a packet switch, and the optical fibre is a link. The answer is options 1, 2 and 5.

---

:: id=internet-components-04 kp=internet-components d=1 section=internet-components-sec1
? Which of these is a **link**?

1. A laptop in a library.
2. A home router.
3. A data-centre server.
4. A coaxial cable between a house and its ISP.
5. A smart speaker.

**Correct:** 4

**Solution:**
**Step:** Recall the three kinds of pieces. Hosts are the devices at the edge, packet switches forward packets, and **links** are the physical channels (copper cable, optical fibre or radio) that carry packets between two neighbouring devices.
**Step:** The coaxial cable joins the house to the ISP, so it is a link.
**Step:** The laptop, the server and the smart speaker are hosts, and the home router is a packet switch. The answer is option 4.

---

:: id=internet-components-05 kp=internet-components d=1 section=internet-components-sec1
? What is a **packet**?

1. A chunk of data that is forwarded between hosts and packet switches.
2. A cable that carries many signals at once.
3. A type of router used inside data centres.
4. A complete file that is always sent in one piece.
5. A document that sets out a protocol.

**Correct:** 1

**Solution:**
**Step:** Recall that data sent across the Internet is cut into pieces called **packets**. Each one is a chunk of data that packet switches receive and forward towards its destination.
**Step:** Option 1 is that definition. Option 2 describes a link, and option 3 describes a packet switch.
**Step:** Option 4 is the opposite of a packet, because large files are cut into many packets. Option 5 describes a standard such as an RFC.

---

:: id=internet-components-06 kp=internet-components d=1 section=internet-components-sec1
? Which two of these are kinds of **packet switch**?

1. A router.
2. A web server.
3. A link-layer switch.
4. A fibre-optic cable.
5. A video-game console.

**Correct:** 1, 3

**Solution:**
**Step:** Recall that a **packet switch** is a device that receives a packet on one link and forwards it on another. Packet switches come in two types: **routers** and **link-layer switches**.
**Step:** Options 1 and 3 are the two types.
**Step:** A web server and a games console are hosts, because data starts or ends there. A fibre-optic cable is a link. The answer is options 1 and 3.

---

:: id=internet-components-07 kp=internet-components d=1 section=internet-components-sec2
? Which body publishes the standards that define Internet protocols, as RFCs?

1. The owner of each campus network.
2. The Internet Engineering Task Force (IETF).
3. The makers of web browsers.
4. Each Internet service provider for its own customers.
5. The manufacturer of the biggest router.

**Correct:** 2

**Solution:**
**Step:** Recall that protocols are standard ways of doing things, so someone has to define them for the whole Internet. That body is the **IETF**, and its standards are published as **RFCs** (Requests for Comments).
**Step:** Option 2 names the IETF, which is the body that publishes them.
**Step:** Options 1, 3, 4 and 5 are parties who build or run parts of the Internet, but none of them sets the shared standard, because the Internet works only when all of them follow the same one.

---

:: id=internet-components-08 kp=internet-components d=2 section=internet-components-sec2
? A student says, "Our university's campus network is the Internet." Which correction is best?

1. It is right: a campus network and the Internet are the same thing.
2. It is wrong: a campus network is only one of the many independently run networks that, joined together, make up the Internet.
3. It is wrong: a campus network contains no routers or hosts.
4. It is right: any network with a link is the Internet.
5. It is wrong: the Internet is a single network run by one company, and the campus network rents space on it.

**Correct:** 2

**Solution:**
**Step:** Recall that hosts, packet switches and links are assembled into networks, each owned and operated by one organisation. The Internet is the **network of networks** formed by joining them.
**Step:** A campus network is one of those networks, so it is a part of the Internet but not the whole thing. Option 2 says exactly that.
**Step:** Option 1 and option 4 treat one network as the whole. Option 3 is false: a campus network has all three kinds of pieces. Option 5 invents a single owner, but the Internet is run by many.

---

:: id=internet-components-09 kp=internet-components d=2 section=internet-components-sec3
? A studio builds an online game in which players' consoles exchange moves. In the **services view**, what does the studio get from the Internet?

1. Ownership of the routers that carry the moves.
2. A way for the game on one console to send data to the game on another and have it delivered.
3. A built-in feature that decides which player wins.
4. A video codec to compress the game's graphics.
5. A guarantee that the game's code will never contain a bug.

**Correct:** 2

**Solution:**
**Step:** Recall that in the services view the Internet is a platform for applications. It gives them an interface to send and receive data, and it delivers that data from one point to another.
**Step:** The game needs its moves to arrive on the other console, and option 2 is exactly that service.
**Step:** Options 3 and 4 are things the game itself does at the hosts, and option 5 is not a network service at all. Option 1 confuses using the network with owning part of it. The answer is option 2.

---

:: id=internet-components-10 kp=internet-components d=2 section=internet-components-sec1
? A tester says a new smart fridge can't be an Internet host, "because only computers and routers can be". Which reply is correct?

1. Correct: a device must be a computer to be a host.
2. Correct: a host must forward other devices' packets, which the fridge cannot do.
3. Incorrect: a fridge can't be a host, but it could be a link.
4. Incorrect: any digital device that sends or receives data over the network, including a fridge, can be a host.
5. Incorrect: a fridge is a host only if it is also a router.

**Correct:** 4

**Solution:**
**Step:** Recall that a **host** (end system) is any device at the edge where data starts or ends. Laptops, phones, cars, cameras, and even toasters and fridges, can all be hosts.
**Step:** The fridge sends and receives data of its own, such as inventory or temperature, so it is a host. Forwarding other devices' packets is the job of packet switches, which is why option 2 is wrong.
**Step:** Option 1 limits hosts to computers, option 3 mistakes the fridge for a cable, and option 5 mixes up host and router. The answer is option 4.

---

:: id=internet-components-11 kp=internet-components d=3 section=internet-components-sec1
? A packet's path has 7 devices in a row, and the first and last devices are the only hosts. Each neighbouring pair is joined by one link. How many packet switches and links are there?

1. 5 packet switches and 6 links
2. 5 packet switches and 7 links
3. 7 packet switches and 6 links
4. 6 packet switches and 5 links
5. 5 packet switches and 5 links

**Correct:** 1

**Solution:**
**Step:** Recall that the two ends of the path are hosts, the devices in between are packet switches, and every neighbouring pair is joined by one link.
**Step:** Of the 7 devices, 2 are hosts, so 7 − 2 = 5 are packet switches.
**Step:** Seven devices in a row have 6 gaps between them, and each gap is a link, so there are 6 links. A path always has one more link than it has packet switches. The answer is option 1.
**Step:** Option 2 wrongly adds a link at an end, option 3 counts the hosts as switches, and options 4 and 5 miscount the gaps.

---

:: id=internet-components-12 kp=internet-components d=3 section=internet-components-sec1
? A phone uploads a 20 MB video to a server. Which description of what happens inside the network is correct?

1. The phone cuts the video into many packets, and each is forwarded along the path by packet switches.
2. The phone sends the video as one single unit, and every router on the path keeps a permanent copy.
3. The server asks each router in turn to hand over a part of the video.
4. Each router changes the video into a different format before passing it on.
5. The first router assembles the whole video and sends it to the server.

**Correct:** 1

**Solution:**
**Step:** Recall that data on the Internet travels as **packets**: chunks of data that packet switches receive and forward towards the destination.
**Step:** A 20 MB video is too big to send as one chunk, so the phone cuts it up.
**Step:** Routers on the path only pass each packet along, so option 1 is right.
**Step:** Option 2 and option 5 have routers keeping or assembling the data, which is not what a forwarding device does. Option 3 has the server pull from the routers, but the data starts at the phone. Option 4 has routers rewriting the data, but they do not look inside it.

---

:: id=internet-components-13 kp=internet-components d=3 section=internet-components-sec2
? A cafe's Wi-Fi network and a hospital's network are owned by different organisations and use different ISPs, yet a hospital host can send packets to a cafe customer's phone. Which statement best explains this?

1. Both networks follow the same standard Internet protocols, and their packet switches are joined by links to other networks.
2. Both networks are secretly owned by the same organisation.
3. The cafe's network is a part of the hospital's network.
4. A central computer translates every message between the networks.
5. Each ISP changes the packet format to suit each receiver.

**Correct:** 1

**Solution:**
**Step:** Recall that the Internet is a **network of networks**: independently owned networks, joined by links between their packet switches, that all follow the same protocols, which the IETF standardises as RFCs.
**Step:** The two networks can exchange packets because each side understands the same packet format and rules, and because there is a chain of linked networks between them.
**Step:** The best explanation is therefore option 1: shared protocols plus linked networks.
**Step:** Option 2 and option 3 invent a common owner or a containment relationship that the picture does not need. Options 4 and 5 add a translator, but because everyone follows the same protocols no translation is needed.

---

:: id=internet-components-14 kp=internet-components d=3 section=internet-components-sec2
? Which statements about the "network of networks" are true?

1. Each network is owned and operated by some organisation.
2. A campus network is a part of the Internet, not the whole.
3. One company operates every network on the Internet.
4. Networks are joined by links between their packet switches.
5. Two networks can only exchange packets if they have the same owner.

**Correct:** 1, 2, 4

**Solution:**
**Step:** Recall the picture. Hosts, packet switches and links form networks, each owned by an organisation, and the Internet is what you get by joining many such networks together.
**Step:** Option 1 says each network has an owner, which matches.
**Step:** Option 2 says a campus network is one part of the whole, and that is true. Option 4 says networks are joined by links between their packet switches, so the joint is a link between devices at the border.
**Step:** Option 3 and option 5 both assume a single owner. In fact the owners differ, and what lets their networks exchange packets is the shared protocols. The answer is options 1, 2 and 4.

---

:: id=internet-components-15 kp=internet-components d=3 section=internet-components-sec3
? Which statements about the two views of the Internet are true?

1. The nuts-and-bolts view and the services view describe the same Internet from different angles.
2. The services view lists the routers and links by name.
3. The nuts-and-bolts view leaves out protocols.
4. The services view says the Internet gives applications a way to send and receive data.
5. Only one of the two views can be correct.

**Correct:** 1, 4

**Solution:**
**Step:** Recall that the nuts-and-bolts view describes components and how they fit together, while the services view describes what the Internet provides to applications.
**Step:** Option 1 is true because both views are correct descriptions of the same thing.
**Step:** Option 4 is the services view's core statement.
**Step:** Option 2 puts components in the services view, but listing components is the nuts-and-bolts view. Option 3 is false, since protocols are part of the nuts and bolts. Option 5 is false because the views complement each other. The answer is options 1 and 4.

---

:: id=internet-components-16 kp=internet-components d=3 section=internet-components-sec2
? A packet travels laptop → campus router → backbone router → other-campus router → server. The two campuses and the backbone are each a separate network with a different owner. Which is correct?

1. There are 2 hosts, 3 packet switches, 4 links, and 3 networks in the path.
2. There are 5 hosts, 0 packet switches, 4 links, and 1 network in the path.
3. There are 2 hosts, 3 packet switches, 3 links, and 3 networks in the path.
4. There are 2 hosts, 3 packet switches, 4 links, and 1 network in the path.
5. There are 3 hosts, 2 packet switches, 4 links, and 3 networks in the path.

**Correct:** 1

**Solution:**
**Step:** Recall the counting rule: the two ends are hosts, the devices between them are packet switches, each neighbouring pair is joined by a link, and each independently owned network is counted once.
**Step:** The laptop and the server are the hosts: 2. The three routers are packet switches: 3.
**Step:** Five devices in a row have 4 gaps, so there are 4 links.
**Step:** The path crosses the first campus network, the backbone and the second campus network, and each has its own owner, so that is 3 networks. Option 1 is the only one that has all four counts right.

---

:: id=internet-components-17 kp=internet-components d=4 section=internet-components-sec3
? A company releases a new app with a message format never seen before. Which change is **required** inside the Internet's routers for the app to work?

1. None. The routers forward its packets without needing to understand what is inside them.
2. Every router must be updated to understand the new message format.
3. The IETF must approve the app before any router will carry its packets.
4. The ISPs must install the app on their routers.
5. All links must be replaced with faster ones.

**Correct:** 1

**Solution:**
**Step:** Recall the services view: the Internet delivers data from one point to another, and the application's meaning is handled at the ends. Applications sit on top of a basic delivery service.
**Step:** The app's messages are carried inside packets, and the routers only look at what they need to move each packet forward.
**Step:** They do not interpret the data, so a new app needs no change inside the network. That is option 1.
**Step:** Option 2 and option 4 assume the network must understand the application, which is the reverse of the idea. Option 3 invents an approval step: the IETF standardises protocols but does not vet apps. Option 5 has nothing to do with the format.

---

:: id=internet-components-18 kp=internet-components d=4 section=internet-components-sec2
? Alex says, "I use the Internet at home, so the Internet is my home network." Bea says, "The Internet is the web." Cal says, "The Internet is a network of networks that carries data for applications such as the web." Whose statement is the most accurate?

1. Alex's, because every network is the Internet.
2. Bea's, because every Internet service is a website.
3. Both Alex's and Bea's.
4. Neither, since the Internet cannot be described.
5. Cal's.

**Correct:** 5

**Solution:**
**Step:** Recall that the Internet is an engineered infrastructure: a network of networks joined by shared protocols. The web is one application that uses it, alongside email, video calls and games.
**Step:** Alex confuses one network with the whole. A home network is a small part of the Internet.
**Step:** Bea confuses the platform with one application on top of it, because plenty of Internet traffic is not web pages.
**Step:** Cal gives both views at once: the nuts-and-bolts (a network of networks) and the services view (it carries data for applications). The answer is option 5.

---

:: id=internet-components-19 kp=internet-components d=4 section=internet-components-sec2
? A student argues, "Because the Internet is a network of networks, there must be one central router that all networks are connected through." Which reply is correct?

1. Correct: without a central router no two networks could communicate.
2. Incorrect: networks are joined by links between their own packet switches, and a path may cross several networks, with no single machine in charge.
3. Correct: the IETF runs that central router.
4. Incorrect: networks are joined by hosts, not packet switches.
5. Incorrect: networks never exchange packets directly.

**Correct:** 2

**Solution:**
**Step:** Recall that networks are owned by different organisations, and that they connect to each other through links between their packet switches. Packets can cross several networks on the way.
**Step:** Nothing in that picture needs a single machine in the middle.
**Step:** Each network joins others, which is why the structure is a network of networks. Option 2 says that.
**Step:** Option 1 treats a central point as essential, and option 3 gives the IETF a role it doesn't have: it writes standards but runs no router. Option 4 swaps hosts for packet switches. Option 5 is wrong because border packet switches pass packets between networks.

---

:: id=internet-components-20 kp=internet-components d=4 section=internet-components-sec2
? Vendor X's routers will not forward packets from Vendor Y's routers because X uses a private packet format. Which fact about the Internet's design explains why this should not happen?

1. Routers from different vendors should follow the same IETF-standardised protocols, so each can understand the other's packets.
2. Vendors must use only routers from one manufacturer.
3. Packets are always translated by a central server first.
4. A router can only forward packets that its own owner created.
5. Private formats are faster, so every vendor should use its own.

**Correct:** 1

**Solution:**
**Step:** Recall that the Internet joins networks that differ in owner and equipment. They work together because everyone follows the shared protocols that the IETF publishes as RFCs.
**Step:** If a vendor uses a private format, its routers cannot interoperate with others.
**Step:** The design fix is for every vendor to implement the standard, which is option 1.
**Step:** Option 2 would remove the problem by removing the diversity the Internet depends on. Option 3 and option 4 are not how packet forwarding works. Option 5 mistakes speed for compatibility: a router that nobody else understands is of no use in a network of networks.

---

:: id=internet-components-21 kp=internet-components d=4 section=internet-components-sec1
? A small firm switches from ISP A to ISP B. Its office hosts and the apps on them stay the same. In nuts-and-bolts terms, what is the main thing that changes?

1. The hosts become packet switches.
2. The links and packet switches between the firm's network and the rest of the Internet change, but its hosts and the protocols they follow stay.
3. The firm's network stops being part of the Internet during the switch and for ever after.
4. All the firm's hosts must be replaced.
5. The protocols the firm uses must be replaced with ISP B's private protocols.

**Correct:** 2

**Solution:**
**Step:** Recall that the Internet is a network of networks. The firm's network is one network, joined to others by links between packet switches. The hosts and the shared protocols are separate from that joining.
**Step:** Moving to ISP B means the firm's network is now joined through a different set of links and packet switches.
**Step:** Its hosts are still hosts, and the same standard protocols are still used. That is option 2.
**Step:** Option 1 and option 4 confuse the roles of the devices. Option 3 is wrong because any network that joins is part of the Internet. Option 5 is wrong because Internet protocols are shared, not private to an ISP.

---

:: id=internet-components-22 kp=internet-components d=5 section=internet-components-sec2
? A lab builds a network N with hosts, links and one router. N has no link to any other network. Its hosts can reach each other but nothing outside. Which statement is correct?

1. N is a network, but it is not part of the Internet until it is joined to another network, through a link between its packet switch and theirs, and follows the shared protocols.
2. N is part of the Internet already, because it has a router.
3. N is part of the Internet already, because its hosts follow protocols.
4. N cannot ever join the Internet, since the Internet is a single company's network.
5. N becomes part of the Internet once the IETF publishes an RFC about it.

**Correct:** 1

**Solution:**
**Step:** Recall that the Internet is made of networks **joined to one another**. A network is a set of hosts, packet switches and links under one owner, and it becomes part of the Internet by being linked to other networks and following the shared protocols.
**Step:** N has the pieces of a network, but nothing joins it to any other network. So it is a network, but not yet part of the Internet.
**Step:** Joining requires a link from one of N's packet switches to a switch in another network, and the shared protocols.
**Step:** That makes option 1 the correct statement.
**Step:** Options 2 and 3 treat having a router or following protocols as enough, but without a link to another network there is nothing for them to connect to. Option 4 assumes a single owner. Option 5 is wrong because the IETF does not admit individual networks.

---

:: id=internet-components-23 kp=internet-components d=5 section=internet-components-sec3
? A team claims, "To deliver a video call, the Internet's routers must know what a video frame is." A second team replies, "No, they only need to forward packets." Which reasoning supports the second team?

1. The Internet provides delivery of data from one point to another, and what the data means is handled by the applications at the hosts.
2. Routers are hosts, so they already know about video.
3. Routers reject any packets that contain video.
4. Only the IETF may inspect video data.
5. A router can only forward packets that are shorter than one frame.

**Correct:** 1

**Solution:**
**Step:** Recall the services view. Applications are complex and sit at the end points, while the Internet underneath provides one basic service: delivering packets from one location to another.
**Step:** To forward a packet, a router needs to know where it should go next, not what the packet's data means.
**Step:** A video frame is meaningful to the call app on each laptop, which compresses it, sends it and plays it back. The routers in between never need to understand it.
**Step:** That is the reasoning in option 1: delivery happens in the network, and meaning lives at the hosts.
**Step:** Option 2 is wrong because routers are packet switches, not hosts. Options 3 and 4 invent rules about video. Option 5 confuses frame size with the packet size the network handles.

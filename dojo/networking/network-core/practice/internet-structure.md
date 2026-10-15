:: id=internet-structure-01 kp=internet-structure d=2 section=internet-structure-sec2
? **From K&R Knowledge Check §1.3 Q6 (padded to five options).** When we say that the Internet is a "network of networks," we mean?

1. The Internet is the fastest network ever built.
2. The Internet is made up of a lot of different networks that are interconnected to each other.
3. The Internet is made up of access networks at the edge, tier-1 networks at the core, and interconnected regional and content provider networks as well.
4. The Internet is the largest network ever built.
5. The Internet is a single network owned by one organisation.

**Correct:** 2, 3

**Solution:**
**Step:** Recall that "network of networks" is a statement about structure: many independently run networks, joined to each other.
**Step:** Option 2 states this directly. Option 3 gives the structure: access networks at the edge, tier-1 networks at the core, and regional and content-provider networks that are interconnected.
**Step:** Options 1 and 4 are claims about speed and size, which the phrase does not say. Option 5 contradicts it, since no single organisation owns the Internet. The answer is options 2 and 3. Option 5 is our own added option.

---

:: id=internet-structure-02 kp=internet-structure d=1 section=internet-structure-sec1
? Why can't the Internet simply link every access ISP to every other access ISP?

1. It would need about N squared links, which is far too many when N is in the millions.
2. Access ISPs have no routers.
3. ISPs are not allowed to have customers.
4. Links cannot carry packets.
5. It would need no links at all.

**Correct:** 1

**Solution:**
**Step:** Count the links. With N ISPs, each links to each of the others, which gives on the order of N squared links.
**Step:** For millions of ISPs that number is far too large to build and manage, so the approach does not scale.
**Step:** The other options give reasons that have nothing to do with how the number of links grows.

---

:: id=internet-structure-03 kp=internet-structure d=1 section=internet-structure-sec1
? What is a **global transit ISP** (backbone)?

1. A network to which access ISPs connect, so that one access ISP reaches another through it.
2. A single host that stores the whole Internet.
3. A kind of cable.
4. A programme that cuts packets.
5. A person who sets Internet rules.

**Correct:** 1

**Solution:**
**Step:** Recall the idea: instead of linking every pair of ISPs, create one global network that every access ISP connects to.
**Step:** An access ISP then reaches any other access ISP through this backbone. That needs one link per access ISP, instead of N squared.
**Step:** Options 2 to 5 name things that are not networks.

---

:: id=internet-structure-04 kp=internet-structure d=2 section=internet-structure-sec1
? What does it mean when two networks **peer**?

1. They are directly interconnected, typically at an exchange point.
2. One sells packets to the other for a fixed price.
3. They share a single owner.
4. They both become tier-1 ISPs.
5. They stop exchanging traffic.

**Correct:** 1

**Solution:**
**Step:** Recall the definition. A network peers with another when the two are directly interconnected.
**Step:** The locations where several networks meet to peer are called Internet exchange points or peering points.
**Step:** Options 2 and 3 add a price or common ownership to the definition, which it does not have. Option 4 and option 5 do not follow from it.

---

:: id=internet-structure-05 kp=internet-structure d=2 section=internet-structure-sec2
? Which of these is an example of a **tier-1 commercial ISP**?

1. A network with national and international coverage, such as Level 3, Sprint, AT&T or NTT.
2. A home's Wi-Fi router.
3. A neighbourhood's cable modem.
4. A university library's server.
5. A smartphone.

**Correct:** 1

**Solution:**
**Step:** Recall that tier-1 ISPs are a relatively small number of large, well-connected networks at the centre of the Internet.
**Step:** They have national and international coverage and peer with each other.
**Step:** Options 2 to 5 are devices at the edge. They are hosts or parts of access networks, not backbone providers.

---

:: id=internet-structure-06 kp=internet-structure d=2 section=internet-structure-sec2
? What is a **content provider network** (like Google's)?

1. A private network that connects the provider's data centres and brings services close to end users, sometimes bypassing tier-1 and regional ISPs.
2. A network of printers.
3. A tier-1 ISP with fewer customers.
4. A single access link.
5. A network that carries only email.

**Correct:** 1

**Solution:**
**Step:** Recall that companies such as Google, Microsoft and Amazon run their own global networks.
**Step:** These private networks connect their data centres and services to the Internet and reach users directly, so some traffic bypasses tier-1 and regional ISPs.
**Step:** Options 2 to 5 describe other things. The point is the size and the placement near users, not the type of content.

---

:: id=internet-structure-07 kp=internet-structure d=2 section=internet-structure-sec1
? Where do multiple networks meet to peer with each other?

1. Internet exchange points (IXPs), also called peering points.
2. A host's keyboard.
3. A forwarding table.
4. A circuit.
5. A queue.

**Correct:** 1

**Solution:**
**Step:** Peering is direct interconnection between networks.
**Step:** The physical places where many networks meet to do this are Internet exchange points, also known as peering points.
**Step:** The other options are not locations where networks interconnect.

---

:: id=internet-structure-08 kp=internet-structure d=3 section=internet-structure-sec1
? Why do two competing global backbones need to be interconnected?

1. Otherwise an access ISP on one backbone could not reach an access ISP on the other.
2. To make every packet slower.
3. To merge into a single company.
4. Because backbones cannot carry traffic by themselves.
5. To avoid having customers.

**Correct:** 1

**Solution:**
**Step:** Picture two backbones, A and B, each with its own set of customer access ISPs.
**Step:** A packet from a customer of A to a customer of B has to cross from one backbone to the other, so the two must be connected, which is peering.
**Step:** Without that connection the two sets of customers would be isolated from each other.
**Step:** Options 2, 3, 4 and 5 give reasons that are not needed for connectivity, so option 1 is the answer.

---

:: id=internet-structure-09 kp=internet-structure d=3 section=internet-structure-sec1
? 100 access ISPs connect in a full mesh. About how many links is that, compared with connecting each to one backbone?

1. About 4,950 links in a full mesh versus 100 to one backbone.
2. 100 in both cases.
3. About 200 links in a full mesh versus 10,000 to one backbone.
4. About 100 links in a full mesh versus 4,950 to one backbone.
5. The same number, because each ISP needs one link.

**Correct:** 1

**Solution:**
**Step:** In a full mesh each pair of ISPs has one link. The number of pairs is 100 x 99 / 2.
**Step:** That is 9,900 / 2 = 4,950 links.
**Step:** With one backbone, each of the 100 ISPs needs one link to it, so 100 links.
**Step:** Options 2 and 5 ignore the pairs, and options 3 and 4 reverse or misstate the counts, so option 1 is correct.

---

:: id=internet-structure-10 kp=internet-structure d=3 section=internet-structure-sec2
? Which statement describes where regional networks sit in the Internet?

1. Closer to the edge than tier-1 ISPs: they interconnect access networks and connect to tier-1 providers, and peer with each other.
2. At the very centre, above the tier-1 ISPs.
3. Inside every home.
4. Only inside data centres.
5. Nowhere, since they do not exist.

**Correct:** 1

**Solution:**
**Step:** Recall the layers of the structure. Tier-1 networks are at the centre and access networks are at the edge.
**Step:** Regional networks sit between them. They gather access networks close to home, peer with other regional networks and connect to the tier-1 providers.
**Step:** Option 2 puts them at the centre.
**Step:** Options 3, 4 and 5 place them in locations or deny they exist, so option 1 is correct.

---

:: id=internet-structure-11 kp=internet-structure d=3 section=internet-structure-sec2
? A content provider connects its servers directly to many access ISPs at exchange points. What is the likely benefit?

1. Traffic reaches users over a shorter path without climbing through tier-1 ISPs.
2. Users' data becomes smaller.
3. The servers become hosts for the ISPs.
4. The ISPs stop being networks.
5. The Internet becomes a single network.

**Correct:** 1

**Solution:**
**Step:** Consider the alternative path: access ISP, regional network, tier-1 ISP, and back down to the content provider.
**Step:** A direct connection at an exchange point bypasses the middle networks, so the path is shorter and uses fewer networks.
**Step:** Options 2 and 3 are not effects of peering: it does not shrink data or change roles.
**Step:** Options 4 and 5 are not effects either, since peering does not merge networks.

---

:: id=internet-structure-12 kp=internet-structure d=3 section=internet-structure-sec2
? Which statements about a point of presence (PoP) are true?

1. It is a collection of routers in one provider's network.
2. Customer networks connect to it by links.
3. Links join it to other PoPs of the same provider.
4. Other tier-1 networks may peer with the provider at it.
5. It is the name of a single cable.

**Correct:** 1, 2, 3, 4

**Solution:**
**Step:** Recall what a map of a tier-1 provider shows. Each node is not one machine but a group of routers.
**Step:** That group is a PoP. Some links join PoP routers down to customer networks, others join to other PoPs of the same provider, and others join to routers that connect to peering networks.
**Step:** So options 1, 2, 3 and 4 are true.
**Step:** Option 5 is false, since a PoP contains routers and links, not one cable.

---

:: id=internet-structure-13 kp=internet-structure d=3 section=internet-structure-sec2
? What distinguishes the Internet's "network of networks" structure from a single owned network?

1. Many independently run networks agree to interconnect and exchange packets.
2. One company controls every router.
3. All routers sit in one building.
4. Every host is connected to every other host.
5. Only tier-1 ISPs exist.

**Correct:** 1

**Solution:**
**Step:** Recall that each network, such as a campus network, an ISP or a content provider, has its own owner.
**Step:** The networks are joined to each other, and they exchange packets because they follow shared protocols.
**Step:** Options 2 and 3 describe central control and location, which the Internet lacks.
**Step:** Option 4 is the full mesh that does not scale, and option 5 leaves out the other kinds of networks.

---

:: id=internet-structure-14 kp=internet-structure d=4 section=internet-structure-sec1
? The early Internet used a single global backbone. Which change explains why this stopped being enough?

1. Competitors offered rival backbones, so backbones had to be interconnected through peering.
2. Backbones stopped carrying packets.
3. Hosts became smaller.
4. Links began to carry water.
5. Routers learned to forward without tables.

**Correct:** 1

**Solution:**
**Step:** A single backbone is a single business. If it is viable, others will want a share of it.
**Step:** Once competing backbones exist, access ISPs can choose between them, and a customer of one still has to reach customers of the others.
**Step:** So the backbones interconnect, which is peering, and that is how the structure moved from one backbone to many interconnected networks.
**Step:** The other options do not explain the change.

---

:: id=internet-structure-15 kp=internet-structure d=4 section=internet-structure-sec2
? NYSERNet is a regional network that provides Internet access to universities, colleges, museums, healthcare facilities and K-12 schools in New York State. Where does it fit?

1. Between the access networks it serves and the tier-1 providers it connects to.
2. At the very centre, as a tier-1 ISP.
3. Inside a single home.
4. Below the hosts, as a link.
5. Outside the Internet.

**Correct:** 1

**Solution:**
**Step:** Note what it does: it serves many institutions in one state, not the whole world.
**Step:** That is the role of a regional network. It collects the access networks of institutions and connects them upwards to the tier-1 providers and sideways to other regional networks.
**Step:** Option 2 would require national and international coverage, which a state network lacks.
**Step:** Options 3, 4 and 5 misplace it, so option 1 is correct.

---

:: id=internet-structure-16 kp=internet-structure d=4 section=internet-structure-sec2
? Which statements describe how content providers differ from tier-1 ISPs?

1. A content provider runs its own network to bring its services close to users.
2. A tier-1 ISP provides national and international coverage to many customers.
3. A content provider's private network may bypass tier-1 and regional ISPs.
4. Content providers are always tier-1 ISPs.
5. Tier-1 ISPs do not peer with each other.

**Correct:** 1, 2, 3

**Solution:**
**Step:** Recall the roles. A tier-1 ISP is a large provider with national and international coverage, and it peers with other tier-1 ISPs.
**Step:** A content provider runs a private global network so that its services sit close to users, and it can connect directly to access ISPs, bypassing the middle layers.
**Step:** Option 4 confuses the two kinds of network.
**Step:** Option 5 is false because tier-1 ISPs do peer. The answer is options 1, 2 and 3.

---

:: id=internet-structure-17 kp=internet-structure d=5 section=internet-structure-sec1
? An engineer says: "One global backbone is the cleanest design, so we should return to it." Which facts argue against this?

1. If the backbone business is viable, competitors will create rival backbones that need to interconnect.
2. A single backbone is a single point of control for the whole Internet.
3. Content providers want to reach users directly, without a middle network.
4. Peering and regional networks already provide interconnection at lower cost.
5. A single backbone needs N squared links.

**Correct:** 1, 2, 3, 4

**Solution:**
**Step:** Check the claim against what is known. One backbone needs only about N links, so option 5, which says N squared, is false and not an argument.
**Step:** The competitive argument holds: if the business is viable, rival backbones appear (option 1), which already ends the single-backbone design. It also puts one organisation in control of all connectivity (option 2).
**Step:** Content providers build their own networks to reach users directly (option 3), and regional networks with peering at exchange points already interconnect networks (option 4).
**Step:** These facts together explain why the Internet is a network of networks rather than one backbone.
**Step:** The correct options are 1, 2, 3 and 4.

---

:: id=internet-structure-18 kp=internet-structure d=5 section=internet-structure-sec2
? A packet goes from a university's access network to a web server. Which path is consistent with the structure of the Internet?

1. University access network, regional network, tier-1 ISP, another regional or access network, the web server's network.
2. University access network directly to every web server in the world.
3. University access network, then a circuit reserved across the whole world.
4. University access network, the host, the link, the router, and back.
5. A single tier-1 ISP, with no other network.

**Correct:** 1

**Solution:**
**Step:** Recall the layers. Access networks sit at the edge, regional networks interconnect them, and tier-1 ISPs form the core.
**Step:** A path between two edge networks can climb through a regional network to a tier-1 ISP and come down again. Content providers may shorten it by connecting directly.
**Step:** Option 2 would require the full mesh that does not scale, and option 3 describes circuit switching, which the Internet core does not use.
**Step:** Option 4 is not a path from source to destination, and option 5 leaves out the access networks at both ends.
**Step:** So option 1 is consistent with the structure.

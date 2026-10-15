---
topic: what-is-the-internet
title: What Is the Internet?
order: 10
kps:
  - key: internet-components
    title: The Internet's parts and what it does for applications
  - key: protocols
    title: Network protocols
    prerequisites: [internet-components]
---

# Lesson: full
:: id=what-is-the-internet-lesson minutes=18 title="What is the Internet?"

## Hosts, packet switches and links
:: role=tutorial kp=internet-components

Ask ten people what the Internet is and you get ten answers. Engineers answer in two ways. The first is the **nuts-and-bolts view**: list the pieces and say how they fit together. The second is the **services view**: say what the Internet does for the programs that use it. We take the nuts and bolts first.

Start at the **edge** of the network. Billions of devices connect there: laptops, phones, servers in data centres, game consoles, security cameras, smart fridges, cars, bikes, even toasters. Each one is called a **host**, or an **end system**. A host is where data starts or ends up.

Between the hosts sits the machinery that makes it a network. **Packet switches** receive a **packet** (a chunk of data) on one link and forward it towards the next stop. There are two kinds: **routers** and **link-layer switches**. We meet the difference later. For now both are "a box that passes packets along".

**Links** join everything: hosts to switches, and switches to each other. A link can be copper cable, optical fibre or a radio channel such as Wi-Fi.

So the pieces are hosts, packet switches and links. Hosts send and receive. Packet switches pass packets along. Links carry them between neighbours.

---

## Example: a photo travels from a phone to a cloud server
:: role=example kp=internet-components id=internet-components-sec1

Mia uploads a photo from her phone to a cloud-storage server. The path is:

phone → home Wi-Fi router → ISP router A → ISP router B → data-centre switch → storage server

**Hosts.** The photo starts at the phone and ends at the storage server. These two are the **hosts**. They are the only places where the data is created or used.

**Packet switches.** The home Wi-Fi router, ISP router A, ISP router B and the data-centre switch each receive packets and forward them. That makes **four packet switches**. None of them wants the photo for itself. Their job is to pass it along.

**Links.** Between each neighbouring pair there is a link: the Wi-Fi radio link from the phone to the home router, the cable or fibre from the home to the ISP, the fibre between the two ISP routers, the cable to the data centre, and the short cable from the switch to the server. That makes **five links**, one more than the number of packet switches, because the path alternates link, device, link, device, link.

**Packets.** The photo is far too big to send at once. The phone cuts it into many packets, and each is forwarded separately along this path.

---

:: role=check kp=internet-components id=internet-components-check-1a
? A smart thermostat in a flat sends temperature readings to a company server. The path is thermostat → home router → ISP router → server. Which statement classifies these devices correctly?

1. The thermostat and the server are hosts; the home router and ISP router are packet switches.
2. All four devices are hosts, because each one handles the readings.
3. The thermostat is a host; the server and both routers are packet switches.
4. The home router and ISP router are hosts, because they are connected to the Internet.
5. The thermostat and the home router are hosts; the ISP router and server are packet switches.

**Correct:** 1

**Solution:**
**Step:** Recall the two roles. A **host** (end system) is where data starts or ends up. A **packet switch** (router or link-layer switch) only receives packets and forwards them towards the next stop.
**Step:** The readings are created in the thermostat and consumed by the server, so those two are hosts. The home router and the ISP router just pass packets along, so they are packet switches.
**Step:** Option 2 and option 4 mix the roles up: handling or touching the data does not make a device a host. Option 3 calls the server a packet switch, but it is where the data ends up. Option 5 calls the home router a host, but it forwards packets for other devices. The answer is option 1.

---

:: role=check kp=internet-components id=internet-components-check-1b
? A security camera in a shop sends video to a cloud server. The path is camera → shop router → ISP router 1 → ISP router 2 → server, and each neighbouring pair is joined by one link. How many hosts, packet switches and links are on the path?

1. 2 hosts, 3 packet switches, 4 links
2. 2 hosts, 3 packet switches, 3 links
3. 3 hosts, 2 packet switches, 4 links
4. 5 hosts, 0 packet switches, 4 links
5. 2 hosts, 4 packet switches, 5 links

**Correct:** 1

**Solution:**
**Step:** Recall that hosts are the two ends of the path (where the data starts and ends), packet switches are the devices in between that forward packets, and a link joins each neighbouring pair.
**Step:** The camera and the server are the hosts: 2. The shop router, ISP router 1 and ISP router 2 are in between: 3 packet switches.
**Step:** There are 5 devices in a row, so 4 gaps between them, and each gap is one link: 4 links. That is the answer in option 1.
**Step:** Option 2 forgets that a link also joins the last router to the server. Options 3 and 4 count forwarding devices as hosts. Option 5 invents an extra switch and link that are not on the path.

---

## Networks of networks, and who sets the rules
:: role=tutorial kp=internet-components

Hosts, packet switches and links are grouped into **networks**. Each network belongs to someone who runs it: a university runs its campus network, a company runs its office network, an ISP runs the network that connects its customers. A campus network is *not* the Internet. It is one small part of it.

The networks are joined to each other, and each joins others in turn. So the Internet is a **network of networks**: no single machine or owner holds it together, just many independently run networks that agree to exchange packets.

What makes the agreement work is **protocols**. Everything that is sent or received between hosts and packet switches follows a protocol, so protocols are everywhere in a network. A protocol is a shared way of doing something, so someone has to write the shared way down. For the Internet this is the **IETF** (Internet Engineering Task Force). Its standards are published as **RFCs** (Requests for Comments).

---

## Example: from one campus to another
:: role=example kp=internet-components id=internet-components-sec2

A student on the Northfield campus network opens a lecture page hosted by a server on the Eastbrook campus network. The packets cross three networks:

Northfield campus network → a nationwide backbone network → Eastbrook campus network

**Who owns what.** Northfield runs its own campus network and Eastbrook runs its own. A backbone provider runs the network in the middle. Three owners, three networks, and the student never has to know about any of them.

**Why it still works.** The student's laptop and the Eastbrook server have never met, and the three networks were built by different people. Their packets still get through because every device on the path follows the same Internet protocols. The campus router and the backbone router both understand the same packet format, even though neither of them has any idea what the packets contain.

**Why it is called a network of networks.** Notice that no network is "the Internet" alone. The campus networks and the backbone are each a network, and the Internet is what you get by joining them all. The standards that keep them joined are written by the IETF as RFCs, not by any one of the three owners.

---

:: role=check kp=internet-components id=internet-components-check-2a
? A tech firm runs its own office network and connects it to an ISP's network, which connects to many other networks. Which statement best describes the Internet in this picture?

1. The Internet is the firm's office network plus the ISP's network, and nothing else.
2. The Internet is one huge network run by a single company that rents it out to the others.
3. The Internet is a collection of independently owned networks that exchange packets by following shared protocols.
4. The Internet is the set of all servers that host websites.
5. The Internet is the ISP's network, and the office network is only a customer of it.

**Correct:** 3

**Solution:**
**Step:** Recall the nuts-and-bolts picture: hosts, packet switches and links are grouped into networks, each owned by some organisation, and the Internet is a **network of networks** joined by shared protocols.
**Step:** The firm owns its office network and the ISP owns its own. Neither owns the whole thing, and the ISP's network connects to many more, so the Internet is the whole collection joined by shared protocols. That is option 3.
**Step:** Option 1 stops after two networks. Option 2 imagines a single owner, but no one company runs the Internet. Option 4 describes some hosts, not the network that joins them. Option 5 treats the office network as outside the Internet, but a network that joins in is part of it.

---

:: role=check kp=internet-components id=internet-components-check-2b
? A university adds a new Wi-Fi network for its library. Who decides how the library's routers must format and forward the packets they exchange with the rest of the Internet?

1. The university alone, since it owns the routers.
2. Each router's manufacturer, which can pick any format it likes.
3. Whichever ISP the university buys service from.
4. Shared Internet protocols, standardised by the IETF in RFCs, which every network follows.
5. The first host that sends a packet through the routers.

**Correct:** 4

**Solution:**
**Step:** Recall that everything sent and received on the Internet follows a protocol, and that the IETF writes the Internet's standard protocols as RFCs. A standard is what lets networks owned by different people exchange packets.
**Step:** If each owner chose their own format, the library's routers could not talk to the ISP's routers. They can, because both follow the same RFC-defined protocols. That is option 4.
**Step:** Options 1, 2 and 3 each give one party the power to choose, which would break the agreement that makes the network of networks work. Option 5 has no basis: a host does not set rules for routers.

---

## The services view
:: role=tutorial kp=internet-components

The nuts-and-bolts view lists the pieces. The **services view** asks what the pieces are *for*. Programs such as web browsers, video-call apps and online games run on hosts and need to exchange data with other programs on other hosts. The Internet gives them an **interface** to do that: a program hands over data and says where it should go, and the network delivers it.

So the Internet is a **platform** on which applications are built. Applications can be very complicated. A streaming service has recommendation code, video encoders, payment systems and much more. But all of that sits on top of a plain service underneath: **deliver data from one point in the network to another**.

The two views describe the same thing. "A collection of hosts, packet switches and links" is the nuts-and-bolts view. "A platform for building applications that exchange data" is the services view.

---

## Example: streaming a film, in two views
:: role=example kp=internet-components id=internet-components-sec3

Sam presses play on a film in a streaming app. Two questions can be asked about what happens next, and each gets its answer from a different view.

**Services view: what is the Internet doing for the app?** The player app on Sam's laptop needs film data from the streaming company's server. It hands its requests to the Internet and the Internet carries them to the server, then carries the film back. That delivery is the Internet's whole job here.

**What is *not* the Internet's job.** Choosing which film to recommend, compressing the video and charging Sam's card are done by the applications on the hosts. They are complicated, but they happen at the ends. The network in the middle does not know what a film is.

**Nuts-and-bolts view: what carries the data?** The same delivery is done by the laptop (a host), the home router and ISP routers (packet switches), the links between them and the streaming company's data-centre servers (hosts), all following Internet protocols.

---

:: role=check kp=internet-components id=internet-components-check-3a
? Which of these descriptions of the Internet is a **services view**?

1. A network of networks made of hosts, packet switches and links.
2. An infrastructure that provides applications such as video calls and online games with a way to send and receive data to each other.
3. A set of routers owned by telecommunications companies.
4. A collection of billions of connected computing devices.
5. A set of hardware and software that executes standard protocols.

**Correct:** 2

**Solution:**
**Step:** Recall the difference. The nuts-and-bolts view lists the components (hosts, packet switches, links, networks, protocols). The services view says what the Internet does for applications: it provides a way for programs on different hosts to exchange data.
**Step:** Option 2 talks about what applications get from the Internet, so it is the services view.
**Step:** Options 1, 3, 4 and 5 each list components of the network (networks, routers, devices, hardware and protocols), so each is a nuts-and-bolts description. The answer is option 2.

---

:: role=check kp=internet-components id=internet-components-check-3b
? During a video call, the call app on Ana's laptop compresses her camera feed and the Internet delivers it to her friend's laptop. Which job belongs to the Internet rather than to the app?

1. Compressing the camera feed into a smaller stream.
2. Delivering the packets that carry the stream from Ana's laptop to her friend's laptop.
3. Deciding what the call window looks like.
4. Noticing that Ana has muted her microphone.
5. Choosing which video codec the app uses.

**Correct:** 2

**Solution:**
**Step:** Recall that, in the services view, the Internet is the platform that **delivers data from one point to another**. The application does everything else: what the data means, how it is made and how it is shown.
**Step:** Compression, window design, the mute state and the codec choice are all about the call itself, so they are the app's business, done at the hosts. Only the delivery of packets between the two laptops is done by the network between them. The answer is option 2.

---

## What is a protocol?
:: role=tutorial kp=protocols

Everything in a network is controlled by protocols, so let us see what one is by looking at ones people already use.

**The "what time is it" protocol.** You walk up to someone and say "excuse me, do you have the time?" They glance at their watch and tell you. There are two messages, a request and a reply, and one action: the second person looks at their watch.

**The question-asking protocol.** A lecturer asks "any questions?" A student with no question looks down. A student with one raises a hand. The lecturer acknowledges the hand, the student asks, and the lecturer answers.

Look at what both have in common. Specific **messages** are sent, and specific **actions** are taken when a message is received. The same is true of a network protocol, except that the parties are hosts, packet switches and applications, not people.

Many protocols open with a short greeting, then move to the real request and response. A person might say "excuse me?" and wait for a nod before asking the time. A web browser does the same in a network: it first asks the server to set up a connection, and only then sends its request for a page.

---

## Example: the time protocol, step by step
:: role=example kp=protocols id=protocols-sec1

Trace the "what time is it" protocol from start to finish, then match each step to a web visit.

1. **Greeting.** Person A says "excuse me, do you have the time?" This message opens the exchange. The web equivalent is the browser's request to set up a connection with a server.
2. **Agreement to talk.** Person B turns and nods. This tells A that B is listening. The web equivalent is the server accepting the connection.
3. **Request.** A says "what time is it?" This is a request, and the web equivalent is the browser asking for a page.
4. **Action on receipt.** B looks at their watch. No message is sent here, but it is part of the protocol: receiving the request makes B do something. The web equivalent is the server finding the page.
5. **Response.** B says "it's ten past three." The web equivalent is the server sending the page back.

If B stays silent after step 1, A knows the protocol has stalled and will not go on to step 3. Network protocols have rules for those cases too.

---

:: role=check kp=protocols id=protocols-check-1a
? Which of these human scenarios is a **protocol** (messages exchanged between parties, with an action taken on receipt)?

1. A person reading a novel on a train.
2. A person asleep on a sofa.
3. A customer calling out "table for two?", a host answering "this way", and the customer following the host to a table.
4. A person looking out of a window.
5. A person writing a shopping list.

**Correct:** 3

**Solution:**
**Step:** Recall the definition: a protocol involves **messages** sent and received between parties, and **actions** taken when a message is received.
**Step:** In option 3 there are two parties, a request, a reply, and an action on the reply (following the host). That is a protocol.
**Step:** The other four are done by a single person with nobody to exchange messages with, so there is nothing to define the format or order of. The answer is option 3.

---

:: role=check kp=protocols id=protocols-check-1b
? A browser contacts a web server. Which step plays the same part as "excuse me, do you have the time?" in the time protocol?

1. The server sending the web page back.
2. The browser asking the server to set up a connection.
3. The browser displaying the page on the screen.
4. The server looking up the page on disk.
5. The browser closing the window.

**Correct:** 2

**Solution:**
**Step:** Recall the two phases. The time protocol begins with a greeting ("excuse me, do you have the time?"), which asks the other party to talk, and then moves to the request and response. The web has the same two phases: a connection request first, then the request and response for the page.
**Step:** The greeting matches the browser's request to set up a connection, which is option 2.
**Step:** Option 1 matches the reply, option 4 matches the action taken on receipt, and options 3 and 5 are local actions in the browser with no message exchanged, so neither is a step of the exchange.

---

## Format, order and actions
:: role=tutorial kp=protocols

We can now say exactly what a network protocol is. A **protocol** defines:

- the **format** of the messages sent and received between network entities (what a message looks like and what each part means),
- the **order** in which they are sent and received, and
- the **actions** taken when a message is sent or received.

These are the three questions to ask of any protocol. In the time protocol, the format is a spoken question. The order is greeting before request before reply. The action is looking at the watch.

---

## Example: a tiny protocol, taken apart
:: role=example kp=protocols id=protocols-sec2

A sensor and a server use this protocol:

1. The sensor sends `HELLO <id>`, where `<id>` is its 4-digit number.
2. The server replies `READY`. If the id is unknown, it replies `DENIED` and ignores everything else.
3. After `READY`, the sensor sends `TEMP <value>` once.
4. The server stores the value and replies `OK`.

**Format.** Every message is a word, then an optional value: `HELLO 4021`, `TEMP 21.5`. `READY`, `DENIED` and `OK` carry no value. The format answers "what does a message look like?"

**Order.** `HELLO` goes first, then the server's reply, then `TEMP`, then `OK`. The sensor cannot send `TEMP` before it has seen `READY`. The order answers "who sends what, and when?"

**Actions.** On `HELLO` the server checks the id, and on `TEMP` it stores the value. On `DENIED` the sensor stops. Actions answer "what happens when a message arrives?"

All three together are the protocol. Change any one and a sensor built for the old version may no longer work with the new server.

---

:: role=check kp=protocols id=protocols-check-2a
? In the sensor protocol, the server stores the temperature value when it receives `TEMP 21.5`. Which part of the protocol's definition is that?

1. The format of the message.
2. The order of the messages.
3. The action taken on receipt of a message.
4. The link the message travels over.
5. The owner of the network.

**Correct:** 3

**Solution:**
**Step:** Recall that a protocol defines the format and order of messages, and the actions taken when messages are sent and received.
**Step:** Storing the value is something that the server **does** because the message arrived. That is an action on receipt, which is option 3.
**Step:** The shape of `TEMP 21.5` is the format, and "TEMP only after READY" is the order. The link and the network's owner are not parts of a protocol's definition.

---

:: role=check kp=protocols id=protocols-check-2b
? A programmer changes the sensor protocol so that the sensor may send `TEMP` before the server has replied `READY`. Which part of the protocol did they change?

1. The format of the messages.
2. The order of the messages.
3. The action the server takes when it receives `TEMP`.
4. The physical medium.
5. The number of hosts.

**Correct:** 2

**Solution:**
**Step:** Recall the three parts: format (what a message looks like), order (what must be sent and received before what), and actions (what happens on send or receipt).
**Step:** The messages still look the same, and the server still stores the value on `TEMP`. What changed is **when** `TEMP` may be sent relative to `READY`, which is the order. The answer is option 2.
**Step:** The change does not touch the medium or the number of hosts, so options 4 and 5 are out.

---

# Lesson: recap
:: id=what-is-the-internet-recap minutes=4 title="What is the Internet?: recap"

## The Internet's parts and what it does
:: role=tutorial kp=internet-components

**Nuts and bolts.** **Hosts** (end systems) send and receive data at the edge. **Packet switches** (routers and link-layer switches) forward packets in between. **Links** (cable, fibre, radio) join them. They are grouped into networks, each with its own owner, and the Internet is the **network of networks** formed by joining them. The IETF writes the shared protocols as **RFCs**.

**Services.** The Internet is a platform for applications: it delivers data from one point to another. Everything else, such as what the data means, is done by applications on the hosts.

---

## Example: the same upload, two views
:: role=example kp=internet-components

A phone uploads a photo to a server through a home router and two ISP routers. Phone and server are hosts, the three routers are packet switches, and there are four links. Services view: the phone's app only needed its data delivered to the server.

---

## Protocols
:: role=tutorial kp=protocols

A **protocol** defines the **format** and **order** of messages sent and received among network entities, and the **actions** taken when a message is sent or received. Human examples: asking the time, or asking a question in class. Many protocols open with a greeting and then run a request and response, as the web does.

---

## Example: classify a change
:: role=example kp=protocols

Changing `HELLO 4021` to `HI 4021` changes the **format**. Letting the server answer before it hears `HELLO` changes the **order**. Making the server log each reading changes an **action**.

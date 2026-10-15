:: id=layering-01 kp=layering d=1 section=layering-sec2
? **From K&R Knowledge Check §1.5 Q1 (matching, row 1).** Which layer of the Internet protocol stack contains the protocols that are part of a distributed network application?

1. Application layer
2. Transport layer
3. Network layer
4. Link layer
5. Physical layer

**Correct:** 1

**Solution:**
**Step:** Look for the layer whose protocols belong to the application itself. The distributed pieces of an application, such as a browser and a web server, exchange messages using an application-layer protocol.
**Step:** HTTP, SMTP and DNS are examples of protocols at this layer.
**Step:** The lower layers move data on behalf of the application: transport between processes, network between hosts, link between neighbours and physical for the bits.

---

:: id=layering-02 kp=layering d=1 section=layering-sec2
? **From K&R Knowledge Check §1.5 Q1 (matching, row 2).** Which layer of the Internet protocol stack handles the transfer of data between one process and another process, typically on different hosts?

1. Application layer
2. Transport layer
3. Network layer
4. Link layer
5. Physical layer

**Correct:** 2

**Solution:**
**Step:** The key words are "one process and another process". A process is a running program, and one host may run many of them.
**Step:** The layer that delivers data to the right process is the transport layer, which TCP and UDP belong to.
**Step:** The network layer delivers to the host only, and it does not choose among the processes on that host.

---

:: id=layering-03 kp=layering d=1 section=layering-sec2
? **From K&R Knowledge Check §1.5 Q1 (matching, row 3).** Which layer of the Internet protocol stack handles the delivery of datagrams from a source host to a destination host?

1. Application layer
2. Transport layer
3. Network layer
4. Link layer
5. Physical layer

**Correct:** 3

**Solution:**
**Step:** The key words are "datagrams" and "source host to destination host". A datagram is the unit of the network layer.
**Step:** The network layer is the one that carries datagrams across the routers between the two hosts. In the Internet this is IP.
**Step:** The link layer moves frames, and only between neighbouring devices.

---

:: id=layering-04 kp=layering d=1 section=layering-sec2
? **From K&R Knowledge Check §1.5 Q1 (matching, row 4).** Which layer of the Internet protocol stack handles the transfer of data between neighbouring network devices?

1. Application layer
2. Transport layer
3. Network layer
4. Link layer
5. Physical layer

**Correct:** 4

**Solution:**
**Step:** The key words are "neighbouring network devices": two devices joined by one link, such as a host and its first router.
**Step:** That hop-by-hop job belongs to the link layer, for example Ethernet or Wi-Fi.
**Step:** The network layer is end to end across many such hops, and the physical layer deals only with bits.

---

:: id=layering-05 kp=layering d=1 section=layering-sec2
? **From K&R Knowledge Check §1.5 Q1 (matching, row 5).** Which layer of the Internet protocol stack handles the transfer of a bit into and out of a transmission medium?

1. Application layer
2. Transport layer
3. Network layer
4. Link layer
5. Physical layer

**Correct:** 5

**Solution:**
**Step:** The description concerns single bits on the medium, such as signals on a wire, light in a fibre or radio waves.
**Step:** The layer that moves individual bits across the link is the physical layer.
**Step:** The link layer works with frames, which are made of many bits, so it is one level above.

---

:: id=layering-06 kp=layering d=1 section=layering-sec1
? What does it mean that a layer "provides a service to the layer above"?

1. The layer implements a function that the layer above can use, relying on the services of the layer below.
2. The layer above must copy the layer's code.
3. The layers share one memory.
4. The layer below must know what the layer above is doing.
5. The layer controls the hardware of the layer above.

**Correct:** 1

**Solution:**
**Step:** Recall the structure of a layered design: each layer offers a service through an interface.
**Step:** To implement it, the layer calls on the services of the layer below. The layer above only uses the interface.
**Step:** So no layer needs to know the internals of another, which rules out options 2 to 5.

---

:: id=layering-07 kp=layering d=1 section=layering-sec2
? HTTP, SMTP and DNS are all protocols of which layer?

1. Application layer
2. Transport layer
3. Network layer
4. Link layer
5. Physical layer

**Correct:** 1

**Solution:**
**Step:** These protocols define messages exchanged between the parts of a distributed application: web, email and name lookup.
**Step:** Protocols that serve a specific application are application-layer protocols.
**Step:** Transport (TCP, UDP), network (IP), link (Ethernet, Wi-Fi) and physical are general-purpose and not tied to one application.

---

:: id=layering-08 kp=layering d=2 section=layering-sec2
? Which statements about the transport layer are correct?

1. It transfers data from one process to another process.
2. TCP, a transport protocol, provides reliable data transfer on top of a network that can lose packets.
3. It identifies the destination process using information in its header.
4. It chooses the physical route through the routers.
5. It converts bits into radio waves.

**Correct:** 1, 2, 3

**Solution:**
**Step:** The transport layer's job is process-to-process transfer, so option 1 is true.
**Step:** TCP adds reliability on top of IP, which can lose packets, so option 2 is true. The segment header carries what is needed to find the process, so option 3 is true.
**Step:** Choosing the route through routers is the network layer's job (option 4), and turning bits into radio waves is the physical layer's job (option 5).

---

:: id=layering-09 kp=layering d=2 section=layering-sec2
? A student says: "Host-to-host delivery and process-to-process delivery are the same thing". How would you correct this?

1. Host-to-host delivery (network layer) gets data to the right machine; process-to-process delivery (transport layer) gets it to the right program on that machine.
2. They are the same, but the transport layer is faster.
3. Process-to-process delivery is done by the link layer.
4. Host-to-host delivery is done by the application.
5. A host can run only one process.

**Correct:** 1

**Solution:**
**Step:** A host (a computer) can run many processes at once, such as a browser, a mail client and a game.
**Step:** Network-layer delivery gets a datagram to the right host. The transport layer then delivers the segment to the right process on that host.
**Step:** The link layer deals with neighbouring devices, and option 5 is false.

---

:: id=layering-10 kp=layering d=2 section=layering-sec2
? A datagram is dropped by an overloaded router. Which statement fits the Internet's design?

1. The network layer gives best-effort service, so the loss is possible, and a transport protocol such as TCP can recover from it.
2. The network layer guarantees delivery, so this cannot happen.
3. The physical layer retransmits the datagram.
4. The application must always recover from it.
5. The datagram is automatically duplicated at the receiver.

**Correct:** 1

**Solution:**
**Step:** Recall the service model of the Internet's network layer: best effort, with no guarantee of delivery.
**Step:** So a datagram can be lost in a router buffer. If an application needs reliability, the transport layer provides it, as TCP does with retransmissions.
**Step:** Options 2 and 3 contradict the model. Option 4 is wrong because the transport layer usually takes care of it before the application is involved.

---

:: id=layering-11 kp=layering d=3 section=layering-sec2
? A laptop runs a browser and a chat program. Both use the same network connection. A datagram arrives with a chat message. Which layer makes sure the message reaches the chat program and not the browser?

1. The transport layer
2. The network layer
3. The link layer
4. The physical layer
5. The IP address in the datagram, and so the network layer

**Correct:** 1

**Solution:**
**Step:** Both programs run on the same host, so they share the same IP address.
**Step:** The network layer's job ends when the datagram has reached the host. It cannot tell the two programs apart.
**Step:** The transport layer uses information in its header, such as the port number, to deliver the data to the right process.
**Step:** Option 5 is tempting but wrong, because both programs have the same IP address.

---

:: id=layering-12 kp=layering d=3 section=layering-sec1
? A university replaces its wired links with a new link technology. Which software layers, apart from the link and physical ones, need changes for the web browser to keep working?

1. None: the layers above keep using the same service interface.
2. The application layer only.
3. The transport and network layers must be rewritten.
4. Every layer must be redesigned.
5. The web server must be replaced.

**Correct:** 1

**Solution:**
**Step:** Only the implementation of the lowest layers changes. Their service ("deliver this frame to the neighbour") stays the same.
**Step:** The network layer calls the link layer through the same interface as before, so it does not notice the new technology.
**Step:** Layers above are protected in the same way, so the browser and the web server keep working. This is the modularity advantage of layering.
**Step:** Options 2 to 5 say the opposite and would remove the advantage.

---

:: id=layering-13 kp=layering d=3 section=layering-sec2
? What is the main difference between TCP and a plain best-effort delivery service such as IP?

1. TCP adds reliable data transfer between two processes on top of an unreliable network layer.
2. TCP is faster in all cases.
3. TCP replaces the link layer.
4. IP provides reliable delivery, and TCP does not.
5. TCP only works for email.

**Correct:** 1

**Solution:**
**Step:** IP delivers datagrams on a best-effort basis, which means that it can lose, delay or reorder them.
**Step:** TCP sits above IP in the transport layer and uses extra information in its headers to detect missing data and have it resent.
**Step:** So an application using TCP sees a reliable stream, although the layer below is not reliable.
**Step:** Option 4 reverses the roles, and options 2, 3 and 5 are invented.

---

:: id=layering-14 kp=layering d=3 section=layering-sec2
? How does the scope of the link layer differ from that of the network layer?

1. The link layer moves a frame across one link between neighbouring devices; the network layer moves a datagram all the way from source host to destination host across many links.
2. They have the same scope.
3. The link layer works end to end and the network layer only across a link.
4. The link layer chooses the process.
5. The network layer sends the bits.

**Correct:** 1

**Solution:**
**Step:** Think of a trip through several routers. The datagram travels from the source to the destination.
**Step:** On each hop, a link layer sends the datagram inside a frame to the neighbouring device, and the next hop uses a new frame.
**Step:** So the link layer's scope is one hop and the network layer's scope is the whole path.
**Step:** Options 3 to 5 swap or misplace the jobs, so option 1 is the answer.

---

:: id=layering-15 kp=layering d=3 section=layering-sec2
? The cable between a laptop and the wall is unplugged. Which statement is the best diagnosis in terms of layers?

1. The physical layer cannot send bits, so every layer above it stops working.
2. Only the application layer is affected.
3. Only the transport layer is affected.
4. The network layer reroutes the signal through the air.
5. Nothing is affected, because the upper layers do not need the cable.

**Correct:** 1

**Solution:**
**Step:** Each layer relies on the service of the layer below it.
**Step:** An unplugged cable means the physical layer cannot move bits into or out of the medium.
**Step:** Without bits, the link layer cannot send frames, the network layer cannot send datagrams and so on up to the application.
**Step:** So the failure at the bottom is seen by every layer above.

---

:: id=layering-16 kp=layering d=4 section=layering-sec1
? A developer proposes that the web browser should check whether the laptop is on Wi-Fi or Ethernet and change how it builds HTTP messages accordingly. What is wrong with this design from a layering point of view?

1. It breaks the separation of layers: the application protocol should not depend on the link technology, which the lower layers hide.
2. Nothing: it is the recommended design.
3. It would make Wi-Fi illegal.
4. It would stop routers from forwarding.
5. It makes packets longer.

**Correct:** 1

**Solution:**
**Step:** Layering works because each layer depends only on the service of the layer below, not on how it is implemented.
**Step:** HTTP messages should be the same whether the link layer is Wi-Fi or Ethernet.
**Step:** Tying the application to the link technology removes the modularity benefit. Each new link technology would force changes in applications.
**Step:** The proposal does not affect the legality of Wi-Fi or router operation, so options 3 and 4 are irrelevant.

---

:: id=layering-17 kp=layering d=4 section=layering-sec2
? Which statements about the scope of the five layers are correct?

1. Physical: bits on the medium of a link.
2. Link: between neighbouring devices on one link.
3. Network: between source and destination hosts.
4. Transport: between processes.
5. Application: between routers only.

**Correct:** 1, 2, 3, 4

**Solution:**
**Step:** Go through the layers from the bottom. The physical layer moves bits across a medium, so option 1 is true.
**Step:** The link layer sends frames between neighbouring devices, so option 2 is true. The network layer delivers datagrams between the two end hosts, so option 3 is true.
**Step:** The transport layer delivers between processes, so option 4 is true.
**Step:** Application-layer protocols run between the distributed pieces of an application, which are on the end hosts, so option 5 is false.

---

:: id=layering-18 kp=layering d=3 section=layering-sec1
? In the airline analogy, the check-in function at the departure airport and the baggage claim at the arrival airport together provide the service of getting you and your bags from source to destination. What does this show about layers?

1. A layer has a counterpart at the other end, and together the two implement the layer's service.
2. Layers exist only at the departure side.
3. Layers are not related to services.
4. Each layer works alone with no counterpart.
5. Only the bottom layer has a counterpart.

**Correct:** 1

**Solution:**
**Step:** The analogy looks horizontally: take-off functions on one side and landing functions on the other.
**Step:** Each pair of related functions works together to provide a service between the two ends.
**Step:** In the Internet, a layer at the sender and the same layer at the receiver play the same roles, and they exchange units of data using the layer's protocol.
**Step:** So layers have counterparts at both ends and are defined by the service they provide.

---

:: id=layering-19 kp=layering d=4 section=layering-sec2
? A web server sends a page to your browser. In what order does the data pass through the layers at the server, starting from the first?

1. Application, transport, network, link, physical.
2. Physical, link, network, transport, application.
3. Application, network, transport, link, physical.
4. Transport, application, link, network, physical.
5. Link, physical, application, transport, network.

**Correct:** 1

**Solution:**
**Step:** The sender starts with the application, which produces the message.
**Step:** The data then goes down: the transport layer builds a segment, the network layer a datagram and the link layer a frame.
**Step:** The physical layer finally sends the bits over the medium.
**Step:** Option 2 is the order at the receiver, from the wire up to the application. The others mix the order.

---

:: id=layering-20 kp=layering d=5 section=layering-sec2
? A student argues: "IP delivers every datagram to the destination host, so TCP is unnecessary." What is the best rebuttal?

1. IP is best effort and can lose datagrams, so an application that needs reliability relies on TCP at the transport layer.
2. TCP is needed to make IP faster.
3. IP cannot send data to a host, only to a link.
4. TCP replaces the physical layer.
5. The student is right: nothing is lost on the Internet.

**Correct:** 1

**Solution:**
**Step:** Check the claim against the service model. IP is best effort: it tries to deliver but promises nothing.
**Step:** Datagrams can be dropped, for example when a router buffer is full, and they may arrive late or out of order.
**Step:** An application such as file transfer needs every byte. It uses TCP, which numbers data, detects what is missing and retransmits it.
**Step:** The student confuses a host-to-host best-effort service with a process-to-process reliable service. Those are different layers with different guarantees.
**Step:** Option 2 is wrong, since TCP does not speed up IP, and option 5 contradicts the loss that real routers cause.

---

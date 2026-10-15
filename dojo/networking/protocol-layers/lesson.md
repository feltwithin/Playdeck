---
topic: protocol-layers
title: Protocol Layers and Encapsulation
order: 50
kps:
  - key: layering
    title: Layered architecture and the five Internet layers
    prerequisites: [protocols]
  - key: encapsulation
    title: Encapsulation, headers and the unit of data at each layer
    prerequisites: [layering, packet-switching]
---

# Lesson: full
:: id=protocol-layers-lesson minutes=20 title="Protocol layers and encapsulation"

## Why layers? The airline analogy
:: role=tutorial kp=layering

The Internet has billions of interacting pieces: applications, hosts, links, routers, switches, hardware and software. How can such a system be designed, discussed and taught? One answer is **layering**.

Think of air travel. You buy a ticket, check your bags, go through security, wait at the gate, board, take off, fly, land, and then undo each step in reverse. Each step relies on the step below it. And each function has a counterpart on the other side: a check-in at the departure airport matches a baggage claim at the arrival airport. Together they provide a service: getting you and your bags from source to destination.

A **layer** provides a service to the layer above it, and it implements that service by using the services of the layer below it. Layering has two advantages.

1. **Explicit structure.** It gives a clear reference model for naming the pieces of a complex system and how they relate.
2. **Modularity.** If you change how a layer implements its service but keep the service interface the same, nothing else has to change. If the gate agents change their procedure, ticketing and baggage handling are not affected.

---

## Example: changing one layer of the airline
:: role=example kp=layering id=layering-sec1

An airline decides to replace its manual boarding with automated gates. Which parts of the system must change?

**What changes.** Only the implementation of the boarding function at the gate.

**What does not change.** The ticket counter, baggage handling, security and the flight itself. They use the boarding layer through its interface: a passenger with a valid ticket gets onto the plane. That interface is the same as before.

**Same in the Internet.** If a new technology replaces one layer's implementation but keeps its service interface, the layers above and below are unaffected. This is what lets the Internet change at the bottom, for example with new link technologies, while the applications on top keep working.

**Result.** Layering localises change. That is the modularity advantage.

---

:: role=check kp=layering id=layering-check-1a
? Which is a real advantage of a layered architecture?

1. A layer can change how it implements its service without affecting other layers, as long as the service interface stays the same.
2. All layers can be merged into one for speed.
3. Every layer must be redesigned when one layer changes.
4. Hosts no longer need any software.
5. Packets become unlimited in size.

**Correct:** 1

**Solution:**
**Step:** Recall the two advantages of layering: explicit structure and modularity.
**Step:** Modularity means that a layer's internal change stays hidden behind its service interface, so the other layers are unaffected.
**Step:** Option 3 states the opposite. Options 2, 4 and 5 are not claims layering makes.

---

:: role=check kp=layering id=layering-check-1b
? In the airline analogy, what does "the layer uses the services of the layer below" correspond to?

1. Boarding the plane relies on the ticket and baggage steps that came earlier and on the flight itself.
2. The airline pays the airport.
3. Passengers talk to each other.
4. The plane is renamed.
5. The tower selects the colour of the plane.

**Correct:** 1

**Solution:**
**Step:** In a layered design, each function is implemented by relying on the functions beneath it.
**Step:** The boarding step relies on what lies beneath: a valid ticket, checked bags, and the flight that carries you.
**Step:** The other options mention things that are not a dependency between functions.

---

## The five layers of the Internet
:: role=tutorial kp=layering

The Internet is also layered. Its protocol stack has five layers, from top to bottom.

- **Application layer:** protocols that are part of a distributed network application, such as HTTP, SMTP and DNS. They control how the pieces of the application exchange messages.
- **Transport layer:** transfers data from one **process** to another process, typically on different hosts. TCP adds reliable data transfer on top of a network that can lose packets. UDP does not.
- **Network layer:** delivers data from a source **host** to a destination host. The Internet's IP is **best effort**: it tries its best, but makes no guarantee of delivery.
- **Link layer:** transfers data between two **neighbouring** devices connected by one link, such as a host and a router.
- **Physical layer:** moves the individual bits across the medium of the link.

Notice the difference between host-to-host delivery (network layer) and process-to-process delivery (transport layer). A host may run many processes, and the transport layer makes sure that data reaches the right one.

---

## Example: which layer does each job?
:: role=example kp=layering id=layering-sec2

Your browser downloads a page from a server. Place four jobs in the right layers.

**Job 1: asking for the page with an HTTP GET.** HTTP is a protocol of the distributed web application, so this is the **application layer**.

**Job 2: delivering the request to the web server process and not to the server's mail process.** Choosing between processes on the same host is the **transport layer**.

**Job 3: carrying the data from your computer's IP address to the server's IP address across many routers.** Delivery between hosts is the **network layer**.

**Job 4: sending the data from your laptop to the Wi-Fi access point.** This hop is one link between two neighbours, so it is the **link layer**. Turning the frame into radio signals is the **physical layer**.

**Result.** Each job belongs to the layer whose scope matches: application (the app's own protocol), transport (process to process), network (host to host), link (neighbour to neighbour) and physical (bits on the medium).

---

:: role=check kp=layering id=layering-check-2a
? Which layer is responsible for getting data from one **host** to another **host**, possibly across many routers?

1. Network layer
2. Transport layer
3. Link layer
4. Physical layer
5. Application layer

**Correct:** 1

**Solution:**
**Step:** Recall the scope of each layer. Link is for neighbours, transport is for processes, and the network layer is for hosts.
**Step:** Host-to-host delivery across several routers is the task of the network layer, which in the Internet is IP.
**Step:** Transport delivers to a process on the destination host, after the network layer has delivered to the host itself.

---

:: role=check kp=layering id=layering-check-2b
? The Internet's network layer is described as "best effort". What does that mean?

1. It tries to deliver packets but makes no guarantee that they arrive.
2. It guarantees delivery in order.
3. It guarantees a maximum delay.
4. It encrypts all data.
5. It is only used by the best hosts.

**Correct:** 1

**Solution:**
**Step:** Best effort is the name for the service model of IP.
**Step:** The network does its best to deliver each packet but gives no promise: packets can be lost, delayed or reordered.
**Step:** This is why reliability, when it is needed, is added at the transport layer, as TCP does.

---

## Messages, segments, datagrams and frames
:: role=tutorial kp=encapsulation

Each layer exchanges its own **protocol data unit (PDU)** with the same layer at the other end.

- At the application layer the unit is a **message**.
- The transport layer takes the message and adds a **transport header**, such as port numbers to identify the process and, in TCP, the information needed for reliable delivery. The result is a **segment**.
- The network layer adds a **network header**, with the source and destination IP addresses, to make a **datagram**.
- The link layer adds a **link header** (and sometimes a trailer) to make a **frame**.
- The physical layer sends the individual **bits**.

Taking a unit from the layer above and wrapping it with this layer's header is **encapsulation**. The unit from above becomes the **payload** of the new unit. As data goes **down** the stack at the sender, headers are added one by one. As it goes **up** the stack at the receiver, each layer reads its header, acts on it and removes it.

---

## Example: building a frame from a message
:: role=example kp=encapsulation id=encapsulation-sec1

An application at the sender produces a message M. Follow it down the stack.

**Application layer.** The unit is the message M.

**Transport layer.** It adds the header Ht (port numbers and so on) and the unit becomes the segment [Ht | M]. M is the payload.

**Network layer.** It adds the header Hn (source and destination IP addresses) and the unit becomes the datagram [Hn | Ht | M]. The whole segment is the payload.

**Link layer.** It adds the header Hl and the unit becomes the frame [Hl | Hn | Ht | M]. The whole datagram is the payload.

**Physical layer.** It sends the frame as bits.

**Result.** The outermost header is the one of the lowest layer, Hl. At the receiver, headers come off in the opposite order: Hl first, then Hn, then Ht, and M is delivered to the application.

---

:: role=check kp=encapsulation id=encapsulation-check-1a
? In the example, which header is the outermost header of the frame?

1. Hl, the link-layer header.
2. Ht, the transport header.
3. Hn, the network header.
4. The application header.
5. There is no header.

**Correct:** 1

**Solution:**
**Step:** Headers are added as data moves down, so the last one added is the outermost one.
**Step:** The link layer works last before the bits are sent, so its header Hl is outermost.
**Step:** The transport header Ht is added first and so sits innermost, right before the message.

---

:: role=check kp=encapsulation id=encapsulation-check-1b
? What is the unit of data exchanged by the transport layer called?

1. Segment
2. Datagram
3. Frame
4. Message
5. Bit

**Correct:** 1

**Solution:**
**Step:** The transport layer takes the application message and adds its own header.
**Step:** The result of that step is called a segment.
**Step:** Datagram belongs to the network layer, frame to the link layer, message to the application layer and bit to the physical layer.

---

## The journey through hosts and routers
:: role=tutorial kp=encapsulation

Now follow a message from the application on the source host to the application on the destination host, across a link-layer switch and a router.

At the source, the message is encapsulated down through all the layers. The frame travels across a link. **Switches and routers implement only the lower layers.** A link-layer switch looks at the link header only. A router implements the physical, link and network layers. It receives a frame, removes the link header, reads the network header to decide where the datagram goes next, and builds a new frame for the next link.

Routers do not look at transport segments or application messages. Their job is to forward datagrams, so those layers exist only at the end hosts. At the destination, the frame is decapsulated all the way up, and the message is handed to the application.

---

## Example: one message through a router
:: role=example kp=encapsulation id=encapsulation-sec2

Host A sends a message to host B through router R.

**At A.** The message gets Ht, then Hn (destination B), then Hl1 for the link to R, which gives the frame [Hl1 | Hn | Ht | M].

**At R.** The frame arrives. R removes the link header Hl1 and reads Hn to see that the datagram is for B. R does not open the segment, so it never reads Ht or M. It builds a new frame [Hl2 | Hn | Ht | M] for the link to B.

**At B.** The link layer removes Hl2, the network layer removes Hn, the transport layer removes Ht and uses it to find the right process, and M is delivered to the application.

**What changed along the way.** The link header changed at every hop (Hl1 then Hl2). The network and transport headers and the message stayed the same from A to B.

**Result.** The router uses only the bottom three layers. The upper layers run only at the end hosts.

---

:: role=check kp=encapsulation id=encapsulation-check-2a
? Which layers of the protocol stack does a router implement?

1. Physical, link and network.
2. All five layers.
3. Only the application layer.
4. Only the transport layer.
5. None.

**Correct:** 1

**Solution:**
**Step:** A router receives frames and forwards datagrams.
**Step:** To do this it needs the physical layer to receive bits, the link layer to handle frames, and the network layer to read the datagram's destination.
**Step:** It does not need the transport or application layers, which operate only at the end hosts.

---

:: role=check kp=encapsulation id=encapsulation-check-2b
? In the example, which header is replaced when the datagram goes from the first link to the second?

1. The link header: Hl1 is replaced by Hl2.
2. The network header Hn.
3. The transport header Ht.
4. The message M.
5. All headers are replaced.

**Correct:** 1

**Solution:**
**Step:** The link header is meaningful only for one link, between two neighbours.
**Step:** At the router, the old link header is removed and a new one for the next link is added.
**Step:** The datagram inside, with the end-to-end network header, stays the same.

---

# Lesson: recap
:: id=protocol-layers-recap minutes=5 title="Protocol layers and encapsulation: recap"

## Layers
:: role=tutorial kp=layering

A layered architecture gives structure and modularity: a layer can change its implementation without affecting the others if its service interface is the same. The Internet stack has five layers: **application** (the app's protocols), **transport** (process to process), **network** (host to host, best effort), **link** (neighbour to neighbour) and **physical** (bits on the medium).

---

## Example: placing jobs in layers
:: role=example kp=layering

HTTP GET: application. Choosing the web-server process: transport. IP delivery across routers: network. Laptop to Wi-Fi access point: link. Radio signal: physical.

---

## Encapsulation
:: role=tutorial kp=encapsulation

Each layer wraps the data from above with its own header: message, then **segment**, then **datagram**, then **frame**. Headers are added going down and removed going up. Routers and switches implement only the lower layers.

---

## Example: through a router
:: role=example kp=encapsulation

At the router the link header is replaced at every hop. The network and transport headers and the message reach the destination unchanged.

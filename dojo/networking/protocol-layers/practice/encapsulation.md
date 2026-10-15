:: id=encapsulation-01 kp=encapsulation d=1 section=encapsulation-sec1
? **From K&R Knowledge Check §1.5 Q2 (matching, row 1).** What is the name of the unit of data exchanged among protocol entities at the **application layer**?

1. Message
2. Segment
3. Datagram
4. Frame
5. Bit

**Correct:** 1

**Solution:**
**Step:** Recall the names of the data units, from the top of the stack to the bottom: message, segment, datagram, frame, bit.
**Step:** The distributed pieces of an application exchange messages with each other, so the application-layer unit is the message.
**Step:** The other four names are used by the transport, network, link and physical layers respectively.

---

:: id=encapsulation-02 kp=encapsulation d=1 section=encapsulation-sec1
? **From K&R Knowledge Check §1.5 Q2 (matching, row 2).** What is the name of the unit of data exchanged among protocol entities at the **transport layer**?

1. Message
2. Segment
3. Datagram
4. Frame
5. Bit

**Correct:** 2

**Solution:**
**Step:** The transport layer takes an application message and adds a transport header, for example with the information that identifies the destination process.
**Step:** The message together with this header is called a segment.
**Step:** Datagram is the network layer's unit, which wraps a segment.

---

:: id=encapsulation-03 kp=encapsulation d=1 section=encapsulation-sec1
? **From K&R Knowledge Check §1.5 Q2 (matching, row 3).** What is the name of the unit of data exchanged among protocol entities at the **network layer**?

1. Message
2. Segment
3. Datagram
4. Frame
5. Bit

**Correct:** 3

**Solution:**
**Step:** The network layer encapsulates a transport-layer segment and adds a header with the source and destination addresses.
**Step:** The result is called a datagram, and it is what the network layer delivers from host to host.
**Step:** The name "packet" is used loosely for these units, and the Knowledge Check asks for the precise term of each layer.

---

:: id=encapsulation-04 kp=encapsulation d=1 section=encapsulation-sec1
? **From K&R Knowledge Check §1.5 Q2 (matching, row 4).** What is the name of the unit of data exchanged among protocol entities at the **link layer**?

1. Message
2. Segment
3. Datagram
4. Frame
5. Bit

**Correct:** 4

**Solution:**
**Step:** The link layer encapsulates a network-layer datagram and adds a link header, and sometimes a trailer.
**Step:** The unit exchanged between the link-layer sender and receiver is called a frame.
**Step:** A frame goes across only one link, between two neighbouring devices.

---

:: id=encapsulation-05 kp=encapsulation d=1 section=encapsulation-sec1
? **From K&R Knowledge Check §1.5 Q2 (matching, row 5).** What is the name of the unit of data exchanged at the **physical layer**?

1. Message
2. Segment
3. Datagram
4. Frame
5. Bit

**Correct:** 5

**Solution:**
**Step:** The physical layer deals with the transfer of individual bits into and out of the transmission medium.
**Step:** It adds no header of its own. Its unit is the bit.
**Step:** All of the other units, from message to frame, are made of many bits.

---

:: id=encapsulation-06 kp=encapsulation d=2 section=encapsulation-sec1
? **From K&R Knowledge Check §1.5 Q3 (matching, header 1).** A link-layer frame is heading from a host to a router. It carries three headers in order from outermost to innermost, H1, H2 and H3, followed by the application message. Which layer's header is the outermost header, H1?

1. Link layer
2. Network layer
3. Transport layer
4. Application layer
5. Physical layer

**Correct:** 1

**Solution:**
**Step:** Headers are added as data goes down the stack, so the last layer to add its header produces the outermost header.
**Step:** The frame is made by the link layer, and its header is added last of the three, so H1 is the link-layer header.
**Step:** The physical layer adds no header: it only sends the bits of the frame.

---

:: id=encapsulation-07 kp=encapsulation d=2 section=encapsulation-sec1
? **From K&R Knowledge Check §1.5 Q3 (matching, header 2).** In the same frame, H2 is the header just inside the outermost header. Which layer's header is H2?

1. Link layer
2. Network layer
3. Transport layer
4. Application layer
5. Physical layer

**Correct:** 2

**Solution:**
**Step:** Work down from the application message. The transport layer adds its header first, next the network layer adds its header, and last the link layer adds its own.
**Step:** The header just inside the link header is therefore the network-layer header, which holds the source and destination addresses.
**Step:** So H2 is the network-layer header.

---

:: id=encapsulation-08 kp=encapsulation d=2 section=encapsulation-sec1
? **From K&R Knowledge Check §1.5 Q3 (matching, header 3).** In the same frame, H3 is the header closest to the application message. Which layer's header is H3?

1. Link layer
2. Network layer
3. Transport layer
4. Application layer
5. Physical layer

**Correct:** 3

**Solution:**
**Step:** The header closest to the message is the one added first when going down the stack.
**Step:** The layer immediately below the application is the transport layer, so it adds the first header.
**Step:** So H3 is the transport-layer header, and the frame is [H1 | H2 | H3 | message] = [link | network | transport | message].

---

:: id=encapsulation-09 kp=encapsulation d=2 section=encapsulation-sec1
? **From K&R Knowledge Check §1.5 Q4.** Which of the definitions below describes what is meant by the term "encapsulation"?

1. Starting a transport layer timer for a transmitted segment and, if an ACK is not received before the timeout, placing the segment in a retransmission queue.
2. Receiving a packet from the layer below, extracting the payload field, and after some internal actions possibly delivering that payload to an upper layer protocol.
3. Taking data from the layer above, adding header fields appropriate for this layer, and then placing the data in the payload field of the packet for that layer.
4. Determining the name of the destination host, translating that name to an IP address and then placing that value in a packet header field.
5. Computing the sum of all of the bytes within a packet and placing that value in the packet header field.

**Correct:** 3

**Solution:**
**Step:** Recall the definition from the lecture: encapsulation takes the data unit from a higher layer, adds this layer's own header, and passes the result down.
**Step:** The unit from above becomes the payload of the new unit, which is exactly option 3.
**Step:** Option 1 describes retransmission, and option 2 is the opposite process, taking the payload out when going up. Option 4 describes a name lookup, and option 5 describes a checksum. So the answer is option 3.

---

:: id=encapsulation-10 kp=encapsulation d=1 section=encapsulation-sec1
? What is the **payload** of a transport-layer segment?

1. The application-layer message it carries.
2. The link-layer header.
3. The network-layer datagram.
4. The physical medium.
5. The router.

**Correct:** 1

**Solution:**
**Step:** A payload is the data a unit carries inside its own header. The segment is the transport header plus the data from above.
**Step:** The data from above the transport layer is the application message.
**Step:** The datagram and frame wrap the segment, so the segment is their payload, not the other way round.

---

:: id=encapsulation-11 kp=encapsulation d=2 section=encapsulation-sec1
? At the receiving host, in what order are the headers removed as the frame goes up the stack?

1. Link header, then network header, then transport header.
2. Transport header, then network header, then link header.
3. Network header, then link header, then transport header.
4. All at once, by the physical layer.
5. They are never removed.

**Correct:** 1

**Solution:**
**Step:** Going up the stack is the reverse of going down. The outermost header comes off first.
**Step:** The link layer reads and removes its header first, then passes the datagram up. The network layer does the same, and the transport layer removes its header last.
**Step:** The application finally receives the message, free of headers.

---

:: id=encapsulation-12 kp=encapsulation d=2 section=encapsulation-sec1
? In which header do the source and destination IP addresses of a packet in the Internet appear?

1. The network-layer header.
2. The transport-layer header only.
3. The link-layer header only.
4. The application message only.
5. The physical-layer header.

**Correct:** 1

**Solution:**
**Step:** The IP addresses identify the two hosts at the ends of the path, and host-to-host delivery is the network layer's service.
**Step:** So they are in the header that the network layer adds to the segment.
**Step:** The transport header identifies processes, and the link header identifies neighbouring devices. The physical layer has no header.

---

:: id=encapsulation-13 kp=encapsulation d=3 section=encapsulation-sec1
? An application message of 1,000 bytes is sent. The transport header is 20 bytes, the network header 20 bytes and the link header 18 bytes. How big is the frame (ignoring any trailer)?

1. 1,058 bytes
2. 1,038 bytes
3. 1,018 bytes
4. 1,000 bytes
5. 58 bytes

**Correct:** 1

**Solution:**
**Step:** Encapsulation adds each layer's header to the unit from above, so sizes add up.
**Step:** The segment is 1,000 + 20 = 1,020 bytes. The datagram is 1,020 + 20 = 1,040 bytes.
**Step:** The frame is 1,040 + 18 = 1,058 bytes.
**Step:** Options 2 and 3 leave out one or two headers, option 4 is the bare message, and option 5 is the headers only.

---

:: id=encapsulation-14 kp=encapsulation d=3 section=encapsulation-sec2
? A frame arrives at a router. What does the router do with its headers?

1. It removes the link header, reads the network header to choose the next link, and wraps the datagram in a new link header.
2. It removes all headers and reads the message.
3. It leaves everything unchanged and passes the frame on.
4. It opens the transport header to find the process.
5. It replaces the network header with the transport header.

**Correct:** 1

**Solution:**
**Step:** The router's job is to forward datagrams, so it needs to look at the network layer. First the link layer removes the link header of the arriving frame.
**Step:** The network layer reads the destination address in the network header and picks the output link.
**Step:** The datagram goes down to the link layer again, which adds a header for the next link.
**Step:** Option 2 and option 4 are wrong because routers do not use the transport or application layers.

---

:: id=encapsulation-15 kp=encapsulation d=3 section=encapsulation-sec2
? A link-layer switch can forward frames but cannot choose a path by IP address. Why?

1. It implements only the physical and link layers, so it reads link headers and not the network header.
2. It has no power supply.
3. It is too slow to read an address.
4. IP addresses cannot be written on a frame.
5. It implements the application layer only.

**Correct:** 1

**Solution:**
**Step:** Each device implements only the layers it needs for its job. A switch forwards frames within a network.
**Step:** To do that it needs the physical and link layers, and the link header has what it uses.
**Step:** The IP addresses are in the network header, which is a part of the frame's payload, and a switch does not interpret that part.
**Step:** A router, by contrast, also implements the network layer, which is why it can use IP addresses.

---

:: id=encapsulation-16 kp=encapsulation d=4 section=encapsulation-sec2
? A message travels from host A to host B through two routers. Which headers stay the same from A to B, and which change at each hop?

1. The network and transport headers stay the same end to end; the link header changes at every hop.
2. All headers change at every hop.
3. The link header stays the same; the network header changes.
4. Only the transport header changes.
5. No header ever changes.

**Correct:** 1

**Solution:**
**Step:** The network header carries the end-to-end addresses of A and B, so it stays the same along the whole path. The transport header is only read at B.
**Step:** The link header is meaningful for a single link, between two neighbouring devices.
**Step:** At each router the old link header is removed and a new one for the next link is added.
**Step:** So only the link header changes per hop. Options 2 and 3 reverse this, and option 5 ignores the per-hop link header.

---

:: id=encapsulation-17 kp=encapsulation d=4 section=encapsulation-sec2
? Which statements about encapsulation and the journey of data are correct?

1. Headers are added as data goes down the stack at the sender.
2. Headers are read and removed as data goes up the stack at the receiver.
3. A router uses the network layer but does not read the transport header.
4. The segment is the payload of the datagram.
5. The datagram is the payload of the segment.

**Correct:** 1, 2, 3, 4

**Solution:**
**Step:** At the sender, each layer wraps the unit from above in its own header, so option 1 is true.
**Step:** At the receiver the process is reversed: each layer reads its header and removes it, so option 2 is true.
**Step:** A router only needs the network layer to forward datagrams, so option 3 is true.
**Step:** The datagram wraps a segment, so the segment is its payload (option 4) and option 5 reverses the relationship.

---

:: id=encapsulation-18 kp=encapsulation d=3 section=encapsulation-sec2
? Which of these could a router, forwarding a datagram, ignore completely?

1. The transport header and the message.
2. The network header.
3. The link header.
4. The destination address.
5. The physical signal.

**Correct:** 1

**Solution:**
**Step:** A router forwards by destination address, which is in the network header, after it has received the frame at the link layer.
**Step:** So it needs the physical signal, the link header and the network header.
**Step:** The transport header and the application message are inside the datagram's payload.
**Step:** The router can ignore them, because they are used only at the end hosts.

---

:: id=encapsulation-19 kp=encapsulation d=4 section=encapsulation-sec1
? An application sends 100 bytes of data, and headers add 58 bytes in total. Another application sends 1,400 bytes with the same 58 bytes of headers. What does this say about header overhead?

1. The 58 bytes are about 37% of the first frame and about 4% of the second, so overhead matters more for small messages.
2. The overhead is the same for both.
3. The overhead is larger for larger messages.
4. Headers are free.
5. The second frame has no headers.

**Correct:** 1

**Solution:**
**Step:** Compute each frame: 100 + 58 = 158 bytes and 1,400 + 58 = 1,458 bytes.
**Step:** The overhead fraction of the first frame is 58 / 158, about 37%. For the second it is 58 / 1,458, about 4%.
**Step:** The fixed headers weigh more when the payload is small. Encapsulation has a cost in bytes.
**Step:** Options 2 and 3 are the opposite of what the numbers show.

---

:: id=encapsulation-20 kp=encapsulation d=5 section=encapsulation-sec2
? Host A sends a message to host B across routers R1 and R2 in a line: A, R1, R2, B. How many times is a link-layer header created, and how many times is the network-layer header created?

1. Three link-layer headers (at A, R1 and R2) and one network-layer header (at A).
2. One link-layer header and three network-layer headers.
3. Three of each.
4. One of each.
5. Four link-layer headers and four network-layer headers.

**Correct:** 1

**Solution:**
**Step:** Count the links: A to R1, R1 to R2 and R2 to B are three links, and each one carries its own frame.
**Step:** Each frame needs its own link header, built by the sender on that link: A, R1 and R2 each build one, so three in total.
**Step:** The network header holds the end-to-end addresses, and it is created once at A. The routers read it, but they do not rebuild it.
**Step:** The transport header is also created only once, at A, and is read only at B.
**Step:** So there are three link-layer headers and one network-layer header. Option 5 counts B, which only receives.

---

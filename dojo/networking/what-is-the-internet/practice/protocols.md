:: id=protocols-01 kp=protocols d=2 section=protocols-sec1
? **From K&R Knowledge Check §1.1 Q3.** Which of the following human scenarios involve a protocol? (Recall: protocols define the format and order of messages sent and received among entities, and the actions taken on message transmission and receipt.)

1. A person reading a book.
2. A person sleeping.
3. Two people introducing themselves to each other.
4. One person asking, and getting, the time from another person.
5. A student raising a hand to ask a question, the teacher acknowledging the student, listening to the question and answering it, and then thanking the student for asking.

**Correct:** 3, 4, 5

**Solution:**
**Step:** Recall the definition. A protocol involves **messages** sent and received among parties, in some **order**, and **actions** taken when a message is sent or received.
**Step:** Option 3 has two parties exchanging greetings, with a reply expected after each. Option 4 is the "what time is it" protocol: a request, an action (looking at the watch) and a reply. Option 5 is the question-asking protocol, with several messages in a set order and an action at each step. All three are protocols.
**Step:** Reading a book and sleeping involve one person and no exchange of messages, so there is nothing for a protocol to define. The answer is options 3, 4 and 5.

---

:: id=protocols-02 kp=protocols d=1 section=protocols-sec2
? Which statement is the best definition of a network **protocol**?

1. A protocol defines the format and the order of messages sent and received among network entities, and the actions taken when messages are sent and received.
2. A protocol is a cable that carries messages between two hosts.
3. A protocol is a device that forwards packets.
4. A protocol is the company that owns a network.
5. A protocol is the speed at which a link carries data.

**Correct:** 1

**Solution:**
**Step:** Recall the three things a protocol defines: the **format** of messages, the **order** in which they are sent and received, and the **actions** taken on sending or receiving them.
**Step:** Option 1 states all three.
**Step:** Option 2 describes a link, option 3 describes a packet switch, option 4 describes a network's owner and option 5 describes a link's rate. None of them define how messages look or in what order they come.

---

:: id=protocols-03 kp=protocols d=1 section=protocols-sec1
? In the classroom question-asking protocol, which message tells the lecturer that a student has a question?

1. The student looks down at their notes.
2. The student looks up at the ceiling.
3. The student raises a hand.
4. The lecturer says "any questions?"
5. The lecturer thanks the student.

**Correct:** 3

**Solution:**
**Step:** Recall how the protocol runs. The lecturer asks for questions. A student with nothing to ask looks away, and a student with a question raises a hand. The lecturer then acknowledges, the student asks and the lecturer answers.
**Step:** The raised hand is the message that says "I have a question". Looking down or up signals the opposite.
**Step:** The lecturer's words are the request that starts the exchange, and the thanks comes at the end. The answer is option 3.

---

:: id=protocols-04 kp=protocols d=1 section=protocols-sec1
? Which of these pairs can follow a network protocol with each other?

1. A web browser and a web server.
2. Two routers.
3. A phone app and a cloud server.
4. A paperback and its reader.
5. A cable and a wall socket.

**Correct:** 1, 2, 3

**Solution:**
**Step:** Recall that a network protocol is like a human one, but the parties are networked components: applications, hosts, routers, switches. They exchange messages and take actions on receipt.
**Step:** A browser and a server exchange requests and pages. Two routers exchange messages about where to forward packets. A phone app and a cloud server exchange data. Each pair exchanges messages, so each can follow a protocol.
**Step:** A book and a cable do not send or interpret messages, so there is nothing for them to follow. The answer is options 1, 2 and 3.

---

:: id=protocols-05 kp=protocols d=2 section=protocols-sec1
? A browser visits a web page. Which step of the visit matches the "what time is it?" **request** in the human time protocol?

1. The browser asking the server for the page.
2. The browser asking the server to set up a connection.
3. The server accepting the connection.
4. The server finishing sending the page.
5. The browser showing the page.

**Correct:** 1

**Solution:**
**Step:** Recall the two phases. The human time protocol opens with a greeting ("excuse me, do you have the time?") and then asks "what time is it?" and gets a reply. The web likewise sets up a connection first and then makes a request and gets a response.
**Step:** The "what time is it?" is the request, which matches the browser asking the server for the page. The greeting matches the connection request in option 2, and the acceptance in option 3 matches the nod.
**Step:** Options 4 and 5 are the end of the reply and a local step, with no message sent.

---

:: id=protocols-06 kp=protocols d=2 section=protocols-sec2
? A protocol states: "Each message starts with a 2-byte type code, then a 4-byte length, then the data." Which part of a protocol's definition is this?

1. The format of messages.
2. The order of messages.
3. The action on receipt.
4. The speed of the link.
5. The owner of the network.

**Correct:** 1

**Solution:**
**Step:** Recall that the **format** says what a message looks like and what each part means. The **order** says what is sent before what, and an **action** is what a party does when a message is sent or received.
**Step:** The sentence describes the layout of a message (type, length, data), so it is the format.
**Step:** It says nothing about sequence or what a receiver does. The answer is option 1.

---

:: id=protocols-07 kp=protocols d=2 section=protocols-sec2
? A router receives a packet whose destination it knows, and sends it out on the right link. Which part of a protocol's definition does this describe?

1. The format of the packet.
2. The order of two messages.
3. The action taken when a message is received.
4. The cable the packet travels over.
5. The name of the network.

**Correct:** 3

**Solution:**
**Step:** Recall that a protocol defines the actions taken when a message is sent or received, as well as format and order.
**Step:** Here the receiving router does something because a packet arrived: it picks a link and sends it on. That is an action on receipt, which is option 3.
**Step:** The format is how the packet is laid out, the order is the sequence of messages, and options 4 and 5 are not part of a protocol's definition at all.

---

:: id=protocols-08 kp=protocols d=2 section=protocols-sec2
? A protocol says, "A client must send `HELLO` before it sends any `DATA`." Which part of a protocol's definition is this?

1. The format of messages.
2. The order of messages.
3. The action on receipt.
4. The size of the packets.
5. The owner of the server.

**Correct:** 2

**Solution:**
**Step:** Recall that the **order** of messages says which message may be sent or received before which.
**Step:** "HELLO before DATA" is a rule about sequence, so it is the order.
**Step:** It does not say what a message looks like (format), and it does not say what the receiver does (action). The answer is option 2.

---

:: id=protocols-09 kp=protocols d=2 section=protocols-sec1
? In the "what time is it?" protocol, person B looks at their watch after hearing the request. In protocol terms, what is that?

1. A message sent to A.
2. An action taken by B on receiving a message.
3. A change to the format of the request.
4. The order in which messages are sent.
5. A link between the two people.

**Correct:** 2

**Solution:**
**Step:** Recall that a protocol includes the **actions** parties take on receiving a message, in addition to the messages themselves.
**Step:** Looking at the watch is not something said to A.
**Step:** It is something B does because the request arrived, so it is an action on receipt. The answer is option 2.

---

:: id=protocols-10 kp=protocols d=3 section=protocols-sec2
? A server changes its protocol. Which changes affect the **order** of messages?

1. The server now sends `READY` only after it has checked the sensor's id, not before.
2. The temperature field is now two bytes longer.
3. The sensor must now wait for `OK` before it may send another `TEMP`.
4. The server now stores each reading in a different database.
5. The word `HELLO` is renamed `HI`.

**Correct:** 1, 3

**Solution:**
**Step:** Recall that the **order** of a protocol says which message is sent or received before which. Format is a message's layout, and an action is what a party does on receipt.
**Step:** Option 1 changes when `READY` is sent relative to the id check, which is the sequence of the exchange.
**Step:** Option 3 makes the next `TEMP` wait for `OK`, which is also a rule about sequence.
**Step:** Option 2 and option 5 change what messages look like, so they are format changes. Option 4 changes what the server does on receipt, which is an action. The answer is options 1 and 3.

---

:: id=protocols-11 kp=protocols d=3 section=protocols-sec2
? Two teams implement the same chat protocol. One sends `MSG:hello`, the other sends `hello|MSG`. Each team's app understands only its own layout, and messages between the two apps are garbled. Which part of the protocol did the two teams disagree on?

1. The format of messages.
2. The order of messages.
3. The action on receipt.
4. The type of link.
5. The owner of each app.

**Correct:** 1

**Solution:**
**Step:** Recall that the format of a protocol says what a message looks like. Two parties must agree on it, or one cannot parse what the other sends.
**Step:** The two layouts put the type word in different places, so each app misreads the other's messages.
**Step:** That is a mismatch in format, option 1.
**Step:** The order of messages is not the issue, because the words arrive in sequence on both sides. Link type and owner are not part of the protocol's definition.

---

:: id=protocols-12 kp=protocols d=3 section=protocols-sec2
? In a sensor protocol, the server drops any `TEMP` that arrives before it has sent `READY`. A new sensor firmware sends `TEMP` immediately after `HELLO`, without waiting for `READY`. What will most likely happen?

1. The first readings are dropped, because the sensor does not follow the protocol's order.
2. The server accepts them and changes the format.
3. The server sends `READY` twice.
4. The link rewrites the messages in the right order.
5. Nothing, because order never matters in a protocol.

**Correct:** 1

**Solution:**
**Step:** Recall that order is part of a protocol's definition. The server takes the action "drop `TEMP`" whenever one arrives before `READY`, so any sender that breaks the order is ignored.
**Step:** The new firmware sends `TEMP` too early, so the server drops those readings.
**Step:** So the predicted result is option 1.
**Step:** Option 2 confuses the order with the format, and option 3 has no basis in the rules. A link carries messages and does not reorder them to repair a protocol mistake, so option 4 is wrong. Option 5 contradicts the rule above.

---

:: id=protocols-13 kp=protocols d=3 section=protocols-sec1
? A browser sends a request for a page before the server has accepted its connection. Based on the connection-then-request pattern, what is most likely?

1. The request is lost or ignored, because the connection phase was not complete.
2. The server sends the page twice.
3. The browser's request turns into a greeting.
4. The server replies as if the connection had been made.
5. The page arrives, but unformatted.

**Correct:** 1

**Solution:**
**Step:** Recall the two phases. The web first sets up a connection (a greeting) and only then runs a request and response, in the same way that "excuse me, do you have the time?" comes before "what time is it?".
**Step:** The server is not yet listening on that connection, so a request that arrives early has nothing to answer it.
**Step:** Like asking the time of someone who has not turned round, it is lost. That is option 1.
**Step:** Options 2 to 5 have the exchange succeed or change despite the missing first phase, which doesn't follow from the protocol.

---

:: id=protocols-14 kp=protocols d=3 section=protocols-sec1
? Which statements about human protocols and network protocols are true?

1. Both define which messages are sent and received.
2. Both define actions taken when a message is received.
3. Network protocols are exchanged only between people.
4. Human protocols need cables to work.
5. Both can begin with a greeting before the request.

**Correct:** 1, 2, 5

**Solution:**
**Step:** Recall that a network protocol is analogous to a human protocol, except that the parties are networked components (applications, hosts, routers, switches) instead of people.
**Step:** Options 1 and 2 are the shared features: messages sent and received, and actions on receipt.
**Step:** Option 5 is also true: asking the time begins with "excuse me", and a web visit begins with a connection request.
**Step:** Option 3 is backwards, because network protocols are exchanged between components. Option 4 is false because people can follow a protocol by speaking. The answer is options 1, 2 and 5.

---

:: id=protocols-15 kp=protocols d=3 section=protocols-sec2
? A protocol works like this: the client sends `REQ`, the server replies `ACK`, the client sends `DATA`, and the server replies `DONE`. Which sequences does it allow?

1. `REQ`, `ACK`, `DATA`, `DONE`
2. `DATA`, `REQ`, `ACK`, `DONE`
3. `REQ`, `DATA`, `ACK`, `DONE`
4. `REQ`, `ACK`, `DATA`, `DONE`, and then `REQ`, `ACK`, `DATA`, `DONE` again
5. `DONE`, `DATA`, `ACK`, `REQ`

**Correct:** 1, 4

**Solution:**
**Step:** Recall that order is part of a protocol. Here it is: `REQ`, then `ACK`, then `DATA`, then `DONE`. No message may skip ahead of the one before it.
**Step:** Option 1 is exactly that order.
**Step:** Option 4 runs the order twice in a row, and each run follows the rule, so that is also allowed.
**Step:** Option 2 sends `DATA` before `REQ`. Option 3 sends `DATA` before the server's `ACK`. Option 5 is the reverse. Each breaks the order. The answer is options 1 and 4.

---

:: id=protocols-16 kp=protocols d=3 section=protocols-sec2
? A protocol says, "If no reply arrives within 2 seconds, the sender sends the message again." Which part of a protocol's definition is this?

1. The format of the message.
2. The order of the messages.
3. The action taken in response to an event.
4. The identity of the sender.
5. The length of the cable.

**Correct:** 3

**Solution:**
**Step:** Recall that a protocol defines actions taken when messages are sent or received, or when other events happen. The reply not arriving in time is such an event.
**Step:** The rule says what the sender must do when that event occurs: send the message again.
**Step:** So this is an action, which is option 3.
**Step:** It doesn't describe the layout of the message or the sequence of different messages, and the sender's identity and the cable are outside the definition.

---

:: id=protocols-17 kp=protocols d=3 section=protocols-sec2
? Why is it useful that Internet protocols are written down as standards (RFCs) instead of left to each vendor?

1. So that devices and software made by different people can exchange messages and understand each other.
2. So that every device is slower and can be inspected.
3. So that only one company can make routers.
4. So that every network shares the same owner.
5. So that no message ever needs a reply.

**Correct:** 1

**Solution:**
**Step:** Recall that a protocol is a standard way of doing things, and the IETF publishes the Internet's protocols as RFCs. The Internet is built from networks owned by many different people.
**Step:** Two parties can exchange messages only if they agree on the format, the order and the actions. A published standard gives every maker the same description to build to.
**Step:** That is option 1: standards let different makers interoperate.
**Step:** The other options describe aims that standards do not have: they don't slow devices, don't limit manufacturers, don't merge owners and don't remove replies.

---

:: id=protocols-18 kp=protocols d=4 section=protocols-sec2
? A sensor protocol says only "`TEMP <value>` carries the temperature". One team sends the value in degrees Celsius and the other reads it as degrees Fahrenheit. Which part of the protocol was left too vague?

1. The format, because it did not fix what the value means (its units).
2. The order, because it did not fix when `TEMP` is sent.
3. The action, because it did not say what to do when `TEMP` arrives.
4. The link, because it did not name a cable.
5. None. A protocol never needs to define the meaning of a field.

**Correct:** 1

**Solution:**
**Step:** Recall that the **format** of a message covers what it looks like and what each part means, not only where the bytes sit.
**Step:** Both teams put a number in the same place, so the layout matches. They disagree on what the number means, so the meaning of the field was left open.
**Step:** That belongs to the format, which is option 1.
**Step:** The order of messages and the receiver's actions are not what caused the misreading. A cable is not part of the protocol's definition, and option 5 contradicts the point that meaning is part of the format.

---

:: id=protocols-19 kp=protocols d=4 section=protocols-sec2
? A protocol says: "The client waits for `HELLO` from the server, then replies." The server's implementation says: "wait for `HELLO` from the client, then reply." Both ends start and nothing happens. Which part of the protocol is flawed?

1. The order, because both sides wait for the other to speak first.
2. The format, because `HELLO` is the wrong word.
3. The action, because neither side can process a reply.
4. The link, because the cable is broken.
5. No part is flawed. This is how protocols are meant to work.

**Correct:** 1

**Solution:**
**Step:** Recall that order says who sends what, and when. A protocol must let one party start the exchange.
**Step:** Here each party waits for the other to send `HELLO` first, so neither ever sends, and the exchange never starts.
**Step:** That is an error in the order.
**Step:** The format is fine, since both sides use the same word. The action cannot be judged because no message ever arrives. Nothing suggests a broken cable. And option 5 is wrong because a protocol where nobody can start does not work.

---

:: id=protocols-20 kp=protocols d=4 section=protocols-sec2
? A student says, "A protocol is just the layout of a message, like which bytes come first." Which part of the definition does this leave out?

1. The order of messages and the actions taken on sending and receiving them.
2. The cable that carries the message.
3. The company that owns the receiving host.
4. The brand of the router.
5. Nothing. Layout is the whole definition.

**Correct:** 1

**Solution:**
**Step:** Recall that a protocol defines the **format** and the **order** of messages sent and received, and the **actions** taken on transmission and receipt.
**Step:** The student describes only the first of the three: the layout of a message. Without the order, the parties don't know who speaks when, and without the actions, they don't know what a message makes the receiver do.
**Step:** Option 1 names what is missing.
**Step:** Options 2, 3 and 4 are not part of a protocol's definition, and option 5 contradicts it.

---

:: id=protocols-21 kp=protocols d=4 section=protocols-sec2
? Design 1: after `HELLO`, the server replies `READY`, and only then does the sensor send `TEMP`. Design 2: the server never replies, and the sensor sends `TEMP` straight after `HELLO`. The server is sometimes busy and ignores messages. Which design is better, and why?

1. Design 1, because the sensor only sends once it knows the server is listening.
2. Design 2, because replies always make a protocol worse.
3. Design 1, because it uses fewer messages.
4. Design 2, because a server can never be busy.
5. They are the same, because order does not affect anything.

**Correct:** 1

**Solution:**
**Step:** Recall the greeting phase. In the human time protocol, "excuse me, do you have the time?" is answered by a nod before the real question is asked, so the asker knows the other person is listening.
**Step:** Design 1 does the same: the `READY` reply tells the sensor that the server is listening. In design 2 a busy server ignores `TEMP`, and the sensor has no way to find out.
**Step:** So design 1 is better, because it confirms the server is listening before the sensor sends.
**Step:** It does use more messages than design 2, which rules out option 3. Option 2 and option 4 are false statements, and option 5 contradicts the point that order has consequences.

---

:: id=protocols-22 kp=protocols d=5 section=protocols-sec2
? A designer merges `HELLO` and `READY` into a single message `HELLO-READY` that the sensor sends. The server no longer replies before `TEMP`. Which parts of the protocol did the design change?

1. The format, because there is a new message.
2. The order, because the server's reply no longer comes before `TEMP`.
3. The actions, because the server no longer sends `READY` on receiving `HELLO`.
4. The link type.
5. The owner of the network.

**Correct:** 1, 2, 3

**Solution:**
**Step:** Recall the three parts of a protocol: the format of messages, the order of messages, and the actions on sending and receiving them. A change can touch more than one.
**Step:** `HELLO-READY` is a message that did not exist before, so the format changed.
**Step:** The server's reply used to sit between `HELLO` and `TEMP`, so the order changed.
**Step:** And since the server no longer replies to `HELLO` with `READY`, the action it took on receiving `HELLO` changed as well.
**Step:** Neither the link type nor the network's owner is part of a protocol's definition. The answer is options 1, 2 and 3.

---

:: id=protocols-23 kp=protocols d=5 section=protocols-sec2
? Two implementations of a protocol each pass their own tests. The specification defines the format of every message and the action on receiving each one, but says nothing about the order. When connected to each other, they fail. What is the most likely cause?

1. They assume different orders for the messages, since the specification left the order open.
2. They use different cables.
3. One of them is owned by a different company, which is not allowed.
4. They both use a message format that is too long.
5. The protocol is not a protocol if it has actions.

**Correct:** 1

**Solution:**
**Step:** Recall that a protocol is complete only if it fixes the format, the order and the actions. If one is left open, each implementer fills it in with their own assumption.
**Step:** Each implementation works alone, because its own assumption is consistent with itself.
**Step:** When they meet, one may expect a message at a moment when the other has not sent it.
**Step:** That is exactly what an open order leads to, which is option 1.
**Step:** A different cable or owner would not make two correct implementations fail, and a long format is not a cause. Option 5 contradicts the definition, which includes actions.

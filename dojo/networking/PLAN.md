# Dojo plan: Networking (Kurose & Ross, 9th ed.)

Sources: the user's lecture transcripts (`.sources/transcript-<ch>.<sec>.md`) and the official Knowledge Checks
(`https://gaia.cs.umass.edu/kurose_ross/knowledgechecks/problem.php?c=<ch>&s=<sec>`, saved as
`.sources/kc-<ch>.<sec>.md`). Conceptual MCQs first; every Knowledge Check question comes in cited
(`From K&R Knowledge Check §c.s Qn`), then our own. Exercises (delays, RTTs, throughput) are brainstormed in
`<topic>/EXERCISES.md` and written only after the user approves them.

One topic = one K&R section = one Knowledge Check page. Ids are prefixed with the topic key.
Prerequisites are direct only, and always point to an earlier topic.

## Chapter 1

**10 `what-is-the-internet`** (1.1, KC: 3 questions): written (5 sections, 23 + 23 items, all 3 KC items cited), checks pass; upload waits for the `networking` course to exist in Studio
| KP | Prerequisites |
|---|---|
| `internet-components` (hosts, packet switches, links, networks; nuts-and-bolts and services views) | — |
| `protocols` (format, order, actions; human analogy) | internet-components |

**20 `network-edge`** (1.2, KC: 2 questions, Q1 matching → 5 items, Q2): written (4 sections, 20 + 20 items), checks pass except the cross-topic prerequisite (needs topic 10 accepted in the course first)
| KP | Prerequisites |
|---|---|
| `access-networks` (cable, DSL, home, Wi-Fi, cellular, enterprise) | internet-components |
| `links-and-media` (packet L/R, guided and unguided media) | access-networks |

**30 `network-core`** (1.3, KC: 7 questions): written (6 sections, 20 + 20 + 18 items). KC Q1–Q4, Q6, Q7 are in, cited; Q5 (traceroute to gaia.cs.umass.edu) is skipped because its answer depends on the student's network. Multi-select KC items with 7 options were trimmed to 5.
| KP | Prerequisites |
|---|---|
| `packet-switching` (forwarding vs routing, store-and-forward, queueing, loss) | internet-components |
| `circuit-switching` (circuits, FDM/TDM, statistical multiplexing) | packet-switching |
| `internet-structure` (network of networks, tiers, peering) | packet-switching, access-networks |

Upload order: 10 first and accept it in Studio → Drafts, then 20, then 30 (their prerequisites point into earlier topics).
Exercise candidates for 20 and 30 are in their `EXERCISES.md`, waiting for approval.

**40 `delay-loss-throughput`** (1.4, KC: 10 questions): written (6 sections, 20 + 20 items). Q1 (matching) became 4 items; Q2–Q10 are in, cited. Q4–Q6 had a figure, so the needed numbers are stated in the prompt. Q7–Q10 (typed in K&R) are MCQs here.
| KP | Prerequisites |
|---|---|
| `packet-delay` (four delays, caravan, traffic intensity, traceroute) | packet-switching, links-and-media |
| `throughput` (bottleneck link, sharing, utilisation) | packet-delay |

**50 `protocol-layers`** (1.5, KC: 4 questions): written (4 sections, 20 + 20 items). Q1 (5 rows), Q2 (5 rows) and Q3 (3 rows) became one item per row; Q4 is one item.
| KP | Prerequisites |
|---|---|
| `layering` (airline analogy, five layers and their scope, best effort) | protocols |
| `encapsulation` (message, segment, datagram, frame; headers; routers use lower layers only) | layering, packet-switching |

Upload order continues: 40 after 30, then 50.

**60 `networks-under-attack`** (1.6, KC: 1 question): written (5 sections, 20 + 20 items). Q1 (matching, 5 rows) became one item per row, cited.
| KP | Prerequisites |
|---|---|
| `network-threats` (trusting design, sniffing, spoofing, DoS and DDoS) | layering |
| `network-defenses` (authentication, encryption, digital signatures, access control, firewalls, security by design) | network-threats |

**70 `internet-history`** (1.7 plus the Chapter 1 wrap-up, no Knowledge Check): written (5 sections, 20 + 20 items, all our own). The wrap-up is in the recap.
| KP | Prerequisites |
|---|---|
| `packet-switching-origins` (bursty traffic, 1961 to 1980, ARPANET, Cerf and Kahn's four principles) | circuit-switching |
| `internet-growth` (1980s protocols, the Web and commercialisation, since 2000) | packet-switching-origins, internet-structure |

Upload order ends: 60 after 50, then 70.

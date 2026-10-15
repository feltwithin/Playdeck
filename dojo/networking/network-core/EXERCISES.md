# Exercise candidates: network-core (for your approval; none are written yet)

1. **Circuits needed (`circuit-switching`).** Given a link rate and a per-call rate, type how many calls fit. Typed number, template. Rationale: the K&R 10-users calculation.
2. **Calls on a ring of switches (`circuit-switching`).** Variants of Knowledge Check Q4 with different circuit counts, type the maximum number of simultaneous calls. Typed number, template. Rationale: practises "a call uses one circuit on every link of its path".
3. **Statistical multiplexing (`circuit-switching`).** Given N users that are each active with probability p, type the expected number active and compare it with the link's capacity in users. Typed number, template. Rationale: avoids the binomial formula and keeps the intuition.
4. **Store-and-forward over a path (`packet-switching`).** Given L, R and the number of links, type the end-to-end time for one packet (N links of rate R take N x L/R). Typed number, template. Rationale: the first use of L/R across several hops; it is needed again in 1.4.
5. **Queue growth (`packet-switching`).** Given an arrival rate and an output rate, type how many Mbit accumulate in a burst of a given length. Typed number, template. Rationale: turns "arrivals exceed the output rate" into a number.
6. **Links in a mesh (`internet-structure`).** Given N ISPs, type the number of links in a full mesh, and compare with N. Typed number, template. Rationale: makes the N squared point concrete.

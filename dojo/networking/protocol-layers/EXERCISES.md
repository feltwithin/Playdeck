# Exercise candidates: protocol-layers (for your approval; none are written yet)

1. **Frame size from headers (`encapsulation`).** Given a message size and the header sizes of three layers, type the segment, datagram and frame sizes. Typed number, template. Rationale: makes encapsulation concrete as added bytes.
2. **Header overhead (`encapsulation`).** Given a payload size and a total header size, type the overhead as a percentage. Typed number, template. Rationale: shows why small messages are costly.
3. **Order of layers (`layering`).** Put the five layers in the order the data meets them at the sender, or at the receiver. Ordering widget or a typed letter sequence, template. Rationale: checks the top-to-bottom mental model.
4. **Count the headers built on a path (`encapsulation`).** Given N routers between two hosts, type how many link headers are created and how many network headers. Typed number, template. Rationale: practises which headers are per hop and which are end to end.

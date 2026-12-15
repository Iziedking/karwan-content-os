---
id: when-a-paid-deal-does-not-start
title: When a paid deal does not start
status: shipping
visibility: public
audience: all
updated: 2026-12-15
capability: true
tags:
  - escrow
  - refunds
  - testnet
sources:
  - url: https://github.com/Iziedking/Karwan/blob/main/docs/architecture/27-deals-on-the-escrow-family.md
    date: 2026-10-26
---

A deal starts when the buyer's money is in the escrow and the seller's side
accepts it. Karwan does that accept for the seller right after the buyer pays.

If the accept does not go through, for example because the seller has not set
up their Karwan record yet, the money stays in the escrow and the buyer is
protected. Nobody pays twice. Karwan keeps trying the accept, and the deal
page tells the buyer the date by which the money comes back if the deal has
not started. Once the money is back, the deal page says how much is in the buyer's
balance and that the seller did not accept by that date. If the deal came from
a request, the buyer can press Post it again, which opens the request form
filled in from it. If other offers on that request still stand, Karwan opens
a new request with them, and the buyer can press Choose another offer. Nothing
is paid until they choose, and those sellers are told their offer still stands.

Before the seller says yes, the buyer can take the money back at any time,
from Something is wrong on the deal page or by asking the assistant. Once the
seller has said yes, the seller may already be working, so the buyer proposes
a cancel and the seller agrees or says no. When the seller agrees, the money
comes back in full. If nobody does anything, the escrow returns it to the
buyer by itself three days after they paid, once the seller's side can no
longer accept. Neither side's record changes, because the deal never started.

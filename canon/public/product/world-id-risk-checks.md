---
id: world-id-risk-checks
title: World ID on a first deal, and once above 500 USDC
status: shipping
visibility: public
audience: all
updated: 2026-12-13
capability: true
tags:
  - verification
  - agents
  - world-id
  - testnet
sources:
  - url: https://github.com/Iziedking/Karwan/blob/main/docs/architecture/13-portable-reputation.md
    date: 2026-10-16
  - url: https://github.com/Iziedking/Karwan/blob/main/docs/architecture/143-world-id-only-where-it-matters.md
    date: 2026-12-06
  - url: https://github.com/Iziedking/Karwan/blob/main/docs/architecture/145-buy-and-sell-marks-and-pages-that-fit-the-phone.md
    date: 2026-12-07
  - url: https://github.com/Iziedking/Karwan/blob/main/docs/architecture/114-limits-that-rise-with-verification.md
    date: 2026-12-13
---

On a deal on Arc Testnet, Karwan asks a person to verify with World ID at two
moments only: their first deal, and once more their first deal above 500 USDC.
It asks the buyer and the seller alike. Never on any other deal. When the
first deal is itself above 500 USDC, one check covers both. A person who
already passed World ID on Karwan is not asked again for a first deal.

Nothing else asks for it: not the price, a score, a busy new account, a link
someone sent, or cash-out, which is confirmed with the PIN or passkey. Each
side sees only their own reason, and the deal page lists only your own step,
never a line about the other person.

The check is one step on the deal page, Verify with World ID, with a small
note that says when it is asked and that Karwan never sees your name or face.
The seller verifies before they agree, the buyer before they pay in. A seller
who reviews the order does the check from Accept on the same card: passing it
is their yes (view 103).

The check you choose to do on Profile is the one that lifts your deal
limits; the deal checks do not.

On testnet a small Skip while testing sits beside the step, so testing is never
blocked. World ID is not configured on mainnet, where escrow is not enabled
yet, and mainnet has no skip.

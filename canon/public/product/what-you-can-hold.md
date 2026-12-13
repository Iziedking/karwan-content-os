---
id: what-you-can-hold
title: What you can hold in deals, and how World ID lifts it
status: shipping
visibility: public
audience: all
updated: 2026-12-13
capability: true
tags:
  - deals
  - limits
  - world-id
  - testnet
sources:
  - url: https://github.com/Iziedking/Karwan/blob/main/docs/architecture/114-limits-that-rise-with-verification.md
    date: 2026-12-13
---

Deals on Karwan's new escrow on Arc Testnet have two limits for each person:
the most one deal can hold, and the most all their open deals can hold
together. Everyone starts at 1,005 USDC in one deal and 3,000 USDC across open
deals. The figures are set in the contracts, which check them, so nobody gets
past them by going around the app.

Verifying with World ID on Profile removes both limits. The check on a deal
page does not, because it cannot tell one person from another; every Verify
button about limits opens the Profile check. One person lifts one account: the
same World ID on a second account leaves that account where it was.

You see your limits under Security on Profile: what one deal and your open
deals can hold, or "No limit on your deals". Before you pay in or agree, a
deal that does not fit says so in one sentence, with Verify with World ID,
and nothing moves. When the other side is the one over their limit, you are
told only that they can't take a deal this size yet; you never see their
figures. They are told how to take deals that size.

Your buying agent pays up to what your limit allows in one deal. Once your
limit is lifted, the agent is set up again by itself on your next payment.

The lift lasts a year from the check. Thirty days before it ends you are
told once, on the website, by email and in Telegram, and verifying again on
Profile keeps it.
Your agent answers "what can I hold?" with the same sentences.

Limits are counted only when money goes in or a seller agrees. A release,
refund or payout is never stopped by a limit. Mainnet is not open for deals
yet; there, the levels will come from an identity check with a licensed
partner.

---
id: money-out-paused-for-everyone
title: When moving money is paused for everyone
status: shipping
visibility: public
audience: all
updated: 2026-12-13
capability: true
tags:
  - money
  - safety
  - testnet
sources:
  - url: https://github.com/Iziedking/Karwan/blob/main/docs/architecture/130-switches-holds-and-a-safety-desk.md
    date: 2026-12-02
  - url: https://github.com/Iziedking/Karwan/blob/main/docs/architecture/164-a-pause-only-when-something-is-wrong.md
    date: 2026-12-13
---

If Karwan is under attack or something looks wrong, the team can pause moving
money for everyone at once while two of them check. You see nothing until you
try to move money, then one sentence, the same on the website and from your
agent in Telegram: "Moving money on Karwan is paused for everyone for now. Your
money is safe, and deals already paid in still finish."

While it is paused, sending to an outside wallet or another Karwan account,
cashing out to a bank and paying into a new deal wait. Moving money between
your own Karwan wallets still works, and releases and refunds of deals already
paid in go through. Money that arrives on another network waits where it
landed and moves into your account when the pause is released. A send that
was refused is not queued: try again once it is back, and your agent tells you
when it is.

Your agent cannot lift the pause or say why or for how long. Two people on the
Karwan team release it.

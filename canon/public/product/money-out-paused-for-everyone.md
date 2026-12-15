---
id: money-out-paused-for-everyone
title: When moving money is paused for everyone
status: shipping
visibility: public
audience: all
updated: 2026-12-15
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

The team can also pause three other things for everyone, each released by two
of them. Starting new deals: posting a request, making or accepting an offer
and starting a direct deal wait, with "Starting new deals on Karwan is paused
for everyone for now. Deals already paid in still finish." Your agent: nothing
it does alone happens, and it tells you once: "Agents on Karwan are paused for
now. Nothing your agent agreed is lost, and you can still act yourself."
Deposits from other networks: Add money keeps your address and says "Deposits
sent now wait before reaching your balance. They move by themselves soon."

The team can also make Karwan read-only for everyone, released by two of them.
You can still look at everything, sign in and talk to support, deposits keep
arriving, and releases and refunds that fall due are paid on time. Every change
you start waits, on the website and from your agent: "Karwan is read-only for
now. You can look at everything, and money already promised still moves on
time." A change that was refused is not queued.

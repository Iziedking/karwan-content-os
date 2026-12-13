---
id: a-held-account
title: When money out is held on your account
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
    date: 2026-12-01
  - url: https://github.com/Iziedking/Karwan/blob/main/docs/architecture/164-a-pause-only-when-something-is-wrong.md
    date: 2026-12-13
---

Karwan pauses money on an account only when something looks wrong: an
automatic check flags it, or the team sees something wrong. Until then there
are no limits on sending, receiving or deals. Your money stays in your
account. You see nothing until you try to move money, then one of two
sentences, the same on the website and from your agent in Telegram, and
nothing more about why:
"Finish verifying your account to send money out. Write to support to see what
is missing." or "Moving money is paused on your account while we complete a
review. Your money is safe. Write to support if you have questions."

While a pause is on, money cannot leave for another wallet, go to another
Karwan account or go into a new deal. Moving money between your own Karwan
wallets still works. Deals already paid in still finish: releases and refunds
go through. Money that arrives on another network waits where it landed and
moves into your account when the pause is lifted. Some holds also stop new
requests, offers and deals for a while; those answer with the same review
sentence.

Your agent cannot lift a pause or tell you more than the sentence. Write to
support. The team looks within 24 hours of an automatic pause. Two people on
the Karwan team lift a hold, one of them the compliance lead or the owner, and
every step is written down.

On the main network, if Karwan's safety checks are starting up, sending to
another wallet can wait a few minutes: "Sending to other wallets is not
available right now. Your money is safe. Try again in a few minutes."

---
id: a-held-account
title: When money out is held on your account
status: shipping
visibility: public
audience: all
updated: 2026-12-02
capability: true
tags:
  - money
  - safety
  - testnet
sources:
  - url: https://github.com/Iziedking/Karwan/blob/main/docs/architecture/130-switches-holds-and-a-safety-desk.md
    date: 2026-12-01
---

Sometimes the Karwan team has to hold money leaving an account, for example
while a person finishes verifying who they are, or while a review runs. Your
money stays in your account. You hear one of two sentences, the same on the
website and from your agent in Telegram, and nothing more about why:
"Finish verifying your account to send money out. Write to support to see what
is missing." or "Sending money out is paused on your account while we complete
a review. Your money is safe. Write to support if you have questions."

While a hold is on, money cannot leave for another wallet or go into a new
deal. Moving money between your own Karwan wallets still works, and deals
already running are not cancelled. Some holds also stop new requests, offers
and deals for a while; those answer with the same review sentence.

Your agent cannot lift a hold or tell you more than the sentence. Write to
support. Two people on the Karwan team lift a hold, one of them the compliance
lead or the owner, and every step is written down.

On the main network, if Karwan's safety checks are starting up, sending to
another wallet can wait a few minutes: "Sending to other wallets is not
available right now. Your money is safe. Try again in a few minutes."

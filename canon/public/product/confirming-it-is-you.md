---
id: confirming-it-is-you
title: Confirming it is you, with a passkey or a Karwan PIN
status: roadmap
visibility: public
audience: all
updated: 2026-12-16
capability: true
tags:
  - money
  - agents
  - testnet
sources:
  - url: https://github.com/Iziedking/Karwan/blob/main/docs/architecture/27-deals-on-the-escrow-family.md
    date: 2026-10-27
---

A person's agents run their deals for them: they accept, deliver and
release inside the limits the person set, so a deal keeps moving while the
person is away. Karwan asks the person to be present for four things only, and then they confirm with a passkey, which is their phone's
face or fingerprint check, or with a 6-digit Karwan PIN.

The three things: setting up their Karwan record and their buying agent's
limits (on Arc Testnet Karwan does this itself for accounts whose wallets
it holds, and someone with their own wallet signs it along with their next
transaction, with no separate step), adding to their savings pocket, putting money into a deal, and money
leaving Karwan for an address that is not one of their own Karwan wallets.

Putting money into a deal covers funding a deal, choosing or accepting an
offer, putting the money in after a seller said yes, paying hired work in,
posting a contest prize, and a financier's advance from a wallet Karwan
holds. A buyer confirms the amount that leaves their wallet, the price and
their half of the fee, the same as You pay. A seller's yes never moves the buyer's money: the seller agrees, and
the buyer then confirms and puts the money in. The one exception is a
person's agent locking money alone with Lock money on, inside the limits
they confirmed with a passkey or PIN when they turned it on. Adding to the savings pocket is
the consent for it to protect their buyers and back advances from
financiers on their deals, so taking an advance later is one tap.

Five wrong PINs lock the PIN for 15 minutes, and a passkey still works in
the meantime. A forgotten PIN is reset with a code sent to the person's
email, and the new PIN works at once. For 48 hours after a reset no money
leaves the account and none goes into a new deal, and the email and the chat
say so; the PIN or a passkey from before the reset cancels it. Adding a passkey asks for your PIN or a
passkey first, or a code sent to your email if you have neither, and the phone
asks for your face or fingerprint. Cancelling a reset also removes every
passkey added since it. Your email is
your account: Karwan holds the wallet for you, with no key or phrase to keep. A PIN is never typed into a chat: the agent sends a one-time Karwan
link and the person confirms on that page. Someone who signs in with their
own wallet confirms by signing in that wallet.

Each confirmation fits one action and one amount, and works once.

An account whose wallet Karwan holds, whether it was opened with an email
or in a chat, is held to the same money-out rules. There is no daily limit
on money leaving, sending to Karwan accounts or paying into deals. The
person can turn on a 24-hour wait for new wallets under Security. It is off
by default. With it on, a new wallet is saved with the PIN or passkey and can
receive money 24 hours later. Turning the wait off takes the PIN or passkey
and works at once. A payment on Arc to a Karwan account Karwan holds the
keys of never waits. An account that signs with its own wallet
pays out only to that wallet. On testnet these rules are on by default, so
testers meet them before mainnet does. Cash-out never asks for World ID.

Sign-in and security, on Profile, shows how the account signs in, with the
passkey, and lists every browser and phone the account is signed in on, with
when each was last used. Sign out any one of them, or all of
them at once; it takes effect within a minute. Your assistant can do the same
from Telegram.

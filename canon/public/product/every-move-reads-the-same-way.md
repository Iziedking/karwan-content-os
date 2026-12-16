---
id: every-move-reads-the-same-way
title: Every deal reads the same way
status: shipping
visibility: public
audience: all
updated: 2026-12-16
capability: true
tags:
  - escrow
  - testnet
sources:
  - url: https://github.com/Iziedking/Karwan/blob/main/docs/architecture/133-every-move-reads-the-same-way.md
    date: 2026-12-01
  - url: https://github.com/Iziedking/Karwan/blob/main/docs/architecture/136-a-deal-says-only-what-is-true.md
    date: 2026-12-05
  - url: https://github.com/Iziedking/Karwan/blob/main/docs/architecture/138-what-stopped-the-first-testers.md
    date: 2026-12-06
  - url: https://github.com/Iziedking/Karwan/blob/main/docs/architecture/184-the-item-leads-new-things-arrive-quietly.md
    date: 2026-12-16
---

Every deal says where it stands in one of seven words: Needs you, Waiting for
and a name, On its way, Paused, Returned, Being sorted and Done. Needs you is
the only one with a filled green button. Waiting for names who has to act next,
the other person or Karwan. Paused means a check holds the money, and the page
says why and the one thing to do. Being sorted means a problem is open and the
money stays held. A deal that simply finished shows a tick and what happened,
and Done in lists. A deal cancelled before anyone paid says nothing was paid.

Every deal page has the same shape. The word sits above the amount. When
something needs you, one card says what and has one button. Updates shows each
step with a title, one plain sentence and its time. Details shows the proof of
delivery, the agreement, the receipts and the record. The money reads in three
lines that add up: what is paid in, the fee, and what the seller gets. They
show before anyone agrees, on the last step of starting a deal, on the deal
link and on the deal page, at the escrow's own rate, and they do not change
between agreeing and paying. If the rate cannot be read, the page shows the
deal price and says the fee is shown before you pay; it never guesses one.
Every figure shows in the currency you chose and only that one. USDC shows as
the figure only when USDC is the currency you chose. The button that pays in
shows what leaves your balance, the same figure as the first line. A step
says what is true for where it stands: before both sides agree, the first
step says who it waits for, and a finished step says what happened. Get help
and Report a problem are quiet links at the foot of the page.

Proof of delivery follows how the deal reaches the buyer: a link for work done
online, the tracking number for goods sent, the buyer's handover code in
person. When an older agreement names another proof, Details says so.

On Home, Your deals sits right under Updates and slides through every open
deal: what needs you first, then what is paused or being sorted, then the
rest. One small dot by the title says how many need you, and each deal's
move is a link. The assistant and Telegram use the same words.

Money moves read the same words. A send, a top-up, adding money, a withdrawal
or a move between networks reads On its way while it moves, also when it is
taking long. It reads Paused when the safety checks stop it, with their own
reason, or when it failed before anything left, with Nothing moved and Try
again. A withdrawal to another network shows what you send, the fee and what
arrives. Your history and receipts use the same words.

Requests read the same words. A request with offers you can choose from
reads Needs you, also while your agent still bargains. A request waiting on
the other side reads Waiting for and their name, or the buyer when the
request does not name them. A request still looking shows how many offers it
has, and a cancelled one says nothing was paid. Its page shows the steps from
posting to paying in, with Get help at the foot. Home
shows the requests, posted work and contests that need you among your deals.
An offer for sale has no word; the orders on it are deals.

Posted hourly and monthly work reads the same words. With offers to choose
from it reads Needs you; your offer on someone's work reads Waiting for the
hirer. The button that pays the seller names them, as Pay Ada 120 USDC, and
so do your emails and notifications. A
Telegram message about a deal or a request starts with the same word, in
your language, and names the other person. Adding money, the bridge and pay
links show what is sent and what arrives, with a fee only when one was
quoted.

The item leads its page. The card at the top carries every word about where
a request or a deal stands: the status word with a small round signal in its
colour, the time it counts to as a bar that fills, and the one button.
Anything new, such as a cheaper offer after you chose one or a message from
the other person, arrives as a quiet card under it, never above it. After you
pay, send a delivery or report a problem, the steps move in place on the
card, and if it takes longer than half a minute a calm line says it is still
going through and will not be sent twice. Accepting an offer shows what you
pay, your share of the fee and the offer, and the money is paid by itself
when the check time ends unless you raise a problem first.

---
id: savings-pocket
title: The savings pocket and the deal guarantee
status: shipping
visibility: public
audience: all
updated: 2026-12-17
capability: true
tags:
  - money
  - protection
  - testnet
sources:
  - url: https://github.com/Iziedking/Karwan/blob/main/docs/architecture/82-savings-pocket.md
    date: 2026-11-15
  - url: https://github.com/Iziedking/Karwan/blob/main/docs/architecture/182-your-wallet-signs-the-guarantee-once.md
    date: 2026-12-16
  - url: https://github.com/Iziedking/Karwan/blob/main/docs/architecture/185-pocket-money-comes-back-by-itself.md
    date: 2026-12-17
---

The savings pocket is money a person keeps aside on Karwan. It has its own page,
opened from the Savings pocket row in Profile, with Add to pocket and Withdraw.
It is not counted in the balance. A withdrawal waits 7 days, then it goes
back to the balance by itself, with one notice that it is back. Until then the
pocket shows the day it returns, and Cancel withdrawal keeps it in the pocket.
Money on an older Karwan contract comes back by itself too where Karwan signs
for the person; only one held in their own wallet still needs Collect (17 Dec 2026).

The pocket does three things. It earns, at the rate of US Treasury bills, paid
by Karwan on testnet; a return is never promised. It backs deal guarantees and
advances from financiers. And it builds reputation: it is 30% of the
reputation score, part of that the day money goes in and all of it after 14
days. Money held for a deal still counts; money being taken out does not. A
tier also needs finished deals, so the pocket alone never lifts a person past
New (14 Dec 2026).

A buyer can ask the seller to back a deal with part of its value: a deal
guarantee. It covers parts already paid out if the deal then fails, so it is
offered only on a deal paid in parts; a deal paid all at once keeps the money
held until the buyer is happy. When starting a deal paid in parts, the buyer
asks for a deal guarantee and picks 50, 75 or 100 percent. For a seller who has
lost disputes before, it starts on at 50 percent and the buyer can switch it
off. A deal guarantee comes only from the seller's savings pocket. A request can ask for one too: the buyer turns on Deal
guarantee in the request's terms, and the seller they choose backs half the
price from their pocket when they accept (29 Nov 2026).

The seller backs it when they agree to the deal, with Back it from my pocket.
If their pocket does not have enough free, the confirm says so and moves the
missing part from their balance into the pocket first, in the same step. If the
balance cannot cover it either, Karwan says how much is missing and nothing
moves (15 Dec 2026). The buyer cannot pay in until the seller has backed it. Once the
buyer pays in, the escrow keeps that part of the seller's pocket for the buyer
until the deal ends. It stays the seller's and keeps earning, and it frees when
the deal ends well. If the deal goes wrong and the ruling favours the buyer, the
buyer can be paid from it.

A seller who signs in with their own wallet signs the hold once, right after
they agree. The wallet asks for one signature, which costs nothing and sends no
transaction. Their delivery date is then set when they agree: three days for the
buyer to pay in, plus the agreed time. If the buyer pays in later than that, or
the terms change, the deal page asks once more, and the deal starts the moment
they sign. Until then the buyer's money stays held, and it comes back if the
seller does not sign and accept in time. In Telegram, the agree reply sends the
seller to the deal page to sign (16 Dec 2026).

The seller sees the guarantee in the currency they chose, with one line on why
it is asked: after a past dispute, when Karwan asks for it, or because the
buyer asked for one. Only the seller sees that line. The buyer is never told
about the seller's disputes (10 Dec 2026). When Karwan will ask the seller for
a guarantee, the buyer's review says so before the deal is made, with no
reason: Karwan asks them to back it (15 Dec 2026). A buyer sees this for up to
ten sellers a day; past that, the deal page shows it once the deal is made.

The assistant does the same in chat, on the website and in Telegram: it reads
the pocket, adds to it, takes money out, and shows a seller the guarantee on the
card when they agree to a deal. In chat too, a short pocket is filled from the
balance: the card says how much moves first, and a seller whose own wallet
signs makes that move on the deal page.

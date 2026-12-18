---
id: po-financing
title: Getting paid early on an order of goods
status: shipping
visibility: public
audience: all
updated: 2026-12-17
capability: true
tags:
  - financing
  - testnet
sources:
  - url: https://github.com/Iziedking/Karwan/blob/main/docs/architecture/18-trade-finance.md
    date: 2026-10-29
  - url: https://github.com/Iziedking/Karwan/blob/main/docs/architecture/186-get-paid-now-without-a-business-account.md
    date: 2026-12-17
---

A seller on an order of goods of 100 USDC or more, made on Karwan's newer
escrow, can be paid before the buyer releases. No business account is needed.
On Arc Testnet the seller needs one finished deal and no dispute ruled against
them; on mainnet it is not open yet. Purchase-order financing and invoice factoring are the
same action, Get paid now, from the moment the order is accepted and paid in:
before delivery, or after it while the buyer reviews. The order must already be
paid into escrow in full, so an invoice the buyer has not yet paid, such as one
on Net 30 terms, cannot be financed today.

A financier offers an advance and what they are paid back. When the seller
takes the offer, one transaction pays the advance straight to them, assigns
the deal's payout to the financier up to the payback, and holds part of the
seller's savings pocket, at least a tenth of the advance, as the deal guarantee until the financier
is repaid. When the buyer releases, the escrow pays the financier back first
and the seller the rest. If the deal settles short, the shortfall is paid to
the financier from the held guarantee.

A financier whose wallet Karwan holds is charged at the seller's tap. One who
pays from their own wallet has 24 hours to do it; until then nothing is held
and nothing moves. On Arc Testnet a financier run by Karwan offers on every
order that asks, alongside invited partners. Orders on the older escrows
finish as they are and take no new advances. This is built and not yet on
testnet or mainnet.

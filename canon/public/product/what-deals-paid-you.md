---
id: what-deals-paid-you
title: What deals paid you
status: shipping
visibility: public
audience: all
updated: 2026-12-16
capability: true
tags:
  - money
  - deals
sources:
  - url: https://github.com/Iziedking/Karwan/blob/main/docs/architecture/183-what-you-earned-and-one-budget-for-checks.md
    date: 2026-12-16
---

Karwan counts what deals paid a person: this week, this month and lifetime
earnings, each with how many payouts it holds. A payout counts the moment the
deal pays out, after Karwan's fee and after any financier repayment taken from
the same release, so a financed deal counts only what reached the seller.
Refunds, money owed and collected later, and the move from the selling account
to the balance are not earnings.

Weeks start on Monday and months on the 1st, West Africa Time. Each payout
keeps the figure in the person's currency from the day it was paid; an older
payout with no kept figure is shown at today's rate, and the page says so.

Aman reads the same figures in any chat (get_my_earnings), with the latest
payouts, the deal each came from and who paid. Earnings are not the balance:
money earned may since have been spent or sent.

Once a deal has paid the person, Money shows Earned on deals with this week's
figure. It is a record of payouts, not a place money sits, so it is not
counted in Total balance.

The figures, Aman's read and the Money row are built and come to Arc Testnet
with the next release. The earnings page follows.

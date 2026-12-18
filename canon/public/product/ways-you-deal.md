---
id: ways-you-deal
title: The ways you deal
status: roadmap
visibility: public
audience: all
updated: 2026-11-25
capability: true
tags:
  - agents
  - escrow
  - testnet
sources:
  - url: https://github.com/Iziedking/Karwan/blob/main/docs/architecture/26-agents-for-every-deal.md
    date: 2026-10-23
  - url: https://github.com/Iziedking/Karwan/blob/main/docs/architecture/111-everything-you-do.md
    date: 2026-11-25
---

Your agents work from the ways you deal, for selling and for buying. Each way
is one kind of deal with its lowest and usual price and its time (there is no
highest): one-time, milestones paid in
stages, goods with delivery, where review starts when the item arrives, and a
refundable deposit, like a rental. A goods way also says where you ship and
how long it takes to arrive. Other kinds of escrow are added as they go live.

Your selling agent offers on every request that fits the way of its kind. A
budget above your usual price is a bigger deal. Until you give a usual price,
your agent opens from the request's budget, never under your lowest. A budget
under your lowest makes your agent check what the work goes for first, from
your own recent deals like it or one paid market read. It offers at your lowest,
and the buyer sees it is above what they asked, only when the market backs your
price. Otherwise it asks you, with what similar work sold for, and you decide.
It never offers more than ten times the budget, and if talks on such an offer
end with no deal, it tells you once. A request due sooner than you take still gets an offer, with the days
you need, and if the buyer chooses it the deal runs on your days. When a buyer
asks for a kind of deal you have not listed, the agent does not offer on its
own and never goes quiet: it asks you, with a suggested answer, and you decide.

If you sell more than one trade, each trade is its own card: the trade, how
it is done (in person, online, or made and delivered), how clients pay, and
its own lowest and usual price. You can hold up to 12, and several can be paid
the same way, one card per trade. When a request comes in, your agent offers
from the trade that fits it, at that trade's price. Your public profile shows
the names of your trades, never their prices. You add a trade from a list that
suggests as you type, or as you typed it; a trade typed that is not on the list
is counted by its name alone, never who typed it, so the list grows. You can
also tell your agent, such as "I also do tailoring": it asks the price and how
clients pay once, then shows the card, and nothing changes until you say Add
it.

A goods way can be priced per item. A request that names a count, like 3
pairs, is then compared per item, and the buyer sees what each comes to.

Your agent learns from what you accept and only suggests, never changes a
setting on its own: a way to save after you said yes to a request of a kind you
had not set up, a new usual price after three agreed deals, or a level under
which it stops asking you after you said no three times. Each comes as the same
card you set things up with, and a no is remembered. Under a level you set, your
agent says no politely and keeps the door open instead of asking you.

A price you type or say in your own currency is the rule your agent follows.
Karwan works out the USDC behind it again whenever its rate of the day changes,
so a lowest price of ₦30,000 stays ₦30,000. A price given in USDC stays in
USDC. A weekly limit you tell your agent in your own currency follows the same
rule.

A deal agreed in your own currency keeps that figure once you pay in. The deal,
your Deals list and Money read what you paid, the price and your half of the
fee, at the figure you agreed, and it does not move with the day's rate.

Setup starts you with one way, from how your clients usually pay you. You
add, change or remove ways on your profile or by telling your agent, and
nothing is saved until you confirm. Money never moves without your
confirmation.

This is built for testnet and not live yet.

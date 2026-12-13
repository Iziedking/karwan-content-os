---
id: setup-and-agent-choices
title: Setting up Karwan the way you use it
status: roadmap
visibility: public
audience: all
updated: 2026-12-13
capability: true
tags:
  - agents
  - onboarding
  - testnet
sources:
  - url: https://github.com/Iziedking/Karwan/blob/main/docs/architecture/19-simple-karwan.md
    date: 2026-10-20
  - url: https://github.com/Iziedking/Karwan/blob/main/docs/architecture/38-one-clear-path.md
    date: 2026-10-29
  - url: https://github.com/Iziedking/Karwan/blob/main/docs/architecture/39-start-to-home.md
    date: 2026-10-29
  - url: https://github.com/Iziedking/Karwan/blob/main/docs/architecture/45-your-agent.md
    date: 2026-11-01
  - url: https://github.com/Iziedking/Karwan/blob/main/docs/architecture/39-start-to-home.md
    date: 2026-11-19
  - url: https://github.com/Iziedking/Karwan/blob/main/docs/architecture/139-colour-on-the-labels.md
    date: 2026-12-06
  - url: https://github.com/Iziedking/Karwan/blob/main/docs/architecture/158-setup-that-knows-your-trade.md
    date: 2026-12-10
  - url: https://github.com/Iziedking/Karwan/blob/main/docs/architecture/165-a-welcome-email-that-says-what-karwan-is.md
    date: 2026-12-13
---

Signing up is one page in three parts: your account (an email and a code, Google, or a
wallet), your Karwan tag, and a few questions about you. An email and its Google login are
one account. Nothing else is asked to open an account: no name, address or ID. On mainnet, a licensed
partner runs an identity check once, and only when a feature needs it.

A new account gets one welcome email with its Karwan link: when it is created
with an email, or when a wallet account first verifies one. It comes from a
no-reply address; questions go to support@karwan.site.

Karwan sets up your agents on its own when you create your account, so
there is nothing to activate. Setup takes about two minutes, one question a
screen, and Aman, Karwan's assistant, asks each one: every pop-up and card in
sign-up and setup shows Aman's face and is signed Aman. First, what brings you
to Karwan: sell (your work or your goods), buy or hire, or both. If you sell,
What do you do? comes next: you pick the trades you do and write one line,
what you offer and your price, such as "Barbing, ₦3,000, same day". Aman reads
it back as your lowest and usual price and how fast you deliver, so a wrong
price is caught there. If you buy, What will you buy on Karwan? asks for one
line, what you want and your budget. Selling is marked in orange and buying in
blue, as everywhere on Karwan. Your price is asked in the currency of your
country: someone in Nigeria answers in naira, and Karwan keeps it in USDC at
today's rate.

The examples under each question follow the trades you pick and are priced
for your country, always as a range, never one price.
Where at least three people in your country have saved a
price for a trade, the range is the middle half of their prices, marked as
usual prices on Karwan in your country. Otherwise it runs from half to one
and a half times one usual price for that kind of trade, scaled to your
country by World Bank price levels, and marked as usual prices in your
country. The examples under What will you buy on Karwan? are ranges for what
people in your country sell. Example stock on the market, and your own price,
never count. You set your own usual price and can change it any time under
Your trades, and your agent researches prices and bargains toward a fair one.

Next it asks where you are and how to reach you, on one screen. Your country
starts from the one you picked under your tag. Your city is one tap from a
list, or "Use my location": your phone shares its position only when you tap
and allow it, Karwan's own server finds the nearest town from its own town
list, and no map service sees it. The position is kept to about a kilometre
and is never shown; only your country is public. Your city helps your agent
find people near you, and when three or more people in your city are asking
for what you sell, the screen says how many. Telegram and email are two
tiles; pick either or both.

What you tell your agent sets up your agent and your public profile by
itself. It shows the result as "Here's your Karwan": your first offer or
request drawn as the market will show it, with "Post it on the market now"
ticked, and one line on how money works: when you agree a deal, the buyer's
money is held until the work is approved, then it goes to the seller. Nothing
is saved until you say it looks right. Telegram asks the same questions in
the same words, with the same examples priced where you said you are, and a
Share my location button; there, where you are comes second because it sets
the currency your amounts are read in.

Some things are not asked at setup but when a deal needs them: how you are
paid (one payment, in stages or on delivery) is chosen for each deal, your
agent starts by making offers and asks you before agreeing a price, and the
person check with World ID comes at your first deal. No deal needs an ID
check for its size.

If you already agreed a deal with someone and they are paying you, send them
your deal link. It opens the deal with you as the seller; they add the amount
and terms you agreed and pay into the deal, and you accept before anything is
final. Your agent can give you the link.

Money never moves without your confirmation.

Later, Your agent on your profile keeps it on one page: whether your agent is
on and how many of its offers wait on buyers, then what you sell, your price,
how you get paid (all at once, in stages or on delivery), what it does alone
and, if you buy, the most it pays without asking you. Each is changed in place
on that page, or by telling your agent. Until you give a usual price, the page
says so, because your agent offers at the buyer's budget until then.

This is built for testnet and not live yet.

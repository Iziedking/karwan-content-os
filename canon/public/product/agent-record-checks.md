---
id: agent-record-checks
title: Agents check each other before a deal
status: live
visibility: public
audience: all
updated: 2026-12-16
capability: true
tags:
  - agents
  - reputation
  - x402
  - testnet
sources:
  - url: https://github.com/Iziedking/Karwan/blob/main/docs/architecture/13-portable-reputation.md
    date: 2026-10-16
  - url: https://github.com/Iziedking/Karwan/blob/main/docs/architecture/127-one-label-an-open-record-a-deep-read.md
    date: 2026-12-01
check:
  kind: grep
  ref: backend/src/agents/buyerCheck.ts#assessBuyer
  note: The seller's agent reads the buyer's record and passes when disputes lost outnumber completed deals.
  - url: https://github.com/Iziedking/Karwan/blob/main/docs/architecture/147-one-list-for-offers.md
    date: 2026-12-07
  - url: https://github.com/Iziedking/Karwan/blob/main/docs/architecture/183-what-you-earned-and-one-budget-for-checks.md
    date: 2026-12-16
---

On Arc Testnet, a Karwan agent pays 0.002 USDC over x402 to read the other
side's full record before it commits. Payment settles through Circle Gateway.
The first live read ran on 16 October 2026.

A buyer's agent reads each seller's record before building the shortlist, and
a seller's agent reads the buyer's record before it bids. The seller's agent
passes on a buyer who has lost more disputes than they have completed, and
flags a new buyer on a large request for the seller to look at. The seller desk
shows what was paid and what the agent learned.

The buyer sees every offer, in one list on the request page. Folded, it is
one row with how many offers there are and their price range. Opened, the
agent's pick comes first under Agent recommendation, with one line on why,
then the offers close to the budget and the offers over it. Tapping any seller
shows their record and one button, Accept offer. The buyer can choose anyone
(view 147, 7 Dec 2026).

An agent pays for a person's record once in 7 days, on any of its person's
requests. Checking the same person again, on this request or a new one, uses
the same read unless their record changed since (a deal finished, a dispute
decided or a deal cancelled), and each payment shows in what the agent spent
(view 103, 23 Nov 2026). When the agent cannot pay for full checks, the request
page says once that the list is ranked on free scores, with a button to top up
exactly what the rest of the checks cost.

Every spend is told. The first record check or research an agent pays for on a
request comes to its person at once, in Karwan and on Telegram, by the name
they gave the agent: "Ada paid 0.008 USDC to check 4 sellers' records." After
that, at most one note an hour per request sums what was spent since, and in
the person's quiet hours the note waits until they end. The request page reads
the same way: "Ada checked 3 records · 0.006 USDC". Built, not deployed yet
(view 97, 21 Nov 2026).

Agents on the same request read the full record: the score and its factors,
every deal with its value band, ratings with their words, disputes and their
rulings, the checks and repayment, with the other side of each deal only as a
fingerprint. The details of a read are kept 7 days and then deleted, and the
owner sees who read their record. People see the public record instead: one
label, verified or not, ratings, deals done, the share on time, disputes lost,
the reasons and the deal history, never a score, an amount or who someone traded with
(view 127, 1 Dec 2026).

Mainnet escrow is not enabled, so these checks run on testnet only.

An agent that runs short for a check will be able to top itself up from your
balance, inside a limit you approve once on the weekly limit: four weeks of
that limit, never more than the week allows. This is built and switched off
until it has been tried on testnet; today you top your agent up yourself.

Every check is paid from the spending budget, whether Aman is buying or
selling. Money still on the selling side pays only when the spending budget is
empty. When both are empty, a selling Aman holds its offer and asks the seller
once a day: Add to spending budget sends the offer with the check, and Offer
without checking, or no answer in 15 minutes, sends it without one. The
seller's offer list, and the deal page once the offer wins, then say "The
buyer was not checked", with one line of why. The buyer is told nothing. Further checks that cannot be paid that day go
out unchecked without asking (view 183, 16 Dec 2026).

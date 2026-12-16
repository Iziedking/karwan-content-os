---
id: deposit-and-withdraw
title: Deposit and withdraw
status: live
visibility: public
audience: all
updated: 2026-12-16
capability: true
tags:
  - money
  - deposit
sources:
  - url: https://karwan.site/docs/bridge
    date: 2026-08-05
check:
  kind: grep
  ref: backend/src/routes/deposit.ts#depositRoutes
  note: Returns at most two DISTINCT addresses and no Circle blockchain code, so the chain vocabulary cannot reach a user.
---

Money moves in and out of Arc on one screen. What that screen asks for depends on
who holds the funds, and the difference is the point rather than an inconsistency.

An account that signs in with email or a passkey gets one address. Copy it, send
USDC from Ethereum, Base, Arbitrum, Optimism, Polygon, Avalanche or Unichain,
and the balance updates itself.
There is no chain to choose, no amount to declare and no wallet to connect,
because Circle derives every deposit wallet from that user's identity anchor, so
the same address serves all seven. Solana has its own address on the same screen: a
different signature curve cannot share one.

An account that connects its own wallet keeps the explicit flow. It holds the
funds, so it picks the chain the USDC is on and signs the transfer.

Withdrawals reach Ethereum, Base, Arbitrum, Optimism, Polygon and Solana, and
never require that chain's gas token to receive.
Before a withdrawal moves, Karwan shows it once more: where it goes, on which
network, and that it cannot be undone. Nothing leaves until you confirm.
Withdrawing to a bank account or a card is coming soon. Both are listed on
the Withdraw screen and cannot be picked yet.
Adding money lists a bank transfer and a card first, then crypto. Bank and
card are coming soon and cannot be picked yet; the crypto steps name USDC and
the network, because that is what you pick on the exchange or wallet you send from.
Adding from an exchange is three numbered steps: pick USDC on a network the
address takes, send it to that address, and Karwan says when it lands. The QR
code and the full address sit above the steps, and tapping the address copies it.
Sending and withdrawing both end on one check sheet. Its lines scroll and its
button stays on screen, so the last tap is always in reach.
Every amount reads in the currency you picked under Show amounts in, all
through: a withdrawal, a send, its fee, its total and your balance. USDC is
named only where you have to pick it somewhere else, on the exchange or wallet
you add money from, and in one line under the address when you withdraw: the
wallet must take USDC on that network, or the money is lost.
Naira amounts read at the price you can sell 1 USDC for today, held for the
day.
Karwan keeps one balance. There is no separate Transfer balance to add to or
spend from. If a wallet account still has USDC there from before, Money shows
it as To bring back, not counted in the balance, and Move to balance brings it
all in with one confirmation.
When what is left is less than Circle's fee to move it, Move to balance says
so and Money stops showing the line until the amount changes.

Adding money and withdrawing each have their own page, the same from Home
and from Money, on a phone and on a computer. A withdrawal starts with where it
goes, then the amount: only money that is ready leaves, and money with your
agent is shown beside it with a way to bring it here. When money lands or a withdrawal arrives, a card stays on the page with
the amount, where it came from or went, and how long it took, until you press
Done. Money set aside in the savings pocket has its own page, opened from
its row in Your money on Money, with Add to pocket and Withdraw.

Every move lands in Activity under its day with a plus or minus sign, not a
colour, and opens a receipt you can save as an image or a PDF.

A payment link opens a page anyone can pay, signed in or not. It shows who
asks, the amount and what it is for, follows the money step by step, and
ends with a receipt both sides see as Paid.

A link asks for money for 7 days unless the person who makes it picks
another length: 1 day, 30 days, or any date up to 90 days ahead, on the
request screen or by telling the assistant. The owner can end an open link
early from its page; money sent to it after that still reaches them. When a
deposit to someone's own address matches the amount of two or more of their
open requests, it is credited but none is marked paid, and Activity says so.

Only USDC is added to a balance. A token that is not USDC, sent to a deposit
address or a payment link, is never added and never swapped or moved by
itself. Activity shows it once as Token not added, with the amount, the token
and the network, and a person from the team sends it back to an address the
owner gives. Network coins such as ETH or SOL sent there are not shown.

A transfer between Arc and another network finishes even if Karwan restarts
partway. Once the USDC has left, Karwan reads Circle's record of the transfer
and marks it arrived when Circle has delivered it. If Circle reports that it
could not deliver, or the send was never confirmed, nothing is sent again by
itself: a person from the team checks it, and the move shows Needs attention
in Activity.

Every 15 minutes Karwan looks again at any money move that has not finished
after an hour. When the chain shows every part of it went through, Karwan
finishes the record, so the receipt and Activity read right without anyone
pressing anything. It never cancels a move or sends money again by itself.
Anything it cannot prove stays as it is, and the team is told. On a deal,
the buyer and the seller can both ask for a payment that needs attention to
be checked again.

When a payment to you could not be delivered at the time, the contract keeps
it for you as money owed, and only the wallet it was owed to can collect it.
Money shows it with the amount and a Collect button, and asking the assistant
whether anything is owed to you gives the same answer. Collect sends it to the
wallet it was owed to, never anywhere else, and a receipt lands in Activity.
Karwan collects it for a wallet it holds; a wallet you connected signs once.

A send to someone on Karwan can carry a note of up to 120 characters, such as
what it is for. The note is kept with the send, not on the chain, and both
people see it in Activity and on the receipt. Send also lists the people you
sent to recently, by their Karwan tag. When a send is done, Open receipt under
Done opens that send's receipt in Activity.

When part of your balance is in your spending budget, Send, Withdraw and an
order page say how much, with Bring it here. It opens the money card on the same
page, filled in with what is missing, and the page updates once the money has
moved. Add money on a page that asks people for you does the same for your
spending budget. Money arriving from another network or an exchange still has
its own page, because it needs an address and can take a few minutes.

Money reads like a bank. It is one page: Total balance, the four moves, then
Your money, which lists where the money sits. Main balance is ready to spend or
send. Spending budget is money Aman may spend for you: record checks and
finding sellers up to your weekly limit, and deals only after you say yes. It
counts in your total and comes back with Move to main. Deal earnings is what
deals paid you that has not reached your main balance yet; it has its own row
and counts in your total, so the rows add up to it. What you earned shows what
deals paid you this week once a deal has paid you; it is a record and is not
counted. Held in deals is kept safe until delivery and is not part of
the total. Under a naira figure there is no USDC line; the exact USDC stays on
each receipt.

Cash out for a deal says what the deal earned and that it is already in your
main balance, or arriving there. Nothing needs doing to keep it. To take it out,
a bank account comes first and is coming soon, then a crypto wallet.

Money a deal pays you, or gives back to you, goes to your main balance by
itself on every deal, and you get one notice when it lands: the amount, the
deal it came from, and that it is in your main balance or came back to it.
There is nothing to bring in from a deal.

On testnet, Get USDC sends free test USDC to your main balance, the one place
money comes in. The Wallets page shows that wallet alone; the spending budget is
on Money.

The word for this is Deposit and Withdraw. Not top up, not add money, not cash
out, and never the name of the transfer protocol underneath: which rail carries a
move is not something a person sending money needs to hold in their head.

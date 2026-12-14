---
id: milestone-escrow
title: Milestone escrow
status: live
visibility: public
audience: all
updated: 2026-12-13
capability: true
tags:
  - escrow
  - settlement
sources:
  - url: https://github.com/Iziedking/Karwan/blob/main/docs/architecture/27-deals-on-the-escrow-family.md
    date: 2026-10-26
check:
  kind: grep
  ref: backend/src/deals/suiteReviewEnd.ts#reviewEndStep
  note: A delivered payment is sent to the seller only once the buyer's review time has ended with no release and no problem raised.
---

A deal is paid in one to five parts. The seller marks a part delivered, and
the buyer has the review time the deal set, at most 30 days, to check it.

A request, an offer or a new deal reads its words into the parts it is paid
in: "sketches first, then the final files" becomes two parts, each saying
what it delivers. Plain work is one payment, and so are goods for sale unless
the words ask for a deposit. Either way the form shows the
terms once more before anything is sent, and the parts can be changed there. A new deal for work can also be split by hand: Pay in parts is always on the form, and opening it starts from two halves to name and change. Before a request is posted, the offers already on Karwan that fit it within its budget are named, and posting is still your call. A request or a deal can carry up to four photos or PDFs: a request's are seen by whoever can read it, a deal's only by the two sides.

During that time the buyer can release the payment, ask once for more time
to check, or raise a problem. Karwan reminds them a day before the time runs
out. If it ends with no release and no problem raised, that payment goes to
the seller. The final payment works the same way.

On deals opened from 8 Dec 2026, the end of the review does not pay by
itself. The seller's agent asks to be paid for them at once, and both sides
are told the date the money moves: 72 hours later. Until then the buyer can
pay or report a problem, and is reminded 12 hours before. The seller can also
ask from the deal page or the assistant, on the site or in Telegram.

On those deals, raising a problem can take a deposit from the wallet of the
side that raises it. The amount is fixed when the deal is paid in, and the
deal page and the assistant say it before the tap. It comes back unless the
problem is decided wholly against that side. On Arc Testnet it is 0 today. A deposit is the one
exception: it goes back to the buyer.

Once either side raises a problem, the payment stays held and each side has
72 hours to give their side of what happened. The deal page shows the problem as one card: who opened it, the date answers
close, and that Karwan decides, with the money held until then. Once answers
close it stops asking, and a side that did not answer shows as not answered.

A missed delivery date lets the buyer take back what is left, and the miss
lands on the seller's record. A cancel or extra time both sides agree to
carries no penalty. The fee is 1 percent of the deal, half from each side.

Deals already open on Karwan's earlier escrow finish under its rules: when
the review ends with no release, the seller claims the payment.

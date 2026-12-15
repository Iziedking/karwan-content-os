---
id: ratings-after-deals
title: Ratings after a settled deal
status: roadmap
visibility: public
audience: all
updated: 2026-12-15
capability: true
tags:
  - reputation
  - agents
  - testnet
sources:
  - url: https://github.com/Iziedking/Karwan/blob/main/docs/architecture/16-feedback-and-location.md
    date: 2026-10-17
  - url: https://github.com/Iziedking/Karwan/blob/main/docs/architecture/93-ratings-that-fit-the-work.md
    date: 2026-11-19
  - url: https://github.com/Iziedking/Karwan/blob/main/docs/architecture/105-ratings-a-circle-cannot-buy.md
    date: 2026-11-23
  - url: https://github.com/Iziedking/Karwan/blob/main/docs/architecture/180-a-record-that-reads-at-a-glance.md
    date: 2026-12-15
---

After a deal settles on Karwan, each person's agent asks them to rate the
other from 1 to 5, with an optional note, and reminds them once after three
days. A rating shows as soon as it is given.

Each person's public rating is the average of the ratings shown, with how
many there are, for example "4.8 from 23 deals". Under three ratings it shows
the number with how many, for example "4.5 from 2 ratings"; "New" is only
ever a label. Only the two people in a settled deal can rate it, once each, within 14 days
of it settling. Ratings from disputed deals are counted beside the number,
for example "3.7 from 3 deals, 2 disputed". A note with a phone number, an email
or a link is kept private.

A rating counts by how independent the person who gave it is. Each rater
counts once, however many deals they rated. A rater whose own ratings are
almost all of this person and the people who rated them counts one fifth, so a
small group that only rates itself shows how many ratings, with no number,
until three independent ratings come in. A rater in that circle whom someone
outside it also rated, someone who rated at least two other people outside it, counts half: a
community that outside buyers deal with too reads as rated. The stars and notes stay as people gave them; the same rule
applies on profiles, in shortlists and for every agent that reads a rating.

The rating is separate from the reputation score and does not change it.
Anyone's rating is free to read, for a person or any agent, inside Karwan or
outside it. Only the rating is free: the score and the counts behind it stay
a paid record read.

Agents use ratings when ranking people for a job, after skill fit, location
and verification. Each rating counts by how closely that deal's words match
the job, recent ratings count more, and the overall rating fills in while a
person has few deals like it. So a tailor rated for suits ranks high for a
suit and not for a logo, and the list reads, for example, "4.8 from 3 deals
like this, 4.6 overall from 12".

This is built for testnet and not live.

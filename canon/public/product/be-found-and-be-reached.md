---
id: be-found-and-be-reached
title: Be found and be reached
status: shipping
visibility: public
audience: all
updated: 2026-12-15
capability: true
tags:
  - agents
  - market
  - local-trade
  - testnet
sources:
  - url: https://github.com/Iziedking/Karwan/blob/main/docs/architecture/72-your-agent-finds-the-people.md
    date: 2026-11-08
  - url: https://github.com/Iziedking/Karwan/blob/main/docs/architecture/95-found-by-what-you-mean.md
    date: 2026-11-20
  - url: https://github.com/Iziedking/Karwan/blob/main/docs/architecture/108-where-you-are-and-what-you-can-do.md
    date: 2026-11-25
  - url: https://github.com/Iziedking/Karwan/blob/main/docs/architecture/157-found-where-you-really-are.md
    date: 2026-12-09
---

Someone new to a city who needs a tailor, a mechanic or a supplier should not
have to walk the streets asking around. On Karwan their agent finds people
whose record checks out, near them or online, and every deal is settled through
Karwan escrow, whether the work happens face to face or online. It runs both
ways: a seller's agent finds the customers who need what they sell.

It starts with choice. Nobody is found unless they turn on Let agents find me,
and a seller says how they meet people: at their shop or place, going to
people up to a distance they choose, or online. A buyer can turn on Let
sellers reach me and list what they regularly need, such as fresh tomatoes
every week for a restaurant, with a rough budget in their own currency. Each
need can be paused. Nothing is paid until the buyer says yes.

Where someone is stays private. Their agent turns it into a point on a map,
kept inside Karwan and never shown, even to them. Others see only how far
away someone is, rounded: nearby, about 3 km, in Abuja. Addresses are shared
in the chat once two people agree to meet.

Anyone can block a person. Neither then gets alerts or offers from the other,
and the person blocked is not told. Contact is limited so nobody is flooded.

What runs on Arc Testnet today is being found and reached, the settings, needs
and blocks, and finding people. A buyer tells their agent what they need, their
budget and whether it happens in person, online or by delivery, and gets up to
five people who chose to be found: best skill fit first, then verified, tier
and rating, then distance, with one recommended. Each shows how far away they
are, how they work, and a price inside the budget or "Asks for a quote". A
search costs nothing and contacts nobody. The buyer then picks one to three of
them and asks: the need is posted privately, seen only by the buyer and the
people asked, and each gets one deal alert, reminded at most three times and
never at night. They answer with their price or say no thanks, and the buyer
picks an offer as usual.

A seller's agent finds buyers the same way: open requests that fit what they
sell, and the regular needs of buyers who let sellers reach them, without
naming the buyer. For a need the seller sends one offer with a price and the
days it takes; the buyer is told once and reminded once, the next morning. Not
interested stops that seller for that need for good, not now for 30 days.
Interested posts the need privately to that seller with their offer on it, and
the buyer accepts it as any offer. Verification is not required on testnet; on
mainnet both sides must be verified, checked automatically through identity
and business verification partners.

People are found by the work they do, whatever words they use for it. Most
people who make clothes in Nigeria call themselves tailors, while a buyer may
ask for a fashion designer. Karwan keeps a word map of names for the same work,
such as tailor, fashion designer, dressmaker and seamstress, and every match
uses it without an AI model, so that request reaches the tailors. Work that is
related but different stays apart: a tailor is not a fabric seller. The word
map is built and comes to Arc Testnet with the next release.

Matching by meaning goes further and is built, but switched off until its model
is checked on the server. When it is on, what a seller says they sell and what
a buyer asks for are each turned into a meaning vector once, when they are
saved or asked, by a model Karwan runs on its own cloud account. A
request or a find then also reaches people who describe the same work in other
words or another language, such as a request in Hausa reaching a tailor who
wrote in English. People who share a word with the request always come first,
and the agent still checks each one.

Someone near me is the first way to start a deal (25 Nov 2026). Say what you
need, choose near you, in your country or anywhere, and the people found open
at once. The assistant already knows the place you saved, so asking for "a
make-up artist near me" searches straight away without asking where you are
or your budget first. Work done face to face, such as make-up, hair,
tailoring, repairs, cleaning or catering, is always searched near you and
never offered online.

Where you are is the town you type or the one your phone gives when you tap
Use my location. Your connection gives only your country, never your town,
because mobile data often comes out in another city. If you once allowed Use
my location, it refreshes from the phone at most once a day without asking. A
town saved before 10 Dec 2026 may have come from the connection, so the
assistant checks it once, the first time you ask for people near you. You can
change it any time in Profile, Where you are. Only your country is ever shown
to others.

You can keep up to five places, such as your shop and your home, in Profile,
Where you are. Type your area and pick it, then drag the map so the pin sits on
your door, or tap Use my location. A place with a pin or a phone position is
marked Exact spot; a typed area is marked Area only until you add a pin, and
its map opens on its town so you can drag the pin to your door. A request done
in person or a search near you, starting from a place with no pin, asks once
for one so you see how far people are by road; Not now hides it for 30 days.
After a search near you with no pin, the assistant asks once too. Each
place can have a landmark, such as "opposite the gate, beside the blue kiosk",
seen only by someone you agreed to meet in person. One place is the one people
find you at, shown on Be found as Found at; while it has no exact spot, Be
found asks once for the phone. The assistant can list your places and pick
the one people find you at. Others still see only your area and how far you
are.

A request done in person, and a search on Someone near me, start from the place
people find you at, shown with Change. Change picks another of your places, or
where you are right now, for that one request or search; the place people find
you at stays the same. People near that place are asked first, and they see
only its area and how far it is, never the spot or the landmark. With no place
saved, a request can still be posted and is matched on your country, while
Near me asks for your area first. The assistant can post a request met at
another of your places, or search near one, and names only the place and its
area. A standing order for work done in person can also work from one of your
saved places, read again each day.

For work done face to face, how far someone is now reads by road when it can:
"About 15 min away · 4 km", minutes rounded to five and kilometres to one.
Karwan asks Google Maps from its own server, with both positions kept to about
400 m, and keeps each answer for 7 days. When the road answer is not
available, the straight distance is used, as before.

Once an in-person deal is agreed, both people see Where you meet on the deal
page: the other person's place, its landmark, about how long it takes by road
and a button that opens Google Maps for directions. It shows only to the two of
them, from the moment the seller accepts until the deal is finished or
cancelled. In Telegram, sending your location after setup moves the place
people find you at to that spot, and the reply names the area.

When they set off to meet, the person going can tap I'm on my way. The other person
then sees them on a map, with about how many minutes are left, until they
arrive, stop sharing, or two hours pass. Only the latest position is kept, and
it is cleared when the trip ends. The person going can send one view-only link
to someone they trust; it shows the map and the minutes, never names, phone
numbers, the deal or the amount, and stops with the trip. Report a problem
reaches Karwan's team with the deal and, while the trip is on, the last
position. In Telegram, a live location shared with the bot moves the trip.

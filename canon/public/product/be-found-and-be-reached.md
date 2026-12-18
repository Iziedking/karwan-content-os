---
id: be-found-and-be-reached
title: Be found and be reached
status: shipping
visibility: public
audience: all
updated: 2026-12-18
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

Every seller can be found, with their town, until they turn Let agents find
me off on Privacy. A seller says how they meet people: at their shop or place, going to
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
five people who can be found: best skill fit first, then verified, tier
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
change it any time in Profile, Where I work. Only your country is ever shown
to others.

Where I work, in Profile, is one place: the one buyers near you find you at on
the map. Type your area and pick it, or tap Use my location, then drag the map
so the pin sits on your door, and Save. A place with a pin or a phone position
is marked Exact spot; a typed area is marked Area only, and its map opens on its
town so you can drag the pin to your door. Take me off the map removes it, and
buyers can still find you in your country. While it has no exact spot, Be found
asks once for the phone, and after a search near you with no pin the assistant
asks once too. The assistant can say where you work and set a new area; the pin
is put on the page, or in Telegram by sharing your location. Others see only
your area and how far you are, never your door. If you kept several places
before, the one people found you at became where you work.

Someone near me offers Around me, your country by name, and Everywhere. Around
me, and a request done in person, start from where you work; the assistant can
also search from where you are right now. With no place set, a request can
still be posted and is matched on your country, while Around me asks for your
phone or your area first.

A search for work done in person opens on a map of faces, each at a point kept
to about 400 m; a tap opens the person, and anyone without a point is listed
under the map. Ask Aman for the best fit says its price first, in your money,
paid from your spending budget: the assistant reads the record of each person
who has finished a deal, at most five, and nothing is paid if no record can be
read. A record read in the last 7 days is free again, and a read that fails is
not paid. The best fit is lifted on the map with why, how many records were
checked and the price, Start a deal with them, and See the other people. Asking
again on the same search costs nothing. Past your weekly limit the assistant
still picks, from the search alone, and says so. In Telegram the pick comes
with a pin on Telegram's own map at that rounded point, never a picture from
Google.

For work done face to face, how far someone is now reads by road when it can:
"About 15 min away · 4 km", minutes rounded to five and kilometres to one.
Karwan asks Google Maps from its own server, with both positions kept to about
400 m, and keeps each answer for 7 days. When the road answer is not
available, the straight distance is used, as before.

Once an in-person deal is agreed, both people see Where you meet on the deal
page: the other person's place, a landmark if one was saved before, about how long it takes by road
and a button that opens Google Maps for directions. It shows only to the two of
them, from the moment the seller accepts until the deal is finished or
cancelled. In Telegram, sending your location after setup moves where you work
to that spot, and the reply names the area.

When they set off to meet, the person going can tap I'm on my way. The other person
then sees them on a map, with about how many minutes are left, until they
arrive, stop sharing, or two hours pass. Only the latest position is kept, and
it is cleared when the trip ends. The person going can send one view-only link
to someone they trust; it shows the map and the minutes, never names, phone
numbers, the deal or the amount, and stops with the trip. Report a problem
reaches Karwan's team with the deal and, while the trip is on, the last
position. In Telegram, a live location shared with the bot moves the trip.

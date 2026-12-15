---
id: messages-by-tag
title: Message anyone by their Karwan tag
status: roadmap
visibility: public
audience: all
updated: 2026-12-09
capability: true
tags:
  - agents
  - chat
  - testnet
sources:
  - url: https://github.com/Iziedking/Karwan/blob/main/docs/architecture/16-feedback-and-location.md
    date: 2026-10-17
  - url: https://github.com/Iziedking/Karwan/blob/main/docs/architecture/145-buy-and-sell-marks-and-pages-that-fit-the-phone.md
    date: 2026-12-07
  - url: https://github.com/Iziedking/Karwan/blob/main/docs/architecture/156-notifications-and-messages-on-the-phone.md
    date: 2026-12-09
---

A person can ask their agent to message someone by Karwan tag before any
deal, for example "send @ada a message: do you make agbada?". Ada gets it in
her Karwan chat, with an alert on Telegram and by email, and sees the sender's
tag, country and tier. She answers with her agent's help.

A market listing, a request a seller is looking at, and a person's public
record page have a Message button, so a buyer can ask before agreeing. The
first message names the ad it is about, and the conversation links back to it.
A public record also has Ask them for an offer, which starts a protected
deal with that person.

When they agree, either agent starts the protected deal. Money never moves
from a message. A message with a phone number, an email or a link to another
site, sent before any deal between the two, carries a warning to keep payment in Karwan
escrow. So does any message, before a deal or in a deal's chat, that asks to
be paid outside Karwan, such as "send it to my account" or a bank account
number. It still goes through, both sides see the warning, and the Karwan team
is told. A Karwan link, to a deal, a payment link or a profile, keeps the
trade on Karwan and carries no warning, and every link in a message can be
tapped. Someone whose first messages to five people in a day all go
unanswered is paused from writing to anyone new for a day, and three messages
in a row with no answer wait for a reply. Only someone with a Karwan tag can
message, and a message with a link Karwan flags is not sent. Messages are kept
14 days.

Messages is one list: you can search it by name or tag, narrow it to
Unread, and see a green dot on a conversation with something new. Opening a
conversation reads it, whether or not you reply.
The round green button starts a new message from a Karwan tag. On a computer
the list stays beside the open conversation.

In a conversation your messages show in ink and the other person's on a
light card, and the round Send button is the one green control.

On a phone or tablet the bell’s count adds the people who wrote something
new, and its page opens with Messages; on a computer Messages is in the side
rail. Each conversation shows the person’s name and photo, the same in the
list and in the chat, and a notification read on one device is read on every
device. A new message shows a banner at the top of the page with Reply.

This is built for testnet and not live.

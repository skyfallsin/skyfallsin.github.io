---
layout: post
title: "Notes from the trenches integrating messengers into Jo: the Whatsapp edition"
date: 2026-12-15
published: true
description: "Every way to put a non-Muse agent inside Whatsapp as of Dec '26, and where each one dead-ends."
---

Notes from the trenches integrating messengers into [Jo](https://askjo.ai) as of Dec '26, the Whatsapp edition.

### Your agent acting as you on Whatsapp

Even though Whatsapp is your primary messenger, it's not really your messenger. It's Meta's app and they want consumers to use Muse as their agent.

If you really want a non-Muse agent to work as you inside Whatsapp -- agent reads your messages, writes back to others as you and inside groups, etc -- [wacli](https://github.com/steipete/wacli) (and its underlying library [whatsmeow](https://github.com/tulir/whatsmeow)) are the way to go. These pair as a linked device and speak the Whatsapp Web protocol.

Except, using these has a high probability of a ToS-driven WA ban for newer numbers and a medium-ish risk for older numbers (yes even your old number).

### Agent-with-a-new-phone-number

You can make a new phone number and give it to your agent. It's a separate identity. People can message it and you can add it to your groups, but it can't send as you or see what people send you.

Setting up a viable phone number without ponying up for a brand new line with a US carrier is annoying. WA's SMS verification blocks pure VOIP numbers, so you need a real carrier line or a workaround.

If you do wind up with one (using some discoverable but circuitous means), you can connect it to the same tools, but then this new WA account can get banned at any time and you have no recourse but to get a fresh number, see above.

### What if you just want your agent to read your messages?

You can ask it to read your raw sqlite databases off your desktop Whatsapp app. But now you have to get past Apple & MSFT's device-level filesystem blocks, easier now but will be massively harder in a year as they mitigate (or take advantage of) the worsening cyber attack surface.

### Whatsapp Business API

Instead of doing any of this, Meta suggests that the company behind your agent uses Whatsapp Business API. You'll get a two-way messaging line to "your agent on Whatsapp" but your agent still can't message others as you.

If you don't talk to your agent via that API for 24h, the company that runs that agent will need to pay Meta to send you a 'template', which is an attempt to create a new 24h session that Meta considers a paid outbound message, which also means it has to go through their approval channels.

OK whatever, except now they just updated their Business API policy to kick off general purpose AI messengers even if you do all of this. Instinct and Twin just got hit with this.

### The new "Agents" feature inside Whatsapp

Meta's blessed approach is the very new "Message your agent inside Whatsapp" feature.

Inside your Whatsapp app's Settings section, there's a new "Agents" tab. You can add your agent in there, and Meta gives you an API key just for your agent.

This is "your agent is another person you can talk to 1:1" and it has its own scoped permissions and requirements.

### Friction as a legal strategy

How does an Agent integrate into this new Whatsapp feature? In a roundabout way. When a user connects their agent inside WA all they can do is copy an API key out and send it to their agent. No it's not a prompt, it's a literal raw API key.

Your agent will have to go hunt down Whatsapp's help article on third-party agents on the web, which then says "Read the developer manual to get started" and links straight to a 28 page PDF.

I did read the long doc. On the technical side, this is a long-polling endpoint, you can't send voice notes natively (they show up as attachments). It's not end-to-end encrypted the way normal chats are. LLM streaming is not possible since you can't edit a message.

As a user, it's a stripped down version of the Whatsapp Business API just for you and your agent. Your agent cannot be added into a group chat as of now. It can't start the conversation either, you have to message it first. That agent cannot read messages others send to you.

### So what should a smaller shop like Jo do?

We can keep jumping through Meta's hoops just to give customers what they're asking for, an assistant that's as good as Muse but isn't Muse.

That's what we're doing. Getting AI in the hands of everyday folk is still wide open, and most people still don't have one they'd trust with their messages.

All the while, Muse gets prime placement on Insta and Whatsapp, and soon Messenger. It's a good product.

What we're not doing enough is complaining loudly. It's hard to see the point when Meta has a keen understanding of how slow regulators move in each country.

Regulators are helping Instinct stay up in Europe, Brazil and Turkey. The UK are moving surprisingly fast to investigate.

Meta's strategy may not hold up in court, but might not matter if they can use the couple of quarters before regulators catch up to just airdrop Muse into every country with the Uber playbook from early 2010s.

If we complain, Meta would open by sending regulators their 28-page pdf 🤣

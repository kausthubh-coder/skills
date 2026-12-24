---
name: cold-outreach
description: Write my cold emails and DMs to people I don't know yet (founders, builders, investors, anyone I want advice from or to work with). Use when I ask you to reach out to someone, draft an email or DM to a person, or work on my outreach list in ~/dev/outreach.
---

# Cold outreach

Minimal messages to one person at a time, the way I'd type them on my phone. I wrote and sent this one myself, and it's the model for every message, email too:

> yo, i am 19 and really want to work at [company]
>
> - made jaal an ai browser which runs at 300fps and 20% less memory
> - Critly design system for ai agents, 850+ downloads
>
> i think i can do a lot at [company], pls lmk.

For a job campaign in `~/dev/outreach`, use that repo's `write-messages` skill instead. Its rules win.

## What a message looks like

- **Lowercase, short lines, plain words.** Under 60 words for an email, less for a DM, and a follow-up under 35.
- **What I want, what I made, one ask.** Then stop. What I made is one or two bullets with real names and numbers. Never "I build AI agents": I don't like it. Check kausthubh.dev for what's live now.
- **Never bring up what they posted, wrote or made.** No praise ("that's insane", "is wild", "loved your"), no comment, no clever question about it, and no reply under a post. I hate lines like "how much of the shot list did Opus plan vs you?". They read as AI.
- **For advice, one plain line on why them**: the step they took that I want to take, as a fact ("you got your O-1 at 18, i want to do the same"). No reaction to it.
- **One ask**: a job, advice, or a 15-minute call. It's the only question in the message.
- **No stock phrases**: "quick bump", "in case this got buried", "would love to", "honest take", "hope this finds you well".
- **Subject line** says what I want, plainly: "i want to work at [company]".

Read it next to the one I wrote. If it sounds like someone else, rewrite it. Then run `unslop`, but keep my lowercase.

For an advice email to a fellow or founder (Thiel, Z Fellows, Emergent Ventures and similar), start from my template in `~/dev/outreach/drafts/_template-advice.md`. It's longer, about 120 words, because the story is the point. Only the name and the line about why them change.

Leave out: my university (never name NC State), the school email, attachments and videos, anything I haven't confirmed about them. If a fact about them is shaky (a name, a round, an age), drop it rather than guess.

## Pick the person and the channel

- Best fits are people one step ahead whose story matches mine: raised a pre-seed or did YC young, or got known young from open source. Same-school links and generic indie builders didn't work.
- Use the channel they're active on and invite: email if it's on their own site, otherwise X, Instagram or LinkedIn DM. LinkedIn connection notes max out at 300 characters.
- Never guess an email address. It has to come from their own page.

## Sending

I send everything myself; never send for me. Show each finished draft inline in the chat as plain text with the link to the person's profile, so I can copy it.

- Emails go from kausthubh2007@gmail.com. Two claude.ai Gmail connectors are attached: the one whose instructions say "Account label: personal" is that inbox; the other is my school account, never use it. Put the email in my personal inbox as a draft with that connector's `create_draft` and give me the draft link; I press Send. If only the school connector is there, give me a prefilled compose link instead: `https://mail.google.com/mail/?authuser=kausthubh2007@gmail.com&view=cm&fs=1&to=...&su=...&body=...`, URL-encoded.
- 3 to 5 messages a day, each one written for that person.
- One follow-up after about 5 days with no reply, one or two lines. Then stop.

## The list

`~/dev/outreach` holds everyone (see its `AGENTS.md`): `people/<slug>.json`, drafts in `drafts/<slug>.md`, and `python3 list.py` to print and update it. When I say I sent one, run `python3 list.py set <slug> status sent` and note the date and the follow-up date with `set <slug> notes`. Commit the change.

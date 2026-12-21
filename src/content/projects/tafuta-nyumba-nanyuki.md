---
title: Tafuta Nyumba Nanyuki
order: 2
tier: featured
category: Independent product
disciplines: [development, ai, cybersecurity, strategy]
status: In development
summary: A rental platform for a town where house-hunting happens in WhatsApp groups and through brokers, designed around trust and scam prevention.
role: Founder, product research, security and AI design, mobile development
stack: [Expo, React Native, TypeScript, PostgreSQL, Supabase, Claude API (planned), M-PESA Daraja (planned), USSD (planned)]
art: tafuta
links:
  live: null
  repo: null
confirm:
  - Permission to feature the project
  - Which documents and screens may be shown
---

## The problem

In Nanyuki, rental homes change hands through WhatsApp groups, Facebook posts, "To Let" signs on gates and brokers who charge just to show a door. National property sites carry almost no Nanyuki stock and almost nothing under KSh 15,000 a month, so the people who most need an affordable house are the least served online.

That informal market is also where rental scams thrive: fake "viewing fees", deposits sent for houses that don't exist, and listings copied from other people's photos.

## What I'm building

A Nanyuki-first platform where landlords list homes and tenants find them, with trust built into the structure rather than added as a badge. The project is **in development**. Some parts exist and others are designed but not yet built, and this page keeps the two apart.

**Built so far**

- The research: a survey of every platform listing Nanyuki rentals and where each one falls short.
- A full product requirements document covering 19 housing types, search, landlord tools, the tenant journey, accessibility and monetisation.
- A 38-table PostgreSQL schema, from counties, wards and estates down to listings, viewings, leases, payments, escrow and reports.
- An Expo and React Native app with home, search and listing screens running on sample data, bilingual Kiswahili and English interface text, and a rule-based search parser that understands queries like *"keja poa Likii chini ya 10k"* (a good house in Likii under 10k).

**Designed, not yet built**

- M-PESA payments through the Daraja API, with escrow for deposits.
- USSD access, so people on basic phones can search.
- Landlord verification and the scam-detection engine described below.

## Security as the product

Scam prevention is the core of this product, not a feature added later. I designed a rules engine that scores every listing when it's published, every time it's edited, and nightly. Each rule adds points, and a listing that scores 60 or more is hidden and sent for human review. Rules include:

- Price far below the estate median for the same housing type.
- Photos that match another account's listing (perceptual hashing).
- Requests for money before a viewing ("tuma deposit", "booking fee"), detected in English, Kiswahili and Sheng.
- A map pin far from the claimed estate.
- New accounts posting many listings across different estates.
- A phone or M-PESA number in the description that differs from the account's own.

Every rule that fires records its evidence, so a moderator can see *why* a listing was flagged instead of trusting a score. It's the same discipline I apply to analysis work: a verdict is only as good as the evidence behind it.

## AI design

Tafuta Nyumba is also where I work out how AI should and shouldn't be used in a product for Kenyan users. The rule: AI does the work people find hard, and code checks the AI. Like the scam engine, this layer is **designed, not yet built**, except for the search parser.

- **Language first, rules first.** The search parser that is built handles Sheng, Kiswahili and English with rules: instant, free to run, and it works on a weak connection. A language model is the planned fallback only when the rules find nothing, and it returns structured filters that are shown back to the user as removable chips, so nobody has to trust a hidden interpretation.
- **Listing descriptions.** A landlord answers ten short questions and a fast Claude model drafts the description.
- **Output checks in code, not in the prompt.** Every draft is rejected if it contains a number the landlord didn't give, so the model can't invent a price or a phone number. A discrimination filter runs next, and the landlord must confirm the text is true before it's published.
- **Moderator summaries.** For a flagged listing, a larger model summarises the evidence for a human moderator. The model explains; a person decides.
- **Data the model never sees.** ID numbers and ID photos are never sent to an AI service.

## What's next

Connecting the app to the live database, building landlord verification, and a closed test with a small group of Nanyuki landlords before any payment features go live.

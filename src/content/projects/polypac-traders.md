---
title: PolyPac Traders
order: 1
tier: featured
category: Client work
disciplines: [development, strategy, cybersecurity]
status: Website and field tool delivered
summary: A website for a Nanyuki waste and packaging business, and the mobile tool its team uses on site to issue waste-collection receipts.
role: Analysis, design, development and deployment
stack: [React, Vite, Node.js, Express, PDFKit, Vanilla JS PWA, Service Worker, EmailJS]
art: polypac
links:
  live: null
  repo: null
confirm:
  - Live website URL
  - What the business does, in its own words
  - Whether the field tool is in daily use
  - Permission to name the business
---

## The problem

PolyPac collects waste from client sites around Nanyuki. Every collection needs a receipt: who the client is, what was collected, how many trips, the weight, the vehicle and the driver. The receipt goes to both the client and PolyPac's records.

Done on paper, receipts get lost, totals are miscalculated, and copies are hard to send at the end of a collection run. The team works on farms and industrial sites, often with weak mobile signal.

## What I built

Two pieces of one engagement: a public website that presents the business, and an operations tool for the people doing the collecting.

The field tool went through two versions.

**Version 1** was a React and Vite front end with a Node.js and Express backend. The form posts the collection details to an API, the server builds a branded PDF receipt with PDFKit, and the receipt is emailed to the client and to PolyPac.

**Version 2** removed the server altogether. I rebuilt the tool as a lighter, installable progressive web app in plain JavaScript:

- **Trips first.** Staff enter the number of trips and the quantity is calculated from a fixed load per trip and locked, so the receipt can't carry a hand-typed total that doesn't match.
- **Letterhead PDF.** The receipt is generated in the browser on the company letterhead and downloaded immediately.
- **Email delivery.** When configured, the PDF is sent to the client and to PolyPac through EmailJS. If email isn't available, the PDF still downloads and the user is told.
- **Terms acceptance.** A required checkbox records that the client accepts the terms before a receipt is issued.
- **Offline.** A service worker and web app manifest make the tool installable and let it open without a connection.

## Design decisions

The users are drivers and site staff, not office workers. That shaped everything: large inputs, a single short form, as few typed fields as possible, and figures calculated rather than entered. Version 2 exists because a server is one more thing that can fail, cost money or be misconfigured for a small business. Moving to a client-side PWA made the tool cheaper to run and usable in places with poor signal.

## Security considerations

- **Version 1** kept its email credentials on the server, read from environment variables, never in the front end.
- **Version 2** relies on EmailJS, where the public key is designed to be visible. The trade-off is that anyone with the key can send through the template, so the template should restrict recipients and EmailJS rate limits should stay on.
- **A finding against my own work.** Reviewing my public repositories, I found that the code carried a real company email address, a staff member's name, a vehicle registration and a client site address as default values, and that an old commit contained a phone number. None of these is a credential, but they are personal and operational details that don't belong in a public repository. I made the repositories private, rewrote their history so none of those values appears in any commit, and prepared a version of each app that reads them from configuration instead.
- **A dependency mismatch.** Version 1's server imports the SendGrid library while its package manifest lists Nodemailer, so a clean install would fail at start-up. The fix is part of the same clean-up.

## What I'd change next

The field tool's layout overflows on narrow phones (around 420 px wide) and its logo path is broken in the current build, so those are the first fixes. After that: server-side validation and an audit log of issued receipts with sequential numbers, so receipts can't be duplicated or disputed, plus a small dashboard so the office can see collections without searching email.

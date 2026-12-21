---
title: Static File Intelligence
order: 4
tier: featured
category: Security research
disciplines: [cybersecurity, development]
status: Working tool, tested
summary: A Python static malware-analysis tool that inspects a suspicious file without running it, combining hashes, file identification, strings, PE headers and YARA rules into JSON and readable reports.
role: Design, implementation, rule writing and testing
stack: [Python 3, pefile, yara-python, pytest, JSON]
art: sfi
links:
  live: null
  repo: https://github.com/IvyKanana/static-file-intelligence
confirm: []
---

## The question it answers

When an unknown file turns up (an email attachment, a download, a file left on a shared machine), the first question is: *what is this, and should I be worried?* Static analysis answers as much of that as possible **without ever running the file**. That's the right first step, because executing a sample is exactly what an attacker wants.

## What it does

Point it at a file and it produces a structured report:

- **Hashes.** MD5, SHA-1 and SHA-256, so the file can be looked up in threat-intelligence sources and referred to unambiguously.
- **File identification.** The type is detected from the file's own magic bytes rather than its extension, so a `.pdf` that's actually a Windows executable is caught.
- **Entropy.** The overall Shannon entropy, plus per-section entropy for executables. High entropy suggests packing or encryption, a common way to hide a payload.
- **String extraction.** Printable ASCII and UTF-16 strings, then classified into indicators: URLs, IP addresses, email addresses, Windows registry paths and suspicious API names such as process-injection calls.
- **PE header inspection.** For Windows executables: machine type, compile timestamp, entry point, sections with their permissions and entropy, and imported DLLs and functions. Writable *and* executable sections are flagged.
- **YARA rules.** An included rule set covers common traits (embedded executables, packers, injection imports, downloader patterns), and you can bring your own rules.
- **Verdict and reasons.** A weighted score with every contributing reason listed, so the analyst can see exactly why a file was rated the way it was.

Output is JSON for tooling and a Markdown report for people.

## Safety by design

- The tool opens files read-only and never executes, imports or decompresses them in a way that could run code.
- The tests use **harmless fixtures**: small files generated during the tests that only *look* suspicious, such as a minimal PE header built byte by byte, high-entropy random data, and text with planted indicators. The repository contains no real malware.
- YARA and pefile are optional. Without them the tool still runs, with those checks marked "skipped" rather than silently passing.

## Limitations and false positives

Being honest about these is part of the analysis:

- **Packed doesn't mean malicious.** Installers and legitimate software are often compressed, so high entropy alone is reported, not convicted.
- **Strings can lie.** Malware can encrypt its strings, and harmless software routinely contains URLs and API names. Indicators are leads, not proof.
- **Static analysis has a ceiling.** It cannot see what a file does at runtime. Behaviour still needs a properly isolated sandbox, which is deliberately out of scope.
- **Rules are only as good as their authors.** The bundled YARA rules are intentionally broad, so expect some false positives on developer tools and installers.

## What I learned

Analysis is a chain of evidence. The interesting design work wasn't extracting data, which libraries handle. It was deciding how much weight each signal deserves, and presenting the result so a reader can disagree with the verdict using the same evidence.

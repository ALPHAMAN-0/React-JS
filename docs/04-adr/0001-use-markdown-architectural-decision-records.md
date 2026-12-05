---
status: accepted
date: 2026-12-06
decision-makers: project maintainers
---

# Use Markdown Architectural Decision Records

## Context and Problem Statement

The practice projects and the full-stack exercise in this repository make technical choices, such as the framework of each folder and the backend stack. Those choices are visible only in manifests and config files. The root `ARCHITECTURE.md` is a short note on the layout, with no record of why. Later changes need a place to explain their reasons. How should decisions be recorded so they stay next to the code and are easy to review?

## Decision Drivers

* Records must live in the repository, next to the code they describe.
* Each record needs a number, a status and a date, so it can be linked.
* A record must show the options that were considered, not only the result.

## Considered Options

* MADR (Markdown Architectural Decision Records) in `docs/04-adr/`
* Nygard-style ADRs
* A wiki page outside the repository
* No written records

## Decision Outcome

Chosen option: "MADR in `docs/04-adr/`", because it is plain Markdown that lives in the repository, is reviewed with the code, and has a known structure that records options and trade-offs, not only the result.

### Consequences

* Good, because every significant decision has a dated, reviewable record.
* Good, because new contributors can read why the design is the way it is.
* Bad, because each significant change needs a short extra document.

### Confirmation

A change that changes the architecture is in the same commit (or pull request) as the code change, and it adds a new ADR when a decision changes. The [ADR index](README.md) lists every record. The checker in the documentation skill fails when an ADR lacks the required MADR headings.

## Pros and Cons of the Options

### MADR in `docs/04-adr/`

* Good, because the format is the same for every record and is easy to scan.
* Good, because `template.md` gives a blank record to copy.
* Bad, because the format is longer than a short Nygard record.

### Nygard-style ADRs

* Good, because the format is short: context, decision, consequences.
* Bad, because the format has no slot for the options that were not chosen (inferred).

### A wiki page outside the repository

* Good, because it is easy to edit in a browser.
* Bad, because it is not versioned with the code, and it can drift from it (inferred).

### No written records

* Good, because it needs no extra work.
* Bad, because the reasons behind the design are lost. The repository shows only the result (inferred).

## More Information

This record replaces the 2026-12-05 Nygard-format record `0001-record-architecture-decisions.md`. The first record in this folder was written on 2026-12-05 in commit `8f7c855d`. The MADR format was adopted on 2026-12-06. The records 0002 to 0006 were backfilled from the code. See the [ADR index](README.md). MADR: https://adr.github.io/madr/

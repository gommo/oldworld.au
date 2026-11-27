# CLAUDE.md

Governance and organisation docs for Australian Warhammer: The Old World: ranked seasons, Masters (standard and Battle March), the WTC National Team, the committee, and a future incorporated association. Will become a public GitHub repo and later a small website.

## Layout

- `docs/` is public. Anonymise anything that comes from a private message: describe the issue and the region, not the person.
- `meetings/` is public: agendas and minutes. Record decisions, not who said what, unless the person agreed.
- `private/` is gitignored and never published.
  - `private/inbox/` is where Colin dumps raw thoughts, screenshots and messages from people.
  - `private/contacts/contacts.db` is the SQLite contacts DB (people, tags, events, participation, outreach). See its README. Never bulk-copy user emails out of OWR; contact details come from Colin or from the people themselves.
  - `private/reference/` holds other countries' docs (for example the UK charter).

## Inbox triage

When Colin drops something in (a pasted message, screenshot or note):

1. Save it as `private/inbox/YYYY-MM-DD-<source>-<topic>.md`, with the raw text plus a short summary.
2. Pull out the substance:
   - an issue or proposal goes into `docs/open-questions.md` (anonymised, with the date raised)
   - a person goes into the contacts DB (`private/contacts/contacts.db`): add them to `people`, tag them, and log any message in `outreach`
   - an agenda-worthy item goes into the next meeting's `agenda.md`
3. When it's fully actioned, move it to `private/inbox/processed/`.

## References

Every external doc or example (other countries' charters, model rules, reports) goes in `docs/references.md`. Public links go there directly. Anything shared privately is listed there by name only. Its URL and a local copy go in `private/reference/`, with a row in `private/reference/README.md`.

## OWR data

AU live data is available through the `postgres-owr` MCP (read-only). The AU region code is `AU`. Seasons are in `seasons` (`scoring_parameters` jsonb), events are in `seasons_tournaments`, and states are in `addresses.short_state`. Dates are stored in UTC, so convert to Australian time before writing them down.

## Writing rules

- Australian English (organise, programme, licence as a noun).
- No em dashes anywhere. Use colons, commas, full stops or brackets.
- Plain language. These docs are for players and TOs, not lawyers, except `constitution.md`, which has to follow the state model rules.
- Mark unagreed content as `DRAFT` or `TODO`. Never present a proposal as agreed policy.

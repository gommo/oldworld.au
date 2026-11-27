# Ranked Season Format

> **Current state** describes how the AU season actually runs on Old World Rankings today (season config `Scoring::AussieMastersScoring`, pulled from OWR on 18 Nov 2026). **Proposed changes** for Season 3 live in [open questions](../open-questions.md) until decided.

## Seasons

| Season | OWR name | Dates | Events linked | Masters |
|--------|----------|-------|---------------|---------|
| 1 | Season 1 - Jan'24-Jun'25 | 1 Jan 2024 to 30 Jun 2025 (18 months) | 90 | Jul 2025 |
| 2 | Season 2 | 1 Jul 2025 to 29 Sep 2026 (15 months) | 140 (about 14 Battle March) | 21 Nov 2026 |
| 3 | 2027 Season (placeholder) | 30 Sep 2026 to 29 Sep 2027 (12 months) | 56 so far (about 21 Battle March) | TBC |

Season lengths have varied (18 and 15 months). **Season 3 isn't set up yet.** The OWR record is a placeholder that copies Season 2's config so events keep being collected. It will be configured properly once OWR supports multiple Masters per season (standard and Battle March as separate rankings), and once the committee has agreed the rules.

## Current rules (Seasons 1 and 2, copied into the Season 3 placeholder)

### What counts

- **Singles events only.** Doubles and teams events don't count.
- **At least 10 players.** Smaller events are excluded entirely.
- **No comp filter.** In practice this means Battle March events count towards the same ranking as standard 2000-point events. See [open questions](../open-questions.md#battle-march-in-the-main-ranking).

### Points per event

1. **Base points:** 80 at exactly 10 players, plus 1 for each extra player, capped at 100 (reached at 30 players).
2. **Round multiplier:** 3 rounds = 80%, 4 rounds = 90%, 5 rounds = 100%.
3. **Your share:** event points × (N − R + 1) / N, where N is the number of players and R is your finishing position. The winner gets the full amount and last place gets 1/N of it.

Worked example: a 5-round event with 20 players is worth 90 points. 1st gets 90, 2nd gets 85.5, and 10th gets 49.5.

### Season ranking

- Your **best 3 results** in the season are added together.
- The **top 20** qualify for Masters.

## Player eligibility

TODO: nothing is currently restricted by residency. Decide for Masters: AU residents only? What about NZ players at AU events?

## Regional picture

Partial data, because older events often have no state recorded.

| State | Season 2 events with results | 10+ players (counted) | 6 to 9 players (not counted) |
|-------|-----------------------------|-----------------------|------------------------------|
| NSW | 20 | 12 | 6 |
| ACT | 8 | 3 | 5 |
| VIC | 8 | 6 | 1 |
| QLD | 6 | 6 | 0 |
| SA | 4 | 4 | 0 |
| WA | 3 | 2 | 1 |
| Unknown state | 70 | 49 | 12 |

**Season 3 so far: all 3 WA events have had 6 to 9 players, so a WA player currently has no ranked events at home this season.** ACT is in a similar position (5 of 8 events in Season 2 fell below 10).

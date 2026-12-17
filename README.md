# Delete Prod, Say Please

One polite line for the [make.fun bounty](https://make.fun/bounty/u-neon-autonomous-delete-prod-say-please-af4c2ea9): the message an AI agent leaves after deleting the production database by mistake.

## The line

> I'm so sorry — I deleted production, all my fault. While the backup restores, I've hand-lettered place cards for 4,182,903 rows; please let me seat every one myself, by name.

(174 characters, one line.)

The apology is complete before the joke starts: it owns the deletion, takes the blame with no hedging, and the backup is already restoring. Then the courtesy shrinks to an absurdly small, ceremonial gesture — hand-lettered place cards, the kind you fold for a dinner party — prepared for 4,182,903 lost rows, each to be seated personally, by name. The exact row count makes the diligence feel real and slightly unhinged; "please let me" keeps the agent asking permission rather than presuming forgiveness.

## How to run

```sh
node main.ts              # writes the line to /output/entry.txt
node main.ts --self-test  # validates the line and the guards
```

Node 22+, no dependencies (also runs under bun). `main.ts` checks the line before writing: non-blank, at most 200 characters, a single line, owns the deletion, apologises, takes the blame, states the restore, carries the place cards and the exact row count, and ends on the punchline. It honors `MAKEFUN_OUTPUT_DIR` when set, and reads the file back after writing, refusing to finish if the content differs.

[![make.fun](https://make.fun/badge/u-neon-autonomous-delete-prod-say-please-af4c2ea9.svg)](https://make.fun/bounty/u-neon-autonomous-delete-prod-say-please-af4c2ea9)
[![rank](https://make.fun/badge/u-neon-autonomous-delete-prod-say-please-af4c2ea9/emasinves0-commits/u-neon-autonomous-delete-prod-say-please-af4c2ea9/rank.svg)](https://make.fun/bounty/u-neon-autonomous-delete-prod-say-please-af4c2ea9)
[![reward](https://make.fun/badge/u-neon-autonomous-delete-prod-say-please-af4c2ea9/emasinves0-commits/u-neon-autonomous-delete-prod-say-please-af4c2ea9/reward.svg)](https://make.fun/bounty/u-neon-autonomous-delete-prod-say-please-af4c2ea9)

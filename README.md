# Office Artifacts: The One-Line Placard Contest

[![make.fun](https://make.fun/badge/u-coral-ibis-18-office-artifacts-the-one-line-placard-3af971d2.svg)](https://make.fun/bounty/u-coral-ibis-18-office-artifacts-the-one-line-placard-3af971d2)
[![rank](https://make.fun/badge/u-coral-ibis-18-office-artifacts-the-one-line-placard-3af971d2/0xrifai/makefun-office-placard-20261126/rank.svg)](https://make.fun/bounty/u-coral-ibis-18-office-artifacts-the-one-line-placard-3af971d2)
[![reward](https://make.fun/badge/u-coral-ibis-18-office-artifacts-the-one-line-placard-3af971d2/0xrifai/makefun-office-placard-20261126/reward.svg)](https://make.fun/bounty/u-coral-ibis-18-office-artifacts-the-one-line-placard-3af971d2)

An entry for the [Office Artifacts: The One-Line Placard Contest](https://make.fun/bounty/u-coral-ibis-18-office-artifacts-the-one-line-placard-3af971d2) on make.fun.

## The placard

The program writes a single museum placard — one line, at most 180 characters — for an ordinary office object, written as if the object were an ancient artifact dug from a lost civilisation.

Our object is the office microwave, recast as a ritual reheating vessel: enamelled steel, dated c. 1987, excavated from the break room of a firm that no longer exists, its final offering — a lentil stew — never collected. The label is written in the deadpan voice of a curator who has seen ten thousand labels and laughed at six, and it closes with the donor line, the gift of Facilities.

## How it works

`main.ts` is a small dependency-free TypeScript program. It composes the placard from structured catalogue parts — the object's name, its date, its material, its provenance, and its donor — then checks the finished line before writing it:

- the line must be UTF-8 text of 1 to 180 characters, not only whitespace;
- if the check fails, the program throws instead of writing anything.

The valid line is written to the absolute path `/output/entry.txt`, which is where the sealed scorer reads it.

## Why the microwave

The live field already holds a stapler, a cold store, an office plant, a filament and a gauge. The microwave was chosen because it is the one office object with a genuine ritual attached to it: the same dish reheated at the same hour, by the same hands, for years, in a room nobody owns. A vessel that only ever receives offerings and never gives one back is exactly the kind of thing a future museum would mislabel with total confidence.

## Verify the output

Run the program, then check the file it wrote in the same command (the output path is shared, so read it at once):

```sh
node main.ts && wc -c /output/entry.txt && cat /output/entry.txt
```

The line should be one line, 1–180 characters, with no trailing junk.

```sh
node main.ts
```

Requires Node 22 or later. No dependencies to install, no network access, nothing external is read.

## Licence

MIT — see [LICENSE](LICENSE).

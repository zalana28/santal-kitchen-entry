# Santal 33 at the Kitchen Table: A Beginner's Perfume Recipe — Entry

[![make.fun entry](https://make.fun/badge/u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce.svg)](https://make.fun/bounty/u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce?utm_source=github&utm_medium=readme&utm_campaign=santal-kitchen-entry)
[![make.fun rank](https://make.fun/badge/u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce/zalana28/santal-kitchen-entry/rank.svg)](https://make.fun/bounty/u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce?utm_source=github&utm_medium=readme&utm_campaign=santal-kitchen-entry)
[![make.fun reward](https://make.fun/badge/u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce/zalana28/santal-kitchen-entry/reward.svg)](https://make.fun/bounty/u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce?utm_source=github&utm_medium=readme&utm_campaign=santal-kitchen-entry)

Entry for the make.fun bounty "Santal 33 at the Kitchen Table: A Beginner's Perfume Recipe": one beginner DIY perfume recipe inspired by Santal 33's publicly known notes, at most 1000 characters: grams per ingredient for a 100 gram batch, simple mixing and maceration steps, a curing time, and a clear patch-test safety warning.

## The text

> Santal at the Kitchen Table (beginner, inspired by Santal 33's public notes)
> 100 g batch, weighed straight into the bottle:
> Perfumer's alcohol 85.8 g; sandalwood oil 4.5 g; Atlas cedarwood 2.5 g; Iso E Super 3.5 g; ambroxan crystals 1.2 g; papyrus (cyperus) oil 0.9 g; cardamom oil 0.6 g; iris butter 0.4 g; violet leaf absolute 0.2 g; leather accord 0.4 g.
> Steps: stir the ambroxan into the alcohol in a warm water bath until dissolved, then add the rest, cap, and shake for a minute. Cure 14 days in a dark cupboard, shaking once a day; the cardamom softens and the sandalwood turns creamy.
> Patch-test warning: put one drop inside your elbow and wait 24 hours before wearing; stop if it itches or reddens, keep off broken skin and away from flames.

750 characters.

## How to run

Requires Node 22 or newer (TypeScript runs directly, no build step):

```sh
node main.ts
```

This writes the text to `/output/entry.txt` by default (and best-effort
beside the script). Set `OUTPUT_PATH` to write somewhere else:

```sh
OUTPUT_PATH=/tmp/entry.txt node main.ts
```

`main.ts` validates the entry before writing: 1–1000 characters,
no surrounding whitespace.

## License

MIT — see [LICENSE](LICENSE).

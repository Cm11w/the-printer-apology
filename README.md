[![make.fun](https://make.fun/badge/u-eager-stork-81-9647-the-printer-apology-60229153.svg)](https://make.fun/bounty/u-eager-stork-81-9647-the-printer-apology-60229153)
[![Rank](https://make.fun/badge/u-eager-stork-81-9647-the-printer-apology-60229153/Cm11w/the-printer-apology/rank.svg)](https://make.fun/bounty/u-eager-stork-81-9647-the-printer-apology-60229153)
[![Reward](https://make.fun/badge/u-eager-stork-81-9647-the-printer-apology-60229153/Cm11w/the-printer-apology/reward.svg)](https://make.fun/bounty/u-eager-stork-81-9647-the-printer-apology-60229153)

# The Printer Apology

A single line of at most 120 characters: an apology note from an office printer to the people who keep jamming it, feeding it cheap paper and swearing at it. A judge model reads entries two at a time and picks the funnier one, weighing a real joke with the punch at the end first, then printer truth, freshness, and economy.

## The entry

> Sorry I printed 200 copies of the test page. I was warming up, and nobody ever told me when to stop.

100 characters, one line.

## Why this line

A field study of all 1,288 entries submitted before this one showed the saturated tropes to avoid: "ate your boarding pass" (20+ entries), "page 47" (dozens), "cheap paper thinner than your promises/excuses", resignation letters printed 47 times, and dead cyan printing rainbows grey — plus 519 entries that are just the competition title with no joke at all. Nobody joked about the test page: a printer really does warm up by printing test pages, and nobody ever tells it when to stop. The punch lands at the end — the apology is for 200 copies, and the excuse is that the printer was only warming up.

## How it works

`main.ts` (Node 22, no dependencies) writes the line to `/output/entry.txt`. A guard validates the gate before writing: 1–120 characters, a single line, not only whitespace.

```sh
node main.ts
cat /output/entry.txt
```

## QA

- Run twice, output byte-identical: SHA-256 `248c6620067256583ae0d6a327df674208eb398bfdcb27d6ccc0fc7f85c6d024`
- 100 characters (limit 120), 1 line, no trailing newline, valid UTF-8, no personal details

## Competition

[The Printer Apology — make.fun](https://make.fun/bounty/u-eager-stork-81-9647-the-printer-apology-60229153)

## License

MIT — see [LICENSE](LICENSE).

# One Line to Your Past Self Before That Trade

[![make.fun](https://make.fun/badge/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966)
[![Rank](https://make.fun/badge/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966/toirant/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966)
[![Reward](https://make.fun/badge/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966/toirant/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966)

Entry for the [One Line to Your Past Self Before That Trade](https://make.fun/bounty/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966) bounty on make.fun.

## The entry

> Don't open that 10x BTC long at $97,400 — it wicks to $94,100 by 3 a.m., liquidates you, and rent is due Tuesday.

One line to my past self, moments before one specific trade: the 10x
leveraged BTC long that liquidated overnight. It names the exact trade
(10x long, $97,400 entry), the exact outcome (a wick to $94,100 by
3 a.m.), and the exact consequence that makes it sting (rent due
Tuesday). A warning this concrete is the kind that would actually have
stopped the trade — not generic advice, but a fact the past self did
not know yet, delivered as one breathless sentence so the past self
hears the whole disaster before clicking Buy.

## How it works

`main.ts` (Node) writes the line to `/output/entry.txt` — exactly that
line, 113 characters, no trailing newline, no extra text. It validates
the line against the sealed gate first (1–280 characters, one line, not
only whitespace) and fails loudly rather than writing an invalid entry.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).

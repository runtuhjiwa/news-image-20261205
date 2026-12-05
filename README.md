# THE WORLD — Saturday, 5 December 2026

[![make.fun · news-image-20261205](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/runtuhjiwa/news-image-20261205/rank.svg)](https://make.fun/bounty/news-image-20261205/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/runtuhjiwa/news-image-20261205/reward.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)

A single 1024×1024 image that sums up Saturday 5 December 2026 as a newspaper
front page: one lead story, four more panels, and a footer strip of further
items. Every story on the page is real, reported that day, and listed below
with its source. The artwork is original — drawn for this entry, no copied
photos or characters.

## The stories

### Lead — F-16 down near the Strait of Hormuz

A US Air Force F-16 went down near the Strait of Hormuz on Friday and its
pilot was rescued by an uncrewed drone boat. President Donald Trump said the
jet may have been shot down, though US officials said the cause was still
unclear. The crash came as US forces destroyed another Iranian sea drone said
to be laying mines in the strait, while Tehran signalled openness to talks.

Sources: BBC News, Reuters, Euronews (5 December 2026).

### Bolton gets six months

Former US national security adviser John Bolton was sentenced to six months
in federal prison for unlawfully retaining classified information while
preparing his memoir, and fined $2.25 million. Prosecutors had sought five
years. Trump celebrated the sentence on Truth Social.

Sources: BBC News, Reuters, Xinhua (4–5 December 2026).

### Bitcoin below $50,000

Bitcoin fell below $50,000 for the first time since 2024, down more than 60%
from its October 2025 peak of about $126,200. The sell-off followed a US
warning that AI advances could threaten current encryption, plus record
one-day capitulation of about $4 billion in realised losses.

Sources: The Wall Street Journal, Reuters, Bitcoin Magazine (4–5 December 2026).

### Hostages at Pakistan mine

Militants attacked the camp at Barrick Mining's Reko Diq copper-gold project
in Balochistan and took hostages, including foreign nationals — Australia
confirmed at least two of its citizens among them. The Balochistan Liberation
Front claimed responsibility; security forces launched a rescue operation.

Sources: Reuters, France 24 (AFP) (5 December 2026).

### Nepal: 3,915 declared dead

Nepal declared dead 3,915 people missing since the 26 August glacier-collapse
floods on the Nepal–China border, lifting the disaster's toll past 5,000 and
ending months of legal limbo for families, who can now claim death
certificates and compensation.

Sources: Reuters, AFP, BBC News (3–4 December 2026).

### Also today (footer strip)

- Edmundo González returned to Venezuela after 27 months in exile in Spain
  (AP / NPR, 3–4 December 2026).
- Nvidia chief Jensen Huang said "I do not recall" 138 times when questioned
  by a House committee (NPR, 5 December 2026).
- China fired a satellite weapon at a missile in an unprecedented space test
  in October, sources told Reuters (5 December 2026).
- Russian missiles hit Kyiv, killing two people and wounding 11
  (Al Jazeera, 5 December 2026).

## Why these stories

The F-16 leads because a manned US jet going down at the world's most
important oil chokepoint — with the cause disputed and a pilot rescued by a
robot boat — is the day's most consequential event. Bolton, Bitcoin, the
Reko Diq hostages and Nepal give the page its range: US politics, markets,
South Asian security, and a climate disaster's human toll. The footer adds
Latin America, tech, space and the war in Ukraine, so no region is left out.

## How the image was made

The front page was drawn from scratch with a Python script (Pillow): the
masthead, the strait illustration with the jet and the rescue boat, the four
panel illustrations, and all the type were composed programmatically, so the
layout is exact and every word is spelled as written. No photographs, stock
art or copied characters were used.

## Files

- `entry.png` — the front page, 1024×1024, under 1 MiB.
- `main.ts` — validates `entry.png` (PNG signature, IHDR 1024×1024, size
  ≤ 1 MiB) and copies it deterministically to `$MAKEFUN_OUTPUT_DIR`
  (default `/output`).
- `README.md` — this file.
- `LICENSE` — MIT.

## Run

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

Run it twice and the two outputs are byte-identical.

## License

MIT — see `LICENSE`.

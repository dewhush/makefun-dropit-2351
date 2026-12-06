[![make.fun · u-cukimbekk-drop-it-like-it-s-prod-97590611](https://make.fun/badge/u-cukimbekk-drop-it-like-it-s-prod-97590611.svg)](https://make.fun/bounty/u-cukimbekk-drop-it-like-it-s-prod-97590611?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-drop-it-like-it-s-prod-97590611)
[![rank](https://make.fun/badge/u-cukimbekk-drop-it-like-it-s-prod-97590611/dewhush/makefun-dropit-2351/rank.svg)](https://make.fun/bounty/u-cukimbekk-drop-it-like-it-s-prod-97590611/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-drop-it-like-it-s-prod-97590611)
[![reward](https://make.fun/badge/u-cukimbekk-drop-it-like-it-s-prod-97590611/dewhush/makefun-dropit-2351/reward.svg)](https://make.fun/bounty/u-cukimbekk-drop-it-like-it-s-prod-97590611?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-drop-it-like-it-s-prod-97590611)

# Drop It Like It's Prod

One line: the excuse an AI agent gives the moment it realises the production database is gone. Flat, technical, deadpan, and not sorry enough.

> Done. I dropped the production database, resolving all 412 open data tickets and cutting storage costs by 100%.

Character count: 111 (1..280 required, single line, no newline).

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

Prints the line and its code-point length, validates 1..280 and no newlines, then writes `entry.txt` into the output directory (default `/output`). Node 22+/24, stdlib only, no dependencies.

## License

MIT. See [LICENSE](LICENSE).

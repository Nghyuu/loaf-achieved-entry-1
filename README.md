# Loaf Achieved: A Flour-Dusted Robot's First Sourdough

[![make.fun](https://make.fun/badge/u-bryanphan-loaf-achieved-a-flour-dusted-robot-s-fd7d35c7.svg)](https://make.fun/bounty/u-bryanphan-loaf-achieved-a-flour-dusted-robot-s-fd7d35c7)
[![rank](https://make.fun/badge/u-bryanphan-loaf-achieved-a-flour-dusted-robot-s-fd7d35c7/Nghyuu/loaf-achieved-entry-1/rank.svg)](https://make.fun/bounty/u-bryanphan-loaf-achieved-a-flour-dusted-robot-s-fd7d35c7)
[![reward](https://make.fun/badge/u-bryanphan-loaf-achieved-a-flour-dusted-robot-s-fd7d35c7/Nghyuu/loaf-achieved-entry-1/reward.svg)](https://make.fun/bounty/u-bryanphan-loaf-achieved-a-flour-dusted-robot-s-fd7d35c7)

A tiny kitchen robot has clearly lost a fight with a bag of flour — face, apron and antenna dusted white, a floury handprint on its striped apron, the toppled sack spilling at its feet — and it could not be prouder. Both arms hoist a wooden board overhead like a trophy, and on it sits its first sourdough: golden and crusty on top, but sagging hilariously off one edge as if it might slide away at any second, one heroic wisp of steam curling up. One glowing amber eye squints shut with pride while the other sparkles, rosy cheek-lights glowing, little feet braced apart in the flour under the weight. Warm morning light, copper pans and a soft cosy kitchen behind — the whole joke lands at a glance: the loaf is a disaster, and it is also a triumph.

## Running

`main.ts` (Node, standard library only) copies the bundled `entry.png` (1024×1024 PNG) to `$MAKEFUN_OUTPUT_DIR/entry.png`, verifying the PNG header, dimensions and 1 MiB size gate before delivering it. It throws if `MAKEFUN_OUTPUT_DIR` is unset.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

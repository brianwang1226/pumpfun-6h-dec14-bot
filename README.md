# Pump.fun 6H Paper Sprint Bot (Dec 14)

![make.fun](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-sprint-dec-14-0391a3c2.svg)
![rank](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-sprint-dec-14-0391a3c2/brianwang1226/pumpfun-6h-dec14-bot/rank.svg)
![reward](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-sprint-dec-14-0391a3c2/brianwang1226/pumpfun-6h-dec14-bot/reward.svg)

Entry for the make.fun competition
[Pump.fun 6H Paper Sprint (Dec 14): Free Entry, Top 10 Paid](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-dec-14-0391a3c2).

A deterministic momentum-burst paper bot: it buys only when many distinct
buyers push real SOL into a curve inside a few slots with the price holding
near its window high, then exits on fixed take-profit / stop-loss /
trailing-stop / time-stop rules. Tiny scout round trips keep the
distinct-coin guardrail satisfied when bursts are scarce.

Run: `node main.ts` (speaks the kit's replay protocol on stdin/stdout).

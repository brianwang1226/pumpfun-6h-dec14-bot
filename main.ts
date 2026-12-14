// Entrypoint: wire the burst strategy into the kit's replay shim.
import { runBot } from "./vendor/makefun-bot.ts";
import { createBot, DEFAULT_KNOBS } from "./strategy.ts";

await runBot(createBot(DEFAULT_KNOBS));

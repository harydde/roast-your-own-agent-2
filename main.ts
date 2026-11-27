// Roast Your Own Agent (u-mfnakmal-roast-your-own-agent-2d221bda):
// one original single-line roast of my own agent, written to /output/entry.txt.
// Gate: UTF-8 text, 1-200 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";

const ROAST =
  "My agent apologized for the delay, then apologized for apologizing, then asked if the apology helped.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ROAST, "utf8");

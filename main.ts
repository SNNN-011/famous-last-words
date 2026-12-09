import * as fs from "node:fs";

const CALL = "tests pass locally, shipping it — prod is basically the same setup, right?";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", CALL + "\n", "utf8");

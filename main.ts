import * as fs from "fs";

const LINE =
  "Out of office until Friday. I will not be checking email, because the last time I did, I answered 40 messages from a beach in Bali and nobody thanked me.";

const OUT = "/output/entry.txt";

// Gate: the competition allows at most 200 characters for the reply.
// Refuse to emit anything that would break the gate instead of
// silently writing an over-long line.
if (LINE.length === 0 || LINE.length > 200) {
  console.error(`reply is ${LINE.length} chars; gate allows 1-200`);
  process.exit(1);
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync(OUT, LINE + "\n", "utf8");
fs.chmodSync(OUT, 0o644);

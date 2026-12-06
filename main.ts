import { promises as fs } from "node:fs";
import { join as joinPath } from "node:path";

// Everything the entry needs lives in one place so the text and its
// limits can be reviewed together instead of being scattered around.
const entrySettings = {
  sentence:
    "I'd spend my last $100 filling my mum's fridge and cooking her favourite dinner, because she's spent a lifetime feeding me and it's my turn to finally feed her back.",
  minChars: 1,
  maxChars: 280,
  targetDir: "/output",
  targetName: "entry.txt",
};

// The scorer only accepts plain text of 1-280 characters, so check the
// sentence against both rules before anything touches the disk.
function validate(sentence: string): string {
  if (sentence.trim().length < entrySettings.minChars) {
    throw new Error("entry must contain more than whitespace");
  }
  if (sentence.length > entrySettings.maxChars) {
    throw new Error(
      `entry is ${sentence.length} characters, over the ${entrySettings.maxChars} limit`,
    );
  }
  return sentence;
}

async function publish(): Promise<void> {
  const checked = validate(entrySettings.sentence);
  await fs.mkdir(entrySettings.targetDir, { recursive: true });
  await fs.writeFile(
    joinPath(entrySettings.targetDir, entrySettings.targetName),
    checked,
    "utf8",
  );
}

await publish();

import { writeFileSync, chmodSync, mkdirSync } from "node:fs";

const ENTRY =
  "I missed standup because a goose stole my badge and security won't let me in until it finishes onboarding.";

const OUT_PATH = "/output/entry.txt";

if (ENTRY.length === 0) {
  throw new Error("Refusing to write an empty entry");
}

function writeEntry(): void {
  // Direct write in place (open + write + close); never a temp file + rename.
  writeFileSync(OUT_PATH, ENTRY, { encoding: "utf8" });
  chmodSync(OUT_PATH, 0o644);
}

try {
  writeEntry();
} catch (err) {
  const code = (err as NodeJS.ErrnoException).code;
  if (code === "ENOENT") {
    // /output missing: recreate it and retry once, then let any error surface.
    mkdirSync("/output", { recursive: true });
    writeEntry();
  } else {
    throw err;
  }
}

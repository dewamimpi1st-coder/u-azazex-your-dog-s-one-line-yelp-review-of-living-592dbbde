// One-line Yelp review of living with my human, written by the dog.
// The bin stays locked over one disputed rotisserie chicken, yet every
// thunderstorm earns a pillow fort that management enters first, to
// prove it is safe. That is why this customer keeps coming back.

import { existsSync, mkdirSync, unlinkSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "4 stars: He locks the bin like I once ate a whole rotisserie chicken " +
  "(allegedly), but every thunderstorm he builds me a pillow fort and " +
  "sits in it first. Loyal customer.";

function outputDirectory() {
  const fromEnvironment = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnvironment && fromEnvironment.trim().length > 0) {
    return fromEnvironment;
  }
  return "/output";
}

function writeReview() {
  const directory = outputDirectory();
  mkdirSync(directory, { recursive: true });
  const target = join(directory, "entry.txt");
  if (existsSync(target)) {
    // A previous run may leave entry.txt read-only; remove it first so
    // this run can always replace it instead of failing on permissions.
    unlinkSync(target);
  }
  writeFileSync(target, review + "\n", { encoding: "utf8", mode: 0o644 });
}

writeReview();

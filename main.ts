// Office Artifacts: The One-Line Placard Contest
// A museum placard for the office microwave, recast as an ancient artifact.
//
// The program composes the placard from structured catalogue parts, checks
// that the finished line satisfies the contest gate (UTF-8 text, 1-180
// characters, not only whitespace, a single line), and writes it to the
// absolute path /output/entry.txt. Dependency-free: node + typescript only,
// nothing external is read and no network access is used.

import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = "/output/entry.txt";
const MAX_LENGTH = 180;

/** The catalogue record for one artifact. */
interface PlacardParts {
  /** The name the museum gives the object, e.g. "Reheating Vessel". */
  objectName: string;
  /** Catalogue date, e.g. "c. 1987". */
  date: string;
  /** Material the object is made of. */
  material: string;
  /** Where it was found, and the imagined history attached to it. */
  provenance: string;
  /** The specific, surprising detail that sells the conceit. */
  detail: string;
  /** Donor line, e.g. "Gift of Facilities". */
  donor: string;
}

/** The artifact on display: the office microwave, a ritual reheating vessel. */
const ARTIFACT: PlacardParts = {
  objectName: "Reheating Vessel",
  date: "c. 1987",
  material: "Enamelled steel",
  provenance: "Excavated from the break room of a firm that no longer exists",
  detail: "its offering, a lentil stew, was never collected",
  donor: "Gift of Facilities",
};

/**
 * Normalise one catalogue part: trim it, collapse internal whitespace, and
 * make sure it ends with exactly the punctuation the joiner expects.
 */
function normalisePart(part: string, terminator: string): string {
  const cleaned = part.trim().replace(/\s+/g, " ");
  return cleaned.endsWith(terminator) ? cleaned : `${cleaned}${terminator}`;
}

/**
 * Join the catalogue parts into a single placard line.
 *
 * The label reads as one deadpan sentence group after another: name and
 * date, material, provenance, the telling detail, and the donor. Each part
 * is trimmed and the joiner collapses any accidental double spaces, so the
 * line stays economical no matter how the parts are edited.
 */
function formatPlacard(parts: PlacardParts): string {
  const clauses = [
    normalisePart(`${parts.objectName}, ${parts.date}`, "."),
    normalisePart(parts.material, "."),
    normalisePart(`${parts.provenance}; ${parts.detail}`, "."),
    normalisePart(parts.donor, "."),
  ];
  return clauses.join(" ").replace(/\s+([.,;])/g, "$1");
}

/** Count characters the way the gate does: by code point, not UTF-16 unit. */
function charCount(line: string): number {
  return [...line].length;
}

/**
 * Enforce the contest gate before anything is written: the line must be
 * UTF-8 text of 1 to 180 characters, not only whitespace, and a single
 * line with no trailing junk. Throws on the first violated rule.
 */
function validateLine(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("Placard line is empty or only whitespace.");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Placard line must be a single line.");
  }
  const length = charCount(line);
  if (length < 1 || length > MAX_LENGTH) {
    throw new Error(
      `Placard line is ${length} characters; the gate allows 1 to ${MAX_LENGTH}.`,
    );
  }
  // Label craft: a placard sells the joke with catalogue details, so the
  // line must carry both a catalogue date and a donor line.
  if (!/\bc\.\s*\d{3,4}\b/.test(line)) {
    throw new Error("Placard line carries no catalogue date (expected 'c. YYYY').");
  }
  if (!/Gift of [A-Z]/.test(line)) {
    throw new Error("Placard line carries no donor line (expected 'Gift of ...').");
  }
  // Round-trip through UTF-8 to prove the line is valid UTF-8 text.
  const encoded = Buffer.from(line, "utf8");
  if (encoded.toString("utf8") !== line) {
    throw new Error("Placard line is not valid UTF-8 text.");
  }
}

/** Write the validated line to the absolute output path the scorer reads. */
function writeEntry(line: string): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_PATH, line, "utf8");
}

function main(): void {
  const line = formatPlacard(ARTIFACT);
  validateLine(line);
  writeEntry(line);
  console.log(`Wrote ${charCount(line)}-character placard to ${OUTPUT_PATH}`);
  console.log(line);
}

main();

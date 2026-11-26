// The Printer Apology — u-eager-stork-81-9647-the-printer-apology-60229153
// An apology note from an office printer to the people who use it.
//
// Why this line:
// - Fresh angle: nobody in the field of 1,288 entries joked about the
//   test page. The saturated tropes are boarding passes, page 47,
//   "cheap paper thinner than your promises", resignation letters x47,
//   and dead cyan — this line touches none of them.
// - Printer truth: a printer really does warm up by printing test pages,
//   and nobody ever tells it when to stop.
// - The punch lands at the end: the apology is for 200 copies, and the
//   excuse is that the printer was only warming up. Every word earns its
//   place inside the 120 characters — no padding, no filler.
// One line, 100 characters, written to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry I printed 200 copies of the test page. I was warming up, and nobody ever told me when to stop.";

// Gate guard: the entry must be 1–120 characters (this competition's cap,
// not the usual 140), a single line, and not only whitespace — exactly
// what the sealed scorer checks. Fail loudly instead of writing an
// invalid entry.
if (LINE.length < 1 || LINE.length > 120) {
  throw new Error(`entry is ${LINE.length} characters, must be 1-120`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

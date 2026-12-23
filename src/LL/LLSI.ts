import * as vscode from "vscode";
import type { LLText } from "../LLText/LLText";
import { messages } from "../util/constants";
import match2range from "../util/match2range";
import ranges2diagnostics from "../util/ranges2diagnostics";

// Don't restart inside an excluded number, e.g. at the 5 in @12.5MB.
const amount = /(?<![\d@_/\\]|\d\.)\d+(?:\.\d+)?/;
// Allow math delimiters around the spacing, e.g. $3.5$ MiB.
const spacing = /(?:\$|\\\))?(?:[ \t~]|\\[,;: ])*(?:\$|\\\()?/;
const format = /(?:\\(?:mathrm|text|textnormal|textrm|mbox)\{)?/;
const unit = /(?:k|[KMGTPEZY]i?)B(?![a-zA-Z])/;

const quantity = new RegExp(
  amount.source + spacing.source + format.source + unit.source,
  "g"
);

export default function LLSI(
  doc: vscode.TextDocument,
  txt: LLText
): vscode.Diagnostic[] {
  if (doc.languageId !== "latex") return [];

  const ranges: vscode.Range[] = [];

  // Scan each valid span once instead of searching all spans for every match.
  for (const [start, end] of txt.validRanges)
    for (const match of txt.text.slice(start, end).matchAll(quantity))
      ranges.push(match2range(doc, match, start));

  const code = "LLSI";
  const message = messages[code];
  return ranges2diagnostics(code, message, ranges);
}

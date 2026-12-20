import * as vscode from "vscode";
import type { LLText } from "../LLText/LLText";
import { messages } from "../util/constants";
import ranges2diagnostics from "../util/ranges2diagnostics";

export default function LLSI(
  doc: vscode.TextDocument,
  txt: LLText
): vscode.Diagnostic[] {
  if (doc.languageId !== "latex") return [];

  const ranges: vscode.Range[] = [];

  // Allow spacing and unit formatting, but not intervening math such as R^2\mid PB.
  const quantity = /(?<![\d@_/\\])\d+(?:\.\d+)?(?:\$|\\\))?(?:[ \t~]|\\[,;: ])*(?:\$|\\\()?(?:\\(?:mathrm|text|textnormal|textrm|mbox)\{)?(?:k|[KMGTPEZY]i?)B(?![a-zA-Z])/g;
  for (const match of txt.text.matchAll(quantity)) {
    const startPos = doc.positionAt(match.index);
    const endPos = doc.positionAt(match.index + match[0].length);
    ranges.push(new vscode.Range(startPos, endPos));
  }

  const code = "LLSI";
  const message = messages[code];
  return ranges2diagnostics(code, message, ranges);
}

# Change Log

All notable changes to the "latexlint" will be documented in this file.

## 2.0.3 - 2026-12-22

- Require a number before byte units to avoid flagging products such as `PB` (#40).
- Flag misplaced `&` after set relations and equivalence symbols (#47).
- Check `a` and `an` before Greek letter commands (#48).
- Ignore `\:` spacing when checking colons in mappings (#49).

## 2.0.2 - 2026-11-25

- Include the bundled CLI and license notices in release tags for pre-commit.
- Use Node.js LTS for both pre-commit hooks.
- Remove install-time builds and reuse directories during license collection.
- Add `prepare_release.py`; keep commits, tags, and publishing manual.
- Read the release version from CHANGELOG and verify published versions and tags.
- Show the version change in the publishing instructions.
- Simplify the pre-commit installation guides.
- Document manual package metadata edits outside the generated rule settings.

## 2.0.1 - 2026-11-06

- Add npm version badges linking to the package in both CLI guides.
- Add npm and VS Code installation badges to both README templates.
- Document npm publishing alongside the VS Code extension release.

## 2.0.0 - 2026-11-03

- Schedule diagnostics per document so saving multiple files skips none.
- Cancel pending diagnostics when a document closes or the extension stops.
- Include TypeScript and TSX files in the pre-commit ESLint hook.
- Keep per-document diagnostic scheduling in the extension entry point.
- Add a bundled npm CLI and pre-commit check/fix hooks with shared defaults.
- Share Japanese spacing fixes, respecting diagnostic exclusions in the CLI.
- Preserve UTF-8 BOM and line endings in CLI fixes.
- Document npm usage and pre-commit integration in English and Japanese CLI guides.
- Fix CRLF position handling in the standalone diagnostic mock.
- Treat directory names containing glob syntax literally during CLI discovery.
- Read optional diagnostic corpora from the separate latexlint-externals checkout.
- Separate npm packaging exclusions from the VS Code extension package.
- Publish a typed browser entry instead of sources and extension assets.

## 1.9.2 - 2026-8-12

- Skip `LLSortedCites` when the document class is `subfiles`.

## 1.9.1 - 2026-7-20

- Skip `LLUnRef` for files that consist only of `table` / `table*` environments.
- Fix `LLCref` and `LLUnRef` to track balanced braces in `\ref{...}` and `\label{...}` arguments, including nested `{...}` content.
- Update the links in the README.md
- Move web assets to `latexpages` repository.

## 1.9.0 - 2026-7-6

- Fix `LLDots` to skip Markdown files.

## 1.8.0 - 2026-6-23

- fix bug of LLBig
- fix readme typos
- add `LLDots` to detect `...` in LaTeX and Markdown files.
- Refactor LLSharp section for improved clarity
- Improve `LLPeriod`.
- Add `LLOperator` to detect invalid operator usage in LaTeX and Markdown files.

## 1.7.16 - 2026-5-12

- Add `LLMathPunctuation` to detect punctuation placed before the closing display-math environment tag when prose follows.

## 1.7.15 - 2026-5-9

- Fix bug of `LLFootnote`.
- Update lint.pdf and README.md with corrections and formatting improvements

## 1.7.14 - 2026-4-23

- Update `LLArticle` implementation to support expanded article checks for inline math expressions and uppercase abbreviations.

## 1.7.11 - 2026-4-21

- Update diagnostics, improve LLPeriod handling, and refine documentation.

## 1.7.10 - 2026-4-19

- Update `README.md` and `README_ja.md`.
- Improve `LLTextLint`.

## 1.7.9 - 2026-4-10

- Expand LLText LaTeX invalid-range detection to ignore `CCSXML`, `comment`, and `filecontents`/`filecontents*` environments.
- Fix `LLSpaceJapanese` boundary detection to count overlapping cases such as `...$x$と$y$...`, and update the command fixer to apply these cases safely.
- Refine `latexlint.renameCommand` align-to-equation conversion: use `computeValidRanges` and token-based nesting (`\begin{`, `\end{`, `\\`, `&`) so replacements are applied only in valid top-level regions.

## 1.7.8 - 2026-4-5

- Update `LLSortedCites` to warn only for specific `\bibliographystyle` values and when a `\cite{...}` argument actually contains multiple keys (comma).

## 1.7.7 - 2026-4-5

- Improve `LLUnRef` to detect unreferenced labels in `table*` and `figure*` environments.

## 1.7.6 - 2026-4-4

- Disable checking for `tikzpicture` environments.
- Improve `LLT` rule to exclude more cases of `^T` used in mathematical notations, such as `\int^T_0 f(t) dt`.

## 1.7.5 - 2026-4-3

- Update diagnostic messages to clarify the intent of the rules.
- Change severities of some rules from `WARN` to `INFO`.
- Improve LaTeX invalid range detection for conditional blocks: treat `\if0`/`\iffalse` regions as disabled ranges while also tracking `\if1`/`\iftrue` to consume matching `\fi` and reduce pairing mismatches.

## 1.7.4 - 2026-3-28

- Add LLErrCompOps rule to detect incorrect comparison operator usage in LaTeX and Markdown files.
- Update Japanese example in LLSpaceJapanese rule for clarity.
- Add vocabulary entries and correct capitalization rules.
- Fix validation of match index in LLENDash function.

## 1.7.3 - 2026-3-27

- Update readme_info.json.
- Fix bug of `LLSpaceJapanese`

## 1.7.2 - 2026-3-25

- Refactor web app navigation.
- Update `LLSpaceEnglish` detection logic: detect `$`, `\(`, `\)` between letters with new exclusions (`th` backward check and forward `[a-zA-Z]+` then `\` check), and refresh rule examples/docs.

## 1.7.1 - 2026-3-21

- Fix several rules to avoid false positives and negatives.

## 1.7.0 - 2026-3-17

- Add LLDisable rule
- Update several rules to fix bugs and avoid false positives.
- Add diff view when applying fixes.
- Skip LLText-related diagnostics inside `thebibliography` environments.

## 1.6.7 - 2026-1-26

- Speed up activation time by limiting files to diagnose.
- Update the condition of `LLURL` to avoid false positives.

## 1.6.6 - 2026-1-19

- fix bug of `detectMathSpace.ts`.
- Rename `LLNonstandardNotation` to `LLNonstandard`.

## 1.6.5 - 2026-1-18

- Fix bug of `LLUnRef`.
- Add `LLSpaceJapanese` and `LLSpaceEnglish` rules to detect missing spaces.
- Add `isPreamble()` method to LLText for checking if a position is before `\begin{document}`.
- Update `LLBracketMissing` and `LLCref` to skip preamble content using the new `isPreamble()` method.

## 1.6.4 - 2026-1-7

- Fix bugs about diagnostics not being cleared when closing documents.

## 1.6.3 - 2026-1-7

- Update README.md.
- Improved `LLFootnote` rule to detect all unnecessary whitespace (space, tab, line break) before `\footnote` command.
- Fix bugs

## 1.6.2 - 2025-12-05

- Added pre-commit setup.
- Updated LaTeX linting rules.
- Refined web assets/styles.
- General bug fixes.

## 1.6.1 - 2025-12-05

- Fix bug of mainIcon512.png (was not included in the package).

## 1.6.0 - 2025-12-05

- Fix bugs regarding `\begin{lstlisting}` and `\begin{verbatim}`

## 1.5.20 - 2025-12-03

- Fix further bug in `LLNonstandardNotation` about `iff`.

## 1.5.19 - 2025-12-03

- Fix bug in `LLNonstandardNotation` where `\iff` LaTeX command was incorrectly detected as plain text "iff".

## 1.5.18 - 2025-12-01

- Fix bug in web (unrecognized languageId)
- `LLColonEqq`: Now works with markdown files in addition to LaTeX files.

## 1.5.17 - 2025-11-24

- Don't process `LLTextLint` if no Japanese hiragana characters are found.

## 1.5.16 - 2025-11-22

- Update about `LLTextLint`.

## 1.5.15 - 2025-11-22

- Change `LLSharp` severity from `WARN` to `INFO`.
- Add `LLNonstandardNotation` rule to detect nonstandard mathematical notations.
- Implement configuration management in the linter.
- Add `web/src/config.json` configuration file.
- Rename `my-text-lint` to `LLTextLint`.
- Refactor vocabulary processing and usage error checks.

## 1.5.14 - 2025-11-19

- Add Go to Definition feature: Press `F12` on `\ref{xxx}`, `\cref{xxx}`, or `\Cref{xxx}` to jump to the corresponding `\label{xxx}` (ignores labels in comments).
- Move configurations to outside of LL files.
- Add `latexlint.LLCrefExceptions` configuration to allow custom exception prefixes for `\ref{}` that should not trigger LLCref warnings (default: `["line:"]`).

## 1.5.13 - 2025-11-16

- Fix .vscodeignore

## 1.5.12 - 2025-11-16

- Fix `LLPeriod` to exclude periods in comments.

## 1.5.11 - 2025-10-26

- Improve `addRule` to show the error message.

- Fix `LLUnRef` bug where `\begin{figure}` in comments incorrectly captured content outside the comment until the next `\end{figure}`.

- Add `fixJapaneseSpace` command to fix missing spaces.

## 1.5.10 - 2025-10-26

- Update explanation of `LLAlignAnd`.

## 1.5.9 - 2025-10-25

- Fix bug of renameCommand.ts.

## 1.5.8 - 2025-10-25

- Fix Grammar issues.

## 1.5.7 - 2025-10-24

- LLUnRef: Renamed from LLFigRef and extended to detect unreferenced labels in both figure and table environments.

## 1.5.6 - 2025-10-24

- LLFigRef: Detect `\ref{fig:abc}` when there is no corresponding `\label{fig:abc}`.
- LLHeading: Detect headings like `\section{A}` and `\subsubsection{C}`, without `\subsection{C}` in between.

## 1.5.5 - 2025-10-21

- Fix .vscodeignore

## 1.5.4 - 2025-10-21

- Fix `LLBracketMissing` false positive detection for bibliography commands (`\bibliography{abc_def}`, `\bibliographystyle{my_style}`, `\addbibresource{ref_file.bib}`) containing underscores in filenames.

## 1.5.3 - 2025-10-03

- Add bib file in `isLabelOrURL.ts`.

## 1.5.2 - 2025-10-03

- Add `LLSortedCites` rule.

## 1.5.1 - 2025-09-22

- Add `LLURL` to detect UTM parameters in URLs.

## 1.5.0 - 2025-09-22

- drastically improve the folder structure.

## 1.4.48 - 2025-09-13

- Add implementation of `LLPeriod`.
- Improve `LLSharp` detection

## 1.4.47 - 2025-07-29

- Add `\iff` and so on to `LLAlignAnd`.
- extend timeout to 1000ms.

## 1.4.46 - 2025-07-26

- Improve `RenameCommand` feature to support `\label{name}`.

## 1.4.45 - 2025-07-25

- Improve `LLBracketMissing` to detect patterns like `^+5`, `_-3` (sign + single digit).

## 1.4.44 - 2025-07-25

- Improve rename feature.

<!-- 1.4.43 is a missed release. -->

## 1.4.42 - 2025-06-11

- Add more signs to `LLAlignAnd`.

## 1.4.41 - 2025-05-27

- Add more words to `LLENDash`.

<!-- 1.4.36 ~ 1.4.40 are all missed releases. -->

## 1.4.35 - 2025-05-26

- Add `LLFootnote` rule.

## 1.4.34 - 2025-05-02

- Update README.md.

## 1.4.33 - 2025-05-02

- Exclude U+FF0C `，` and U+FF0E `．` from ``LLNonASCII`.

## 1.4.32 - 2025-05-02

- check `isInCodeBlock`.

## 1.4.31 - 2025-04-23

- Add wordList for `LLENDash`.
- Add star for ``LLTitle`.

## 1.4.30 - 2025-04-12

- Fix bug for ipynb files.

## 1.4.29 - 2025-04-08

- Add more exceptions for the `LLENDash`.

## 1.4.28 - 2025-03-24

- Add more exceptions for the `LLENDash`.
- Fix ``LLJapaneseSpace`.

## 1.4.27 - 2025-03-05

- Fix bug of `LLBracketMissing`.

## 1.4.26 - 2025-03-05

- Fix bug of `LLBracketMissing`.

## 1.4.25 - 2025-02-12

- Fix bug of extension.ts.

## 1.4.24 - 2025-02-11

- Add `Bug` in the sample tex file.
- Update `extension.ts` so that it works with split editors.

## 1.4.23 - 2025-02-06

- Add `showCommands` feature.

## 1.4.22 - 2025-02-06

- No notable changes.

## 1.4.21 - 2025-02-05

- Add `LLArticle` rule.
- Add `LLThousands` rule.

## 1.4.20 - 2025-02-04

- Fix bug for `.ipynb` files.

## 1.4.19 - 2025-02-02

- Update LLs about align

## 1.4.18 - 2025-01-28

- Add `detailsFold` feature.

## 1.4.17 - 2025-01-28

- Update `RenameCommand` feature.

## 1.4.16 - 2025-01-27

- Speed up the extension.

## 1.4.15 - 2025-01-26

- Add `LLJapaneseSpace` rule.
- Update `LLNonASCII` rule.

## 1.4.14 - 2025-01-25

- Disable `LLNonASCII` by default.
- Fix several bugs.

## 1.4.13 - 2025-01-25

- Rename selectRule to selectRules.
- Fix bug of `LLColonForMapping`.
- Update error messages.

## 1.4.12 - 2025-01-24

- Fix several bugs.

## 1.4.11 - 2025-01-24

- Fix bug of `LLBracketMissing` and `LLBracketRound`.
- Add okWords to `LLENDash`.

## 1.4.10 - 2025-01-24

- Fix bug of `LLBracketMissing`.
- Erase diagnostics when the document is closed.

## 1.4.9 - 2025-01-24

- Exclude Markdown files from the target of `LLBracketMissing`.

## 1.4.8 - 2025-01-24

- Fix buf of `LLBracketMissing` (url).

## 1.4.7 - 2025-01-24

- Update `LLSI`.
- Update `LLT`.
- Update ``LLUserDefined`.
- Fix `LLT` and ``LLBracketMissing` for Markdown.

## 1.4.6 - 2025-01-23

- Fix `LLTitle` bug. We need further updates.

## 1.4.5 - 2025-01-22

- Add `LLBracketMissing` rule.

## 1.4.4 - 2025-01-19

- Fix `LLLlGg` bug.
- Fix `LLEqnarray` bug.
- Update documents.

## 1.4.3 - 2025-01-15

- Add `registerException` command.
- Fix `toggleLinting` command.

## 1.4.2 - 2025-01-13

- Ignore "" in comments.
- Fix bug.

## 1.4.1 - 2025-01-13

- Slight change of doc and README.md.

## 1.4.0 - 2025-01-13

- Add `LLBig`, `LLBracketRound`, `LLBracketCurly` rules.

## 1.3.6 - 2025-01-13

- Expand rename targets from `name` to `\begin{name}`.
- Refactor to speed up.
- Add `gather` to `LLAlignSingleLine`.
- Add `onDidOpenTextDocument` to `activate`.

## 1.3.5 - 2025-01-13

- Add selectRules as a new command.

## 1.3.4 - 2025-01-13

- Fix test.
- Fix code of `LLTitle`, missing URI.
- Rename `LLUserDefine` to `LLUserDefined`.
- Debounce the extension.

## 1.3.3 - 2025-01-11

- Update README.md.

## 1.3.2 - 2025-01-11

- Update README.md.

## 1.3.1 - 2025-01-10

- Speed up the extension.

## 1.3.0 - 2025-01-10

- Trigger on save.
- Add `LLAlignEnd` rule.
- Add `askWolframAlpha` feature.
- Change `LLDoubleQuotation` to `LLDoubleQuotes`.

## 1.2.1 - 2025-01-09

- Add link to diagnostics.
- Fix bug of `LLColonForMapping`.

## 1.2.0 - 2025-01-08

- Add `latexlint.config` for `package.json`.
- Fix bug in LLColonForMapping.
- Add `\leq&`, `\geq&`, etc. to `LLAlignAnd`.

## 1.1.2 - 2025-01-07

- Change icon pixel size.

## 1.1.1 - 2025-01-07

- Change some rules from warning to info.

## 1.1.0 - 2025-01-06

- Add toggle feature.

## 1.0.1 - 2025-01-06

- Update README.md.

## 1.0.0 - 2025-01-06

- First stable release.

## 0.0.6 - 2025-01-06

- Update README.md.
- Change feature.gif to feature.mp4

## 0.0.5 - 2025-01-05

- Update `.vscodeignore`.

## 0.0.4 - 2025-01-05

- Add `feature.gif` for README.md.
- Update README.md.
- Fix bug in `addRule.ts`.

## 0.0.3 - 2025-01-05

- Fix bug in `addRule.ts`.

## 0.0.2 - 2025-01-05

- Update README.md and translate it to README-JP.md.
- Fix bugs.

## 0.0.1 - 2025-01-05

- Initial release

<!-- !! AUTO_GENERATED !! -->
<!-- markdownlint-disable heading-start-left first-line-h1 -->

<img width="25%" alt=""><img width="50%" src="https://raw.githubusercontent.com/HirokiHamaguchi/latexlint/master/images/mainIcon512.png" alt="mainIcon"/><img width="25%" alt="">

# LaTeX Lint

[![VS Code: Install](https://img.shields.io/badge/VS_Code-Install-007ACC)](https://marketplace.visualstudio.com/items?itemName=hari64boli64.latexlint)
[![npm version](https://img.shields.io/npm/v/latexlint?logo=npm)](https://www.npmjs.com/package/latexlint)

## 概要

LaTeX Lintは、LaTeXおよび学術執筆上の一般的な問題を検出するリンターです。

[VS Code拡張機能版](https://marketplace.visualstudio.com/items?itemName=hari64boli64.latexlint)が利用可能です。

![abstract](https://raw.githubusercontent.com/HirokiHamaguchi/latexlint/master/images/abstract.png)

[Web版](https://hirokihamaguchi.github.io/latexpages/latexlint/)も利用可能です。

![abstract_web](https://raw.githubusercontent.com/HirokiHamaguchi/latexlint/master/images/abstract_web.png)

[CLI版](https://github.com/HirokiHamaguchi/latexlint/blob/master/CLI_ja.md)はpre-commitやCIに組み込むこともできます。

## ルール

検出するルールの一覧です。

**検出するルールは、好みや文体に合わせて選択することを強くお勧めします。**

ルールの選択方法については、[LaTeX Lint: Choose Detection Rules](#latex-lint-choose-detection-rules)をご参照ください。

1. [LLAlignAnd](#llalignand) (`=&`、`\leq&`、`\geq&`などを検出)
2. [LLAlignEnd](#llalignend) (`align`環境が`\\`で終わる場合を検出)
3. [LLAlignSingleLine](#llalignsingleline) (`\\`のない`align`環境を検出)
4. [LLArticle](#llarticle) (冠詞の誤用を検出)
5. [LLBig](#llbig) (`\cap_`、`\cup_`などを検出)
6. [LLBracketCurly](#llbracketcurly) (`\max{`と`\min{`を検出)
7. [LLBracketMissing](#llbracketmissing) (`^23`、`_23`などを検出 (デフォルトで無効))
8. [LLBracketRound](#llbracketround) (`\sqrt(`、`^(`、`_(`を検出)
9. [LLColonEqq](#llcoloneqq) (`:=`、`=:`、`::=`、`=::`を検出)
10. [LLColonForMapping](#llcolonformapping) (写像に使われた`:`を検出)
11. [LLCref](#llcref) (`\ref`を検出 (デフォルトで無効))
12. [LLDots](#lldots) (`...`を検出)
13. [LLDoubleQuotes](#lldoublequotes) (`"`を検出)
14. [LLENDash](#llendash) (疑わしい`-`(ハイフン)の使用を検出)
15. [LLEqnarray](#lleqnarray) (`eqnarray`環境を検出)
16. [LLErrCompOps](#llerrcompops) (誤った比較演算子の並びを検出)
17. [LLFootnote](#llfootnote) (`\footnote`の前の空白を検出)
18. [LLHeading](#llheading) (見出しレベルのジャンプを検出)
19. [LLLlGg](#llllgg) (`<<`と`>>`を検出)
20. [LLMathPunctuation](#llmathpunctuation) (数式環境内の不適切な句読点を検出)
21. [LLNonASCII](#llnonascii) (全角ASCII文字を検出)
22. [LLNonstandard](#llnonstandard) (非標準的な数学記号を検出)
23. [LLOperator](#lloperator) (空白がおかしくなる演算子を検出)
24. [LLPeriod](#llperiod) (LaTeX中の略語ピリオドを検出)
25. [LLRefEq](#llrefeq) (`(\ref{eq:`を検出)
26. [LLSharp](#llsharp) (`\#`の誤用とおぼしき`\sharp`を検出)
27. [LLSI](#llsi) (`\SI`なしの`KB`、`MB`、`GB`などを検出)
28. [LLSortedCites](#llsortedcites) (ソートされていない引用を検出)
29. [LLSpaceEnglish](#llspaceenglish) (英語での空白の不足を検出)
30. [LLSpaceJapanese](#llspacejapanese) (日本語での空白の不足を検出 (デフォルトで無効))
31. [LLT](#llt) (`^T`を検出 (デフォルトで無効))
32. [LLTextLint](#lltextlint) (textlintの一部機能)
33. [LLThousands](#llthousands) (`1,000`などを検出)
34. [LLTitle](#lltitle) (`\title{}`、`\section{}`などでの疑わしいタイトルケースを検出)
35. [LLUnRef](#llunref) (参照されていない図表ラベルを検出)
36. [LLURL](#llurl) (URLの不要な情報を検出)
37. [LLUserDefined](#lluserdefined) (`latexlint.userDefinedRules`内の正規表現を検出)

必要に応じて、[sample/lint.pdf](https://github.com/HirokiHamaguchi/latexlint/blob/master/sample/lint.pdf)や[日本語解説記事](https://qiita.com/hari64/items/3f973625551fbce3a08a)も参照してください。

### LLAlignAnd

`.tex`と`.md`ファイルの`align`環境における`=&`を検出します。
余計な空白を避けるため、`&=`または`={}&`を使用してください。

![rules/LLAlignAnd](https://raw.githubusercontent.com/HirokiHamaguchi/latexlint/master/rules/LLAlignAnd/LLAlignAnd.png)

また、`\neq&`、`\leq&`、`\geq&`なども検出します。

参考文献:

[Relation spacing error using =& in aligned equations (Stack Exchange)](https://tex.stackexchange.com/questions/41074/relation-spacing-error-using-in-aligned-equations)

### LLAlignEnd

`.tex`と`.md`ファイルの`align`、`gather`などの環境が`\\`で終わる場合を検出します。
この`\\`は不要と思われます。

![rules/LLAlignEnd](https://raw.githubusercontent.com/HirokiHamaguchi/latexlint/master/rules/LLAlignEnd/LLAlignEnd.png)

### LLAlignSingleLine

`.tex`と`.md`ファイルの`align`環境で`\\`がない場合を検出します。
一行だけの数式の場合は`equation`環境が推奨されます。

![rules/LLAlignSingleLine](https://raw.githubusercontent.com/HirokiHamaguchi/latexlint/master/rules/LLAlignSingleLine/LLAlignSingleLine.png)

`align`環境の間隔は、1つの式だけの場合、`equation`環境とは異なります。[`amsmath`パッケージの公式ドキュメント](https://ctan.org/pkg/amsmath)は、1つの式の場合に`equation`環境を使用することを想定しています。

`\begin{align} ... \end{align}`を`\begin{equation} ... \end{equation}`に書き換えるには、[LaTeX Lint: Rename Command or Label](#latex-lint-rename-command-or-label)でコマンド名を変更できます。

参考文献:

[What is the difference between align and equation environment when I only want to display one line of equation? (Stack Exchange)](https://tex.stackexchange.com/questions/239550/what-is-the-difference-between-align-and-equation-environment-when-i-only-want-t)

### LLArticle

`.tex`と`.md`ファイルの冠詞の誤用を検出します。

![rules/LLArticle](https://raw.githubusercontent.com/HirokiHamaguchi/latexlint/master/rules/LLArticle/LLArticle.png)

具体例は以下の通りです。

1. 単一文字:
   * NG: `a $a$` → OK: `an $a$`
   * NG: `a $n$` → OK: `an $n$`
   * NG: `a $x$` → OK: `an $x$`
   * NG: `an $u$` → OK: `a $u$`

2. 略語:
   * NG: `a EM` → OK: `an EM` (Expectation–Maximization)
   * NG: `a EVD` → OK: `an EVD` (Eigenvalue Decomposition)
   * NG: `a FFT` → OK: `an FFT` (Fast Fourier Transform)
   * NG: `a NP-hard` → OK: `an NP-hard` (Non-deterministic Polynomial-time hard)
   * NG: `a LSTM` → OK: `an LSTM` (Long Short-Term Memory)
   * NG: `a LTI` → OK: `an LTI` (Linear Time-Invariant)
   * NG: `a MLE` → OK: `an MLE` (Maximum Likelihood Estimation)
   * NG: `a MSE` → OK: `an MSE` (Mean Squared Error)
   * NG: `a ODE` → OK: `an ODE` (Ordinary Differential Equation)
   * NG: `a RNN` → OK: `an RNN` (Recurrent Neural Network)
   * NG: `a RKHS` → OK: `an RKHS` (Reproducing Kernel Hilbert Space)
   * NG: `a SDE` → OK: `an SDE` (Stochastic Differential Equation)
   * NG: `a SVD` → OK: `an SVD` (Singular Value Decomposition)
   * NG: `a SVM` → OK: `an SVM` (Support Vector Machine)
   * NG: `a XOR` → OK: `an XOR` (Exclusive OR)

3. LaTeXのコマンド:
   * NG: `a $\varepsilon$` → OK: `an $\varepsilon$`
   * NG: `an $\beta$` → OK: `a $\beta$`
   * NG: `a $\mathbb{R}$-valued` → OK: `an $\mathbb{R}$-valued`
   * NG: `a $L^1$` → OK: `an $L^1$`
   * NG: `a $\ell^2$` → OK: `an $\ell^2$`
   * NG: `a $\mathcal{L}^\infty$` → OK: `an $\mathcal{L}^\infty$`

参考文献:

[Should individual letters be preceded with "an"? (Stack Exchange)](https://ell.stackexchange.com/questions/6760/should-individual-letters-be-preceded-with-an)

### LLBig

`.tex`と`.md`ファイルの`\cap_`、`\cup_`、`\odot_`、`\oplus_`、`\otimes_`、`\sqcup_`、`\uplus_`、`\vee_`、`\wedge_`を検出します。

代わりに`\bigcap`、`\bigcup`、`\bigodot`、`\bigoplus`、`\bigotimes`、`\bigsqcup`、`\biguplus`、`\bigvee`、`\bigwedge`を使用すべきです。

![rules/LLBig](https://raw.githubusercontent.com/HirokiHamaguchi/latexlint/master/rules/LLBig/LLBig.png)

参考文献:

[Formatting the union of sets (Stack Exchange)](https://tex.stackexchange.com/questions/205125/formatting-the-union-of-sets)

### LLBracketCurly

`.tex`と`.md`ファイルの`\max{`と`\min{`を検出します。
代わりに`\max(`と`\min(`を使用するか、`\max {`または`\min {`のようにスペースを追加して明確にしてください。

![rules/LLBracketCurly](https://raw.githubusercontent.com/HirokiHamaguchi/latexlint/master/rules/LLBracketCurly/LLBracketCurly.png)

### LLBracketMissing

`.tex`ファイルの`^23`、`_23`、`^ab`、`_ab`などのケースを検出します。`{}`または空白を追加して上付き文字と下付き文字の範囲を明確にしてください。
このルールはデフォルトで無効です。

`\includegraphics{figure_23}`や`\url{http://example.com/abc_123}`のようなファイル名/URL/ラベルは無視されます。
このルールはプリアンブル（`\begin{document}`より前、存在する場合のみ）の部分では無効です。

![rules/LLBracketMissing](https://raw.githubusercontent.com/HirokiHamaguchi/latexlint/master/rules/LLBracketMissing/LLBracketMissing.png)

### LLBracketRound

`.tex`と`.md`ファイルの`\sqrt(`、`^(`、`_(`を検出します。
代わりに`\sqrt{`、`^{`、`_{`を使用すべきです。

![rules/LLBracketRound](https://raw.githubusercontent.com/HirokiHamaguchi/latexlint/master/rules/LLBracketRound/LLBracketRound.png)

### LLColonEqq

`.tex`と`.md`ファイルの`:=`、`=:`、`::=`、`=::`を検出します。
代わりに[mathtools](https://ctan.org/pkg/mathtools)パッケージの`\coloneqq`、`\eqqcolon`、`\Coloneqq`、`\Eqqcolon`を使用すべきです。

![rules/LLColonEqq](https://raw.githubusercontent.com/HirokiHamaguchi/latexlint/master/rules/LLColonEqq/LLColonEqq.png)

`:=`ではコロンがやや低いですが、`\coloneqq`では垂直方向に中央揃えされています。

参考文献:

[How to typeset $:=$ correctly? (Stack Exchange)](https://tex.stackexchange.com/questions/4216/how-to-typeset-correctly)

[What is the latex code for the symbol "two colons and equals sign"? (Stack Exchange)](https://tex.stackexchange.com/questions/121363/what-is-the-latex-code-for-the-symbol-two-colons-and-equals-sign)

### LLColonForMapping

`.tex`と`.md`ファイルの写像用に使用されていると思われる`:`を検出します。
代わりに`\colon`を使用することをお勧めします。

![rules/LLColonForMapping](https://raw.githubusercontent.com/HirokiHamaguchi/latexlint/master/rules/LLColonForMapping/LLColonForMapping.png)

`\colon`は写像用の記号として推奨されています。`:`は`1:2`のような比率に使用されます。
`\to`、`\mapsto`、`\rightarrow`が見つかった場合、いくつかのヒューリスティックによって偽陽性を抑制しながら、このルールは最も近い`:`を見つける為に最大10語まで逆方向に見ていきます。

参考文献:

[Using \colon or : in formulas? (Stack Exchange)](https://tex.stackexchange.com/questions/37789/using-colon-or-in-formulas)

### LLCref

`.tex`ファイルの`\ref`を検出します。
代わりに[cleveref](https://ctan.org/pkg/cleveref)パッケージの`\cref`または`\Cref`を使用すべきです。
このルールはデフォルトで無効です。

このパッケージが推奨される理由は、「Sec.」や「Fig.」のようなプレフィックスを自動的に追加でき、参照形式の一貫性を保つことができるからです。
このルールはプリアンブル（`\begin{document}`より前、存在する場合のみ）の部分では無効です。

### LLDots

`.tex`ファイルの`...`を検出します。
`\dots`は適切なドットを自動的に選択し、スペースも調整するため、`...`の代わりに`\dots`を使用することをお勧めします。

![rules/LLDots](https://raw.githubusercontent.com/HirokiHamaguchi/latexlint/master/rules/LLDots/LLDots.png)

また、`+...+`（演算子に囲まれた`...`）や`0.333...`（数値の後に続く`...`）も検出します。

（尤も、`\dots`が`...`より優れているという完全に客観的な証拠は恐らく無いので、スタイルの好みの問題かもしれません。しかし、参考文献が示すように、`\dots`は多くの人から推奨されています。）

参考文献:

[some common (la)tex errors](https://www.economics.utoronto.ca/osborne/latex/LTXERR.HTM)

[Is there a difference between \ldots and \textellipsis? (Stack Exchange)](https://tex.stackexchange.com/questions/258591/is-there-a-difference-between-ldots-and-textellipsis)

[16.2.6 Dots, horizontal or vertical](https://latexref.xyz/Dots.html)

### LLDoubleQuotes

`.tex`ファイルの`"`を検出します。二重引用符には、代わりに` ``XXX'' `を使用してください。

![rules/LLDoubleQuotes](https://raw.githubusercontent.com/HirokiHamaguchi/latexlint/master/rules/LLDoubleQuotes/LLDoubleQuotes.png)

“XXX”については、ほとんどの場合に問題ないので検出はしませんが、一貫性のために` ``XXX'' `を使用することを推奨しています。

[csquotes](https://ctan.org/pkg/csquotes)パッケージで`\enquote{XXX}`を使用することもできます。

参考文献:

[What is the best way to use quotation mark glyphs? (Stack Exchange)](https://tex.stackexchange.com/questions/531/what-is-the-best-way-to-use-quotation-mark-glyphs)

### LLENDash

`.tex`と`.md`ファイルの疑わしいハイフンの使用を検出します。
ハイフンの代わりに`--`でen-dashを、`---`でem-dashを使用すべきです。

![rules/LLENDash](https://raw.githubusercontent.com/HirokiHamaguchi/latexlint/master/rules/LLENDash/LLENDash.png)

このルールは[本質的に「正しい」](https://en.wikipedia.org/wiki/Dash#En_dash)ものとは言い切れませんが、多くの場合、en-dashの方が[好ましいとされています](https://en.wikipedia.org/wiki/Wikipedia:Manual_of_Style#Dashes)。

例えば、以下を検出します。

* `Erdos-Renyi`（ランダムグラフ、`Erd\H{o}s--R\'enyi`）
* `Einstein-Podolsky-Rosen`（量子物理学、`Einstein--Podolsky--Rosen`）
* `Fruchterman-Reingold`（グラフ描画、`Fruchterman--Reingold`）
* `Gauss-Legendre`（数値積分、`Gauss--Legendre`）
* `Gibbs-Helmholtz`（熱力学、`Gibbs--Helmholtz`）
* `Karush-Kuhn-Tucker`（最適化、`Karush--Kuhn--Tucker`）

ただし、例外として以下は検出しません。

* `Real-Valued`/`Two-Dimensional`のような一般的な単語ペアは、両方の単語が認識された一般語彙である場合、スキップされます。
* `Fritz-John`（最適化、人名）
* （今後、さらなる例外を追加する可能性があります。）

ページ範囲を示すために、`-`の代わりに`--`を使用すべきです。例えば、`123-456`ではなく`123--456`です。多くのBibTeXファイルがこのルールに従っています。これは単なる減算である可能性があるため、検出しません。

### LLEqnarray

`.tex`と`.md`ファイルの`eqnarray`環境を検出します。
代わりに`align`環境を使用すべきです。

`eqnarray`環境は空白に問題があるため、推奨されていません。

参考文献:

[Why not use eqnarray? (TeX FAQ)](https://texfaq.org/FAQ-eqnarray)

### LLErrCompOps

`.tex`と`.md`ファイルで、誤植と思われる比較演算子の並びを検出します。

`<=`, `\le =`, `\leq =`などが検出の対象です。

![rules/LLErrCompOps](https://raw.githubusercontent.com/HirokiHamaguchi/latexlint/master/rules/LLErrCompOps/LLErrCompOps.png)

Markdownでは`<=`と`=>`は検出しません。

### LLFootnote

`.tex`ファイルの`\footnote`コマンドの前の不要な空白を検出します。
`\footnote`の前の空白を削除するか、前の行の末尾にパーセント記号`%`を追加して、出力に不要な空白が入らないようにすべきです。

![rules/LLFootnote](https://raw.githubusercontent.com/HirokiHamaguchi/latexlint/master/rules/LLFootnote/LLFootnote.png)

脚注マーカーを句読点の前後に配置するかどうかはスタイルの選択に依ります。そのため、特定のスタイルを強制してはいません。

参考文献:

[Where do I place a note number in relation to punctuation? (MLA Style Center)](https://style.mla.org/note-numbers-punctuation):

> Whenever possible, a note number should be placed at the end of a sentence.
>
> > Young wizards at Hogwarts learn how to throw flames by incanting “incendio.”2
>
> If clarity requires that a note be placed somewhere other than at the end of a sentence, the note should generally be placed after a punctuation mark.
>
> > Despite Fredric Jameson’s influential imperative to historicize,5 Chakrabarty has criticized the “continuous, homogenous” characteristics of this understanding of history (111).
>
> An exception is the dash, which follows a note number.
>
> > Positioned in the margins of each scene, the servant4—immobilized, silent, cast in shadow—uncannily substantiates Rodriguez’s claim.
>
> In general, a note number should follow a closing parenthesis.
>
> > Woolf’s first novel, The Voyage Out, was published in 1915. (The original title of the novel was Melymbrosia.)8
>
> Occasionally, however, placing a note number inside a closing parenthesis may help clarify the referent. In the following sentence, for instance, the author intends to elaborate on the meaning of the German word Binnenerzählung in a note.
>
> > According to Gail Finney, the frame narrative (as distinct from the embedded narrative, or Binnenerzählung3) prevents “penetration of, and subjective identification with, the protagonist” (322).

[Best practice for source editing of footnotes (Stack Exchange)](https://tex.stackexchange.com/questions/329589/best-practice-for-source-editing-of-footnotes):

> You can use the `semantic-markup` package, which provides a Footnote environment. You have to "escape" the end-of-line character by putting a % at the end of the line before the footnote. (Slightly modified by Hiroki Hamaguchi)

[Placing footnote mark before or after punctuation?](https://ell.stackexchange.com/questions/288186/placing-footnote-mark-before-or-after-punctuation):

> The Chicago Manual of Style (CMS) uses footnotes for citations. The footnote mark is placed before the punctuation and links to a reference1. On the other hand, the Modern Language Association (MLA) only uses footnotes for directing the reader to other pertinent information, not for citations,2 and they instruct authors to place the mark after any commas or full-stops (but before — dashes).Some people recommend a "logical" style. Place the footnote mark after the punctuation if the note is pertinent to the whole sentence, and before if it is only relevant to part of it. (Slightly modified by Hiroki Hamaguchi)

### LLHeading

`.tex`ファイルの不適切な見出しの階層を検出します。
このルールは、`\section`から`\subsection`を経由せずに直接`\subsubsection`に飛ぶなど、見出しレベルのジャンプがある場合に警告します。

ルールは以下の見出しレベルをチェックします：

1. `\chapter`
2. `\section`
3. `\subsection`
4. `\subsubsection`

### LLLlGg

`.tex`と`.md`ファイルの`<<`と`>>`を検出します。
代わりに`\ll`と`\gg`を使用すべきです。

![rules/LLLlGg](https://raw.githubusercontent.com/HirokiHamaguchi/latexlint/master/rules/LLLlGg/LLLlGg.png)

次のような`<<`は検出しません。

```md
I like human $<<<$ cat $<<<<<<<$ dog.
```

### LLMathPunctuation

`.tex`と`.md`ファイルの数式の末尾にある句読点に関する不備を検出します。

![rules/LLMathPunctuation](https://raw.githubusercontent.com/HirokiHamaguchi/latexlint/master/rules/LLMathPunctuation/LLMathPunctuation.png)

このルールは将来的にもっと精緻化したいと考えています。

### LLNonASCII

`.tex`と`.md`ファイルのすべての全角ASCII文字を検出します。

以下の文字を検出します。

```txt
　！＂＃＄％＆＇＊＋－／０１２３４５６７８９：；
＜＝＞？＠ＡＢＣＤＥＦＧＨＩＪＫＬＭＮＯＰＱＲＳ
ＴＵＶＷＸＹＺ［＼］＾＿｀ａｂｃｄｅｆｇｈｉｊｋ
ｌｍｎｏｐｑｒｓｔｕｖｗｘｙｚ｛｜｝～
```

以下の正規表現を使用します。

```txt
[\u3000\uFF01-\uFF07\uFF0A-\uFF0B\uFF0D\uFF0F-\uFF5E]
```

> Range U+FF01–FF5E reproduces the characters of ASCII 21 to 7E as fullwidth forms. U+FF00 does not correspond to a fullwidth ASCII 20 (space character), since that role is already fulfilled by U+3000 "ideographic space".
[Wikipedia](https://en.wikipedia.org/wiki/Halfwidth_and_Fullwidth_Forms_(Unicode_block))

さらに、U+3000 は全角スペースに使用されます。

以下の文字は、日本語ドキュメントで頻繁に使用されるため、検出しません。

* U+FF08 `（`
* U+FF09 `）`
* U+FF0C `，`
* U+FF0E `．`

### LLNonstandard

`.tex`と`.md`ファイルの、正式な学術文献では一般的に使用されない非標準的な数学記号を検出します。

![rules/LLNonstandard](https://raw.githubusercontent.com/HirokiHamaguchi/latexlint/master/rules/LLNonstandard/LLNonstandard.png)

このルールは以下の表記法を検出します。

#### 「iff」という単語

"iff"（if and only if）はラフな文章では一般的に使用されていますが、正式な学術文章では完全に書き出されることが好まれます。

#### \therefore と \because コマンド

これらの記号は、フォーマルな場面では一般的に使用されていません。

#### \fallingdotseq と \risingdotseq コマンド

これらは非標準的な記号です。フォーマルな執筆では`\approx`が推奨されます。

#### 組み合わせの {}_n C_k 表記

組み合わせの`{}_n C_k`表記は日本でよく使用されていますが、国際学術文献では標準ではありません。代わりに標準的な二項記号 `\binom{n}{k}` を推奨します。

このルールは、偽陽性を避けるために正確なマッチのみを検出します。

参考文献:

[Therefore sign (Wikipedia)](https://en.wikipedia.org/wiki/Therefore_sign):

> While it is not generally used in formal writing, it is used in mathematics and shorthand.

[数学英語 (河東泰之, Japanese article)](https://www.ms.u-tokyo.ac.jp/~yasuyuki/english2.htm):

> The symbols ∀ and ∃ are considered shorthand notations for writing on blackboards, etc., and are not used in papers unless in mathematical logic. In fact, there are some examples of ∀ being used in my papers, but that is because I couldn't fully correct what my co-authors wrote. Similarly, the abbreviation "iff" for "if and only if" is also considered a shorthand notation and is inappropriate for use in papers.
>
> The symbol ∵ is included in the JIS code and is named \because in TeX, but as far as I know, it is rarely used in Western countries. (The symbol ∴ is used more than this.) I've seen Japanese people write this on blackboards and ask "What does that mean?" many times. Another mathematical symbol that is not used in Western countries is ≒. The symbol commonly used to represent "approximately equal" is ≈. (Translated by Hiroki Hamaguchi)

[組合せ (数学) (Japanese Wikipedia)](https://ja.wikipedia.org/wiki/%E7%B5%84%E5%90%88%E3%81%9B_(%E6%95%B0%E5%AD%A6)):

> Pierre Hérigone defined the ${}_n C_k$ notation in his 1634 work "Practical Arithmetic". However, this number appears frequently in all areas of mathematics and is usually written as $\binom{n}{k}$. (Translated by Hiroki Hamaguchi)

### LLOperator

`.tex`と`.md`ファイルの`\mathrm{...}`という形の、不適切な空白を生じる可能性のある演算子を検出します。

![rules/LLOperator](https://raw.githubusercontent.com/HirokiHamaguchi/latexlint/master/rules/LLOperator/LLOperator.png)

例えば、`rank`関数を出力するには、`amsmath`パッケージを読み込んだうえで、`\operatorname{rank} A`を使うか、`\rank A`を`\DeclareMathOperator{\rank}{rank}`とプリアンブルに書いたうえで使うことが挙げられます。

偽陽性を避けるため、特定のケースのみを検出します。多くの偽陰性がある可能性があります。LaTeX Lintが問題を検出しない場合でも、上記の代替案を使用することを強くお勧めします。スペーシングや可読性が向上し、潜在的な問題を回避できます。

参考文献:

[What's the difference between \mathrm and \operatorname? (Stack Exchange)](https://tex.stackexchange.com/questions/48459/whats-the-difference-between-mathrm-and-operatorname)

### LLPeriod

LaTeXファイル中の略語ピリオドを検出します。
このルールは、空白が続く `e.g.`, `i.e.`, `a.k.a.`, `i.i.d.`, `w.r.t.`, `w.l.o.g.`, `resp.` を検出します。
LaTeXはこれらの略語のピリオドを文の終わりとみなすため、余分なスペースが生じることがあります。
`e.g.\ ` のように `\ ` を使って空白の問題を回避するか、`e.g.,` のようにコンマを追加してください。 <!-- markdownlint-disable-line MD038 -->

![rules/LLPeriod](https://raw.githubusercontent.com/HirokiHamaguchi/latexlint/master/rules/LLPeriod/LLPeriod.png)

参考文献:

[Is a period after an abbreviation the same as an end of sentence period? (Stack Exchange)](https://tex.stackexchange.com/questions/2229/is-a-period-after-an-abbreviation-the-same-as-an-end-of-sentence-period)

### LLRefEq

`.tex`ファイルの`(\ref{eq:`を検出します。代わりに`\eqref{eq:`を使用した方が適切です。このコマンドは参照の周りに自動的に括弧を追加します。

![rules/LLRefEq](https://raw.githubusercontent.com/HirokiHamaguchi/latexlint/master/rules/LLRefEq/LLRefEq.png)

実際に検出したいのは、例えば次のような打ち間違いです。

```tex
From Fig.~\ref{fig:sample} and Eq.~\ref{eq:sample}, we can see that...
```

```txt
From Fig. 1 and Eq. 1, we can see that...
```

多くの場合、数式番号は以下のように(1)などと括弧で括られた形式で参照されることが期待されます。これは標準的なスタイルであり、amsmathパッケージや多くの論文や書籍で一般的に使用されています。

```tex
From Fig.~\ref{fig:sample} and Eq.~(\ref{eq:sample}), we can see that...
From Fig.~\ref{fig:sample} and Eq.~\eqref{eq:sample}, we can see that...
From \cref{fig:sample} and \cref{eq:sample}, we can see that...
```

```txt
From Fig. 1 and Eq. (1), we can see that...
```

しかし、全ての`\ref{eq:`が誤りというわけではなく、意図的に使用される場合もあります。その為、このようなケースを機械的に検出するのは望ましくありません。

そこで予防的な意味合いとして、`(\ref{eq:`を検出し、`\eqref{eq:`の使用を促すことを目的としています。
そうすれば、検出されない`\ref{eq:`のケースを手動で確認し、意図的なものかどうかを判断することができます。
不完全ではありますが、このアプローチはそのような間違いを見落とす可能性を減らすのに役立ちます。

### LLSharp

`.tex`と`.md`ファイルの`\sharp`を検出します。
[番号記号](https://en.wikipedia.org/wiki/Number_sign)には、代わりに`\#`を使用すべきです。

![rules/LLSharp](https://raw.githubusercontent.com/HirokiHamaguchi/latexlint/master/rules/LLSharp/LLSharp.png)

`\sharp`は音楽記号に使用されます。このルールはいくつかのヒューリスティックな条件を満たす場合にのみ報告します。

### LLSI

`.tex`ファイルで`\SI`なしの`KB`、`MB`、`GB`、`TB`、`PB`、`EB`、`ZB`、`YB`、`KiB`、`MiB`、`GiB`、`TiB`、`PiB`、`EiB`、`ZiB`、`YiB`を検出します。
[siunitx](https://ctan.org/pkg/siunitx)パッケージの`\SI{1}{\kilo\byte}`（10^3 byte）や`\SI{1}{\kibi\byte}`（2^{10} byte）のように、`\SI`を使うとよいです。

![rules/LLSI](https://raw.githubusercontent.com/HirokiHamaguchi/latexlint/master/rules/LLSI/LLSI.png)

| Prefix  | Command  | Symbol  | Power |
|:-------:|:--------:|:-------:|:-----:|
|  kilo   |  \kilo   |    k    |   3   |
|  mega   |  \mega   |    M    |   6   |
|  giga   |  \giga   |    G    |   9   |
|  tera   |  \tera   |    T    |  12   |
|  peta   |  \peta   |    P    |  15   |
|  exa    |  \exa    |    E    |  18   |
|  zetta  |  \zetta  |    Z    |  21   |
|  yotta  |  \yotta  |    Y    |  24   |

`m`、`s`、`kg`、`A`、`K`、`mol`、`rad`などの単位にも`\SI`を使うとより良いでしょう。

### LLSortedCites

`.tex`ファイルでソートされていない複数引用を検出します。

`\cite{b,a}`のような複数引用は、ソート順の`[1,2]`ではなく`[2,1]`と表示されることがあります。これは、`unsrt`スタイルのような出現順に番号を付けるスタイルを使用しているかどうかとは無関係の話であることに注意してください。

(実際、私が論文をジャーナルに提出したとき、査読者からこの点についてコメントがありました。これは、`plain`のようなスタイルで特に顕著です。)

このルールはそのようなケースをヒューリスティックに検出します。一般には、`\usepackage{cite}`を使ったり、`\usepackage[sort&compress]{natbib}`を使ったりすることで解決できます。

![rules/LLSortedCites](https://raw.githubusercontent.com/HirokiHamaguchi/latexlint/master/rules/LLSortedCites/LLSortedCites.png)

このルールはヒューリスティックに基づいた検出を行うため、偽陽性が含まれる可能性があります。

ドキュメントクラスが`subfiles`の場合、このルールはスキップされます。

参考文献:

[Numbered ordering of multiple citations (Stack Exchange)](https://tex.stackexchange.com/questions/69230/numbered-ordering-of-multiple-citations)

[Biblatex, numeric style, multicite: Order of references (Stack Exchange)](https://tex.stackexchange.com/questions/130937/biblatex-numeric-style-multicite-order-of-references)

### LLSpaceEnglish

`.tex`と`.md`ファイルの英語文字とインライン数式の間の空白不足を検出します。

![rules/LLSpaceEnglish](https://raw.githubusercontent.com/HirokiHamaguchi/latexlint/master/rules/LLSpaceEnglish/LLSpaceEnglish.png)

ただし、対象のトークンの直後が`th`である場合（例: `\(n\)th`）や、対象のトークンの直前がコマンドである場合（例: `$\backslash$n`）はスキップします。

### LLSpaceJapanese

`.tex`と`.md`ファイルの日本語文字と数式の間の空白の不足を検出します。
このルールはデフォルトで無効です。

### LLT

`.tex`と`.md`ファイルの`^T`を検出します。
行列やベクトルの転置を表すには、代わりに`^\top`や`^\mathsf{T}`を使うのが望ましいです。
このルールはデフォルトで無効です。

![rules/LLT](https://raw.githubusercontent.com/HirokiHamaguchi/latexlint/master/rules/LLT/LLT.png)

そうしないと、変数`T`による累乗と転置を区別できません（累乗には`^{T}`を使えます）。
また、`\sum_{i=1}^T` や `\prod_{i=1}^T` などもエラーとして検出しません。

参考文献:

[What is the best symbol for vector/matrix transpose? (Stack Exchange)](https://tex.stackexchange.com/questions/30619/what-is-the-best-symbol-for-vector-matrix-transpose)

### LLTextLint

`.tex`と`.md`ファイルの疑わしいテキストを検出します。

Web版では、textlintというOSSで用いられている校正ルールを援用し、いくつかの日本語に関する誤りを検出しています。
VS Code版では、主に動作の高速化のために、いくつかのパターンマッチングのみを使用して、誤りと思われるテキストを検出しています。

![rules/LLTextLint](https://raw.githubusercontent.com/HirokiHamaguchi/latexlint/master/rules/LLTextLint/LLTextLint.png)

### LLThousands

`.tex`ファイルで`1,000`のように桁区切りのカンマが誤って使われているケースを検出します。
`1{,}000`を使うか、[icomma](https://ctan.org/pkg/icomma)パッケージを利用するのがよいでしょう。

![rules/LLThousands](https://raw.githubusercontent.com/HirokiHamaguchi/latexlint/master/rules/LLThousands/LLThousands.png)

参考文献:

[avoid space after commas used as thousands separator in math mode (Stack Exchange)](https://tex.stackexchange.com/questions/303110/avoid-space-after-commas-used-as-thousands-separator-in-math-mode)

### LLTitle

`.tex`ファイルの`\title{}`、`\section{}`、`\subsection{}`、`\subsubsection{}`、`\paragraph{}`、`\subparagraph{}`で不適切なタイトルケースを検出します。

例えば、

`The quick brown fox jumps over the lazy dog`

はタイトルケースでは

`The Quick Brown Fox Jumps Over the Lazy Dog`

であるべきです。このようなケースを検出します。

例外やスタイルが多いため、すべての非タイトルケースを検出するのは困難です。好みのスタイルに変換するには、[Title Case Converter](https://titlecaseconverter.com/)や[Capitalize My Title](https://capitalizemytitle.com/)の利用を強く推奨します。

文字列が`to-title-case`（[to-title-case](https://github.com/gouch/to-title-case/tree/master)を基に実装）による`toTitleCase`適用で不変かをテストしています。偽陽性や偽陰性が発生する可能性があります。

参考文献:

[Title Case Capitalization (APA Style)](https://apastyle.apa.org/style-grammar-guidelines/capitalization/title-case)

### LLUnRef

`.tex`ファイルで、図表環境内の`\label{...}`が`\ref{...}`や`\cref{...}`で参照されていない場合を検出します。

このルールは、図表に既にラベルが付いている場合にのみ、未参照のラベルを検出します。ラベルが付いていないこと自体は検出しません。
LaTeXのpreambleがない(つまり、`\begin{document}`がない)ファイルについては、`table` / `table*` 環境だけで構成されている場合に検査対象から外れます。

全ての図表をテキスト内でも明示的に参照することが求められるのは、一般的な媒体物における慣習と異なるので、少々不自然に感じるかもしれません。しかし、学術的な文書では、多くのスタイルガイドやジャーナルで実際に求められています。詳細は参考文献もご覧ください。一例として、以下にAPA 7th Editionのスタイルガイドからの引用を示します。

> General guidelines
> All figures and tables must be mentioned in the text (a "callout") by their number. Do not refer to the table/figure using either "the table above" or "the figure below."

(Citing tables, figures & images: APA (7th ed.) citation guide)

参考文献:

[Is it normal to require to reference all figures and tables in the text? (Academia Stack Exchange)](https://academia.stackexchange.com/questions/220447/is-it-normal-to-require-to-reference-all-figures-and-tables-in-the-text)

### LLURL

`.tex`と`.md`ファイルで、クエリ文字列を含むURLを検出します。

以下のクエリ文字列は不要とみなします:

* ?utm_...=（[Wikipedia](https://en.wikipedia.org/wiki/UTM_parameters)参照）
* ?sessionid=...

以下のクエリ文字列は許可されます:

* `?user=...` (e.g., Google Scholar profile URLs)
* `?q=...` (e.g., search queries)
* `?page=...`
* `?lang=...`

### LLUserDefined

`.tex`と`.md`ファイルで検出する独自の正規表現を定義できます。

詳しくは[LaTeX Lint: Add Custom Detection Rule](#latex-lint-add-custom-detection-rule)を参照してください。

以下にいくつか例を挙げます。

#### 例1: 英字には`\mathrm`を使う

数式中で説明のために英字を使う場合、`\mathrm`の使用を検討してください。

例えば文字`a`が変数ではなく**a**ttractive forceのような意味を持つなら、`f^a(x)`は`f^{\mathrm{a}}(x)`と書くことを検討してください。

![rules/LLUserDefined](https://raw.githubusercontent.com/HirokiHamaguchi/latexlint/master/rules/LLUserDefined/LLUserDefined1.png)

ただし文脈なしでの検出は難しいです。そこで、このようなパターンを検出するために`f\^a`というルールを自分自身で定義することができます。

#### 例2: 適切に定義した演算子を使う

演算子を使うときは`\DeclareMathOperator`で定義するべきです。

例えば`\Box`を[infimal convolution](https://en.wikipedia.org/wiki/Convex_conjugate#Infimal_convolution)として使うなら、演算子として定義すべきです。

```tex
\DeclareMathOperator{\infConv}{\Box}
```

![rules/LLUserDefined](https://raw.githubusercontent.com/HirokiHamaguchi/latexlint/master/rules/LLUserDefined/LLUserDefined2.png)

その後、`\Box`の代わりに`\infConv`を使えます。そして、`\\Box`を正規表現として定義して、このパターンを検出できます。

## コマンドパレット

VS Codeでは、エディタ上のアイコンをクリックするか、コマンドパレット（`Ctrl`+`Shift`+`P`）を開いて`LaTeX Lint`と入力すると、コマンドを実行できます。

![enableDisableButton](https://raw.githubusercontent.com/HirokiHamaguchi/latexlint/master/images/enableDisableButton.png)

![ctrl+shift+P](https://raw.githubusercontent.com/HirokiHamaguchi/latexlint/master/images/ctrl+shift+P.png)

以下では、一部のコマンドについて説明します。

### LaTeX Lint: Add Custom Detection Rule

独自の検出ルールを追加します。
例えば、次の手順で`f^a`を検出できます。

1. 検出したい文字列を選択します（任意）。
2. Add Custom Detection Ruleコマンドを実行します。
3. 指示に従います。
   `string`を選ぶと入力文字列そのものを検出します。
   `Regex`を選ぶと正規表現でパターンを検出します。

以上により、独自のルールを定義できます。

Web版では、ページ下部の`User defined Regex rules`入力欄に正規表現を追加できます。

### LaTeX Lint: Choose Detection Rules

検出するルールを選択します。検出したいルールにチェックを入れてください。

![selectRulesToDetect](https://raw.githubusercontent.com/HirokiHamaguchi/latexlint/master/images/selectRulesToDetect.png)

Web版では、ページ下部の`Disabled rules`チェック欄で個別のルールを無効化できます。

### LaTeX Lint: Rename Command or Label

`\begin{name}`、`\end{name}`、`\label{name}`上で`F2`を押すと名前を変更できます。

![renameCommand](https://raw.githubusercontent.com/HirokiHamaguchi/latexlint/master/images/renameCommand.png)

### LaTeX Lint: Query Wolfram Alpha

式を解くためにWolfram Alphaへクエリを送信します。

1. 解きたい式を選択します。
2. Query Wolfram Alphaコマンドを実行します。
3. Wolfram Alphaのページを確認します。

結果はWolfram Alphaのページで確認できます。式を送信する前に、一部の不要なコマンドは削除されます。

![askWolframAlpha3](https://raw.githubusercontent.com/HirokiHamaguchi/latexlint/master/images/askWolframAlpha3.png)

## ルールの無効化

### LLDisable

ルールを無効化するには、エラーが発生する行の先頭に、LaTeXの場合は`% LLDisable`、Markdownの場合は`<!-- LLDisable -->`を追加してください。

```tex
Line containing an error. % LLDisable
```

```md
Line containing an error. <!-- LLDisable -->
```

ルール全体の有効・無効を切り替えるには、[LaTeX Lint: Choose Detection Rules](#latex-lint-choose-detection-rules)を使用してください。

### LaTeX Lint: Add Exception Word

特定の単語の検出を抑制するために、例外語を追加します。

1. 例外として追加したい単語を選択します（任意）。
2. Add Exception Wordコマンドを実行します。
3. 指示に従います。すると、その単語が例外リストに追加され、対応するルールで無視されるようになります。

Web版では、ページ下部の入力欄から例外語を追加することもできます。

## 注記

[ルール](#ルール)に記載されているように、偽陽性と偽陰性が発生することがあります。いかなる[フィードバック](https://marketplace.visualstudio.com/items?itemName=hari64boli64.latexlint&ssr=false#review-details)、[ご提案](https://github.com/HirokiHamaguchi/latexlint/issues)、[プルリクエスト](https://github.com/HirokiHamaguchi/latexlint/pulls)も歓迎しています。

論文を作成する際は、学会や出版社が指定するスタイルに従ってください。

この拡張機能が、皆様の学術執筆に役立つことを願っています。

## ライセンス

このプロジェクトは複数のコンポーネントで構成されており、異なるライセンスを使用しています:

1. メイン拡張機能 (ルートディレクトリ)
   [MIT License](LICENSE)の下でライセンスされています。
   詳細はLICENSEファイルを参照してください。

   (ライブラリ[to-title-case](https://github.com/gouch/to-title-case/tree/master)もMIT Licenseです。)

2. Web コンポーネント (latexpages repository)
   Apache License 2.0 の下でライセンスされています。
   詳細は latexpages repository を参照してください。

   Webコンポーネントには以下を含みます:
   * textlint (MIT License)
   * kuromoji.js (Apache License 2.0)

## 謝辞

本拡張機能ではこれらのツールを直接使用していませんが、一部の機能は以下の優れたLaTeXチェックツールに着想を得ています。

* LaTeXパッケージ [chktex](https://ctan.org/pkg/chktex)（GNU General Public License version 2 以降）
* LaTeX向けリンター [latexcheck](https://github.com/dainiak/latexcheck)（MIT License）

また、一部の機能は以下のVS Code拡張機能とも共通点があります。

* VS Code拡張機能 [Markdownlint](https://marketplace.visualstudio.com/items?itemName=DavidAnson.vscode-markdownlint)
* VS Code拡張機能 [LaTeX Begin End Auto Rename](https://marketplace.visualstudio.com/items?itemName=wxhenry.latex-begin-end-auto-rename)

これらのツールの開発者の皆様に、心より感謝いたします。

<!-- markdownlint-disable MD041 -->

Detect wrong article usage in `.tex` and `.md` files.

![rules/LLArticle](https://raw.githubusercontent.com/HirokiHamaguchi/latexlint/master/rules/LLArticle/LLArticle.png)

Examples are as follows:

1. Single letters:
   * NG: `a $a$` → OK: `an $a$`
   * NG: `a $n$` → OK: `an $n$`
   * NG: `a $x$` → OK: `an $x$`
   * NG: `an $u$` → OK: `a $u$`

2. Abbreviations:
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

3. LaTeX commands:
   * NG: `a $\varepsilon$` → OK: `an $\varepsilon$`
   * NG: `an $\beta$` → OK: `a $\beta$`
   * NG: `a $\mathbb{R}$-valued` → OK: `an $\mathbb{R}$-valued`
   * NG: `a $L^1$` → OK: `an $L^1$`
   * NG: `a $\ell^2$` → OK: `an $\ell^2$`
   * NG: `a $\mathcal{L}^\infty$` → OK: `an $\mathcal{L}^\infty$`

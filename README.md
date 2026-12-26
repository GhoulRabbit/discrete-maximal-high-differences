# Sharp high-order differences of discrete maximal functions on indicators

Zirun Nie · Qiuzhen College, Tsinghua University · Version 1.0, 26 December 2026

[Paper](paper.pdf) · [Source](paper.tex) · [Checksums](SHA256SUMS)

We determine the sharp constants of the discrete maximal inequalities on indicator functions for every order k ≥ 32768 and every 1 ≤ p ≤ ∞. The exponential bases are sec(π/8), sec(π/8) and √2.

The eight-periodic example for the uncentered operator comes from the original paper. Our result proves its optimality in the stated range, and gives the sharp constants for the centered and one-sided operators.

## Verification

Compile paper.tex with XeLaTeX until the references stabilize. The fonts are Times New Roman and TeX Gyre Termes Math. The paper gives mathematical proofs. This version does not include a Lean formalization.

Running `node verify.cjs` with Node.js reproduces [the finite checks](verification.txt) for the two polynomials, the order cutoff and 186 word and operator pairs.

## Problem and version links

[Liao, Madrid, Palsson and Weigt, equation (2.3)](https://arxiv.org/pdf/2607.10753v2#page=7) · [Paper page](https://ghoulrabbit.github.io/discrete-maximal-high-differences/) · [Version 1.0](https://github.com/GhoulRabbit/discrete-maximal-high-differences/tree/v1.0) · [Citation](CITATION.cff)

What is the sharp exponential growth of the high-order difference constants for discrete maximal functions on indicator functions? The ratios on the periodic words 11100100, 00011011 and 1100 give the exact constants for the uncentered, centered and one-sided operators, respectively. At finite p long truncations approach these ratios. We prove rigidity, stability and monotonicity for the two symmetric operators in the stated range.

离散极大函数作用于指示函数后，高阶差分的最佳常数怎样增长？对 k ≥ 32768、所有 1 ≤ p ≤ ∞，三个周期词给出非中心、中心和单侧算子的精确常数，前两者的指数底均为 sec(π/8)。

Zirun Nie. Sharp high-order differences of discrete maximal functions on indicators. Preprint, version 1.0, 26 December 2026. https://github.com/GhoulRabbit/discrete-maximal-high-differences/tree/v1.0

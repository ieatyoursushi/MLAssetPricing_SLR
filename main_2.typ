// ============================================================
//  APA 7 Student Paper — Systematic Literature Review
//  Compile: typst compile main_2.typ   (see WORKFLOW.md)
// ============================================================

// ── Page layout ────────────────────────────────────────────
#set page(
  paper: "us-letter",
  margin: 1in,
  // Top-right page number on every page
  header: context align(right, counter(page).display()),
)

// ── Typography ─────────────────────────────────────────────
#set text(
  font: ("Times New Roman", "Libertinus Serif", "Times"),
  size: 12pt,
)

// APA double spacing:  12 pt font + 1.3 em leading ≈ 27.6 pt
// baseline-to-baseline, matching Word's "double space" at 12 pt.
#set par(
  leading: 1.3em,
  spacing: 1.3em,
  // all: true → indent applies after headings too (Typst 0.12+)
  first-line-indent: (amount: 0.5in, all: true),
  justify: false,
)

// ── Heading style — APA 7 Level 1 (centered, bold) ─────────
// above/below use the same double-spaced line height so the heading
// sits inside the flow without crowding the text above or below it.
#show heading.where(level: 1): it => block(
  above: 1.3em,
  below: 1.3em,
  width: 100%,
  align(center, text(weight: "bold", it.body)),
)

// ── Convenience: non-indented paragraph ────────────────────
#let noindent(body) = {
  set par(first-line-indent: 0pt)
  body
}

// ── Math helpers ────────────────────────────────────────────
// Upright differential "d" for integrals and SDEs
#let dif = $upright(d)$

// ============================================================
//  TITLE PAGE
// ============================================================
#v(2.5in)
#align(center)[
  #text(weight: "bold")[
    From Mechanistic Models to Machine Learning: Prediction,
    Interpretability, and Economic Understanding in Empirical Asset
    Pricing
  ]

  #v(2em)

  Gabriel Kung

  #v(0.5em)

  University of California, Santa Barbara

  #v(0.5em)

  WRIT 109ST

  #v(0.5em)

  Dr. Chenoweth

  #v(0.5em)

  May 2026
]

#pagebreak()

// ============================================================
//  ABSTRACT
// ============================================================
#align(center, text(weight: "bold")[Abstract])

#noindent[
Machine learning has become increasingly important in empirical asset
pricing because it can improve the prediction of expected returns, risk
premia, and portfolio performance. Traditional asset-pricing models, such
as the Capital Asset Pricing Model and factor models, are often more
interpretable because they are built from economic assumptions about risk,
equilibrium, and investor behavior. However, these models are too
restrictive to capture the nonlinear and high-dimensional structure of real
financial markets. This systematic literature review examines the shift
from traditional theory-driven models toward emerging machine
learning-based approaches of modeling in empirical asset pricing. Using the
work of @gu2020 as a foundational source, the review compares predictive
performance, interpretability, economic structure, and implementation
constraints across recent studies. The literature suggests that machine
learning has clearly improved predictive modeling, but its contribution to
economic understanding is still debated. Recent research attempts to bridge
this gap through economic restrictions, factor-model structure, uncertainty
quantification, and implementation-aware testing.
]

#pagebreak()

// ============================================================
//  BODY — title repeated per APA 7
// ============================================================
#align(center, text(weight: "bold")[
  From Mechanistic Models to Machine Learning: Prediction,
  Interpretability, and Economic Understanding in Empirical Asset Pricing
])

// ============================================================
= 0. Methods
// ============================================================

This review began with #cite(<gu2020>, form: "prose") as a foundational
source, selected because it provides the most comprehensive comparative
analysis of machine learning methods in empirical asset pricing to date.
Additional sources were identified through backward citation tracing from
that paper and forward citation tracing of works that cite it,
supplemented by targeted searches in \[Google Scholar / SSRN / NBER
Working Papers\] using terms such as "machine learning asset pricing,"
"return prediction interpretability," and "mechanistic models in
finance/asset pricing." Sources were included if they addressed the
prediction or interpretation of asset returns using either machine
learning methods or traditional theory-driven models, and if they were
published or circulated as working papers between 2019 and 2025. Sources
focused exclusively on macroeconomic forecasting, non-equity asset classes
unrelated to the core question, or purely methodological statistics without
financial application were excluded. Retained sources were classified by
role --- defined as foundational, core, supporting, and background ---
according to how directly they bear on the central research question.

// ============================================================
= 1. Introduction and Background: Empirical Asset Pricing
// ============================================================

Empirical asset pricing is concerned with explaining and predicting
expected returns on financial assets. One of the most central questions
this field asks is why some assets earn higher returns than others. In
traditional financial economics, this question is often answered through
models that connect expected returns to risk. For example, the Capital
Asset Pricing Model links expected return to exposure to market risk, while
later factor models extend this logic by adding sources of return variation
such as size, value, momentum, profitability, or investment.

In this sense, empirical asset pricing has always had two goals. The first
is *prediction*: estimating future returns or risk premia. The second is
*explanation*: understanding why those returns arise. These goals are
related, but they are not identical. A model can predict returns without
clearly explaining the economic mechanism behind the prediction. Likewise,
a model can offer a simple economic explanation while failing to predict
returns accurately in the actual environment. Machine learning has intensified the scale of this tradeoff. ML models are
attractive because they can approximate complex relationships that
traditional linear models may miss. In asset pricing, this is often written
as the problem of estimating an unknown expected-return function:

$
  E_t (r_(i,t+1)) = g^* (z_(i,t)),
$

where $r_(i,t+1)$ is the future return of asset $i$, $z_(i,t)$ is a
vector of predictors known at time $t$, and $g^* (dot)$ is the unknown
function relating predictors to expected returns. Traditional models impose
a relatively simple form on $g^* (dot)$, while machine learning models
attempt to approximate it more flexibly. This review asks: 

*After machine learning achieved predictive success in
empirical asset pricing, how is the field attempting to recover
interpretability, uncertainty quantification, robustness, and economic
structure?*

// ============================================================
= 2. Traditional Theory-Driven Models and Their Assumptions
// ============================================================

Before comparing theory-driven models with machine learning, it helps to
begin with the simplest idea of a function. A real-valued function maps an
input to a real number:

$
  f: X -> RR.
$
#noindent[
For instance, $X$ is a real-valued input vector space $f: RR^n -> RR$.
This is where most financial models live.
]
#noindent[
A real example would be if $x$ represents an asset's risk exposure, a
model may try to map that input to an expected return:
]
$
  f(x) = bb(E)[R | X = x],
  quad bb(E)[R | X = x] in RR,
  quad R in RR.
$
#noindent[
where, formally, let $(Omega, cal(F), bb(P))$ be a probability space
consisting of:
]
+ $Omega$: the sample space (set of all possible future outcomes),
+ $cal(F)$: a $sigma$-algebra on $Omega$ (collection of measurable
  events),
+ $bb(P): cal(F) -> [0,1]$: a probability measure. That is, $bb(P)$ is a
  function that assigns to each event $A in cal(F)$ a probability
  $bb(P)(A) in [0,1]$, such that:
  - $bb(P)(Omega) = 1$,
  - Countable additivity: for disjoint
    $A_1, A_2, dots in cal(F)$,
    $bb(P)(union.big_(i=1)^infinity A_i) = sum_(i=1)^infinity bb(P)(A_i)$.
#noindent[    
Define $X: Omega -> RR^n$ as a random vector of risk exposures and
$R: Omega -> RR$ as a measurable function (a random variable).
]
#noindent[
The unconditional expectation for return is
]
$
  bb(E)[R]
    = integral_Omega R(omega) thin dif bb(P)(omega),
$
#noindent[
which exists and is finite if $bb(E)[|R|] < infinity$, and in that case
$bb(E)[R] in RR$.
]
#noindent[
The conditional expectation $bb(E)[R | X = x]$ is defined via the
conditional probability measure form $bb(P)(dot | X = x)$, yielding the
Lebesgue integral form:
]
$
  bb(E)[R | X = x]
    = integral_Omega R(omega) thin dif bb(P)(omega | X = x),
$
#noindent[
which is a real number provided the conditional expectation exists and is
finite.
]

\

Traditional financial models specify the form of this function in advance
and can be rigorously defined, where data cannot be used to discover any
other possible relationships. Instead, these models begin with baseline
assumptions about risk, markets, uncertainty, or equilibrium, which results
in a mathematically structured model built from and restricted by those
assumptions. In empirical asset pricing, the most famous example of this traditionality
is found in the Capital Asset Pricing Model, in which CAPM states that
expected excess return is related to the amount of exposure to market risk:

$
  E[R_i] - R_f = beta_i (E[R_m] - R_f) + epsilon,
$

where $E[R_i]$ is the expected return of asset $i$, $R_f$ is the risk-free
rate, $E[R_m]$ is the expected market return, and $beta_i$ measures
exposure to market risk. The model is interpretable because it gives a
clear economic explanation: assets with higher market risk should earn
higher expected returns. The limitations of this type of model are that
clarity depends on restrictive assumptions, including linearity and the
idea that market exposure is the sole source of expected return. Factor models extend the idea of this structure by adding more explanatory
variables. A simplified factor model can be written as

$
  R_i - R_f
    = alpha_i + beta_(i 1) F_1 + beta_(i 2) F_2
      + dots.c + beta_(i k) F_k + epsilon_i,
$
#noindent[
or in transpose form:
]
$
  R_i - R_f = alpha_i + bold(beta)_i^top bold(F) + epsilon_i,
$

$
  bold(beta)_i = (beta_(i 1), beta_(i 2), dots.c, beta_(i k))^top in RR^k
  quad "and" quad
  bold(F) = (F_1, F_2, dots.c, F_k)^top in RR^k.
$
#noindent[
The dot product is defined as:
]
$
  bold(beta)_i^top bold(F)
    = sum_(j=1)^k beta_(i j) F_j in RR.
$

Thus, $bold(beta)_i^top bold(F)$ is a scalar, $alpha_i in RR$ is the
intercept, $epsilon_i in RR$ is the error term, and $R_i - R_f in RR$ is
the excess return. The $F_k$ terms represent a $k$-number of factors such
as size, value, momentum, profitability, or investment. These models remain
relatively interpretable because the factors are usually connected to
economic ideas, but they still impose structure by selecting a limited set
of predictors and assuming relatively stable relationships.

A related example from mathematical finance is the Black--Scholes model for
options pricing. Unlike CAPM, which focuses on expected stock returns,
Black--Scholes prices derivatives whose payoff depends on an underlying
asset. The model assumes that the asset price follows a stochastic process,
specifically geometric Brownian motion:

$
  dif S_t = mu S_t dif t + sigma S_t dif W_t,
$
#noindent[
where:
]
- $S_t: Omega -> RR$ (asset price at time $t$)
- $mu, sigma in RR$ (drift and volatility parameters)
- $T in RR^+$ (terminal time)
- $W_t: Omega times [0,T] -> RR$ (Brownian motion)
- $dif W_t tilde cal(N)(0, dif t)$ (normally distributed shock with mean
  $0$ and variance $dif t$ at an infinitesimal level)
- $dif W_t in RR$
#noindent[
These assumptions lead to the Black--Scholes partial differential equation:
]
$
  (diff V) / (diff t)
  + 1/2 sigma^2 S^2 (diff^2 V) / (diff S^2)
  + r S (diff V) / (diff S)
  - r V = 0.
$

Here, the function of interest is mapped as $V: RR^2 -> RR$, where
$V(t, S)$ maps the current time $t$ and asset price $S$ to an option
price. The domain is $(t, S) in RR^2$ (with $t in [0, T]$ and $S > 0$),
and the codomain is $RR$ (the option's fair price). The sensitivity of $V$
to changes in its inputs is captured by the "Greeks," which are the
respective partial derivatives:

$
  Delta = (diff V) / (diff S), quad
  Gamma = (diff^2 V) / (diff S^2), quad
  Theta = (diff V) / (diff t), quad
  nu = (diff V) / (diff sigma), quad
  rho = (diff V) / (diff r).
$

Each Greek measures a specific type of risk: $Delta$ is price sensitivity
to the underlying asset, $Gamma$ is curvature of that sensitivity, $Theta$
is time decay, and so on. As with the CAPM-style mapping
$f(x) = bb(E)[R | X = x]$, the functional form of $V(t, S)$ and its
derivatives is imposed by theory, not discovered by data. The Black--Scholes
model thus exemplifies a traditional theory-driven approach: strong
assumptions (geometric Brownian motion, no arbitrage, continuous hedging)
yield a closed-form PDE whose solution determines how changes to
$(t, S) in RR^2$ alter the output option price. Compared to real market
conditions, markets have significant friction, price jumps, heavy tails,
and non-constant volatility.

These examples show the main strengths and weaknesses of theory-driven
models. They are deeply understandable because their mathematical structure
is specified in advance and tied to economic reasoning. However, that same
structure can make them too rigid for real financial markets, which are
noisy, nonlinear, and affected by changing regimes. In statistical learning
terms, theory-driven models may have higher bias because they simplify the
true data-generating process too much. The central question for this review
is whether machine learning can improve prediction while preserving some of
the interpretability and economic structure that traditional models provide.

// ============================================================
= 3. Machine Learning-Based Approaches to Prediction
// ============================================================

Machine learning approaches enter empirical asset pricing from the opposite
direction of the models in Section 2. Rather than beginning with a small
number of theoretically chosen variables and a fixed functional form, ML
methods let the data shape the relationship between predictors and returns,
allowing the natural accommodation of higher-dimensional predictor sets,
nonlinear effects, and interactions. Two recent surveys frame the scope of
this shift. #cite(<hoang2023>, form: "prose") distinguish two fundamentally
different uses of ML in finance: supervised learning, which has the main
goal of prediction accuracy, and unsupervised learning, which recovers
latent structure through methods such as dimensionality reduction. This
distinction matters because empirical asset pricing draws on both, often
hand-in-hand. #cite(<kelly2023>, form: "prose") provide the broader
synthesis, written explicitly for financial economists, statisticians, and
machine learners at once, organizing the field around the theoretical
benefits of highly parameterized models, return predictability, factor
pricing, and the stochastic discount factor. Together with
#cite(<gu2020>, form: "prose"), these works serve as the backbone
references for this review.

#cite(<gu2020>, form: "prose") provide the foundational empirical basis for
this review. Comparing penalized regressions, regression trees, random
forests, gradient boosting, and neural networks, they find that ML improves
out-of-sample prediction of risk premia, with the largest gains accruing to
methods that capture nonlinear relationships and predictor interactions,
tracing the strongest performance to trees and neural networks. The
critical review of #cite(<bagnara2024>, form: "prose") organizes this same
body of work into five families of ML methods: regularization, dimension
reduction, trees and random forests, neural networks, and comparative
analyses. The adoption of this framework signals the field's concern with
economic interpretation rather than raw accuracy alone.
#noindent[
A machine learning model can be represented generally as
]
$
  hat(r)_(i,t+1) = hat(g)(z_(i,t)),
$

where $z_(i,t) in RR^n$ is a vector of firm characteristics or features at
time $t$, and $hat(g): RR^n -> RR$ is a function _estimated from data_
(not imposed by theory). The "hat" notation emphasizes that $hat(g)$ is an
empirical approximation of the true, unknown function $g^*$. Unlike the
theoretically fixed $f$ in CAPM or the PDE-derived $V$ in Black--Scholes,
$hat(g)$ is flexible, with its form discovered through minimization of a
loss function on training data.

The flexibility of ML models extends beyond the cross-section of stock
returns. #cite(<christensen2023>, form: "prose") show that ML methods
forecasting realized variance of Dow Jones constituents are competitive
with and beat the Heterogeneous Autoregressive (HAR) volatility forecasting
model, with gains growing at longer horizons because ML better approximates
the long-memory persistence of realized variance. In the derivatives
setting, #cite(<bali2023>, form: "prose") extend ML predictability to
option returns using more than twelve million observations, finding that
allowing for nonlinearities significantly improves out-of-sample
option-return prediction and produces economically sizable long--short
profits even net of transaction costs. These results show that the
predictive advantage of empirical models is not confined to equity
cross-sections; it appears precisely in domains where the mechanistic
models of Section 2 impose their strongest assumptions.

This marks the second side of the tradeoff introduced in Section 1. ML
models can reduce the structural bias of theory-driven models by
approximating $g^*$ more flexibly, but they introduce risks of overfitting
and reduced interpretability. Modern implementations control overfitting
through regularization, cross-validation, and out-of-sample testing; even
when overfitting is controlled, interpretability remains a separate and
unresolved problem.

// ============================================================
= 4. Comparative Performance: Prediction Versus Explanation
// ============================================================

The sources in this systematic review converge on a settled finding: flexible
models improve prediction in empirical asset pricing, established by the
results of #cite(<gu2020>, form: "prose"). #cite(<kelly2024virtue>, form: "prose")
strengthen it theoretically by proving that "simple" low-parameter models
systematically understate return predictability relative to "complex"
models in which the number of parameters exceeds the number of
observations, a result #cite(<kelly2023>, form: "prose") situate within a
broader theory of why high-parameterization helps in low signal-to-noise
financial settings. #cite(<howard2024>, form: "prose") shows that the gains
are sensitive to the empirical pipeline itself: training group-specific
models or predicting relative rather than absolute returns changes measured
performance, so ML results depend on modeling choices, not only on the
model class. The predictive advantage also generalizes beyond the U.S.
market: #cite(<park2025>, form: "prose") find that nonlinear ML models
outperform a simple size--value--momentum benchmark out-of-sample in the
Korean market, evidence that the core finding is not an artifact of a
single market's data.

This complicates a naive bias--variance reading. It is tempting to label
traditional models high-bias and interpretable and ML models high-variance
and opaque. That analogy is useful but incomplete: the recent literature
does not locate ML's principal weakness in uncontrolled overfitting.
Instead, the field increasingly asks which _forms_ of complexity are
useful, robust, and economically meaningful --- exactly the question
#cite(<kelly2024virtue>, form: "prose") make precise.
#noindent[
This leads to the most centralized relationship of this review:
]
$
  "Prediction accuracy" != "economic understanding."
$

A model can forecast returns accurately without identifying whether the
predictability reflects risk compensation, behavioral mispricing, liquidity
frictions, or data-mined patterns. This matters in economics specifically,
where researchers care about mechanisms, not only forecasts. The
distinction also generalizes to adjacent fields such as medicine,
environmental science, biology, and policy research, where predictive
accuracy is valuable but researchers still need to know whether a model has
identified causes, mechanisms, or stable relationships. Asset pricing is a
useful case study because the predictive objective is unusually clear while
the underlying system is noisy, adaptive, partially non-deterministic, and
difficult to interpret.

// ============================================================
= 5. Limitations of ML Models and the Recovery of Economic Structure
// ============================================================

Even when an ML model has sufficient prediction accuracy, a progression of
obstacles stands between accurate prediction and trustworthy knowledge. The
critical review of #cite(<bagnara2024>, form: "prose") of the ML
asset-pricing literature is notable precisely because it frames these
obstacles in terms of economic interpretation rather than just statistical
accuracy.

The first obstacle is interpretability, which is specifically prevalent in
neural networks, random forests, and boosted trees, models that exploit
patterns across hundreds of variables for accuracy. The patterns utilized
rarely translate into meaningful economic interpretability. A mechanistic
model can state the relationship between returns and factors like market
exposure or value characteristics; a neural network may predict better
while offering far less account of why. The most direct response in the
literature is structural: rather than trying to interpret a black-box model
after the fact, #cite(<giglio2022>, form: "prose") review how factor models
and ML can be integrated so that ML estimates factors, risk exposures, and
stochastic discount factors within a framework that preserves economic
organization. #cite(<shi2025>, form: "prose") extends this further,
proposing a unified SDF-based hybrid that explicitly targets
interpretability as a design criterion rather than a post-hoc concern.

The second obstacle is robustness and implementation.
#cite(<avramov2023>, form: "prose") show that ML predictability is
concentrated in microcaps, distressed firms, and high-volatility states but
deteriorates once realistic trading costs and position-based constraints are
imposed. A model can succeed in a statistical backtest and fail under
implementable conditions due to the complex and constantly changing regimes
of the market. #cite(<blitz2023term>, form: "prose") found a correlation
between one-month-horizon ML strategies that appeared strong gross of costs
and approximately zero alpha net of costs in the post-2004 period, while
longer-horizon strategies with more careful portfolio construction recover
net alpha. #cite(<blitz2023advance>, form: "prose") reinforce this from a
practitioner standpoint, assessing with skepticism the common claim that ML
delivers spectacular performance improvements in asset management. A
forecast must survive the path from signal to realized return before it
constitutes useful knowledge.

The third obstacle is uncertainty. #cite(<liao2025>, form: "prose") address
this by constructing forecast confidence intervals for neural-network return
predictions and embedding them in an uncertainty-averse investment
framework. A scalar prediction does not communicate how confident the model
should be, and that gap matters for position sizing and risk management.
#cite(<bali2023>, form: "prose") however provide an important counterpoint:
by tracing strong ML option-return predictability to informational frictions
and mispricing rather than leaving it as an unexplained output, they
demonstrate that a flexible empirical model's predictions can be
interrogated for mechanism. Together, these responses suggest the field is
moving not toward replacing economic structure with ML but toward a form of
hybridity that combines empirical flexibility with interpretability,
economic constraints, and quantified uncertainty.

// ============================================================
= 6. Discussion and Conclusion
// ============================================================

The literature reviewed here suggests that "Does machine learning improve
asset pricing?" is no longer the most useful question. ML's predictive
advantage over traditional linear models is well established by
#cite(<gu2020>, form: "prose"), reinforced theoretically by
#cite(<kelly2024virtue>, form: "prose") and #cite(<kelly2023>, form: "prose"),
and shown to generalize across markets by
#cite(<park2025>, form: "prose"). The sharper question is what _kind_ of
knowledge ML contributes --- one that is still widely debated. Accurate
forecasts do not by themselves reveal whether predictability reflects risk
compensation, mispricing, liquidity frictions, or data-mined structure;
prediction and economic understanding are distinct objectives, yet they are
not fully separable. Recent work narrows the gap through factor structure
#cite(<giglio2022>); #cite(<shi2025>), economic restrictions
#cite(<avramov2023>), mechanism recovery #cite(<bali2023>),
uncertainty quantification (#cite(<liao2025>), and implementation-aware
evaluation #cite(<blitz2023term>); #cite(<blitz2023advance>).

These findings carry different implications for adjacent fields, which
matters for an interdisciplinary readership. For financial economists, ML
sharpens the _measurement_ of risk premia, but a theoretical basis remains
necessary to interpret _why_ those premia exist. For machine learning and
statistics, asset pricing is a demanding test case: the data is noisy,
adaptive, and stochastic, which makes model evaluation, uncertainty, and
inference unusually hard which is a point both #cite(<bagnara2024>) and
#cite(<kelly2023>) iterate. For practitioners such as quants, the binding
question is whether predictive gains survive transaction costs and other
portfolio constraints to become realized returns. The same trade-off
between predictive accuracy and mechanistic interpretability recurs in
other scientific fields; the broader AI/ML forecasting literature
#cite(<rezaei2025>) shows how widely shared the problem is, which is
what makes asset pricing a useful case study for the uses and progression
of empirical modeling in general.

// ============================================================
//  REFERENCES
// ============================================================
#bibliography("references.bib", style: "apa", title: "References")

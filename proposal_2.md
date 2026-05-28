# **From Mechanistic Models to Machine Learning: Prediction, Interpretability, and Economic Understanding in Empirical Asset Pricing**

---

## Abstract

Machine learning has become increasingly important in empirical asset pricing because it can improve the prediction of expected returns, risk premia, and portfolio performance. Traditional asset-pricing models, such as the Capital Asset Pricing Model and factor models, are often more interpretable because they are built from economic assumptions about risk, equilibrium, and investor behavior. However, these models are too restrictive to capture the nonlinear and high-dimensional structure of real financial markets. This systematic literature review examines the shift from traditional theory-driven models toward emerging machine learning-based approaches of modeling in empirical asset pricing. Using Gu, Kelly, and Xiu’s work as a foundational source, the review compares predictive performance, interpretability, economic structure, and implementation constraints across recent studies. The literature seems to suggest that machine learning has clearly improved predictive modeling, but its contribution to economic understanding is still debetable. Recent research attempts to bridge this gap through economic restrictions, factor-model structure, uncertainty quantification, and implementation-aware testing.

---
# 0. Methods
This review began with Gu, Kelly, and Xiu (2020) as a foundational source, selected because it provides the most comprehensive comparative analysis of machine learning methods in empirical asset pricing to date. Additional sources were identified through backward citation tracing from that paper and forward citation tracing of works that cite it, supplemented by targeted searches in [Google Scholar / SSRN / NBER Working Papers] using terms such as "machine learning asset pricing," "return prediction interpretability," and "mechanistic models in finance/asset pricing." Sources were included if they addressed the prediction or interpretation of asset returns using either machine learning methods or traditional theory-driven models, and if they were published or circulated as working papers between 2019 and 2025. Sources focused exclusively on macroeconomic forecasting, non-equity asset classes unrelated to the core question, or purely methodological statistics without financial application were excluded. Retained sources were classified by role defined as foundational, core, supporting, and background according to how directly they bear on the central research question.


# 1. Introduction and Background: Empirical Asset Pricing

Empirical asset pricing is concerned with explaining and predicting expected returns on financial assets. One of the most central questions this field asks is why some assets earn higher returns than others. In traditional financial economics, this question is often answered through models that connect expected returns to risk. For example, the Capital Asset Pricing Model links expected return to exposure to market risk, while later factor models extend this logic by adding sources of return variation such as size, value, momentum, profitability, or investment.

In this sense, empirical asset pricing has always had two goals. The first is **prediction**: estimating future returns or risk premia. The second is **explanation**: understanding why those returns arise. These goals are related, but they are not identical. A model can predict returns without clearly explaining the economic mechanism behind the prediction. Likewise, a model can offer a simple economic explanation while failing to predict returns accurately in the actual raw enviornment.

Machine learning has intensified the scale of this tradeoff. ML models are attractive because they can approximate complex relationships that traditional linear models may miss. In asset pricing, this is often written as the problem of estimating an unknown expected-return function:

$$
E_t(r_{i,t+1}) = g^*(z_{i,t}),
$$

where $r_{i,t+1}$ is the future return of asset $i$, $z_{i,t}$ is a vector of predictors known at time $t$, and $g^*(\cdot)$ is the unknown function relating predictors to expected returns. Traditional models impose a relatively simple form on $g^*(\cdot)$, while machine learning models attempt to approximate it more flexibly.

This review asks: **After machine learning achieved predictive success in empirical asset pricing, how is the field attempting to recover interpretability, uncertainty quantification, robustness, and economic structure?**

---

# 2. Traditional Theory-Driven Models and Their Assumptions

Before comparing theory-driven models with machine learning, it helps to begin with the simplest idea of a function. A real-valued function maps an input to a real number:

$$
f: X \to \mathbb{R}. 
$$
for instance $X$ is a real-valued input vector space $f: \mathbb{R^n}\to\mathbb{R}$. This is where most financial models live in.

A real example would be if $x$ represents an asset’s risk exposure, a model may try to map that input to an expected return with random variable $R$:

$$
f(x) = \mathbb{E}[R \mid X = x], \quad \mathbb{E}[R \mid X = x] \in \mathbb{R}, \quad R\in\mathbb{R}.
$$
where, formally: 
Let $(\Omega, \mathcal{F}, \mathbb{P})$ be a probability space consisting of:
1. $\Omega$: the sample space (set of all possible future outcomes),
2. $\mathcal{F}$: a $\sigma$-algebra on $\Omega$ (collection of measurable events),
3. $\mathbb{P}: \mathcal{F} \to [0,1]$: a probability measure. That is, $\mathbb{P}$ is a function that assigns to each event $A \in \mathcal{F}$ a probability $\mathbb{P}(A) \in [0,1]$, such that:
   - $\mathbb{P}(\Omega) = 1$,
   - Countable additivity: for disjoint $A_1, A_2, \dots \in \mathcal{F}$, $\mathbb{P}(\bigcup_{i=1}^\infty A_i) = \sum_{i=1}^\infty \mathbb{P}(A_i)$.

Define $X: \Omega \to \mathbb{R}^n$ as a random vector of risk exposures and $R: \Omega \to \mathbb{R}$ as a measurable function (a random variable). 

The unconditional expectation for return is
$$
\mathbb{E}[R] = \int_{\Omega} R(\omega) \, d\mathbb{P}(\omega),
$$
which exists and is finite if $\mathbb{E}[|R|] < \infty$, and in that case $\mathbb{E}[R] \in \mathbb{R}$.

The conditional expectation $\mathbb{E}[R \mid X = x]$ is defined via the conditional probability measure $\mathbb{P}(\cdot \mid X = x)$, yielding the Lebesgue integral form:
$$
\mathbb{E}[R \mid X = x] = \int_{\Omega} R(\omega) \, d\mathbb{P}(\omega \mid X = x),
$$
which is a real number provided the conditional expectation exists and is finite.

Traditional financial models like this as shown above specify the form of this function in advance and can be rigorously defined, where data can't be used to discover any other possible relationships. Instead, these models begin with baseline assumptions about risk, markets, uncertainty, or equilibrium, which results in a mathematically structured model built off of and restricted by those assumptions.

In empirical asset pricing, the most famous example of this traditionality found in the Capital Asset Pricing Model, in which CAPM states that expected excess return is related to the amount of exposure to market risk:

$$
E[R_i] - R_f = \beta_i(E[R_m] - R_f) + \epsilon,
$$

where $E[R_i]$ is the expected return of asset $i$, $R_f$ is the risk-free rate (think of bonds/savings yield), $E[R_m]$ is the expected market return, and $\beta_i$ measures exposure to market risk. The model is interpretable because it gives a clear economic explanation: assets with higher market risk should earn higher expected returns along a mathematical explanation, the form representing the familiar mathematical definition of a linear function  $y = mx + b$. The limitations of this type of model is that clarity depends on restrictive assumptions, which includes this form of linear behavior (linearity) and the idea that market exposure is the central source of expected return.

Factor models extend the idea of this structure by adding more explanatory variables. A simplified factor model can be written as

$$
R_i - R_f = \alpha_i + \beta_{i1}F_1 + \beta_{i2}F_2 + \cdots + \beta_{ik}F_k + \epsilon_i,
$$
or usually written as a transpose relationship: 
$$
R_i - R_f = \alpha_i + \boldsymbol{\beta}_i^\top \mathbf{F} + \epsilon_i, \quad \text{where:}
$$
$$
\boldsymbol{\beta}_i = (\beta_{i1}, \beta_{i2}, \dots, \beta_{ik})^\top \in \mathbb{R}^k \quad \text{and} \quad \mathbf{F} = (F_1, F_2, \dots, F_k)^\top \in \mathbb{R}^k.
$$

The dot product is defined as:
$$
\boldsymbol{\beta}_i^\top \mathbf{F} = \sum_{j=1}^k \beta_{ij} F_j \in \mathbb{R}.
$$

Thus, $\boldsymbol{\beta}_i^\top \mathbf{F}$ is a scalar, $\alpha_i \in \mathbb{R}$ is the intercept, $\epsilon_i \in \mathbb{R}$ is the error term, and $R_i - R_f \in \mathbb{R}$ is the excess return.

where the $F_k$ terms represent a k-number of factors such as size, value, momentum, profitability, or investment. These models remain relatively interpretable because the factors are usually connected to economic ideas, but they still impose structure by selecting a limited set of predictors and assuming relatively stable relationships.

A related example from mathematical finance is the Black–Scholes model for options pricing. Unlike CAPM, which focuses on expected stock returns, Black–Scholes prices derivatives whose payoff depends on an underlying asset. The model assumes that the asset price follows a stochastic process such as geometric Brownian motion:

$$
dS_t = \mu S_t dt + \sigma S_t dW_t,
$$
- $S_t: \Omega \to \mathbb{R}$ (asset price at time $t$)
- $\mu, \sigma \in \mathbb{R}$ (drift and volatility parameters)
- $T \in \mathbb{R}^+$ (terminal time)
- $W_t: \Omega \times [0,T] \to \mathbb{R}$ (Brownian motion)
- $dW_t \sim \mathcal{N}(0, dt)$ (normally distributed shock with mean $0$ and variance $dt$ at an infinitesimal level)
- $dW_t \in \mathbb{R}$

These assumptions lead to the Black–Scholes partial differential equation:

$$
\frac{\partial V}{\partial t} + \frac{1}{2}\sigma^2 S^2 \frac{\partial^2 V}{\partial S^2} + rS\frac{\partial V}{\partial S} - rV = 0.
$$

Here, the function of interest is mapped as $V: \mathbb{R}^2 \to \mathbb{R}$, where $V(t, S)$ maps the current time $t$ and asset price $S$ to an option price. The domain is $(t, S) \in \mathbb{R}^2$ (with $t \in [0, T]$ and $S > 0$), and the codomain is $\mathbb{R}$ (the option's fair price). Tampering with the input by increasing $S$ or moving $t$ closer to expiration changes the output $V(t, S)$ in a way strictly dictated by the PDE derived from no-arbitrage assumptions.

The sensitivity of $V$ to changes in its inputs is captured by the "Greeks," which are the of respective partial derivatives:

$$
\Delta = \frac{\partial V}{\partial S}, \quad 
\Gamma = \frac{\partial^2 V}{\partial S^2}, \quad 
\Theta = \frac{\partial V}{\partial t}, \quad 
\nu = \frac{\partial V}{\partial \sigma}, \quad 
\rho = \frac{\partial V}{\partial r}.
$$

$$
\Theta + \frac{1}{2}\sigma^2S^2\Gamma + rS\Delta -rV = 0 \to \text{a vector field solution to the price of the underlying derivative} 
$$

Each Greek measures a specific type of risk: $\Delta$ is price sensitivity to the underlying asset, $\Gamma$ is curvature of that sensitivity, $\Theta$ is time decay, and so on. As with the CAPM-style mapping $f(x) = \mathbb{E}[R \mid X=x]$, the functional form of $V(t, S)$ and its derivatives is imposed by theory, not discovered by data. The Black–Scholes model thus exemplifies a traditional theory-driven approach: strong assumptions (geometric Brownian motion, no arbitrage, continuous hedging) yield a closed-form PDE whose solution determines how tampering with $(t, S) \in \mathbb{R}^2$ alters the output option price. Compared to real market conditions, markets have significant friction, jumps in prices, tailed/skewed, unique non-determinisitc distributions and non-constant volatility. This model, just like linear is to CAPM, is also based on a well known mathematical definition which in this case is the heat PDE.

 

These examples show the main strengths and weakness of theory/mechanistic-driven models. They are deeply understandable because their mathematical structure is specified in advance and tied to applied reasoning like econoimic phenomena. However, that same structure can make them too rigid for real financial markets, which are noisy, nonlinear, and affected by changing regimes. In statistical learning terms, theory-driven models may have higher bias (systemic error) because they simplify the true data-generating process far too much. The central question for this review is whether machine learning can improve prediction while preserving some of the interpretability and economic structure that traditional models provide.

 
---

# 3. Machine Learning-Based Approaches to Prediction

Machine learning approaches enter empirical asset pricing from the opposite direction of the models in Section 2. Rather than beginning with a small number of theoretically chosen variables and a fixed functional form, ML methods let the data shape the relationship between predictors and returns, allowing the natural accomidation of higher-dimensional predictor sets, nonlinear effects, and interactions. Two recent surveys frame the scope of this shift. **Hoang and Wiegratz** distinguish two fundamentally different uses of ML in finance, the first being in the realm of supervised learning, which has the main goal of prediction accuracy, and unsupervised learning, which recovers latent structure by methods such as dimensionality reduction. This is a distinction that matters here because empirical asset pricing draws on both and often hand-in-hand. Kelly and Xiu provide the broader synthesis of this matter in that their survey is written explicitly for financial economists, statisticians, and machine learners at once, and organizes the field around the theoretical benefits of highly parameterized models, return predictability, factor pricing, and the stochastic discount factor. Together with Gu, Kelly, and Xiu, these works serve as the backbone references for this review.

Gu, Kelly, and Xiu's work provides the foundational empirical basis for this review. Comparing penalized regressions, regression trees, random forests, gradient boosting, and neural networks, they find that ML improves out-of-sample prediction of risk premia, with the largest gains accruing to methods that capture nonlinear relationships and predictor interactions, tracing the strongest performance to trees and neural networks. Bagnara's critical review organizes this same body of work into five families of ML-methods: regularization, dimension reduction, trees and random forests, neural networks, and comparative analyses. The adoption of this framework by Bagnara's work signals the field's concern with economic interpretation rather than raw accuracy alone.



Diving into the definition of an empirical model: A machine learning model can be represented generally as

$$
\hat{r}_{i,t+1} = \hat{g}(z_{i,t}),
$$

where $z_{i,t} \in \mathbb{R}^n$ is a vector of firm characteristics or features at time $t$, and $\hat{g}: \mathbb{R}^n \to \mathbb{R}$ is a function **estimated from data** (not imposed by theory). The "hat" notation emphasizes that $\hat{g}$ is an empirical approximation of the true, unknown function $g$. Unlike the theoretically fixed $f$ in CAPM or the PDE-derived $V$ in Black–Scholes, $\hat{g}$ is flexible with its form being discovered through minimization of a loss function on training data.

The flexibility of ML models extends beyond just the cross-section of stock returns, which matters directly for the mechanistic models discussed in Section 2. Recall that the Black–Scholes framework assumes constant, deterministic volatility, whereas real volatility is stochastic and persistent. Christensen, Siggaard, and Veliyev show that ML methods forecasting realized variance of Dow Jones constituents are competitive with and beat the Heterogeneous Autoregressive (HAR) volatility forecasting model, with gains growing at longer horizons because the ML models better approximate the long-memory persistence of realized variance. In the derivatives setting, Bali, Beckmeyer, Mörke, and Weigert extend ML predictability to option returns using more than twelve million observations, finding that the allowing of nonlinearities significantly improves out-of-sample option-return prediction and produces economically sizable long–short profits even net of transaction costs. These results show that the predictive advantage of empirical models is not confined to equity cross-sections; it appears precisely in other domains as well like in stochastic volatility and derivative payoffs where the mechanistic models of Section 2 impose their strongest assumptions.

This marks the second side of the tradeoff introduced in Section 1. ML models can reduce the structural bias of theory-driven models by approximating $g^*$ more flexibly, but they introduce risks of overfitting (systemic error by high variance / overaccomodating data points) and reduced interpretability. Modern implementations control overfitting through regularization, cross-validation, and out-of-sample testing; even when overfitting is controlled, however, interpretability still remains a separate and unresolved problem.

---

# 4. Comparative Performance: Prediction Versus Explanation

The set of sources in this systematic review roughly converge to a settled basis that: flexible models improve prediction in empirical asset pricing, established by the results of Gu, Kelly, and Xiu. Kelly, Malamud, and Zhou strengthen it theoretically by proving that "simple" low-parameter models systematically understate return predictability relative to "complex" models in which the number of parameters exceeds the number of observations, a result Kelly and Xiu situate within a broader theory of why high-parameterization helps in low signal-to-noise financial settings. Howard shows that the gains are sensitive to the empirical pipeline itself: training group-specific models or predicting relative rather than absolute returns changes measured performance, so ML results depend on modeling choices, not only on the model class. The predictive advantage also generalizes beyond the U.S. market that dominates the foundational studies: Park, Ryu, and Song find that nonlinear ML models outperform a simple size–value–momentum benchmark out-of-sample in the Korean market, evidence that the core finding is not an artifact of a single market's data.

This complicates a naive bias–variance reading. It is tempting to label traditional models high-bias and interpretable and ML models high-variance and opaque. That analogy is useful but incomplete: the recent literature does not locate ML's principal weakness in uncontrolled overfitting. Instead, the field increasingly asks which *forms* of complexity are useful, robust, and economically meaningful — exactly the question Kelly, Malamud, and Zhou make precise.

This leads to the most centralized relationship of this review:

$$
\text{Prediction accuracy} \neq \text{economic understanding}.
$$

A model can forecast returns accurately without identifying whether the predictability reflects risk compensation, behavioral mispricing, liquidity frictions, or data-mined patterns. This matters in economics specifically, where researchers care about mechanisms, not only forecasts. The distinction also generalizes to adjacent fields like medicine, environmental science, biology, and policy research, where even though predictive accuracy is valuable, researchers in these areas still need to know whether a model has identified causes, mechanisms, or stable relationships. Asset pricing is a useful case study because the predictive objective is unusually clear while the underlying system is noisy, adaptive, partially non-deterministic, and difficult to interpret.

---
# 5. Limitations of ML Models and the Recovery of Economic Structure

Even when an ML model has sufficient prediction accuracy, a progression of obstacles stands between accurate prediction and trustworthy knowledge. Bagnara's critical review of the ML asset-pricing literature is notable precisely because it frames these obstacles in terms of economic interpretation rather than just statistical accuracy, making it a useful reference point for what the field still needs to resolve.

The first obstacle is interpretability, where this obstacle is specifically prevelant in neural networks, random forests, and boosted trees, models that exploit patterns across hundreds of variables for accuracy. The main con of this empirical type is that the patterns utilized rarely translate into meaningful economic intepretability. A mechanistic model can state the relationship between returns and factors like market exposure or value characteristics; a neural network may predict better while offering far less account of why. The most direct response in the literature is structural: rather than trying to interpret a black-box model after the fact, Giglio, Kelly, and Xiu review how factor models and ML can be integrated so that ML estimates factors, risk exposures, and stochastic discount factors within a framework that preserves economic organization. Shi extends this further, proposing a unified SDF-based hybrid that explicitly targets interpretability as a design criterion rather than a post-hoc concern a good first step twoards what hybrid modeling can look like in practice.

The second obstacle is robustness and implementation: Avramov, Cheng, and Metzker show that ML predictability is concentrated in microcaps, distressed firms, and high-volatility states but deteriorates once realistic trading costs and position based constraints are imposed. A model can succeed in a statistical backtest and fail under implementable conditions due to the complex & constnatly changing regimes of the market. Blitz, Hanauer, Hoogteijling, and Howard found a correlation between one-month-horizon ML strategies that appeared strong gross of costs and the approximate result of zero alpha net of costs in the post-2004 period, while longer-horizon strategies with more careful portfolio construction recover net alpha. Blitz, Hoogteijling, Lohre, and Messow reinforce this from a practitioner standpoint, assessing with skepticism of the common claim that ML delivers spectacular performance improvements in asset management. A forecast must survive the path from signal to realized return before it constitutes useful knowledge.

The third obstacle of ML models is uncertainty: Liao, Ma, Neuhierl, and Schilling address this by constructing forecast confidence intervals for neural-network return predictions and embedding them in an uncertainty-averse investment framework. A scalar prediction does not communicate how confident the model should be, and that gap matters for position sizing and risk management, extra real degrees of freedom when it comes to practitioning. Bali, Beckmeyer, Mörke, and Weigert however provide an important counterpoint, by tracing strong ML option-return predictability to informational frictions and mispricing rather than leaving it as an unexplained output, they demonstrate that a flexible empirical model's predictions can be interrogated for mechanism. Together, these responses suggest the field is moving not toward replacing economic structure with ML but toward a form of hybridity that combine empirical flexibility with interpretability, economic constraints, and quantified uncertainty.
 
# 6. Discussion and Conclusion

The literature reviewed here suggests that "Does machine learning improve asset pricing?" is no longer the most useful question. ML's predictive advantage over traditional linear models is well established by Gu, Kelly, and Xiu, reinforced theoretically by Kelly, Malamud, and Zhou and Kelly and Xiu, and shown to generalize across markets by Park, Ryu, and Song. The sharper question is what *kind* of knowledge ML contributes which is one that is still widely debated. Accurate forecasts do not by themselves reveal whether predictability reflects risk compensation, mispricing, liquidity frictions, or data-mined structure; prediction and economic understanding are distinct objectives, yet they are not fully separable either. Recent work narrows the gap through factor structure (Giglio, Kelly, and Xiu; Shi), economic restrictions (Avramov, Cheng, and Metzker), mechanism recovery (Bali et al.), uncertainty quantification (Liao et al.), and implementation-aware evaluation (Blitz, Hanauer, Hoogteijling, and Howard; Blitz, Hoogteijling, Lohre, and Messow).

These findings carry different implications adjacent fields, which matters for an interdisciplinary readership. For financial economists, ML sharpens the *measurement* of risk premia, but a theoretical basis remains necessary to interpret *why* those premia exist. For machine learning and statistics, asset pricing is a demanding test case: the data is noisy, adaptive, and stochastic, which makes model evaluation, uncertainty, and inference unusually hard, which is a point Bagnara and Kelly and Xiu both iterate. For practitioners such as quants, the binding question is whether predictive gains survive transaction costs and other portfolio constraints to become realized returns. The same trade-off between predictive accuracy and mechanistic interpretability recurs in other scientific fields like medicine, environmental science, and biology, with the broader AI/ML forecasting literature (Rezaei, Abdellatif, and Umar) shows how widely shared the problem is, which is what makes asset pricing a useful case study for the uses and progression of empirical modeling in general.

## References

Avramov, D., Cheng, S., & Metzker, L. (2023). Machine learning vs. economic restrictions: Evidence from stock return predictability. *Management Science, 69*(5), 2587–2619. [https://doi.org/10.1287/mnsc.2022.4449](https://doi.org/10.1287/mnsc.2022.4449)

Bagnara, M. (2024). Asset pricing and machine learning: A critical review. *Journal of Economic Surveys, 38*(1), 27–56. [https://doi.org/10.1111/joes.12532](https://doi.org/10.1111/joes.12532)

Bali, T. G., Beckmeyer, H., Mörke, M., & Weigert, F. (2023). Option return predictability with machine learning and big data. *The Review of Financial Studies, 36*(9), 3548–3602. [https://doi.org/10.1093/rfs/hhad017](https://doi.org/10.1093/rfs/hhad017)

Blitz, D., Hanauer, M. X., Hoogteijling, T., & Howard, C. (2023). *The term structure of machine learning alpha* (SSRN Working Paper No. 4474637). Social Science Research Network. [https://doi.org/10.2139/ssrn.4474637](https://doi.org/10.2139/ssrn.4474637)

Blitz, D., Hoogteijling, T., Lohre, H., & Messow, P. (2023). How can machine learning advance quantitative asset management? *The Journal of Portfolio Management, 49*(9), 163–176. [https://doi.org/10.3905/jpm.2023.1.460](https://doi.org/10.3905/jpm.2023.1.460)

Christensen, K., Siggaard, M. V., & Veliyev, B. (2023). A machine learning approach to volatility forecasting. *Journal of Financial Econometrics, 21*(5), 1680–1727. [https://doi.org/10.1093/jjfinec/nbac020](https://doi.org/10.1093/jjfinec/nbac020)

Giglio, S., Kelly, B., & Xiu, D. (2022). Factor models, machine learning, and asset pricing. *Annual Review of Financial Economics, 14*, 337–368. [https://doi.org/10.1146/annurev-financial-101521-104735](https://doi.org/10.1146/annurev-financial-101521-104735)

Gu, S., Kelly, B., & Xiu, D. (2020). Empirical asset pricing via machine learning. *The Review of Financial Studies, 33*(5), 2223–2273. [https://doi.org/10.1093/rfs/hhaa009](https://doi.org/10.1093/rfs/hhaa009)

Hoang, D., & Wiegratz, K. (2023). Machine learning methods in finance: Recent applications and prospects. *European Financial Management, 29*(5), 1657–1701. [https://doi.org/10.1111/eufm.12408](https://doi.org/10.1111/eufm.12408)

Howard, C. (2024). Choices matter when training machine learning models for return prediction. *Financial Analysts Journal, 80*(4), 81–107. [https://doi.org/10.1080/0015198X.2024.2388024](https://doi.org/10.1080/0015198X.2024.2388024)

Kelly, B., & Xiu, D. (2023). *Financial machine learning* (SSRN Working Paper No. 4501707). Social Science Research Network. [https://doi.org/10.2139/ssrn.4501707](https://doi.org/10.2139/ssrn.4501707)

Kelly, B., Malamud, S., & Zhou, K. (2024). The virtue of complexity in return prediction. *The Journal of Finance, 79*(1), 459–503. [https://doi.org/10.1111/jofi.13298](https://doi.org/10.1111/jofi.13298)

Liao, Y., Ma, X., Neuhierl, A., & Schilling, L. (2025). *The uncertainty of machine learning predictions in asset pricing* (arXiv Working Paper No. 2503.00549). arXiv. [https://arxiv.org/abs/2503.00549](https://arxiv.org/abs/2503.00549)

Park, H. M., Ryu, D., & Song, Y. (2025). How well do machine learning models in finance work? *Financial Innovation, 11*, Article 48. [https://doi.org/10.1186/s40854-025-00870-0](https://doi.org/10.1186/s40854-025-00870-0)

Rezaei, A., Abdellatif, I., & Umar, A. (2025). Towards economic sustainability: A comprehensive review of artificial intelligence and machine learning techniques in improving the accuracy of stock market movements. *International Journal of Financial Studies, 13*(1), Article 28. [https://doi.org/10.3390/ijfs13010028](https://doi.org/10.3390/ijfs13010028)

Shi, C. (2025). *From econometrics to machine learning: Transforming empirical asset pricing* (SSRN Working Paper No. 5135192). Social Science Research Network. [https://ssrn.com/abstract=5135192](https://ssrn.com/abstract=5135192)
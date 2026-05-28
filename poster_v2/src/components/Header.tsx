export default function Header() {
  return (
    <header className="header">
      <div className="header-left">
        <div className="header-title">
          From Mechanistic Models to Machine Learning:
          Prediction, Interpretability, and Economic Understanding in Empirical Asset Pricing
        </div>
        <div className="header-meta">
          Writing for Science and Technology · Chenoweth, Spring 2026
          <span className="header-badge">SLR · v2</span>
          <span style={{ marginLeft: 10, color: 'var(--muted)', fontSize: 11 }}>
            Function-approximation lens · topological visuals · animated derivations
          </span>
        </div>
      </div>
      <div className="header-rq">
        <strong>RESEARCH QUESTION</strong>
        After ML achieved predictive success in empirical asset pricing,
        how is the field recovering <em>interpretability</em>, <em>uncertainty quantification</em>,
        <em> robustness</em>, and <em>economic structure</em>?
      </div>
    </header>
  );
}

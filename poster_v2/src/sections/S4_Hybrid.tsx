import Panel from '../components/Panel';
import ChartContainer from '../components/ChartContainer';
import { modelPoints } from '../data/modelSpace';

const FAMILY_COLORS: Record<string, string> = {
  theory:     '#4dd384',
  'linear-ml':'#8b9aab',
  tree:       '#e0a82e',
  nn:         '#5cabff',
  hybrid:     '#c089ff',
};

const recoveryItems = [
  { color: '#5cabff', title: 'Factor-ML integration',         body: 'ML estimates factors & SDFs within a structure that preserves economic organization.', cite: 'Giglio, Kelly & Xiu (2022); Shi (2025)' },
  { color: '#4dd384', title: 'Economic restrictions as regularization', body: 'No-arbitrage constraints in the ML objective reduce black-box outputs.',                cite: 'Avramov et al. (2023)' },
  { color: '#e0a82e', title: 'Uncertainty-averse investment', body: 'Confidence intervals around NN predictions enter portfolio optimization.',                 cite: 'Liao et al. (2025)' },
  { color: '#ff8466', title: 'Mechanism attribution',         body: 'Option-return ML predictability traced to informational frictions & mispricing.',          cite: 'Bali et al. (2023)' },
  { color: '#c089ff', title: 'Long-horizon + careful construction', body: 'Net alpha recovers when implementation framing changes.',                            cite: 'Blitz et al. (2023)' },
];

const progressBars = [
  { label: 'Interpretability',  pct: 52, color: '#5cabff' },
  { label: 'Robustness',        pct: 44, color: '#e0a82e' },
  { label: 'Uncertainty',       pct: 38, color: '#ff8466' },
  { label: 'Econ. Structure',   pct: 61, color: '#4dd384' },
  { label: 'Mechanism',         pct: 35, color: '#c089ff' },
];

export default function S4_Hybrid() {
  return (
    <Panel
      label="§4 — The Hybrid Path Forward"
      title={<>The field is moving toward <em>hybridity</em>, not replacement</>}
      accent="purple"
    >
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.1fr', gap: 12, minHeight: 0, flex: 1 }}>
        {/* LEFT: scatter + progress */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6, minHeight: 0 }}>
          <ChartContainer
            height={180}
            caption="Conceptual model space — interpretability vs. prediction"
            render={(el, Plotly) => {
              Plotly.newPlot(el, [{
                type: 'scatter',
                mode: 'markers+text',
                x: modelPoints.map(m => m.interpretability),
                y: modelPoints.map(m => m.prediction),
                marker: {
                  size: modelPoints.map(m => m.family === 'hybrid' ? 16 : 11),
                  symbol: modelPoints.map(m => m.family === 'hybrid' ? 'star' : 'circle'),
                  color: modelPoints.map(m => FAMILY_COLORS[m.family]),
                  line: { width: 1, color: '#2a323e' },
                },
                text: modelPoints.map(m => m.name),
                textposition: ['top right','top right','bottom right','top center','bottom left','bottom right','top left'],
                textfont: {
                  size: 9.5,
                  color: modelPoints.map(m => FAMILY_COLORS[m.family]),
                },
                hovertemplate: '<b>%{text}</b><br>%{x:.0%} interp · %{y:.0%} pred<extra></extra>',
              }], {
                paper_bgcolor: '#13181f',
                plot_bgcolor: '#13181f',
                height: 180,
                margin: { t: 8, r: 12, b: 32, l: 44 },
                font: { color: '#e8edf3', family: 'Inter', size: 9 },
                xaxis: {
                  title: { text: '← Interpretability →', font: { size: 9.5 } },
                  range: [0, 1], color: '#8b9aab', gridcolor: '#2a323e',
                  tickformat: '.0%', tickfont: { size: 8 },
                },
                yaxis: {
                  title: { text: 'Prediction', font: { size: 9.5 } },
                  range: [0, 1], color: '#8b9aab', gridcolor: '#2a323e',
                  tickformat: '.0%', tickfont: { size: 8 },
                },
                annotations: [{
                  x: 0.58, y: 0.80, ax: 0.22, ay: 0.82,
                  axref: 'x', ayref: 'y', xref: 'x', yref: 'y',
                  arrowhead: 2, arrowsize: 1.3, arrowwidth: 1.6,
                  arrowcolor: '#c089ff',
                  showarrow: true, text: '',
                }],
                showlegend: false,
              }, { displayModeBar: false, responsive: false });
            }}
          />

          <div style={{ marginTop: 2 }}>
            <div style={{ fontSize: 9, color: 'var(--muted)', fontWeight: 700, letterSpacing: 1, marginBottom: 4 }}>
              GAP CLOSED TOWARD ECONOMIC RECOVERY (AUTHOR ESTIMATES)
            </div>
            {progressBars.map(b => (
              <div key={b.label} style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 3 }}>
                <span style={{ fontSize: 9.5, width: 100, color: 'var(--text)' }}>{b.label}</span>
                <div style={{ flex: 1, height: 6, background: '#1a2029', borderRadius: 3, overflow: 'hidden' }}>
                  <div style={{ width: `${b.pct}%`, height: '100%', background: b.color }} />
                </div>
                <span style={{ fontSize: 9, color: b.color, fontWeight: 700, width: 28, textAlign: 'right' }}>{b.pct}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT: recovery items */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
          <Spectrum />
          {recoveryItems.map(item => (
            <div key={item.title} style={{
              display: 'flex', gap: 8, alignItems: 'flex-start',
              padding: '5px 0', borderBottom: '1px solid var(--border)',
            }}>
              <span style={{
                width: 8, height: 8, borderRadius: '50%', background: item.color,
                marginTop: 5, flexShrink: 0,
              }} />
              <div style={{ flex: 1, fontSize: 10.5, lineHeight: 1.35 }}>
                <strong style={{ color: 'var(--heading)' }}>{item.title}</strong>
                <span style={{ color: 'var(--muted)' }}> — {item.body} </span>
                <em style={{ fontSize: 9, color: 'var(--muted)' }}>{item.cite}</em>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Panel>
  );
}

function Spectrum() {
  return (
    <div style={{
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      padding: '8px 12px',
      background: 'linear-gradient(90deg, rgba(255,132,102,0.18) 0%, rgba(192,137,255,0.22) 50%, rgba(77,211,132,0.18) 100%)',
      border: '1px solid var(--border)', borderRadius: 6,
      fontSize: 10.5, fontWeight: 700, marginBottom: 2,
    }}>
      <span style={{ color: 'var(--accent2)' }}>◀ Pure ML</span>
      <span style={{ color: 'var(--purple)' }}>⬥ Hybrid (target)</span>
      <span style={{ color: 'var(--accent3)' }}>Pure Theory ▶</span>
    </div>
  );
}

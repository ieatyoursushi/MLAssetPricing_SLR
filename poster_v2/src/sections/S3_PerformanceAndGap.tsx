import Panel from '../components/Panel';
import ChartContainer from '../components/ChartContainer';
import InsightCallout from '../components/InsightCallout';
import ManimVideo from '../components/ManimVideo';
import { oosData } from '../data/oosR2';

const FAMILY_COLOR = { lin: '#8b9aab', tree: '#e0a82e', nn: '#5cabff' };

export default function S3_PerformanceAndGap() {
  return (
    <Panel
      label="§3 — Where ML Wins, Where It Fails"
      title={<>Prediction climbs. <em>Understanding</em> doesn't.</>}
      accent="orange"
    >
      {/* OOS R² */}
      <ChartContainer
        height={148}
        caption="OOS R² (%) by model class — Gu, Kelly & Xiu (2020) Table 3"
        render={(el, Plotly) => {
          const colors = oosData.family.map(f => FAMILY_COLOR[f]);
          Plotly.newPlot(el, [{
            type: 'bar',
            x: oosData.values,
            y: oosData.labels,
            orientation: 'h',
            marker: { color: colors },
            text: oosData.labels.map((l, i) => `  ${l}  ${oosData.values[i].toFixed(2)}%`),
            textposition: 'inside',
            insidetextanchor: 'start',
            textfont: { size: 9.5, color: '#fff' },
            hovertemplate: '<b>%{y}</b><br>%{x:.2f}%<extra></extra>',
          }], {
            paper_bgcolor: '#13181f',
            plot_bgcolor: '#13181f',
            height: 148,
            margin: { t: 4, r: 32, b: 24, l: 6 },
            font: { color: '#e8edf3', family: 'Inter', size: 9 },
            xaxis: {
              title: { text: 'OOS R² (%)', font: { size: 9 } },
              range: [0, 0.42], color: '#8b9aab', gridcolor: '#2a323e',
              tickfont: { size: 8 },
            },
            yaxis: { showticklabels: false, color: '#e8edf3' },
            showlegend: false,
            annotations: [
              { x: 0.31, y: 7.5, text: '← Neural Nets', showarrow: false, font: { size: 9, color: '#5cabff' }, xref:'x', yref:'y' },
              { x: 0.20, y: 5.0, text: '← Trees',       showarrow: false, font: { size: 9, color: '#e0a82e' }, xref:'x', yref:'y' },
              { x: 0.10, y: 1.5, text: '← Linear',      showarrow: false, font: { size: 9, color: '#8b9aab' }, xref:'x', yref:'y' },
            ],
          }, { displayModeBar: false, responsive: false });
        }}
      />

      <InsightCallout
        lhs="Prediction Accuracy"
        rhs="Economic Understanding"
      />

      <div style={{ marginTop: 6 }}>
        <Obstacle icon="🔍" title="Interpretability" body="NNs predict across hundreds of features; rarely explain why." cite="Bagnara (2024)" />
        <Obstacle icon="⚠️" title="Robustness" body="ML alpha concentrates in microcaps; ≈ zero net of trading costs." cite="Avramov et al.; Blitz et al." />
        <Obstacle icon="📊" title="Uncertainty" body="Scalar forecasts hide model confidence — bad for position sizing." cite="Liao et al. (2025)" />
      </div>

      <ManimVideo
        src="/manim/bias-variance.mp4"
        height={88}
        caption="Bias² + Variance + Noise as model complexity grows"
        posterText="bias-variance.mp4 — render with Manim"
      />
    </Panel>
  );
}

function Obstacle({ icon, title, body, cite }: { icon: string; title: string; body: string; cite: string }) {
  return (
    <div style={{
      display: 'flex', gap: 8, alignItems: 'flex-start',
      padding: '4px 0', borderBottom: '1px solid var(--border)',
      fontSize: 10.5,
    }}>
      <span style={{ fontSize: 14, lineHeight: 1, marginTop: 1 }}>{icon}</span>
      <div style={{ flex: 1 }}>
        <strong style={{ color: 'var(--heading)', fontSize: 10.5 }}>{title}</strong>
        <span style={{ color: 'var(--muted)' }}> — {body} <em className="cite">{cite}</em></span>
      </div>
    </div>
  );
}

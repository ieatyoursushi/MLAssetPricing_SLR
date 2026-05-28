import Panel from '../components/Panel';
import { references } from '../data/references';

const audiences = [
  {
    label: 'Financial economists',
    accent: '#5cabff',
    body: 'ML sharpens measurement of risk premia. Theory is still needed to explain why premia exist — prediction and mechanism are complements.',
  },
  {
    label: 'ML & statistics',
    accent: '#e0a82e',
    body: 'Asset pricing is a demanding test case: noisy, adaptive, low-SNR, stochastic. Model evaluation, uncertainty, and causal inference are unusually hard.',
  },
  {
    label: 'Practitioners (quants)',
    accent: '#ff8466',
    body: 'Gross alpha ≠ net alpha. Binding question: do predictive gains survive transaction costs and portfolio constraints to become realized returns?',
  },
  {
    label: 'Adjacent sciences',
    accent: '#4dd384',
    body: 'Prediction-vs-mechanism tradeoff is universal — medicine, climate, biology. Asset pricing is a clean test case because the predictive objective is unusually well defined.',
  },
];

export default function S5_Implications() {
  return (
    <Panel
      label="§5 — Why This Matters"
      title={<>"Does ML improve asset pricing?" is no longer the right question</>}
      accent="rainbow"
    >
      <p style={{ fontSize: 10.5, color: 'var(--muted)', marginBottom: 8, paddingBottom: 6, borderBottom: '1px solid var(--border)' }}>
        The sharper question: <strong style={{ color: 'var(--text)' }}>what <em>kind</em> of
        knowledge does ML contribute?</strong> Prediction and economic understanding are
        distinct — but not fully separable.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 5, marginBottom: 8 }}>
        {audiences.map(a => (
          <div key={a.label} style={{
            padding: '6px 10px',
            borderLeft: `3px solid ${a.accent}`,
            background: `${a.accent}10`,
            borderRadius: '0 4px 4px 0',
          }}>
            <strong style={{ color: 'var(--heading)', fontSize: 11, display: 'block', marginBottom: 2 }}>
              {a.label}
            </strong>
            <span style={{ fontSize: 10, color: 'var(--muted)', lineHeight: 1.4 }}>{a.body}</span>
          </div>
        ))}
      </div>

      <div style={{
        marginTop: 'auto',
        borderTop: '1px solid var(--border)',
        paddingTop: 6,
      }}>
        <div style={{
          fontSize: 9, color: 'var(--muted)',
          fontWeight: 700, letterSpacing: 1, marginBottom: 4,
        }}>
          REFERENCES ({references.length})
        </div>
        <div className="panel-scrollable" style={{ maxHeight: 88, overflowY: 'auto', paddingRight: 4 }}>
          {references.map((r) => (
            <div key={r.short} style={{ fontSize: 8.5, color: 'var(--muted)', marginBottom: 2, lineHeight: 1.3 }}>
              <strong style={{ color: 'var(--text)' }}>{r.short}</strong> — {r.full}
            </div>
          ))}
        </div>
      </div>
    </Panel>
  );
}

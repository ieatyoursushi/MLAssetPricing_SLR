import Panel from '../components/Panel';
import Equation, { InlineEq } from '../components/Equation';

export default function S1_Problem() {
  return (
    <Panel label="§1 — The Problem" title={<>One question, two ways to <em>approximate</em></>} accent="blue">
      <p style={{ fontSize: 11.5, color: 'var(--muted)', marginBottom: 8 }}>
        Empirical asset pricing asks: <strong style={{ color: 'var(--text)' }}>why do some
        assets earn higher returns than others?</strong> Every model in this review is an
        attempt to estimate the same unknown function:
      </p>

      <Equation
        latex={String.raw`E_t[r_{i,t+1}] \;=\; g^{*}(z_{i,t})`}
        caption="g*: ℝⁿ → ℝ — true expected-return function"
        size="md"
      />

      <p style={{ fontSize: 11, color: 'var(--text)', margin: '8px 0 6px' }}>
        Two families, one target:
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6, fontSize: 10.5 }}>
        <div style={{
          background: 'var(--raised)', borderLeft: '3px solid var(--accent3)',
          padding: '7px 9px', borderRadius: 4,
        }}>
          <div style={{ color: 'var(--accent3)', fontWeight: 700, fontSize: 10.5, marginBottom: 3 }}>
            MECHANISTIC
          </div>
          Specify a simple form for <InlineEq latex="g^*" /> from theory (CAPM, factors, B–S).
          Strong assumptions → interpretable, but biased.
        </div>
        <div style={{
          background: 'var(--raised)', borderLeft: '3px solid var(--accent)',
          padding: '7px 9px', borderRadius: 4,
        }}>
          <div style={{ color: 'var(--accent)', fontWeight: 700, fontSize: 10.5, marginBottom: 3 }}>
            MACHINE LEARNING
          </div>
          Let data shape <InlineEq latex="\hat{g}" /> via flexible function classes (trees, NNs).
          Weak structure → accurate, but opaque.
        </div>
      </div>

      <div style={{
        marginTop: 10, padding: '8px 10px',
        background: 'linear-gradient(90deg, rgba(92,171,255,0.08), rgba(77,211,132,0.08))',
        border: '1px solid var(--border)', borderRadius: 6, fontSize: 10.5,
      }}>
        <strong style={{ color: 'var(--gold)' }}>Lens for the poster:</strong>{' '}
        every section reads the literature through one question — <em>what does each approach
        do to the geometry of the function space?</em>
      </div>

      {/* Methods funnel — compact */}
      <div style={{ marginTop: 10, fontSize: 10 }}>
        <div style={{ color: 'var(--muted)', fontSize: 9, fontWeight: 700, letterSpacing: 1, marginBottom: 4 }}>
          METHODS
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: 'var(--muted)', fontSize: 10 }}>
          <Step n={1} label="Seed" detail="Gu, Kelly & Xiu (2020)" />
          <Arrow />
          <Step n={2} label="Trace" detail="back+forward cites" />
          <Arrow />
          <Step n={3} label="Search" detail="Scholar · SSRN · NBER" />
          <Arrow />
          <Step n={4} label="Classify" detail="4 roles" />
        </div>
        <div style={{ marginTop: 6, fontSize: 9.5, color: 'var(--muted)' }}>
          <strong style={{ color: 'var(--text)' }}>Include:</strong> return prediction / interpretation,
          2019–2025. <strong style={{ color: 'var(--text)' }}>Exclude:</strong> macro-only, non-equity
          without core link.
        </div>
      </div>
    </Panel>
  );
}

function Step({ n, label, detail }: { n: number; label: string; detail: string }) {
  return (
    <div style={{ flex: 1, minWidth: 0 }}>
      <div style={{
        width: 16, height: 16, borderRadius: 8,
        background: 'var(--accent)', color: '#001022',
        fontSize: 9, fontWeight: 800,
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        marginRight: 4,
      }}>{n}</div>
      <strong style={{ color: 'var(--text)', fontSize: 10 }}>{label}</strong>
      <div style={{ fontSize: 9, color: 'var(--muted)', marginLeft: 20 }}>{detail}</div>
    </div>
  );
}
function Arrow() { return <span style={{ color: 'var(--border-lt)', fontSize: 11 }}>→</span>; }

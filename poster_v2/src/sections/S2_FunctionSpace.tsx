import { Suspense, lazy } from 'react';
import Panel from '../components/Panel';
import Equation from '../components/Equation';
import ManimVideo from '../components/ManimVideo';

const FunctionManifold = lazy(() => import('../scenes/FunctionManifold'));

export default function S2_FunctionSpace() {
  return (
    <Panel
      label="§2 — Two Approaches in Function Space"
      title={<>Mechanistic = <em>plane</em>. ML = the <em>curved manifold</em>.</>}
      accent="purple"
    >
      {/* Manifold scene — the centerpiece */}
      <div style={{
        height: 230,
        background: 'radial-gradient(ellipse at 50% 60%, #0a1422 0%, #0a0e14 70%)',
        borderRadius: 6,
        border: '1px solid var(--border)',
        overflow: 'hidden',
        flexShrink: 0,
        position: 'relative',
      }}>
        <Suspense fallback={<LoadingScene />}>
          <FunctionManifold />
        </Suspense>
        <div style={{
          position: 'absolute', top: 6, left: 8,
          fontSize: 9.5, color: 'var(--muted)', letterSpacing: 0.5,
        }}>
          orbit: drag · scroll: disabled
        </div>
        <Legend />
      </div>

      <p style={{ fontSize: 10.5, color: 'var(--muted)', marginTop: 8 }}>
        Mechanistic models trap <strong style={{ color: 'var(--text)' }}>g*</strong> on a
        low-dimensional <em style={{ color: 'var(--accent3)' }}>linear plane</em>.
        ML reaches points off that plane on the true (curved){' '}
        <em style={{ color: 'var(--accent)' }}>manifold of returns</em> — at the cost of
        the plane's interpretable axes.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6, marginTop: 8 }}>
        <Equation
          latex={String.raw`R_i - R_f = \alpha + \boldsymbol{\beta}_i^{\top}\mathbf{F} + \epsilon_i`}
          caption="Mechanistic: form fixed by theory"
          size="sm"
        />
        <Equation
          latex={String.raw`\hat r_{i,t+1} = \hat g(z_{i,t})`}
          caption="ML: form learned from data"
          size="sm"
        />
      </div>

      <ManimVideo
        src="/manim/function-approx.mp4"
        height={110}
        caption="Approximating a target function: linear → polynomial → neural net"
        posterText="function-approx.mp4 — render with Manim"
      />
    </Panel>
  );
}

function LoadingScene() {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      height: '100%', color: 'var(--muted)', fontSize: 10,
    }}>
      loading 3D scene…
    </div>
  );
}

function Legend() {
  return (
    <div style={{
      position: 'absolute', bottom: 6, right: 8,
      display: 'flex', flexDirection: 'column', gap: 2,
      fontSize: 9.5, color: 'var(--muted)',
      background: 'rgba(10,14,20,0.6)', padding: '4px 8px', borderRadius: 4,
    }}>
      <Dot color="#5cabff" label="manifold of returns" />
      <Dot color="#4dd384" label="linear/mechanistic plane" />
      <Dot color="#ff8466" label="g* (truth)" />
    </div>
  );
}
function Dot({ color, label }: { color: string; label: string }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
      <span style={{ width: 8, height: 8, borderRadius: '50%', background: color, display: 'inline-block' }} />
      {label}
    </span>
  );
}

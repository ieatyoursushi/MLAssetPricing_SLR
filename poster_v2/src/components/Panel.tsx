import { ReactNode } from 'react';

type AccentColor = 'blue' | 'orange' | 'green' | 'gold' | 'purple' | 'rainbow';

const ACCENT: Record<AccentColor, string> = {
  blue:    'var(--accent)',
  orange:  'var(--accent2)',
  green:   'var(--accent3)',
  gold:    'var(--gold)',
  purple:  'var(--purple)',
  rainbow: 'linear-gradient(90deg, var(--accent), var(--purple), var(--accent2), var(--accent3))',
};

interface Props {
  label: string;
  title: ReactNode;
  accent?: AccentColor;
  scrollable?: boolean;
  children: ReactNode;
}

export default function Panel({ label, title, accent = 'blue', scrollable = false, children }: Props) {
  return (
    <section className="panel">
      <div className="panel-accent" style={{ background: ACCENT[accent] }} />
      <div className="panel-label">{label}</div>
      <h2 className="panel-title">{title}</h2>
      <div
        className={scrollable ? 'panel-scrollable' : ''}
        style={{ flex: 1, minHeight: 0, overflow: scrollable ? 'auto' : 'hidden' }}
      >
        {children}
      </div>
    </section>
  );
}

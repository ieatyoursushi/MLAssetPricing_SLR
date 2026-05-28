import { useEffect, useRef } from 'react';
import Plotly from 'plotly.js-dist-min';

type RenderFn = (el: HTMLDivElement, plotly: typeof Plotly) => void;

interface Props {
  render: RenderFn;
  height: number;
  caption?: string;
}

export default function ChartContainer({ render, height, caption }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (ref.current) render(ref.current, Plotly);
    return () => {
      if (ref.current) Plotly.purge(ref.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 2, flexShrink: 0 }}>
      <div
        ref={ref}
        style={{
          height: `${height}px`,
          maxHeight: `${height}px`,
          overflow: 'hidden',
        }}
      />
      {caption && (
        <div style={{ fontSize: 9.5, color: 'var(--muted)', textAlign: 'center' }}>
          {caption}
        </div>
      )}
    </div>
  );
}

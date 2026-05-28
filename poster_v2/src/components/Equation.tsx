import { useEffect, useRef } from 'react';
import katex from 'katex';

interface Props {
  latex: string;
  caption?: string;
  display?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

const SIZES = { sm: '11px', md: '13px', lg: '16px' };

export default function Equation({ latex, caption, display = true, size = 'md' }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (ref.current) {
      try {
        katex.render(latex, ref.current, { displayMode: display, throwOnError: false });
      } catch (e) {
        ref.current.textContent = latex;
      }
    }
  }, [latex, display]);

  return (
    <div className="eq-block" style={{ fontSize: SIZES[size] }}>
      <div ref={ref} />
      {caption && <div className="eq-caption">{caption}</div>}
    </div>
  );
}

// Inline math wrapper (no block styling)
export function InlineEq({ latex }: { latex: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (ref.current) {
      katex.render(latex, ref.current, { displayMode: false, throwOnError: false });
    }
  }, [latex]);
  return <span ref={ref} />;
}

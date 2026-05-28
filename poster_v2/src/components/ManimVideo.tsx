import { useState } from 'react';

interface Props {
  src: string;
  caption?: string;
  height?: number | string;
  posterText?: string;  // fallback shown when video can't load
}

export default function ManimVideo({ src, caption, height = 160, posterText }: Props) {
  const [error, setError] = useState(false);

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 4,
      borderRadius: 6,
      overflow: 'hidden',
      flexShrink: 0,
    }}>
      <div style={{
        background: '#000',
        border: '1px solid var(--border)',
        borderRadius: 6,
        height,
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}>
        {error ? (
          <div style={{ textAlign: 'center', color: 'var(--muted)', fontSize: 11, padding: 12 }}>
            <div style={{ fontSize: 22, marginBottom: 6, opacity: 0.4 }}>▶</div>
            <div style={{ fontWeight: 600, color: 'var(--text)' }}>
              {posterText || 'Manim animation slot'}
            </div>
            <div style={{ fontSize: 9.5, marginTop: 4, fontFamily: 'JetBrains Mono, monospace' }}>
              render to: <span className="accent">public/{src.replace(/^\//, '')}</span>
            </div>
          </div>
        ) : (
          <video
            src={src}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            onError={() => setError(true)}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        )}
      </div>
      {caption && (
        <div style={{ fontSize: 9.5, color: 'var(--muted)', textAlign: 'center' }}>
          {caption}
        </div>
      )}
    </div>
  );
}

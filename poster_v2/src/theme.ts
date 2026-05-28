// Dark academic palette — mirrors v1, slightly richer
export const theme = {
  bg:        '#0a0e14',
  bgPanel:   '#13181f',
  bgRaised:  '#1a2029',
  border:    '#2a323e',
  borderLt:  '#3a4452',

  text:      '#e8edf3',
  textMuted: '#8b9aab',
  heading:   '#ffffff',

  accent:    '#5cabff',   // blue — ML
  accent2:   '#ff8466',   // orange — gap / warning
  accent3:   '#4dd384',   // green — theory / hybrid
  gold:      '#e0a82e',   // gold — middle ground
  purple:    '#c089ff',   // purple — hybrid star

  // Plotly / r3f shared:
  surface:   '#1a2029',
  grid:      '#2a323e',
} as const;

export const radius = { sm: 4, md: 6, lg: 10 } as const;

export const fonts = {
  body: "'Inter', system-ui, sans-serif",
  mono: "'JetBrains Mono', monospace",
} as const;

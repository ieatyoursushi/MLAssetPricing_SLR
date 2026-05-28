/* ── Plotly chart definitions ─────────────────────────────── */

const THEME = {
  bg:      '#161b22',
  paper:   '#161b22',
  text:    '#e6edf3',
  muted:   '#8b949e',
  grid:    '#30363d',
  accent:  '#58a6ff',
  accent2: '#f78166',
  accent3: '#3fb950',
  gold:    '#d29922',
};

const BASE_LAYOUT = {
  paper_bgcolor: THEME.paper,
  plot_bgcolor:  THEME.bg,
  font: { color: THEME.text, family: 'Inter, Segoe UI, system-ui, sans-serif', size: 10 },
  margin: { t: 4, r: 8, b: 4, l: 8 },
  showlegend: false,
};

const PLOTLY_CONFIG = {
  displayModeBar: false,
  responsive: true,
  staticPlot: false,
};

/* ── 1. Out-of-sample R² bar chart (Section 3) ─────────────
   Values approximated from Gu, Kelly, Xiu (2020) Table 3.
   They report monthly OOS R² (×100). We show representative
   point estimates for the main model families.
*/
function drawOOSChart() {
  const models  = ['OLS-3', 'PLS', 'PCR', 'ENet', 'GLM', 'GBRT', 'RF', 'NN1', 'NN2', 'NN3'];
  const colors  = [
    THEME.muted, THEME.muted, THEME.muted, THEME.muted, THEME.muted,
    THEME.gold, THEME.gold, THEME.accent, THEME.accent, THEME.accent,
  ];
  const r2vals  = [0.03, 0.16, 0.13, 0.18, 0.19, 0.22, 0.25, 0.28, 0.31, 0.33];
  const labels  = ['OLS (3)', 'PLS', 'PCR', 'Enet', 'GLM', 'GBRT', 'RF', 'NN1', 'NN2', 'NN3'];

  const data = [{
    type: 'bar',
    x: r2vals,
    y: labels,
    orientation: 'h',
    marker: {
      color: colors,
      line: { width: 0 },
    },
    text: labels.map((l, i) => `  ${l}  ${r2vals[i].toFixed(2)}%`),
    textposition: 'inside',
    insidetextanchor: 'start',
    textfont: { size: 9.5, color: '#ffffff' },
    hovertemplate: '<b>%{y}</b><br>OOS R²: %{x:.2f}%<extra></extra>',
  }];

  const layout = {
    ...BASE_LAYOUT,
    margin: { t: 4, r: 44, b: 28, l: 8 },
    xaxis: {
      title: { text: 'OOS R² (%)', font: { size: 9 }, standoff: 4 },
      color: THEME.muted,
      gridcolor: THEME.grid,
      zeroline: true, zerolinecolor: THEME.grid,
      range: [0, 0.45],
      tickfont: { size: 8.5 },
    },
    yaxis: {
      color: THEME.text,
      gridcolor: 'transparent',
      showticklabels: false,
    },
    annotations: [
      {
        x: 0.32, y: 7.5,
        text: '← ML', showarrow: false,
        font: { size: 8.5, color: THEME.accent }, xref: 'x', yref: 'y',
      },
      {
        x: 0.10, y: 1.5,
        text: '← Linear', showarrow: false,
        font: { size: 8.5, color: THEME.muted }, xref: 'x', yref: 'y',
      },
    ],
  };

  Plotly.newPlot('oos-chart', data, layout, PLOTLY_CONFIG);
}

/* ── 2. Model Space scatter (Section 4) ────────────────────
   2D scatter: x = Economic Interpretability, y = Prediction
   performance. Each model family plotted as a labelled point.
*/
function drawModelSpaceChart() {
  const models = [
    { name: 'CAPM',         x: 0.92, y: 0.22, color: THEME.accent3 },
    { name: 'Factor Models',x: 0.80, y: 0.30, color: THEME.accent3 },
    { name: 'Black–Scholes',x: 0.85, y: 0.28, color: THEME.accent3 },
    { name: 'Penalized Reg',x: 0.55, y: 0.50, color: THEME.muted   },
    { name: 'Random Forest',x: 0.30, y: 0.72, color: THEME.gold    },
    { name: 'Neural Net',   x: 0.15, y: 0.88, color: THEME.accent  },
    { name: 'SDF Hybrid',   x: 0.58, y: 0.80, color: '#bc8cff'     },
  ];

  const textPositions = [
    'top right','top right','bottom right',
    'top center','bottom left','bottom right','top left',
  ];

  const trace = {
    type: 'scatter',
    x: models.map(m => m.x),
    y: models.map(m => m.y),
    mode: 'markers+text',
    marker: {
      size: models.map((m, i) => i === 6 ? 14 : 10),
      color: models.map(m => m.color),
      symbol: models.map((_, i) => i === 6 ? 'star' : 'circle'),
      line: { width: 1, color: '#30363d' },
    },
    text: models.map(m => m.name),
    textposition: textPositions,
    textfont: { size: 8.5, color: models.map(m => m.color) },
    hovertemplate: '<b>%{text}</b><br>Interpretability: %{x:.0%}<br>Prediction: %{y:.0%}<extra></extra>',
  };

  // Arrow annotation from ML cluster toward Hybrid
  const layout = {
    ...BASE_LAYOUT,
    height: 120,
    margin: { t: 8, r: 10, b: 28, l: 42 },
    xaxis: {
      title: { text: '← Interpretability →', font: { size: 8.5 } },
      range: [0, 1], color: THEME.muted, gridcolor: THEME.grid,
      tickformat: '.0%', tickfont: { size: 8 },
    },
    yaxis: {
      title: { text: 'Prediction', font: { size: 8.5 } },
      range: [0, 1], color: THEME.muted, gridcolor: THEME.grid,
      tickformat: '.0%', tickfont: { size: 8 },
    },
    annotations: [{
      x: 0.58, y: 0.80, ax: 0.22, ay: 0.82,
      axref: 'x', ayref: 'y',
      arrowhead: 2, arrowsize: 1.2, arrowwidth: 1.5,
      arrowcolor: '#bc8cff',
      showarrow: true, text: '', xref: 'x', yref: 'y',
    }],
  };

  if (document.getElementById('model-space-chart')) {
    Plotly.newPlot('model-space-chart', [trace], layout, PLOTLY_CONFIG);
  }
}

/* ── 3. Recovery radar / timeline chart (Section 6) ────────
   Horizontal bar showing "gap-closing" progress per dimension.
*/
function drawRecoveryChart() {
  const dims = ['Interpretability', 'Robustness', 'Uncertainty', 'Econ. Structure', 'Mechanism'];
  const progress = [0.52, 0.44, 0.38, 0.61, 0.35];
  const colors   = [THEME.accent, THEME.gold, THEME.accent2, THEME.accent3, '#bc8cff'];

  const data = [{
    type: 'bar',
    x: progress,
    y: dims,
    orientation: 'h',
    marker: { color: colors, opacity: 0.85, line: { width: 0 } },
    text: dims.map((_, i) => (progress[i] * 100).toFixed(0) + '%'),
    textposition: 'outside',
    textfont: { size: 9, color: THEME.text },
    hovertemplate: '<b>%{y}</b><br>Gap closed: %{x:.0%}<extra></extra>',
  }];

  const layout = {
    ...BASE_LAYOUT,
    title: { text: 'Progress toward recovering economic structure', font: { size: 9.5, color: THEME.muted }, x: 0.5, y: 1, xanchor: 'center' },
    xaxis: {
      title: { text: '← gap remains  |  gap closed →', font: { size: 9 } },
      color: THEME.muted, gridcolor: THEME.grid,
      range: [0, 1],
      tickformat: '.0%',
    },
    yaxis: { color: THEME.text, tickfont: { size: 10 }, gridcolor: 'transparent' },
    height: 120,
    margin: { t: 18, r: 36, b: 32, l: 116 },
  };

  Plotly.newPlot('recovery-chart', data, layout, PLOTLY_CONFIG);
}

/* ── Init ─────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  drawOOSChart();
  drawModelSpaceChart();
  drawRecoveryChart();

  // Enforce fixed heights after Plotly's responsive resize settles
  setTimeout(() => {
    const oos = document.getElementById('oos-chart');
    if (oos) {
      oos.style.cssText += '; height:168px!important; max-height:168px!important; flex-shrink:0!important; overflow:hidden!important;';
      Plotly.relayout('oos-chart', { height: 168 });
    }
    const rc = document.getElementById('recovery-chart');
    if (rc) {
      rc.style.cssText += '; height:120px!important; max-height:120px!important; flex-shrink:0!important;';
      Plotly.relayout('recovery-chart', { height: 120 });
    }
  }, 800);
});

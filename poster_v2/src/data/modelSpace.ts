export interface ModelPoint {
  name: string;
  interpretability: number;  // 0..1
  prediction: number;        // 0..1
  family: 'theory' | 'linear-ml' | 'tree' | 'nn' | 'hybrid';
}

export const modelPoints: ModelPoint[] = [
  { name: 'CAPM',           interpretability: 0.92, prediction: 0.22, family: 'theory' },
  { name: 'Factor Models',  interpretability: 0.80, prediction: 0.30, family: 'theory' },
  { name: 'Black–Scholes',  interpretability: 0.85, prediction: 0.28, family: 'theory' },
  { name: 'Penalized Reg',  interpretability: 0.55, prediction: 0.50, family: 'linear-ml' },
  { name: 'Random Forest',  interpretability: 0.30, prediction: 0.72, family: 'tree' },
  { name: 'Neural Net',     interpretability: 0.15, prediction: 0.88, family: 'nn' },
  { name: 'SDF Hybrid',     interpretability: 0.58, prediction: 0.80, family: 'hybrid' },
];

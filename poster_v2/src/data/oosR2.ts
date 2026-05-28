// OOS R² values representative of Gu, Kelly & Xiu (2020) Table 3
export const oosData = {
  labels: ['OLS3', 'PLS', 'PCR', 'ENet', 'GLM', 'GBRT', 'RF', 'NN1', 'NN2', 'NN3'],
  values: [0.03, 0.16, 0.13, 0.18, 0.19, 0.22, 0.25, 0.28, 0.31, 0.33],
  family: ['lin','lin','lin','lin','lin','tree','tree','nn','nn','nn'] as const,
};

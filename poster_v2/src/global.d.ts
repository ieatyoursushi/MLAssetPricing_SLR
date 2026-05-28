declare module 'plotly.js-dist-min' {
  const Plotly: {
    newPlot: (root: HTMLElement, data: any[], layout?: any, config?: any) => Promise<any>;
    purge: (root: HTMLElement | string) => void;
    relayout: (root: HTMLElement | string, layout: any) => void;
    [key: string]: any;
  };
  export default Plotly;
}

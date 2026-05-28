import S1_Problem from './sections/S1_Problem';
import S2_FunctionSpace from './sections/S2_FunctionSpace';
import S3_PerformanceAndGap from './sections/S3_PerformanceAndGap';
import S4_Hybrid from './sections/S4_Hybrid';
import S5_Implications from './sections/S5_Implications';
import Header from './components/Header';

export default function App() {
  return (
    <div className="poster">
      <Header />
      <div className="row row-top">
        <S1_Problem />
        <S2_FunctionSpace />
        <S3_PerformanceAndGap />
      </div>
      <div className="row row-bottom">
        <S4_Hybrid />
        <S5_Implications />
      </div>
    </div>
  );
}

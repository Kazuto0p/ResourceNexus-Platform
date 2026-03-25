import KPIDashboard from '../components/investors/KPIDashboard';
import SDGGrid from '../components/investors/SDGGrid';
import Downloads from '../components/investors/Downloads';

export default function ESG() {
  return (
    <div className="w-full">
      <div className="pt-24 pb-12 text-center px-6">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">ESG & Investor Impact</h1>
        <p className="text-xl text-slate-400 max-w-3xl mx-auto">
          Metrics that matter. Building the next generation of civilizational infrastructure with unparalleled returns.
        </p>
      </div>
      <KPIDashboard />
      <SDGGrid />
      <Downloads />
    </div>
  );
}

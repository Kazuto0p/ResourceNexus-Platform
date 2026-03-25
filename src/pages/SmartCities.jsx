import InteractiveMap from '../components/smart-cities/InteractiveMap';
import UseCases from '../components/smart-cities/UseCases';

export default function SmartCities() {
  return (
    <div className="w-full">
      <div className="pt-24 pb-12 text-center px-6">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">Smart Cities & Connect</h1>
        <p className="text-xl text-slate-400 max-w-3xl mx-auto">
          The foundation for intelligent urbanization. We turn waste processing sites into multifunctional civic assets.
        </p>
      </div>
      <InteractiveMap />
      <UseCases />
    </div>
  );
}

import ProcessFlow from '../components/technology/ProcessFlow';
import FuelCells from '../components/technology/FuelCells';
import AIConnection from '../components/technology/AIConnection';

export default function Technology() {
  return (
    <div className="w-full">
      <div className="pt-24 pb-12 text-center px-6">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">Technology & Infrastructure</h1>
        <p className="text-xl text-slate-400 max-w-3xl mx-auto">
          Deep structural innovation engineered for national scalability and continuous baseload reliability.
        </p>
      </div>
      <ProcessFlow />
      <FuelCells />
      <AIConnection />
    </div>
  );
}

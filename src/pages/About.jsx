import Timeline from '../components/about/Timeline';
import FounderProfile from '../components/about/FounderProfile';

export default function About() {
  return (
    <div className="w-full">
      <section className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-24 relative z-10">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 glow-text">Legacy of Innovation</h1>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              Rooted in the Kalam Doctrine, we build the underlying infrastructure for sustainable smart cities.
            </p>
          </div>
          
          <FounderProfile />
        </div>
      </section>

      <section className="py-24 bg-[rgba(255,255,255,0.02)] relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Our Journey</h2>
            <p className="text-slate-400">The evolution of a civilizational platform.</p>
          </div>
          <Timeline />
        </div>
      </section>
    </div>
  );
}

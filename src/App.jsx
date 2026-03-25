import './index.css'; // This connects your Tailwind and Glassmorphism styles
import { Zap, ShieldCheck, Globe } from 'lucide-react';

export default function App() {
  return (
    <main className="min-h-screen">
      <div className="relative min-h-screen flex items-center justify-center overflow-hidden px-6">
        <div className="max-w-4xl text-center z-10">
          <h1 className="text-6xl font-bold tracking-tight mb-6 bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent leading-tight">
            Modern Alchemy: <br /> Waste to National Asset
          </h1>
          <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto">
            Powering the AI era through resource transformation. We convert sanitation into continuous clean energy for future-proof smart cities.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-float">
            <div className="glass-card p-6">
              <Zap className="text-emerald-400 mb-4 mx-auto" size={32} />
              <h3 className="font-semibold text-white">Energy</h3>
              <p className="text-sm text-slate-500 mt-2">Continuous Fuel Cell Power</p>
            </div>
            <div className="glass-card p-6">
              <ShieldCheck className="text-emerald-400 mb-4 mx-auto" size={32} />
              <h3 className="font-semibold text-white">Sanitation</h3>
              <p className="text-sm text-slate-500 mt-2">The Kalam Doctrine in Action</p>
            </div>
            <div className="glass-card p-6">
              <Globe className="text-emerald-400 mb-4 mx-auto" size={32} />
              <h3 className="font-semibold text-white">Sustainability</h3>
              <p className="text-sm text-slate-500 mt-2">Decentralized ESG Growth</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
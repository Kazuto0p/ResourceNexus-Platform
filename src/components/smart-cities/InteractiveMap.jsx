import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { GlowCard } from '../ui/Cards';

export default function InteractiveMap() {
  const locations = [
    { id: 'trichy', name: 'BHEL Trichy', top: '70%', left: '55%', desc: 'Heavy engineering complex integration pilot. Processing industrial catering waste into supplemental power for manufacturing hubs.' },
    { id: 'manipal', name: 'Manipal University', top: '65%', left: '46%', desc: 'Campus-wide decentralized sanitation grid. Offsetting 15% of university server electricity draw.' },
    { id: 'kochi', name: 'Kochi', top: '80%', left: '48%', desc: 'Coastal smart city implementation. Mitigating marine pollution while simultaneously providing continuous port lighting power.' },
    { id: 'trivandrum', name: 'Thiruvananthapuram', top: '85%', left: '50%', desc: 'TechPark AI Node. Co-locating sanitation processors with IT infrastructure to provide redundant server cooling and power.' }
  ];

  const [activeLoc, setActiveLoc] = useState(locations[0]);

  return (
    <div className="py-24 bg-slate-950/50 relative overflow-hidden">
      {/* Visual map background lines to make it futuristic */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at center, #00FFB2 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col lg:flex-row gap-16 items-center">
        <div className="lg:w-1/2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-medium mb-6">
            Live Implementations
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">National Rollout</h2>
          <p className="text-lg text-slate-300 mb-8 leading-relaxed">
            The transition from legacy centralized infrastructure to resilient decentralized nodes is already underway. Explore our active pilot and scale-stage implementations across the subcontinent.
          </p>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeLoc.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
            >
              <GlowCard className="border-primary/20">
                <MapPin className="text-primary mb-4" size={24} />
                <h3 className="text-2xl font-bold text-white mb-2">{activeLoc.name}</h3>
                <p className="text-slate-400">{activeLoc.desc}</p>
              </GlowCard>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="lg:w-1/2 w-full aspect-square relative glass-card border-none bg-background/30 max-w-lg mx-auto overflow-hidden flex items-center justify-center">
          {/* Stylized Abstract India Map using SVG paths or simple shapes for the tech startup look */}
          <div className="absolute inset-4 border border-white/5 rounded-full flex items-center justify-center">
            <div className="absolute inset-10 border border-white/5 rounded-full"></div>
            <div className="absolute inset-20 border border-white/10 rounded-full animate-[spin_60s_linear_infinite]"></div>
            
            {/* The nodes */}
            {locations.map((loc) => (
              <button
                key={loc.id}
                className={`absolute w-12 h-12 -ml-6 -mt-6 rounded-full flex items-center justify-center transition-all ${activeLoc.id === loc.id ? 'z-20 scale-125' : 'z-10 hover:scale-110'}`}
                style={{ top: loc.top, left: loc.left }}
                onClick={() => setActiveLoc(loc)}
              >
                <div className={`w-3 h-3 rounded-full ${activeLoc.id === loc.id ? 'bg-primary shadow-[0_0_15px_rgba(0,255,178,1)]' : 'bg-slate-500'}`}></div>
                {activeLoc.id === loc.id && (
                  <motion.div 
                    className="absolute inset-0 rounded-full border-2 border-primary"
                    animate={{ scale: [1, 2], opacity: [1, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                  />
                )}
              </button>
            ))}
            
            <svg viewBox="0 0 100 100" className="w-[80%] h-[80%] text-white/5 absolute pointer-events-none">
               <path fill="currentColor" d="M30 20 L70 20 L80 50 L50 90 L20 50 Z" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

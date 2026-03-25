import { motion } from 'framer-motion';
import { Battery, PowerOff, ShieldCheck } from 'lucide-react';
import { GlassCard } from '../ui/Cards';

export default function FuelCells() {
  const benefits = [
    { title: "Modular & Scalable", icon: <Battery className="text-primary mb-4" size={32}/>, desc: "Drop-in capacity deployment from decentralized 50kW units to multi-megawatt base stations." },
    { title: "Zero Noise Signature", icon: <PowerOff className="text-secondary mb-4" size={32}/>, desc: "Silent electrochemical conversion allows deployment directly within dense urban grids." },
    { title: "Combustion-Free", icon: <ShieldCheck className="text-emerald-400 mb-4" size={32}/>, desc: "Zero NOx or SOx emissions. The only exhaust is pure water vapor and usable thermal energy." }
  ];

  return (
    <div className="py-24 bg-slate-950/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/3">
            <h2 className="text-4xl font-bold text-white mb-6">Why Fuel Cells?</h2>
            <p className="text-xl text-slate-400 mb-8 leading-relaxed">
              We bypass traditional combustion turbines entirely. Solid Oxide Fuel Cells (SOFC) provide unparalleled electrical efficiency for baseload generation.
            </p>
          </div>
          
          <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-3 gap-6">
            {benefits.map((b, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <GlassCard className="h-full border-white/5 hover:border-primary/30 transition-colors">
                  {b.icon}
                  <h3 className="text-xl font-bold text-white mb-3">{b.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{b.desc}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

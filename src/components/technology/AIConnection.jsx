import { motion } from 'framer-motion';
import { Cpu, Network, Database } from 'lucide-react';
import { Button } from '../ui/Buttons';

export default function AIConnection() {
  return (
    <div className="py-24 relative overflow-hidden">
      {/* Grid Pattern Background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,black_70%,transparent_100%)]"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center gap-16">
        <motion.div className="flex-1" initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 border border-secondary/30 text-secondary text-sm font-medium mb-6">
            <Cpu size={14} /> Edge Computing
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Sanitation as <br/><span className="text-secondary drop-shadow-[0_0_10px_rgba(58,134,255,0.8)]">AI Infrastructure</span></h2>
          <p className="text-lg text-slate-300 mb-8 leading-relaxed max-w-lg">
            AI demands massive, continuous power. We co-locate high-performance computing clusters directly at our distributed digestion nodes, powering hyperscale algorithms entirely off-grid.
          </p>
          <ul className="space-y-4 mb-8">
            <li className="flex items-center gap-3 text-slate-400">
              <Network className="text-primary" size={20} /> Decentralized Network Architecture
            </li>
            <li className="flex items-center gap-3 text-slate-400">
              <Database className="text-primary" size={20} /> Resilient Data Processing Nodes
            </li>
          </ul>
          <Button variant="secondary">Explore Node Specs</Button>
        </motion.div>

        <motion.div className="flex-1 relative" initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>
          <div className="aspect-square max-w-md mx-auto relative flex items-center justify-center">
            <div className="absolute w-[80%] h-[80%] rounded-full border border-secondary/20 animate-[spin_10s_linear_infinite]"></div>
            <div className="absolute w-[60%] h-[60%] rounded-full border border-primary/30 border-dashed animate-[spin_15s_linear_infinite_reverse]"></div>
            <div className="w-32 h-32 bg-background rounded-full border-2 border-secondary flex items-center justify-center shadow-[0_0_50px_rgba(58,134,255,0.4)] z-10">
              <Cpu size={48} className="text-secondary drop-shadow-[0_0_10px_rgba(58,134,255,0.8)]" />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

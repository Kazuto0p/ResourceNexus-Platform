import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Settings, Zap, ArrowRight, Droplet, Flame } from 'lucide-react';
import { GlowCard } from '../ui/Cards';

export default function ProcessFlow() {
  const steps = [
    {
      id: 1,
      title: "Biological Feedstock",
      icon: <Droplet size={24} className="text-amber-500" />,
      detail: "Municipal and organic waste streams are continuously collected and fed into the decentralized digester nodes."
    },
    {
      id: 2,
      title: "Anaerobic Digestion",
      icon: <Settings size={24} className="text-emerald-500" />,
      detail: "AI-optimized fermentation extracts maximum biomethane while producing high-grade agricultural digestate."
    },
    {
      id: 3,
      title: "Methane Capture",
      icon: <Flame size={24} className="text-blue-400" />,
      detail: "High-purity CH4 is scrubbed and captured, intercepting potent greenhouse gases before atmospheric release."
    },
    {
      id: 4,
      title: "Fuel Cell Conversion",
      icon: <Zap size={24} className="text-primary" />,
      detail: "Electrochemical conversion produces clean, silent, and continuous baseload power without combustion."
    }
  ];

  const [activeStep, setActiveStep] = useState(steps[0]);

  return (
    <div className="py-24">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold mb-4">The Synthesis Process</h2>
        <p className="text-slate-400 max-w-2xl mx-auto">A closed-loop system transforming organic liabilities into high-value clean energy.</p>
      </div>
      
      <div className="flex flex-col lg:flex-row items-center justify-between gap-8 max-w-6xl mx-auto px-6">
        {/* Pipeline Visual */}
        <div className="flex-1 w-full relative">
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-white/5 -translate-y-1/2 rounded-full z-0 overflow-hidden">
            <motion.div 
              className="h-full bg-gradient-to-r from-transparent via-primary to-transparent w-1/2"
              animate={{ x: ['-100%', '200%'] }}
              transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
            />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 relative z-10">
            {steps.map((step, index) => (
              <div key={step.id} className="relative group cursor-pointer" onClick={() => setActiveStep(step)}>
                <motion.div 
                  className={`p-6 rounded-2xl border transition-all duration-300 ${activeStep.id === step.id ? 'bg-primary/20 border-primary shadow-[0_0_20px_rgba(0,255,178,0.3)]' : 'bg-background hover:bg-white/5 border-white/10'}`}
                  whileHover={{ y: -5 }}
                >
                  <div className="w-12 h-12 rounded-full bg-background border border-white/10 flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform">
                    {step.icon}
                  </div>
                  <h4 className="font-bold text-white mb-2">{step.title}</h4>
                </motion.div>
                
                {index < steps.length - 1 && (
                  <div className="hidden lg:flex absolute top-1/2 -right-6 text-primary/50 animate-pulse -translate-y-1/2 z-20">
                    <ArrowRight size={20} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Detail View */}
      <div className="mt-12 max-w-3xl mx-auto px-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStep.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <GlowCard className="text-center p-8">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/20 mb-6 border border-primary/30">
                {activeStep.icon}
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">{activeStep.title} Detailed Mechanics</h3>
              <p className="text-lg text-slate-300 leading-relaxed">{activeStep.detail}</p>
            </GlowCard>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

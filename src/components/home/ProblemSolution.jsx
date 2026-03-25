import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, Leaf } from 'lucide-react';

export default function ProblemSolution() {
  const [isSolution, setIsSolution] = useState(false);

  return (
    <section className="py-32 relative overflow-hidden bg-slate-950/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">The <span className={isSolution ? "text-primary transition-colors duration-500" : "text-red-500 transition-colors duration-500"}>Transformation</span> Paradigm</h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Drag the slider or click to see how we turn environmental liabilities into civilizational assets.
          </p>
        </div>

        <div className="relative h-[500px] w-full max-w-5xl mx-auto rounded-3xl overflow-hidden cursor-pointer" onClick={() => setIsSolution(!isSolution)}>
          <AnimatePresence initial={false}>
            {!isSolution ? (
              <motion.div
                key="problem"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 0.8 }}
                className="absolute inset-0 bg-gradient-to-br from-red-950/40 to-slate-900 border border-red-500/20 rounded-3xl flex flex-col items-center justify-center p-12 text-center"
              >
                <AlertTriangle size={64} className="text-red-500 mb-8 opacity-80" />
                <h3 className="text-3xl font-bold text-white mb-4">The Liability</h3>
                <p className="text-lg text-red-200/70 max-w-lg">
                  Untreated biological waste polluting ecosystems, contributing to massive greenhouse gas emissions, and creating systemic health risks.
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="solution"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 0.8 }}
                className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 border border-primary/30 rounded-3xl flex flex-col items-center justify-center p-12 text-center shadow-[0_0_50px_rgba(0,255,178,0.15)]"
              >
                <Leaf size={64} className="text-primary mb-8 animate-float" />
                <h3 className="text-3xl font-bold text-white mb-4 glow-text">The Asset</h3>
                <p className="text-lg text-primary/80 max-w-lg">
                  Continuous clean energy driving AI nodes, zero-emission fuel cells for grid stability, and nutrient-rich byproducts for agriculture.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
          
          {/* Toggle Hint */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4 bg-background/80 backdrop-blur-md border border-white/10 px-6 py-3 rounded-full z-10">
            <span className={`text-sm font-medium ${!isSolution ? 'text-red-400' : 'text-slate-500'}`}>Waste</span>
            <div className="w-12 h-6 bg-slate-800 rounded-full relative">
              <motion.div 
                className={`absolute top-1 w-4 h-4 rounded-full ${isSolution ? 'bg-primary' : 'bg-red-500'}`}
                animate={{ left: isSolution ? "28px" : "4px" }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              />
            </div>
            <span className={`text-sm font-medium ${isSolution ? 'text-primary' : 'text-slate-500'}`}>Energy</span>
          </div>
        </div>
      </div>
    </section>
  );
}

import { motion } from 'framer-motion';
import { CarFront, Zap, ActivitySquare, ShieldCheck, Wifi, Lightbulb } from 'lucide-react';
import { GlassCard } from '../ui/Cards';

export default function UseCases() {
  const cases = [
    { title: "Traffic Optimization", icon: <CarFront size={32}/>, desc: "AI nodes process live camera feeds at intersections to optimize traffic light timing, reducing gridlock and idling emissions." },
    { title: "EV Charging Infrastructure", icon: <Zap size={32}/>, desc: "Continuous baseload fuel cell power ensures rapid EV charging stations remain operational even during grid blackouts." },
    { title: "Predictive Public Health", icon: <ActivitySquare size={32}/>, desc: "Wastewater biosensors integrated into digestion nodes act as an early warning system for localized pathogen outbreaks." },
    { title: "Grid Resilience Microgrids", icon: <ShieldCheck size={32}/>, desc: "Neighborhood-level decentralized energy ensures hospitals and emergency services have continuous, uninterrupted power." },
    { title: "Municipal Broadband", icon: <Wifi size={32}/>, desc: "Co-locating Wi-Fi and 5G small cells at our energy nodes creates a contiguous network canopy across the smart city." },
    { title: "Smart Street Lighting", icon: <Lightbulb size={32}/>, desc: "Direct DC power from fuel cells powers adaptive LED streetlights, adjusting intensity based on real-time pedestrian presence." }
  ];

  return (
    <div className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Urban Operating System</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Our nodes do more than generate power—they supply the computing and sensor framework for the smart city of tomorrow.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cases.map((c, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              <GlassCard className="h-full hover:bg-white/10 transition-colors group">
                <div className="text-primary mb-6 p-4 rounded-xl bg-primary/10 inline-block group-hover:scale-110 transition-transform">
                  {c.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{c.title}</h3>
                <p className="text-slate-400 leading-relaxed text-sm">
                  {c.desc}
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

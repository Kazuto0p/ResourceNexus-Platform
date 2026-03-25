import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { GlowCard } from '../ui/Cards';

const Counter = ({ end, duration = 2, suffix = "" }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  
  useEffect(() => {
    if (isInView) {
      let startTimestamp = null;
      const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);
        setCount(Math.floor(progress * end));
        if (progress < 1) {
          window.requestAnimationFrame(step);
        }
      };
      window.requestAnimationFrame(step);
    }
  }, [isInView, end, duration]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
};

export default function KPIDashboard() {
  const kpis = [
    { title: "Waste Processed (Tons)", value: 450000, suffix: "+", color: "text-emerald-400" },
    { title: "Methane Captured (m³)", value: 12500000, suffix: "", color: "text-blue-400" },
    { title: "Clean Energy Generated (MWh)", value: 85000, suffix: "+", color: "text-primary" },
    { title: "Carbon Offset (Tons CO2e)", value: 320000, suffix: "", color: "text-amber-400" }
  ];

  return (
    <div className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-medium mb-6">
            Live Platform Metrics
          </div>
          <h2 className="text-4xl font-bold mb-4">Measurable Impact</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Our civilizational infrastructure delivers quantified returns across environmental and economic axes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {kpis.map((kpi, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              <GlowCard className="text-center group border-white/5 h-full flex flex-col justify-center">
                <div className="mb-4 flex justify-end">
                  <ArrowUpRight className={`${kpi.color} opacity-50 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all`} size={20} />
                </div>
                <h3 className={`text-4xl md:text-5xl font-bold mb-2 ${kpi.color} drop-shadow-md font-heading`}>
                  <Counter end={kpi.value} suffix={kpi.suffix} />
                </h3>
                <p className="text-slate-400 text-sm font-medium uppercase tracking-wider">{kpi.title}</p>
              </GlowCard>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

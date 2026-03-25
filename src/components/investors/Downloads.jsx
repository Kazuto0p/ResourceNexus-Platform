import { Download } from 'lucide-react';
import { GlassCard } from '../ui/Cards';

export default function Downloads() {
  const docs = [
    { title: "Global Export Model Whitepaper", desc: "Technical deep-dive into modular scalability across emerging markets.", size: "4.2 MB PDF" },
    { title: "National Rollout Strategy (India)", desc: "Phase 2 expansion metrics and projected economic impact through 2030.", size: "6.8 MB PDF" },
    { title: "ESG Impact Audit 2025", desc: "Third-party audited life-cycle analysis of our carbon negative footprint.", size: "3.1 MB PDF" }
  ];

  return (
    <div className="py-24 text-center">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-4xl font-bold mb-4">Investor Resources</h2>
        <p className="text-slate-400 mb-12 max-w-2xl mx-auto">Detailed financial modeling and technical architecture documentation are available for institutional partners.</p>
        
        <div className="flex flex-col gap-4 text-left">
          {docs.map((doc, i) => (
            <GlassCard key={i} className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 hover:bg-white/10 transition-colors group cursor-pointer border-white/5">
              <div>
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors">{doc.title}</h3>
                <p className="text-slate-400 text-sm">{doc.desc}</p>
              </div>
              <div className="flex items-center gap-4 shrink-0 mt-4 md:mt-0">
                <span className="text-slate-500 text-sm font-medium">{doc.size}</span>
                <button className="p-3 bg-white/5 rounded-full text-white group-hover:bg-primary group-hover:text-background transition-colors">
                  <Download size={20} />
                </button>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </div>
  );
}

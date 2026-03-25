import { motion } from 'framer-motion';
import { ArrowRight, Calendar, User } from 'lucide-react';
import { GlassCard, GlowCard } from '../ui/Cards';

export default function BlogGrid() {
  const featured = {
    title: "Sanitation-to-Energy: The Final Frontier in AI Infrastructure",
    category: "Technology",
    date: "March 2026",
    author: "Dr. Arun Kumar",
    excerpt: "How hyperscale data centers are partnering with our decentralized digestion nodes to achieve true 24/7 carbon-negative baseload power, bypassing grid bottlenecks entirely.",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
  };

  const articles = [
    { title: "Kochi Port Authority Deploys First Megawatt-Scale Oceanic Node", category: "Global Expansion", date: "Feb 2026", author: "Priya Sharma" },
    { title: "Breaking Down the UN SDG Alignment Report 2025", category: "Sustainability", date: "Jan 2026", author: "Rajiv Menon" },
    { title: "Why Solid Oxide Fuel Cells Outperform Turbines in Urban Centers", category: "Technology", date: "Dec 2025", author: "Engineering Team" },
    { title: "From Waste to Asset: The Municipal Economics of Circularity", category: "Sustainability", date: "Nov 2025", author: "Dr. Arun Kumar" }
  ];

  return (
    <div className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Featured Article */}
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-medium mb-6">
            Featured
          </div>
          <GlowCard className="p-0 overflow-hidden border-primary/20 hover:border-primary/50 cursor-pointer group">
            <div className="flex flex-col lg:flex-row">
              <div className="lg:w-1/2 overflow-hidden h-64 lg:h-auto">
                <img src={featured.image} alt={featured.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter grayscale group-hover:grayscale-0" />
              </div>
              <div className="lg:w-1/2 p-8 lg:p-12 flex flex-col justify-center bg-slate-900/50">
                <span className="text-secondary font-medium tracking-wide text-sm mb-3 uppercase">{featured.category}</span>
                <h3 className="text-3xl lg:text-4xl font-bold text-white mb-6 group-hover:text-primary transition-colors">{featured.title}</h3>
                <p className="text-slate-400 mb-8 leading-relaxed">{featured.excerpt}</p>
                <div className="flex items-center justify-between mt-auto">
                  <div className="flex gap-4 text-sm text-slate-500">
                    <span className="flex items-center gap-1"><Calendar size={14}/> {featured.date}</span>
                    <span className="flex items-center gap-1"><User size={14}/> {featured.author}</span>
                  </div>
                  <ArrowRight className="text-primary opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all" />
                </div>
              </div>
            </div>
          </GlowCard>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {articles.map((article, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              <GlassCard className="h-full flex flex-col hover:bg-white/10 transition-colors cursor-pointer group">
                <span className="text-secondary font-medium tracking-wide text-xs mb-3 uppercase">{article.category}</span>
                <h4 className="text-xl font-bold text-white mb-4 group-hover:text-primary transition-colors leading-snug">{article.title}</h4>
                <div className="flex items-center justify-between mt-auto pt-6 border-t border-white/10">
                  <div className="flex gap-4 text-xs text-slate-500">
                    <span className="flex items-center gap-1"><Calendar size={12}/> {article.date}</span>
                    <span className="flex items-center gap-1"><User size={12}/> {article.author}</span>
                  </div>
                  <ArrowRight size={16} className="text-slate-600 group-hover:text-primary transition-colors" />
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

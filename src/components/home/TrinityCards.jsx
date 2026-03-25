import { motion } from 'framer-motion';
import { Leaf, Users, LineChart } from 'lucide-react';
import { GlowCard } from '../ui/Cards';

export default function TrinityCards() {
  const cards = [
    {
      title: "Environmental",
      icon: <Leaf size={32} className="text-primary" />,
      description: "Net-negative emissions through profound methane capture and displacement of fossil-fueled edge computing.",
      color: "from-emerald-500/20 to-primary/10"
    },
    {
      title: "Social",
      icon: <Users size={32} className="text-secondary" />,
      description: "Eradicating systemic sanitation failures, elevating public health, and creating localized green jobs.",
      color: "from-blue-500/20 to-secondary/10"
    },
    {
      title: "Economic",
      icon: <LineChart size={32} className="text-amber-400" />,
      description: "High-yield civilizational infrastructure offering long-term stable returns through multi-stream revenue.",
      color: "from-amber-500/20 to-orange-500/10"
    }
  ];

  return (
    <section className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">The Sustainability Trinity</h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Our platform simultaneously optimizes across environmental, social, and economic axes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <GlowCard className={`h-full bg-gradient-to-br ${card.color} border-white/5`}>
                <div className="mb-6 bg-background/50 w-16 h-16 rounded-2xl flex items-center justify-center border border-white/10">
                  {card.icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">{card.title}</h3>
                <p className="text-slate-400 leading-relaxed">
                  {card.description}
                </p>
              </GlowCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

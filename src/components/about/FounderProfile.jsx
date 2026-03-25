import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { GlowCard } from '../ui/Cards';

export default function FounderProfile() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
      >
        <div className="relative p-2 rounded-3xl bg-gradient-to-br from-primary/30 to-secondary/30 w-full aspect-square max-w-md mx-auto lg:mx-0">
          <div className="absolute inset-0 bg-background/50 rounded-3xl backdrop-blur-sm"></div>
          <img 
            src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
            alt="Founder" 
            className="rounded-3xl relative z-10 w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-700"
          />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
      >
        <GlowCard>
          <Quote className="text-primary/50 mb-6" size={40} />
          <h3 className="text-3xl font-bold mb-4">A Vision for Civilizational Infrastructure</h3>
          <p className="text-lg text-slate-300 mb-6 leading-relaxed">
            "We are not merely treating waste; we are fundamentally restructuring how humanity interfaces with its resources. Influenced by Dr. A.P.J. Abdul Kalam's vision, our platform converts the greatest urban liability into the foundational energy for the AI era."
          </p>
          <div className="border-t border-white/10 pt-6 mt-6">
            <h5 className="font-bold text-white text-xl">Dr. Arun Kumar</h5>
            <span className="text-primary">Founder & Chief Visionary</span>
          </div>
        </GlowCard>
      </motion.div>
    </div>
  );
}

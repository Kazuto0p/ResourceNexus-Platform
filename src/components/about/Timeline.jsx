import { motion } from 'framer-motion';

export default function Timeline() {
  const events = [
    { year: "2015", title: "The Kalam Inspiration", desc: "Inspired by A. P. J. Abdul Kalam's vision for sustainable urban infrastructure." },
    { year: "2018", title: "First Pilot", desc: "Successfully deployed the first modular sanitation-to-energy node." },
    { year: "2021", title: "AI Integration", desc: "Incorporated edge computing to optimize anaerobic digestion yields." },
    { year: "2024", title: "National Scale", desc: "Expanding civilizational infrastructure across multiple smart cities." }
  ];

  return (
    <div className="relative border-l border-primary/30 ml-4 md:ml-0 md:pl-0 space-y-12 pb-12">
      {events.map((event, i) => (
        <motion.div 
          key={i}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: i * 0.2 }}
          className="relative pl-8 md:pl-0"
        >
          {/* Timeline Dot */}
          <div className="absolute -left-[41px] md:left-1/2 md:-ml-[9px] w-4 h-4 rounded-full bg-primary shadow-[0_0_10px_rgba(0,255,178,0.8)] z-10"></div>
          
          <div className={`md:w-1/2 ${i % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12 md:ml-auto'}`}>
            <span className="text-secondary font-bold text-xl block mb-2">{event.year}</span>
            <div className="glass-card p-6">
              <h4 className="text-xl font-bold text-white mb-2">{event.title}</h4>
              <p className="text-slate-400">{event.desc}</p>
            </div>
          </div>
        </motion.div>
      ))}
      <div className="hidden md:block absolute top-0 bottom-0 left-1/2 w-px bg-primary/30 -ml-px"></div>
    </div>
  );
}

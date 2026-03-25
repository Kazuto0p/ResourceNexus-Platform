import { motion } from 'framer-motion';

export default function SDGGrid() {
  const sdgs = [
    { num: "06", title: "Clean Water & Sanitation", color: "bg-[#26bde2]" },
    { num: "07", title: "Affordable & Clean Energy", color: "bg-[#fcc30b]" },
    { num: "09", title: "Industry, Innovation & Infrastructure", color: "bg-[#fd6925]" },
    { num: "11", title: "Sustainable Cities & Communities", color: "bg-[#fd9d24]" },
    { num: "13", title: "Climate Action", color: "bg-[#3f7e44]" },
  ];

  return (
    <div className="py-24 bg-slate-950/50">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row gap-16 items-center">
        <div className="md:w-1/3 text-left">
          <h2 className="text-4xl font-bold mb-6">UN SDG Alignment</h2>
          <p className="text-slate-400 leading-relaxed max-w-sm">
            Our platform inherently addresses multiple Sustainable Development Goals simultaneously. By transforming the sanitation crisis into an energy asset, we create compounding positive externalities for urban centers globally.
          </p>
        </div>
        
        <div className="md:w-2/3 grid grid-cols-2 md:grid-cols-3 gap-4">
          {sdgs.map((sdg, i) => (
            <motion.div 
              key={sdg.num}
              initial={{ opacity: 0, scale: 0.9 }} 
              whileInView={{ opacity: 1, scale: 1 }} 
              viewport={{ once: true }} 
              transition={{ delay: i * 0.1 }}
              className={`${sdg.color} p-6 rounded-xl aspect-square flex flex-col justify-between hover:scale-105 transition-transform cursor-default shadow-lg`}
            >
              <span className="text-white/80 font-heading font-bold text-lg border-b border-white/20 pb-2 mb-2 inline-block w-full">Goal {sdg.num}</span>
              <h4 className="text-white font-bold text-lg leading-tight mt-auto">{sdg.title}</h4>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

import { motion } from 'framer-motion';
import { Mail, MapPin } from 'lucide-react';
import { Button } from '../ui/Buttons';
import { GlassCard } from '../ui/Cards';

export default function ContactForm() {
  return (
    <div className="py-24">
      <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row gap-16">
        {/* Left Info */}
        <div className="lg:w-1/3">
          <h2 className="text-4xl font-bold text-white mb-6">Initiate Contact</h2>
          <p className="text-slate-400 mb-12 leading-relaxed">
            Deployment of decentralized nodes requires high-level geographic, regulatory, and technical synergy. Partner with us to transform your municipal or corporate waste footprint.
          </p>
          
          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-primary/10 text-primary rounded-xl shrink-0"><MapPin size={24}/></div>
              <div>
                <h4 className="font-bold text-white mb-1">Global Headquarters</h4>
                <p className="text-slate-400 text-sm">Resource Nexus Platform<br/>Kalam Innovation Park, Level 4<br/>Bangalore, India 560001</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="p-3 bg-secondary/10 text-secondary rounded-xl shrink-0"><Mail size={24}/></div>
              <div>
                <h4 className="font-bold text-white mb-1">Direct Liaison</h4>
                <p className="text-slate-400 text-sm">partnerships@resourcenexus.ai<br/>invest@resourcenexus.ai</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Form */}
        <div className="lg:w-2/3">
          <GlassCard className="p-8 md:p-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full mix-blend-screen filter blur-[80px] -z-10"></div>
            
            <form className="space-y-6 relative z-10" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">Organization Name</label>
                  <input type="text" className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors" placeholder="Govt / Corp Entity" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">Contact Person</label>
                  <input type="text" className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors" placeholder="Full Name" />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">Email Address</label>
                  <input type="email" className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors" placeholder="official@domain.com" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">Inquiry Type</label>
                  <select className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-slate-300 focus:outline-none focus:border-primary transition-colors appearance-none">
                    <option>Municipal Partnership</option>
                    <option>Institutional Investment</option>
                    <option>Research Collaboration</option>
                    <option>Media & Press Inquiry</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Project Specifics / Message</label>
                <textarea rows="4" className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors resize-none" placeholder="Briefly describe the geographic scope and daily waste tonnage..."></textarea>
              </div>

              <Button type="submit" variant="primary" className="w-full justify-center mt-4">Transmit Inquiry</Button>
            </form>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}

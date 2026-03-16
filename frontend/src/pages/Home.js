import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiShield, FiCpu, FiActivity, FiSearch, FiCheckCircle } from 'react-icons/fi';

const features = [
  {
    title: "Deep Learning Toxicity",
    desc: "Predict molecular toxicity using models trained on Tox21 datasets with over 85% accuracy.",
    icon: FiShield,
    color: "text-red-400",
    bg: "bg-red-500/10"
  },
  {
    title: "AI Binding Affinity",
    desc: "Screen compounds and predict binding scores using Gradient Boosting regression models.",
    icon: FiCpu,
    color: "text-primary-400",
    bg: "bg-primary-500/10"
  },
  {
    title: "Bioinformatics Search",
    desc: "Direct integration with PubChem and UniProt for real-time molecular and protein structural data.",
    icon: FiSearch,
    color: "text-accent-400",
    bg: "bg-accent-500/10"
  },
  {
    title: "Disease Pathways",
    desc: "Analyze disease-protein interactions to identify potential therapeutic targets faster.",
    icon: FiActivity,
    color: "text-purple-400",
    bg: "bg-purple-500/10"
  }
];

export default function Home() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-4 md:px-8">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-6xl h-full pointer-events-none opacity-20">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary-500 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-500 rounded-full blur-[120px]" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block py-1.5 px-4 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-400 text-sm font-semibold mb-6">
              Revolutionizing Drug Discovery with AI
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold leading-tight tracking-tight mb-8">
              Accelerate Breakthroughs <br />
              <span className="text-gradient">From Lab to Life</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto mb-10 leading-relaxed">
              Our platform combines Deep Learning, Bioinformatics, and real-time Molecular APIs to help researchers identify, screen, and validate drug candidates in days, not years.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/signup" className="btn-primary w-full sm:w-auto flex items-center justify-center gap-2 group">
                Get Started for Free <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/drug-search" className="btn-secondary w-full sm:w-auto">
                Explore Databases
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="mt-20 relative"
          >
            <div className="glass p-1 md:p-2 rounded-3xl overflow-hidden shadow-2xl shadow-primary-500/10">
              <div className="bg-dark-800 rounded-2xl p-4 md:p-8 aspect-video md:aspect-[21/9] flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
                <div className="relative text-center">
                    <div className="flex justify-center -space-x-4 mb-8">
                       {[1,2,3,4].map(i => (
                         <div key={i} className="w-16 h-16 md:w-24 md:h-24 rounded-2xl glass-dark flex items-center justify-center border-glow animate-float" style={{ animationDelay: `${i * 0.5}s` }}>
                            <div className={`w-8 h-8 md:w-12 md:h-12 rounded-full bg-primary-500/20 flex items-center justify-center`}>
                                <div className="w-3 h-3 md:w-5 md:h-5 bg-primary-500 rounded-full blur-sm" />
                            </div>
                         </div>
                       ))}
                    </div>
                    <div className="flex items-center gap-2 text-primary-400 font-mono text-sm md:text-base justify-center">
                       <span className="h-0.5 w-8 bg-primary-500/50" />
                       AI-POWERED MOLECULAR SCREENING ACTIVE
                       <span className="h-0.5 w-8 bg-primary-500/50" />
                    </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 px-4 md:px-8 max-w-7xl mx-auto">
            <div className="text-center mb-20">
              <h2 className="section-title mb-4">Powerful Analysis Tools</h2>
              <p className="text-gray-400">Everything you need to accelerate your drug research pipeline.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((f, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="card group cursor-default"
                >
                  <div className={`w-14 h-14 ${f.bg} ${f.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <f.icon size={28} />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-white">{f.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Stats Bar */}
          <section className="py-12 px-4 border-y border-white/10 bg-white/[0.02]">
             <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
                {[
                  { val: "10M+", label: "Compounds Indexed" },
                  { val: "85%", label: "Toxicity Accuracy" },
                  { val: "5k+", label: "Target Proteins" },
                  { val: "24/7", label: "Real-time Analysis" }
                ].map((s, i) => (
                  <div key={i} className="text-center">
                    <div className="text-3xl font-extrabold text-primary-400 mb-1">{s.val}</div>
                    <div className="text-xs font-medium text-gray-500 uppercase tracking-widest">{s.label}</div>
                  </div>
                ))}
             </div>
          </section>

          {/* CTA */}
          <section className="py-24 px-4 md:px-8 max-w-5xl mx-auto text-center">
             <div className="glass p-12 md:p-20 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500/10 rounded-full blur-[80px]" />
                <h2 className="text-4xl font-bold mb-6 relative z-10">Ready to Discover the Future?</h2>
                <p className="text-gray-400 mb-10 text-lg relative z-10">Join researchers worldwide using AI to save lives.</p>
                <Link to="/signup" className="btn-primary relative z-10">Create Your Free Account</Link>
             </div>
      </section>
    </div>
  );
}

import React from 'react';
import Hero from '../components/Hero';
import { motion } from 'framer-motion';

const Home = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Hero />
      
      {/* Mission Statement Section */}
      <section id="about" className="section-padding bg-birana-navy relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-birana-accent/5 rounded-full blur-[120px]"></div>
        </div>
        
        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="flex flex-col md:flex-row items-start gap-20">
            <div className="md:w-1/2">
              <motion.span 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="text-birana-accent text-sm font-bold tracking-[0.4em] uppercase mb-8 block"
              >
                Our Philosophy
              </motion.span>
              <h2 className="text-5xl md:text-7xl font-serif italic mb-10 text-white leading-[1.1]">
                Bridging the gap between <span className="text-gradient">Logic</span> and <span className="text-gradient">Soul</span>.
              </h2>
            </div>
            <div className="md:w-1/2 md:pt-12">
              <p className="text-2xl text-birana-light leading-relaxed font-light mb-10">
                We build high-impact digital solutions, AI SaaS products, and global 
                applications that redefine stability and cultural resonance.
              </p>
              <p className="text-birana-light/60 leading-relaxed font-light">
                By combining deep technical mastery with an innate understanding of human experience, 
                we create software that isn't just functional—it's foundational. Our ecosystem scales 
                from New York to Addis Ababa, empowering visionary partners across the globe.
              </p>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default Home;

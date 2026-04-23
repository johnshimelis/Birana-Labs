import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
    return (
        <section className="relative min-h-screen pt-32 flex items-center justify-center overflow-hidden hero-mesh">
            {/* Ambient Background Elements */}
            <div className="absolute inset-0 z-0">
                <motion.div 
                    animate={{ 
                        scale: [1, 1.2, 1],
                        opacity: [0.1, 0.2, 0.1],
                        rotate: [0, 90, 0],
                        x: [0, 100, 0],
                        y: [0, -50, 0]
                    }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-birana-accent/20 rounded-full blur-[120px]"
                ></motion.div>
                <motion.div 
                    animate={{ 
                        scale: [1, 1.3, 1],
                        opacity: [0.05, 0.1, 0.05],
                        rotate: [0, -90, 0],
                        x: [0, -100, 0],
                        y: [0, 50, 0]
                    }}
                    transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                    className="absolute bottom-[-10%] left-[-5%] w-[700px] h-[700px] bg-birana-violet/20 rounded-full blur-[150px]"
                ></motion.div>
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03] mix-blend-overlay"></div>
            </div>

            <div className="container mx-auto px-6 relative z-10 text-center">
                <div className="max-w-5xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1 }}
                        className="inline-flex items-center gap-3 py-2.5 px-6 mb-12 text-[10px] font-bold tracking-[0.5em] uppercase border border-birana-accent/20 rounded-full bg-birana-accent/5 backdrop-blur-md text-birana-accent group cursor-pointer hover:bg-birana-accent/10 transition-all duration-500"
                    >
                        <Sparkles size={14} className="animate-pulse group-hover:rotate-12 transition-transform" />
                        Birana Labs | Global Digital Innovation
                    </motion.div>

                    <h1 className="text-7xl md:text-[115px] font-serif italic mb-10 leading-[0.85] text-white tracking-tighter">
                        {"Engineering the".split(" ").map((word, i) => (
                            <motion.span
                                key={i}
                                initial={{ opacity: 0, y: 40 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.2 + (i * 0.1), ease: [0.23, 1, 0.32, 1] }}
                                className="inline-block mr-4"
                            >
                                {word}
                            </motion.span>
                        ))}
                        <br />
                        {"Digital Renaissance".split(" ").map((word, i) => (
                            <motion.span
                                key={i}
                                initial={{ opacity: 0, y: 40 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.5 + (i * 0.1), ease: [0.23, 1, 0.32, 1] }}
                                className="text-gradient inline-block mr-4 py-2"
                            >
                                {word}
                            </motion.span>
                        ))}
                    </h1>

                    <motion.p 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1.5, delay: 1 }}
                        className="text-xl md:text-2xl text-birana-light max-w-3xl mx-auto mb-16 leading-relaxed font-light"
                    >
                        We build high-impact software ecosystems that bridge technical mastery 
                        with cultural soul. From AI SaaS to global fintech, we define 
                        the next generation of digital excellence.
                    </motion.p>

                    <motion.div 
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.8 }}
                        className="flex flex-col sm:flex-row items-center justify-center gap-8"
                    >
                        <Link 
                            to="/ecosystem" 
                            className="group btn-primary px-12 py-6 text-sm flex items-center gap-4 active:scale-95 transition-all"
                        >
                            Explore Ecosystem
                            <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform duration-300" />
                        </Link>
                        <Link 
                            to="/contact" 
                            className="text-white text-sm font-bold uppercase tracking-[0.2em] relative group"
                        >
                            Connect With Us
                            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-birana-accent transition-all duration-300 group-hover:w-full"></span>
                        </Link>
                    </motion.div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.4, y: [0, 10, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: 2 }}
                className="absolute bottom-12 left-1/2 -translate-x-1/2"
            >
                <div className="w-[1px] h-20 bg-gradient-to-b from-birana-accent to-transparent"></div>
            </motion.div>
        </section>
    );
};

export default Hero;

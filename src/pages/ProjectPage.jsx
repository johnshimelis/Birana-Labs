import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Cpu, Target, Layers, Shield, Sparkles } from 'lucide-react';

const projects = {
    'achaye': {
        title: 'Achaye',
        type: 'AI SaaS',
        longDesc: 'Achaye represents the transition of AI from a tool to a companion. Built on proprietary sentiment engines, it offers deep emotional resonance and adaptive intelligence for global users.',
        image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1200',
        tech: ['PyTorch', 'Next.js', 'Redis', 'WebSockets'],
        vision: 'To humanize the digital interface through empathetic response systems.',
        impact: 'Redefining emotional tech across 12 countries.'
    },
    'home-addis': {
        title: 'Home Addis',
        type: 'Real Estate',
        longDesc: 'A comprehensive digital ecosystem for modern urban living. Home Addis streamlines the entire lifecycle of property acquisition and management in the heart of Ethiopia.',
        image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=1200',
        tech: ['Node.js', 'MongoDB', 'Mapbox', 'AWS'],
        vision: 'Standardizing trust in the East African property market.',
        impact: 'Facilitating over $10M in property transitions yearly.'
    },
    'agelgay': {
        title: 'Agelgay',
        type: 'Marketplace',
        longDesc: 'The premier marketplace for elite technical services. Agelgay connects top-tier, verified professionals with consumers demanding premium service quality and execution.',
        image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=1200',
        tech: ['React Native', 'Go', 'GCP', 'PostgreSQL'],
        vision: 'A world where quality professional help is a single tap away.',
        impact: 'Empowering 500+ verified technical businesses.'
    },
    'gurshaypay': {
        title: 'GurshaPay',
        type: 'Fintech',
        longDesc: 'Digital payments infrastructure designed for the specific needs of the African creator economy, enabling micro-transactions and borderless support.',
        image: 'https://images.unsplash.com/photo-1556742044-3c52d6e88c62?auto=format&fit=crop&q=80&w=1200',
        tech: ['Solidity', 'Rust', 'EVM', 'TypeScript'],
        vision: 'Financial sovereignty for the global creative class.',
        impact: 'Processing micro-payments across 20+ creative platforms.'
    }
};

const ProjectPage = () => {
    const { id } = useParams();
    const project = projects[id];

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    if (!project) return <div>Project not found</div>;

    return (
        <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-screen bg-birana-navy pt-32 pb-20"
        >
            <div className="container mx-auto px-6">
                <Link to="/ecosystem" className="inline-flex items-center gap-4 text-birana-light/40 hover:text-birana-accent transition-all mb-20 group">
                    <ArrowLeft size={20} className="group-hover:-translate-x-2 transition-transform" />
                    <span className="text-[10px] font-bold uppercase tracking-[0.4em]">Return to Ecosystem</span>
                </Link>

                <div className="flex flex-col lg:flex-row gap-24">
                    <div className="lg:w-1/2">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                        >
                            <div className="flex items-center gap-3 mb-8">
                                <span className="h-[1px] w-12 bg-birana-accent"></span>
                                <span className="text-sm font-bold text-birana-accent uppercase tracking-[0.5em]">{project.type}</span>
                            </div>
                            <h1 className="text-7xl md:text-9xl font-serif italic text-white mb-12 tracking-tighter leading-none">
                                {project.title}
                            </h1>
                            <p className="text-2xl text-birana-light font-light leading-relaxed mb-16 opacity-80">
                                {project.longDesc}
                            </p>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
                                <div className="p-10 rounded-[2.5rem] bg-white/[0.02] border border-white/5 backdrop-blur-3xl">
                                    <Target className="text-birana-accent mb-6" size={32} />
                                    <h3 className="text-white font-bold uppercase tracking-widest mb-4">Strategic Vision</h3>
                                    <p className="text-birana-light/60 font-light leading-relaxed">{project.vision}</p>
                                </div>
                                <div className="p-10 rounded-[2.5rem] bg-white/[0.02] border border-white/5 backdrop-blur-3xl">
                                    <Sparkles className="text-birana-accent mb-6" size={32} />
                                    <h3 className="text-white font-bold uppercase tracking-widest mb-4">Global Impact</h3>
                                    <p className="text-birana-light/60 font-light leading-relaxed">{project.impact}</p>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    <div className="lg:w-1/2">
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.4 }}
                            className="sticky top-40"
                        >
                            <div className="relative rounded-[3rem] overflow-hidden group">
                                <img src={project.image} alt={project.title} className="w-full h-[600px] object-cover" />
                                <div className="absolute inset-0 bg-birana-navy/20 group-hover:bg-transparent transition-all duration-700"></div>
                            </div>

                            <div className="mt-12">
                                <h4 className="text-white text-[10px] font-bold uppercase tracking-[0.4em] mb-8">Technical Foundation</h4>
                                <div className="flex flex-wrap gap-4">
                                    {project.tech.map((t) => (
                                        <div key={t} className="px-8 py-4 rounded-full bg-white/5 border border-white/5 text-xs font-bold text-birana-accent uppercase tracking-widest">
                                            {t}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default ProjectPage;

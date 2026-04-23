import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, ArrowUpRight, X, Layers, Target, Cpu, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';

const projects = [
    {
        id: 'achaye',
        title: 'Achaye',
        description: 'A revolutionary companion AI platform designed for intuitive human-AI synergy and emotional intelligence.',
        longDesc: 'Achaye represents the pinnacle of empathetic computing. By analyzing sentiment and context in real-time, it provides users with more than just answers—it provides a partner in digital growth.',
        type: 'AI SaaS',
        image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800',
        tech: ['PyTorch', 'Next.js', 'Redis', 'WebSockets'],
        stats: { impact: 'Global', stability: '99.9%', latency: '<50ms' }
    },
    {
        id: 'home-addis',
        title: 'Home Addis',
        description: 'Modern real estate ecosystem streamlining property discovery and management in urban centers.',
        longDesc: 'Home Addis is re-engineering the urban living experience in Ethiopia. It simplifies property management, secures transactions, and connects buyers with verified listings through an intuitive interface.',
        type: 'Real Estate',
        image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=800',
        tech: ['Node.js', 'MongoDB', 'Mapbox', 'AWS'],
        stats: { impact: 'National', stability: 'High', conversion: '+40%' }
    },
    {
        id: 'agelgay',
        title: 'Agelgay',
        description: 'Elite marketplace connecting verified professionals with customers for premium home and technical services.',
        longDesc: 'Agelgay bridges the gap between service quality and accessibility. Our marketplace uses a rigorous verification protocol to ensure every project is handled by the best technicians in the industry.',
        type: 'Marketplace',
        image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=800',
        tech: ['React Native', 'Go', 'GCP', 'PostgreSQL'],
        stats: { impact: 'Regional', stability: 'Enterprise', growth: '300%' }
    },
    {
        id: 'gurshaypay',
        title: 'GurshaPay',
        description: 'Next-generation tipping and micro-payment infrastructure empowering the African creator economy.',
        longDesc: 'GurshaPay is the financial backbone for the new creative class. By facilitating low-fee micro-transactions, we allow fans to support their favorite creators across borders without banking friction.',
        type: 'Fintech',
        image: 'https://images.unsplash.com/photo-1556742044-3c52d6e88c62?auto=format&fit=crop&q=80&w=800',
        tech: ['Solidity', 'Rust', 'EVM', 'TypeScript'],
        stats: { impact: 'Global', stability: 'Audit-ready', security: 'Bank-grade' }
    }
];

const ProjectDetailModal = ({ project, onClose }) => {
    if (!project) return null;

    return (
        <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 md:p-12 overflow-y-auto"
        >
            <div className="absolute inset-0 bg-birana-navy/90 backdrop-blur-2xl" onClick={onClose}></div>
            
            <motion.div 
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                className="relative bg-birana-navy-light/80 border border-white/5 rounded-[3rem] w-full max-w-6xl shadow-2xl overflow-hidden"
            >
                <button 
                    onClick={onClose}
                    className="absolute top-8 right-8 w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-white/5 transition-all z-20 cursor-pointer"
                >
                    <X size={20} />
                </button>

                <div className="flex flex-col lg:flex-row min-h-[600px]">
                    <div className="lg:w-1/2 relative">
                        <img src={project.image} alt={project.title} className="absolute inset-0 w-full h-full object-cover opacity-80" />
                        <div className="absolute inset-0 bg-gradient-to-r from-birana-navy via-transparent to-transparent hidden lg:block"></div>
                        <div className="absolute inset-0 bg-gradient-to-t from-birana-navy via-transparent to-transparent lg:hidden"></div>
                    </div>
                    
                    <div className="lg:w-1/2 p-12 md:p-20 flex flex-col justify-center">
                        <div className="flex items-center gap-3 mb-6">
                            <span className="h-[1px] w-8 bg-birana-accent"></span>
                            <span className="text-xs font-bold text-birana-accent uppercase tracking-[0.4em]">{project.type}</span>
                        </div>
                        
                        <h2 className="text-5xl md:text-7xl font-serif italic text-white mb-8 tracking-tighter leading-none">{project.title}</h2>
                        <p className="text-xl text-birana-light font-light leading-relaxed mb-12">{project.longDesc}</p>
                        
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-8 mb-12">
                            {Object.entries(project.stats).map(([k, v]) => (
                                <div key={k}>
                                    <h4 className="text-[10px] font-bold text-white/30 uppercase tracking-[0.3em] mb-1">{k}</h4>
                                    <p className="text-xl font-bold text-white">{v}</p>
                                </div>
                            ))}
                        </div>

                        <div className="flex flex-wrap gap-3">
                            {project.tech.map(t => (
                                <span key={t} className="px-4 py-2 rounded-full bg-white/5 border border-white/5 text-[10px] font-bold text-birana-accent/60 uppercase tracking-widest">{t}</span>
                            ))}
                        </div>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
};

const ProjectCard = ({ project, index, onClick }) => {
    const [rotateX, setRotateX] = React.useState(0);
    const [rotateY, setRotateY] = React.useState(0);
    const spotlightRef = React.useRef(null);

    const handleMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const mouseX = e.clientX - centerX;
        const mouseY = e.clientY - centerY;
        
        setRotateX((mouseY / (rect.height / 2)) * -12);
        setRotateY((mouseX / (rect.width / 2)) * 12);

        if (spotlightRef.current) {
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            spotlightRef.current.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(0, 245, 212, 0.15) 0%, transparent 80%)`;
        }
    };

    const handleMouseLeave = () => {
        setRotateX(0);
        setRotateY(0);
        if (spotlightRef.current) {
            spotlightRef.current.style.background = 'transparent';
        }
    };

    return (
        <motion.div
            layoutId={`project-${project.id}`}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onClick={() => onClick(project)}
            style={{ rotateX, rotateY, transformStyle: "preserve-3d", perspective: 1000 }}
            transition={{ duration: 0.8, delay: index * 0.15, ease: [0.23, 1, 0.32, 1] }}
            className="group relative overflow-hidden rounded-[3rem] bg-birana-navy-light/40 premium-border h-[550px] cursor-pointer"
        >
            <div ref={spotlightRef} className="absolute inset-0 z-10 pointer-events-none transition-all duration-300"></div>
            
            <div 
                className="absolute inset-0 bg-cover bg-center grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105 opacity-30 group-hover:opacity-50" 
                style={{ backgroundImage: `url(${project.image})` }}
            ></div>
            <div className="absolute inset-0 bg-gradient-to-t from-birana-navy via-birana-navy/20 to-transparent"></div>
            
            <div className="absolute top-10 right-10" style={{ transform: "translateZ(50px)" }}>
                <div className="w-14 h-14 rounded-full glass-morphism flex items-center justify-center text-birana-accent opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-500">
                    <ArrowUpRight size={24} />
                </div>
            </div>

            <div className="absolute bottom-0 left-0 p-12 w-full" style={{ transform: "translateZ(30px)" }}>
                <div className="flex items-center gap-3 mb-6">
                    <span className="h-[1px] w-10 bg-birana-accent"></span>
                    <span className="text-[10px] font-bold text-birana-accent uppercase tracking-[0.4em]">{project.type}</span>
                </div>
                
                <h3 className="text-5xl font-serif italic mb-6 text-white tracking-tighter leading-none group-hover:translate-x-2 transition-transform duration-500">
                    {project.title}
                </h3>
                <p className="text-birana-light text-base mb-10 line-clamp-2 font-light leading-relaxed max-w-[85%] opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-700">
                    {project.description}
                </p>
                
                <div className="flex items-center gap-4 text-white font-bold text-[10px] uppercase tracking-[0.3em]">
                    <span className="relative overflow-hidden group/link">
                        Analyze System
                        <span className="absolute bottom-0 left-0 w-full h-[1px] bg-birana-accent transform translate-x-[-101%] group-hover/link:translate-x-0 transition-transform duration-500"></span>
                    </span>
                </div>
            </div>
        </motion.div>
    );
};

const Portfolio = () => {
    const [filter, setFilter] = React.useState('All');
    const [selectedProject, setSelectedProject] = React.useState(null);
    const categories = ['All', 'AI SaaS', 'Fintech', 'Real Estate', 'Marketplace'];

    const filteredProjects = filter === 'All' 
        ? projects 
        : projects.filter(p => p.type.includes(filter) || p.type === filter);

    return (
        <section id="ecosystem" className="section-padding bg-birana-navy min-h-screen">
            <div className="container mx-auto">
                <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-24 gap-12">
                    <div className="max-w-3xl">
                        <motion.span 
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            className="text-birana-accent text-sm font-bold tracking-[0.4em] uppercase mb-6 block"
                        >
                            Global Ecosystem
                        </motion.span>
                        <h2 className="text-6xl md:text-8xl font-serif italic mb-10 text-white tracking-tighter leading-none">
                            Architecting <span className="text-gradient">Impact</span>
                        </h2>
                        <p className="text-birana-light text-xl leading-relaxed font-light max-w-2xl">
                            A curated collection of global platforms and intelligent systems designed to bridge cultural soul with technical mastery.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-4">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setFilter(cat)}
                                className={`px-8 py-3 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all duration-500 border ${
                                    filter === cat 
                                    ? 'bg-birana-accent text-birana-navy border-birana-accent shadow-[0_0_30px_rgba(0,245,212,0.3)]' 
                                    : 'border-white/10 text-birana-light/60 hover:border-birana-accent/40 hover:text-white'
                                }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                <motion.div layout className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    <AnimatePresence mode="popLayout">
                        {filteredProjects.map((project, index) => (
                            <ProjectCard key={project.id} project={project} index={index} onClick={setSelectedProject} />
                        ))}
                    </AnimatePresence>
                </motion.div>

                <AnimatePresence>
                    {selectedProject && (
                        <ProjectDetailModal project={selectedProject} onClose={() => setSelectedProject(null)} />
                    )}
                </AnimatePresence>

                <motion.div 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="mt-32 p-16 rounded-[4rem] bg-gradient-to-br from-birana-navy-light to-birana-navy border border-white/5 flex flex-col md:flex-row items-center justify-between gap-12 text-center md:text-left relative overflow-hidden"
                >
                    <div className="absolute inset-0 bg-birana-accent/5 blur-3xl pointer-events-none"></div>
                    <div className="relative z-10">
                        <h3 className="text-4xl font-serif italic text-white mb-4">Have a high-impact vision?</h3>
                        <p className="text-birana-light text-lg font-light">We are constantly expanding our ecosystem with innovative partners.</p>
                    </div>
                    <Link to="/contact" className="btn-primary px-12 py-6 text-sm relative z-10">
                        Partner with Labs
                    </Link>
                </motion.div>
            </div>
        </section>
    );
};

export default Portfolio;

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Smartphone, Cpu, ShieldCheck, Share2, Layers, Zap } from 'lucide-react';

const ServiceCard = ({ service, index }) => {
    const [isHovered, setIsHovered] = React.useState(false);

    return (
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: index * 0.15 }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="p-12 bg-birana-navy hover:bg-birana-navy-light/40 transition-all duration-700 group cursor-pointer relative overflow-hidden"
        >
            <div className={`absolute inset-0 bg-birana-accent/5 transition-opacity duration-700 blur-3xl ${isHovered ? 'opacity-100' : 'opacity-0'}`}></div>
            
            <div className="relative z-10 flex flex-col h-full">
                <div className={`mb-10 w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center transition-all duration-700 ${isHovered ? 'scale-110 bg-birana-accent text-birana-navy shadow-[0_0_30px_rgba(0,245,212,0.3)]' : ''}`}>
                    {React.cloneElement(service.icon, { 
                        className: `w-8 h-8 transition-colors duration-700 ${isHovered ? 'text-inherit' : 'text-birana-accent'}` 
                    })}
                </div>
                
                <h3 className={`text-2xl font-bold mb-4 tracking-tight transition-colors duration-500 ${isHovered ? 'text-birana-accent' : 'text-white'}`}>
                    {service.title}
                </h3>
                
                <p className="text-birana-light/70 leading-relaxed font-light mb-8">
                    {service.description}
                </p>

                <AnimatePresence>
                    {isHovered && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="mt-auto pt-6 border-t border-white/5"
                        >
                            <span className="text-[10px] font-bold text-birana-accent uppercase tracking-widest block mb-4">Core Tech</span>
                            <div className="flex flex-wrap gap-2">
                                {service.tech.map(t => (
                                    <span key={t} className="px-3 py-1 bg-white/5 rounded-full text-[9px] text-white/40 uppercase tracking-widest">{t}</span>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </motion.div>
    );
};

const services = [
    {
        icon: <Smartphone />,
        title: 'Mobile Ecosystems',
        description: 'High-performance cross-platform applications built with Flutter and React Native for global reach and cultural impact.',
        tech: ['Flutter', 'React Native', 'Firebase', 'Native Modules']
    },
    {
        icon: <Cpu />,
        title: 'AI Architectures',
        description: 'Intelligent software solutions that leverage machine learning to automate complex processes and drive innovation.',
        tech: ['Python', 'TensorFlow', 'OpenAI', 'LangChain']
    },
    {
        icon: <Layers />,
        title: 'Scalable Fintech',
        description: 'Robust payment infrastructures and micro-transaction systems designed for emerging markets and global scalability.',
        tech: ['Node.js', 'PostgreSQL', 'Stripe', 'PCI Compliance']
    },
    {
        icon: <Zap />,
        title: 'Technical Consulting',
        description: 'Strategic engineering guidance, architectural audits, and digital transformation for visionary brands.',
        tech: ['System Design', 'Cloud Arch', 'Cyber Security', 'DevOps']
    }
];

const Services = () => {
    return (
        <section id="services" className="section-padding bg-birana-navy relative">
            <div className="container mx-auto">
                <div className="flex flex-col md:flex-row items-center justify-between mb-24 gap-12">
                    <div className="max-w-2xl">
                        <motion.span 
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            className="text-birana-accent text-sm font-bold tracking-[0.4em] uppercase mb-6 block"
                        >
                            Our Capabilities
                        </motion.span>
                        <h2 className="text-5xl md:text-7xl font-serif italic mb-8 text-white">
                            Engineering <span className="text-gradient">Integrity</span>
                        </h2>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/5 border border-white/5 overflow-hidden rounded-[2.5rem]">
                    {services.map((service, index) => (
                        <ServiceCard key={index} service={service} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Loader2, CheckCircle, Globe, Mail, MapPin } from 'lucide-react';
import axios from 'axios';

const ContactForm = () => {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        projectType: 'AI SaaS',
        budget: 'Premium',
        message: ''
    });
    const [status, setStatus] = useState('idle');

    const handleNext = () => setStep(s => s + 1);
    const handleBack = () => setStep(s => s - 1);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('loading');
        
        const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
        
        try {
            await axios.post(`${apiUrl}/contact`, formData);
            setStatus('success');
            setFormData({ name: '', email: '', projectType: 'AI SaaS', budget: 'Premium', message: '' });
            setTimeout(() => {
                setStatus('idle');
                setStep(1);
            }, 5000);
        } catch (error) {
            setStatus('error');
            setTimeout(() => setStatus('idle'), 5000);
        }
    };

    const steps = [
        { title: 'Identity', desc: 'Who are you?' },
        { title: 'Scope', desc: 'What are we building?' },
        { title: 'Vision', desc: 'The details' }
    ];

    return (
        <section id="contact" className="section-padding bg-birana-navy relative overflow-hidden">
            <div className="container mx-auto relative z-10">
                <div className="flex flex-col lg:flex-row gap-20">
                    {/* Content Column */}
                    <div className="lg:w-1/3">
                        <motion.span 
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            className="text-birana-accent text-sm font-bold tracking-[0.4em] uppercase mb-6 block"
                        >
                            Inquiry Process
                        </motion.span>
                        <h2 className="text-5xl md:text-7xl font-serif italic mb-10 text-white leading-tight">
                            Start a <span className="text-gradient">Dialogue</span>
                        </h2>
                        
                        {/* Step Indicator */}
                        <div className="space-y-6 mt-12">
                            {steps.map((s, i) => (
                                <div key={i} className={`flex items-center gap-4 transition-all duration-500 ${step === i + 1 ? 'opacity-100 translate-x-2' : 'opacity-30'}`}>
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold border ${step === i + 1 ? 'bg-birana-accent text-birana-navy border-birana-accent' : 'border-white/20'}`}>
                                        0{i + 1}
                                    </div>
                                    <div>
                                        <h4 className="text-white text-xs font-bold uppercase tracking-widest">{s.title}</h4>
                                        <p className="text-birana-light/60 text-[10px] uppercase tracking-tighter">{s.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Form Column */}
                    <div className="lg:w-2/3">
                        <div className="p-10 md:p-16 rounded-[2.5rem] bg-white/[0.02] border border-white/5 backdrop-blur-3xl relative overflow-hidden min-h-[500px] flex flex-col">
                            {status === 'success' ? (
                                <motion.div 
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="flex-grow flex flex-col items-center justify-center text-center"
                                >
                                    <div className="w-20 h-20 rounded-full bg-birana-accent/10 flex items-center justify-center mb-6 text-birana-accent">
                                        <CheckCircle size={40} />
                                    </div>
                                    <h3 className="text-3xl font-serif text-white mb-4">Transmission Successful</h3>
                                    <p className="text-birana-light">Our engineering team will review your inquiry shortly.</p>
                                </motion.div>
                            ) : (
                                <form onSubmit={handleSubmit} className="flex-grow flex flex-col">
                                    <AnimatePresence mode="wait">
                                        {step === 1 && (
                                            <motion.div 
                                                key="step1"
                                                initial={{ opacity: 0, x: 20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                exit={{ opacity: 0, x: -20 }}
                                                className="space-y-10"
                                            >
                                                <div className="space-y-2">
                                                    <label className="text-[10px] font-bold text-birana-light uppercase tracking-widest">Full Identity</label>
                                                    <input 
                                                        type="text" 
                                                        required
                                                        value={formData.name}
                                                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                                                        className="w-full bg-transparent border-b border-white/10 py-6 text-2xl text-white focus:outline-none focus:border-birana-accent transition-colors font-light"
                                                        placeholder="Your Name"
                                                    />
                                                </div>
                                                <div className="space-y-2">
                                                    <label className="text-[10px] font-bold text-birana-light uppercase tracking-widest">Digital Address</label>
                                                    <input 
                                                        type="email" 
                                                        required
                                                        value={formData.email}
                                                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                                                        className="w-full bg-transparent border-b border-white/10 py-6 text-2xl text-white focus:outline-none focus:border-birana-accent transition-colors font-light"
                                                        placeholder="Email Address"
                                                    />
                                                </div>
                                            </motion.div>
                                        )}

                                        {step === 2 && (
                                            <motion.div 
                                                key="step2"
                                                initial={{ opacity: 0, x: 20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                exit={{ opacity: 0, x: -20 }}
                                                className="space-y-10"
                                            >
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                                    <div className="space-y-4">
                                                        <label className="text-[10px] font-bold text-birana-light uppercase tracking-widest">Project Type</label>
                                                        <select 
                                                            value={formData.projectType}
                                                            onChange={(e) => setFormData({...formData, projectType: e.target.value})}
                                                            className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white focus:outline-none focus:border-birana-accent"
                                                        >
                                                            <option className="bg-birana-navy">AI SaaS</option>
                                                            <option className="bg-birana-navy">Fintech Ecosystem</option>
                                                            <option className="bg-birana-navy">Real Estate platform</option>
                                                            <option className="bg-birana-navy">Strategic Consulting</option>
                                                        </select>
                                                    </div>
                                                    <div className="space-y-4">
                                                        <label className="text-[10px] font-bold text-birana-light uppercase tracking-widest">Engagement Scale</label>
                                                        <select 
                                                            value={formData.budget}
                                                            onChange={(e) => setFormData({...formData, budget: e.target.value})}
                                                            className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white focus:outline-none focus:border-birana-accent"
                                                        >
                                                            <option className="bg-birana-navy">MVP Prototype</option>
                                                            <option className="bg-birana-navy">Full Scale Production</option>
                                                            <option className="bg-birana-navy">Enterprise Solution</option>
                                                        </select>
                                                    </div>
                                                </div>
                                            </motion.div>
                                        )}

                                        {step === 3 && (
                                            <motion.div 
                                                key="step3"
                                                initial={{ opacity: 0, x: 20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                exit={{ opacity: 0, x: -20 }}
                                                className="space-y-6"
                                            >
                                                <label className="text-[10px] font-bold text-birana-light uppercase tracking-widest">Project Vision</label>
                                                <textarea 
                                                    required
                                                    rows="5"
                                                    value={formData.message}
                                                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                                                    className="w-full bg-white/5 border border-white/10 rounded-3xl p-8 text-white focus:outline-none focus:border-birana-accent transition-colors font-light leading-relaxed"
                                                    placeholder="Describe your vision and requirements..."
                                                ></textarea>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>

                                    <div className="flex items-center justify-between mt-auto pt-12">
                                        {step > 1 ? (
                                            <button 
                                                type="button" 
                                                onClick={handleBack}
                                                className="text-white/40 hover:text-white transition-colors text-xs font-bold uppercase tracking-widest flex items-center gap-2 cursor-pointer"
                                            >
                                                Back
                                            </button>
                                        ) : <div></div>}

                                        {step < 3 ? (
                                            <button 
                                                type="button" 
                                                onClick={handleNext}
                                                className="btn-primary flex items-center gap-3 cursor-pointer"
                                            >
                                                Continue
                                                <Send size={16} />
                                            </button>
                                        ) : (
                                            <button 
                                                type="submit" 
                                                disabled={status === 'loading'}
                                                className="btn-primary flex items-center gap-3 disabled:opacity-50 cursor-pointer"
                                            >
                                                {status === 'loading' ? <Loader2 className="animate-spin" /> : 'Finish Transmission'}
                                                <Send size={16} />
                                            </button>
                                        )}
                                    </div>
                                    {status === 'error' && (
                                        <p className="text-red-400 text-sm mt-4 text-center">Transmission failed. Check internet connection.</p>
                                    )}
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContactForm;

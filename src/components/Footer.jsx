import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import logo from '../assets/logo.png';

const Footer = () => {
    return (
        <footer className="bg-birana-navy border-t border-white/5 pt-24 pb-12 px-6 relative overflow-hidden">
            <div className="container mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
                    <div className="col-span-1 md:col-span-2">
                        <Link to="/" className="flex items-center mb-10 hover:scale-105 transition-transform duration-500">
                            <img src={logo} alt="Birana Labs" className="h-20 w-auto" />
                        </Link>
                        <p className="text-birana-light/60 max-w-sm mb-10 leading-relaxed font-light">
                            A modern technology hub bridging heritage with global software innovation. 
                            Engineering digital excellence from New York to Addis Ababa.
                        </p>
                        <div className="flex gap-8">
                            <a 
                                href="https://play.google.com/store/apps/dev?id=7249651591530262174" 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="text-birana-accent hover:text-white transition-colors text-xs font-bold uppercase tracking-[0.2em]"
                            >
                                Google Play
                            </a>
                            <a 
                                href="#" 
                                className="text-birana-light/40 hover:text-white transition-colors text-xs font-bold uppercase tracking-[0.2em]"
                            >
                                LinkedIn
                            </a>
                        </div>
                    </div>
                    
                    <div>
                        <h4 className="text-white text-[10px] font-bold uppercase tracking-[0.4em] mb-8">HQ Presence</h4>
                        <p className="text-birana-light/60 text-sm leading-relaxed font-light">
                            New York City, NY<br />
                            United States<br />
                            <span className="mt-4 block italic">Digital Native · Globally Distributed</span>
                        </p>
                    </div>

                    <div>
                        <h4 className="text-white text-[10px] font-bold uppercase tracking-[0.4em] mb-8">Navigation</h4>
                        <ul className="space-y-4 text-sm text-birana-light/60 font-light">
                            <li><Link to="/" className="hover:text-birana-accent transition-colors">Home Page</Link></li>
                            <li><Link to="/ecosystem" className="hover:text-birana-accent transition-colors">Ecosystem</Link></li>
                            <li><Link to="/services" className="hover:text-birana-accent transition-colors">Capabilities</Link></li>
                            <li><Link to="/contact" className="hover:text-birana-accent transition-colors">Dialogue</Link></li>
                        </ul>
                    </div>
                </div>
                
                <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
                    <p className="text-[10px] text-birana-light/30 uppercase tracking-[0.2em]">
                        © {new Date().getFullYear()} Birana Labs. Built with Precision.
                    </p>
                    <div className="flex gap-8 text-[10px] text-birana-light/30 uppercase tracking-[0.2em]">
                        <a href="#" className="hover:text-white transition-colors">Privacy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms</a>
                    </div>
                </div>
            </div>

            {/* Subtle Gradient Accent */}
            <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-birana-accent/5 rounded-full blur-[100px] translate-x-1/2 translate-y-1/2 pointer-events-none"></div>
        </footer>
    );
};

export default Footer;

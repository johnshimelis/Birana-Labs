import React, { useState, useEffect } from 'react';
import Hero from './components/Hero';
import Portfolio from './components/Portfolio';
import Services from './components/Services';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import logo from './assets/logo.png';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';

// Pages
import Home from './pages/Home';
import EcosystemPage from './pages/EcosystemPage';
import ServicesPage from './pages/ServicesPage';
import ContactPage from './pages/ContactPage';
import CustomCursor from './components/CustomCursor';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function AppContent() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [loading, setLoading] = useState(true);
  const { scrollYProgress } = useScroll();
  const location = useLocation();

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-birana-navy text-white selection:bg-birana-accent selection:text-birana-navy min-h-screen relative">
      <CustomCursor />
      <div className="noise-overlay" />

      {/* Preloader */}
      <AnimatePresence>
        {loading && (
          <motion.div 
            exit={{ opacity: 0, scale: 1.1 }}
            className="fixed inset-0 z-[100] bg-birana-navy flex items-center justify-center"
          >
            <motion.img 
              src={logo}
              animate={{ 
                opacity: [0.5, 1, 0.5],
                scale: [0.95, 1.05, 0.95]
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="h-32 w-auto"
            />
          </motion.div>
        )}
      </AnimatePresence>
      {/* Scroll Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-[2px] bg-birana-accent z-[60] origin-left"
        style={{ scaleX }}
      />

      {/* Navigation */}
      <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled ? 'py-4 glass-morphism border-b border-white/5' : 'py-10 bg-transparent'
      }`}>
        <div className="container mx-auto px-6 md:px-16 flex justify-between items-center text-white">
          <Link 
            to="/"
            className="flex items-center hover:scale-105 transition-transform duration-500 cursor-pointer"
          >
            <img src={logo} alt="Birana Labs" className={`${isScrolled ? 'h-12 md:h-14' : 'h-24 md:h-32'} w-auto transition-all duration-500`} />
          </Link>
          
          <div className="hidden md:flex gap-12 text-[10px] font-bold uppercase tracking-[0.3em]">
            {[
              { name: 'Home', path: '/' },
              { name: 'Ecosystem', path: '/ecosystem' }, 
              { name: 'Services', path: '/services' }, 
              { name: 'Contact', path: '/contact' }
            ].map((item) => (
              <Link 
                key={item.name}
                to={item.path} 
                className={`hover:text-birana-accent transition-colors relative group py-2 ${location.pathname === item.path ? 'text-birana-accent' : ''}`}
              >
                {item.name}
                <span className={`absolute bottom-0 left-0 h-[1px] bg-birana-accent transition-all duration-300 ${location.pathname === item.path ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
              </Link>
            ))}
          </div>
          
          <Link 
            to="/contact"
            className="hidden md:block px-10 py-3 pb-3.5 border border-birana-accent/30 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] bg-birana-accent/5 hover:bg-birana-accent hover:text-birana-navy transition-all duration-500"
          >
            Connect
          </Link>
        </div>
      </nav>

      <main>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/ecosystem" element={<EcosystemPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <AppContent />
    </Router>
  );
}

export default App;

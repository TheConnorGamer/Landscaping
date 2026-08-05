import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenuAlt3, HiX } from 'react-icons/hi';
import { FaLeaf } from 'react-icons/fa';

interface NavbarProps {
  lenisRef: React.RefObject<{ scrollTo: (target: string | number, options?: object) => void } | null>;
}

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Process', href: '#process' },
  { label: 'Estimate', href: '#estimator' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ lenisRef }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      const rect = target.getBoundingClientRect();
      const scrollTop = window.scrollY + rect.top - 80;
      lenisRef.current?.scrollTo(scrollTop, { duration: 1.2 });
    }
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-cream/95 backdrop-blur-md shadow-lg shadow-forest/5 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            lenisRef.current?.scrollTo(0, { duration: 1.2 });
          }}
          className="flex items-center gap-2.5 group"
        >
          <div className="relative">
            <FaLeaf className="text-moss text-2xl transition-transform duration-300 group-hover:rotate-12" />
          </div>
          <div className="flex flex-col">
            <span className="font-display text-xl text-forest leading-tight tracking-wide">
              Verdant Earth
            </span>
            <span className="text-[10px] text-stone-light uppercase tracking-[0.2em] font-body font-light leading-tight">
              Landscape Architecture
            </span>
          </div>
        </a>

        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              className="text-sm text-stone hover:text-forest font-body tracking-wide transition-colors duration-300 relative group py-1"
            >
              {link.label}
              <span className="absolute bottom-0 left-0 w-0 h-px bg-moss transition-all duration-300 group-hover:w-full" />
            </button>
          ))}
          <button
            onClick={() => handleNavClick('#contact')}
            className="ml-4 px-6 py-2.5 bg-forest text-cream text-sm font-body tracking-wide rounded-full hover:bg-forest-light transition-all duration-300 shadow-lg shadow-forest/20"
          >
            Free Consultation
          </button>
        </div>

        <button
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="lg:hidden text-forest text-2xl p-2"
          aria-label="Toggle menu"
        >
          {isMobileOpen ? <HiX /> : <HiMenuAlt3 />}
        </button>
      </div>

      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-cream/98 backdrop-blur-md border-t border-leaf/20 overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => handleNavClick(link.href)}
                  className="text-left text-forest font-body text-lg py-2 border-b border-leaf/10 hover:text-moss transition-colors duration-300"
                >
                  {link.label}
                </motion.button>
              ))}
              <motion.button
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.25 }}
                onClick={() => handleNavClick('#contact')}
                className="mt-2 px-6 py-3 bg-forest text-cream text-center font-body rounded-full hover:bg-forest-light transition-all duration-300 shadow-lg shadow-forest/20"
              >
                Free Consultation
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

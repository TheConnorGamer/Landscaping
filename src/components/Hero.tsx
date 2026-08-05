import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import GardenScene from './GardenScene';
import { FaArrowDown } from 'react-icons/fa';

export default function Hero() {
  const textRef = useRef<HTMLDivElement>(null!);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-leaf',
        { rotate: -10, opacity: 0, scale: 0.8 },
        {
          rotate: 0,
          opacity: 1,
          scale: 1,
          duration: 1.2,
          ease: 'power3.out',
          stagger: 0.15,
        }
      );
    }, textRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden" id="hero">
      <div className="absolute inset-0 bg-cream z-0">
        <div className="absolute inset-0 bg-leaf-pattern z-0" />
      </div>

      <div className="absolute top-0 right-0 w-1/2 h-full z-10 opacity-90">
        <GardenScene />
        <div className="absolute inset-0 bg-gradient-to-r from-cream via-cream/60 to-transparent pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-cream via-transparent to-transparent pointer-events-none" />
      </div>

      <div className="absolute top-1/3 left-[15%] w-64 h-64 rounded-full bg-leaf/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-[25%] w-48 h-48 rounded-full bg-moss/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 pt-32 pb-20 relative z-20 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div ref={textRef} className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-forest/5 backdrop-blur-sm px-4 py-2 rounded-full border border-leaf/30"
            >
              <span className="w-2 h-2 rounded-full bg-moss animate-pulse" />
              <span className="text-xs font-body text-forest tracking-widest uppercase">
                Premium Landscape Design
              </span>
            </motion.div>

            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl leading-[1.05] text-forest hero-leaf">
              Nature
              <br />
              <span className="text-moss italic">Redesigned</span>
              <br />
              for Living
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-stone text-lg max-w-md leading-relaxed font-body font-light"
            >
              Award-winning landscape architecture studio crafting serene, 
              sustainable outdoor spaces that blur the boundary between 
              architecture and nature.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="flex flex-wrap gap-4"
            >
              <a
                href="#contact"
                className="group px-8 py-4 bg-forest text-cream font-body font-medium rounded-full hover:bg-forest-light transition-all duration-300 shadow-xl shadow-forest/20 inline-flex items-center gap-2"
              >
                Start Your Project
                <span className="transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
              </a>
              <a
                href="#portfolio"
                className="px-8 py-4 border-2 border-leaf/40 text-forest font-body font-medium rounded-full hover:border-moss hover:bg-moss/5 transition-all duration-300"
              >
                View Our Work
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.2 }}
              className="flex items-center gap-8 pt-4"
            >
              {[
                { value: '150+', label: 'Projects' },
                { value: '18', label: 'Years' },
                { value: '12', label: 'Awards' },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="font-display text-3xl text-forest">{stat.value}</div>
                  <div className="text-xs text-stone uppercase tracking-widest mt-1">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          <div className="hidden lg:block" />
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 section-divider-curve z-10">
        <svg
          data-name="Layer 1"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"
            opacity=".25"
            fill="#f5f0e8"
          />
          <path
            d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.26,40.92-18.22,85.74-16.25,129.11-.75,21.71,7.75,42.94,16.67,63.36,26.34,46.91,22.25,95.51,31.55,148.17,23.08,45.62-7.35,93.72-24.53,220.11-10.07l24.8,49.87V0Z"
            opacity=".5"
            fill="#f5f0e8"
          />
          <path
            d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c47.72-4,92.61-23.45,189.26-29.16C1169.64,58.7,1186.09,64.41,1200,74V0Z"
            fill="#f5f0e8"
          />
        </svg>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-stone font-body">Scroll</span>
        <FaArrowDown className="text-leaf animate-bounce text-sm" />
      </motion.div>
    </section>
  );
}

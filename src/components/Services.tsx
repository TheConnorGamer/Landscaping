import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  FaTree,
  FaMountain,
  FaSeedling,
  FaWater,
  FaLightbulb,
  FaLeaf,
} from 'react-icons/fa';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    icon: FaTree,
    title: 'Garden Design',
    description:
      'Bespoke garden designs that harmonize architecture with the natural landscape. From intimate courtyard gardens to expansive estate grounds.',
    color: 'from-leaf/20 to-moss/5',
    iconColor: 'text-moss',
  },
  {
    icon: FaMountain,
    title: 'Hardscaping',
    description:
      'Natural stone patios, retaining walls, pathways, and structural elements that define your outdoor living spaces with enduring beauty.',
    color: 'from-stone/10 to-cream-dark/5',
    iconColor: 'text-stone',
  },
  {
    icon: FaSeedling,
    title: 'Planting Design',
    description:
      'Curated plant palettes featuring native species, seasonal interest, and ecological harmony. Every plant placed with purpose.',
    color: 'from-leaf/20 to-cream-dark/5',
    iconColor: 'text-leaf',
  },
  {
    icon: FaWater,
    title: 'Water Features',
    description:
      'Reflecting pools, cascading waterfalls, ornamental fountains, and natural swimming ponds that bring movement and tranquility.',
    color: 'from-blue-200/20 to-cyan-100/5',
    iconColor: 'text-blue-400',
  },
  {
    icon: FaLightbulb,
    title: 'Landscape Lighting',
    description:
      'Artful illumination that extends your garden into the evening. Mood-setting, architectural, and security lighting solutions.',
    color: 'from-amber-200/20 to-yellow-100/5',
    iconColor: 'text-amber-500',
  },
  {
    icon: FaLeaf,
    title: 'Garden Maintenance',
    description:
      'White-glove horticultural care ensuring your landscape matures beautifully. Seasonal pruning, soil health, and plant healthcare.',
    color: 'from-moss/20 to-leaf/5',
    iconColor: 'text-leaf-dark',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null!);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.service-title',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.service-title',
            start: 'top 85%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative py-24 lg:py-32 bg-cream overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-moss/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-leaf/8 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16 service-title">
          <span className="text-xs uppercase tracking-[0.3em] text-moss font-body font-semibold">
            What We Do
          </span>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-forest mt-3 mb-4">
            Complete Landscape
            <br />
            <span className="text-moss italic">Design Services</span>
          </h2>
          <p className="text-stone max-w-xl mx-auto font-body leading-relaxed">
            From concept to completion, we handle every aspect of transforming
            your outdoor space into a personal sanctuary.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              variants={cardVariants}
              className={`group relative bg-gradient-to-br ${service.color} bg-cream border border-leaf/10 p-8 organic-blob card-hover cursor-default`}
              style={{
                borderRadius:
                  index % 2 === 0
                    ? '40% 60% 60% 40% / 45% 40% 60% 55%'
                    : '55% 45% 45% 55% / 50% 55% 45% 50%',
              }}
            >
              <div className="relative z-10">
                <div
                  className={`w-14 h-14 rounded-full bg-cream flex items-center justify-center mb-6 ${service.iconColor} shadow-md shadow-forest/5 group-hover:scale-110 transition-transform duration-300`}
                >
                  <service.icon className="text-2xl" />
                </div>
                <h3 className="font-display text-2xl text-forest mb-3">
                  {service.title}
                </h3>
                <p className="text-stone font-body leading-relaxed text-sm">
                  {service.description}
                </p>
              </div>
              <div className="absolute top-4 right-4 opacity-5 group-hover:opacity-10 transition-opacity duration-500">
                <service.icon className="text-6xl" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

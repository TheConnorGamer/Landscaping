import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';

const categories = ['All', 'Garden Design', 'Hardscaping', 'Water Features', 'Planting', 'Lighting'];

const projects = [
  {
    id: 1,
    title: 'Riverside Estate',
    category: 'Garden Design',
    image: 'https://images.unsplash.com/photo-1558904541-efa843a96f01?w=600&q=80',
    description: 'A sprawling 3-acre estate with terraced gardens leading to the Hudson River.',
  },
  {
    id: 2,
    title: 'Modern Courtyard',
    category: 'Hardscaping',
    image: 'https://images.unsplash.com/photo-1588880331179-bc9b93a8cb5e?w=600&q=80',
    description: 'Minimalist stone courtyard with integrated water feature and built-in seating.',
  },
  {
    id: 3,
    title: 'Woodland Reflection Pool',
    category: 'Water Features',
    image: 'https://images.unsplash.com/photo-1611800065908-233b597db552?w=600&q=80',
    description: 'Natural swimming pond surrounded by native woodland plantings.',
  },
  {
    id: 4,
    title: 'Native Meadow Garden',
    category: 'Planting',
    image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&q=80',
    description: 'A pollinator-friendly meadow replacing traditional lawn across 1.5 acres.',
  },
  {
    id: 5,
    title: 'Evening Glow Landscape',
    category: 'Lighting',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&q=80',
    description: 'Dramatic architectural lighting transforming a suburban garden after dark.',
  },
  {
    id: 6,
    title: 'Georgian Manor Grounds',
    category: 'Garden Design',
    image: 'https://images.unsplash.com/photo-1585320806297-9794b3e4f6ae?w=600&q=80',
    description: 'Formal parterre gardens and sculpted hedges for a historic manor house.',
  },
  {
    id: 7,
    title: 'Rooftop Sanctuary',
    category: 'Hardscaping',
    image: 'https://images.unsplash.com/photo-1515606378517-3451a78f4deb?w=600&q=80',
    description: 'Urban rooftop transformed into a lush entertaining space with skyline views.',
  },
  {
    id: 8,
    title: 'Cascading Brook',
    category: 'Water Features',
    image: 'https://images.unsplash.com/photo-1598902108854-10e335adac99?w=600&q=80',
    description: 'A naturalistic stream and waterfall winding through a wooded backyard.',
  },
  {
    id: 9,
    title: 'Pollinator Paradise',
    category: 'Planting',
    image: 'https://images.unsplash.com/photo-1490750967868-88aa4f44baee?w=600&q=80',
    description: 'Year-round flowering garden designed to support local bee and butterfly populations.',
  },
];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  const filtered =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="portfolio" className="relative py-24 lg:py-32 bg-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-14">
          <span className="text-xs uppercase tracking-[0.3em] text-moss font-body font-semibold">
            Our Work
          </span>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-forest mt-3 mb-4">
            Featured
            <br />
            <span className="text-moss italic">Projects</span>
          </h2>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-sm font-body tracking-wide transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-forest text-cream shadow-lg shadow-forest/20'
                  : 'bg-cream-dark/50 text-stone hover:bg-cream-dark hover:text-forest border border-leaf/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative overflow-hidden rounded-2xl aspect-[4/5] cursor-pointer"
                onMouseEnter={() => setHoveredId(project.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/20 to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-90" />

                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-2 transition-transform duration-300 group-hover:-translate-y-4">
                  <span className="text-leaf-light text-xs uppercase tracking-widest font-body block mb-1">
                    {project.category}
                  </span>
                  <h3 className="font-display text-xl text-cream mb-2">
                    {project.title}
                  </h3>
                  <p className="text-cream/70 text-sm font-body leading-relaxed opacity-0 group-hover:opacity-100 transition-all duration-300 max-h-0 group-hover:max-h-20 overflow-hidden">
                    {project.description}
                  </p>
                </div>

                <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-cream/10 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <FiArrowUpRight className="text-cream" />
                </div>

                <span className="absolute top-4 left-4 bg-leaf/80 backdrop-blur-sm text-cream text-[10px] font-body px-2.5 py-1 rounded-full uppercase tracking-wider">
                  {project.category}
                </span>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

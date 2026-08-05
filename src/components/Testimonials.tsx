import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaQuoteLeft, FaStar } from 'react-icons/fa';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const testimonials = [
  {
    id: 1,
    name: 'Sarah & James Mitchell',
    location: 'Greenwich, CT',
    text: 'Verdant Earth transformed our neglected backyard into a breathtaking garden sanctuary. Their attention to native plants and natural stonework exceeded every expectation. We spend every evening on our new terrace.',
    rating: 5,
    project: 'Garden Design & Hardscaping',
  },
  {
    id: 2,
    name: 'The Harrison Family',
    location: 'Bedford, NY',
    text: 'The water feature they designed is the heart of our property now. The sound of the cascading stream is pure therapy. Professional, creative, and meticulous -- the best landscape architects we have ever worked with.',
    rating: 5,
    project: 'Water Feature & Planting',
  },
  {
    id: 3,
    name: 'Amanda Chen',
    location: 'Tribeca, NYC',
    text: 'Creating a garden on a rooftop seemed impossible until Verdant Earth showed us what was achievable. They navigated building regulations, weight restrictions, and wind exposure to create our urban oasis.',
    rating: 5,
    project: 'Rooftop Garden Design',
  },
  {
    id: 4,
    name: 'Robert & Diana Wells',
    location: 'Scarsdale, NY',
    text: 'The lighting design changed everything. Our garden now has a completely different personality at night -- dramatic, warm, and inviting. The team was a pleasure to work with from start to finish.',
    rating: 5,
    project: 'Landscape Lighting',
  },
  {
    id: 5,
    name: 'The Kaplans',
    location: 'Chappaqua, NY',
    text: 'We hired Verdant Earth for ongoing maintenance after they designed our garden three years ago. The landscape keeps getting better with age. Their horticultural knowledge is remarkable.',
    rating: 5,
    project: 'Garden Maintenance',
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval>>();

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setDirection(1);
      setActive((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(intervalRef.current);
  }, []);

  const goTo = (index: number) => {
    setDirection(index > active ? 1 : -1);
    setActive(index);
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setDirection(1);
      setActive((prev) => (prev + 1) % testimonials.length);
    }, 6000);
  };

  const variants = {
    enter: (dir: number) => ({ x: dir > 0 ? 300 : -300, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -300 : 300, opacity: 0 }),
  };

  return (
    <section id="testimonials" className="relative py-24 lg:py-32 bg-forest overflow-hidden">
      <div className="absolute inset-0 bg-noise" />

      <div className="absolute top-0 left-0 right-0 section-divider-curve">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path
            d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"
            fill="#f0ebe0"
          />
        </svg>
      </div>

      <div className="max-w-4xl mx-auto px-6 relative z-10 pt-12 text-center">
        <span className="text-xs uppercase tracking-[0.3em] text-leaf font-body font-semibold">
          Client Stories
        </span>
        <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-cream mt-3 mb-4">
          What Our
          <br />
          <span className="text-leaf italic">Clients Say</span>
        </h2>

        <div className="relative mt-14 min-h-[320px] flex items-center justify-center">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={active}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.5, ease: 'easeInOut' }}
              className="absolute inset-0 flex flex-col items-center justify-center"
            >
              <FaQuoteLeft className="text-leaf/20 text-5xl mb-6" />

              <div className="flex gap-1 mb-6">
                {Array.from({ length: testimonials[active].rating }).map((_, i) => (
                  <FaStar key={i} className="text-leaf text-sm" />
                ))}
              </div>

              <p className="text-cream/80 text-lg lg:text-xl font-body leading-relaxed max-w-2xl italic">
                &ldquo;{testimonials[active].text}&rdquo;
              </p>

              <div className="mt-8">
                <div className="font-display text-xl text-cream">
                  {testimonials[active].name}
                </div>
                <div className="text-cream/50 text-sm font-body mt-1">
                  {testimonials[active].location}
                </div>
                <div className="text-leaf/60 text-xs font-body mt-1 uppercase tracking-wider">
                  {testimonials[active].project}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex justify-center items-center gap-4 mt-8">
          <button
            onClick={() => goTo((active - 1 + testimonials.length) % testimonials.length)}
            className="w-10 h-10 rounded-full border border-cream/20 text-cream/60 flex items-center justify-center hover:bg-cream/10 hover:text-cream transition-all duration-300"
          >
            <FiChevronLeft />
          </button>

          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  i === active ? 'bg-leaf w-8' : 'bg-cream/20 w-1.5 hover:bg-cream/40'
                }`}
              />
            ))}
          </div>

          <button
            onClick={() => goTo((active + 1) % testimonials.length)}
            className="w-10 h-10 rounded-full border border-cream/20 text-cream/60 flex items-center justify-center hover:bg-cream/10 hover:text-cream transition-all duration-300"
          >
            <FiChevronRight />
          </button>
        </div>
      </div>
    </section>
  );
}

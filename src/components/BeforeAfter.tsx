import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

gsap.registerPlugin(ScrollTrigger);

const transformations = [
  {
    id: 1,
    title: 'Suburban Backyard Oasis',
    location: 'Greenwich, CT',
    before: 'https://images.unsplash.com/photo-1585320806297-9794b3e4f6ae?w=800&q=80',
    after: 'https://images.unsplash.com/photo-1558904541-efa843a96f01?w=800&q=80',
  },
  {
    id: 2,
    title: 'Rooftop Terrace Garden',
    location: 'Tribeca, NYC',
    before: 'https://images.unsplash.com/photo-1515606378517-3451a78f4deb?w=800&q=80',
    after: 'https://images.unsplash.com/photo-1588880331179-bc9b93a8cb5e?w=800&q=80',
  },
  {
    id: 3,
    title: 'Historic Estate Restoration',
    location: 'Hudson Valley, NY',
    before: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&q=80',
    after: 'https://images.unsplash.com/photo-1585320806297-9794b3e4f6ae?w=800&q=80',
  },
];

export default function BeforeAfter() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null!);
  const isDragging = useRef(false);

  const current = transformations[activeIndex];

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleMove = (clientX: number) => {
      if (!isDragging.current) return;
      const rect = container.getBoundingClientRect();
      const x = clientX - rect.left;
      const pos = Math.max(0, Math.min(100, (x / rect.width) * 100));
      setSliderPos(pos);
    };

    const handleMouseDown = () => {
      isDragging.current = true;
    };
    const handleMouseUp = () => {
      isDragging.current = false;
    };
    const handleMouseMove = (e: MouseEvent) => handleMove(e.clientX);
    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) handleMove(e.touches[0].clientX);
    };

    const el = container;
    el.addEventListener('mousedown', handleMouseDown);
    el.addEventListener('touchstart', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('touchend', handleMouseUp);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove);

    return () => {
      el.removeEventListener('mousedown', handleMouseDown);
      el.removeEventListener('touchstart', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchend', handleMouseUp);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, [activeIndex]);

  const nextTransform = () => {
    setActiveIndex((prev) => (prev + 1) % transformations.length);
    setSliderPos(50);
  };

  const prevTransform = () => {
    setActiveIndex((prev) => (prev - 1 + transformations.length) % transformations.length);
    setSliderPos(50);
  };

  return (
    <section id="transformations" className="relative py-24 lg:py-32 bg-forest overflow-hidden">
      <div className="absolute inset-0 bg-noise" />

      <div className="absolute top-0 left-0 right-0 section-divider-curve">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path
            d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"
            fill="#f5f0e8"
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 pt-12">
        <div className="text-center mb-14">
          <span className="text-xs uppercase tracking-[0.3em] text-leaf font-body font-semibold">
            Our Results
          </span>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-cream mt-3 mb-4">
            Before &amp; After
          </h2>
          <p className="text-cream/60 max-w-lg mx-auto font-body leading-relaxed">
            See the dramatic transformations we create. Drag the slider to
            reveal the difference.
          </p>
        </div>

        <div className="mb-6 text-center">
          <h3 className="font-display text-2xl text-cream">{current.title}</h3>
          <p className="text-cream/50 text-sm font-body mt-1">{current.location}</p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div
            ref={containerRef}
            className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden cursor-ew-resize select-none shadow-2xl shadow-black/30"
          >
            <img
              src={current.after}
              alt="After"
              className="absolute inset-0 w-full h-full object-cover"
              draggable={false}
            />

            <div
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${sliderPos}%` }}
            >
              <img
                src={current.before}
                alt="Before"
                className="absolute inset-0 w-full h-full object-cover"
                style={{ width: `${100 / (sliderPos / 100)}%` }}
                draggable={false}
              />
            </div>

            <div
              className="absolute top-0 bottom-0 w-1 bg-cream shadow-lg shadow-black/30 z-20"
              style={{ left: `${sliderPos}%`, transform: 'translateX(-50%)' }}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-cream shadow-xl flex items-center justify-center">
                <div className="flex gap-[3px]">
                  <div className="w-[2px] h-4 bg-forest rounded-full" />
                  <div className="w-[2px] h-4 bg-forest rounded-full" />
                </div>
              </div>
            </div>

            <div className="absolute top-4 left-4 z-10">
              <span className="bg-forest/80 backdrop-blur-sm text-cream text-xs font-body px-3 py-1.5 rounded-full uppercase tracking-wider">
                Before
              </span>
            </div>
            <div className="absolute top-4 right-4 z-10">
              <span className="bg-moss/80 backdrop-blur-sm text-cream text-xs font-body px-3 py-1.5 rounded-full uppercase tracking-wider">
                After
              </span>
            </div>
          </div>

          <div className="flex justify-center items-center gap-6 mt-8">
            <button
              onClick={prevTransform}
              className="w-12 h-12 rounded-full border border-cream/20 text-cream flex items-center justify-center hover:bg-cream/10 transition-all duration-300"
            >
              <FiChevronLeft className="text-xl" />
            </button>

            <div className="flex gap-2">
              {transformations.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setActiveIndex(i);
                    setSliderPos(50);
                  }}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    i === activeIndex ? 'bg-leaf w-8' : 'bg-cream/30 hover:bg-cream/50'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={nextTransform}
              className="w-12 h-12 rounded-full border border-cream/20 text-cream flex items-center justify-center hover:bg-cream/10 transition-all duration-300"
            >
              <FiChevronRight className="text-xl" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

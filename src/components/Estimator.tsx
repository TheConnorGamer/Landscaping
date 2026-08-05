import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiCheck, FiDollarSign, FiMapPin, FiGrid } from 'react-icons/fi';

const sizeOptions = [
  { label: 'Small (under 500 sq ft)', value: 500, multiplier: 1 },
  { label: 'Medium (500-2000 sq ft)', value: 1500, multiplier: 2.5 },
  { label: 'Large (2000-5000 sq ft)', value: 4000, multiplier: 5 },
  { label: 'Estate (5000+ sq ft)', value: 7000, multiplier: 10 },
];

const features = [
  { id: 'patio', label: 'Stone Patio / Terrace', baseCost: 4500 },
  { id: 'water', label: 'Water Feature / Pond', baseCost: 6500 },
  { id: 'lighting', label: 'Landscape Lighting', baseCost: 3200 },
  { id: 'planting', label: 'Premium Planting Design', baseCost: 4000 },
  { id: 'irrigation', label: 'Irrigation System', baseCost: 2800 },
  { id: 'pergola', label: 'Pergola / Structure', baseCost: 7500 },
  { id: 'firepit', label: 'Fire Pit / Fireplace', baseCost: 3500 },
  { id: 'paths', label: 'Walkways & Paths', baseCost: 3000 },
];

export default function Estimator() {
  const [selectedSize, setSelectedSize] = useState(1);
  const [selectedFeatures, setSelectedFeatures] = useState<Set<string>>(new Set());
  const [showResult, setShowResult] = useState(false);

  const toggleFeature = (id: string) => {
    setSelectedFeatures((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
    setShowResult(false);
  };

  const calculateEstimate = () => {
    const sizeMultiplier = sizeOptions[selectedSize].multiplier;
    let total = 2500 * sizeMultiplier;

    selectedFeatures.forEach((fid) => {
      const feature = features.find((f) => f.id === fid);
      if (feature) {
        total += feature.baseCost * (0.5 + sizeMultiplier * 0.15);
      }
    });

    return {
      low: Math.round(total * 0.8),
      high: Math.round(total * 1.3),
    };
  };

  const estimate = calculateEstimate();

  return (
    <section id="estimator" className="relative py-24 lg:py-32 bg-[#f0ebe0] overflow-hidden">
      <div className="absolute top-0 left-0 right-0 section-divider-curve">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path
            d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"
            fill="#f5f0e8"
          />
        </svg>
      </div>

      <div className="max-w-4xl mx-auto px-6 relative z-10 pt-12">
        <div className="text-center mb-14">
          <span className="text-xs uppercase tracking-[0.3em] text-moss font-body font-semibold">
            Project Planner
          </span>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-forest mt-3 mb-4">
            Get an Instant
            <br />
            <span className="text-moss italic">Estimate</span>
          </h2>
          <p className="text-stone max-w-lg mx-auto font-body leading-relaxed">
            Select your project scope to receive a rough cost estimate. Every
            project is unique -- we will provide a detailed quote after a site
            consultation.
          </p>
        </div>

        <div className="bg-cream rounded-3xl p-8 lg:p-10 shadow-lg shadow-forest/5 border border-leaf/10">
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-6">
              <FiGrid className="text-moss text-xl" />
              <h3 className="font-display text-xl text-forest">Project Size</h3>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {sizeOptions.map((option, index) => (
                <button
                  key={option.value}
                  onClick={() => {
                    setSelectedSize(index);
                    setShowResult(false);
                  }}
                  className={`p-4 rounded-2xl text-left transition-all duration-300 border ${
                    selectedSize === index
                      ? 'border-moss bg-moss/5 shadow-md shadow-moss/10'
                      : 'border-leaf/10 bg-cream hover:border-leaf/30'
                  }`}
                >
                  <span className="block font-display text-lg text-forest">
                    {option.label.split(' ')[0]}
                  </span>
                  <span className="text-xs text-stone font-body">
                    {option.label.includes('(') ? option.label.split('(')[1].replace(')', '') : ''}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="mb-10">
            <div className="flex items-center gap-3 mb-6">
              <FiCheck className="text-moss text-xl" />
              <h3 className="font-display text-xl text-forest">Features</h3>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              {features.map((feature) => (
                <button
                  key={feature.id}
                  onClick={() => toggleFeature(feature.id)}
                  className={`flex items-center gap-3 p-3.5 rounded-xl transition-all duration-300 border text-left ${
                    selectedFeatures.has(feature.id)
                      ? 'border-moss bg-moss/5 shadow-sm'
                      : 'border-leaf/10 bg-cream hover:border-leaf/30'
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                      selectedFeatures.has(feature.id)
                        ? 'bg-moss border-moss'
                        : 'border-leaf/30'
                    }`}
                  >
                    {selectedFeatures.has(feature.id) && (
                      <FiCheck className="text-cream text-xs" />
                    )}
                  </div>
                  <span className="text-sm text-forest font-body">{feature.label}</span>
                  <span className="text-xs text-stone ml-auto font-body">
                    +${feature.baseCost.toLocaleString()}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="text-center">
            <button
              onClick={() => setShowResult(true)}
              className="px-10 py-4 bg-forest text-cream font-body font-medium rounded-full hover:bg-forest-light transition-all duration-300 shadow-lg shadow-forest/20"
            >
              Calculate Estimate
            </button>

            <AnimatePresence>
              {showResult && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.4 }}
                  className="overflow-hidden"
                >
                  <div className="mt-8 p-6 bg-forest/5 rounded-2xl border border-leaf/20">
                    <p className="text-sm text-stone font-body mb-2">
                      Estimated Project Range
                    </p>
                    <div className="font-display text-4xl text-forest">
                      ${estimate.low.toLocaleString()} &ndash; ${estimate.high.toLocaleString()}
                    </div>
                    <p className="text-xs text-stone mt-3 font-body max-w-md mx-auto leading-relaxed">
                      This is a rough estimate based on your selections. A detailed,
                      itemized quote will be provided after our complimentary site
                      consultation. Factors such as site conditions, material choices,
                      and access may affect the final cost.
                    </p>
                    <a
                      href="#contact"
                      className="inline-block mt-4 text-sm text-moss font-body hover:text-forest transition-colors underline underline-offset-4"
                    >
                      Schedule a consultation for a precise quote &rarr;
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

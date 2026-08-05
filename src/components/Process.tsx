import { useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FaComments, FaPencilRuler, FaHardHat, FaClipboardCheck } from 'react-icons/fa';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    number: '01',
    icon: FaComments,
    title: 'Consultation',
    description:
      'We begin with a thorough site visit and conversation to understand your vision, lifestyle, and the unique character of your property.',
    details: ['Site analysis & survey', 'Lifestyle assessment', 'Budget planning', 'Initial concept direction'],
  },
  {
    number: '02',
    icon: FaPencilRuler,
    title: 'Design',
    description:
      'Our designers craft a comprehensive master plan with 3D visualizations, planting schemes, and material selections tailored to your space.',
    details: ['3D renderings & flythroughs', 'Planting plans', 'Material & finish selection', 'Permitting support'],
  },
  {
    number: '03',
    icon: FaHardHat,
    title: 'Build',
    description:
      'Our experienced crews bring the design to life with meticulous craftsmanship, from hardscaping and irrigation to final planting.',
    details: ['Site preparation', 'Hardscape installation', 'Planting & irrigation', 'Quality inspections'],
  },
  {
    number: '04',
    icon: FaClipboardCheck,
    title: 'Maintain',
    description:
      'Optional ongoing care keeps your landscape thriving. Our horticulturists provide expert maintenance for lasting beauty.',
    details: ['Seasonal maintenance plans', 'Plant healthcare', 'Pruning & feeding', 'Irrigation management'],
  },
];

export default function Process() {
  const sectionRef = useRef<HTMLElement>(null!);

  return (
    <section
      ref={sectionRef}
      id="process"
      className="relative py-24 lg:py-32 bg-cream overflow-hidden"
    >
      <div className="absolute top-1/4 left-0 w-72 h-72 rounded-full bg-leaf/6 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 rounded-full bg-moss/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="text-xs uppercase tracking-[0.3em] text-moss font-body font-semibold">
            How We Work
          </span>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-forest mt-3 mb-4">
            Our Design
            <br />
            <span className="text-moss italic">Process</span>
          </h2>
          <p className="text-stone max-w-xl mx-auto font-body leading-relaxed">
            A proven methodology refined over nearly two decades of creating
            exceptional landscapes.
          </p>
        </div>

        <div className="relative">
          <div className="hidden lg:block absolute top-1/2 left-[5%] right-[5%] h-px bg-leaf/30 -translate-y-1/2" />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="relative text-center group"
              >
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-cream border-2 border-leaf/20 flex items-center justify-center relative z-10 group-hover:border-moss group-hover:bg-moss/5 transition-all duration-500">
                  <step.icon className="text-2xl text-moss" />
                </div>

                <span className="font-display text-4xl text-leaf/20 absolute top-0 left-1/2 -translate-x-1/2 -translate-y-4 select-none">
                  {step.number}
                </span>

                <h3 className="font-display text-xl text-forest mb-3">
                  {step.title}
                </h3>
                <p className="text-stone text-sm font-body leading-relaxed mb-4">
                  {step.description}
                </p>

                <ul className="text-left space-y-1.5 max-w-[220px] mx-auto">
                  {step.details.map((detail) => (
                    <li
                      key={detail}
                      className="text-xs text-stone font-body flex items-start gap-2"
                    >
                      <span className="w-1 h-1 rounded-full bg-leaf mt-1.5 flex-shrink-0" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiPlus, FiMinus } from 'react-icons/fi';

const faqs = [
  {
    question: 'How long does a typical landscape design project take?',
    answer:
      'Design timelines vary by project scope. A typical residential design takes 4-8 weeks from initial consultation to final master plan. Complex estate projects may take 10-14 weeks. Construction timelines are discussed during the design phase and depend on scope, weather, and permitting.',
  },
  {
    question: 'Do you handle permits and regulatory approvals?',
    answer:
      'Yes. We manage the entire permitting process including zoning variances, conservation commission approvals, wetland permits, and HOA architectural review submissions. Our team has extensive experience navigating local regulations throughout the region.',
  },
  {
    question: 'What is your design fee structure?',
    answer:
      'We offer flexible engagement models. Most projects begin with a fixed-fee design agreement based on property size and scope. Construction is typically bid as a separate phase. We also offer hourly consultation for smaller projects or phased planning. Detailed proposals are provided after the initial consultation.',
  },
  {
    question: 'Can you work with an existing landscape architect or builder?',
    answer:
      'Absolutely. We frequently collaborate with architects, interior designers, and general contractors. Our team can provide landscape design as a specialty consultant or take on the full design-build scope. We integrate seamlessly with your project team.',
  },
  {
    question: 'Do you offer sustainable or native planting options?',
    answer:
      'Sustainability is foundational to our practice. We prioritize native and adapted species, design for water efficiency, recommend organic soil management, and create habitats that support local ecology. Every design balances beauty with environmental responsibility.',
  },
  {
    question: 'What is included in garden maintenance services?',
    answer:
      'Our maintenance plans include seasonal pruning, soil testing and amendment, plant healthcare, irrigation system management, lawn care (organic options available), mulching, seasonal color rotations, and leaf management. Plans are custom-tailored and can range from weekly to seasonal visits.',
  },
  {
    question: 'How far in advance should I book?',
    answer:
      'For design work, we recommend reaching out 2-3 months before your desired start date. Our construction schedule typically books 3-6 months in advance, especially for the spring and early summer season. Contact us early to secure your preferred timeline.',
  },
  {
    question: 'Do you offer a warranty on your work?',
    answer:
      'Yes. Our hardscape installations carry a 5-year structural warranty. Plants are covered by a 1-year establishment warranty (with our maintenance plan). Irrigation systems include a 2-year warranty. We stand behind every project with responsive follow-up care.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="relative py-24 lg:py-32 bg-cream overflow-hidden">
      <div className="absolute right-0 top-1/2 w-96 h-96 rounded-full bg-leaf/6 blur-3xl pointer-events-none" />

      <div className="max-w-3xl mx-auto px-6 relative z-10">
        <div className="text-center mb-14">
          <span className="text-xs uppercase tracking-[0.3em] text-moss font-body font-semibold">
            Common Questions
          </span>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-forest mt-3 mb-4">
            Frequently
            <br />
            <span className="text-moss italic">Asked</span>
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                openIndex === index
                  ? 'border-moss/40 bg-moss/[0.03] shadow-md shadow-moss/5'
                  : 'border-leaf/10 bg-cream hover:border-leaf/30'
              }`}
            >
              <button
                onClick={() => toggle(index)}
                className="w-full flex items-center justify-between p-5 lg:p-6 text-left"
              >
                <span className="font-display text-lg text-forest pr-4">
                  {faq.question}
                </span>
                <span
                  className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                    openIndex === index
                      ? 'bg-moss text-cream'
                      : 'bg-cream-dark/50 text-stone'
                  }`}
                >
                  {openIndex === index ? (
                    <FiMinus className="text-sm" />
                  ) : (
                    <FiPlus className="text-sm" />
                  )}
                </span>
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 lg:px-6 pb-5 lg:pb-6 pt-0">
                      <p className="text-stone font-body leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-stone font-body text-sm">
            Still have questions?{' '}
            <a href="#contact" className="text-moss underline underline-offset-4 hover:text-forest transition-colors">
              Get in touch
            </a>{' '}
            and we will be happy to help.
          </p>
        </div>
      </div>
    </section>
  );
}

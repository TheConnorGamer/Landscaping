import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { FiSend, FiPhone, FiMail, FiMapPin, FiClock } from 'react-icons/fi';
import { FaLeaf } from 'react-icons/fa';

export default function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [cooldown, setCooldown] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (errors[e.target.name]) setErrors(prev => { const n = { ...prev }; delete n[e.target.name]; return n })
  };

  const validate = (): boolean => {
    const e: Record<string, string> = {}
    if (!formState.name.trim()) e.name = 'Name is required'
    if (!formState.email.trim()) e.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email)) e.email = 'Invalid email address'
    if (!formState.message.trim()) e.message = 'Please tell us about your project'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return
    setSubmitted(true);
    setCooldown(true);
    setTimeout(() => {
      setSubmitted(false);
      setCooldown(false);
      setFormState({ name: '', email: '', phone: '', service: '', message: '' });
    }, 4000);
  };

  const contactInfo = [
    { icon: FiPhone, label: 'Phone', value: '(914) 555-0147' },
    { icon: FiMail, label: 'Email', value: 'hello@verdantearth.com' },
    { icon: FiMapPin, label: 'Studio', value: '42 Maple Avenue, Bedford, NY 10506' },
    { icon: FiClock, label: 'Hours', value: 'Mon-Fri 8am-6pm, Sat 9am-2pm' },
  ];

  return (
    <section id="contact" className="relative py-24 lg:py-32 bg-[#f0ebe0] overflow-hidden">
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
          <span className="text-xs uppercase tracking-[0.3em] text-moss font-body font-semibold">
            Get in Touch
          </span>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-forest mt-3 mb-4">
            Book Your
            <br />
            <span className="text-moss italic">Consultation</span>
          </h2>
          <p className="text-stone max-w-lg mx-auto font-body leading-relaxed">
            The first step is a complimentary discovery call. Tell us about your
            space and vision, and we will outline how we can help.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10 max-w-5xl mx-auto">
          <div className="lg:col-span-3">
            <motion.form
              onSubmit={handleSubmit}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-cream rounded-3xl p-8 lg:p-10 shadow-lg shadow-forest/5 border border-leaf/10"
            >
              <input type="text" name="honeypot" value="" onChange={() => {}} tabIndex={-1} autoComplete="off" style={{ position: 'absolute', left: '-9999px', opacity: 0, height: 0, width: 0 }} />
              <div className="grid sm:grid-cols-2 gap-5 mb-5">
                <div>
                  <label htmlFor="name" className="block text-sm text-forest font-body mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    maxLength={100}
                    value={formState.name}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl bg-cream-dark/50 border text-forest font-body focus:outline-none focus:border-moss focus:ring-1 focus:ring-moss/30 transition-all duration-300 ${errors.name ? 'border-red-500' : 'border-leaf/20'}`}
                    placeholder="John Smith"
                  />
                  {errors.name && <p className="text-red-500 text-[10px] mt-1 font-body">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm text-forest font-body mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    maxLength={100}
                    value={formState.email}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl bg-cream-dark/50 border text-forest font-body focus:outline-none focus:border-moss focus:ring-1 focus:ring-moss/30 transition-all duration-300 ${errors.email ? 'border-red-500' : 'border-leaf/20'}`}
                    placeholder="john@example.com"
                  />
                  {errors.email && <p className="text-red-500 text-[10px] mt-1 font-body">{errors.email}</p>}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5 mb-5">
                <div>
                  <label htmlFor="phone" className="block text-sm text-forest font-body mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    maxLength={20}
                    pattern="[\d\s\-\+\(\)]{7,20}"
                    value={formState.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-cream-dark/50 border border-leaf/20 text-forest font-body focus:outline-none focus:border-moss focus:ring-1 focus:ring-moss/30 transition-all duration-300"
                    placeholder="(555) 123-4567"
                  />
                </div>
                <div>
                  <label htmlFor="service" className="block text-sm text-forest font-body mb-2">
                    Service Interest
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formState.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-cream-dark/50 border border-leaf/20 text-forest font-body focus:outline-none focus:border-moss focus:ring-1 focus:ring-moss/30 transition-all duration-300 appearance-none"
                  >
                    <option value="">Select a service...</option>
                    <option value="garden-design">Garden Design</option>
                    <option value="hardscaping">Hardscaping</option>
                    <option value="planting">Planting Design</option>
                    <option value="water">Water Features</option>
                    <option value="lighting">Landscape Lighting</option>
                    <option value="maintenance">Garden Maintenance</option>
                    <option value="other">Other / Multiple</option>
                  </select>
                </div>
              </div>

              <div className="mb-6">
                <label htmlFor="message" className="block text-sm text-forest font-body mb-2">
                  Tell us about your project *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  maxLength={500}
                  rows={4}
                  value={formState.message}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-xl bg-cream-dark/50 border text-forest font-body focus:outline-none focus:border-moss focus:ring-1 focus:ring-moss/30 transition-all duration-300 resize-none ${errors.message ? 'border-red-500' : 'border-leaf/20'}`}
                  placeholder="Describe your space, your vision, and any specific requirements or questions..."
                />
                {errors.message && <p className="text-red-500 text-[10px] mt-1 font-body">{errors.message}</p>}
              </div>

              <button
                type="submit"
                disabled={submitted || cooldown}
                className={`w-full py-4 rounded-full font-body font-medium flex items-center justify-center gap-2 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed ${
                  submitted
                    ? 'bg-leaf text-cream'
                    : 'bg-forest text-cream hover:bg-forest-light shadow-lg shadow-forest/20'
                }`}
              >
                {submitted ? (
                  <>
                    <span>Message Sent!</span>
                    <FaLeaf className="text-cream" />
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <FiSend />
                  </>
                )}
              </button>
            </motion.form>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2 flex flex-col justify-center space-y-6"
          >
            {contactInfo.map((item) => (
              <div key={item.label} className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-cream border border-leaf/20 flex items-center justify-center flex-shrink-0">
                  <item.icon className="text-moss text-lg" />
                </div>
                <div>
                  <div className="text-xs text-stone uppercase tracking-wider font-body mb-0.5">
                    {item.label}
                  </div>
                  <div className="font-body text-forest">{item.value}</div>
                </div>
              </div>
            ))}

            <div className="mt-8 p-6 bg-cream rounded-2xl border border-leaf/10">
              <h4 className="font-display text-lg text-forest mb-2">Why Work With Us</h4>
              <ul className="space-y-2">
                {[
                  '18+ years of landscape excellence',
                  'Award-winning design team',
                  'Sustainable practices',
                  'Full design-build service',
                  '5-year hardscape warranty',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-stone font-body">
                    <FaLeaf className="text-leaf text-xs flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

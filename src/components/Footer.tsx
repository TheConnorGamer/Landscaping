import { FaLeaf, FaInstagram, FaPinterest, FaFacebookF, FaHouzz } from 'react-icons/fa';
import { FiArrowUp, FiMail } from 'react-icons/fi';

const footerLinks = {
  Services: ['Garden Design', 'Hardscaping', 'Planting Design', 'Water Features', 'Lighting', 'Maintenance'],
  Company: ['About Us', 'Our Team', 'Portfolio', 'Testimonials', 'Careers', 'Press'],
  Resources: ['Design Blog', 'Plant Guide', 'Project Planner', 'FAQ', 'Sustainability', 'Referral Program'],
};

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-forest-dark text-cream overflow-hidden">
      <div className="absolute inset-0 bg-noise" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-20 pb-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10 mb-16">
          <div className="lg:col-span-2">
            <a href="#" className="flex items-center gap-2.5 mb-6">
              <FaLeaf className="text-leaf text-2xl" />
              <span className="font-display text-2xl text-cream tracking-wide">
                Verdant Earth
              </span>
            </a>
            <p className="text-cream/50 font-body leading-relaxed max-w-sm mb-6">
              Award-winning landscape architecture studio creating exceptional
              outdoor spaces since 2008. Nature redesigned for living.
            </p>

            <div className="flex items-center gap-3 bg-forest/50 rounded-full p-1.5 max-w-xs border border-cream/10">
              <input
                type="email"
                placeholder="Your email for garden tips"
                className="flex-1 bg-transparent text-cream text-sm font-body px-3 py-2 focus:outline-none placeholder:text-cream/30"
              />
              <button className="bg-moss text-cream p-2.5 rounded-full hover:bg-moss-light transition-colors duration-300">
                <FiMail className="text-sm" />
              </button>
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-display text-lg text-cream mb-4">{title}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-cream/50 text-sm font-body hover:text-leaf transition-colors duration-300"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-cream/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-cream/30 text-xs font-body">
            &copy; {new Date().getFullYear()} Verdant Earth Landscape Architecture. All rights reserved.
          </p>

          <div className="flex items-center gap-4">
            {[FaInstagram, FaPinterest, FaFacebookF, FaHouzz].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="w-9 h-9 rounded-full border border-cream/10 flex items-center justify-center text-cream/40 hover:text-leaf hover:border-leaf/30 transition-all duration-300"
              >
                <Icon className="text-sm" />
              </a>
            ))}
          </div>

          <button
            onClick={scrollToTop}
            className="w-10 h-10 rounded-full bg-moss/20 border border-cream/10 flex items-center justify-center text-cream/60 hover:bg-moss/40 hover:text-cream transition-all duration-300"
            aria-label="Scroll to top"
          >
            <FiArrowUp />
          </button>
        </div>
      </div>
    </footer>
  );
}

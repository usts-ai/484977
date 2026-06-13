import { motion } from 'framer-motion';
import { footerLinks, socialLinks } from '../data/mockData';

const Footer = () => {
  return (
    <footer className="relative bg-[#060a14] border-t border-white/5 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#007BFF]/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 md:gap-12 mb-12">
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <motion.a
              href="#"
              whileHover={{ scale: 1.03 }}
              className="flex items-center gap-2 mb-4"
            >
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#007BFF] to-[#7B1FA2] flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <span className="text-xl font-bold text-white">
                Nexus<span className="text-[#40E0D0]">Flow</span>
              </span>
            </motion.a>
            <p className="text-gray-500 text-sm leading-relaxed mb-6 max-w-xs">
              La plateforme SaaS nouvelle génération pour une expérience digitale complète, web et mobile.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  whileHover={{ scale: 1.15, y: -3 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-[#007BFF]/50 hover:bg-[#007BFF]/10 transition-all"
                  aria-label={social.name}
                >
                  <span className="text-xs font-bold">{social.name.charAt(0)}</span>
                </motion.a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-white font-semibold mb-4 capitalize text-sm">
                {category === 'produit' ? 'Produit' : category === 'entreprise' ? 'Entreprise' : 'Légal'}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <motion.a
                      href="#"
                      whileHover={{ x: 4, color: '#40E0D0' }}
                      className="text-gray-500 hover:text-[#40E0D0] text-sm transition-colors inline-block"
                    >
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-600 text-sm">
            © 2026 NexusFlow. Tous droits réservés.
          </p>
          <div className="flex items-center gap-2">
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-2 h-2 rounded-full bg-[#92FE9D]"
            />
            <span className="text-gray-500 text-sm">Tous les systèmes opérationnels</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

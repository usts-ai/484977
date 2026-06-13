import { motion } from 'framer-motion';
import { pricingPlans } from '../data/mockData';

const Pricing = () => {
  return (
    <section id="tarifs" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0f1e] via-[#0d1528] to-[#0a0f1e]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#7B1FA2]/8 rounded-full blur-[180px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-[#7B1FA2] uppercase tracking-widest mb-4 block">
            Tarifs
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">
            Des offres adaptées à{' '}
            <span className="bg-gradient-to-r from-[#7B1FA2] to-[#007BFF] bg-clip-text text-transparent">
              chaque besoin
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            Commencez gratuitement et évoluez à votre rythme avec des plans flexibles.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8 max-w-5xl mx-auto">
          {pricingPlans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              whileHover={{ y: -6 }}
              className={`relative rounded-2xl p-6 sm:p-8 border transition-all duration-500 ${
                plan.highlighted
                  ? 'bg-gradient-to-b from-[#007BFF]/10 to-[#7B1FA2]/10 border-[#007BFF]/40 shadow-xl shadow-[#007BFF]/10 scale-100 md:scale-105'
                  : 'bg-white/[0.03] border-white/10 hover:border-white/20'
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-[#007BFF] to-[#7B1FA2] text-xs font-semibold text-white">
                  Populaire
                </div>
              )}

              <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
              <div className="flex items-baseline gap-1 mb-6">
                {plan.price !== '0' && <span className="text-gray-400 text-lg">€</span>}
                <span className="text-4xl sm:text-5xl font-bold text-white">{plan.price}</span>
                <span className="text-gray-400 text-sm">{plan.period}</span>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-center gap-2 text-sm text-gray-400">
                    <svg className="w-4 h-4 text-[#92FE9D] flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {feat}
                  </li>
                ))}
              </ul>

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className={`w-full py-3 rounded-xl font-semibold text-sm transition-all ${
                  plan.highlighted
                    ? 'bg-gradient-to-r from-[#007BFF] to-[#7B1FA2] text-white shadow-lg shadow-[#007BFF]/25'
                    : 'bg-white/5 text-white border border-white/10 hover:bg-white/10'
                }`}
              >
                Choisir {plan.name}
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;

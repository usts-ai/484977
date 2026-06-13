import { motion } from 'framer-motion';
import { features } from '../data/mockData';

const Features = () => {
  return (
    <section id="fonctionnalites" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[#0a0f1e]" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#7B1FA2]/10 rounded-full blur-[150px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 md:mb-20"
        >
          <span className="text-sm font-semibold text-[#40E0D0] uppercase tracking-widest mb-4 block">
            Fonctionnalités clés
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">
            Tout ce dont vous avez besoin,{' '}
            <span className="bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] bg-clip-text text-transparent">
              en un seul endroit
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Une plateforme complète pensée pour simplifier votre quotidien digital, du web au mobile.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature, i) => (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="group relative rounded-2xl overflow-hidden bg-white/[0.03] border border-white/10 hover:border-white/20 transition-all duration-500"
            >
              <div className="relative h-48 sm:h-56 overflow-hidden">
                <img
                  src={feature.image}
                  alt={feature.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${feature.gradient} opacity-60 mix-blend-multiply`} />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1e] to-transparent" />
              </div>

              <div className="p-6 sm:p-8">
                <div className={`w-12 h-1 rounded-full bg-gradient-to-r ${feature.gradient} mb-4 group-hover:w-20 transition-all duration-500`} />
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#40E0D0] transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-400 leading-relaxed text-sm sm:text-base">
                  {feature.description}
                </p>
              </div>

              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-5`} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;

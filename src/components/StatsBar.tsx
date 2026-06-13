import { motion } from 'framer-motion';
import { stats } from '../data/mockData';

const StatsBar = () => {
  return (
    <section className="relative py-16 md:py-20 border-y border-white/5 bg-[#0d1326]/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center group"
            >
              <motion.p
                whileHover={{ scale: 1.05 }}
                className="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] bg-clip-text text-transparent mb-2"
              >
                {stat.value}
              </motion.p>
              <p className="text-sm sm:text-base text-gray-400 group-hover:text-gray-300 transition-colors">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsBar;

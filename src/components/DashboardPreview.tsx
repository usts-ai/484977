import { motion } from 'framer-motion';
import { dashboardMetrics, chartData } from '../data/mockData';

const maxChart = Math.max(...chartData);

const DashboardPreview = () => {
  return (
    <section id="dashboard" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0f1e] via-[#0d1528] to-[#0a0f1e]" />
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#007BFF]/10 rounded-full blur-[150px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-sm font-semibold text-[#007BFF] uppercase tracking-widest mb-4 block">
              Tableau de bord
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Votre espace{' '}
              <span className="bg-gradient-to-r from-[#007BFF] to-[#40E0D0] bg-clip-text text-transparent">
                personnalisé
              </span>
            </h2>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              Visualisez vos indicateurs en temps réel, suivez vos performances et accédez rapidement à toutes vos fonctionnalités depuis un tableau de bord sur mesure.
            </p>

            <div className="space-y-4">
              {['Analytics en temps réel', 'Gestion de profils avancée', 'Intégration Stripe & Firebase'].map((item, i) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-6 h-6 rounded-full bg-[#92FE9D]/20 flex items-center justify-center flex-shrink-0">
                    <svg className="w-3.5 h-3.5 text-[#92FE9D]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-gray-300">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40, rotateY: 10 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="rounded-2xl bg-[#111827]/80 backdrop-blur-xl border border-white/10 p-4 sm:p-6 shadow-2xl shadow-[#007BFF]/10">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <span className="text-xs text-gray-500">dashboard.nexusflow.io</span>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-6">
                {dashboardMetrics.map((metric, i) => (
                  <motion.div
                    key={metric.label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.1 }}
                    whileHover={{ scale: 1.03 }}
                    className="p-3 sm:p-4 rounded-xl bg-white/[0.03] border border-white/5 hover:border-white/10 transition-all cursor-default"
                  >
                    <p className="text-xs text-gray-500 mb-1 truncate">{metric.label}</p>
                    <div className="flex items-end justify-between">
                      <p className="text-lg sm:text-2xl font-bold text-white">
                        {metric.prefix || ''}{metric.value}{metric.suffix || ''}
                      </p>
                      <span className="text-xs font-semibold text-[#92FE9D]">{metric.change}</span>
                    </div>
                    <div className="mt-2 h-1 rounded-full bg-white/5 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${60 + i * 10}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.5 + i * 0.1 }}
                        className="h-full rounded-full"
                        style={{ backgroundColor: metric.color }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-sm font-semibold text-white">Activité mensuelle</p>
                  <span className="text-xs text-[#40E0D0]">+24% ce mois</span>
                </div>
                <div className="flex items-end gap-1 sm:gap-1.5 h-32 sm:h-40">
                  {chartData.map((value, i) => (
                    <motion.div
                      key={i}
                      initial={{ height: 0 }}
                      whileInView={{ height: `${(value / maxChart) * 100}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.4 + i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                      whileHover={{ opacity: 1, scaleY: 1.05 }}
                      className="flex-1 rounded-t-md origin-bottom opacity-80 hover:opacity-100 transition-opacity"
                      style={{
                        background: `linear-gradient(to top, #007BFF, ${i % 2 === 0 ? '#40E0D0' : '#7B1FA2'})`,
                        minHeight: '4px',
                      }}
                    />
                  ))}
                </div>
                <div className="flex justify-between mt-2">
                  {['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'].map((m) => (
                    <span key={m} className="text-[10px] text-gray-600 flex-1 text-center">{m}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="absolute -z-10 -inset-6 bg-gradient-to-r from-[#007BFF]/15 to-[#7B1FA2]/15 rounded-3xl blur-3xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default DashboardPreview;

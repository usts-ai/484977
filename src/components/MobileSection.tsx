import { motion } from 'framer-motion';

const mobileFeatures = [
  { title: 'Sync instantanée', desc: 'Données synchronisées entre web et mobile' },
  { title: 'Mode hors-ligne', desc: 'Accédez à vos contenus sans connexion' },
  { title: 'Push natif', desc: 'Alertes en temps réel via Firebase' },
];

const MobileSection = () => {
  return (
    <section id="mobile" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[#0a0f1e]" />
      <div className="absolute left-0 bottom-0 w-[500px] h-[500px] bg-[#40E0D0]/10 rounded-full blur-[150px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative flex justify-center order-2 lg:order-1"
          >
            <div className="relative">
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="relative w-[260px] sm:w-[300px] mx-auto"
              >
                <div className="relative rounded-[2.5rem] overflow-hidden border-4 border-gray-800 bg-gray-900 shadow-2xl shadow-[#40E0D0]/20">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-6 bg-gray-900 rounded-b-2xl z-10" />
                  <img
                    src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&q=80"
                    alt="Application mobile NexusFlow"
                    className="w-full aspect-[9/19] object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1e]/80 via-transparent to-[#0a0f1e]/30" />

                  <div className="absolute bottom-16 left-4 right-4 space-y-2">
                    <div className="p-3 rounded-xl bg-white/10 backdrop-blur-md border border-white/10">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-[#007BFF]/30 flex items-center justify-center">
                          <svg className="w-4 h-4 text-[#007BFF]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                          </svg>
                        </div>
                        <div>
                          <p className="text-white text-xs font-semibold">Mon profil</p>
                          <p className="text-gray-400 text-[10px]">Mis à jour il y a 2 min</p>
                        </div>
                      </div>
                    </div>
                    <div className="p-3 rounded-xl bg-white/10 backdrop-blur-md border border-white/10">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-[#92FE9D]/30 flex items-center justify-center">
                          <svg className="w-4 h-4 text-[#92FE9D]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                          </svg>
                        </div>
                        <div>
                          <p className="text-white text-xs font-semibold">Nouvelle alerte</p>
                          <p className="text-gray-400 text-[10px]">Mise à jour disponible</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="absolute -z-10 inset-0 border border-dashed border-[#40E0D0]/20 rounded-full scale-125"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="order-1 lg:order-2"
          >
            <span className="text-sm font-semibold text-[#40E0D0] uppercase tracking-widest mb-4 block">
              Application mobile
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Vos services,{' '}
              <span className="bg-gradient-to-r from-[#40E0D0] to-[#92FE9D] bg-clip-text text-transparent">
                partout avec vous
              </span>
            </h2>
            <p className="text-gray-400 text-lg mb-10 leading-relaxed">
              L&apos;application mobile React Native reprend toutes les fonctionnalités du site web pour une expérience fluide en déplacement, optimisée pour la performance.
            </p>

            <div className="space-y-6">
              {mobileFeatures.map((feat, i) => (
                <motion.div
                  key={feat.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  whileHover={{ x: 8 }}
                  className="flex items-start gap-4 p-4 rounded-xl bg-white/[0.03] border border-white/5 hover:border-[#40E0D0]/30 transition-all cursor-default"
                >
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#40E0D0]/20 to-[#007BFF]/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-[#40E0D0] font-bold text-sm">{i + 1}</span>
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">{feat.title}</h3>
                    <p className="text-gray-400 text-sm">{feat.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap gap-4 mt-10"
            >
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10">
                <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                </svg>
                <span className="text-sm text-gray-300">App Store</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10">
                <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3 20.5V3.5C3 2.91 3.34 2.39 3.84 2.15L13.69 12L3.84 21.85C3.34 21.6 3 21.09 3 20.5M16.81 15.12L6.05 21.34L14.54 12.85L16.81 15.12M20.16 10.81C20.5 11.08 20.75 11.5 20.75 12C20.75 12.5 20.53 12.9 20.18 13.18L17.89 14.5L15.39 12L17.89 9.5L20.16 10.81M6.05 2.66L16.81 8.88L14.54 11.15L6.05 2.66Z" />
                </svg>
                <span className="text-sm text-gray-300">Google Play</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default MobileSection;

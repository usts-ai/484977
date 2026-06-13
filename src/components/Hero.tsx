import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Hero = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const yReverse = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const words = ['Plateforme', 'digitale', 'nouvelle', 'génération'];

  return (
    <section ref={ref} className="relative min-h-screen flex items-center overflow-hidden pt-20">
      <div className="absolute inset-0 bg-[#0a0f1e]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(0,123,255,0.15)_0%,_transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_rgba(123,31,162,0.12)_0%,_transparent_50%)]" />

      <motion.div
        style={{ y }}
        className="absolute top-1/4 -left-32 w-96 h-96 bg-[#007BFF]/20 rounded-full blur-[120px]"
      />
      <motion.div
        style={{ y: yReverse }}
        className="absolute bottom-1/4 -right-32 w-80 h-80 bg-[#7B1FA2]/20 rounded-full blur-[100px]"
      />

      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
        backgroundSize: '60px 60px',
      }} />

      <motion.div style={{ opacity }} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-[#92FE9D] animate-pulse" />
              <span className="text-sm text-gray-300">Solution SaaS complète · Web & Mobile</span>
            </motion.div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] tracking-tight mb-6">
              {words.map((word, i) => (
                <motion.span
                  key={word}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className={`inline-block mr-3 ${
                    i === 2 || i === 3
                      ? 'bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] bg-clip-text text-transparent'
                      : ''
                  }`}
                >
                  {word}
                </motion.span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-lg sm:text-xl text-gray-400 max-w-xl mb-10 leading-relaxed"
            >
              Une expérience utilisateur intuitive sur tous vos appareils. Inscrivez-vous, gérez votre profil et accédez à votre tableau de bord personnalisé en un clic.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.65 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(0,201,255,0.3)' }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 text-base font-semibold text-[#0a0f1e] bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] rounded-full shadow-xl"
              >
                Démarrer maintenant
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.1)' }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 text-base font-semibold text-white border border-white/20 rounded-full backdrop-blur-sm flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
                Voir la démo
              </motion.button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="flex items-center gap-6 mt-12"
            >
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((n) => (
                  <div
                    key={n}
                    className="w-10 h-10 rounded-full border-2 border-[#0a0f1e] bg-gradient-to-br from-[#007BFF] to-[#7B1FA2] flex items-center justify-center text-xs font-bold text-white"
                  >
                    {String.fromCharCode(64 + n)}
                  </div>
                ))}
              </div>
              <div>
                <p className="text-white font-semibold">+50 000 utilisateurs</p>
                <p className="text-sm text-gray-500">nous font confiance</p>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotateY: -10 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative perspective-1000"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-[#007BFF]/20 border border-white/10">
              <img
                src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=1200&q=80"
                alt="Équipe travaillant sur la plateforme digitale"
                className="w-full h-auto object-cover aspect-[4/3]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1e] via-transparent to-transparent" />

              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-6 right-4 sm:right-6 bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl p-4 shadow-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#92FE9D]/20 flex items-center justify-center">
                    <svg className="w-5 h-5 text-[#92FE9D]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-white text-sm font-semibold">Profil activé</p>
                    <p className="text-gray-400 text-xs">OAuth2 sécurisé</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute bottom-6 left-4 sm:left-6 bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl p-4 shadow-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#007BFF]/20 flex items-center justify-center">
                    <svg className="w-5 h-5 text-[#007BFF]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-white text-sm font-semibold">3 notifications</p>
                    <p className="text-gray-400 text-xs">Mises à jour en direct</p>
                  </div>
                </div>
              </motion.div>
            </div>

            <div className="absolute -z-10 -inset-4 bg-gradient-to-r from-[#007BFF]/20 to-[#7B1FA2]/20 rounded-3xl blur-2xl" />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;

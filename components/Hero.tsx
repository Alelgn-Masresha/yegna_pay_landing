import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const Hero: React.FC = () => {
  const { t } = useTranslation();
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 20,
    restDelta: 0.001
  });

  // --- REVERSED VALUES ---
  // Mockup: Starts at 0px, moves DOWN to 150px
  const mockupY = useTransform(smoothProgress, [0, 0.5], ["0px", "150px"]);
  // Content: Starts at 0px, moves UP to -100px
  const contentY = useTransform(smoothProgress, [0, 0.5], ["0px", "-100px"]);
  // Opacity: Starts at 1 (Visible), fades to 0.5 (Half-invisible)
  const opacity = useTransform(smoothProgress, [0, 0.4], [1, 0.5]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center pt-24 overflow-hidden orange-gradient text-white"
    >
      <div className="absolute top-0 right-0 w-2/3 h-full overflow-hidden opacity-20 pointer-events-none">
        <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] bg-white rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[10%] w-[500px] h-[500px] bg-yellow-400 rounded-full blur-[100px]"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center gap-16">

        {/* Mockup - Animates DOWN on scroll */}
        <motion.div
          style={{ y: mockupY, opacity }}
          className="flex-1 flex justify-center md:justify-start"
        >
          <div className="relative float-animation">
            <div className="phone-frame border-[8px] border-gray-900 rounded-[3rem] overflow-hidden shadow-2xl">
              <div className="phone-screen bg-gray-50 flex flex-col p-6 text-gray-900 w-[300px] h-[600px]">
                <div className="flex justify-between items-center mb-8">
                  <div className="w-10 h-10 bg-orange-500 rounded-full"></div>
                  <div className="w-8 h-8 bg-gray-200 rounded-md"></div>
                </div>
                <div className="text-xs font-bold text-gray-400 uppercase mb-2">{t('hero.mockup.totalBalance')}</div>
                <div className="text-3xl font-black mb-6">{t('hero.mockup.currency')} 45,230.00</div>
                <div className="grid grid-cols-2 gap-3 mb-8">
                  <div className="bg-orange-600 p-4 rounded-2xl text-white text-xs font-bold text-center">{t('hero.mockup.send')}</div>
                  <div className="bg-gray-900 p-4 rounded-2xl text-white text-xs font-bold text-center">{t('hero.mockup.receive')}</div>
                </div>
                <div className="text-xs font-bold text-gray-400 uppercase mb-4">{t('hero.mockup.transactions')}</div>
                {[1, 2, 3].map(i => (
                  <div key={i} className="flex items-center gap-3 mb-4 p-3 bg-white rounded-xl shadow-sm">
                    <div className="w-10 h-10 bg-gray-100 rounded-full"></div>
                    <div className="flex-1 h-2 bg-gray-100 rounded"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Content - Animates UP on scroll */}
        <motion.div
          style={{ y: contentY, opacity }}
          className="flex-1 text-center md:text-left"
        >
          <div className="inline-block px-4 py-2 rounded-full bg-white/10 text-white text-sm font-bold tracking-widest uppercase mb-6 border border-white/20">
            {t('hero.newBadge')}
          </div>
          <h1 className="text-6xl md:text-8xl font-black leading-tight mb-8 whitespace-pre-line">
            {t('hero.title')}
          </h1>
          <p className="text-xl text-white/90 mb-10 max-w-lg leading-relaxed">
            {t('hero.description')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <button className="px-10 py-5 bg-white text-orange-600 rounded-2xl font-bold text-lg">
              {t('hero.getStarted')}
            </button>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-white to-transparent"></div>
    </section>
  );
};

export default Hero;
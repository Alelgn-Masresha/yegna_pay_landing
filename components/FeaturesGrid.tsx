import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const FeaturesGrid: React.FC = () => {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);

  // 1. Setup Scroll Tracking
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "center center"]
  });

  // 2. Add Physical Delay (Spring) for that fluid feel
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 60,
    damping: 20,
    restDelta: 0.001
  });

  // 3. Header: Animated from TOP-LEFT corner
  const headerX = useTransform(smoothProgress, [0, 0.4], ["-200px", "0px"]);
  const headerY = useTransform(smoothProgress, [0, 0.4], ["-100px", "0px"]);
  const headerOpacity = useTransform(smoothProgress, [0, 0.3], [0, 1]);

  const features = [
    {
      title: t('features.items.fastTransfers.title'),
      description: t('features.items.fastTransfers.description'),
      color: 'bg-orange-500'
    },
    {
      title: t('features.items.security.title'),
      description: t('features.items.security.description'),
      color: 'bg-orange-500'
    },
    {
      title: t('features.items.billPayments.title'),
      description: t('features.items.billPayments.description'),
      color: 'bg-orange-500'
    }
  ];

  return (
    <section ref={sectionRef} className="py-32 bg-white relative overflow-hidden">
      {/* Decorative Blur */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-orange-100 rounded-full blur-[150px] opacity-50 -z-10"></div>

      <div className="container mx-auto px-6">
        {/* Header - From Top Left */}
        <motion.div
          style={{ x: headerX, y: headerY, opacity: headerOpacity }}
          className="max-w-4xl mb-24"
        >
          <div className="text-orange-500 font-bold uppercase tracking-widest text-sm mb-4">{t('features.badge')}</div>
          <h2 className="text-5xl md:text-7xl font-bold text-gray-900 mb-8 leading-tight">
            {t('features.title')} <br />
            <span className="text-orange-600 italic">{t('features.highlight')}</span>
          </h2>
          <p className="text-gray-500 text-xl max-w-2xl leading-relaxed">
            {t('features.description')}
          </p>
        </motion.div>

        {/* Grid Container */}
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, idx) => {
            // 4. Staggered Scroll Mapping for each card
            const startPoint = 0.1 + (idx * 0.15); // Increased stagger for "one by one"
            const endPoint = startPoint + 0.4;

            // Cards: Animated from BOTTOM-RIGHT corner
            // eslint-disable-next-line react-hooks/rules-of-hooks
            const cardX = useTransform(smoothProgress, [startPoint, endPoint], ["200px", "0px"]);
            // eslint-disable-next-line react-hooks/rules-of-hooks
            const cardY = useTransform(smoothProgress, [startPoint, endPoint], ["150px", "0px"]);
            // eslint-disable-next-line react-hooks/rules-of-hooks
            const cardOpacity = useTransform(smoothProgress, [startPoint, startPoint + 0.2], [0, 1]);

            return (
              <motion.div
                key={idx}
                style={{ x: cardX, y: cardY, opacity: cardOpacity }}
                className="group bg-gray-50 p-12 rounded-[3rem] border border-gray-100 hover:bg-white hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-4"
              >
                <div className="w-16 h-16 bg-white rounded-3xl shadow-sm flex items-center justify-center mb-10 group-hover:scale-110 transition-transform">
                  <div className={`w-8 h-8 rounded-full ${feature.color} opacity-80`}></div>
                </div>
                <h3 className="text-2xl font-black text-gray-900 mb-6 tracking-tight uppercase">{feature.title}</h3>
                <p className="text-gray-500 leading-relaxed text-lg mb-10">
                  {feature.description}
                </p>
                <div className="flex items-center text-gray-900 font-black text-sm cursor-pointer group-hover:gap-4 gap-2 transition-all">
                  {t('features.explore')} <span className="text-xl text-orange-500">→</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeaturesGrid;
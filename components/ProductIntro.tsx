import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const ProductIntro: React.FC = () => {
  const { t } = useTranslation();
  const containerRef = useRef<HTMLElement>(null);

  // 1. Track scroll for this section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "center center"]
  });

  // 2. Map scroll (0 to 1) to Width (25% to 80%)
  const rawWidth = useTransform(scrollYProgress, [-0.5, 1], ["25%", "80%"]);

  // 3. Add the 0.5s "Inertia" delay effect
  const smoothWidth = useSpring(rawWidth, {
    stiffness: 70,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <section ref={containerRef} className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row items-baseline justify-between mb-8">
          <h2 className="text-5xl md:text-7xl font-bold text-gray-900 tracking-tight whitespace-pre-line">
            {t('productIntro.title')}
          </h2>
          <div className="text-6xl md:text-8xl font-black text-orange-500 mt-4 md:mt-0 whitespace-pre-line">
            {t('productIntro.subtitle')}
          </div>
        </div>

        {/* --- Animated Progress Bar --- */}
        <div className="w-full h-12 bg-gray-100 rounded-full overflow-hidden mb-12 relative">
          <motion.div
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-orange-400 to-orange-600"
            style={{
              width: smoothWidth, // Animated width
              borderRadius: '0 9999px 9999px 0'
            }}
          />
        </div>

        {/* Text Content */}
        <div className="grid md:grid-cols-2 gap-12 text-gray-600 text-lg leading-relaxed max-w-5xl">
          <p>
            {t('productIntro.description1')}
          </p>
          <p>
            {t('productIntro.description2')}
          </p>
        </div>
      </div>
    </section>
  );
};

export default ProductIntro;
import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const AnnouncementSection: React.FC = () => {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);

  // 1. Track scroll for this specific section
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "center center"]
  });

  // 2. Apply spring physics for that fluid catch-up effect
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 20,
    restDelta: 0.001
  });

  // 3. Left Content (Text) Animations
  // Moves from -250px (off-left) to 0
  const leftX = useTransform(smoothProgress, [0, 0.6], ["-250px", "0px"]);
  // Starts half-blurred (8px) and clears to 0px
  const leftBlur = useTransform(smoothProgress, [0, 0.6], ["blur(8px)", "blur(0px)"]);
  const leftOpacity = useTransform(smoothProgress, [0, 0.4], [0, 1]);

  // 4. Right Content (Card) Animations
  // Moves from +250px (off-right) to 0
  const rightX = useTransform(smoothProgress, [0, 0.6], ["250px", "0px"]);
  const rightOpacity = useTransform(smoothProgress, [0, 0.4], [0, 1]);

  return (
    <section
      ref={sectionRef}
      className="py-24 orange-gradient relative overflow-hidden min-h-[600px] flex items-center"
    >
      {/* Large Decorative Orb */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-yellow-300 rounded-full blur-[100px] opacity-40"></div>

      <div className="container mx-auto px-6 grid md:grid-cols-2 items-center gap-12 relative z-10">

        {/* Left Container: Large Text */}
        <motion.div
          style={{
            x: leftX,
            filter: leftBlur,
            opacity: leftOpacity
          }}
          className="text-white"
        >
          <h2 className="text-7xl md:text-9xl font-black mb-8 leading-none opacity-90 whitespace-pre-line">
            {t('announcement.title')}
          </h2>
        </motion.div>

        {/* Right Container: Card Component */}
        <motion.div
          style={{ x: rightX, opacity: rightOpacity }}
          className="bg-white/10 backdrop-blur-md p-10 md:p-16 rounded-[40px] border border-white/20"
        >
          <h3 className="text-3xl font-bold text-white mb-6">{t('announcement.cardTitle')}</h3>
          <p className="text-lg text-white/80 leading-relaxed mb-8">
            {t('announcement.cardDescription1')}
          </p>
          <p className="text-lg text-white/80 leading-relaxed">
            {t('announcement.cardDescription2')}
          </p>
          <button className="mt-10 px-8 py-4 bg-white text-orange-600 rounded-2xl font-bold hover:bg-orange-50 transition-colors">
            {t('announcement.releaseNotes')}
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default AnnouncementSection;
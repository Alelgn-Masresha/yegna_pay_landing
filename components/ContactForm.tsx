import React, { useState, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const ContactForm: React.FC = () => {
  const { t } = useTranslation();
  const [selected, setSelected] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "center center"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 20,
    restDelta: 0.001
  });

  // Width Transitions
  const leftWidth = useTransform(smoothProgress, [0, 0.8], ["10%", "47%"]);
  const rightWidth = useTransform(smoothProgress, [0, 0.8], ["90%", "53%"]);

  const contentX = useTransform(smoothProgress, [0, 0.8], ["-40px", "0px"]);
  const contentOpacity = useTransform(smoothProgress, [0, 0.5], [0, 1]);

  const options = t('contact.pollOptions', { returnObjects: true }) as string[];

  return (
    <section
      ref={sectionRef}
      className="flex flex-col md:flex-row min-h-[600px] overflow-hidden bg-white"
    >
      {/* Left Panel: Text Content (40%) */}
      <motion.div
        style={{ width: leftWidth }}
        className="bg-white flex flex-col justify-center overflow-hidden border-r border-gray-100"
      >
        <motion.div
          style={{ x: contentX, opacity: contentOpacity }}
          className="min-w-[40vw] p-12 md:p-24"
        >
          <h2 className="text-5xl md:text-7xl font-black text-[#FF4D00] leading-tight mb-8 whitespace-pre-line">
            {t('contact.title')}
          </h2>
          <p className="text-2xl md:text-3xl font-bold text-gray-900 max-w-md leading-snug">
            {t('contact.subtitle')}
          </p>
        </motion.div>
      </motion.div>

      {/* Right Panel: Poll Card (60%) */}
      <motion.div
        style={{ width: rightWidth }}
        className="orange-gradient p-12 md:p-24 flex items-center justify-center relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl"></div>

        <div className="bg-white rounded-[2rem] p-10 w-full max-w-md shadow-2xl relative z-10">
          <h3 className="text-2xl font-black text-gray-900 mb-8 leading-tight">
            {t('contact.pollTitle')}
          </h3>

          <div className="space-y-4">
            {options.map((option, idx) => (
              <button
                key={idx}
                onClick={() => setSelected(idx)}
                className={`w-full text-left p-4 rounded-xl font-medium transition-all border-2 ${selected === idx
                  ? 'bg-orange-50 border-orange-500 text-orange-600'
                  : 'bg-gray-100 border-transparent text-gray-600 hover:bg-gray-200'
                  }`}
              >
                {option}
              </button>
            ))}
          </div>

          <div className="mt-8 text-center">
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">
              {t('contact.voteStatus')} | {selected !== null ? '1' : '0'} {t('contact.votes')}
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default ContactForm;
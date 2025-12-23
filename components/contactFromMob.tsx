import React, { useState, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const ContactFormMOB: React.FC = () => {
    const { t } = useTranslation();
    const [selected, setSelected] = useState<number | null>(null);
    const sectionRef = useRef<HTMLElement>(null);

    // 1. Track scroll. On mobile, we increase the scroll distance (end +100%) 
    // to give the "sticky" reveal time to happen.
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start start", "end end"]
    });

    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 80,
        damping: 20,
        restDelta: 0.001
    });

    // DESKTOP ANIMATIONS (Horizontal width)
    const leftWidth = useTransform(smoothProgress, [0, 0.8], ["10%", "47%"]);
    const rightWidth = useTransform(smoothProgress, [0, 0.8], ["90%", "53%"]);

    // MOBILE ANIMATIONS (Vertical replacement)
    // The right panel (Poll) slides up from 100% to 0% to cover/replace the text
    const mobileY = useTransform(smoothProgress, [0, 0.8], ["100%", "0%"]);

    const options = t('contact.pollOptions', { returnObjects: true }) as string[];

    return (
        <section
            ref={sectionRef}
            className="relative flex flex-col md:flex-row min-h-[120vh] md:min-h-[600px] bg-white"
        >
            {/* LEFT PANEL (Text)
        On Mobile: Sticky so it stays fixed while Right Panel slides over it.
        On Desktop: Animates width.
      */}
            <motion.div
                style={{ width: typeof window !== 'undefined' && window.innerWidth > 768 ? leftWidth : "100%" }}
                className="sticky md:relative top-0 h-screen md:h-auto bg-white flex flex-col justify-center overflow-hidden border-r border-gray-100 z-10"
            >
                <div className="min-w-[100vw] md:min-w-[40vw] p-8 md:p-24">
                    <h2 className="text-5xl md:text-7xl font-black text-[#FF4D00] leading-tight mb-8 whitespace-pre-line">
                        {t('contact.title')}
                    </h2>
                    <p className="text-xl md:text-3xl font-bold text-gray-900 max-w-md">
                        {t('contact.subtitle')}
                    </p>
                </div>
            </motion.div>

            {/* RIGHT PANEL (Poll Card)
        On Mobile: Transitions from Y:100% to Y:0% to "replace" the text.
        On Desktop: Width grows.
      */}
            <motion.div
                style={{
                    width: typeof window !== 'undefined' && window.innerWidth > 768 ? rightWidth : "100%",
                    y: typeof window !== 'undefined' && window.innerWidth < 768 ? mobileY : 0
                }}
                className="relative md:relative z-20 min-h-screen md:min-h-full orange-gradient p-8 md:p-24 flex items-center justify-center overflow-hidden shadow-[0_-20px_50px_rgba(0,0,0,0.1)] md:shadow-none"
            >
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl"></div>

                <div className="bg-white rounded-[2rem] p-8 md:p-10 w-full max-w-md shadow-2xl relative z-10">
                    <h3 className="text-2xl font-black text-gray-900 mb-8">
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
                            {selected !== null ? t('contact.voteRegistered') : t('contact.castVote')}
                        </p>
                    </div>
                </div>
            </motion.div>
        </section>
    );
};

export default ContactFormMOB;
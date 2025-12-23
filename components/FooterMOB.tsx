import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const FooterMOB: React.FC = () => {
    const { t } = useTranslation();
    const sectionRef = useRef<HTMLElement>(null);

    // 1. Track scroll for the main footer section
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end end"]
    });

    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 80,
        damping: 20,
        restDelta: 0.001
    });

    // --- DESKTOP ANIMATIONS (90/10 to 50/50) ---
    const leftWidth = useTransform(smoothProgress, [0, 0.8], ["90%", "50%"]);
    const rightWidth = useTransform(smoothProgress, [0, 0.8], ["10%", "50%"]);
    // Keeps the "Reach Out" card visually anchored while the width changes
    const cardX = useTransform(smoothProgress, [0, 0.8], ["40px", "0px"]);

    // --- MOBILE ANIMATIONS (Vertical Replacement) ---
    // The Right Panel (Image) slides up to replace the Left Panel (Orange Card)
    const mobileY = useTransform(smoothProgress, [0, 0.8], ["100%", "0%"]);

    return (
        <footer className="flex flex-col">
            <section
                ref={sectionRef}
                className="relative flex flex-col md:flex-row min-h-[140vh] md:min-h-[700px] bg-white overflow-hidden md:overflow-visible"
            >
                {/* LEFT PANEL: Contact Card 
            On Mobile: Sticky z-10 (gets covered)
            On Desktop: Animates width shrinking from 90%
        */}
                <motion.div
                    style={{
                        width: typeof window !== 'undefined' && window.innerWidth >= 768 ? leftWidth : "100%"
                    }}
                    className="sticky md:relative top-0 h-screen md:h-auto bg-[#FFB169] p-12 md:p-20 flex items-center justify-center overflow-hidden border-r border-black/5 z-10"
                >
                    <motion.div
                        style={{ x: typeof window !== 'undefined' && window.innerWidth >= 768 ? cardX : 0 }}
                        className="min-w-[100vw] md:min-w-[400px] flex flex-col items-center"
                    >
                        <div className="bg-gradient-to-br from-[#FF9D00] to-[#FF4D00] rounded-[3rem] p-10 md:p-16 w-full max-w-lg shadow-2xl text-center text-white">
                            <h2 className="text-6xl md:text-8xl font-black mb-8 md:mb-12 whitespace-pre-line">
                                {t('footer.reachOut')}
                            </h2>
                            <div className="space-y-6 md:space-y-8 text-lg font-medium opacity-90">
                                <div>
                                    <p className="font-black text-xl mb-1">{t('footer.addressTitle')}</p>
                                    <p>{t('footer.addressLine1')}</p>
                                    <p>{t('footer.addressLine2')}</p>
                                </div>
                                <div>
                                    <p>Tel. +251 11 123 4567</p>
                                    <p>Email: hello@yegnapay.et</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>

                {/* RIGHT PANEL: Lifestyle Image
            On Mobile: Slides UP (z-20) to replace the orange card
            On Desktop: Animates width growing from 10%
        */}
                <motion.div
                    style={{
                        width: typeof window !== 'undefined' && window.innerWidth >= 768 ? rightWidth : "100%",
                        y: typeof window !== 'undefined' && window.innerWidth < 768 ? mobileY : 0
                    }}
                    className="relative md:relative z-20 min-h-screen md:min-h-full bg-white flex items-center justify-center p-8 md:p-12 overflow-hidden shadow-[0_-20px_50px_rgba(0,0,0,0.1)] md:shadow-none"
                >
                    <div className="relative w-full max-w-xl aspect-square min-w-[280px]">
                        <img
                            src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=1000"
                            alt="Hands holding phones"
                            className="w-full h-full object-cover rounded-[2.5rem] md:rounded-[3rem] shadow-xl"
                        />
                        <div className="absolute inset-0 bg-white/5 pointer-events-none"></div>
                    </div>
                </motion.div>
            </section>

            {/* Bottom Bar - Always stays at the very bottom */}
            <div className="bg-white py-12 px-6 border-t border-gray-100 relative z-30">
                <div className="container mx-auto flex flex-col md:flex-row justify-between items-center text-gray-400 text-xs font-bold uppercase tracking-widest">
                    <p>{t('footer.copyright')}</p>
                    <div className="flex space-x-8 mt-4 md:mt-0">
                        <a href="#" className="hover:text-orange-600 transition-colors">{t('footer.links.privacy')}</a>
                        <a href="#" className="hover:text-orange-600 transition-colors">{t('footer.links.terms')}</a>
                        <a href="#" className="hover:text-orange-600 transition-colors">{t('footer.links.support')}</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default FooterMOB;
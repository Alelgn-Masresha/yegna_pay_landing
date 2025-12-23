import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, MotionValue } from 'framer-motion';

interface ScrollCardProps {
  progress: MotionValue<number>;
  startRatio: number; // Changed to number
  endRatio: number;   // Changed to number
  children?: React.ReactNode;
  className?: string;
}

const ScrollCard: React.FC<ScrollCardProps> = ({
  progress,
  startRatio,
  endRatio,
  children,
  className = ""
}) => {
  // Map progress to numeric values for smoother math
  const rawRatio = useTransform(progress, [-0.5, 1], [startRatio, endRatio]);

  const smoothRatio = useSpring(rawRatio, {
    stiffness: 100,
    damping: 25,
    restDelta: 0.001
  });

  return (
    <motion.div
      style={{ aspectRatio: smoothRatio }}
      className={`rounded-[3rem] overflow-hidden shadow-sm group w-full will-change-[aspect-ratio] ${className}`}
    >
      {children}
    </motion.div>
  );
};

const GalleryShowcase: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    // Adjusting offset to make it trigger more obviously
    offset: ["start end", "center start"]
  });

  return (
    // Added min-h screen to ensure there's enough room to animate
    <section ref={sectionRef} className="py-24 bg-gray-50/50 overflow-hidden min-h-[150vh]">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

          {/* Column 1 */}
          <div className="space-y-6">
            <ScrollCard progress={scrollYProgress} startRatio={4 / 3} endRatio={1 / 3} className="bg-white">
              <img
                src="https://picsum.photos/seed/yeg-couple/800/600"
                alt="Social"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </ScrollCard>
            <ScrollCard progress={scrollYProgress} startRatio={1 / 3} endRatio={4 / 3} className="bg-white">
              <img
                src="https://picsum.photos/seed/yeg-phone/600/900"
                alt="App"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </ScrollCard>
          </div>

          {/* Column 2 */}
          <div className="space-y-6 pt-12 md:pt-24">
            <ScrollCard progress={scrollYProgress} startRatio={1 / 3} endRatio={4 / 3} className="bg-[#FF9F2D] flex items-center justify-center p-8">
              <div className="w-12 h-12 border-4 border-white/20 rounded-full"></div>
            </ScrollCard>
            <ScrollCard progress={scrollYProgress} startRatio={4 / 3} endRatio={1 / 3} className="bg-white">
              <img
                src="https://picsum.photos/seed/yeg-sit/800/600"
                alt="Lifestyle"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </ScrollCard>
          </div>

          {/* Column 3 */}
          <div className="space-y-6">
            <ScrollCard progress={scrollYProgress} startRatio={4 / 3} endRatio={1 / 3} className="bg-white">
              <img
                src="https://picsum.photos/seed/yeg-man/600/900"
                alt="Usage"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </ScrollCard>
            <ScrollCard progress={scrollYProgress} startRatio={1 / 3} endRatio={4 / 3} className="bg-[#EBD352]" />
          </div>

          {/* Column 4 */}
          <div className="space-y-6 pt-12 md:pt-24">
            <ScrollCard progress={scrollYProgress} startRatio={1 / 3} endRatio={4 / 3} className="bg-[#FF4D00]" />
            <ScrollCard progress={scrollYProgress} startRatio={4 / 3} endRatio={1 / 3} className="bg-white">
              <img
                src="https://picsum.photos/seed/yeg-woman/600/900"
                alt="Portrait"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </ScrollCard>
          </div>

        </div>
      </div>
    </section>
  );
};

export default GalleryShowcase;
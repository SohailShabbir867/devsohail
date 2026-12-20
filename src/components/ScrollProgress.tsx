import { motion, useScroll, useSpring } from 'framer-motion';

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: '0% 50%' }}
      className="pointer-events-none fixed left-0 right-0 top-0 z-[70] h-[2.5px] bg-gradient-to-r from-[#B8003A] via-[#FF014F] to-[#FF85AD] shadow-[0_0_12px_rgba(255,1,79,0.65)]"
    />
  );
};

export default ScrollProgress;

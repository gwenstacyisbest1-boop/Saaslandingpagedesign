import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, X } from 'lucide-react';
import { useState, useEffect } from 'react';

export function FloatingCTA() {
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [300, 400], [0, 1]);

  useEffect(() => {
    const unsubscribe = scrollY.on('change', (latest) => {
      if (latest > 400 && !isDismissed) {
        setIsVisible(true);
      } else if (latest <= 400) {
        setIsVisible(false);
      }
    });

    return () => unsubscribe();
  }, [scrollY, isDismissed]);

  if (isDismissed) return null;

  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ 
        y: isVisible ? 0 : 100, 
        opacity: isVisible ? 1 : 0 
      }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50"
      style={{ opacity }}
    >
      <motion.div
        whileHover={{ scale: 1.05 }}
        className="bg-gradient-to-r from-orange-500 to-pink-500 rounded-full shadow-2xl shadow-orange-500/50 flex items-center gap-4 px-6 py-4 max-w-xl"
      >
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-2 h-2 bg-white rounded-full"
            />
            <span className="text-sm opacity-90">Only 47/200 lifetime spots left</span>
          </div>
          <div className="text-sm">🚀 Launch Jan 25 - Lock in $49 lifetime now</div>
        </div>

        <motion.button
          whileHover={{ x: 5 }}
          whileTap={{ scale: 0.95 }}
          className="bg-white text-orange-500 px-6 py-2 rounded-full flex items-center gap-2 hover:shadow-lg transition-shadow"
        >
          <span>Reserve Spot</span>
          <ArrowRight className="w-4 h-4" />
        </motion.button>

        <button
          onClick={() => setIsDismissed(true)}
          className="ml-2 p-1 hover:bg-white/20 rounded-full transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </motion.div>
    </motion.div>
  );
}
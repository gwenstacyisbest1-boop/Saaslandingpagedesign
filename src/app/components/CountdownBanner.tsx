import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Clock, Zap } from 'lucide-react';

export function CountdownBanner() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      // Launch date: January 25, 2026
      const launchDate = new Date('2026-01-25T00:00:00').getTime();
      const now = new Date().getTime();
      const difference = launchDate - now;

      if (difference > 0) {
        return {
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        };
      }
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    };

    setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <motion.div
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-orange-600 via-red-600 to-pink-600 text-white py-3 shadow-lg"
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-center gap-4 flex-wrap">
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="flex items-center gap-2"
          >
            <Zap className="w-5 h-5" />
            <span className="font-semibold">🚀 Launching January 25, 2026 - Early Access Ends In:</span>
          </motion.div>
          
          <div className="flex items-center gap-2">
            <TimeUnit value={timeLeft.days} label="Days" />
            <span className="text-xl">:</span>
            <TimeUnit value={timeLeft.hours} label="Hours" />
            <span className="text-xl">:</span>
            <TimeUnit value={timeLeft.minutes} label="Min" />
            <span className="text-xl">:</span>
            <TimeUnit value={timeLeft.seconds} label="Sec" />
          </div>

          <motion.span
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="text-sm"
          >
            Only 47/200 early access spots left! 🔥
          </motion.span>
        </div>
      </div>
    </motion.div>
  );
}

function TimeUnit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center bg-black/20 rounded px-2 py-1 min-w-[50px]">
      <span className="text-xl font-bold">{value.toString().padStart(2, '0')}</span>
      <span className="text-xs opacity-80">{label}</span>
    </div>
  );
}
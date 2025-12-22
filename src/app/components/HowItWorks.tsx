import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { Download, Settings, Rocket, CheckCircle2 } from 'lucide-react';

const steps = [
  {
    icon: Download,
    step: '01',
    title: 'Reserve Your Spot Now',
    description: 'Choose early access ($12) or lock in lifetime pricing ($49-$99) before launch.',
    highlight: 'Instant confirmation & priority access',
  },
  {
    icon: Settings,
    step: '02',
    title: 'Get Access Jan 25, 2026',
    description: 'Receive instant download link, setup guide, and all materials on launch day.',
    highlight: 'Full access from day one',
  },
  {
    icon: Rocket,
    step: '03',
    title: 'Deploy & Automate',
    description: 'One-click Docker setup, choose from 200+ templates, and start automating.',
    highlight: 'Live in under 5 minutes',
  },
];

export function HowItWorks() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative py-32 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 10, repeat: Infinity }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-block mb-4"
          >
            <span className="bg-gradient-to-r from-orange-500/20 to-pink-500/20 border border-orange-500/30 rounded-full px-4 py-2 text-sm">
              Simple Process
            </span>
          </motion.div>
          <h2 className="text-4xl md:text-6xl mb-6">
            From{' '}
            <span className="bg-gradient-to-r from-orange-400 to-pink-400 bg-clip-text text-transparent">
              Signup to Automating
            </span>
            <br />
            in Minutes
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            No complex setup, no lengthy onboarding. Get started faster than you can say "workflow automation."
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto">
          {steps.map((step, index) => (
            <StepCard
              key={step.step}
              step={step}
              index={index}
              isInView={isInView}
              isLast={index === steps.length - 1}
            />
          ))}
        </div>

        {/* Call to action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-16"
        >
          <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/30 rounded-full px-6 py-3">
            <CheckCircle2 className="w-5 h-5 text-green-400" />
            <span className="text-green-400">Average setup time: 3 minutes 47 seconds</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function StepCard({ 
  step, 
  index, 
  isInView,
  isLast 
}: { 
  step: typeof steps[0]; 
  index: number; 
  isInView: boolean;
  isLast: boolean;
}) {
  const Icon = step.icon;

  return (
    <div className="relative">
      <motion.div
        initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.8, delay: index * 0.2 }}
        className="relative mb-12"
      >
        <div className="flex items-start gap-6">
          {/* Step number and icon */}
          <div className="flex-shrink-0">
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="relative"
            >
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-orange-500 to-pink-500 flex items-center justify-center">
                <Icon className="w-10 h-10 text-white" />
              </div>
              <motion.div
                className="absolute -top-2 -right-2 w-8 h-8 bg-black border-2 border-orange-500 rounded-full flex items-center justify-center text-sm"
                animate={{ 
                  boxShadow: [
                    '0 0 0 0 rgba(249, 115, 22, 0.4)',
                    '0 0 0 10px rgba(249, 115, 22, 0)',
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                {step.step}
              </motion.div>
            </motion.div>
          </div>

          {/* Content */}
          <div className="flex-1">
            <motion.div
              whileHover={{ x: 10 }}
              transition={{ type: "spring", stiffness: 400 }}
              className="bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 rounded-2xl p-8 backdrop-blur-sm group"
            >
              <h3 className="text-2xl md:text-3xl mb-3">{step.title}</h3>
              <p className="text-gray-400 mb-4 text-lg">{step.description}</p>
              <div className="flex items-center gap-2 text-orange-400">
                <CheckCircle2 className="w-5 h-5" />
                <span>{step.highlight}</span>
              </div>

              {/* Animated arrow */}
              <motion.div
                className="absolute right-8 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity"
                animate={{ x: [0, 10, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <div className="w-8 h-8 rounded-full bg-orange-500/20 flex items-center justify-center">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  >
                    <Rocket className="w-4 h-4 text-orange-400" />
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Connecting line */}
      {!isLast && (
        <motion.div
          initial={{ scaleY: 0 }}
          animate={isInView ? { scaleY: 1 } : {}}
          transition={{ duration: 0.5, delay: index * 0.2 + 0.3 }}
          className="absolute left-10 top-20 w-0.5 h-12 bg-gradient-to-b from-orange-500 to-pink-500 origin-top"
        />
      )}
    </div>
  );
}
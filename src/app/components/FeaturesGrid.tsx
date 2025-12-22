import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { 
  Zap, 
  Server, 
  Infinity, 
  DollarSign, 
  Shield, 
  Puzzle,
  Rocket,
  Code,
  Users,
  Clock,
  Download,
  Lock
} from 'lucide-react';

const features = [
  {
    icon: Infinity,
    title: 'Unlimited Workflows',
    description: 'Create as many automations as you need. No artificial limits, no hidden caps.',
    gradient: 'from-orange-500 to-red-500',
  },
  {
    icon: Server,
    title: 'Self-Hosted Freedom',
    description: 'Your data stays on your servers. Complete control, zero vendor lock-in.',
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    icon: DollarSign,
    title: 'One-Time Payment',
    description: 'Lifetime access for a fraction of what you\'d pay yearly. No monthly bleeding.',
    gradient: 'from-green-500 to-emerald-500',
  },
  {
    icon: Zap,
    title: 'Pre-Built Templates',
    description: '200+ ready-to-use workflows. Deploy in minutes, not days.',
    gradient: 'from-yellow-500 to-orange-500',
  },
  {
    icon: Puzzle,
    title: 'Custom n8n Nodes',
    description: 'Extend functionality with our exclusive custom integrations.',
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Shield,
    title: 'Priority Support',
    description: '1-on-1 setup help via email and Slack. We\'re here when you need us.',
    gradient: 'from-red-500 to-pink-500',
  },
  {
    icon: Code,
    title: 'Docker Scripts Included',
    description: 'Deploy anywhere with our battle-tested setup scripts.',
    gradient: 'from-indigo-500 to-purple-500',
  },
  {
    icon: Users,
    title: 'Team Collaboration',
    description: 'Work together seamlessly with shared workflows and permissions.',
    gradient: 'from-pink-500 to-rose-500',
  },
  {
    icon: Rocket,
    title: 'API Extensions',
    description: 'Build custom integrations with our powerful API layer.',
    gradient: 'from-cyan-500 to-blue-500',
  },
  {
    icon: Clock,
    title: 'Lifetime Updates',
    description: 'Get all future features and updates. Pay once, benefit forever.',
    gradient: 'from-orange-500 to-amber-500',
  },
  {
    icon: Download,
    title: 'Instant Access',
    description: 'Download and deploy within minutes of purchase.',
    gradient: 'from-teal-500 to-green-500',
  },
  {
    icon: Lock,
    title: 'Enterprise Security',
    description: 'Bank-level encryption and security without enterprise pricing.',
    gradient: 'from-violet-500 to-purple-500',
  },
];

export function FeaturesGrid() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative py-32 bg-gradient-to-b from-black via-purple-950/10 to-black">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-block mb-4"
          >
            <span className="bg-gradient-to-r from-orange-500/20 to-pink-500/20 border border-orange-500/30 rounded-full px-4 py-2 text-sm">
              Everything You Need
            </span>
          </motion.div>
          <h2 className="text-4xl md:text-6xl mb-6">
            Features That{' '}
            <span className="bg-gradient-to-r from-orange-400 to-pink-400 bg-clip-text text-transparent">
              Actually Matter
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            No fluff, no gimmicks. Just powerful automation tools ready for you on January 25th, 2026.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <FeatureCard
              key={feature.title}
              feature={feature}
              index={index}
              isInView={isInView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureCard({ 
  feature, 
  index, 
  isInView 
}: { 
  feature: typeof features[0]; 
  index: number; 
  isInView: boolean;
}) {
  const Icon = feature.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      whileHover={{ 
        scale: 1.05,
        transition: { type: "spring", stiffness: 400 }
      }}
      className="group relative"
    >
      <div className="relative h-full bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 rounded-2xl p-6 backdrop-blur-sm overflow-hidden">
        {/* Animated gradient on hover */}
        <motion.div
          className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
        />

        {/* Icon */}
        <motion.div
          whileHover={{ rotate: 360 }}
          transition={{ duration: 0.6 }}
          className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} p-2.5 mb-4`}
        >
          <Icon className="w-full h-full text-white" />
        </motion.div>

        {/* Content */}
        <h3 className="text-xl mb-2 relative z-10">{feature.title}</h3>
        <p className="text-gray-400 relative z-10">{feature.description}</p>

        {/* Animated border glow */}
        <motion.div
          className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500`}
        />
      </div>
    </motion.div>
  );
}
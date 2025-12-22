import { motion, useInView } from 'motion/react';
import { useRef, useState } from 'react';
import { Check, Zap, Crown, ArrowRight, Clock, TrendingUp, Sparkles } from 'lucide-react';

export function Pricing() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative py-32 overflow-hidden" id="pricing">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-purple-950/20 to-black" />

      {/* Animated background elements */}
      <motion.div
        className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-orange-500/20 to-pink-500/20 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-block mb-4"
          >
            <span className="bg-gradient-to-r from-orange-500/20 to-pink-500/20 border border-orange-500/30 rounded-full px-4 py-2 text-sm">
              Pre-Launch Pricing
            </span>
          </motion.div>
          <h2 className="text-4xl md:text-6xl mb-6">
            Lock In{' '}
            <span className="bg-gradient-to-r from-orange-400 to-pink-400 bg-clip-text text-transparent">
              Lifetime Pricing
            </span>
            <br />
            Before Launch
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-8">
            Reserve your spot now. Get instant access on January 25th, 2026.
            <span className="block mt-2 text-orange-400">
              First 200 early birds get the best pricing forever.
            </span>
          </p>
        </motion.div>

        {/* Pricing cards */}
        <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto mb-16">
          {/* Early Access Card */}
          <EarlyAccessCard isInView={isInView} />

          {/* Starter Lifetime Card */}
          <StarterLifetimeCard isInView={isInView} />

          {/* Pro Lifetime Card */}
          <ProLifetimeCard isInView={isInView} />
        </div>

        {/* Post-Launch Pricing Notice */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <div className="bg-gradient-to-br from-red-500/10 to-orange-500/10 border border-red-500/30 rounded-2xl p-8 backdrop-blur-sm text-center">
            <h3 className="text-2xl md:text-3xl mb-4">
              ⚠️ Pricing{' '}
              <span className="bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
                Increases After Launch
              </span>
            </h3>
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="bg-white/5 rounded-xl p-4">
                <div className="text-sm text-gray-400 mb-2">After 200 Spots Fill:</div>
                <div className="text-3xl text-orange-400">$15/month</div>
                <div className="text-sm text-gray-500 mt-1">Still beats competitors</div>
              </div>
              <div className="bg-white/5 rounded-xl p-4">
                <div className="text-sm text-gray-400 mb-2">Post-Launch Starter:</div>
                <div className="text-3xl text-red-400">$19/month</div>
                <div className="text-sm text-gray-500 mt-1">Regular pricing</div>
              </div>
            </div>
            <p className="text-gray-300">
              💰 Lifetime deals disappear forever after early access period ends.
              <span className="block mt-2 text-orange-400">
                Lock in now and never pay monthly fees again.
              </span>
            </p>
          </div>
        </motion.div>

        {/* Comparison with competitors */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1 }}
          className="mt-16 max-w-4xl mx-auto"
        >
          <h3 className="text-2xl md:text-3xl text-center mb-8">
            See How Much You'll{' '}
            <span className="bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
              Save vs Competitors
            </span>
          </h3>

          <div className="grid md:grid-cols-3 gap-4">
            {[
              { name: 'Zapier Pro', price: '$29/mo', yearly: '$348/year', color: 'from-orange-500 to-red-500' },
              { name: 'Make.com', price: '$9/mo', yearly: '$108/year', color: 'from-purple-500 to-pink-500' },
              { name: 'n8n Cloud', price: '$20/mo', yearly: '$240/year', color: 'from-blue-500 to-cyan-500' },
            ].map((competitor, i) => (
              <motion.div
                key={competitor.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 1.1 + i * 0.1 }}
                className="bg-white/5 border border-white/10 rounded-xl p-6 text-center"
              >
                <div className={`inline-block px-3 py-1 rounded-full bg-gradient-to-r ${competitor.color} text-white text-sm mb-3`}>
                  {competitor.name}
                </div>
                <div className="text-2xl mb-1">{competitor.price}</div>
                <div className="text-sm text-gray-500 line-through mb-3">{competitor.yearly}</div>
                <div className="text-xs text-green-400">✅ Our Pro Lifetime: Just $99</div>
                <div className="text-xs text-gray-500 mt-1">Pay once, own forever</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Trust indicators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.2 }}
          className="mt-16 text-center"
        >
          <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-gray-400">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-green-400" />
              <span>30-Day Money Back Guarantee</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-green-400" />
              <span>Secure Payment</span>
            </div>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-green-400" />
              <span>Access on Jan 25, 2026</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function EarlyAccessCard({ isInView }: { isInView: boolean }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.2 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      <motion.div
        whileHover={{ scale: 1.02, y: -5 }}
        className="relative h-full bg-gradient-to-br from-white/10 to-white/[0.02] border-2 border-white/10 rounded-2xl p-8 backdrop-blur-sm overflow-hidden"
      >
        {/* Badge */}
        <div className="flex items-center justify-between mb-6 relative z-10">
          <div className="px-3 py-1 rounded-full text-xs bg-blue-500/20 text-blue-400 border border-blue-500/30">
            🧪 PRE-VALIDATION
          </div>
          <Sparkles className="w-8 h-8 text-blue-400" />
        </div>

        <h3 className="text-3xl mb-2 relative z-10">Early Access</h3>
        <p className="text-gray-400 mb-6 relative z-10">Test it now, decide later</p>

        {/* Price */}
        <div className="mb-6 relative z-10">
          <div className="flex items-baseline gap-2 mb-2">
            <motion.span
              className="text-5xl bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent"
              animate={isHovered ? { scale: 1.05 } : { scale: 1 }}
            >
              $12
            </motion.span>
            <span className="text-gray-400">one-time</span>
          </div>
          <p className="text-sm text-gray-500">3 months access + full setup guide</p>
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="mt-2 inline-block bg-blue-500/20 border border-blue-500/30 rounded-full px-3 py-1 text-xs text-blue-400"
          >
            💡 Perfect to validate before committing
          </motion.div>
        </div>

        {/* CTA Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-full py-4 rounded-xl mb-8 flex items-center justify-center gap-2 relative z-10 bg-white/10 border border-white/20 hover:bg-white/20"
        >
          <span>Reserve Test Access</span>
          <motion.div
            animate={{ x: isHovered ? 5 : 0 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            <ArrowRight className="w-5 h-5" />
          </motion.div>
        </motion.button>

        {/* Features */}
        <div className="space-y-3 relative z-10">
          <div className="text-sm text-gray-400 mb-3">What you get:</div>
          {[
            'Full platform access on launch day',
            'Complete setup guide + tutorials',
            '3 months of updates & support',
            'Test all features risk-free',
            'Upgrade to lifetime anytime',
          ].map((feature, i) => (
            <motion.div
              key={feature}
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3 + i * 0.05 }}
              className="flex items-start gap-3"
            >
              <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 bg-white/10">
                <Check className="w-3 h-3 text-gray-400" />
              </div>
              <span className="text-gray-300 text-sm">{feature}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

function StarterLifetimeCard({ isInView }: { isInView: boolean }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.3 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      <motion.div
        whileHover={{ scale: 1.02, y: -5 }}
        className="relative h-full bg-gradient-to-br from-white/10 to-white/[0.02] border-2 border-white/10 rounded-2xl p-8 backdrop-blur-sm overflow-hidden"
      >
        {/* Badge */}
        <div className="flex items-center justify-between mb-6 relative z-10">
          <div className="px-3 py-1 rounded-full text-xs bg-orange-500/20 text-orange-400 border border-orange-500/30">
            ⚡ LIFETIME DEAL
          </div>
          <Zap className="w-8 h-8 text-orange-400" />
        </div>

        <h3 className="text-3xl mb-2 relative z-10">Starter Lifetime</h3>
        <p className="text-gray-400 mb-6 relative z-10">Perfect for solopreneurs</p>

        {/* Price */}
        <div className="mb-6 relative z-10">
          <div className="flex items-baseline gap-2 mb-2">
            <motion.span
              className="text-5xl bg-gradient-to-r from-orange-400 to-pink-400 bg-clip-text text-transparent"
              animate={isHovered ? { scale: 1.05 } : { scale: 1 }}
            >
              $49
            </motion.span>
            <span className="text-gray-400">forever</span>
          </div>
          <p className="text-sm text-gray-500">One payment. Own it for life.</p>
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="mt-2 inline-block bg-green-500/20 border border-green-500/30 rounded-full px-3 py-1 text-xs text-green-400"
          >
            💰 Save $180/year vs $19/month post-launch
          </motion.div>
        </div>

        {/* CTA Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-full py-4 rounded-xl mb-8 flex items-center justify-center gap-2 relative z-10 bg-white/10 border border-white/20 hover:bg-white/20"
        >
          <span>Claim Starter Lifetime</span>
          <motion.div
            animate={{ x: isHovered ? 5 : 0 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            <ArrowRight className="w-5 h-5" />
          </motion.div>
        </motion.button>

        {/* Features */}
        <div className="space-y-3 relative z-10">
          <div className="text-sm text-gray-400 mb-3">Everything included:</div>
          {[
            'Unlimited basic workflows',
            '100+ pre-built templates',
            'Full setup guide + Docker scripts',
            'Community Discord support',
            'All future updates forever',
            'Self-hosted on your servers',
            'No usage limits',
            'SSL & security configs',
          ].map((feature, i) => (
            <motion.div
              key={feature}
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.4 + i * 0.05 }}
              className="flex items-start gap-3"
            >
              <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 bg-white/10">
                <Check className="w-3 h-3 text-gray-400" />
              </div>
              <span className="text-gray-300 text-sm">{feature}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

function ProLifetimeCard({ isInView }: { isInView: boolean }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.4 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="lg:-mt-4 lg:mb-4"
    >
      <motion.div
        className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-orange-500 to-pink-500 text-white px-4 py-2 rounded-full text-sm z-20"
      >
        🔥 Most Popular
      </motion.div>

      <motion.div
        whileHover={{ scale: 1.02, y: -5 }}
        className="relative h-full bg-gradient-to-br from-white/10 to-white/[0.02] border-2 border-orange-500/50 rounded-2xl p-8 backdrop-blur-sm overflow-hidden"
      >
        {/* Animated background */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-pink-500/10"
          animate={{
            opacity: isHovered ? 0.2 : 0.1,
          }}
        />

        {/* Badge */}
        <div className="flex items-center justify-between mb-6 relative z-10">
          <div className="px-3 py-1 rounded-full text-xs bg-orange-500/20 text-orange-400 border border-orange-500/30">
            👑 LIFETIME DEAL
          </div>
          <Crown className="w-8 h-8 text-orange-400" />
        </div>

        <h3 className="text-3xl mb-2 relative z-10">Pro Lifetime</h3>
        <p className="text-gray-400 mb-6 relative z-10">Unlimited everything forever</p>

        {/* Price */}
        <div className="mb-6 relative z-10">
          <div className="flex items-baseline gap-2 mb-2">
            <motion.span
              className="text-5xl bg-gradient-to-r from-orange-400 to-pink-400 bg-clip-text text-transparent"
              animate={isHovered ? { scale: 1.05 } : { scale: 1 }}
            >
              $99
            </motion.span>
            <span className="text-gray-400">forever</span>
          </div>
          <p className="text-sm text-gray-500">Never pay monthly fees again.</p>
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="mt-2 inline-block bg-green-500/20 border border-green-500/30 rounded-full px-3 py-1 text-xs text-green-400"
          >
            💎 Cheaper than 4 months of Zapier Pro
          </motion.div>
        </div>

        {/* CTA Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-full py-4 rounded-xl mb-8 flex items-center justify-center gap-2 relative z-10 bg-gradient-to-r from-orange-500 to-pink-500 text-white shadow-lg shadow-orange-500/50"
        >
          <span>Claim Pro Lifetime</span>
          <motion.div
            animate={{ x: isHovered ? 5 : 0 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            <ArrowRight className="w-5 h-5" />
          </motion.div>
        </motion.button>

        {/* Features */}
        <div className="space-y-3 relative z-10">
          <div className="text-sm text-gray-400 mb-3">Everything in Starter, plus:</div>
          {[
            '✨ Unlimited everything (workflows, executions)',
            '200+ advanced templates',
            'Custom n8n nodes & integrations',
            'Priority 1-on-1 setup help (email/Slack)',
            'Team collaboration features',
            'API extensions & webhooks',
            'White-label options',
            'Advanced analytics dashboard',
            'Early access to new features',
            'Lifetime updates & support',
          ].map((feature, i) => (
            <motion.div
              key={feature}
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.5 + i * 0.05 }}
              className="flex items-start gap-3"
            >
              <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 bg-orange-500/20">
                <Check className="w-3 h-3 text-orange-400" />
              </div>
              <span className="text-gray-300 text-sm">{feature}</span>
            </motion.div>
          ))}
        </div>

        {/* Glow effect */}
        <motion.div
          className="absolute inset-0 rounded-2xl bg-gradient-to-br from-orange-500 to-pink-500 opacity-0 blur-2xl"
          animate={{ opacity: isHovered ? 0.3 : 0 }}
          transition={{ duration: 0.3 }}
        />
      </motion.div>
    </motion.div>
  );
}

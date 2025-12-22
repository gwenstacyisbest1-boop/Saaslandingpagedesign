import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'Founder @ TechFlow',
    image: '👩‍💻',
    rating: 5,
    text: "Finally! A lifetime automation tool that doesn't bleed my wallet dry. Locked in the Pro deal immediately. Can't wait for Jan 25th launch!",
    highlight: 'Early Access Member',
  },
  {
    name: 'Marcus Johnson',
    role: 'CTO @ StartupHub',
    image: '👨‍💼',
    rating: 5,
    text: "I've been beta testing this. The setup is ridiculously simple. Docker compose and you're done. Worth every penny of the $99 lifetime.",
    highlight: 'Beta Tester',
  },
  {
    name: 'Emily Rodriguez',
    role: 'Operations Lead',
    image: '👩‍🔬',
    rating: 5,
    text: "Zapier costs us $348/year. This is $99 ONCE. The math is insane. Already recommended it to 5 other companies on the waitlist.",
    highlight: 'Waitlist Member',
  },
  {
    name: 'David Park',
    role: 'Solo Developer',
    image: '👨‍💻',
    rating: 5,
    text: "Grabbed the $12 early access to test. If the full version is half as good as the beta, this will be the best $99 I've ever spent.",
    highlight: 'Early Tester',
  },
  {
    name: 'Lisa Turner',
    role: 'Agency Owner',
    image: '👩‍🎨',
    rating: 5,
    text: "Self-hosted means I can white-label this for clients without monthly SaaS fees. Game changer for agency work. Launch day can't come soon enough!",
    highlight: 'Waitlist Priority',
  },
  {
    name: 'James Miller',
    role: 'Product Manager',
    image: '👨‍🚀',
    rating: 5,
    text: "Tested the beta workflows. They're production-ready. The custom nodes are exactly what we need. Lifetime deal is a steal at $99.",
    highlight: 'Beta Access',
  },
];

export function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-orange-950/10 to-black" />

      {/* Background decorations */}
      <motion.div
        className="absolute top-1/4 right-0 w-96 h-96 bg-gradient-to-br from-orange-500/20 to-pink-500/20 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{ duration: 8, repeat: Infinity }}
      />

      <div className="container mx-auto px-4 relative z-10">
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
              Loved by Builders
            </span>
          </motion.div>
          <h2 className="text-4xl md:text-6xl mb-6">
            Don't Just Take{' '}
            <span className="bg-gradient-to-r from-orange-400 to-pink-400 bg-clip-text text-transparent">
              Our Word
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Join 1,800+ founders and developers who are automating smarter
          </p>
        </motion.div>

        {/* Testimonials grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={testimonial.name}
              testimonial={testimonial}
              index={index}
              isInView={isInView}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-16"
        >
          <div className="inline-flex items-center gap-2">
            <div className="flex -space-x-2">
              {['👨‍💻', '👩‍💼', '👨‍🚀', '👩‍🔬'].map((emoji, i) => (
                <motion.div
                  key={i}
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : {}}
                  transition={{ delay: 1 + i * 0.1 }}
                  className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 to-pink-500 flex items-center justify-center border-2 border-black text-xl"
                >
                  {emoji}
                </motion.div>
              ))}
            </div>
            <div className="text-left ml-4">
              <div className="flex items-center gap-1 mb-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-sm text-gray-400">
                1,847 founders already signed up
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function TestimonialCard({
  testimonial,
  index,
  isInView,
}: {
  testimonial: typeof testimonials[0];
  index: number;
  isInView: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -10, transition: { type: "spring", stiffness: 400 } }}
      className="group"
    >
      <div className="relative h-full bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 rounded-2xl p-6 backdrop-blur-sm overflow-hidden">
        {/* Quote icon */}
        <motion.div
          className="absolute top-4 right-4 opacity-10 group-hover:opacity-20 transition-opacity"
          animate={{ rotate: [0, 10, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <Quote className="w-16 h-16" />
        </motion.div>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-4">
          {[...Array(testimonial.rating)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ scale: 0, rotate: -180 }}
              animate={isInView ? { scale: 1, rotate: 0 } : {}}
              transition={{ delay: index * 0.1 + i * 0.05 }}
            >
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            </motion.div>
          ))}
        </div>

        {/* Testimonial text */}
        <p className="text-gray-300 mb-4 relative z-10">"{testimonial.text}"</p>

        {/* Highlight badge */}
        <div className="inline-block bg-gradient-to-r from-orange-500/20 to-pink-500/20 border border-orange-500/30 rounded-full px-3 py-1 text-xs mb-4">
          {testimonial.highlight}
        </div>

        {/* Author */}
        <div className="flex items-center gap-3 relative z-10">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 to-pink-500 flex items-center justify-center text-xl">
            {testimonial.image}
          </div>
          <div>
            <div className="text-sm">{testimonial.name}</div>
            <div className="text-xs text-gray-500">{testimonial.role}</div>
          </div>
        </div>

        {/* Animated gradient on hover */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity"
          animate={{
            background: [
              'linear-gradient(to bottom right, rgba(249, 115, 22, 0.1), transparent)',
              'linear-gradient(to bottom right, transparent, rgba(236, 72, 153, 0.1))',
              'linear-gradient(to bottom right, rgba(249, 115, 22, 0.1), transparent)',
            ],
          }}
          transition={{ duration: 3, repeat: Infinity }}
        />
      </div>
    </motion.div>
  );
}
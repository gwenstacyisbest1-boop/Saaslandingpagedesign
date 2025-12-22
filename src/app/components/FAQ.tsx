import { motion, useInView } from 'motion/react';
import { useRef, useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    question: "When exactly does the product launch?",
    answer: "We're launching on January 25th, 2026. All early access and lifetime deal buyers will receive instant access on launch day via email with download links, setup guides, and onboarding materials."
  },
  {
    question: "What happens after I buy early access or lifetime deal?",
    answer: "You'll receive immediate confirmation and be added to our priority launch list. On Jan 25, 2026, you'll get instant access to download the platform, all templates, Docker scripts, and full documentation. Your pricing is locked in forever - even if we raise prices later."
  },
  {
    question: "Can I test the product before committing to lifetime?",
    answer: "Yes! That's exactly what the $12 Early Access is for. You get 3 months of full access starting on launch day (Jan 25, 2026), complete setup guide, and all features to test. If you love it, upgrade to lifetime anytime and we'll credit your $12."
  },
  {
    question: "What if I'm not satisfied after launch?",
    answer: "30-day money-back guarantee from launch day. If you're not happy with the platform within 30 days of Jan 25, 2026, just email us for a full refund. No questions asked. We're that confident you'll love it."
  },
  {
    question: "Why is lifetime pricing so cheap compared to Zapier/Make?",
    answer: "Because you're self-hosting. We're not paying for your server costs, executions, or bandwidth. You pay once for the software, templates, and setup - then run it on your own infrastructure. No recurring costs for us = massive savings for you."
  },
  {
    question: "Will lifetime pricing be available after launch?",
    answer: "No. Lifetime deals end when the first 200 early access spots fill up. After that, it's $15/month initially, then $19/month post-launch. This creates real urgency - once lifetime is gone, it's gone forever."
  },
  {
    question: "Do I need technical skills to set this up?",
    answer: "Not at all. We provide Docker Compose scripts that deploy with one command. Our Pro plan includes 1-on-1 setup help via email/Slack starting on launch day. Beta testers report average setup time under 5 minutes. If you can copy-paste a command, you can deploy this."
  },
  {
    question: "Can I upgrade from Starter to Pro later?",
    answer: "Yes! You can upgrade from Starter Lifetime ($49) to Pro Lifetime ($99) anytime by paying the $50 difference. But remember - lifetime pricing itself disappears after 200 spots fill. Lock in now while you can."
  },
  {
    question: "How is this different from n8n's free self-hosted version?",
    answer: "n8n is the engine - we're the complete solution. You get 200+ production-ready templates, custom nodes, Docker scripts, SSL configs, onboarding guides, and priority support. Plus team features and API extensions in Pro. It's n8n, but enterprise-ready out of the box."
  },
  {
    question: "Only 47/200 spots left - is this real or fake urgency?",
    answer: "100% real. We're limiting early access to 200 people to ensure quality onboarding when we launch Jan 25th. We're tracking this live. Once we hit 200, lifetime pricing ends immediately and we switch to monthly billing. First come, first served."
  },
];

export function FAQ() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section ref={ref} className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-purple-950/10 to-black" />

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
              Got Questions?
            </span>
          </motion.div>
          <h2 className="text-4xl md:text-6xl mb-6">
            Frequently Asked{' '}
            <span className="bg-gradient-to-r from-orange-400 to-pink-400 bg-clip-text text-transparent">
              Questions
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Everything you need to know before joining
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <FAQItem
              key={index}
              faq={faq}
              index={index}
              isOpen={openIndex === index}
              onToggle={() => setOpenIndex(openIndex === index ? null : index)}
              isInView={isInView}
            />
          ))}
        </div>

        {/* Still have questions CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="text-center mt-16"
        >
          <p className="text-gray-400 mb-4">Still have questions?</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-orange-500 to-pink-500 px-8 py-3 rounded-lg"
          >
            Email Us Directly
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}

function FAQItem({
  faq,
  index,
  isOpen,
  onToggle,
  isInView,
}: {
  faq: typeof faqs[0];
  index: number;
  isOpen: boolean;
  onToggle: () => void;
  isInView: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.05 }}
      className="group"
    >
      <motion.button
        onClick={onToggle}
        className="w-full bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 rounded-xl p-6 text-left hover:border-orange-500/30 transition-all"
        whileHover={{ x: 5 }}
      >
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-lg pr-8">{faq.question}</h3>
          <motion.div
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-br from-orange-500 to-pink-500 flex items-center justify-center"
          >
            {isOpen ? (
              <Minus className="w-4 h-4 text-white" />
            ) : (
              <Plus className="w-4 h-4 text-white" />
            )}
          </motion.div>
        </div>

        <motion.div
          initial={false}
          animate={{
            height: isOpen ? 'auto' : 0,
            opacity: isOpen ? 1 : 0,
            marginTop: isOpen ? 16 : 0,
          }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          className="overflow-hidden"
        >
          <p className="text-gray-400 leading-relaxed">{faq.answer}</p>
        </motion.div>
      </motion.button>
    </motion.div>
  );
}
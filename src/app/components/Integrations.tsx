import { motion, useInView } from 'motion/react';
import { useRef } from 'react';

const integrations = [
  { name: 'Slack', color: '#E01E5A' },
  { name: 'Gmail', color: '#EA4335' },
  { name: 'Stripe', color: '#635BFF' },
  { name: 'Notion', color: '#000000' },
  { name: 'Airtable', color: '#FCB400' },
  { name: 'Shopify', color: '#96BF48' },
  { name: 'Discord', color: '#5865F2' },
  { name: 'GitHub', color: '#181717' },
  { name: 'Google Sheets', color: '#34A853' },
  { name: 'Trello', color: '#0052CC' },
  { name: 'HubSpot', color: '#FF7A59' },
  { name: 'Salesforce', color: '#00A1E0' },
  { name: 'Dropbox', color: '#0061FF' },
  { name: 'Mailchimp', color: '#FFE01B' },
  { name: 'Zoom', color: '#2D8CFF' },
  { name: 'Asana', color: '#F06A6A' },
  { name: 'Twitter', color: '#1DA1F2' },
  { name: 'LinkedIn', color: '#0A66C2' },
  { name: 'Facebook', color: '#1877F2' },
  { name: 'Instagram', color: '#E4405F' },
];

export function Integrations() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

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
              500+ Integrations
            </span>
          </motion.div>
          <h2 className="text-4xl md:text-6xl mb-6">
            Connect{' '}
            <span className="bg-gradient-to-r from-orange-400 to-pink-400 bg-clip-text text-transparent">
              Everything
            </span>
            <br />
            You Already Use
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Works with all your favorite tools. No custom coding required.
          </p>
        </motion.div>

        {/* Integration grid with infinite scroll effect */}
        <div className="relative h-[400px] overflow-hidden">
          {/* Gradient overlays */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-black to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-black to-transparent z-10" />

          {/* Row 1 - Moving right */}
          <motion.div
            animate={{ x: [0, -1000] }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="flex gap-6 mb-6"
          >
            {[...integrations, ...integrations].map((integration, i) => (
              <IntegrationCard key={`row1-${i}`} integration={integration} />
            ))}
          </motion.div>

          {/* Row 2 - Moving left */}
          <motion.div
            animate={{ x: [-1000, 0] }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="flex gap-6 mb-6"
          >
            {[...integrations.slice(10), ...integrations.slice(10)].map((integration, i) => (
              <IntegrationCard key={`row2-${i}`} integration={integration} />
            ))}
          </motion.div>

          {/* Row 3 - Moving right slower */}
          <motion.div
            animate={{ x: [0, -1000] }}
            transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
            className="flex gap-6"
          >
            {[...integrations.slice(5), ...integrations.slice(5)].map((integration, i) => (
              <IntegrationCard key={`row3-${i}`} integration={integration} />
            ))}
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto"
        >
          {[
            { value: '500+', label: 'Integrations' },
            { value: '200+', label: 'Templates' },
            { value: '100%', label: 'Self-Hosted' },
            { value: '∞', label: 'Workflows' },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.6 + i * 0.1 }}
              className="text-center"
            >
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, delay: i * 0.2, repeat: Infinity }}
                className="text-4xl md:text-5xl bg-gradient-to-r from-orange-400 to-pink-400 bg-clip-text text-transparent mb-2"
              >
                {stat.value}
              </motion.div>
              <div className="text-gray-400">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function IntegrationCard({ integration }: { integration: typeof integrations[0] }) {
  return (
    <motion.div
      whileHover={{ scale: 1.1, y: -5 }}
      className="flex-shrink-0 w-40 h-32 bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 rounded-xl flex items-center justify-center backdrop-blur-sm group cursor-pointer"
    >
      <div className="text-center">
        <motion.div
          className="w-12 h-12 rounded-lg mx-auto mb-3"
          style={{ backgroundColor: integration.color }}
          animate={{ rotate: [0, 5, 0, -5, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
        <div className="text-sm">{integration.name}</div>
      </div>

      {/* Glow on hover */}
      <motion.div
        className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity blur-xl"
        style={{ backgroundColor: integration.color + '30' }}
      />
    </motion.div>
  );
}

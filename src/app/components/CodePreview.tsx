import { motion, useInView } from 'motion/react';
import { useRef, useState } from 'react';
import { Play, Copy, CheckCircle2 } from 'lucide-react';

const codeSnippet = `// Deploy with one command
docker-compose up -d

// Or use our CLI
npx autoflow init
npx autoflow deploy

// Your automation is now live! 🚀`;

export function CodePreview() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(codeSnippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section ref={ref} className="relative py-32 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-orange-950/10 to-black" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left side - Text content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6 }}
                className="inline-block mb-4"
              >
                <span className="bg-gradient-to-r from-orange-500/20 to-pink-500/20 border border-orange-500/30 rounded-full px-4 py-2 text-sm">
                  Developer Friendly
                </span>
              </motion.div>

              <h2 className="text-4xl md:text-5xl mb-6">
                Deploy in{' '}
                <span className="bg-gradient-to-r from-orange-400 to-pink-400 bg-clip-text text-transparent">
                  Seconds
                </span>
                , Not Hours
              </h2>

              <p className="text-xl text-gray-400 mb-8">
                No complex configurations. No dependency hell. Just simple, battle-tested scripts that work.
                <span className="block mt-2 text-orange-400">
                  Here's what you'll run on January 25th, 2026:
                </span>
              </p>

              <div className="space-y-4">
                {[
                  'Docker Compose files included',
                  'CLI tool for quick deployment',
                  'Environment variable templates',
                  'Auto-SSL configuration',
                  'Database setup scripts',
                ].map((feature, i) => (
                  <motion.div
                    key={feature}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.4 + i * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center flex-shrink-0">
                      <CheckCircle2 className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-gray-300">{feature}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right side - Code preview */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="relative bg-gradient-to-br from-gray-900 to-black border border-white/10 rounded-2xl overflow-hidden shadow-2xl"
              >
                {/* Terminal header */}
                <div className="bg-gray-800/50 px-4 py-3 flex items-center gap-2 border-b border-white/10">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                  <span className="text-sm text-gray-400 ml-4">deployment.sh</span>
                  
                  <div className="ml-auto flex gap-2">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={handleCopy}
                      className="p-2 hover:bg-white/10 rounded transition-colors"
                    >
                      {copied ? (
                        <CheckCircle2 className="w-4 h-4 text-green-400" />
                      ) : (
                        <Copy className="w-4 h-4 text-gray-400" />
                      )}
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="p-2 hover:bg-white/10 rounded transition-colors"
                    >
                      <Play className="w-4 h-4 text-gray-400" />
                    </motion.button>
                  </div>
                </div>

                {/* Code content */}
                <div className="p-6 font-mono text-sm">
                  <pre className="text-gray-300">
                    {codeSnippet.split('\n').map((line, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: 0.5 + i * 0.1 }}
                        className="mb-2"
                      >
                        <span className="text-gray-600 mr-4">{i + 1}</span>
                        <span className={line.startsWith('//') ? 'text-gray-500' : 'text-green-400'}>
                          {line}
                        </span>
                      </motion.div>
                    ))}
                  </pre>
                </div>

                {/* Terminal cursor */}
                <motion.div
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="absolute bottom-6 left-6 w-2 h-5 bg-green-400"
                />

                {/* Glow effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-orange-500/10 via-transparent to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                  animate={{
                    background: [
                      'radial-gradient(circle at 0% 0%, rgba(249, 115, 22, 0.1) 0%, transparent 50%)',
                      'radial-gradient(circle at 100% 100%, rgba(236, 72, 153, 0.1) 0%, transparent 50%)',
                      'radial-gradient(circle at 0% 0%, rgba(249, 115, 22, 0.1) 0%, transparent 50%)',
                    ],
                  }}
                  transition={{ duration: 5, repeat: Infinity }}
                />
              </motion.div>

              {/* Floating stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 1 }}
                className="absolute -bottom-6 -right-6 bg-gradient-to-br from-orange-500 to-pink-500 rounded-xl p-4 shadow-xl"
              >
                <div className="text-center">
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="text-3xl mb-1"
                  >
                    3:47
                  </motion.div>
                  <div className="text-sm opacity-90">Avg. Deploy Time</div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
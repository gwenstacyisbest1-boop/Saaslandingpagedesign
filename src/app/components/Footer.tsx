import { motion } from 'motion/react';
import { Twitter, Github, Linkedin, Mail, Heart } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative py-20 border-t border-white/10">
      <div className="absolute inset-0 bg-gradient-to-b from-black to-purple-950/20" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="text-2xl mb-4 bg-gradient-to-r from-orange-400 to-pink-400 bg-clip-text text-transparent"
            >
              AutoFlow
            </motion.div>
            <p className="text-gray-400 text-sm mb-4">
              Automate everything without the enterprise price tag. Own your workflows forever.
            </p>
            <div className="flex gap-3">
              {[
                { icon: Twitter, href: '#' },
                { icon: Github, href: '#' },
                { icon: Linkedin, href: '#' },
                { icon: Mail, href: '#' },
              ].map((social, i) => (
                <motion.a
                  key={i}
                  whileHover={{ scale: 1.2, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  href={social.href}
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-gradient-to-br hover:from-orange-500 hover:to-pink-500 hover:border-transparent transition-all"
                >
                  <social.icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Product */}
          <div>
            <h4 className="mb-4">Product</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              {['Features', 'Pricing', 'Templates', 'Integrations', 'Documentation', 'Changelog'].map(
                (item) => (
                  <li key={item}>
                    <motion.a
                      whileHover={{ x: 5 }}
                      href="#"
                      className="hover:text-white transition-colors"
                    >
                      {item}
                    </motion.a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="mb-4">Company</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              {['About', 'Blog', 'Careers', 'Press Kit', 'Contact', 'Partners'].map((item) => (
                <li key={item}>
                  <motion.a
                    whileHover={{ x: 5 }}
                    href="#"
                    className="hover:text-white transition-colors"
                  >
                    {item}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="mb-4">Legal</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              {['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'GDPR', 'Licenses', 'Security'].map(
                (item) => (
                  <li key={item}>
                    <motion.a
                      whileHover={{ x: 5 }}
                      href="#"
                      className="hover:text-white transition-colors"
                    >
                      {item}
                    </motion.a>
                  </li>
                )
              )}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-400">
            © {currentYear} AutoFlow. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <span>Made with</span>
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              <Heart className="w-4 h-4 fill-red-500 text-red-500" />
            </motion.div>
            <span>for developers and founders</span>
          </div>
        </div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 flex flex-wrap items-center justify-center gap-8 opacity-50"
        >
          {['🔒 SSL Encrypted', '💳 Secure Payments', '🛡️ GDPR Compliant', '⚡ 99.9% Uptime'].map(
            (badge) => (
              <div key={badge} className="text-sm text-gray-500">
                {badge}
              </div>
            )
          )}
        </motion.div>
      </div>
    </footer>
  );
}

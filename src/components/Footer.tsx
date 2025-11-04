import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative bg-black border-t border-purple-500/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* About */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              ADHYAAY 2026
            </h3>
            <p className="text-gray-400 mb-4">
              Annual Technical Festival of Government College of Engineering Nagpur. 
              Where innovation meets imagination.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 rounded-full bg-purple-900/30 hover:bg-purple-900/50 text-purple-400 hover:text-purple-300 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="p-2 rounded-full bg-purple-900/30 hover:bg-purple-900/50 text-purple-400 hover:text-purple-300 transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="p-2 rounded-full bg-purple-900/30 hover:bg-purple-900/50 text-purple-400 hover:text-purple-300 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="p-2 rounded-full bg-purple-900/30 hover:bg-purple-900/50 text-purple-400 hover:text-purple-300 transition-colors">
                <Linkedin size={20} />
              </a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="mb-4 text-white">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="#hero" className="hover:text-purple-400 transition-colors">Home</a>
              </li>
              <li>
                <a href="#events" className="hover:text-purple-400 transition-colors">Events</a>
              </li>
              <li>
                <a href="#about-college" className="hover:text-purple-400 transition-colors">About GCOEC</a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400 transition-colors">Register</a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400 transition-colors">Sponsors</a>
              </li>
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="mb-4 text-white">Contact Us</h4>
            <ul className="space-y-3 text-gray-400">
              <li className="flex items-start">
                <MapPin size={20} className="mr-2 text-purple-400 flex-shrink-0 mt-1" />
                <span>Government College of Engineering, Nagpur, Maharashtra 440001</span>
              </li>
              <li className="flex items-center">
                <Mail size={20} className="mr-2 text-purple-400 flex-shrink-0" />
                <a href="mailto:adhyaay2026@gcoec.ac.in" className="hover:text-purple-400 transition-colors">
                  adhyaay2026@gcoec.ac.in
                </a>
              </li>
              <li className="flex items-center">
                <Phone size={20} className="mr-2 text-purple-400 flex-shrink-0" />
                <a href="tel:+917121234567" className="hover:text-purple-400 transition-colors">
                  +91 712 123 4567
                </a>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-purple-500/20 text-center text-gray-400">
          <p>© 2026 Adhyaay - GCOEC Nagpur. All rights reserved.</p>
          <p className="mt-2">Crafted with ❤️ by the Adhyaay Team</p>
        </div>
      </div>

      {/* Animated Background Elements */}
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl -z-10" />
      <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl -z-10" />
    </footer>
  );
}

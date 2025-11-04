import { motion } from 'motion/react';
import { Trophy, Users, Rocket, Star } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const stats = [
  { icon: Users, value: '2000+', label: 'Participants' },
  { icon: Trophy, value: '₹5L+', label: 'Prize Pool' },
  { icon: Rocket, value: '7', label: 'Events' },
  { icon: Star, value: '50+', label: 'Workshops' },
];

export default function AboutFest() {
  return (
    <section className="relative py-20 bg-gradient-to-b from-black via-purple-950/20 to-black overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1602981256888-244edc1f444f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3NtaWMlMjBuZWJ1bGElMjBwdXJwbGV8ZW58MXx8fHwxNzYyMTU1OTMwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Cosmic Background"
          className="w-full h-full object-cover opacity-20"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="mb-4 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
            About Adhyaay 2026
          </h2>
          <p className="text-gray-300 max-w-3xl mx-auto">
            Adhyaay, the annual technical festival of Government College of Engineering Nagpur, returns with its most ambitious edition yet. 
            This year's theme, "Galaxy Technology," celebrates the infinite possibilities that emerge when innovation meets imagination.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center p-6 rounded-xl bg-gradient-to-br from-purple-900/30 to-blue-900/30 border border-purple-500/30 backdrop-blur-sm"
            >
              <div className="inline-flex p-3 rounded-lg bg-gradient-to-br from-purple-600 to-blue-600 mb-4">
                <stat.icon className="text-white" size={24} />
              </div>
              <div className="mb-2 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                {stat.value}
              </div>
              <div className="text-gray-400">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Description Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-8 rounded-2xl bg-gradient-to-br from-purple-900/20 to-transparent border border-purple-500/30 backdrop-blur-sm"
          >
            <h3 className="mb-4 text-purple-300">Our Vision</h3>
            <p className="text-gray-300">
              To create a platform where students can explore, innovate, and showcase their technical skills. 
              Adhyaay aims to bridge the gap between academic knowledge and real-world applications, 
              fostering a culture of innovation and excellence.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-8 rounded-2xl bg-gradient-to-br from-blue-900/20 to-transparent border border-blue-500/30 backdrop-blur-sm"
          >
            <h3 className="mb-4 text-blue-300">What to Expect</h3>
            <p className="text-gray-300">
              Three days of non-stop technical excitement featuring competitive programming, robotics battles, 
              hackathons, workshops by industry experts, tech talks, and countless opportunities to network 
              with peers and professionals from across the nation.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

import { Code, Cpu, Terminal, Brain, Globe, Zap, Presentation } from 'lucide-react';
import EventCard from './EventCard';
import { motion } from 'motion/react';

const events = [
  {
    id: 'hacknova',
    title: 'HackNova',
    description: '24-hour hackathon where brilliant minds collaborate to build innovative solutions. Transform your ideas into reality and compete for amazing prizes.',
    icon: Code,
    image: 'https://images.unsplash.com/photo-1565229284535-2cbbe3049123?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2RpbmclMjBwcm9ncmFtbWluZ3xlbnwxfHx8fDE3NjIyMzQ3MTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    gradient: 'from-purple-600 to-pink-600',
  },
  {
    id: 'robowars',
    title: 'RoboWars',
    description: 'Battle of machines! Design, build, and program robots to compete in intense arena battles. May the best bot win.',
    icon: Cpu,
    image: 'https://images.unsplash.com/photo-1612338762643-298feee70520?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb2JvdGljcyUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzYyMTY3OTc3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    gradient: 'from-blue-600 to-cyan-600',
  },
  {
    id: 'codecosmos',
    title: 'CodeCosmos',
    description: 'Competitive programming at its finest. Solve complex algorithms and data structure problems in this cosmic coding challenge.',
    icon: Terminal,
    image: 'https://images.unsplash.com/photo-1565229284535-2cbbe3049123?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2RpbmclMjBwcm9ncmFtbWluZ3xlbnwxfHx8fDE3NjIyMzQ3MTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    gradient: 'from-indigo-600 to-purple-600',
  },
  {
    id: 'ai-odyssey',
    title: 'AI Odyssey',
    description: 'Dive deep into Artificial Intelligence and Machine Learning. Workshops, competitions, and hands-on sessions with industry experts.',
    icon: Brain,
    image: 'https://images.unsplash.com/photo-1697577418970-95d99b5a55cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpZmljaWFsJTIwaW50ZWxsaWdlbmNlfGVufDF8fHx8MTc2MjE4MDM4MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    gradient: 'from-pink-600 to-rose-600',
  },
  {
    id: 'webgalaxy',
    title: 'WebGalaxy',
    description: 'Showcase your web development skills. Build stunning, responsive websites and web applications using cutting-edge technologies.',
    icon: Globe,
    image: 'https://images.unsplash.com/photo-1565229284535-2cbbe3049123?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2RpbmclMjBwcm9ncmFtbWluZ3xlbnwxfHx8fDE3NjIyMzQ3MTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    gradient: 'from-cyan-600 to-blue-600',
  },
  {
    id: 'circuitsphere',
    title: 'CircuitSphere',
    description: 'Electronics and circuit design competition. From basic circuits to complex embedded systems, showcase your hardware expertise.',
    icon: Zap,
    image: 'https://images.unsplash.com/photo-1640552421447-1808735878e1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwY2lyY3VpdCUyMGJvYXJkfGVufDF8fHx8MTc2MjI0Mjc3N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    gradient: 'from-yellow-600 to-orange-600',
  },
  {
    id: 'techtalks',
    title: 'TechTalks',
    description: 'Inspiring talks and panel discussions with industry leaders, innovators, and tech visionaries shaping the future.',
    icon: Presentation,
    image: 'https://images.unsplash.com/photo-1565229284535-2cbbe3049123?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2RpbmclMjBwcm9ncmFtbWluZ3xlbnwxfHx8fDE3NjIyMzQ3MTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    gradient: 'from-emerald-600 to-green-600',
  },
];

export default function Events() {
  return (
    <section id="events" className="relative py-20 bg-black">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, rgb(139, 92, 246) 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Featured Events
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Seven stellar events designed to challenge, inspire, and showcase your technical prowess
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((event, index) => (
            <EventCard key={event.id} {...event} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

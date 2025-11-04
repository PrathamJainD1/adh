import { motion } from 'motion/react';
import { Award, BookOpen, GraduationCap, Building2 } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const highlights = [
  {
    icon: GraduationCap,
    title: 'Academic Excellence',
    description: 'Growing engineering institution in Maharashtra committed to quality education',
  },
  {
    icon: Award,
    title: 'Quality Education',
    description: 'Dedicated to providing outstanding education and modern infrastructure',
  },
  {
    icon: BookOpen,
    title: 'Research & Innovation',
    description: 'State-of-the-art labs and research facilities fostering innovation',
  },
  {
    icon: Building2,
    title: 'Industry Connect',
    description: 'Strong industry partnerships and excellent placement records',
  },
];

export default function AboutCollege() {
  return (
    <section id="about-college" className="relative py-20 bg-black">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(to right, rgb(139, 92, 246) 1px, transparent 1px), linear-gradient(to bottom, rgb(139, 92, 246) 1px, transparent 1px)',
          backgroundSize: '50px 50px'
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
            Government College of Engineering Nagpur
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Shaping Engineers, Building Futures
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative rounded-2xl overflow-hidden"
          >
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1702549956329-0888cfa45092?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbmdpbmVlcmluZyUyMGNvbGxlZ2UlMjBidWlsZGluZ3xlbnwxfHx8fDE3NjIyNjUwMDZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="GCOE Nagpur"
              className="w-full h-96 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="mb-4 text-purple-300">About GCOEC</h3>
            <p className="text-gray-300 mb-6">
              Established in 2016, Government College of Engineering, Nagpur (GCOEC) is a rapidly growing 
              engineering institution in Maharashtra. Located in the heart of India, GCOEC is committed to 
              providing quality technical education and fostering innovation among the next generation of engineers.
            </p>
            <p className="text-gray-300 mb-6">
              The college offers undergraduate and postgraduate programs in various engineering disciplines, 
              supported by highly qualified faculty and modern infrastructure. With a strong emphasis on 
              research, innovation, and industry collaboration, GCOEC prepares students to be future-ready engineers.
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="px-4 py-2 rounded-full bg-purple-900/30 border border-purple-500/30 text-purple-300">
                Est. 2016
              </div>
              <div className="px-4 py-2 rounded-full bg-blue-900/30 border border-blue-500/30 text-blue-300">
                AICTE Approved
              </div>
              <div className="px-4 py-2 rounded-full bg-pink-900/30 border border-pink-500/30 text-pink-300">
                NBA Accredited
              </div>
            </div>
          </motion.div>
        </div>

        {/* Highlights Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((highlight, index) => (
            <motion.div
              key={highlight.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-6 rounded-xl bg-gradient-to-br from-purple-900/20 to-blue-900/20 border border-purple-500/30 backdrop-blur-sm hover:border-purple-500/60 transition-all"
            >
              <div className="inline-flex p-3 rounded-lg bg-gradient-to-br from-purple-600 to-blue-600 mb-4">
                <highlight.icon className="text-white" size={24} />
              </div>
              <h4 className="mb-2 text-white">{highlight.title}</h4>
              <p className="text-gray-400">{highlight.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

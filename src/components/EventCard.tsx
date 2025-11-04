import { motion } from 'motion/react';
import { LucideIcon } from 'lucide-react';

interface EventCardProps {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  image: string;
  gradient: string;
  index: number;
}

export default function EventCard({ id, title, description, icon: Icon, image, gradient, index }: EventCardProps) {
  return (
    <motion.div
      id={id}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-900 to-black border border-purple-500/30 hover:border-purple-500/60 transition-all duration-300"
    >
      {/* Background Image */}
      <div className="absolute inset-0 opacity-30 group-hover:opacity-40 transition-opacity">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
        />
        <div className={`absolute inset-0 bg-gradient-to-br ${gradient} mix-blend-overlay`} />
      </div>

      {/* Content */}
      <div className="relative p-8 h-full flex flex-col">
        <div className={`inline-flex w-16 h-16 rounded-xl bg-gradient-to-br ${gradient} items-center justify-center mb-4 shadow-lg`}>
          <Icon className="text-white" size={32} />
        </div>

        <h3 className="mb-3 text-white">{title}</h3>
        <p className="text-gray-300 flex-grow">{description}</p>

        <motion.div
          className="mt-6 flex items-center text-purple-400 group-hover:text-purple-300 transition-colors"
          whileHover={{ x: 5 }}
        >
          <span>Learn More</span>
          <svg
            className="ml-2 w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </motion.div>
      </div>

      {/* Hover Glow Effect */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity">
        <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-10 blur-xl`} />
      </div>
    </motion.div>
  );
}

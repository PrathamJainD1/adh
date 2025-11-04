import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion } from 'motion/react';

const events = [
  { id: 'hacknova', name: 'HackNova' },
  { id: 'robowars', name: 'RoboWars' },
  { id: 'codecosmos', name: 'CodeCosmos' },
  { id: 'ai-odyssey', name: 'AI Odyssey' },
  { id: 'webgalaxy', name: 'WebGalaxy' },
  { id: 'circuitsphere', name: 'CircuitSphere' },
  { id: 'techtalks', name: 'TechTalks' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-purple-500/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center cursor-pointer"
            onClick={() => scrollToSection('hero')}
          >
            <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-blue-500 bg-clip-text text-transparent">
              ADHYAAY 2026
            </span>
          </motion.div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-1">
            {events.map((event, index) => (
              <motion.button
                key={event.id}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => scrollToSection(event.id)}
                className="px-3 py-2 rounded-md hover:bg-purple-500/20 transition-colors text-gray-200"
              >
                {event.name}
              </motion.button>
            ))}
            <motion.button
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: events.length * 0.05 }}
              onClick={() => scrollToSection('about-college')}
              className="ml-4 px-4 py-2 rounded-md bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 transition-all text-white"
            >
              About GCOEN
            </motion.button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-200 hover:text-white"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden bg-black/95 border-t border-purple-500/30"
        >
          <div className="px-2 pt-2 pb-3 space-y-1">
            {events.map((event) => (
              <button
                key={event.id}
                onClick={() => scrollToSection(event.id)}
                className="block w-full text-left px-3 py-2 rounded-md hover:bg-purple-500/20 transition-colors text-gray-200"
              >
                {event.name}
              </button>
            ))}
            <button
              onClick={() => scrollToSection('about-college')}
              className="block w-full text-left px-3 py-2 rounded-md bg-gradient-to-r from-purple-600 to-blue-600 text-white"
            >
              About GCOEN
            </button>
          </div>
        </motion.div>
      )}
    </nav>
  );
}

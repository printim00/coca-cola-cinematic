'use client';

import React from 'react';
import { motion } from 'framer-motion';

export const Navigation: React.FC = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const navItems = ['About', 'Features', 'Gallery', 'Timeline', 'Contact'];

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="fixed top-0 w-full z-40 backdrop-blur-md bg-dark-950/30 border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <div className="flex items-center">
          <div className="w-10 h-10 bg-gradient-to-br from-coca-primary to-neon-cyan rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">C</span>
          </div>
          <span className="ml-3 text-white font-bold text-xl tracking-tighter">
            COCA-COLA
          </span>
        </div>

        <div className="hidden md:flex gap-8">
          {navItems.map((item, i) => (
            <motion.a
              key={i}
              href={`#${item.toLowerCase()}`}
              whileHover={{ color: '#DC143C' }}
              className="text-white/70 hover:text-coca-primary transition-colors text-sm font-medium"
            >
              {item}
            </motion.a>
          ))}
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden flex flex-col gap-1.5"
        >
          <motion.span
            animate={isOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
            className="w-6 h-0.5 bg-white"
          />
          <motion.span
            animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
            className="w-6 h-0.5 bg-white"
          />
          <motion.span
            animate={isOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
            className="w-6 h-0.5 bg-white"
          />
        </button>
      </div>

      <motion.div
        initial={{ opacity: 0, height: 0 }}
        animate={isOpen ? { opacity: 1, height: 'auto' } : { opacity: 0, height: 0 }}
        className="md:hidden overflow-hidden border-t border-white/10"
      >
        <div className="px-4 py-4 flex flex-col gap-4">
          {navItems.map((item, i) => (
            <a key={i} href={`#${item.toLowerCase()}`} className="text-white/70 text-sm">
              {item}
            </a>
          ))}
        </div>
      </motion.div>
    </motion.nav>
  );
};

import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../ThemeContext';
import { FaPhoneAlt, FaEnvelope, FaLinkedin, FaGithub } from 'react-icons/fa';

const Footer = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  // Animation variants for staggered entrance
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        duration: 0.8,
        ease: 'easeOut',
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  const socialVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: 'easeOut' } },
  };

  return (
    <footer
      className={`relative overflow-hidden px-6 py-16 sm:px-8 lg:px-12 transition-colors duration-500 ${isDark ? 'bg-black text-white' : 'bg-slate-50 text-slate-950'}`}
    >
      {/* Subtle animated background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,_rgba(248,113,113,0.08),_transparent_50%)]" />
      <div className="absolute right-0 bottom-0 h-64 w-64 rounded-full bg-red-500/5 blur-3xl" />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={containerVariants}
        className="relative mx-auto max-w-7xl"
      >
        <div className="grid gap-8 lg:grid-cols-3 lg:gap-12">
          {/* Column 1: Name and Tagline */}
          <motion.div variants={itemVariants} className="text-center lg:text-left">
            <h3 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-slate-950'}`}>Ali Gohar</h3>
            <p className={`mt-2 text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Frontend Developer | React & Vue</p>
          </motion.div>

          {/* Column 2: Contact Info */}
          <motion.div variants={itemVariants} className="text-center flex gap-10 lg:text-left">
            <h4 className={`mb-4 text-lg font-semibold ${isDark ? 'text-white' : 'text-slate-950'}`}>Contact Info</h4>
            <div className="space-y-3">
              <a
                href="tel:03489696304"
                className={`group inline-flex items-center gap-3 transition duration-300 ${isDark ? 'text-slate-300 hover:text-red-500' : 'text-slate-700 hover:text-red-600'}`}
              >
                <FaPhoneAlt className="h-5 w-5 text-red-500 transition duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_10px_rgba(248,113,113,0.5)]" />
                <span className="relative">
                  03489696304
                  <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-red-500 transition-all duration-300 group-hover:w-full"></span>
                </span>
              </a>
              <a
                href="mailto:gohar007a@gmail.com"
                className={`group inline-flex items-center gap-4 transition duration-300 ${isDark ? 'text-slate-300 hover:text-red-500' : 'text-slate-700 hover:text-red-600'}`}
              >
                <FaEnvelope className="h-5 w-5 text-red-500 transition duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_10px_rgba(248,113,113,0.5)]" />
                <span className="relative">
                  gohar007a@gmail.com
                  <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-red-500 transition-all duration-300 group-hover:w-full"></span>
                </span>
              </a>
            </div>
          </motion.div>

          {/* Column 3: Social Links */}
          <motion.div variants={itemVariants} className="text-center lg:text-left">
            <h4 className={`mb-4 text-lg font-semibold ${isDark ? 'text-white' : 'text-slate-950'}`}>Follow Me</h4>
            <div className="flex justify-center gap-4 lg:justify-start">
              <motion.a
                href="https://linkedin.com/in/gohar007"
                target="_blank"
                rel="noreferrer"
                variants={socialVariants}
                whileHover={{ scale: 1.1 }}
                className={`flex h-12 w-12 items-center justify-center rounded-full border transition duration-300 hover:shadow-[0_0_20px_rgba(248,113,113,0.3)] ${isDark ? 'border border-red-500/20 bg-slate-950/90 text-red-500 hover:border-red-500 hover:bg-red-500/10' : 'border border-slate-300/40 bg-white/90 text-red-500 hover:border-red-500 hover:bg-red-500/10'}`}
              >
                <FaLinkedin className="h-6 w-6" />
              </motion.a>
              <motion.a
                href="https://github.com/aligohar007"
                target="_blank"
                rel="noreferrer"
                variants={socialVariants}
                whileHover={{ scale: 1.1 }}
                className={`flex h-12 w-12 items-center justify-center rounded-full border transition duration-300 hover:shadow-[0_0_20px_rgba(248,113,113,0.3)] ${isDark ? 'border border-red-500/20 bg-slate-950/90 text-red-500 hover:border-red-500 hover:bg-red-500/10' : 'border border-slate-300/40 bg-white/90 text-red-500 hover:border-red-500 hover:bg-red-500/10'}`}
              >
                <FaGithub className="h-6 w-6" />
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* Copyright */}
        <motion.div
          variants={itemVariants}
          className={`mt-12 border-t pt-8 text-center ${isDark ? 'border-white/10' : 'border-slate-200/40'}`}
        >
          <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>© 2026 Ali Gohar. All Rights Reserved.</p>
        </motion.div>
      </motion.div>
    </footer>
  );
};

export default Footer;
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useTheme } from '../ThemeContext';

const Hero = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [typedTitle, setTypedTitle] = useState('');
  const fullTitle = 'Frontend Developer | React & Vue Specialist';

  useEffect(() => {
    if (typedTitle.length === fullTitle.length) return;

    const timeout = setTimeout(() => {
      setTypedTitle(fullTitle.slice(0, typedTitle.length + 1));
    }, 45);

    return () => clearTimeout(timeout);
  }, [typedTitle]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.18,
      },
    },
  };

  const fadeSlideLeft = {
    hidden: { opacity: 0, x: -36 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.9, ease: 'easeOut' },
    },
  };

  const fadeSlideRight = {
    hidden: { opacity: 0, x: 36 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 1, ease: 'easeOut' },
    },
  };

  const fadeIn = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  return (
    <section
      id="home"
      className={`relative min-h-screen overflow-hidden transition-colors duration-500 ${isDark ? 'bg-black text-white' : 'bg-slate-50 text-slate-950'}`}
    >
      <div className={`absolute inset-0 ${isDark ? 'bg-black/95' : 'bg-slate-100/90'}`} />
      <div className="absolute left-1/2 top-24 h-[360px] w-[360px] -translate-x-1/2 rounded-full bg-red-500/15 blur-3xl animate-hero-background" />
      <div className="absolute -top-16 right-12 h-60 w-60 rounded-full bg-red-500/10 blur-3xl" />
      <div className="absolute bottom-8 left-10 h-48 w-48 rounded-full bg-white/5 blur-3xl" />

      <div className="relative mx-auto flex min-h-screen max-w-3xl flex-col items-center justify-center px-6 py-16 text-center md:px-8">
        <motion.div
          className="z-10 w-full"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          <motion.div
            variants={fadeIn}
            className={`${isDark ? 'bg-black/50 border border-red-500/20 text-red-200' : 'bg-white/10 border border-red-500/20 text-black'} mx-auto mb-5 inline-flex items-center rounded-full px-4 py-2 text-sm shadow-sm shadow-red-600/20 backdrop-blur-xl`}
          >
            Premium frontend portfolio experience
          </motion.div>

          <motion.h1
            variants={fadeSlideLeft}
            className={`mx-auto max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl ${isDark ? 'text-white' : 'text-slate-950'}`}
          >
            Hi, I&apos;m <span className="text-red-500">Gohar</span>
          </motion.h1>

          <motion.p variants={fadeSlideLeft} className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-red-200 sm:text-xl">
            <span className={`font-semibold ${isDark ? 'text-white' : 'text-slate-950'}`}>{typedTitle}</span>
            <span className="cursor-blink text-red-400" />
          </motion.p>

          <motion.p variants={fadeIn} className={`mx-auto mt-6 max-w-2xl text-base leading-8 sm:text-lg ${isDark ? 'text-slate-400' : 'text-slate-700'}`}>
            I build polished, interactive web experiences with React, Tailwind CSS, and elegant motion. My goal is to deliver product-grade UI with premium polish and fast performance.
          </motion.p>

          <motion.div variants={fadeIn} className="mx-auto mt-10 flex w-full max-w-xl flex-col gap-4 sm:flex-row sm:justify-center">
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.04, boxShadow: '0 0 28px rgba(248,113,113,0.35)' }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex w-full items-center justify-center rounded-full bg-red-600 px-6 py-3 text-sm font-semibold text-white transition duration-300 hover:bg-red-500 sm:w-auto"
            >
              View Projects
            </motion.a>
            <motion.a
              href="/Ali-Dev-CV.pdf"
              target="_blank"
              rel="noreferrer"
              download
              whileHover={{ scale: 1.04, boxShadow: '0 0 28px rgba(248,113,113,0.24)' }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex w-full items-center justify-center rounded-full border border-red-500/30 bg-transparent px-6 py-3 text-sm font-semibold text-red-200 transition duration-300 hover:border-red-400/50 hover:bg-red-500/10 sm:w-auto"
            >
              Download CV
            </motion.a>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-2  left-1/2 z-20 lg:bottom-10 flex -translate-x-1/2 flex-col items-center gap-3"
      >
        <span className="text-xs uppercase tracking-[0.35em] text-slate-400">Scroll</span>
        <div className={`flex h-12 w-7 items-start justify-center rounded-full border
           ${isDark ?  "border-white/20 " : "border-red-500"}
           p-1`}>
          <motion.span
            className="block h-3 w-3 rounded-full bg-red-500"
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
          
      </motion.div>
    
    </section>
  );
};

export default Hero;



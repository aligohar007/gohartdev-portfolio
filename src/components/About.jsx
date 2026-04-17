import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useTheme } from '../ThemeContext';
// import {myimage} from '/public/gohar-img.png'


const About = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const section = document.getElementById('about');
      if (section) {
        const rect = section.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.8) {
          setIsVisible(true);
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check on mount
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        duration: 0.6,
      },
    },
  };

  const slideLeft = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  const slideRight = {
    hidden: { opacity: 0, x: 50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  const skillVariants = {
    hidden: { width: 0 },
    visible: (level) => ({
      width: `${level}%`,
      transition: { duration: 1.5, ease: 'easeOut', delay: 0.5 },
    }),
  };

  const skills = [
    { name: 'HTML / CSS', level: 95 },
    { name: 'JavaScript', level: 90 },
    { name: 'React.js', level: 85 },
    { name: 'Vue.js', level: 80 },
  ];

  return (
    <section
      id="about"
      className={`relative min-h-screen px-6 py-20 sm:px-8 lg:px-12 transition-colors duration-500 ${isDark ? 'bg-black text-white' : 'bg-slate-50 text-slate-950'}`}
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
          variants={containerVariants}
          className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16"
        >
          {/* Left Side - Image/Illustration */}
          <motion.div variants={slideLeft} className="flex justify-center">
            <div className="relative">
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-red-500/20 to-red-600/20 blur-xl" />
              <div className={`relative rounded-3xl border border-red-500/20 p-8 shadow-2xl shadow-red-500/10 backdrop-blur-xl ${isDark ? 'bg-black/90' : 'bg-white/95'}`}>
                <div className={`flex h-100 w-100 lg:px-0 lg:py-0 px-8 py-8 items-center justify-center rounded-2xl ${isDark ? 'bg-slate-950/90' : 'bg-slate-100'}`}>
        <img
          src="/gohar-img.png"   // 👉 apni image ka path yahan do
          alt="Profile"
          className="h-full w-full object-cover rounded-2xl"
        />
                </div>
                <div className="mt-6 text-center">
                  <h3 className={`text-xl font-semibold ${isDark ? "text-white" : "text-black"} `}>Gohar</h3>
                  <p className={` text-bold text-lg ${isDark ?  " text-red-500" :  "text-red-500"} `}>Frontend Developer</p>
                  <p className={`w-100  ${isDark ? "text-slate-300" : "text-slate-700"} 
                  text-base leading-relaxed lg:px-0 px-6 py-4 rounded-lg transition-colors duration-300
                  `}>
                    I am a passionate Front-End Developer with a strong focus on creating modern, responsive, and user-friendly web applications. I enjoy transforming creative ideas into functional and visually appealing interfaces using technologies like HTML, CSS, and JavaScript, along with frameworks such as React.js and Vue.js. My approach emphasizes clean code, performance optimization, and seamless user experience across all devices. I am always eager to learn new tools and trends in web development, continuously improving my skills to deliver high-quality digital solutions. I strive to build interfaces that are not only attractive but also intuitive, ensuring users have a smooth and engaging experience.
                   </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side - Content */}
          <motion.div variants={slideRight} className="flex flex-col justify-center">
            <h2 className={`mb-6 text-4xl font-bold md:text-5xl ${isDark ? 'text-white' : 'text-slate-950'}`}>About Me</h2>

            <p className={`mb-6 text-lg leading-8 ${isDark ? 'text-slate-300' : 'text-slate-700'} sm:text-xl`}>
              I am a passionate Frontend Developer with 1.5+ years of experience building responsive and user-friendly web applications using React and Vue.
              I focus on creating clean, performant interfaces that deliver exceptional user experiences.
            </p>

            <div className="mb-8">
              <h3 className={`mb-4 text-2xl font-semibold ${isDark ? 'text-white' : 'text-slate-950'}`}>Key Strengths</h3>
              <ul className={`space-y-3 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                <li className="flex items-center gap-3">
                  <span className="h-2 w-2 rounded-full bg-red-500" />
                  Clean UI/UX design with attention to detail
                </li>
                <li className="flex items-center gap-3">
                  <span className="h-2 w-2 rounded-full bg-red-500" />
                  Responsive development for all devices
                </li>
                <li className="flex items-center gap-3">
                  <span className="h-2 w-2 rounded-full bg-red-500" />
                  Performance optimization and best practices
                </li>
              </ul>
            </div>

            <div>
              <h3 className={`mb-6 text-2xl font-semibold ${isDark ? 'text-white' : 'text-slate-950'}`}>Skills</h3>
              <div className="space-y-4">
                {skills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    className="group"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.5 }}
                    variants={skillVariants}
                    custom={skill.level}
                  >
                    <div className={`mb-2 flex justify-between text-sm ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                      <span>{skill.name}</span>
                      <span>{skill.level}%</span>
                    </div>
                    <div className="h-3 w-full rounded-full bg-slate-700/50">
                      <motion.div
                        className="h-full rounded-full bg-gradient-to-r from-red-500 to-red-600 group-hover:shadow-lg group-hover:shadow-red-500/30"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ duration: 1.5, ease: 'easeOut', delay: index * 0.2 }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Animated Counters */}
            <div className="mt-10 grid grid-cols-2 gap-6">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isVisible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.6, delay: 1 }}
                className={`rounded-2xl border border-red-500/20 p-6 text-center shadow-lg shadow-red-500/10 backdrop-blur-xl ${isDark ? 'bg-black/90' : 'bg-white/95'}`}
              >
                <motion.div
                  className="text-3xl font-bold text-red-500"
                  initial={{ count: 0 }}
                  animate={isVisible ? { count: 1.5 } : { count: 0 }}
                  transition={{ duration: 2, delay: 1.2 }}
                >
                  {isVisible ? '1.5+' : '0'}
                </motion.div>
                <p className="text-sm text-slate-400">Years Experience</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isVisible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.6, delay: 1.2 }}
                className={`rounded-2xl border border-red-500/20 p-6 text-center shadow-lg shadow-red-500/10 backdrop-blur-xl ${isDark ? 'bg-black/90' : 'bg-white/95'}`}
              >
                <motion.div
                  className="text-3xl font-bold text-red-500"
                  initial={{ count: 0 }}
                  animate={isVisible ? { count: 10 } : { count: 0 }}
                  transition={{ duration: 2, delay: 1.4 }}
                >
                  {isVisible ? '10+' : '0'}
                </motion.div>
                <p className="text-sm text-slate-400">Projects Completed</p>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;

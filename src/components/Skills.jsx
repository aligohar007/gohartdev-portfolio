import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../ThemeContext';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiVuedotjs,
  SiTailwindcss,
  SiBootstrap,
  SiSass,
  SiGithub,
  SiFramer,
  SiSwiper,
} from 'react-icons/si';
import { FaServer } from 'react-icons/fa';
import { MdDevices } from 'react-icons/md';

const skillCards = [
  { id: 1, name: 'HTML5', label: 'Advanced', icon: SiHtml5, category: 'Frontend' },
  { id: 2, name: 'CSS3', label: 'Advanced', icon: SiCss, category: 'Frontend' },
  { id: 3, name: 'JavaScript', label: 'Advanced', icon: SiJavascript, category: 'Frontend' },
  { id: 4, name: 'TypeScript', label: 'Intermediate', icon: SiTypescript, category: 'Frontend' },
  { id: 5, name: 'React.js', label: 'Advanced', icon: SiReact, category: 'Frontend' },
  { id: 6, name: 'Vue.js', label: 'Intermediate', icon: SiVuedotjs, category: 'Frontend' },
  { id: 7, name: 'Tailwind CSS', label: 'Advanced', icon: SiTailwindcss, category: 'Frontend' },
  { id: 8, name: 'Bootstrap', label: 'Intermediate', icon: SiBootstrap, category: 'Frontend' },
  { id: 9, name: 'Sass / SCSS', label: 'Intermediate', icon: SiSass, category: 'Frontend' },
  { id: 10, name: 'Git & GitHub', label: 'Advanced', icon: SiGithub, category: 'Tools' },
  { id: 11, name: 'REST APIs', label: 'Advanced', icon: FaServer, category: 'Tools' },
  { id: 12, name: 'Responsive Design', label: 'Advanced', icon: MdDevices, category: 'Tools' },
  { id: 13, name: 'Framer Motion', label: 'Intermediate', icon: SiFramer, category: 'Libraries' },
  { id: 14, name: 'Swiper.js', label: 'Intermediate', icon: SiSwiper, category: 'Libraries' },
];

const categories = ['All', 'Frontend'];

const cardVariant = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const Skills = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredSkills =
    activeCategory === 'All'
      ? skillCards
      : skillCards.filter((skill) => skill.category === activeCategory);

  return (
    <section
      id="skills"
      className={`relative overflow-hidden px-6 py-20 sm:px-8 lg:px-12 transition-colors duration-500 ${isDark ? 'bg-black text-white' : 'bg-slate-50 text-slate-950'}`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(248,113,113,0.14),_transparent_42%)]" />
      <div className="absolute right-0 top-24 h-72 w-72 rounded-full bg-red-500/10 blur-3xl" />
      <div className="absolute left-0 bottom-16 h-72 w-72 rounded-full bg-white/5 blur-3xl" />
      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="mb-12 text-center"
        >
          <p className="mb-3 text-sm uppercase tracking-[0.35em] text-red-500">My Skills</p>
          <h2 className={`text-4xl font-bold md:text-5xl ${isDark ? 'text-white' : 'text-slate-950'}`}>Technologies I use to build modern web applications</h2>
          <p className={`mx-auto mt-4 max-w-2xl text-base leading-8 sm:text-lg ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Premium frontend skills showcased with motion, responsive design, and modern UI components.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-10 flex flex-wrap justify-center gap-3"
        >
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-red-600 text-white shadow-lg shadow-red-500/20'
                  : 'border border-red-500/20 bg-transparent text-red-300 hover:bg-red-500/10'
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
          className="skills-slider-wrapper"
        >
          <Swiper
            modules={[Autoplay, Pagination, Navigation]}
            spaceBetween={24}
            slidesPerView={1}
            autoplay={{ delay: 4200, disableOnInteraction: false, pauseOnMouseEnter: true }}
            loop={true}
            pagination={{ clickable: true }}
            navigation={true}
            speed={700}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="relative"
          >
            {filteredSkills.map((skill) => {
              const Icon = skill.icon;
              return (
                <SwiperSlide key={skill.id}>
                  <motion.div
                    variants={cardVariant}
                    className={`skill-card rounded-3xl border border-red-500/20 p-6 text-center shadow-2xl shadow-red-500/10 backdrop-blur-xl transition-transform duration-300 hover:-translate-y-2 hover:shadow-red-500/20 ${isDark ? 'bg-slate-950/90' : 'bg-white/95'}`}
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-red-500/10 text-3xl text-red-400 ring-1 ring-red-500/20">
                      <Icon />
                    </div>
                    <h3 className={`mb-2 text-xl font-semibold ${isDark ? 'text-white' : 'text-slate-950'}`}>{skill.name}</h3>
                    <p className="mb-5 text-sm uppercase tracking-[0.2em] text-red-300">{skill.label}</p>
                    <div className="mx-auto h-2.5 w-2/3 overflow-hidden rounded-full bg-white/10">
                      <div className="h-full rounded-full bg-gradient-to-r from-red-500 to-red-600 animate-skill-progress" />
                    </div>
                  </motion.div>
                </SwiperSlide>
              );
            })}
          </Swiper>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;

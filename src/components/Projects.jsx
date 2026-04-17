import { motion } from 'framer-motion';
import { useState } from 'react';
import { useTheme } from '../ThemeContext';

const Projects = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [activeFilter, setActiveFilter] = useState('All');

  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'A full-stack e-commerce solution with React, Node.js, and Stripe integration.',
      image: '/ecomerce-img.jpg', // ✅ FIX: uncomment image
      tech: ['React', 'Node.js', 'Tailwind'],
      liveDemo: '#',
      github: 'https://github.com/aligohar007',
      category: 'React'
    },
    {
      id: 2,
      title: 'Task Management App',
      description: 'A Vue.js application for team collaboration and project management.',
      image: '/task-management-app.jpg', // ✅ FIX
      tech: ['Vue', 'Firebase', 'CSS'],
      liveDemo: '#',
      github: 'https://github.com/aligohar007',
      category: 'Vue'
    },
    {
      id: 3,
      title: 'Portfolio Website',
      description: 'A responsive portfolio site built with modern web technologies.',
      image: '/portdolio-website.jpg', // ✅ FIX
      tech: ['React', 'Tailwind', 'Framer Motion'],
      liveDemo: '#',
      github: 'https://github.com/aligohar007',
      category: 'React'
    },
    {
      id: 4,
      title: 'Weather Dashboard',
      description: 'A JavaScript-based weather app with real-time data and forecasts.',
      image: '/weather-app.jpg', // ✅ FIX
      tech: ['JavaScript', 'API', 'CSS'],
      liveDemo: '#',
      github: 'https://github.com/aligohar007',
      category: 'JavaScript'
    },
    {
      id: 5,
      title: 'Blog Platform',
      description: 'A content management system for bloggers with Vue.js and GraphQL.',
      image: '/blogs-plateform.jpg', // ✅ FIX
      tech: ['Vue', 'GraphQL', 'Tailwind'],
      liveDemo: '#',
      github: 'https://github.com/aligohar007',
      category: 'Vue'
    },
    {
      id: 6,
      title: 'Chat Application',
      description: 'Real-time chat app with React and Socket.io for instant messaging.',
      image: '/chat-application.jpg', // ✅ FIX
      tech: ['React', 'Socket.io', 'Tailwind'],
      liveDemo: '#',
      github: 'https://github.com/aligohar007',
      category: 'React'
    }
  ];

  const filters = ['All', 'React'];

  const filteredProjects = activeFilter === 'All'
    ? projects
    : projects.filter(project => project.category === activeFilter);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <section
      id="projects"
      className={`relative w-full overflow-x-hidden px-4 py-16 sm:px-6 lg:px-12 transition-colors duration-500 ${isDark ? 'bg-black text-white' : 'bg-slate-50 text-slate-950'}`}
    >
      <div className="mx-auto max-w-7xl">

        <motion.div
          initial="hidden"
          whileInView="visible"
          // ❌ REMOVE amount: 0.3
          viewport={{ once: true }} // ✅ FIX
          variants={containerVariants}
          className="mb-20"
        >
          <motion.h2
            className={`mb-12 text-center text-3xl sm:text-4xl md:text-5xl font-bold ${isDark ? 'text-white' : 'text-slate-950'}`} // ✅ FIX mobile font
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            My <span className="text-red-500">Projects</span>
          </motion.h2>

          {/* Filter Buttons */}
          <div className="mb-12 flex flex-wrap justify-center gap-4">
            {filters.map((filter) => (
              <motion.button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`rounded-full px-4 sm:px-6 py-2 text-sm font-semibold transition-all duration-300 ${
                  activeFilter === filter
                    ? 'bg-red-600 text-white'
                    : 'border border-red-500/30 text-red-400'
                }`}
              >
                {filter}
              </motion.button>
            ))}
          </div>

          {/* Projects Grid */}
          <motion.div
            // ✅ FIX better responsive grid
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
            variants={containerVariants}
          >
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                variants={cardVariants}
                whileHover={{ y: -10, scale: 1.02 }}
                // ❌ REMOVE overflow-hidden
                className={`group relative rounded-2xl border border-red-500/20 shadow-lg backdrop-blur-xl ${isDark ? 'bg-slate-900/90' : 'bg-white/90'}`}
              >
                <div className="relative">
                  <img
                    src={project.image} // ✅ FIX
                    alt={project.title}
                    className="h-48 w-full object-cover"
                  />
                </div>

                <div className="p-6">
                  <h3 className="mb-2 text-lg sm:text-xl font-semibold">
                    {project.title}
                  </h3>

                  <p className="mb-4 text-sm text-slate-500">
                    {project.description}
                  </p>

                  <div className="mb-4 flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-red-500/20 bg-red-500/10 px-3 py-1 text-xs text-red-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* ✅ FIX mobile buttons */}
                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href={project.liveDemo}
                      className="flex-1 rounded-full bg-red-600 py-2 text-center text-sm text-white"
                    >
                      Live Demo
                    </a>

                    <a
                      href={project.github}
                      className="flex-1 rounded-full border border-red-500 py-2 text-center text-sm text-red-400"
                    >
                      GitHub
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Button */}
          <div className="mt-12 text-center">
            <a
              href="#"
              className="inline-flex rounded-full border border-red-500 px-6 py-3 text-sm text-red-400"
            >
              View More Projects
            </a>
          </div>

        </motion.div>
      </div>
    </section>
  );
};

export default Projects;








































































// import { motion } from 'framer-motion';
// import { useState } from 'react';
// import { useTheme } from '../ThemeContext';

// const Projects = () => {
//   const { theme } = useTheme();
//   const isDark = theme === 'dark';
//   const [activeFilter, setActiveFilter] = useState('All');

//   const projects = [
//     {
//       id: 1,
//       title: 'E-Commerce Platform',
//       description: 'A full-stack e-commerce solution with React, Node.js, and Stripe integration.',
//       // image: 'https://picsum.photos/400/250?random=1',
//       tech: ['React', 'Node.js', 'Tailwind'],
//       liveDemo: '#',
//       github: 'https://github.com/aligohar007',
//       category: 'React'
//     },
//     {
//       id: 2,
//       title: 'Task Management App',
//       description: 'A Vue.js application for team collaboration and project management.',
//       // image: 'https://picsum.photos/400/250?random=2',
//       tech: ['Vue', 'Firebase', 'CSS'],
//       liveDemo: '#',
//       github: 'https://github.com/aligohar007',
//       category: 'Vue'
//     },
//     {
//       id: 3,
//       title: 'Portfolio Website',
//       description: 'A responsive portfolio site built with modern web technologies.',
//       // image: 'https://picsum.photos/400/250?random=3',
//       tech: ['React', 'Tailwind', 'Framer Motion'],
//       liveDemo: '#',
//       github: 'https://github.com/aligohar007',
//       category: 'React'
//     },
//     {
//       id: 4,
//       title: 'Weather Dashboard',
//       description: 'A JavaScript-based weather app with real-time data and forecasts.',
//       // image: 'https://picsum.photos/400/250?random=4',
//       tech: ['JavaScript', 'API', 'CSS'],
//       liveDemo: '#',
//       github: 'https://github.com/aligohar007',
//       category: 'JavaScript'
//     },
//     {
//       id: 5,
//       title: 'Blog Platform',
//       description: 'A content management system for bloggers with Vue.js and GraphQL.',
//       // image: 'https://picsum.photos/400/250?random=5',
//       tech: ['Vue', 'GraphQL', 'Tailwind'],
//       liveDemo: '#',
//       github: 'https://github.com/aligohar007',
//       category: 'Vue'
//     },
//     {
//       id: 6,
//       title: 'Chat Application',
//       description: 'Real-time chat app with React and Socket.io for instant messaging.',
//       // image: 'https://picsum.photos/400/250?random=6',
//       tech: ['React', 'Socket.io', 'Tailwind'],
//       liveDemo: '#',
//       github: 'https://github.com/aligohar007',
//       category: 'React'
//     }
//   ];

//   const filters = ['All', 'React'];

//   const filteredProjects = activeFilter === 'All'
//     ? projects
//     : projects.filter(project => project.category === activeFilter);

//   const containerVariants = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: {
//         staggerChildren: 0.1,
//       },
//     },
//   };

//   const cardVariants = {
//     hidden: { opacity: 0, y: 50 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: { duration: 0.6, ease: 'easeOut' },
//     },
//   };

//   return (
//     <section
//       id="projects"
//       className={`relative min-h-screen px-6 py-20 sm:px-8 lg:px-12 transition-colors duration-500 ${isDark ? 'bg-black text-white' : 'bg-slate-50 text-slate-950'}`}
//     >
//       <div className="mx-auto max-w-7xl">
//         {/* Projects Section */}
//         <motion.div
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true, amount: 0.3 }}
//           variants={containerVariants}
//           className="mb-20"
//         >
//           <motion.h2
//             className={`mb-12 text-center text-4xl font-bold md:text-5xl ${isDark ? 'text-white' : 'text-slate-950'}`}
//             initial={{ opacity: 0, y: -20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8 }}
//           >
//             My <span className="text-red-500">Projects</span>
//           </motion.h2>

//           {/* Filter Buttons */}
//           <div className="mb-12 flex flex-wrap justify-center gap-4">
//             {filters.map((filter) => (
//               <motion.button
//                 key={filter}
//                 onClick={() => setActiveFilter(filter)}
//                 className={`rounded-full px-6 py-2 text-sm font-semibold transition-all duration-300 ${
//                   activeFilter === filter
//                     ? 'bg-red-600 text-white shadow-lg shadow-red-500/30'
//                     : 'border border-red-500/30 bg-transparent text-red-400 hover:bg-red-500/10'
//                 }`}
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//               >
//                 {filter}
//               </motion.button>
//             ))}
//           </div>

//           {/* Projects Grid */}
//           <motion.div
//             className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
//             variants={containerVariants}
//           >
//             {filteredProjects.map((project) => (
//               <motion.div
//                 key={project.id}
//                 variants={cardVariants}
//                 whileHover={{ y: -10, scale: 1.02 }}
//                 className={`group relative overflow-hidden rounded-2xl border border-red-500/20 shadow-lg shadow-red-500/10 backdrop-blur-xl ${isDark ? 'bg-slate-900/90' : 'bg-white/90'}`}
//               >
//                 <div className="relative overflow-hidden">
//                   <img
//                     // src={project.image}
//                     alt={project.title}
//                     className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-110"
//                   />
//                   <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
//                 </div>

//                 <div className="p-6">
//                   <h3 className={`mb-2 text-xl font-semibold ${isDark ? 'text-white' : 'text-slate-950'}`}>{project.title}</h3>
//                   <p className={`mb-4 text-sm ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>{project.description}</p>

//                   <div className="mb-4 flex flex-wrap gap-2">
//                     {project.tech.map((tech) => (
//                       <span
//                         key={tech}
//                         className="rounded-full border border-red-500/20 bg-red-500/10 px-3 py-1 text-xs text-red-300"
//                       >
//                         {tech}
//                       </span>
//                     ))}
//                   </div>

//                   <div className="flex gap-3">
//                     <motion.a
//                       href={project.liveDemo}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       className="flex-1 rounded-full bg-red-600 py-2 text-center text-sm font-semibold text-white transition-all duration-300 hover:bg-red-500 hover:shadow-lg hover:shadow-red-500/30"
//                       whileHover={{ scale: 1.05 }}
//                       whileTap={{ scale: 0.95 }}
//                     >
//                       Live Demo
//                     </motion.a>
//                     <motion.a
//                       href={project.github}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       className="flex-1 rounded-full border border-red-500/30 bg-transparent py-2 text-center text-sm font-semibold text-red-400 transition-all duration-300 hover:bg-red-500/10 hover:border-red-400"
//                       whileHover={{ scale: 1.05 }}
//                       whileTap={{ scale: 0.95 }}
//                     >
//                       GitHub
//                     </motion.a>
//                   </div>
//                 </div>
//               </motion.div>
//             ))}
//           </motion.div>

//           {/* View More Button */}
//           <motion.div
//             className="mt-12 text-center"
//             initial={{ opacity: 0 }}
//             whileInView={{ opacity: 1 }}
//             transition={{ delay: 0.5 }}
//           >
//             <motion.a
//               href="#"
//               className="inline-flex items-center rounded-full border border-red-500/30 bg-transparent px-8 py-3 text-sm font-semibold text-red-400 transition-all duration-300 hover:bg-red-500/10 hover:border-red-400"
//               whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(248,113,113,0.3)' }}
//               whileTap={{ scale: 0.95 }}
//             >
//               View More Projects
//             </motion.a>
//           </motion.div>
//         </motion.div>
//       </div>
//     </section>
//   );
// };

// export default Projects;

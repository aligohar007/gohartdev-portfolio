import { motion } from 'framer-motion';
import { useTheme } from '../ThemeContext';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const testimonialData = [
  {
    id: 1,
    name: 'Maya Patel',
    role: 'Product Manager',
    feedback:
      'Gohar delivered a clean and responsive frontend with smooth animations and a polished UI. Communication was clear and every detail was thoughtfully executed.',
    image: 'https://images.unsplash.com/photo-1502685104226-ee32379fefbe?auto=format&fit=crop&w=100&q=80',
    rating: 5,
  },
  {
    id: 2,
    name: 'Noah Reed',
    role: 'Team Lead',
    feedback:
      'Great attention to detail and strong understanding of React and user experience. The final product was fast, modern, and highly maintainable.',
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=100&q=80',
    rating: 5,
  },
  {
    id: 3,
    name: 'Ava Martinez',
    role: 'UX Consultant',
    feedback:
      'Built scalable components with professional coding practices. The design felt intuitive and the implementation performed beautifully across devices.',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&q=80',
    rating: 5,
  },
];

const starRating = (rating) => {
  return Array.from({ length: rating }).map((_, index) => (
    <span key={index} className="text-red-500">★</span>
  ));
};

const TestimonialCard = ({ testimonial, isDark }) => {
  return (
    <motion.div
      className={`rounded-3xl border border-red-500/20 p-8 text-center shadow-2xl shadow-red-500/10 backdrop-blur-xl ${isDark ? 'bg-black/80' : 'bg-white/95'}`}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.99 }}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <div className="mx-auto mb-6 h-24 w-24 overflow-hidden rounded-full border border-red-500/20 bg-red-500/10">
        <img
          src={testimonial.image}
          alt={testimonial.name}
          className="h-full w-full object-cover"
        />
      </div>
      <div className="mb-4 text-red-400">{starRating(testimonial.rating)}</div>
      <p className={`mb-6 text-lg leading-8 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>“{testimonial.feedback}”</p>
      <div className={`${isDark ? 'text-white' : 'text-slate-950'}`}>
        <h3 className="text-xl font-semibold">{testimonial.name}</h3>
        <p className="text-sm text-red-400">{testimonial.role}</p>
      </div>
    </motion.div>
  );
};

const Testimonials = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <section
      id="testimonials"
      className={`relative px-6 py-2 lg:10 sm:px-8 lg:px-12 transition-colors duration-500 ${isDark ? 'bg-black text-white' : 'bg-slate-50 text-slate-950'}`}>
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="mb-12 text-center"
        >
          <p className="mb-3 text-sm uppercase tracking-[0.35em] text-red-500">What clients say</p>
          <h2 className={`text-4xl font-bold md:text-5xl ${isDark ? 'text-white' : 'text-slate-950'}`}>
            Trusted <span className="text-red-500">Feedback</span>
          </h2>
          <p className={`mx-auto mt-4 max-w-2xl text-base leading-8 sm:text-lg ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Real feedback focusing on code quality, UX, performance, and communication from developers and product teams.
          </p>
        </motion.div>

        <Swiper
          modules={[Autoplay, Pagination, Navigation]}
          spaceBetween={30}
          slidesPerView={1}
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
          }}
          loop={true}
          pagination={{ clickable: true }}
          navigation={true}
          className="testimonial-slider"
        >
          {testimonialData.map((testimonial) => (
            <SwiperSlide key={testimonial.id}>
              <TestimonialCard testimonial={testimonial} isDark={isDark} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Testimonials;

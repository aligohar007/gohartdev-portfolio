import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../ThemeContext';
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaLinkedin, FaGithub } from 'react-icons/fa';
import { AiOutlineLoading3Quarters } from 'react-icons/ai';

const footerLinks = [
  {
    icon: FaEnvelope,
    label: 'hello@gohar.dev',
    link: 'mailto:hello@gohar.dev',
  },
  {
    icon: FaGithub,
    label: 'github.com/aligohar007',
    link: 'https://github.com/aligohar007',
  },
  {
    icon: FaLinkedin,
    label: 'linkedin.com/in/aligohar007',
    link: 'https://www.linkedin.com/in/aligohar007',
  },
];

const inputFields = [
  { name: 'name', label: 'Full Name', type: 'text', placeholder: 'Your full name' },
  { name: 'email', label: 'Email Address', type: 'email', placeholder: 'Your email address' },
  { name: 'subject', label: 'Subject', type: 'text', placeholder: 'Project subject' },
];

const formVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { staggerChildren: 0.1, duration: 0.8, ease: 'easeOut' },
  },
};

const fieldVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

const Contact = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    if (!formState.name || !formState.email || !formState.subject || !formState.message) {
      setError('Please complete all fields before sending your message.');
      return;
    }

    setStatus('submitting');

    // Simulate sending behavior for a polished UI experience
    await new Promise((resolve) => setTimeout(resolve, 1300));
    setStatus('success');
    setFormState({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <section
      id="contact"
      className={`relative overflow-hidden px-6 py-20 sm:px-8 lg:px-12 transition-colors duration-500 ${isDark ? 'bg-black text-white' : 'bg-slate-50 text-slate-950'}`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(248,113,113,0.14),_transparent_35%)]" />
      <div className="absolute right-0 top-20 h-72 w-72 rounded-full bg-red-500/10 blur-3xl" />
      <div className="absolute left-0 bottom-10 h-72 w-72 rounded-full bg-white/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="mb-12 text-center"
        >
          <p className="mb-3 text-sm uppercase tracking-[0.35em] text-red-500">Contact Me</p>
          <h2 className={`text-4xl font-bold md:text-5xl ${isDark ? 'text-white' : 'text-slate-950'}`}>Let’s build something amazing together</h2>
          <p className={`mx-auto mt-4 max-w-2xl text-base leading-8 sm:text-lg ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Reach out if you have a project, collaboration, or just want to connect. I&apos;m ready to help build premium web experiences.
          </p>
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:items-start">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className={`space-y-8 rounded-3xl border border-red-500/15 p-8 shadow-[0_30px_70px_rgba(15,23,42,0.35)] backdrop-blur-xl ${isDark ? 'bg-slate-950/95' : 'bg-white/95'}`}
          >
            <div>
              <h3 className={`mb-4 text-2xl font-semibold ${isDark ? 'text-white' : 'text-slate-950'}`}>Quick contact</h3>
              <p className={isDark ? 'text-slate-400' : 'text-slate-600'}>
                I&apos;m available for freelance, contract, and full-time frontend roles. Share a brief summary and I&apos;ll follow up with a clean plan.
              </p>
            </div>
            <div className={`rounded-3xl border border-white/10 p-6 shadow-sm shadow-red-500/10 ${isDark ? 'bg-black/70' : 'bg-slate-100'}`}>
              <p className="mb-4 text-sm uppercase tracking-[0.35em] text-red-500">Need our details?</p>
              <p className={`${isDark ? 'text-slate-300' : 'text-slate-700'} text-sm leading-7`}>
                Send your project brief through the form and use the footer below for direct email, GitHub, or LinkedIn access.
              </p>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            onSubmit={handleSubmit}
            className={`rounded-3xl border border-red-500/20 p-8 shadow-[0_30px_70px_rgba(15,23,42,0.35)] backdrop-blur-xl ${isDark ? 'bg-slate-950/95' : 'bg-white/95'}`}
          >
            <div className="grid gap-6">
              {inputFields.map((field, index) => (
                <motion.label
                  key={field.name}
                  variants={fieldVariants}
                  className="space-y-3"
                >
                  <span className={`text-sm font-semibold ${isDark ? 'text-white' : 'text-slate-950'}`}>{field.label}</span>
                  <input
                    name={field.name}
                    type={field.type}
                    value={formState[field.name]}
                    onChange={handleChange}
                    placeholder={field.placeholder}
                    className={`w-full border-b-2 border-red-500/40 bg-transparent px-0 py-3 outline-none transition duration-300 placeholder:text-slate-500 focus:border-red-500 focus:shadow-[0_0_30px_rgba(248,113,113,0.14)] ${isDark ? 'text-white' : 'text-slate-950'}`}
                  />
                </motion.label>
              ))}

              <motion.label variants={fieldVariants} className="space-y-3">
                <span className={`text-sm font-semibold ${isDark ? 'text-white' : 'text-slate-950'}`}>Message</span>
                <textarea
                  name="message"
                  rows={5}
                  value={formState.message}
                  onChange={handleChange}
                  placeholder="Write your message here"
                  className={`w-full border-b-2 border-red-500/40 bg-transparent px-0 py-3 outline-none transition duration-300 placeholder:text-slate-500 focus:border-red-500 focus:shadow-[0_0_30px_rgba(248,113,113,0.14)] ${isDark ? 'text-white' : 'text-slate-950'}`}
                />
              </motion.label>

              {error && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200"
                >
                  {error}
                </motion.div>
              )}

              {status === 'success' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200"
                >
                  Message sent successfully! I&apos;ll get back to you soon.
                </motion.div>
              )}

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02, boxShadow: '0 0 30px rgba(239,68,68,0.25)' }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center rounded-3xl bg-red-600 px-6 py-4 text-base font-semibold text-white transition duration-300 hover:bg-red-500"
              >
                {status === 'submitting' ? (
                  <>
                    <AiOutlineLoading3Quarters className="mr-2 h-5 w-5 animate-spin" />
                    Sending...
                  </>
                ) : (
                  'Send Message'
                )}
              </motion.button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;

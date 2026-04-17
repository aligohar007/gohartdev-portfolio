
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Testimonials from './components/Testimonials';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Checkbox from './components/Checkbox';
import { ThemeProvider, useTheme } from './ThemeContext';
import './App.css';

const AppContent = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <div className={`App overflow-hidden  min-h-screen transition-colors duration-500 ${isDark ? 'bg-slate-950 text-white' : 'bg-slate-50 text-slate-900'}`}>
      <Navbar />
      <Hero />
      <Checkbox />
      <About />
      <Projects />
      <Testimonials />
      <Skills />
      <Contact />
      <Footer />
    </div>
  );
};

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;
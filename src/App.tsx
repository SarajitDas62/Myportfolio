import React, { useState, useEffect } from 'react';
import ParticleBackground from './components/ParticleBackground';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import RecentAchievement from './components/RecentAchievement';
import About from './components/About';
import DeveloperAnalytics from './components/DeveloperAnalytics';
import CurrentlyBuilding from './components/CurrentlyBuilding';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Timeline from './components/Timeline';
import Achievements from './components/Achievements';
import Languages from './components/Languages';
import ResumeSection from './components/ResumeSection';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Page-wide mouse move listener for the Spotlight background gradient effect
  const handleGlobalMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const container = e.currentTarget;
    container.style.setProperty('--mouse-x', `${e.clientX}px`);
    container.style.setProperty('--mouse-y', `${e.clientY}px`);
  };

  return (
    <div
      onMouseMove={handleGlobalMouseMove}
      className={`min-h-screen transition-colors duration-300 relative spotlight-container ${
        darkMode ? 'dark text-gray-200 bg-darkBg' : 'bg-slate-50 text-slate-800'
      }`}
    >
      {/* Background canvas and custom interactive cursor */}
      <ParticleBackground />
      <CustomCursor />

      {/* Navigation Header */}
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

      {/* Main sections */}
      <main className="relative z-10">
        <Hero />
        <RecentAchievement />
        <About />
        <DeveloperAnalytics />
        <CurrentlyBuilding />
        <Skills />
        <Projects />
        <Certifications />
        <Timeline />
        <Achievements />
        <Languages />
        <ResumeSection />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default App;

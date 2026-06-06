import React, { useState, useEffect } from 'react';
import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiCpu, FiGitBranch, FiBarChart2 } from 'react-icons/fi';
import { SiPython, SiReact, SiJavascript } from 'react-icons/si';

const Hero: React.FC = () => {
  // Parallax mouse movements via Framer Motion MotionValues
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Parallax translate mappings
  const iconTranslateX1 = useTransform(mouseX, [-300, 300], [-15, 15]);
  const iconTranslateY1 = useTransform(mouseY, [-300, 300], [-15, 15]);
  
  const iconTranslateX2 = useTransform(mouseX, [-300, 300], [15, -15]);
  const iconTranslateY2 = useTransform(mouseY, [-300, 300], [15, -15]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    // Smooth reset
    animate(mouseX, 0, { type: 'spring', stiffness: 100, damping: 20 });
    animate(mouseY, 0, { type: 'spring', stiffness: 100, damping: 20 });
  };

  // Typist logic: loop titles
  const titles = [
    'Full Stack Developer',
    'AI Enthusiast',
    'Machine Learning Learner',
    'Data Analytics Practitioner',
  ];
  const [currentTitleIndex, setCurrentTitleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    const fullText = titles[currentTitleIndex];

    const handleType = () => {
      if (!isDeleting) {
        // Typing text
        setCurrentText(fullText.substring(0, currentText.length + 1));
        if (currentText === fullText) {
          // Pause at complete text
          setIsDeleting(true);
          setTypingSpeed(1500); // Wait 1.5s
        } else {
          setTypingSpeed(75);
        }
      } else {
        // Deleting text
        setCurrentText(fullText.substring(0, currentText.length - 1));
        if (currentText === '') {
          setIsDeleting(false);
          setCurrentTitleIndex((prev) => (prev + 1) % titles.length);
          setTypingSpeed(500); // Pause before typing next title
        } else {
          setTypingSpeed(35);
        }
      }
    };

    const timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentTitleIndex]);

  const stats = [
    { value: '10+', label: 'Certifications' },
    { value: '2+', label: 'Major Projects' },
    { value: 'AI & Data Analytics', label: 'Specialist' },
    { value: 'Full Stack', label: 'Developer' },
  ];

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="min-h-screen relative flex items-center justify-center pt-28 pb-16 px-6 overflow-hidden"
    >
      {/* Dynamic Background Glows */}
      <div className="absolute top-1/4 left-1/4 w-[350px] h-[350px] bg-blue-600/10 rounded-full blur-[100px] pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none animate-pulse-slow" />

      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center z-10">
        
        {/* Left Column: Branding text */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-7 flex flex-col space-y-6 text-left"
        >
          {/* Availability Badge */}
          <div className="inline-flex items-center space-x-2 bg-green-500/10 border border-green-500/20 px-4 py-1.5 rounded-full text-green-400 text-xs font-semibold tracking-wide uppercase font-mono max-w-max">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-ping" />
            <span>🟢 Available for Internships & Opportunities</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight">
            Hi, I'm <span className="text-gradient-blue-purple">Sarajit Das</span>
          </h1>

          {/* Upgraded Typist Header */}
          <div className="h-10 sm:h-12 flex items-center">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-gray-300 font-mono">
              <span className="text-gradient-purple-cyan">{currentText}</span>
              <span className="w-1.5 h-6 ml-1 bg-cyan-400 inline-block animate-pulse" />
            </h2>
          </div>

          <p className="text-gray-400 text-base sm:text-lg max-w-2xl leading-relaxed">
            Building intelligent digital experiences through Web Development, Machine Learning, and Data Analytics. Focused on solving real-world problems using modern technologies and continuously expanding technical expertise.
          </p>

          {/* Social Icons Links */}
          <div className="flex space-x-4">
            <a
              href="https://github.com/SarajitDas62"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full glass-panel text-gray-400 hover:text-blue-400 hover:scale-110 transition-all duration-300"
              aria-label="GitHub"
            >
              <FiGithub className="w-5 h-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/sarajitdas/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full glass-panel text-gray-400 hover:text-blue-400 hover:scale-110 transition-all duration-300"
              aria-label="LinkedIn"
            >
              <FiLinkedin className="w-5 h-5" />
            </a>
            <a
              href="mailto:sarajitdas62@gmail.com"
              className="p-3 rounded-full glass-panel text-gray-400 hover:text-blue-400 hover:scale-110 transition-all duration-300"
              aria-label="Email"
            >
              <FiMail className="w-5 h-5" />
            </a>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap gap-4 pt-4">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-medium shadow-lg shadow-blue-500/20 hover:shadow-purple-500/30 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300"
            >
              View Projects
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-6 py-3.5 rounded-xl border border-white/10 hover:border-white/20 hover:bg-white/5 text-gray-300 hover:text-white font-medium hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300"
            >
              Contact Me
            </a>
          </div>

          {/* Animated Statistics Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8 border-t border-white/5">
            {stats.map((stat, idx) => (
              <div key={idx} className="flex flex-col">
                <span className="text-2xl font-bold font-mono text-white tracking-tight">{stat.value}</span>
                <span className="text-xs text-gray-500 uppercase tracking-wider font-mono mt-1">{stat.label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right Column: Profile with Orbiting Icons & Mouse Parallax */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, x: 30 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-5 flex justify-center relative"
        >
          {/* Main Profile Container */}
          <div className="relative w-72 h-72 sm:w-80 sm:h-80 select-none">
            {/* Glowing Accent Orb */}
            <div className="absolute inset-[-10px] bg-gradient-to-tr from-blue-500 via-indigo-500 to-purple-600 rounded-full blur-2xl opacity-60 animate-pulse-slow" />

            {/* Circular Image frame with spin border */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-blue-500 via-cyan-400 to-purple-600 p-[3px] shadow-2xl">
              <div className="w-full h-full rounded-full overflow-hidden bg-darkBg relative">
                <img
                  src="/profile.jpg"
                  alt="Sarajit Das Profile"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  draggable={false}
                />
              </div>
            </div>

            {/* Floating Parallax Icons Orbiting Profile */}
            
            {/* Python - Orbit 1 */}
            <motion.div
              style={{ x: iconTranslateX1, y: iconTranslateY1 }}
              className="absolute -top-4 left-6 p-3 rounded-full bg-blue-950/70 border border-blue-500/30 text-blue-400 backdrop-blur-md shadow-lg pointer-events-none"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            >
              <SiPython className="w-5 h-5" />
            </motion.div>

            {/* React - Orbit 2 */}
            <motion.div
              style={{ x: iconTranslateX2, y: iconTranslateY2 }}
              className="absolute top-12 -right-6 p-3 rounded-full bg-purple-950/70 border border-purple-500/30 text-purple-400 backdrop-blur-md shadow-lg pointer-events-none"
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            >
              <SiReact className="w-5 h-5" />
            </motion.div>

            {/* JavaScript - Orbit 3 */}
            <motion.div
              style={{ x: iconTranslateX1, y: iconTranslateY2 }}
              className="absolute bottom-12 -left-6 p-3 rounded-full bg-cyan-950/70 border border-cyan-500/30 text-cyan-400 backdrop-blur-md shadow-lg pointer-events-none"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            >
              <SiJavascript className="w-5 h-5" />
            </motion.div>

            {/* AI Node (CPU) - Orbit 4 */}
            <motion.div
              style={{ x: iconTranslateX2, y: iconTranslateY1 }}
              className="absolute -bottom-4 right-10 p-3 rounded-full bg-red-950/70 border border-red-500/30 text-red-400 backdrop-blur-md shadow-lg pointer-events-none"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
            >
              <FiCpu className="w-5 h-5" />
            </motion.div>

            {/* ML Node (GitBranch) - Orbit 5 */}
            <motion.div
              style={{ x: iconTranslateX1, y: iconTranslateY1 }}
              className="absolute top-1/2 -right-8 p-3 rounded-full bg-emerald-950/70 border border-emerald-500/30 text-emerald-400 backdrop-blur-md shadow-lg pointer-events-none"
              animate={{ x: [0, 8, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
            >
              <FiGitBranch className="w-5 h-5" />
            </motion.div>

            {/* Data Analytics (BarChart) - Orbit 6 */}
            <motion.div
              style={{ x: iconTranslateX2, y: iconTranslateY2 }}
              className="absolute bottom-1/2 -left-10 p-3 rounded-full bg-indigo-950/70 border border-indigo-500/30 text-indigo-400 backdrop-blur-md shadow-lg pointer-events-none"
              animate={{ x: [0, -8, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
            >
              <FiBarChart2 className="w-5 h-5" />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;

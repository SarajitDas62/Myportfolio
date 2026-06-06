import React from 'react';
import { motion } from 'framer-motion';
import { FiBookOpen, FiAward, FiCode, FiGlobe } from 'react-icons/fi';

const About: React.FC = () => {
  const stats = [
    {
      icon: <FiAward className="w-6 h-6 text-blue-400" />,
      value: '10+',
      label: 'Certifications',
      description: 'IBM, Google Cloud & more',
    },
    {
      icon: <FiCode className="w-6 h-6 text-purple-400" />,
      value: '2+',
      label: 'Major Projects',
      description: 'AI & Data Analytics focus',
    },
    {
      icon: <FiBookOpen className="w-6 h-6 text-cyan-400" />,
      value: 'Multiple',
      label: 'GenAI Credentials',
      description: 'TATA Job Simulation & Cloud',
    },
    {
      icon: <FiGlobe className="w-6 h-6 text-pink-400" />,
      value: '4',
      label: 'Languages',
      description: 'English, French, Hindi & Bengali',
    },
  ];

  const education = [
    {
      degree: 'B.Tech in Computer Science Engineering',
      institution: 'Sister Nivedita University',
      duration: '2024 - Present',
      grade: 'CGPA: 7.51',
    },
    {
      degree: 'Diploma in Computer Science Engineering',
      institution: 'Budge Budge Institute of Technology',
      duration: '2021 - 2024',
      grade: 'CGPA: 8.1',
    },
  ];

  const interests = [
    'Full Stack Development',
    'Machine Learning',
    'Artificial Intelligence',
    'Data Analytics',
    'Problem Solving',
    'Software Development',
  ];

  return (
    <section id="about" className="py-20 px-6 relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-purple-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto z-10 relative">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold font-mono tracking-tight text-white inline-block relative">
            About Me
            <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full" />
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto text-sm">
            An engineering student combining computer science fundamentals with advanced skills in AI and Data Analytics.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Text / Info */}
          <div className="lg:col-span-7 space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass-panel p-8 rounded-2xl border border-white/5 space-y-6"
            >
              <h3 className="text-2xl font-bold text-white">Professional Summary</h3>
              <p className="text-gray-300 leading-relaxed">
                I am a highly motivated Computer Science Engineering student based in Kolkata, India. I specialize in Full-Stack Development and hold a strong passion for artificial intelligence, machine learning, and data analytics.
              </p>
              <p className="text-gray-300 leading-relaxed">
                With a background starting from a Diploma in Computer Science, transitioning into my Bachelor of Technology, I have spent significant time learning modern tools, completing key certifications from institutions like IBM, Google Cloud, and Tata, and engineering data-driven solutions to solve real-world problems.
              </p>

              {/* Interests Badge Grid */}
              <div className="space-y-3">
                <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider font-mono">Areas of Interest</h4>
                <div className="flex flex-wrap gap-2.5">
                  {interests.map((interest, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-full text-xs font-medium bg-blue-500/10 border border-blue-500/20 text-blue-300 hover:bg-blue-500/20 transition-colors duration-200"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Education timeline cards */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-6"
            >
              <h3 className="text-2xl font-bold text-white pl-2">Education Journey</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {education.map((edu, idx) => (
                  <div
                    key={idx}
                    className="glass-panel p-6 rounded-2xl border border-white/5 hover:border-blue-500/30 transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      <div className="text-xs font-bold font-mono text-purple-400 mb-1">{edu.duration}</div>
                      <h4 className="text-base font-bold text-white mb-2">{edu.degree}</h4>
                      <p className="text-gray-400 text-sm">{edu.institution}</p>
                    </div>
                    <div className="mt-4 pt-4 border-t border-white/5 flex justify-between items-center">
                      <span className="text-sm font-semibold font-mono text-blue-400">{edu.grade}</span>
                      <span className="text-xs bg-white/5 px-2.5 py-1 rounded text-gray-400">CSE</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Statistics Grid */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="glass-panel p-6 rounded-2xl border border-white/5 flex flex-col items-center text-center group hover:border-purple-500/30 hover:shadow-lg hover:shadow-purple-500/5 transition-all duration-300"
              >
                <div className="p-3 rounded-xl bg-white/5 mb-4 group-hover:scale-110 transition-transform duration-300">
                  {stat.icon}
                </div>
                <h4 className="text-3xl font-extrabold text-white tracking-tight mb-1 font-mono">{stat.value}</h4>
                <div className="text-sm font-bold text-gray-300 mb-2">{stat.label}</div>
                <p className="text-xs text-gray-500">{stat.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

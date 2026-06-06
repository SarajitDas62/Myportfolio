import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiCode, FiCpu, FiTool, FiDatabase } from 'react-icons/fi';

interface Skill {
  name: string;
  level: number; // percentage
}

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  skills: Skill[];
}

const Skills: React.FC = () => {
  const [activeTab, setActiveTab] = useState<number>(0);

  const categories: SkillCategory[] = [
    {
      title: 'Programming Languages',
      icon: <FiCode className="w-5 h-5" />,
      skills: [
        { name: 'Python', level: 90 },
        { name: 'JavaScript', level: 85 },
        { name: 'C++', level: 80 },
        { name: 'C', level: 75 },
        { name: 'HTML5 / CSS3', level: 90 },
      ],
    },
    {
      title: 'Frameworks & Libraries',
      icon: <FiCpu className="w-5 h-5" />,
      skills: [
        { name: 'React.js', level: 85 },
        { name: 'Django', level: 70 },
        { name: 'Pandas', level: 85 },
        { name: 'NumPy', level: 80 },
        { name: 'Matplotlib', level: 80 },
      ],
    },
    {
      title: 'Core Areas',
      icon: <FiDatabase className="w-5 h-5" />,
      skills: [
        { name: 'Machine Learning', level: 80 },
        { name: 'Data Analytics', level: 85 },
        { name: 'Web Development', level: 85 },
        { name: 'Database Management Systems', level: 80 },
        { name: 'Artificial Intelligence', level: 75 },
      ],
    },
    {
      title: 'Tools & Platforms',
      icon: <FiTool className="w-5 h-5" />,
      skills: [
        { name: 'Git & GitHub', level: 90 },
        { name: 'Linux OS', level: 80 },
        { name: 'VS Code & CLI', level: 90 },
        { name: 'Google Cloud Platform', level: 75 },
      ],
    },
  ];

  return (
    <section id="skills" className="py-20 px-6 relative overflow-hidden bg-black/20">
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto z-10 relative">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold font-mono tracking-tight text-white inline-block relative">
            Skills & Expertise
            <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full" />
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto text-sm">
            A comprehensive overview of my technical capabilities in programming, frameworks, AI/data domains, and developer tools.
          </p>
        </div>

        {/* Tab Selection */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category, idx) => (
            <button
              key={idx}
              onClick={() => setActiveTab(idx)}
              className={`flex items-center space-x-2 px-5 py-3 rounded-xl font-medium transition-all duration-300 ${
                activeTab === idx
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/25 scale-105'
                  : 'glass-panel text-gray-400 hover:text-white hover:border-white/10'
              }`}
            >
              {category.icon}
              <span className="text-sm">{category.title}</span>
            </button>
          ))}
        </div>

        {/* Selected Category Skills Display */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="max-w-3xl mx-auto glass-panel p-8 rounded-2xl border border-white/5 shadow-2xl relative"
        >
          {/* Decorative Corner Glow */}
          <div className="absolute -top-1 -left-1 w-8 h-8 border-t-2 border-l-2 border-blue-500/30 rounded-tl-xl pointer-events-none" />
          <div className="absolute -bottom-1 -right-1 w-8 h-8 border-b-2 border-r-2 border-purple-500/30 rounded-br-xl pointer-events-none" />

          <h3 className="text-xl font-bold text-white mb-8 flex items-center space-x-3 border-b border-white/5 pb-4">
            {categories[activeTab].icon}
            <span>{categories[activeTab].title}</span>
          </h3>

          <div className="space-y-6">
            {categories[activeTab].skills.map((skill, idx) => (
              <div key={idx} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-semibold text-gray-200 tracking-wide">{skill.name}</span>
                  <span className="text-xs font-mono font-bold text-blue-400">{skill.level}%</span>
                </div>
                
                {/* Progress bar container */}
                <div className="h-2.5 w-full bg-black/40 rounded-full overflow-hidden border border-white/5">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${skill.level}%` }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;

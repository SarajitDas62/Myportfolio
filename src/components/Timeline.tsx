import React from 'react';
import { motion } from 'framer-motion';
import { FiBookOpen, FiAward, FiCheck } from 'react-icons/fi';

interface Milestone {
  title: string;
  desc: string;
}

interface TimelineItem {
  year: string;
  title: string;
  milestones: Milestone[];
  icon: React.ReactNode;
  gradient: string;
}

const Timeline: React.FC = () => {
  const items: TimelineItem[] = [
    {
      year: '2024',
      title: 'B.Tech CSE & Project Inception',
      icon: <FiBookOpen className="w-5 h-5" />,
      gradient: 'from-blue-500 to-indigo-600 border-blue-500/30',
      milestones: [
        { title: 'Started B.Tech CSE', desc: 'Began Bachelor of Technology in Computer Science Engineering at Sister Nivedita University.' },
        { title: 'Built Smart Crime Analytics Dashboard', desc: 'Designed a machine learning model and visual analytics layout to map crime trends.' },
      ],
    },
    {
      year: '2025',
      title: 'AI Specialization & Design Thinking',
      icon: <FiAward className="w-5 h-5" />,
      gradient: 'from-purple-500 to-pink-600 border-purple-500/30',
      milestones: [
        { title: 'IBM AI & Generative AI pathways', desc: 'Acquired 5 IBM credentials spanning Python, prompt engineering, and GenAI applications.' },
        { title: 'Google Cloud AI credentials', desc: 'Completed LLM foundations, Responsible AI, and cloud model deployment modules.' },
        { title: 'Design Thinking Credential', desc: 'Earned validation from the University of Virginia on insight-to-inspiration models.' },
      ],
    },
    {
      year: '2026',
      title: 'Advanced Analytics Simulation',
      icon: <FiAward className="w-5 h-5" />,
      gradient: 'from-cyan-500 to-blue-600 border-cyan-500/30',
      milestones: [
        { title: 'Tata GenAI Analytics Simulation', desc: 'Executed job simulation analyzing risk trends and structuring storytelling reports.' },
        { title: 'Advanced Analytics & AI Development', desc: 'Focusing on scaling AI model pathways and data analytics pipelines.' },
      ],
    },
  ];

  return (
    <section id="journey" className="py-20 px-6 relative overflow-hidden bg-black/10">
      {/* Background spotlights */}
      <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-blue-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-5xl mx-auto z-10 relative">
        {/* Section Heading */}
        <div className="text-center mb-20">
          <h2 className="text-3xl sm:text-4xl font-bold font-mono tracking-tight text-white inline-block relative">
            Learning Journey
            <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full" />
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto text-sm text-center">
            A vertical timeline documenting academic modules, core projects, and professional certifications.
          </p>
        </div>

        {/* Center line timeline layout */}
        <div className="relative">
          {/* Central spine track line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-white/5 -translate-x-1/2" />

          <div className="space-y-12">
            {items.map((item, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div key={idx} className="relative flex flex-col md:flex-row items-stretch">
                  
                  {/* Left block (For Desktop, contains card if even, empty spacer if odd) */}
                  <div className="w-full md:w-1/2 pr-0 md:pr-12 hidden md:flex items-center justify-end">
                    {isEven && (
                      <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: '-100px' }}
                        transition={{ duration: 0.6 }}
                        className={`glass-panel p-6 sm:p-8 rounded-2xl border border-white/5 w-full text-left bg-gradient-to-br from-white/[0.02] to-transparent hover:border-blue-500/20 transition-all duration-300`}
                      >
                        <span className="text-xs font-mono font-bold text-blue-400 tracking-widest">{item.year}</span>
                        <h3 className="text-lg font-bold text-white mt-1 mb-4">{item.title}</h3>
                        <div className="space-y-4">
                          {item.milestones.map((m, mIdx) => (
                            <div key={mIdx} className="space-y-1 text-sm">
                              <h4 className="font-semibold text-gray-200 flex items-start">
                                <FiCheck className="w-4 h-4 text-green-400 mr-2 mt-0.5 flex-shrink-0" />
                                <span>{m.title}</span>
                              </h4>
                              <p className="text-gray-400 pl-6 leading-relaxed text-xs">{m.desc}</p>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </div>

                  {/* Central Node Badge */}
                  <div className="absolute left-4 md:left-1/2 top-1.5 -translate-x-1/2 z-10 flex items-center justify-center">
                    <motion.div
                      initial={{ scale: 0.6, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
                      className={`w-9 h-9 rounded-full bg-darkBg border-2 p-1.5 flex items-center justify-center bg-gradient-to-br ${item.gradient} text-white shadow-lg`}
                    >
                      {item.icon}
                    </motion.div>
                  </div>

                  {/* Right block (For Desktop, contains card if odd. For Mobile, always contains card) */}
                  <div className="w-full md:w-1/2 pl-12 md:pl-12 flex items-center justify-start">
                    {(!isEven || window.innerWidth < 768) && (
                      <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: '-100px' }}
                        transition={{ duration: 0.6 }}
                        className={`glass-panel p-6 sm:p-8 rounded-2xl border border-white/5 w-full text-left bg-gradient-to-br from-white/[0.02] to-transparent hover:border-blue-500/20 transition-all duration-300`}
                      >
                        <span className="text-xs font-mono font-bold text-blue-400 tracking-widest">{item.year}</span>
                        <h3 className="text-lg font-bold text-white mt-1 mb-4">{item.title}</h3>
                        <div className="space-y-4">
                          {item.milestones.map((m, mIdx) => (
                            <div key={mIdx} className="space-y-1 text-sm">
                              <h4 className="font-semibold text-gray-200 flex items-start">
                                <FiCheck className="w-4 h-4 text-green-400 mr-2 mt-0.5 flex-shrink-0" />
                                <span>{m.title}</span>
                              </h4>
                              <p className="text-gray-400 pl-6 leading-relaxed text-xs">{m.desc}</p>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}

                    {/* Fallback duplicate layout for mobile viewport handling */}
                    {isEven && (
                      <div className="md:hidden w-full">
                        <motion.div
                          initial={{ opacity: 0, x: 40 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.6 }}
                          className={`glass-panel p-6 sm:p-8 rounded-2xl border border-white/5 w-full text-left bg-gradient-to-br from-white/[0.02] to-transparent hover:border-blue-500/20 transition-all duration-300`}
                        >
                          <span className="text-xs font-mono font-bold text-blue-400 tracking-widest">{item.year}</span>
                          <h3 className="text-lg font-bold text-white mt-1 mb-4">{item.title}</h3>
                          <div className="space-y-4">
                            {item.milestones.map((m, mIdx) => (
                              <div key={mIdx} className="space-y-1 text-sm">
                                <h4 className="font-semibold text-gray-200 flex items-start">
                                  <FiCheck className="w-4 h-4 text-green-400 mr-2 mt-0.5 flex-shrink-0" />
                                  <span>{m.title}</span>
                                </h4>
                                <p className="text-gray-400 pl-6 leading-relaxed text-xs">{m.desc}</p>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      </div>
                    )}
                  </div>

                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Timeline;

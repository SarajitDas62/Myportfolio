import React from 'react';
import { motion } from 'framer-motion';
import { FiCpu, FiBarChart2, FiLayers, FiTerminal } from 'react-icons/fi';

interface BuildingItem {
  title: string;
  category: string;
  description: string;
  icon: React.ReactNode;
  progress: number;
}

const CurrentlyBuilding: React.FC = () => {
  const items: BuildingItem[] = [
    {
      title: 'Chess Engine in Python',
      category: 'Algorithms & AI',
      description: 'Developing a chess engine utilizing min-max algorithms, alpha-beta pruning, and custom neural board evaluators.',
      icon: <FiTerminal className="w-5 h-5 text-blue-400" />,
      progress: 65,
    },
    {
      title: 'Advanced Data Analytics Projects',
      category: 'Data Science',
      description: 'Engineering risk prediction and exploratory pipelines to analyze portfolio collections strategies using Pandas and scikit-learn.',
      icon: <FiBarChart2 className="w-5 h-5 text-purple-400" />,
      progress: 80,
    },
    {
      title: 'AI-Powered Applications',
      category: 'Artificial Intelligence',
      description: 'Integrating large language model pathways, vector embeddings, and RAG pipelines for contextual education assistants.',
      icon: <FiCpu className="w-5 h-5 text-cyan-400" />,
      progress: 40,
    },
    {
      title: 'Modern React Full Stack Applications',
      category: 'Web Engineering',
      description: 'Creating highly responsive dashboard interfaces powered by Node.js, Express, and cloud database engines.',
      icon: <FiLayers className="w-5 h-5 text-pink-400" />,
      progress: 55,
    },
  ];

  return (
    <section id="currently-building" className="py-20 px-6 relative overflow-hidden bg-black/5">
      {/* Background radial highlight */}
      <div className="absolute top-1/2 right-1/4 w-80 h-80 bg-purple-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto z-10 relative">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold font-mono tracking-tight text-white inline-block relative">
            Currently Building
            <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full" />
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto text-sm">
            An inside look at active projects, research domains, and coding experiments currently in my development pipeline.
          </p>
        </div>

        {/* Glow border cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {items.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="glowing-border p-[1px] group"
            >
              {/* Inner card content (which hides the gradient border glow behind it except at -1px inset edge) */}
              <div className="glass-panel p-6 sm:p-8 rounded-2xl w-full h-full bg-darkBg border border-white/5 flex flex-col justify-between space-y-6 transition-all duration-350">
                <div className="space-y-4 text-left">
                  {/* Category & Status */}
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-bold font-mono text-gray-500 uppercase tracking-widest">
                      {item.category}
                    </span>
                    <span className="inline-flex items-center text-[10px] font-semibold text-blue-400 font-mono">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse mr-1.5" />
                      IN PROGRESS
                    </span>
                  </div>

                  {/* Title & Icon */}
                  <h3 className="text-lg font-bold text-white flex items-center space-x-3 group-hover:text-blue-400 transition-colors">
                    <span className="p-2 bg-white/5 rounded-lg">{item.icon}</span>
                    <span>{item.title}</span>
                  </h3>

                  <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
                </div>

                {/* Progress bar info */}
                <div className="space-y-2 text-left">
                  <div className="flex justify-between items-center text-[10px] font-mono text-gray-500 font-bold">
                    <span>COMPLETION RATE</span>
                    <span>{item.progress}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-black/40 rounded-full overflow-hidden border border-white/5">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${item.progress}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, ease: 'easeOut' }}
                      className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
                    />
                  </div>
                </div>

              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CurrentlyBuilding;

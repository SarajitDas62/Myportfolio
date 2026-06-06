import React from 'react';
import { motion } from 'framer-motion';
import { FiTrendingUp, FiLayers, FiActivity, FiAward, FiBookOpen } from 'react-icons/fi';

interface Achievement {
  title: string;
  description: string;
  icon: React.ReactNode;
  gradient: string;
}

const Achievements: React.FC = () => {
  const achievements: Achievement[] = [
    {
      title: 'AI & Machine Learning Enthusiast',
      description: 'Passionate about predicting patterns and deploying models for business and research applications.',
      icon: <FiTrendingUp className="w-6 h-6" />,
      gradient: 'from-blue-500/20 to-cyan-500/10',
    },
    {
      title: 'Full Stack Development Learner',
      description: 'Building end-to-end applications utilizing modern reactive frontends and robust backends.',
      icon: <FiLayers className="w-6 h-6" />,
      gradient: 'from-purple-500/20 to-pink-500/10',
    },
    {
      title: 'Data Analytics Practitioner',
      description: 'Translating raw database records into clear, visual stories and actionable recommendations.',
      icon: <FiActivity className="w-6 h-6" />,
      gradient: 'from-cyan-500/20 to-indigo-500/10',
    },
    {
      title: 'Certified in Generative AI',
      description: 'Completed several specialized pathways focused on prompting, model alignment, and educational deployment.',
      icon: <FiAward className="w-6 h-6" />,
      gradient: 'from-orange-500/20 to-red-500/10',
    },
    {
      title: 'Continuous Learning Advocate',
      description: 'Always expanding technical horizons through job simulations, university modules, and self-study.',
      icon: <FiBookOpen className="w-6 h-6" />,
      gradient: 'from-green-500/20 to-emerald-500/10',
    },
  ];

  return (
    <section id="achievements" className="py-20 px-6 relative overflow-hidden bg-black/10">
      <div className="absolute top-0 right-1/4 w-80 h-80 bg-purple-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto z-10 relative">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold font-mono tracking-tight text-white inline-block relative">
            Achievements & Values
            <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full" />
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto text-sm">
            Core focus areas and merits guiding my technical and professional growth.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {achievements.map((ach, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className={`glass-panel p-6 rounded-2xl border border-white/5 bg-gradient-to-br ${ach.gradient} flex flex-col justify-between hover:border-white/10 hover:scale-[1.02] transition-all duration-300 group`}
            >
              <div className="space-y-4">
                <div className="p-3 bg-white/5 rounded-xl text-blue-400 w-12 h-12 flex items-center justify-center group-hover:text-purple-400 transition-colors">
                  {ach.icon}
                </div>
                <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors">
                  {ach.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">{ach.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;

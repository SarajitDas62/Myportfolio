import React from 'react';
import { motion } from 'framer-motion';
import { FiGlobe } from 'react-icons/fi';

interface Language {
  name: string;
  level: string;
  badgeType: 'native' | 'fluent' | 'intermediate';
}

const Languages: React.FC = () => {
  const languages: Language[] = [
    { name: 'English', level: 'Fluent', badgeType: 'fluent' },
    { name: 'Hindi', level: 'Fluent', badgeType: 'fluent' },
    { name: 'Bengali', level: 'Native Speaker', badgeType: 'native' },
    { name: 'French', level: 'Intermediate', badgeType: 'intermediate' },
  ];

  const getBadgeStyles = (type: Language['badgeType']) => {
    switch (type) {
      case 'native':
        return 'bg-green-500/10 border-green-500/20 text-green-400';
      case 'fluent':
        return 'bg-blue-500/10 border-blue-500/20 text-blue-400';
      case 'intermediate':
        return 'bg-yellow-500/10 border-yellow-500/20 text-yellow-400';
      default:
        return 'bg-gray-500/10 border-gray-500/20 text-gray-400';
    }
  };

  return (
    // Reduced padding-bottom (pb-6) and padding-top (pt-10) to pull Languages and Contact closer
    <section id="languages" className="pt-10 pb-6 px-6 relative overflow-hidden bg-black/10">
      {/* Background glow overlay */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-blue-600/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Max-width container centered */}
      <div className="max-w-5xl mx-auto z-10 relative">
        {/* Section Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold font-mono tracking-tight text-white inline-block relative">
            Languages
            <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full" />
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto text-sm text-center">
            Communicating effectively across regional and global communities.
          </p>
        </div>

        {/* 4-column responsive grid (Desktop: 4, Tablet: 2, Mobile: 1) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {languages.map((lang, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              whileHover={{ 
                y: -6, 
                borderColor: 'rgba(59, 130, 246, 0.3)',
                boxShadow: '0 12px 40px 0 rgba(59, 130, 246, 0.15)'
              }}
              className="glass-panel p-6 rounded-[20px] border border-white/5 flex flex-col justify-between items-center text-center h-52 transition-all duration-300 relative group overflow-hidden select-none"
            >
              {/* Subtle background glow effect on card hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Icon - Globe styled in gradient border box */}
              <div className="p-3 bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-blue-500/20 text-blue-400 rounded-xl group-hover:scale-110 transition-transform duration-300 relative z-10">
                <FiGlobe className="w-6 h-6" />
              </div>

              {/* Language Details */}
              <div className="space-y-3 relative z-10 w-full">
                <h3 className="text-2xl font-bold tracking-tight text-white group-hover:text-blue-400 transition-colors">
                  {lang.name}
                </h3>
                
                {/* Colored proficiency level badge */}
                <div className="inline-block">
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold font-mono border ${getBadgeStyles(lang.badgeType)}`}>
                    {lang.level}
                  </span>
                </div>
              </div>

            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Languages;

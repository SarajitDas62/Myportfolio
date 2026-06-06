import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiShield, FiCheckCircle } from 'react-icons/fi';

interface Certification {
  title: string;
  issuer: 'IBM' | 'Google Cloud' | 'University of Virginia' | 'TATA Forage';
  category: 'AI' | 'Cloud' | 'Data Analytics' | 'Development';
  date: string;
  badgeCode: string;
}

const Certifications: React.FC = () => {
  const [filter, setFilter] = useState<'All' | 'AI' | 'Cloud' | 'Data Analytics' | 'Development'>('All');

  const certifications: Certification[] = [
    // IBM AI & Dev
    {
      title: 'Python for Data Science, AI & Development',
      issuer: 'IBM',
      category: 'Development',
      date: '2025',
      badgeCode: 'IBM-PY-DS-928',
    },
    {
      title: 'Introduction to Artificial Intelligence',
      issuer: 'IBM',
      category: 'AI',
      date: '2025',
      badgeCode: 'IBM-AI-INT-101',
    },
    {
      title: 'Generative AI: Introduction and Applications',
      issuer: 'IBM',
      category: 'AI',
      date: '2025',
      badgeCode: 'IBM-GENAI-202',
    },
    {
      title: 'Prompt Engineering Basics',
      issuer: 'IBM',
      category: 'AI',
      date: '2025',
      badgeCode: 'IBM-PRMPT-303',
    },
    {
      title: 'Generative AI: Empowering Modern Education',
      issuer: 'IBM',
      category: 'AI',
      date: '2025',
      badgeCode: 'IBM-EDU-AI-404',
    },
    // Google Cloud AI
    {
      title: 'Introduction to Generative AI',
      issuer: 'Google Cloud',
      category: 'Cloud',
      date: '2025',
      badgeCode: 'GCP-GENAI-101',
    },
    {
      title: 'Introduction to Responsible AI',
      issuer: 'Google Cloud',
      category: 'Cloud',
      date: '2025',
      badgeCode: 'GCP-RESP-AI-202',
    },
    {
      title: 'Introduction to Large Language Models',
      issuer: 'Google Cloud',
      category: 'Cloud',
      date: '2025',
      badgeCode: 'GCP-LLM-303',
    },
    // UVA
    {
      title: 'Design Thinking: Insights to Inspiration',
      issuer: 'University of Virginia',
      category: 'Development',
      date: '2025',
      badgeCode: 'UVA-DSGN-109',
    },
    // TATA Forage
    {
      title: 'GenAI Powered Data Analytics Simulation',
      issuer: 'TATA Forage',
      category: 'Data Analytics',
      date: '2026',
      badgeCode: 'TATA-FORG-882',
    },
  ];

  const getIssuerColors = (issuer: Certification['issuer']) => {
    switch (issuer) {
      case 'IBM':
        return { bg: 'bg-blue-500/10 border-blue-500/20 text-blue-400', dot: 'bg-blue-400' };
      case 'Google Cloud':
        return { bg: 'bg-red-500/10 border-red-500/20 text-red-400', dot: 'bg-red-400' };
      case 'University of Virginia':
        return { bg: 'bg-orange-500/10 border-orange-500/20 text-orange-400', dot: 'bg-orange-400' };
      case 'TATA Forage':
        return { bg: 'bg-cyan-500/10 border-cyan-500/20 text-cyan-400', dot: 'bg-cyan-400' };
      default:
        return { bg: 'bg-gray-500/10 border-gray-500/20 text-gray-400', dot: 'bg-gray-400' };
    }
  };

  const filteredCerts =
    filter === 'All' ? certifications : certifications.filter((c) => c.category === filter);

  return (
    <section id="certifications" className="py-20 px-6 relative overflow-hidden bg-black/5">
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-purple-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto z-10 relative">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold font-mono tracking-tight text-white inline-block relative">
            Certifications & Credentials
            <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full" />
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto text-sm text-center">
            Verification cards highlighting specialized training from top tech companies.
          </p>
        </div>

        {/* Filter Toolbar */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {(['All', 'AI', 'Cloud', 'Data Analytics', 'Development'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                filter === cat
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20 scale-105'
                  : 'glass-panel text-gray-400 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Dynamic Grid Layout */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          <AnimatePresence mode="popLayout">
            {filteredCerts.map((cert) => {
              const styles = getIssuerColors(cert.issuer);
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  key={cert.title}
                  className="glass-panel p-6 rounded-2xl border border-white/5 flex flex-col justify-between hover:border-blue-500/30 group hover:shadow-lg hover:shadow-blue-500/5 transition-all duration-300 relative"
                >
                  <div className="space-y-4 text-left">
                    
                    {/* Badge header & Issuer */}
                    <div className="flex justify-between items-center">
                      <span className={`inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold font-mono uppercase tracking-wider ${styles.bg}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${styles.dot}`} />
                        <span>{cert.issuer}</span>
                      </span>
                      <FiShield className="w-5 h-5 text-blue-400/60 group-hover:text-blue-400 transition-colors" />
                    </div>

                    <h3 className="text-sm sm:text-base font-bold text-white group-hover:text-blue-400 transition-colors leading-snug">
                      {cert.title}
                    </h3>
                  </div>

                  {/* Verification Block */}
                  <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-[10px] font-mono text-gray-500">
                    <div className="flex flex-col">
                      <span>VERIFICATION CODE</span>
                      <span className="text-gray-400 mt-0.5">{cert.badgeCode}</span>
                    </div>
                    <div className="flex items-center space-x-1 text-green-400 font-bold">
                      <FiCheckCircle className="w-3.5 h-3.5" />
                      <span>VERIFIED</span>
                    </div>
                  </div>

                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Certifications;

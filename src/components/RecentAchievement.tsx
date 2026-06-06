import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiAward, FiCheckCircle, FiChevronRight, FiX, FiShield } from 'react-icons/fi';

const RecentAchievement: React.FC = () => {
  const [showModal, setShowModal] = useState(false);

  const skills = [
    'Exploratory Data Analysis',
    'Risk Profiling',
    'Predictive Analytics',
    'Business Storytelling',
    'AI-Powered Collections Strategy',
  ];

  return (
    <section className="py-6 px-6 relative z-20">
      <div className="max-w-5xl mx-auto">
        {/* Banner container */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/10 relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xl shadow-blue-950/20"
        >
          {/* Subtle animated neon border accent */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-purple-500/5 to-cyan-500/5 pointer-events-none" />
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500" />

          {/* Left Block: Info */}
          <div className="space-y-4 max-w-2xl text-left">
            <div className="flex items-center space-x-2 text-yellow-400 font-mono text-xs uppercase font-bold tracking-widest">
              <FiAward className="w-5 h-5 animate-bounce" />
              <span>🏆 Recent Achievement</span>
            </div>
            
            <h3 className="text-xl sm:text-2xl font-bold text-white leading-tight">
              Completed TATA GenAI Powered Data Analytics Job Simulation
            </h3>

            <p className="text-gray-400 text-sm leading-relaxed">
              Acquired hands-on experience in business analytics dashboards, predictive scoring metrics, and GenAI applications for optimizing portfolio risk and collections workflows.
            </p>

            {/* Skills gained pills */}
            <div className="flex flex-wrap gap-2 pt-1">
              {skills.map((skill, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold bg-white/5 border border-white/5 text-gray-300"
                >
                  <FiCheckCircle className="w-3.5 h-3.5 text-blue-400" />
                  <span>{skill}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Right Block: Action Button */}
          <div className="flex-shrink-0 flex items-center">
            <button
              onClick={() => setShowModal(true)}
              className="w-full md:w-auto px-6 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white font-bold shadow-md shadow-blue-500/20 hover:scale-105 hover:-translate-y-0.5 active:translate-y-0 active:scale-100 transition-all duration-300 flex items-center justify-center space-x-2 group"
            >
              <span>Verify Certificate</span>
              <FiChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </motion.div>
      </div>

      {/* Interactive Certificate Preview Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 sm:p-6"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="w-full max-w-2xl bg-darkBg/95 border border-white/10 rounded-2xl shadow-2xl relative overflow-hidden flex flex-col"
            >
              {/* Close Button */}
              <button
                onClick={() => setShowModal(false)}
                className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white rounded-full bg-white/5 transition-colors z-20"
                aria-label="Close"
              >
                <FiX className="w-5 h-5" />
              </button>

              {/* Certificate Sheet Layout */}
              <div className="p-8 sm:p-12 text-center space-y-6 relative border-t-4 border-blue-500">
                {/* Decorative Emblem */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

                <div className="flex justify-center mb-2">
                  <div className="p-4 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 relative">
                    <FiShield className="w-10 h-10 animate-pulse" />
                    <div className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-green-500 border-2 border-darkBg" />
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-widest font-mono text-blue-400">Certificate of Completion</h4>
                  <p className="text-gray-500 text-xs font-mono">ID: TATA-GA-2026-FGD</p>
                </div>

                <div className="space-y-4">
                  <p className="text-sm text-gray-400 italic">This is to certify that</p>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-wide">Sarajit Das</h3>
                  <p className="text-sm text-gray-400 max-w-md mx-auto leading-relaxed">
                    has successfully completed the practical, developer-level simulation of the
                  </p>
                  <h4 className="text-lg font-bold text-gradient-blue-purple uppercase tracking-wide">
                    TATA GenAI Powered Data Analytics Program
                  </h4>
                  <p className="text-xs text-gray-500 font-mono">Authorized by Forage Job Simulation Services</p>
                </div>

                <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-mono text-gray-500">
                  <div className="text-left">
                    <p className="font-bold text-gray-400">ISSUER</p>
                    <p>Tata Group / Forage</p>
                  </div>
                  <div className="text-center sm:text-right">
                    <p className="font-bold text-gray-400">VERIFIED STATUS</p>
                    <span className="inline-flex items-center text-green-400 font-bold">
                      <FiCheckCircle className="w-3.5 h-3.5 mr-1" /> ACTIVE LICENSE
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default RecentAchievement;

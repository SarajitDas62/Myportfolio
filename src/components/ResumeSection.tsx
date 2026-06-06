import React from 'react';
import { motion } from 'framer-motion';
import { FiDownload, FiEye, FiCheckCircle, FiFileText } from 'react-icons/fi';

const ResumeSection: React.FC = () => {
  const highlights = [
    'B.Tech Computer Science Engineering Student',
    '10+ Professional AI & Data Analytics Certifications',
    'Full-Stack Web Engineering Competencies',
    'Interactive ML & Data Visualizations Projects',
  ];

  return (
    <section id="resume" className="py-20 px-6 relative overflow-hidden bg-black/10">
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-blue-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto z-10 relative">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold font-mono tracking-tight text-white inline-block relative">
            Resume Showcase
            <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full" />
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto text-sm text-center">
            Inspect credentials, technical foundations, and download the print-ready copy.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center max-w-5xl mx-auto">
          
          {/* Left Column: Highlights & Buttons */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <h3 className="text-2xl font-bold text-white flex items-center space-x-3">
              <FiFileText className="text-blue-400 w-6 h-6 animate-pulse" />
              <span>Career Snapshot</span>
            </h3>
            
            <p className="text-gray-400 text-sm leading-relaxed">
              Equipped with deep theoretical foundations in computing alongside practical competencies in ML model building, cloud execution, and responsive web frontend engineering.
            </p>

            {/* Bullet Highlights */}
            <div className="space-y-3.5 py-4">
              {highlights.map((hl, idx) => (
                <div key={idx} className="flex items-start text-sm text-gray-300">
                  <FiCheckCircle className="w-5 h-5 text-green-400 mr-3 mt-0.5 flex-shrink-0" />
                  <span>{hl}</span>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white text-sm font-semibold shadow-md shadow-blue-500/20 text-center flex items-center justify-center space-x-2 group hover:scale-105 active:scale-100 transition-all duration-350"
              >
                <FiEye className="w-4 h-4" />
                <span>View Full PDF</span>
              </a>
              <a
                href="/resume.pdf"
                download="Sarajit_Das_Resume.pdf"
                className="px-6 py-3.5 rounded-xl glass-panel hover:bg-white/10 text-gray-200 text-sm font-semibold text-center flex items-center justify-center space-x-2 border border-white/10 hover:border-white/20 hover:scale-105 active:scale-100 transition-all duration-350"
              >
                <FiDownload className="w-4 h-4" />
                <span>Download Resume</span>
              </a>
            </div>
          </div>

          {/* Right Column: Embedded Responsive Mockup Sheet */}
          <div className="lg:col-span-7 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="w-full max-w-lg rounded-2xl p-[1px] bg-gradient-to-br from-white/10 to-white/0 shadow-2xl border border-white/5 overflow-hidden select-none"
            >
              {/* Inner Resume page mockup */}
              <div className="bg-darkBg/95 p-6 sm:p-8 space-y-6 text-left text-xs font-sans">
                
                {/* Header info */}
                <div className="border-b border-white/10 pb-4 text-center">
                  <h4 className="text-base font-bold text-white tracking-wider uppercase font-mono">Sarajit Das</h4>
                  <p className="text-gray-500 mt-1 font-mono text-[9px]">
                    sarajitdas62@gmail.com | +91 8414861716 | Kolkata, India
                  </p>
                </div>

                {/* Grid details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 leading-relaxed">
                  
                  {/* Education */}
                  <div className="space-y-3">
                    <h5 className="font-bold text-blue-400 uppercase font-mono tracking-wider border-b border-white/5 pb-1">
                      Education
                    </h5>
                    <div className="space-y-2">
                      <div>
                        <p className="font-bold text-gray-200">B.Tech CSE (In Progress)</p>
                        <p className="text-[10px] text-gray-400">Sister Nivedita University | CGPA: 7.51</p>
                      </div>
                      <div>
                        <p className="font-bold text-gray-200">Diploma in CSE</p>
                        <p className="text-[10px] text-gray-400">Budge Budge Institute | CGPA: 8.1</p>
                      </div>
                    </div>
                  </div>

                  {/* Core skills list */}
                  <div className="space-y-3">
                    <h5 className="font-bold text-purple-400 uppercase font-mono tracking-wider border-b border-white/5 pb-1">
                      Tech Foundations
                    </h5>
                    <div className="flex flex-wrap gap-1">
                      {['Python', 'C++', 'React', 'Django', 'Pandas', 'NumPy', 'Machine Learning', 'Data Analytics', 'DBMS', 'Linux'].map((skill, idx) => (
                        <span
                          key={idx}
                          className="px-1.5 py-0.5 rounded bg-white/5 text-gray-400 text-[9px] font-mono border border-white/5"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                </div>

                {/* Major Projects list mockup */}
                <div className="space-y-3 pt-2">
                  <h5 className="font-bold text-cyan-400 uppercase font-mono tracking-wider border-b border-white/5 pb-1">
                    Selected Projects
                  </h5>
                  <div className="space-y-2.5">
                    <div>
                      <p className="font-bold text-gray-200">Smart Crime Analytics Dashboard</p>
                      <p className="text-gray-400 text-[10px]">
                        Engineered predictive classifier mapping spatial risk zones. Reached 96.72% model accuracy scoring metrics.
                      </p>
                    </div>
                    <div>
                      <p className="font-bold text-gray-200">Student Hobby Expansion Analysis</p>
                      <p className="text-gray-400 text-[10px]">
                        Isolated interest cluster correlations to advise funding allocations for engagement activities.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Credentials list mockup */}
                <div className="space-y-2 pt-2">
                  <h5 className="font-bold text-pink-400 uppercase font-mono tracking-wider border-b border-white/5 pb-1">
                    Credentials
                  </h5>
                  <p className="text-gray-400 text-[10px]">
                    IBM Generative AI Specialist | Google Cloud AI Foundations | Tata GenAI Data Analytics Simulator
                  </p>
                </div>

              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ResumeSection;

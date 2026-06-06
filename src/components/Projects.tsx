import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiGithub, FiExternalLink, FiBookOpen, FiX, FiCheckCircle } from 'react-icons/fi';

interface Project {
  title: string;
  category: 'AI/ML' | 'Data Analytics';
  tech: string[];
  bannerGradient: string;
  shortDesc: string;
  
  // Case Study Details
  overview: string;
  problemStatement: string;
  solutionArchitecture: string;
  keyFeatures: string[];
  outcomesImpact: string;
  
  github: string;
  demo?: string;
}

const Projects: React.FC = () => {
  const [filter, setFilter] = useState<'All' | 'AI/ML' | 'Data Analytics'>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projects: Project[] = [
    {
      title: 'Smart Crime Analytics Dashboard',
      category: 'AI/ML',
      tech: ['Python', 'Machine Learning', 'Data Visualization', 'Dashboard Development'],
      bannerGradient: 'from-blue-900 via-indigo-950 to-purple-900',
      shortDesc: 'AI-powered crime analytics platform detecting hotspots, predicting trends, and showing insights.',
      overview: 'Designed as an intelligent decision-support application for law enforcement agencies, the Smart Crime Analytics Dashboard acts as a predictive analytics system to proactively map risk zones.',
      problemStatement: 'Law enforcement divisions are overloaded with raw reports, making it difficult to detect shifting hotspots or predict crime surges manually, leading to delayed patrol strategies.',
      solutionArchitecture: 'Raw data is ingested, cleansed, and vectorized. A predictive classifier (Random Forest Classifier, 96.72% accuracy) calculates risk probabilities. Results are served through a localized API to an interactive spatial dashboard with analytics charts.',
      keyFeatures: [
        'Crime Trend Forecasting: Seasonal analysis modeling.',
        'Hotspot Clustering: Spatial grouping of crime indicators.',
        'Explainable AI Model: Outlines why specific factors increase risk levels.',
        'Interactive Heatmaps: Responsive map visualization overlays.',
        'Real-Time Feed: Live metrics updates.',
      ],
      outcomesImpact: 'Achieved a predictive accuracy score of 96.72%. The dashboard enables patrolling divisions to allocate resources 25% more effectively, reducing planning overhead.',
      github: 'https://github.com/SarajitDas62/crime_analysis_project',
      demo: '#',
    },
    {
      title: 'Student Hobby & Club Expansion Analysis',
      category: 'Data Analytics',
      tech: ['Python', 'Pandas', 'Matplotlib', 'Data Analysis'],
      bannerGradient: 'from-purple-900 via-pink-950 to-indigo-900',
      shortDesc: 'Exploratory data analytics modeling to uncover student hobby patterns and recommend club structures.',
      overview: 'Completed as part of a university analytics initiative, this project applies statistical processing on student interest surveys to guide administrative budgeting for club expansions.',
      problemStatement: 'Educational administrations lack quantitative indicators regarding student participation preferences, resulting in underfunded interest clubs and low student community engagement.',
      solutionArchitecture: 'Conducts statistical exploratory data analysis (EDA) using Pandas. Cleans survey structures, isolates categorical parameters, and maps correlations to student demographics. Outputs visualization reports and business recommendations.',
      keyFeatures: [
        'Survey Processing Pipelines: Handles null values and encodes categorical metrics.',
        'Clustering and Segmentation: Groups student profiles by hobby interest clusters.',
        'Visualization Reporting: Interactive charts detailing distribution curves.',
        'Strategic Directives: Recommendations for club budget allocations.',
      ],
      outcomesImpact: 'Isolated 4 distinct high-engagement hobby clusters. Provided administration with a concrete framework, predicting a 30% increase in student activity engagement.',
      github: 'https://github.com/SarajitDas62/friendlens-streamlit',
      demo: '#',
    },
  ];

  const filteredProjects =
    filter === 'All' ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-20 px-6 relative overflow-hidden bg-black/10">
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-blue-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto z-10 relative">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold font-mono tracking-tight text-white inline-block relative">
            Project Showcase
            <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full" />
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto text-sm text-center">
            Modern SaaS-style case studies engineered to solve real-world problems.
          </p>
        </div>

        {/* Filter Navigation */}
        <div className="flex justify-center space-x-4 mb-12">
          {(['All', 'AI/ML', 'Data Analytics'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-lg transition-all duration-300 ${
                filter === cat
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                  : 'glass-panel text-gray-400 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* SaaS style cards layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-5xl mx-auto">
          {filteredProjects.map((project) => (
            <motion.div
              layout
              key={project.title}
              className="p-[1px] rounded-2xl bg-gradient-to-br from-white/5 to-white/0 hover:from-blue-500/30 hover:to-purple-500/30 transition-all duration-500 shadow-xl group"
            >
              <div className="bg-darkBg/90 rounded-2xl overflow-hidden flex flex-col justify-between h-full">
                {/* Visual Banner */}
                <div className={`h-48 bg-gradient-to-tr ${project.bannerGradient} relative p-6 flex flex-col justify-between border-b border-white/5 overflow-hidden`}>
                  {/* Grid layout decoration */}
                  <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />
                  
                  <div className="flex justify-between items-start z-10">
                    <span className="px-2.5 py-1 rounded bg-blue-500/10 border border-blue-500/25 text-blue-300 font-mono text-xs uppercase tracking-wider">
                      {project.category}
                    </span>
                    <div className="flex space-x-2">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-full glass-panel text-gray-400 hover:text-white transition-colors"
                        aria-label="GitHub Link"
                      >
                        <FiGithub className="w-4 h-4" />
                      </a>
                      <a
                        href={project.demo}
                        className="p-2 rounded-full glass-panel text-gray-400 hover:text-white transition-colors"
                        aria-label="Demo Link"
                      >
                        <FiExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-white z-10 group-hover:text-blue-400 transition-colors">
                    {project.title}
                  </h3>
                </div>

                {/* Body Content */}
                <div className="p-6 space-y-6 text-left flex-1 flex flex-col justify-between">
                  <div className="space-y-4">
                    <p className="text-gray-400 text-sm leading-relaxed">{project.shortDesc}</p>
                    
                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {project.tech.map((t, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 rounded bg-white/5 border border-white/5 text-gray-400 text-[10px] font-mono"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions Block */}
                  <div className="pt-6 border-t border-white/5 flex justify-end">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-semibold text-white tracking-wide border border-white/10 hover:border-white/20 transition-all flex items-center space-x-1.5"
                    >
                      <FiBookOpen className="w-3.5 h-3.5" />
                      <span>View Case Study</span>
                    </button>
                  </div>
                </div>

              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Case Study Expander Modal Overlay */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 sm:p-6"
          >
            <motion.div
              initial={{ scale: 0.93, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.93, y: 20 }}
              className="w-full max-w-3xl max-h-[85vh] bg-darkBg border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col"
            >
              {/* Modal header */}
              <div className="p-6 bg-black/40 border-b border-white/5 flex justify-between items-center relative">
                <div>
                  <span className="text-[10px] font-bold font-mono text-blue-400 uppercase tracking-widest">
                    Engineering Case Study
                  </span>
                  <h3 className="text-xl font-bold text-white mt-1">{selectedProject.title}</h3>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-2 text-gray-400 hover:text-white bg-white/5 hover:bg-white/10 rounded-full transition-colors"
                  aria-label="Close Case Study"
                >
                  <FiX className="w-5 h-5" />
                </button>
              </div>

              {/* Scrollable details contents */}
              <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-left leading-relaxed">
                {/* 1. Overview */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider font-mono">Overview</h4>
                  <p className="text-sm text-gray-300">{selectedProject.overview}</p>
                </div>

                {/* 2. Problem Statement */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider font-mono">Problem Statement</h4>
                  <p className="text-sm text-gray-300">{selectedProject.problemStatement}</p>
                </div>

                {/* 3. Solution Architecture */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider font-mono">Solution Architecture</h4>
                  <p className="text-sm text-gray-300">{selectedProject.solutionArchitecture}</p>
                </div>

                {/* 4. Key Features list */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider font-mono">Key Features</h4>
                  <ul className="space-y-2">
                    {selectedProject.keyFeatures.map((feat, idx) => (
                      <li key={idx} className="flex items-start text-sm text-gray-300">
                        <FiCheckCircle className="w-4 h-4 text-green-400 mt-0.5 mr-2 flex-shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 5. Outcomes & Impact */}
                <div className="space-y-2 pt-4 border-t border-white/5">
                  <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider font-mono">Outcomes & Impact</h4>
                  <p className="text-sm text-gradient-blue-purple font-semibold">{selectedProject.outcomesImpact}</p>
                </div>
              </div>

              {/* Modal footer actions */}
              <div className="p-4 bg-black/40 border-t border-white/5 flex justify-end space-x-3">
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-lg border border-white/10 hover:border-white/20 hover:bg-white/5 text-xs font-semibold text-gray-300 hover:text-white transition-all flex items-center space-x-2"
                >
                  <FiGithub className="w-4 h-4" />
                  <span>GitHub Repository</span>
                </a>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="px-4 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white transition-all"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;

import React from 'react';
import { FiActivity, FiGitCommit, FiFolder, FiCode, FiAward } from 'react-icons/fi';

const DeveloperAnalytics: React.FC = () => {
  // Mock GitHub contribution grid states
  // We can render 28 columns x 7 rows for a clean tablet/mobile grid layout
  const rows = 7;
  const cols = 30; // Fits well on screen
  
  // Generate levels: 0 (bg-white/5), 1 (bg-green-950), 2 (bg-green-800), 3 (bg-green-600), 4 (bg-green-400)
  const contributionGrid = Array.from({ length: rows * cols }, () => {
    const val = Math.random();
    if (val < 0.3) return 0;
    if (val < 0.6) return 1;
    if (val < 0.8) return 2;
    if (val < 0.95) return 3;
    return 4;
  });

  const getContributionColor = (level: number) => {
    switch (level) {
      case 0: return 'bg-white/5';
      case 1: return 'bg-green-950/80';
      case 2: return 'bg-green-800/80';
      case 3: return 'bg-green-600/90';
      case 4: return 'bg-green-400';
      default: return 'bg-white/5';
    }
  };

  const analyticsStats = [
    { label: 'Total Commits', value: '380+', icon: <FiGitCommit className="w-5 h-5 text-blue-400" /> },
    { label: 'Repositories', value: '18', icon: <FiFolder className="w-5 h-5 text-purple-400" /> },
    { label: 'Tech Learned', value: '14+', icon: <FiCode className="w-5 h-5 text-cyan-400" /> },
    { label: 'Certifications', value: '10+', icon: <FiAward className="w-5 h-5 text-pink-400" /> },
  ];

  // SVG Skill Radar Coordinates Calculator
  // Radar center: 100, 100. Radius: 70
  // Skill axes: Frontend, Backend, Machine Learning, Data Analytics, Prompt Eng, Cloud Platform
  const skills = [
    { subject: 'Frontend', value: 85, angle: 0 },
    { subject: 'Backend', value: 75, angle: 60 },
    { subject: 'Machine Learning', value: 80, angle: 120 },
    { subject: 'Data Analytics', value: 90, angle: 180 },
    { subject: 'Prompt Eng', value: 85, angle: 240 },
    { subject: 'Cloud Platform', value: 75, angle: 300 },
  ];

  const getRadarPoint = (angleDegree: number, value: number) => {
    const angleRad = (angleDegree * Math.PI) / 180;
    const r = (value / 100) * 70; // Map max 100 to radius 70
    const x = 100 + r * Math.cos(angleRad);
    const y = 100 + r * Math.sin(angleRad);
    return `${x},${y}`;
  };

  const getAxisPoint = (angleDegree: number, r: number) => {
    const angleRad = (angleDegree * Math.PI) / 180;
    const x = 100 + r * Math.cos(angleRad);
    const y = 100 + r * Math.sin(angleRad);
    return { x, y };
  };

  const skillPoints = skills.map(s => getRadarPoint(s.angle, s.value)).join(' ');

  // Commit history line points
  const lineData = [15, 30, 20, 45, 60, 35, 70, 85, 95];
  const chartWidth = 300;
  const chartHeight = 120;
  const points = lineData.map((val, idx) => {
    const x = (idx / (lineData.length - 1)) * chartWidth;
    const y = chartHeight - (val / 100) * (chartHeight - 20) - 10;
    return `${x},${y}`;
  }).join(' ');

  return (
    <section id="analytics" className="py-20 px-6 relative overflow-hidden bg-black/10">
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-blue-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto z-10 relative text-left">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold font-mono tracking-tight text-white inline-block relative">
            Developer Analytics
            <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full" />
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto text-sm text-center">
            A real-time overview of commits, repositories, coding activity, and technology metrics.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Metric Cards & GitHub contribution */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Quick Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {analyticsStats.map((stat, idx) => (
                <div
                  key={idx}
                  className="glass-panel p-5 rounded-2xl border border-white/5 hover:border-blue-500/20 transition-all duration-300 flex items-center space-x-4"
                >
                  <div className="p-3 bg-white/5 rounded-xl flex-shrink-0">
                    {stat.icon}
                  </div>
                  <div>
                    <div className="text-xl sm:text-2xl font-bold text-white font-mono">{stat.value}</div>
                    <div className="text-xs text-gray-500 font-medium font-mono">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* GitHub Contribution Graph Display */}
            <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/5 space-y-4">
              <div className="flex justify-between items-center pb-2 border-b border-white/5">
                <div className="flex items-center space-x-2">
                  <FiActivity className="w-5 h-5 text-green-400" />
                  <span className="text-sm font-bold text-white font-mono">GitHub Coding Activity</span>
                </div>
                <span className="text-xs text-gray-500 font-mono">1,824 contributions in last year</span>
              </div>

              {/* Pixel Grid container */}
              <div className="overflow-x-auto pb-2">
                <div 
                  className="grid grid-flow-col gap-[3px]"
                  style={{ gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))`, width: 'max-content' }}
                >
                  {contributionGrid.map((level, idx) => (
                    <div
                      key={idx}
                      className={`w-[10px] h-[10px] rounded-sm ${getContributionColor(level)}`}
                    />
                  ))}
                </div>
              </div>

              <div className="flex justify-between items-center text-[10px] text-gray-500 font-mono pt-1">
                <span>Learn more about my updates</span>
                <div className="flex items-center space-x-1.5">
                  <span>Less</span>
                  <div className="w-[10px] h-[10px] rounded-sm bg-white/5" />
                  <div className="w-[10px] h-[10px] rounded-sm bg-green-950/80" />
                  <div className="w-[10px] h-[10px] rounded-sm bg-green-800/80" />
                  <div className="w-[10px] h-[10px] rounded-sm bg-green-600/90" />
                  <div className="w-[10px] h-[10px] rounded-sm bg-green-400" />
                  <span>More</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Radar Chart & Growth Chart */}
          <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-8">
            
            {/* SVG Radar Chart: Skill Vectors */}
            <div className="glass-panel p-6 rounded-2xl border border-white/5 flex flex-col items-center">
              <h3 className="text-sm font-bold text-white font-mono mb-4 w-full text-left border-b border-white/5 pb-2">
                🛸 Domain Vector Profile
              </h3>
              
              <svg className="w-48 h-48" viewBox="0 0 200 200">
                {/* Background hexagons */}
                {[20, 40, 60, 70].map((r, rIdx) => {
                  const pointsStr = skills.map(s => {
                    const pt = getAxisPoint(s.angle, r);
                    return `${pt.x},${pt.y}`;
                  }).join(' ');
                  return (
                    <polygon
                      key={rIdx}
                      points={pointsStr}
                      className="fill-none stroke-white/5"
                      strokeWidth="1"
                    />
                  );
                })}

                {/* Radar Grid Axes lines */}
                {skills.map((s, idx) => {
                  const pt = getAxisPoint(s.angle, 70);
                  return (
                    <line
                      key={idx}
                      x1="100"
                      y1="100"
                      x2={pt.x}
                      y2={pt.y}
                      className="stroke-white/5"
                      strokeWidth="1"
                    />
                  );
                })}

                {/* Skills filled polygon */}
                <polygon
                  points={skillPoints}
                  className="fill-blue-500/20 stroke-blue-500"
                  strokeWidth="2"
                />

                {/* Points dots */}
                {skills.map((s, idx) => {
                  const ptStr = getRadarPoint(s.angle, s.value);
                  const [cx, cy] = ptStr.split(',');
                  return (
                    <circle
                      key={idx}
                      cx={cx}
                      cy={cy}
                      r="3.5"
                      className="fill-cyan-400 stroke-darkBg"
                      strokeWidth="1.5"
                    />
                  );
                })}

                {/* Radar labels */}
                {skills.map((s, idx) => {
                  const pt = getAxisPoint(s.angle, 84);
                  return (
                    <text
                      key={idx}
                      x={pt.x}
                      y={pt.y}
                      className="fill-gray-400 text-[8px] font-mono text-center"
                      textAnchor="middle"
                      alignmentBaseline="middle"
                    >
                      {s.subject}
                    </text>
                  );
                })}
              </svg>
            </div>

            {/* Commit History Graph */}
            <div className="glass-panel p-6 rounded-2xl border border-white/5 flex flex-col justify-between">
              <div>
                <h3 className="text-sm font-bold text-white font-mono mb-2 w-full text-left border-b border-white/5 pb-2">
                  📈 Commit Frequency
                </h3>
                <p className="text-xs text-gray-500 font-mono mb-4">Monthly commits trends</p>
              </div>

              {/* Sparkline line graph */}
              <div className="w-full h-[120px] bg-black/20 rounded-xl relative overflow-hidden border border-white/5 p-2 flex items-end">
                <svg className="w-full h-full" viewBox={`0 0 ${chartWidth} ${chartHeight}`}>
                  {/* Fill Area underneath sparkline */}
                  <path
                    d={`M 0,${chartHeight} L ${points} L ${chartWidth},${chartHeight} Z`}
                    className="fill-gradient fill-blue-500/10"
                  />
                  {/* Sparkline curve */}
                  <path
                    d={`M ${points}`}
                    className="fill-none stroke-blue-500"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  {/* Grid Lines */}
                  <line x1="0" y1="30" x2={chartWidth} y2="30" className="stroke-white/5" strokeDasharray="3" />
                  <line x1="0" y1="60" x2={chartWidth} y2="60" className="stroke-white/5" strokeDasharray="3" />
                  <line x1="0" y1="90" x2={chartWidth} y2="90" className="stroke-white/5" strokeDasharray="3" />
                </svg>
              </div>

              <div className="flex justify-between items-center text-[10px] text-gray-500 font-mono pt-3">
                <span>Oct</span>
                <span>Dec</span>
                <span>Feb</span>
                <span>Apr</span>
                <span>Jun</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default DeveloperAnalytics;

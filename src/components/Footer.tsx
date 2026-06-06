import React from 'react';
import { FiGithub, FiLinkedin, FiMail, FiArrowUp } from 'react-icons/fi';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Resume', href: '#resume' },
    { name: 'Contact', href: '#contact' },
  ];

  const technologies = [
    'React',
    'TypeScript',
    'Tailwind',
    'Python',
    'Django',
  ];

  const socialLinks = [
    { icon: <FiGithub className="w-4 h-4" />, name: 'GitHub', url: 'https://github.com/SarajitDas62' },
    { icon: <FiLinkedin className="w-4 h-4" />, name: 'LinkedIn', url: 'https://www.linkedin.com/in/sarajitdas/' },
    { icon: <FiMail className="w-4 h-4" />, name: 'Email', url: 'mailto:sarajitdas62@gmail.com' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const id = href.substring(1);
    const element = document.getElementById(id);
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth',
      });
    }
  };

  return (
    <footer className="relative border-t border-white/5 bg-darkBg/80 backdrop-blur-md py-16 px-6 overflow-hidden">
      {/* Background glow orb */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-80 bg-purple-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10 text-left">
        
        {/* Branding summary */}
        <div className="col-span-2 md:col-span-1 space-y-4">
          <h3 className="text-xl font-bold font-mono text-gradient-blue-purple">Sarajit Das</h3>
          <p className="text-gray-400 text-xs leading-relaxed max-w-xs">
            Building the future through code, data, and innovation. Dedicated to AI, Data Analytics, and Full-Stack Engineering.
          </p>
        </div>

        {/* Quick Links Column */}
        <div className="space-y-4">
          <h4 className="text-xs font-bold text-white uppercase tracking-widest font-mono">Quick Links</h4>
          <ul className="space-y-2.5">
            {quickLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="text-gray-400 hover:text-blue-400 text-xs transition-colors duration-200"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Tech Stacks Column */}
        <div className="space-y-4">
          <h4 className="text-xs font-bold text-white uppercase tracking-widest font-mono">Technologies</h4>
          <ul className="space-y-2.5">
            {technologies.map((tech) => (
              <li key={tech} className="text-gray-400 text-xs">
                {tech}
              </li>
            ))}
          </ul>
        </div>

        {/* Social channels column */}
        <div className="space-y-4">
          <h4 className="text-xs font-bold text-white uppercase tracking-widest font-mono">Social Links</h4>
          <ul className="space-y-2.5">
            {socialLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-blue-400 text-xs flex items-center space-x-2 transition-colors duration-200"
                >
                  {link.icon}
                  <span>{link.name}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

      </div>

      {/* Back to top bottom line */}
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/5 flex justify-between items-center text-gray-500 text-xs font-mono">
        <p>&copy; {new Date().getFullYear()} Sarajit Das. All rights reserved.</p>
        
        <button
          onClick={scrollToTop}
          className="p-3 rounded-full bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-500/20 hover:scale-110 active:scale-95 transition-all duration-300 group"
          aria-label="Back to top"
        >
          <FiArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
        </button>
      </div>
    </footer>
  );
};

export default Footer;

import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { FiMail, FiPhone, FiMapPin, FiSend, FiGithub, FiLinkedin, FiCheck } from 'react-icons/fi';

const Contact: React.FC = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formRef.current) return;

    setStatus('sending');
    setStatusMessage('Sending your message...');

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID || '';
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '';
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '';

    // If EmailJS keys are not provided, simulate sending (makes it recruiter-ready and easy to test)
    if (!serviceId || !templateId || !publicKey) {
      console.log('EmailJS keys missing. Form data submitted:', formData);
      setTimeout(() => {
        setStatus('success');
        setStatusMessage('Message simulated successfully! (Please configure EmailJS environment variables for real email delivery).');
        setFormData({ name: '', email: '', phone: '', message: '' });
      }, 1500);
      return;
    }

    try {
      const result = await emailjs.sendForm(
        serviceId,
        templateId,
        formRef.current,
        publicKey
      );

      if (result.text === 'OK') {
        setStatus('success');
        setStatusMessage('Thank you! Your message has been sent successfully.');
        setFormData({ name: '', email: '', phone: '', message: '' });
      } else {
        throw new Error(result.text);
      }
    } catch (err: any) {
      console.error('EmailJS Error:', err);
      setStatus('error');
      setStatusMessage('Oops! Something went wrong. Please try again later or email me directly.');
    }
  };

  const contactInfo = [
    {
      icon: <FiMail className="w-5 h-5 text-blue-400" />,
      title: 'Email',
      value: 'sarajitdas62@gmail.com',
      href: 'mailto:sarajitdas62@gmail.com',
    },
    {
      icon: <FiPhone className="w-5 h-5 text-purple-400" />,
      title: 'Phone',
      value: '+91 8414861716',
      href: 'tel:+918414861716',
    },
    {
      icon: <FiMapPin className="w-5 h-5 text-cyan-400" />,
      title: 'Location',
      value: 'Kolkata, India',
      href: 'https://maps.google.com/?q=Kolkata,India',
    },
  ];

  const socialLinks = [
    {
      icon: <FiLinkedin className="w-5 h-5" />,
      url: 'https://www.linkedin.com/in/sarajitdas/',
      label: 'LinkedIn',
    },
    {
      icon: <FiGithub className="w-5 h-5" />,
      url: 'https://github.com/SarajitDas62',
      label: 'GitHub',
    },
  ];

  const openToRoles = [
    'Internships',
    'Freelance Projects',
    'Collaborations',
    'Open Source Contributions',
  ];

  return (
    <section id="contact" className="py-20 px-6 relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-blue-600/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto z-10 relative">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold font-mono tracking-tight text-white inline-block relative">
            Get In Touch
            <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full" />
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto text-sm text-center">
            Interested in working together, discussing data insights, or looking to recruit? Leave a message below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-5xl mx-auto items-start">
          
          {/* Left Column: Contact info & open-to tags */}
          <div className="lg:col-span-5 space-y-8">
            <div className="glass-panel p-8 rounded-2xl border border-white/5 space-y-6">
              
              {/* Availability tag & Open to */}
              <div className="space-y-4 text-left">
                <div className="inline-flex items-center space-x-2 bg-green-500/10 border border-green-500/20 px-3 py-1 rounded-full text-green-400 text-xs font-semibold font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-ping" />
                  <span>🟢 Usually responds within 24 hours</span>
                </div>
                
                <h3 className="text-xl font-bold text-white">Open To</h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2 pt-1">
                  {openToRoles.map((role, idx) => (
                    <div key={idx} className="flex items-center space-x-2.5 text-sm text-gray-300">
                      <FiCheck className="w-4 h-4 text-green-400 flex-shrink-0" />
                      <span>{role}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-6 pt-4 border-t border-white/5">
                {contactInfo.map((info, idx) => (
                  <a
                    key={idx}
                    href={info.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-4 group p-2 -m-2 rounded-xl hover:bg-white/5 transition-all duration-350"
                  >
                    <div className="p-3 bg-white/5 rounded-xl group-hover:scale-110 transition-transform">
                      {info.icon}
                    </div>
                    <div className="text-left">
                      <h4 className="text-xs font-bold text-gray-500 uppercase tracking-widest font-mono">{info.title}</h4>
                      <p className="text-sm font-semibold text-gray-200 group-hover:text-blue-400 transition-colors">
                        {info.value}
                      </p>
                    </div>
                  </a>
                ))}
              </div>

              {/* Social networking connections */}
              <div className="pt-6 border-t border-white/5 space-y-3 text-left">
                <h4 className="text-xs font-bold text-gray-500 uppercase tracking-widest font-mono">Connect With Me</h4>
                <div className="flex space-x-4">
                  {socialLinks.map((link, idx) => (
                    <a
                      key={idx}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-full glass-panel text-gray-400 hover:text-blue-400 hover:scale-110 transition-all duration-300"
                      aria-label={link.label}
                    >
                      {link.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact form */}
          <div className="lg:col-span-7">
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="glass-panel p-8 rounded-2xl border border-white/5 space-y-6 shadow-xl relative"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2 text-left">
                  <label htmlFor="name" className="text-xs font-bold text-gray-400 uppercase tracking-wider font-mono">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="w-full bg-black/45 border border-white/10 rounded-xl px-4 py-3 text-sm text-gray-200 placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all duration-300"
                  />
                </div>

                <div className="space-y-2 text-left">
                  <label htmlFor="email" className="text-xs font-bold text-gray-400 uppercase tracking-wider font-mono">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    className="w-full bg-black/45 border border-white/10 rounded-xl px-4 py-3 text-sm text-gray-200 placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all duration-300"
                  />
                </div>
              </div>

              <div className="space-y-2 text-left">
                <label htmlFor="phone" className="text-xs font-bold text-gray-400 uppercase tracking-wider font-mono">
                  Phone Number (Optional)
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 9876543210"
                  className="w-full bg-black/45 border border-white/10 rounded-xl px-4 py-3 text-sm text-gray-200 placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all duration-300"
                />
              </div>

              <div className="space-y-2 text-left">
                <label htmlFor="message" className="text-xs font-bold text-gray-400 uppercase tracking-wider font-mono">
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  className="w-full mt-2 bg-black/45 border border-white/10 rounded-xl px-4 py-3 text-sm text-gray-200 placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all duration-300 resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold shadow-lg shadow-blue-500/20 hover:shadow-purple-500/30 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:translate-y-0 transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <span>{status === 'sending' ? 'Sending...' : 'Send Message'}</span>
                <FiSend className="w-4 h-4" />
              </button>

              {status !== 'idle' && (
                <div
                  className={`p-4 rounded-xl text-xs font-medium border text-left ${
                    status === 'success'
                      ? 'bg-green-500/10 border-green-500/25 text-green-400'
                      : status === 'error'
                      ? 'bg-red-500/10 border-red-500/25 text-red-400'
                      : 'bg-blue-500/10 border-blue-500/25 text-blue-400'
                  }`}
                >
                  {statusMessage}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

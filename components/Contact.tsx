import React from 'react';
import { motion } from 'framer-motion';
import { ContentData } from '../types';
import { Mail, Phone, MapPin, Linkedin, Github } from 'lucide-react';
import { CONTACT_INFO } from '../constants';

interface ContactProps {
  content: ContentData['contact'];
}

const Contact: React.FC<ContactProps> = ({ content }) => {
  const contactItems = [
    { icon: Mail, label: 'Email', value: CONTACT_INFO.email },
    { icon: Phone, label: 'Phone', value: CONTACT_INFO.phone },
    { icon: MapPin, label: 'Location', value: CONTACT_INFO.location },
  ];

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-[#0e0f1a]">
      {/* Background glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-pink-500/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-1/4 right-1/4 w-[300px] h-[300px] bg-blue-500/8 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">

        {/* Tag */}
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-block text-xs font-semibold tracking-widest uppercase text-pink-500 bg-pink-500/10 border border-pink-500/20 rounded-full px-4 py-1 mb-6"
        >
          Get in touch
        </motion.span>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.05 }}
          className="text-5xl md:text-6xl font-bold text-white mb-4 leading-tight"
        >
          {content.title} <span className="text-pink-500">.</span>
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-gray-400 text-lg mb-6 leading-relaxed"
        >
          {content.subtitle}
        </motion.p>

        {/* Availability badge */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="inline-flex items-center gap-2 text-sm text-gray-500 mb-12"
        >
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          Available for freelance &amp; full-time roles
        </motion.div>

        {/* Contact cards */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10"
        >
          {contactItems.map(({ icon: Icon, label, value }) => (
            <div
              key={label}
              className="flex flex-col items-center gap-3 bg-white/[0.03] border border-white/[0.07] rounded-2xl px-4 py-7 hover:bg-white/[0.06] hover:border-pink-500/25 transition-all duration-300"
            >
              <div className="w-13 h-13 flex items-center justify-center rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 p-3">
                <Icon size={20} />
              </div>
              <span className="text-[11px] font-semibold tracking-widest uppercase text-gray-600">
                {label}
              </span>
              <span className="text-sm text-gray-300 break-all text-center leading-snug">
                {value}
              </span>
            </div>
          ))}
        </motion.div>

        {/* Divider */}
        <div className="w-14 h-px bg-white/[0.08] mx-auto mb-9" />

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="flex justify-center gap-3 mb-16"
        >
          <a
            href="https://www.linkedin.com/in/ramy-medjoubi-60a39a316?utm_source=share_via&utm_content=profile&utm_medium=member_android"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/[0.04] border border-white/10 text-gray-400 text-sm font-medium hover:text-white hover:border-white/25 hover:bg-white/[0.08] transition-all duration-200"
          >
            <Linkedin size={18} />
            LinkedIn
          </a>
          <a
            href="https://github.com/ramymedjoubi/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/[0.04] border border-white/10 text-gray-400 text-sm font-medium hover:text-white hover:border-white/25 hover:bg-white/[0.08] transition-all duration-200"
          >
            <Github size={18} />
            GitHub
          </a>
        </motion.div>

        {/* Footer */}
        <div className="pt-7 border-t border-white/[0.06] text-sm text-gray-700">
          <p>&copy; {new Date().getFullYear()} Medjoubi Mohamed Ramy. All rights reserved.</p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
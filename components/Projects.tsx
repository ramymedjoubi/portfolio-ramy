import React from 'react';
import { motion } from 'framer-motion';
import { ContentData } from '../types';
import { ArrowUpRight, Lock } from 'lucide-react';

interface ProjectsProps {
    content: ContentData['projects'];
}

const PROJECT_ICONS: Record<string, string> = {
    'Site web Cristor': '🌐',
    'Proxima services Installer': '📱',
    'E-Faciliti': '🏦',
    'Condor Immo': '🏠',
};

const getTechStyles = (tech: string) => {
    const t = tech.toLowerCase();
    if (t.includes('react') || t.includes('next') || t.includes('typescript') || t.includes('javascript') || t.includes('flutter') || t.includes('dart'))
        return 'text-blue-300 bg-blue-500/10 border-blue-500/20';
    if (t.includes('node') || t.includes('database') || t.includes('data') || t.includes('sql') || t.includes('firebase'))
        return 'text-emerald-300 bg-emerald-500/10 border-emerald-500/20';
    if (t.includes('python') || t.includes('ai ') || t.includes('artificial') || t.includes('php'))
        return 'text-amber-300 bg-amber-500/10 border-amber-500/20';
    if (t.includes('seo') || t.includes('marketing') || t.includes('analytics') || t.includes('ads'))
        return 'text-purple-300 bg-purple-500/10 border-purple-500/20';
    if (t.includes('css') || t.includes('design') || t.includes('ui') || t.includes('ux') || t.includes('tailwind'))
        return 'text-pink-300 bg-pink-500/10 border-pink-500/20';
    return 'text-gray-300 bg-white/5 border-white/10';
};

interface ProjectItem {
    title: string;
    role: string;
    description: string;
    tech: string[];
    link?: string;
    image?: string;
}

const Projects: React.FC<ProjectsProps> = ({ content }) => {
    return (
        <section id="projects" className="py-20 bg-[#0b0c15]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                        {content.title}
                    </h2>
                    <div className="w-20 h-1 bg-gradient-to-r from-pink-500 to-blue-500 mx-auto rounded-full" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {(content.items as ProjectItem[]).map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="group glass-panel rounded-2xl overflow-hidden hover:border-pink-500/30 transition-all duration-300 flex flex-col"
                        >
                            {/* Image or placeholder */}
                            {project.image ? (
                                <div className="relative w-full h-52 bg-slate-950/40 overflow-hidden flex items-center justify-center border-b border-white/5">
                                    {/* Blurred background glow for a premium feel */}
                                    <div 
                                        className="absolute inset-0 bg-cover bg-center filter blur-xl opacity-25 scale-110 pointer-events-none"
                                        style={{ backgroundImage: `url(${project.image})` }}
                                    />
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="relative z-10 max-h-full max-w-full object-contain p-3 transition-transform duration-500 group-hover:scale-105"
                                    />
                                </div>
                            ) : (
                                <div className="w-full h-52 bg-gradient-to-br from-pink-500/8 to-blue-500/8 border-b border-white/5 flex items-center justify-center">
                                    <span className="text-5xl opacity-20 select-none">
                                        {PROJECT_ICONS[project.title] ?? '💼'}
                                    </span>
                                </div>
                            )}

                            {/* Card body */}
                            <div className="p-8 flex flex-col flex-1">
                                <div className="flex justify-between items-start mb-6">
                                    {/* Icon */}
                                    <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-pink-500/20 to-blue-500/20 border border-white/10 group-hover:scale-110 transition-transform duration-300 text-xl">
                                        {PROJECT_ICONS[project.title] ?? '💼'}
                                    </div>

                                    {/* Link or internal badge */}
                                    {project.link ? (
                                        <a
                                            href={project.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center justify-center w-9 h-9 rounded-lg border border-white/10 text-gray-400 hover:text-white hover:border-white/30 transition-all"
                                            aria-label={`Voir ${project.title}`}
                                        >
                                            <ArrowUpRight className="w-4 h-4" />
                                        </a>
                                    ) : (
                                        <span className="flex items-center gap-1.5 text-xs text-gray-500 bg-white/[0.04] border border-white/[0.08] rounded-md px-2.5 py-1.5">
                                            <Lock className="w-3 h-3" />
                                            Interne
                                        </span>
                                    )}
                                </div>

                                <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-pink-500 group-hover:to-blue-500 transition-all">
                                    {project.title}
                                </h3>
                                <p className="text-blue-400 text-sm font-medium mb-4">{project.role}</p>
                                <p className="text-gray-400 mb-6 leading-relaxed flex-1">{project.description}</p>

                                <div className="flex flex-wrap gap-2 mt-auto">
                                    {project.tech.map((tech, i) => (
                                        <span
                                            key={i}
                                            className={`px-3 py-1 text-xs font-medium rounded-full border ${getTechStyles(tech)}`}
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
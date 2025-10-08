import React from 'react';
import { motion } from 'framer-motion';
import { GithubIcon } from 'lucide-react';
interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tags: string[];
  demoLink: string;
  codeLink: string;
}
interface ProjectCardProps {
  project: Project;
}
export const ProjectCard: React.FC<ProjectCardProps> = ({
  project
}) => {
  return <motion.div whileHover={{
    y: -5
  }} className="bg-[#1a1a2e] rounded-xl overflow-hidden border border-indigo-900/30 shadow-lg shadow-purple-900/10 relative group">
      <div className="absolute inset-0 bg-gradient-to-b from-purple-600/0 to-indigo-900/90 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"></div>
      <div className="h-48 overflow-hidden">
        <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
      </div>
      <div className="p-6 relative z-20">
        <h3 className="text-xl font-bold mb-2 text-white">{project.title}</h3>
        <p className="text-gray-400 mb-4 text-sm">{project.description}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags.map((tag, index) => <motion.span key={index} initial={{
          opacity: 0,
          scale: 0.8
        }} animate={{
          opacity: 1,
          scale: 1
        }} transition={{
          duration: 0.3,
          delay: index * 0.1
        }} className="text-xs bg-indigo-900/50 text-purple-300 px-2 py-1 rounded-md border border-purple-500/20">
              {tag}
            </motion.span>)}
        </div>
        <motion.a whileHover={{
        scale: 1.05
      }} whileTap={{
        scale: 0.95
      }} href={project.codeLink} className="inline-flex items-center gap-1 text-sm text-purple-400 hover:text-purple-300 bg-indigo-900/30 px-3 py-2 rounded-md border border-purple-500/20">
          <GithubIcon size={16} />
          View Project
        </motion.a>
      </div>
      <div className="absolute top-3 right-3 z-20">
        <div className="bg-indigo-900/70 p-2 rounded-full border border-purple-500/30">
          <span className="block h-2 w-2 rounded-full bg-purple-400"></span>
        </div>
      </div>
    </motion.div>;
};
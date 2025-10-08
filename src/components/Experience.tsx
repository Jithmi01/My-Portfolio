import React from 'react';
import { motion } from 'framer-motion';
import { BriefcaseIcon, CalendarIcon, CheckCircleIcon, AwardIcon, StarIcon } from 'lucide-react';
export const Experience = () => {
  const experiences = [{
    id: 1,
    role: 'Software Developer Intern (Frontend)',
    company: 'Sri Lanka Telecom (SLT Digital Lab)',
    period: '2025 feb - 2025 aug',
    description: 'Developed the frontend of Call Center Connect, an AI-assisted platform for call center operations. Designed UI components, ensured responsiveness, and integrated frontend with backend APIs and AI modules.',
    technologies: ['React', 'JavaScript', 'HTML', 'CSS', 'Bootstrap', 'REST APIs'],
    achievements: [
        'Implemented interactive dashboards for real-time call monitoring',
        'Enhanced UI performance, reducing page load times by 25%',
        'Collaborated with AI team to display predictive analytics to call agents'
    ],
    // highlight: 'Real-time Dashboard Development'
  }, {
    id: 2,
    role: 'Software Developer Intern (Frontend)',
    company: 'Sri Lanka Telecom (SLT Digital Lab)',
    period: '2025 feb - 2025 aug',
    description: 'Worked on the frontend for Raccoon AI (EKB), an AI-powered knowledge base platform. Focused on building intuitive UI for users to access and interact with AI-driven insights.',
    technologies: ['React', 'JavaScript', 'HTML', 'CSS', 'REST APIs', 'AI integration'],
    achievements: [
        'Created dynamic interfaces for AI-generated content',
        'Integrated frontend with AI models for real-time suggestions',
        'Improved user navigation and accessibility across the platform'
    ],
    
  }, {
    id: 3,
    role: 'Software Developer Intern (Frontend)',
    company: 'Sri Lanka Telecom (SLT Digital Lab)',
    period: '2025 feb - 2025 aug',
    description: 'Developed the frontend for Agents Store, a platform for managing and accessing AI-enhanced services. Responsible for UI/UX design, frontend-backend integration, and responsiveness improvements.',
    technologies: ['React', 'JavaScript', 'HTML', 'CSS', 'Bootstrap', 'REST APIs'],
    achievements: [
        'Implemented seamless navigation and responsive design for multiple device sizes',
        'Integrated backend APIs for real-time data display',
        'Collaborated with AI engineers to visualize analytics results for agents'
    ],
  }];
  return <section id="experience" className="py-20">
      <motion.div initial={{
      opacity: 0,
      y: 20
    }} whileInView={{
      opacity: 1,
      y: 0
    }} viewport={{
      once: true
    }} transition={{
      duration: 0.6
    }} className="mb-12 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          <span className="bg-gradient-to-r from-purple-400 to-indigo-400 text-transparent bg-clip-text">
            Professional Journey
          </span>
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-indigo-500 mx-auto mb-6"></div>
        <p className="text-gray-400 max-w-xl mx-auto">
          My career path and significant contributions that have shaped my
          expertise and professional growth.
        </p>
      </motion.div>
      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-purple-500 to-indigo-500"></div>
        {/* Experience items */}
        <div className="space-y-16">
          {experiences.map((exp, index) => <div key={exp.id} className="relative">
              <motion.div initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.5,
            delay: index * 0.1
          }} className={`flex flex-col md:flex-row ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                {/* Timeline dot with animation */}
                <motion.div initial={{
              scale: 0,
              opacity: 0
            }} whileInView={{
              scale: 1,
              opacity: 1
            }} viewport={{
              once: true
            }} transition={{
              duration: 0.5,
              delay: 0.2
            }} className="absolute left-0 md:left-1/2 transform -translate-x-1/2 w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 to-indigo-500 z-10 flex items-center justify-center border-2 border-indigo-900">
                  <BriefcaseIcon size={18} className="text-white" />
                </motion.div>
                {/* Content */}
                <div className="w-full md:w-1/2 pl-8 md:pl-0 md:px-8">
                  <div className="bg-[#1a1a2e] p-6 rounded-xl border border-indigo-900/30 shadow-lg shadow-purple-900/10 relative overflow-hidden">
                    {/* Highlight badge */}
                    <div className="absolute -right-10 top-5 transform rotate-45 bg-gradient-to-r from-purple-500 to-indigo-600 text-xs text-white px-10 py-1">
                      {exp.highlight}
                    </div>
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-white">
                          {exp.role}
                        </h3>
                        <h4 className="text-purple-400">{exp.company}</h4>
                      </div>
                      <div className="flex items-center text-gray-400 text-sm bg-indigo-900/30 px-2 py-1 rounded-md">
                        <CalendarIcon size={14} className="mr-1" />
                        {exp.period}
                      </div>
                    </div>
                    <p className="text-gray-400 mb-4">{exp.description}</p>
                    {/* Key achievements */}
                    <div className="mb-4">
                      <h5 className="text-sm font-semibold text-purple-300 mb-2">
                        Key Achievements:
                      </h5>
                      <ul className="space-y-2">
                        {exp.achievements.map((achievement, i) => <motion.li key={i} initial={{
                      opacity: 0,
                      x: -10
                    }} whileInView={{
                      opacity: 1,
                      x: 0
                    }} viewport={{
                      once: true
                    }} transition={{
                      duration: 0.3,
                      delay: 0.1 * i + 0.3
                    }} className="flex items-start text-sm text-gray-400">
                            <CheckCircleIcon size={14} className="text-purple-400 mr-2 mt-1 flex-shrink-0" />
                            <span>{achievement}</span>
                          </motion.li>)}
                      </ul>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, i) => <span key={i} className="text-xs bg-indigo-900/50 text-purple-300 px-2 py-1 rounded-md">
                          {tech}
                        </span>)}
                    </div>
                  </div>
                </div>
                {/* Empty space for timeline alignment */}
                <div className="hidden md:block w-1/2"></div>
              </motion.div>
            </div>)}
        </div>
      </div>
      
    </section>;
};
import React from 'react';
import { motion } from 'framer-motion';
import { Code2Icon, FileTypeIcon, LayoutIcon, ServerIcon, DatabaseIcon, GitBranchIcon, ContainerIcon, CloudIcon, GitPullRequestIcon, PencilRulerIcon, BracketsIcon, BoxesIcon, MonitorIcon, FramerIcon } from 'lucide-react';
export const Skills = () => {
  const skillCategories = [{
    title: 'Programming Languages',
    skills: [{
      name: 'JavaScript',
      icon: <Code2Icon className="text-yellow-400" />
    }, {
      name: 'TypeScript',
      icon: <FileTypeIcon className="text-blue-400" />
    }, {
      name: 'Python',
      icon: <BracketsIcon className="text-green-400" />
    }, {
      name: 'Java',
      icon: <BoxesIcon className="text-orange-400" />
    }]
  }, {
    title: 'Frontend',
    skills: [{
      name: 'React',
      icon: <FramerIcon className="text-blue-400" />
    },  {
      name: 'HTML5 & CSS3',
      icon: <MonitorIcon className="text-orange-400" />
    }, {
      name: 'Tailwind CSS',
      icon: <LayoutIcon className="text-sky-400" />
    }, {
      name: 'Redux',
      icon: <BoxesIcon className="text-purple-400" />
    }]
  }, {
    title: 'Backend',
    skills: [{
      name: 'Node.js',
      icon: <ServerIcon className="text-green-400" />
    }, {
      name: 'Express',
      icon: <ServerIcon className="text-gray-400" />
    }, {
      name: 'Django',
      icon: <DatabaseIcon className="text-green-600" />
    }, {
      name: '.NET',
      icon: <BoxesIcon className="text-blue-500" />
    }, {
      name: 'GraphQL',
      icon: <DatabaseIcon className="text-pink-400" />
    }]
  }, {
    title: 'Tools & Technologies',
    skills: [{
      name: 'Git',
      icon: <GitBranchIcon className="text-orange-500" />
    }, {
      name: 'Docker',
      icon: <ContainerIcon className="text-blue-400" />
    }, {
      name: 'AWS',
      icon: <CloudIcon className="text-yellow-500" />
    }, {
      name: 'CI/CD',
      icon: <GitPullRequestIcon className="text-green-500" />
    }, {
      name: 'Figma',
      icon: <PencilRulerIcon className="text-purple-400" />
    }]
  }];
  return <section id="skills" className="py-20">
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
            Skills & Expertise
          </span>
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-indigo-500 mx-auto mb-6"></div>
        <p className="text-gray-400 max-w-xl mx-auto">
          My technical skills and proficiency in various programming languages,
          frameworks, and tools.
        </p>
      </motion.div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {skillCategories.map((category, categoryIndex) => <motion.div key={category.title} initial={{
        opacity: 0,
        y: 20
      }} whileInView={{
        opacity: 1,
        y: 0
      }} viewport={{
        once: true
      }} transition={{
        duration: 0.5,
        delay: categoryIndex * 0.1
      }} className="bg-[#1a1a2e] p-6 rounded-xl border border-indigo-900/30 shadow-lg shadow-purple-900/10">
            <h3 className="text-xl font-bold mb-6 text-purple-400">
              {category.title}
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {category.skills.map((skill, index) => <motion.div key={skill.name} initial={{
            opacity: 0,
            scale: 0.8
          }} whileInView={{
            opacity: 1,
            scale: 1
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.4,
            delay: index * 0.1
          }} whileHover={{
            y: -5
          }} className="flex flex-col items-center justify-center bg-indigo-900/20 p-4 rounded-lg border border-indigo-800/30">
                  <div className="mb-3 p-3 bg-[#0f172a] rounded-full">
                    {skill.icon}
                  </div>
                  <span className="text-gray-300 text-sm text-center">
                    {skill.name}
                  </span>
                </motion.div>)}
            </div>
          </motion.div>)}
      </div>
    </section>;
};
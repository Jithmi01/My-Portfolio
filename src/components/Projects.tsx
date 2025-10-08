import React from 'react';
import { motion } from 'framer-motion';
import { ProjectCard } from './ProjectCard';
export const Projects = () => {
  const projects = [{
    id: 1,
    title: 'Social Support & Skill Development Platform',
    description: 'Developed key modules like the Donation Management System and Career Path Support Feature, focusing on frontend development, user login, and delivering a smooth, user-friendly experience.',
    image: 'https://images.unsplash.com/photo-1555421689-491a97ff2040?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1740&q=80',
    tags: ['React', 'Node.js','Express', 'MongoDB', 'GitHub','API'],
    demoLink: '#',
    codeLink: 'https://github.com/Jithmi01/EmployeeManagement'
  }, {
    id: 2,
    title: 'Online Help Desk',
    description: 'Designed and implemented comprehensive Help Desk functionality, including agent login and registration, as well as robust article management features with capabilities to insert, update, and delete article categories for efficient content organization.',
    image: 'https://images.unsplash.com/photo-1611224885990-ab7363d1f2a9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1739&q=80',
    tags: ['Java', 'JSP', 'JDBC', 'HTML/CSS','Bootstrap','Apache Tomcat' ],
    demoLink: '#',
    codeLink: '#'
  }, {
    id: 3,
    title: 'Gym Management System',
    description: 'Employee Management" function, developed Employee Registration, Leave Management, Generate Salary Reports operations in the Admin side and Employee Login, Attendance Mark and Leave Requests operations in Employee side',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1740&q=80',
    tags: ['React', 'Node.js','Express', 'MongoDB', 'GitHub'],
    demoLink: '#',
    codeLink: '#'
  }, {
    id: 4,
    title: 'Lung Cancer Detection Using Deep Learning [Present]',
    description: 'Developing a lung cancer identification system using deep learning and image processing techniques, with a strong focus on enhancing CT image quality and improving the accuracy of cancer detection for early and reliable diagnosis.',
    image: 'https://images.unsplash.com/photo-1610563166150-b34df4f3bcd6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1740&q=80',
    tags: ['Deep Learning', 'React', 'GitHub'],
    demoLink: '#',
    codeLink: '#'
  }];
  return <section id="projects" className="py-20">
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
            Featured Projects
          </span>
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-indigo-500 mx-auto mb-6"></div>
        <p className="text-gray-400 max-w-xl mx-auto">
          Innovative solutions crafted with passion and precision. Each project
          represents a unique challenge overcome through creativity and
          technical expertise.
        </p>
      </motion.div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project, index) => <motion.div key={project.id} initial={{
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
      }}>
            <ProjectCard project={project} />
          </motion.div>)}
      </div>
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
      delay: 0.3
    }} className="mt-12 text-center">
        <div className="inline-block bg-gradient-to-r from-purple-500/20 to-indigo-500/20 p-1 rounded-lg">
          <p className="text-purple-300 text-sm px-4 py-2">
            <span className="font-semibold">+5 more projects</span> available
            in my GitHub repository
          </p>
        </div>
      </motion.div>
    </section>;
};
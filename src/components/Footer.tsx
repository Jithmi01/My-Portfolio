import React from 'react';
import { motion } from 'framer-motion';
import { GithubIcon, LinkedinIcon, TwitterIcon, MailIcon, PhoneIcon, MapPinIcon } from 'lucide-react';
export const Footer = () => {
  return <footer id="contact" className="bg-[#0a0a1a] py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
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
              Get In Touch
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-indigo-500 mx-auto mb-6"></div>
          <p className="text-gray-400 max-w-xl mx-auto">
            Feel free to reach out for collaborations or just a friendly chat.
            I'll get back to you as soon as possible!
          </p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.6,
          delay: 0.1
        }} className="flex flex-col items-center md:items-start">
            <h3 className="text-xl font-bold mb-4 text-white">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-center text-gray-400 hover:text-purple-400 transition-colors">
                <MailIcon size={18} className="mr-2" />
                <a href="mailto:your.email@example.com">
                  your.email@example.com
                </a>
              </div>
              <div className="flex items-center text-gray-400 hover:text-purple-400 transition-colors">
                <PhoneIcon size={18} className="mr-2" />
                <a href="tel:+1234567890">+1 (234) 567-890</a>
              </div>
              <div className="flex items-center text-gray-400">
                <MapPinIcon size={18} className="mr-2" />
                <span>San Francisco, CA</span>
              </div>
            </div>
          </motion.div>
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.6,
          delay: 0.2
        }} className="flex flex-col items-center md:items-start">
            <h3 className="text-xl font-bold mb-4 text-white">Connect</h3>
            <div className="flex space-x-4">
              <motion.a href="#" whileHover={{
              y: -3
            }} className="text-gray-400 hover:text-purple-400 transition-colors">
                <GithubIcon size={24} />
              </motion.a>
              <motion.a href="#" whileHover={{
              y: -3
            }} className="text-gray-400 hover:text-purple-400 transition-colors">
                <LinkedinIcon size={24} />
              </motion.a>
              <motion.a href="#" whileHover={{
              y: -3
            }} className="text-gray-400 hover:text-purple-400 transition-colors">
                <TwitterIcon size={24} />
              </motion.a>
            </div>
          </motion.div>
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.6,
          delay: 0.3
        }} className="col-span-1 md:col-span-2 lg:col-span-1">
            <h3 className="text-xl font-bold mb-4 text-white text-center md:text-left">
              Quick Links
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <a href="#home" className="text-gray-400 hover:text-purple-400 transition-colors">
                Home
              </a>
              <a href="#projects" className="text-gray-400 hover:text-purple-400 transition-colors">
                Projects
              </a>
              <a href="#experience" className="text-gray-400 hover:text-purple-400 transition-colors">
                Experience
              </a>
              <a href="#skills" className="text-gray-400 hover:text-purple-400 transition-colors">
                Skills
              </a>
            </div>
          </motion.div>
        </div>
        <div className="mt-16 pt-8 border-t border-indigo-900/30 text-center">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Your Name. All rights reserved.
          </p>
        </div>
      </div>
    </footer>;
};
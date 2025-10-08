import React from 'react';
import { motion } from 'framer-motion';
import { DownloadIcon, GithubIcon, LinkedinIcon, TwitterIcon } from 'lucide-react';
import profile from '../assets/new.jpg';
export const Hero = () => {
  return <section id="home" className="pt-32 pb-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div initial={{
        opacity: 0,
        y: 20
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.6
      }}>
          <div className="space-y-6">
            <h2 className="text-xl text-purple-400 font-medium">Hello, I'm</h2>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold">
              <span className="bg-gradient-to-r from-purple-400 to-indigo-400 text-transparent bg-clip-text">
                Jithmi Chathurangika
              </span>
            </h1>
            <h3 className="text-2xl md:text-3xl text-gray-300">
              4th Year Undergraduate 
            </h3>
            <p className="text-gray-400 max-w-lg">
              I'm passionate about creating beautiful, functional, and
              user-friendly websites and applications. With expertise in modern
              web technologies, I build solutions that make a difference.
            </p>
            <div className="flex items-center space-x-4">
              <motion.button whileHover={{
              scale: 1.05
            }} whileTap={{
              scale: 0.95
            }} className="bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 px-6 py-3 rounded-lg font-medium flex items-center gap-2">
                <DownloadIcon size={18} />
                Download CV
              </motion.button>
              <div className="flex items-center space-x-3">
                <motion.a href="#" whileHover={{
                y: -3,
                color: '#6366f1'
              }} className="text-gray-400 hover:text-white transition-colors">
                  <GithubIcon size={22} />
                </motion.a>
                <motion.a href="#" whileHover={{
                y: -3,
                color: '#6366f1'
              }} className="text-gray-400 hover:text-white transition-colors">
                  <LinkedinIcon size={22} />
                </motion.a>
                <motion.a href="#" whileHover={{
                y: -3,
                color: '#6366f1'
              }} className="text-gray-400 hover:text-white transition-colors">
                  <TwitterIcon size={22} />
                </motion.a>
              </div>
            </div>
          </div>
        </motion.div>
        <motion.div initial={{
        opacity: 0,
        scale: 0.9
      }} animate={{
        opacity: 1,
        scale: 1
      }} transition={{
        duration: 0.6,
        delay: 0.2
      }} className="flex justify-center lg:justify-end">
          <div className="relative">
            <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-purple-500 to-indigo-500 blur-lg opacity-70"></div>
            <img src={profile} alt="Your Name" className="w-64 h-64 sm:w-80 sm:h-80 object-cover rounded-full border-4 border-indigo-900 relative z-10" />
          </div>
        </motion.div>
      </div>
    </section>;
};
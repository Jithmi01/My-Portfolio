import React from 'react';
import { motion } from 'framer-motion';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Skills } from './components/Skills';
import { Footer } from './components/Footer';
export function App() {
  return <div className="bg-gradient-to-br from-[#0f172a] to-[#1e1b4b] min-h-screen text-white">
      <Header />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <Hero />
        <Projects />
        <Experience />
        <Skills />
      </main>
      <Footer />
    </div>;
}
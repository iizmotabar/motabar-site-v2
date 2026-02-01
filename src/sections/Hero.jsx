import React, { Suspense } from 'react'
import { motion } from 'framer-motion'
import { HiArrowRight, HiPlay } from 'react-icons/hi'
import DataVisualization from '../three/DataVisualization'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3
    }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }
  }
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* 3D Background */}
      <div className="absolute inset-0 z-0">
        <Suspense fallback={<div className="w-full h-full bg-dark-900" />}>
          <DataVisualization />
        </Suspense>
      </div>

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-900/70 via-transparent to-dark-900 z-10" />
      <div className="absolute inset-0 bg-gradient-to-r from-dark-900/60 via-transparent to-dark-900/60 z-10" />
      
      {/* Mesh gradient */}
      <div className="absolute inset-0 mesh-bg opacity-50 z-5" />
      
      {/* Grid background */}
      <div className="absolute inset-0 grid-bg opacity-20 z-5" />

      {/* Content */}
      <motion.div 
        className="relative z-20 max-w-6xl mx-auto px-6 text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Badge */}
        <motion.div variants={itemVariants} className="mb-8">
          <span className="badge">
            <span className="w-2 h-2 rounded-full bg-neon-green animate-pulse" />
            Available for new projects
          </span>
        </motion.div>

        {/* Main heading */}
        <motion.h1 
          variants={itemVariants}
          className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight tracking-tight"
        >
          <span className="text-white">Your </span>
          <span className="gradient-text glow-text">Go-To</span>
          <br />
          <span className="text-white">Data Guy</span>
        </motion.h1>

        {/* Subheading */}
        <motion.p 
          variants={itemVariants}
          className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto mb-12 leading-relaxed"
        >
          Fixing tracking, building data pipelines, and turning{' '}
          <span className="text-white font-medium">messy numbers</span> into{' '}
          <span className="gradient-text font-semibold">insights you can actually use</span>
        </motion.p>

        {/* CTA Buttons */}
        <motion.div 
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <motion.a
            href="#contact"
            className="btn-primary flex items-center gap-2 group"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Let's Talk
            <HiArrowRight className="group-hover:translate-x-1 transition-transform" />
          </motion.a>
          
          <motion.a
            href="#services"
            className="btn-secondary flex items-center gap-2"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <HiPlay className="text-accent-blue" />
            See What I Do
          </motion.a>
        </motion.div>

        {/* Stats */}
        <motion.div 
          variants={itemVariants}
          className="mt-20 grid grid-cols-3 gap-8 max-w-2xl mx-auto"
        >
          {[
            { value: '50+', label: 'Projects Delivered' },
            { value: '99%', label: 'Client Satisfaction' },
            { value: '5+', label: 'Years Experience' }
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-3xl md:text-4xl font-bold gradient-text mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-gray-500">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5 }}
      >
        <motion.div 
          className="w-6 h-10 rounded-full border-2 border-accent-blue/30 flex justify-center pt-2"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <div className="w-1.5 h-3 rounded-full bg-accent-blue" />
        </motion.div>
      </motion.div>
    </section>
  )
}

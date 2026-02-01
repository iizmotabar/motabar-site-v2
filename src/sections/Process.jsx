import React from 'react'
import { motion } from 'framer-motion'
import { HiChat, HiSearch, HiCode, HiCheckCircle } from 'react-icons/hi'

const steps = [
  {
    icon: HiChat,
    number: '01',
    title: 'Discovery Call',
    description: 'We hop on a call to understand your current setup, pain points, and goals. No jargon, just a real conversation about what\'s broken.',
    color: 'from-accent-blue to-cyan-400'
  },
  {
    icon: HiSearch,
    number: '02',
    title: 'Audit & Analysis',
    description: 'I dig into your analytics, tracking setup, and data flow. You get a clear report of what\'s working, what\'s broken, and what\'s missing.',
    color: 'from-accent-purple to-violet-400'
  },
  {
    icon: HiCode,
    number: '03',
    title: 'Implementation',
    description: 'The actual work happens. I fix tracking, build pipelines, create dashboards—whatever you need. You get regular updates throughout.',
    color: 'from-accent-pink to-rose-400'
  },
  {
    icon: HiCheckCircle,
    number: '04',
    title: 'Handoff & Training',
    description: 'Everything documented, walked through, and handed off properly. You understand exactly what was built and how to use it.',
    color: 'from-accent-blue to-teal-400'
  }
]

export default function Process() {
  return (
    <section className="py-32 px-6 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-gradient-to-r from-accent-blue/5 to-accent-purple/5 blur-3xl" />

      <div className="max-w-6xl mx-auto relative">
        {/* Section header */}
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="badge-purple mb-6">
            Process
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            How I <span className="gradient-text">Work</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Simple, transparent, and focused on getting you results
          </p>
        </motion.div>

        {/* Process steps */}
        <div className="relative">
          {/* Connection line */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-gradient-to-b from-accent-blue via-accent-purple to-accent-pink hidden lg:block opacity-30" />

          <div className="space-y-12 lg:space-y-24">
            {steps.map((step, index) => {
              const Icon = step.icon
              const isEven = index % 2 === 0

              return (
                <motion.div
                  key={index}
                  className={`flex flex-col lg:flex-row items-center gap-8 lg:gap-16 ${isEven ? '' : 'lg:flex-row-reverse'}`}
                  initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                >
                  {/* Content */}
                  <div className={`flex-1 ${isEven ? 'lg:text-right' : 'lg:text-left'}`}>
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      className="glass rounded-2xl p-8 relative group"
                    >
                      <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${step.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
                      
                      <div className="relative">
                        <span className={`text-6xl font-bold bg-gradient-to-br ${step.color} bg-clip-text text-transparent opacity-20`}>
                          {step.number}
                        </span>
                        <h3 className="text-2xl font-bold text-white mt-2 mb-4">
                          {step.title}
                        </h3>
                        <p className="text-gray-400 leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </motion.div>
                  </div>

                  {/* Center icon */}
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg relative z-10`}
                  >
                    <Icon className="w-10 h-10 text-white" />
                    
                    {/* Pulse ring */}
                    <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${step.color} animate-ping opacity-20`} />
                  </motion.div>

                  {/* Empty space for alignment */}
                  <div className="flex-1 hidden lg:block" />
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

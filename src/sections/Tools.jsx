import React from 'react'
import { motion } from 'framer-motion'
import { 
  SiGoogleanalytics, 
  SiGoogletagmanager, 
  SiGooglebigquery,
  SiSnowflake,
  SiPython,
  SiDbt,
  SiLooker,
  SiZapier
} from 'react-icons/si'
import { 
  HiDatabase, 
  HiCode, 
  HiCog, 
  HiChartBar,
  HiServer,
  HiCloud
} from 'react-icons/hi'

const tools = [
  { name: 'Google Analytics 4', icon: SiGoogleanalytics, color: '#F9AB00' },
  { name: 'Google Tag Manager', icon: SiGoogletagmanager, color: '#4285F4' },
  { name: 'BigQuery', icon: SiGooglebigquery, color: '#669DF6' },
  { name: 'Snowflake', icon: SiSnowflake, color: '#29B5E8' },
  { name: 'Python', icon: SiPython, color: '#3776AB' },
  { name: 'dbt', icon: SiDbt, color: '#FF694B' },
  { name: 'Looker Studio', icon: SiLooker, color: '#4285F4' },
  { name: 'Zapier', icon: SiZapier, color: '#FF4A00' },
  { name: 'SQL', icon: HiDatabase, color: '#00d4ff' },
  { name: 'ETL Pipelines', icon: HiCog, color: '#8b5cf6' },
  { name: 'Server-Side Tracking', icon: HiServer, color: '#ec4899' },
  { name: 'Marketing Attribution', icon: HiChartBar, color: '#00d4ff' },
]

const skills = [
  'Conversion Tracking',
  'Data Warehousing',
  'Marketing Analytics',
  'Dashboard Design',
  'API Integrations',
  'Automation',
  'A/B Testing',
  'Funnel Analysis'
]

function ToolCard({ tool, index }) {
  const Icon = tool.icon
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -5, scale: 1.05 }}
      className="glass rounded-xl p-4 flex flex-col items-center gap-3 group cursor-pointer"
    >
      <div 
        className="w-12 h-12 rounded-lg flex items-center justify-center transition-all duration-300 group-hover:scale-110"
        style={{ backgroundColor: `${tool.color}15` }}
      >
        <Icon 
          className="w-6 h-6 transition-all duration-300"
          style={{ color: tool.color }}
        />
      </div>
      <span className="text-sm text-gray-300 font-medium text-center">{tool.name}</span>
    </motion.div>
  )
}

export default function Tools() {
  return (
    <section className="py-32 px-6 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 mesh-bg" />
      
      <div className="max-w-6xl mx-auto relative">
        {/* Section header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="badge mb-6">
            Tech Stack
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Tools I <span className="gradient-text">Work With</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Modern data stack to get you the best results
          </p>
        </motion.div>

        {/* Tools grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-16">
          {tools.map((tool, index) => (
            <ToolCard key={tool.name} tool={tool} index={index} />
          ))}
        </div>

        {/* Skills tags */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap justify-center gap-3"
        >
          {skills.map((skill, index) => (
            <motion.span
              key={skill}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 + index * 0.05 }}
              className="tool-badge"
            >
              {skill}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

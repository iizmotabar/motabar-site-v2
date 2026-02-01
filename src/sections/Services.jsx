import React from 'react'
import { motion } from 'framer-motion'
import { 
  HiChartBar, 
  HiTemplate, 
  HiCog, 
  HiTrendingUp, 
  HiGlobe, 
  HiSearch,
  HiLightningBolt,
  HiDatabase
} from 'react-icons/hi'

const services = [
  {
    icon: HiChartBar,
    title: 'Track Your Marketing',
    description: 'Fix broken tracking, connect forms/calls/ads/CRM, enrich leads automatically with source data.',
    outcome: 'Confidence in your numbers and cut wasted spend.',
    color: 'from-accent-blue to-cyan-400',
    glowColor: 'rgba(0, 212, 255, 0.4)'
  },
  {
    icon: HiTemplate,
    title: 'Dashboards That Matter',
    description: 'One place to see spend, revenue, CAC, and ROAS across all campaigns.',
    outcome: 'Faster decisions without platform hopping.',
    color: 'from-accent-purple to-violet-400',
    glowColor: 'rgba(139, 92, 246, 0.4)'
  },
  {
    icon: HiCog,
    title: 'Automated Reporting',
    description: 'Automated data ingestion, daily refreshes, Slack/email alerts, historical trends.',
    outcome: 'Save hours weekly and spot issues early.',
    color: 'from-accent-pink to-rose-400',
    glowColor: 'rgba(236, 72, 153, 0.4)'
  },
  {
    icon: HiTrendingUp,
    title: 'SEO & Organic Performance',
    description: 'Track keywords, rankings, organic conversions, AI overview impact.',
    outcome: 'Clarity on where SEO is paying off.',
    color: 'from-accent-blue to-teal-400',
    glowColor: 'rgba(0, 212, 255, 0.4)'
  },
  {
    icon: HiGlobe,
    title: 'Fast Professional Websites',
    description: 'Conversion-optimized, mobile-ready, SEO-ready with built-in tracking.',
    outcome: 'A site that converts and informs strategy.',
    color: 'from-accent-purple to-fuchsia-400',
    glowColor: 'rgba(139, 92, 246, 0.4)'
  },
  {
    icon: HiSearch,
    title: 'Tracking Audits',
    description: 'Check accuracy across platforms, analyze performance, prioritize fixes.',
    outcome: 'Prioritized fixes and a roadmap to better insights.',
    color: 'from-accent-pink to-orange-400',
    glowColor: 'rgba(236, 72, 153, 0.4)'
  },
  {
    icon: HiLightningBolt,
    title: 'Workflow Automation',
    description: 'Zapier, Make, n8n automations, custom GPTs and chatbots.',
    outcome: 'Reduced manual work and scalable operations.',
    color: 'from-accent-blue to-sky-400',
    glowColor: 'rgba(0, 212, 255, 0.4)'
  },
  {
    icon: HiDatabase,
    title: 'Data Pipelines',
    description: 'ETL pipelines, data warehousing with BigQuery, Snowflake, or Redshift.',
    outcome: 'A single source of truth for all your business data.',
    color: 'from-accent-purple to-indigo-400',
    glowColor: 'rgba(139, 92, 246, 0.4)'
  }
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 }
  }
}

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }
  }
}

function ServiceCard({ service, index }) {
  const Icon = service.icon

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ 
        y: -10,
        rotateX: 5,
        rotateY: index % 2 === 0 ? 3 : -3
      }}
      style={{ transformStyle: 'preserve-3d', perspective: 1000 }}
      className="group relative glass rounded-2xl p-6 cursor-pointer transition-all duration-500"
    >
      {/* Gradient border on hover */}
      <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
      
      {/* Glow effect */}
      <div 
        className="absolute -inset-1 rounded-2xl opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500"
        style={{ background: service.glowColor }}
      />
      
      <div className="relative z-10">
        {/* Icon */}
        <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-5 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg`}>
          <Icon className="w-7 h-7 text-white" />
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-white mb-3 group-hover:text-accent-blue transition-colors duration-300">
          {service.title}
        </h3>

        {/* Description */}
        <p className="text-gray-400 text-sm mb-4 leading-relaxed">
          {service.description}
        </p>

        {/* Outcome */}
        <div className="flex items-start gap-2 pt-4 border-t border-white/10">
          <span className="text-xs font-semibold text-accent-blue uppercase tracking-wider">Outcome:</span>
          <span className="text-xs text-gray-300">{service.outcome}</span>
        </div>
      </div>
    </motion.div>
  )
}

export default function Services() {
  return (
    <section id="services" className="py-32 px-6 relative">
      {/* Background accent */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-accent-blue/5 rounded-full blur-3xl -translate-y-1/2" />
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-accent-purple/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto relative">
        {/* Section header */}
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="badge mb-6">
            Services
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            What I <span className="gradient-text">Build</span> For You
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            End-to-end data solutions that give you clarity, save you time, and help you make better decisions
          </p>
        </motion.div>

        {/* Services grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {services.map((service, index) => (
            <ServiceCard key={index} service={service} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}

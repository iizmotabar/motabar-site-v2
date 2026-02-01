import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiCheck, HiStar, HiArrowRight } from 'react-icons/hi'

const packages = [
  {
    name: 'Starter',
    price: '$250-350',
    description: 'Perfect for small businesses needing basic tracking setup',
    features: [
      'GA4 setup & configuration',
      'Basic tracking audit',
      'Event tracking setup',
      'Documentation',
      'Email support'
    ],
    color: 'from-accent-blue to-cyan-400',
    checkColor: 'bg-accent-blue',
    popular: false
  },
  {
    name: 'Growth',
    price: '$750-1200',
    description: 'For growing teams ready to unify their data',
    features: [
      'Everything in Starter',
      'Full tracking audit',
      'Multi-platform integration',
      'Custom dashboard',
      '30-day support',
      'Training session'
    ],
    color: 'from-accent-purple to-violet-400',
    checkColor: 'bg-accent-purple',
    popular: true
  },
  {
    name: 'Performance',
    price: '$2000-4000',
    description: 'Enterprise-grade analytics architecture',
    features: [
      'Everything in Growth',
      'Data warehouse setup',
      'Advanced attribution',
      'Custom reporting',
      'Ongoing support',
      'Priority response',
      'Quarterly reviews'
    ],
    color: 'from-accent-pink to-rose-400',
    checkColor: 'bg-accent-pink',
    popular: false
  },
  {
    name: 'Website',
    price: 'From $600',
    description: 'Modern, fast, conversion-optimized website',
    features: [
      'Custom design',
      'Mobile responsive',
      'SEO optimized',
      'Built-in tracking',
      'Performance tuned',
      'CMS integration'
    ],
    color: 'from-accent-blue to-teal-400',
    checkColor: 'bg-teal-500',
    popular: false
  }
]

function PricingCard({ pkg, index }) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className={`relative ${pkg.popular ? 'lg:-mt-4 lg:mb-4' : ''}`}
    >
      {pkg.popular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20">
          <div className={`px-4 py-1.5 rounded-full bg-gradient-to-r ${pkg.color} text-white text-sm font-semibold flex items-center gap-1.5 shadow-lg`}>
            <HiStar className="w-4 h-4" />
            Most Popular
          </div>
        </div>
      )}

      <motion.div
        animate={{ 
          y: isHovered ? -8 : 0,
          scale: isHovered ? 1.02 : 1
        }}
        transition={{ duration: 0.3 }}
        className={`h-full glass rounded-2xl p-8 relative overflow-hidden ${pkg.popular ? 'ring-2 ring-accent-purple/50' : ''}`}
      >
        <div className={`absolute inset-0 bg-gradient-to-br ${pkg.color} opacity-0 transition-opacity duration-500 ${isHovered ? 'opacity-5' : ''}`} />
        
        <AnimatePresence>
          {isHovered && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.15 }}
              exit={{ opacity: 0 }}
              className={`absolute -inset-2 bg-gradient-to-br ${pkg.color} blur-xl -z-10`}
            />
          )}
        </AnimatePresence>

        <div className="relative z-10">
          <div className="mb-6">
            <h3 className="text-2xl font-bold text-white mb-2">{pkg.name}</h3>
            <div className="flex items-baseline gap-1 mb-3">
              <span className={`text-4xl font-bold bg-gradient-to-r ${pkg.color} bg-clip-text text-transparent`}>
                {pkg.price}
              </span>
            </div>
            <p className="text-gray-400 text-sm">{pkg.description}</p>
          </div>

          <ul className="space-y-3 mb-8">
            {pkg.features.map((feature, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 + i * 0.05 }}
                className="flex items-start gap-3 text-gray-300"
              >
                <div className={`w-5 h-5 rounded-full ${pkg.checkColor} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                  <HiCheck className="w-3 h-3 text-white" />
                </div>
                <span className="text-sm">{feature}</span>
              </motion.li>
            ))}
          </ul>

          <motion.a
            href="#contact"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`block w-full py-4 rounded-xl text-center font-semibold transition-all duration-300 ${
              pkg.popular
                ? `bg-gradient-to-r ${pkg.color} text-white shadow-lg`
                : 'glass text-white hover:bg-white/10 border border-white/10'
            }`}
          >
            <span className="flex items-center justify-center gap-2">
              Get Started
              <HiArrowRight className="w-4 h-4" />
            </span>
          </motion.a>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Packages() {
  return (
    <section id="pricing" className="py-32 px-6 relative">
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent-purple/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent-blue/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto relative">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="badge-pink mb-6">
            Packages
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Simple, <span className="gradient-text">Transparent</span> Pricing
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Choose the package that fits your needs. All include my full attention and quality guarantee.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {packages.map((pkg, index) => (
            <PricingCard key={index} pkg={pkg} index={index} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <p className="text-gray-400">
            Need something custom?{' '}
            <a href="#contact" className="text-accent-blue hover:text-accent-blue/80 transition-colors">
              Let's talk about your specific needs →
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  )
}

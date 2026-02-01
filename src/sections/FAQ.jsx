import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiChevronDown } from 'react-icons/hi'

const faqs = [
  {
    question: 'How long does a typical analytics setup take?',
    answer: 'Most standard setups take 1-2 weeks. This includes initial audit, implementation, testing, and documentation. More complex projects with multiple platforms or custom integrations may take 3-4 weeks.'
  },
  {
    question: 'Do you work with my existing tools?',
    answer: 'Absolutely. I integrate with whatever you\'re already using - GA4, GTM, Meta, Google Ads, HubSpot, Salesforce, and many more. The goal is to make your current stack work better, not replace it.'
  },
  {
    question: 'What if my tracking is completely broken?',
    answer: 'That\'s actually my specialty. I\'ll audit what you have, identify what\'s broken or missing, and rebuild it properly. Many clients come to me after failed implementations or when they realize their data can\'t be trusted.'
  },
  {
    question: 'Can you help with server-side tracking?',
    answer: 'Yes! Server-side tracking is becoming essential as browsers block more client-side tracking. I set up server-side GTM, Facebook Conversions API, and other first-party data solutions.'
  },
  {
    question: 'Do you offer ongoing support?',
    answer: 'Yes. After the initial setup, I offer maintenance packages to keep your tracking accurate, add new events as needed, and help you get more value from your data over time.'
  },
  {
    question: 'How do we get started?',
    answer: 'Book a free consultation call. We\'ll discuss your current setup, pain points, and goals. From there, I\'ll put together a proposal with timeline and pricing tailored to your needs.'
  }
]

function FAQItem({ faq, index, isOpen, onClick }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className={`glass rounded-xl overflow-hidden transition-all duration-300 ${isOpen ? 'ring-1 ring-accent-blue/30' : ''}`}
    >
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between p-6 text-left hover:bg-white/5 transition-colors"
      >
        <span className={`text-lg font-semibold pr-4 transition-colors ${isOpen ? 'text-accent-blue' : 'text-white'}`}>
          {faq.question}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="flex-shrink-0"
        >
          <HiChevronDown className={`w-6 h-6 transition-colors ${isOpen ? 'text-accent-blue' : 'text-gray-400'}`} />
        </motion.div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 text-gray-400 leading-relaxed border-t border-white/10 pt-4">
              {faq.answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faq" className="py-32 px-6 relative">
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] rounded-full bg-accent-pink/5 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-accent-blue/5 blur-3xl" />

      <div className="max-w-4xl mx-auto relative">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="badge mb-6">
            FAQ
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Common <span className="gradient-text">Questions</span>
          </h2>
          <p className="text-xl text-gray-400">
            Got questions? I've got answers.
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <FAQItem
              key={index}
              faq={faq}
              index={index}
              isOpen={openIndex === index}
              onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <p className="text-gray-400 mb-4">Still have questions?</p>
          <a href="#contact" className="btn-secondary inline-flex">
            Get in Touch
          </a>
        </motion.div>
      </div>
    </section>
  )
}

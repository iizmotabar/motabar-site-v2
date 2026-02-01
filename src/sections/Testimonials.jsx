import React from 'react'
import { motion } from 'framer-motion'
import { HiStar } from 'react-icons/hi'

const testimonials = [
  {
    quote: "Motabar transformed our analytics setup. We finally have accurate data we can trust for our marketing decisions.",
    author: "Sarah K.",
    role: "Marketing Director",
    rating: 5
  },
  {
    quote: "The dashboard he built saves us hours every week. We can now see all our metrics in one place.",
    author: "Michael R.",
    role: "Startup Founder",
    rating: 5
  },
  {
    quote: "Professional, thorough, and delivered ahead of schedule. Our tracking is finally working properly.",
    author: "Emily T.",
    role: "E-commerce Manager",
    rating: 5
  }
]

function TestimonialCard({ testimonial, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      whileHover={{ y: -5, scale: 1.02 }}
      className="glass rounded-2xl p-8 relative group"
    >
      {/* Glow effect on hover */}
      <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-accent-blue/20 via-accent-purple/20 to-accent-pink/20 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500" />
      
      <div className="relative z-10">
        {/* Stars */}
        <div className="flex gap-1 mb-6">
          {[...Array(testimonial.rating)].map((_, i) => (
            <HiStar key={i} className="w-5 h-5 text-accent-blue" />
          ))}
        </div>

        {/* Quote */}
        <p className="text-gray-300 text-lg leading-relaxed mb-6 italic">
          "{testimonial.quote}"
        </p>

        {/* Author */}
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent-blue to-accent-purple flex items-center justify-center text-white font-bold text-lg">
            {testimonial.author[0]}
          </div>
          <div>
            <p className="text-white font-semibold">{testimonial.author}</p>
            <p className="text-gray-500 text-sm">{testimonial.role}</p>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function Testimonials() {
  return (
    <section className="py-32 px-6 relative">
      {/* Background accents */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-accent-purple/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/3 right-0 w-80 h-80 bg-accent-blue/5 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto relative">
        {/* Section header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="badge-purple mb-6">
            Testimonials
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            What Clients <span className="gradient-text">Say</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Don't just take my word for it
          </p>
        </motion.div>

        {/* Testimonials grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} testimonial={testimonial} index={index} />
          ))}
        </div>

        {/* Rating summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-2 glass px-6 py-3 rounded-full">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <HiStar key={i} className="w-5 h-5 text-accent-blue" />
              ))}
            </div>
            <span className="text-white font-semibold">5.0</span>
            <span className="text-gray-400">from all reviews</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

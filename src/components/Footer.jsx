import React from 'react'
import { motion } from 'framer-motion'
import { FaLinkedin, FaGithub, FaTwitter } from 'react-icons/fa'
import { HiMail, HiHeart } from 'react-icons/hi'

const footerLinks = {
  services: [
    { name: 'Marketing Analytics', href: '#services' },
    { name: 'Data Pipelines', href: '#services' },
    { name: 'Dashboards', href: '#services' },
    { name: 'Tracking Audits', href: '#services' }
  ],
  company: [
    { name: 'About', href: '#' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Contact', href: '#contact' }
  ]
}

const socialLinks = [
  { icon: FaLinkedin, href: 'https://linkedin.com/in/iizmotabar', label: 'LinkedIn' },
  { icon: FaTwitter, href: 'https://twitter.com/iizmotabar', label: 'Twitter' },
  { icon: FaGithub, href: 'https://github.com/iizmotabar', label: 'GitHub' }
]

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative pt-20 pb-10 px-6 border-t border-white/10">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-900 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto relative">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand column */}
          <div className="md:col-span-2">
            <motion.a
              href="#"
              className="flex items-center gap-2 mb-6"
              whileHover={{ scale: 1.02 }}
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-blue to-accent-purple flex items-center justify-center">
                <span className="text-white font-bold text-lg">m</span>
              </div>
              <span className="text-white font-bold text-xl">
                motabar<span className="text-accent-blue">.</span>builds<span className="text-accent-purple">.</span>stuff
              </span>
            </motion.a>
            
            <p className="text-gray-400 mb-6 max-w-sm">
              Your go-to data guy. Fixing tracking, building pipelines, and turning messy numbers into insights.
            </p>

            {/* Social links */}
            <div className="flex gap-4">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-xl glass flex items-center justify-center text-gray-400 hover:text-accent-blue hover:bg-accent-blue/10 transition-all border border-transparent hover:border-accent-blue/20"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    aria-label={social.label}
                  >
                    <Icon className="w-5 h-5" />
                  </motion.a>
                )
              })}
            </div>
          </div>

          {/* Services column */}
          <div>
            <h4 className="text-white font-semibold mb-4">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-accent-blue transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company column */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-accent-blue transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm flex items-center gap-1">
            © {currentYear} motabar.builds.stuff. Made with{' '}
            <HiHeart className="w-4 h-4 text-accent-pink" /> and lots of data.
          </p>
          
          <a
            href="mailto:hello@motabarbuildstuff.com"
            className="text-gray-400 hover:text-accent-blue transition-colors text-sm flex items-center gap-2"
          >
            <HiMail className="w-4 h-4" />
            hello@motabarbuildstuff.com
          </a>
        </div>
      </div>
    </footer>
  )
}

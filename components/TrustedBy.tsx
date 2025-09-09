"use client"

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const companies = [
  { name: 'GGCC', logo: 'GGCC' },
  { name: 'RazCapitals', logo: 'RazCapitals' },
  { name: 'GlobalVision', logo: 'GlobalVision' },
  { name: 'DoorSync', logo: 'DoorSync' },
  { name: 'TechFlow', logo: 'TechFlow' },
  { name: 'DataCore', logo: 'DataCore' },
  { name: 'InnovateLab', logo: 'InnovateLab' },
  { name: 'CloudSync', logo: 'CloudSync' },
  { name: 'NextGen', logo: 'NextGen' },
  { name: 'FutureTech', logo: 'FutureTech' },
]

export default function TrustedBy() {
  return (
    <section className="py-16 lg:py-20 bg-black border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-8">
            Trusted by leading companies
          </h2>
        </motion.div>

        {/* Company Logos Grid */}
        <motion.div 
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 sm:gap-6 mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          {companies.map((company, index) => (
            <motion.div
              key={company.name}
              className="flex items-center justify-center p-4 sm:p-6 rounded-lg bg-[#0A0A0A] border border-gray-800 hover:bg-white/5 transition-all duration-300 min-h-[80px]"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
            >
              <span className="text-sm sm:text-base font-semibold text-gray-300 text-center">
                {company.logo}
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* Success Stories Button */}
        <motion.div 
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <button className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white font-medium transition-all duration-200 shadow-lg">
            Success Stories
            <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>
      </div>
    </section>
  )
}

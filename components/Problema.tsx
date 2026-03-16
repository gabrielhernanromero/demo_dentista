'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Clock, DollarSign, Calendar } from 'lucide-react'
import { ClienteConfig } from '@/types/config'

interface ProblemaProps {
  config: ClienteConfig
}

const iconos = [
  <Clock key="clock" size={28} />,
  <DollarSign key="dollar" size={28} />,
  <Calendar key="calendar" size={28} />,
]

export default function Problema({ config }: ProblemaProps) {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.15 },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0, 0, 0.2, 1] as const } },
  }

  return (
    <section
      id="problema"
      ref={ref}
      className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8"
      style={{ backgroundColor: '#F8FAFC' }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Encabezado */}
        <div className="text-center mb-14">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="font-serif text-3xl sm:text-4xl lg:text-5xl text-slate-800 mb-4 text-balance"
          >
            ¿Por qué muchos evitan ir al dentista?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-slate-500 text-lg max-w-2xl mx-auto"
          >
            Entendemos que ir al dentista genera miedos reales. Por eso trabajamos para que tu experiencia sea completamente distinta.
          </motion.p>
        </div>

        {/* Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {config.audiencia.problemas.map((problema, i) => (
            <motion.div
              key={i}
              variants={cardVariants}
              className="bg-white rounded-2xl p-8 shadow-sm border-l-4 hover:shadow-md transition-shadow duration-300"
              style={{ borderLeftColor: 'var(--color-accent)' }}
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 text-white"
                style={{ backgroundColor: 'var(--color-accent)' }}
              >
                {iconos[i]}
              </div>
              <p className="text-slate-700 font-medium text-base leading-relaxed">
                {problema}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Resolución */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-10 text-center"
        >
          <p className="text-slate-500 text-base max-w-xl mx-auto">
            En{' '}
            <span className="font-semibold text-[var(--color-primary)]">
              {config.negocio.nombre}
            </span>{' '}
            resolvemos cada uno de estos problemas. Primera consulta sin cargo para que compruebes cómo es.
          </p>
        </motion.div>
      </div>
    </section>
  )
}

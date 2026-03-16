'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Star } from 'lucide-react'
import { ClienteConfig } from '@/types/config'
import { getInitials } from '@/lib/utils'

interface ResenasProps {
  config: ClienteConfig
}

export default function Resenas({ config }: ResenasProps) {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  if (!config.resenas || config.resenas.length === 0) return null

  return (
    <section
      id="resenas"
      ref={ref}
      className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8"
      style={{ backgroundColor: '#EEF4FB' }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Encabezado */}
        <div className="text-center mb-14">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="font-serif text-3xl sm:text-4xl lg:text-5xl text-slate-800 mb-4"
          >
            Lo que dicen nuestros pacientes
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-slate-500 text-lg"
          >
            Más de {config.metricas[1]?.numero}+ pacientes confían en nosotros
          </motion.p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 overflow-x-auto">
          {config.resenas.map((resena, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-sm flex flex-col gap-4"
            >
              {/* Cabecera */}
              <div className="flex items-center gap-4">
                {/* Avatar */}
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
                  style={{ backgroundColor: 'var(--color-primary)' }}
                  aria-hidden="true"
                >
                  {getInitials(resena.nombre)}
                </div>
                <div>
                  <p className="font-semibold text-slate-800">{resena.nombre}</p>
                  {resena.tratamiento && (
                    <span
                      className="text-xs font-medium px-2 py-0.5 rounded-full text-white"
                      style={{ backgroundColor: 'var(--color-accent)' }}
                    >
                      {resena.tratamiento}
                    </span>
                  )}
                </div>
              </div>

              {/* Estrellas */}
              <div className="flex gap-1" aria-label={`${resena.estrellas} de 5 estrellas`}>
                {Array.from({ length: 5 }, (_, j) => (
                  <Star
                    key={j}
                    size={16}
                    fill={j < resena.estrellas ? '#F59E0B' : 'transparent'}
                    stroke={j < resena.estrellas ? '#F59E0B' : '#CBD5E1'}
                  />
                ))}
              </div>

              {/* Texto */}
              <p className="font-serif italic text-slate-600 text-sm leading-relaxed">
                &ldquo;{resena.texto}&rdquo;
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

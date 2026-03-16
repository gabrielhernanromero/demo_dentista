'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { ClienteConfig } from '@/types/config'

interface ComoFuncionaProps {
  config: ClienteConfig
}

export default function ComoFunciona({ config }: ComoFuncionaProps) {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  const stepVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, delay: i * 0.15, ease: [0.25, 0.1, 0.25, 1] as const },
    }),
  }

  return (
    <section
      id="como-funciona"
      ref={ref}
      className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8"
      style={{ backgroundColor: 'var(--color-primary-dark)' }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Encabezado */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="font-serif text-3xl sm:text-4xl lg:text-5xl text-white mb-4"
          >
            ¿Cómo funciona?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-slate-400 text-lg max-w-xl mx-auto"
          >
            Cuatro pasos simples para tu nueva sonrisa
          </motion.p>
        </div>

        {/* Pasos */}
        <div className="relative">
          {/* Línea conectora desktop */}
          <div
            className="hidden lg:block absolute top-8 left-[12.5%] right-[12.5%] h-0.5 z-0"
            style={{ backgroundColor: 'rgba(74,156,199,0.25)' }}
            aria-hidden="true"
          >
            <motion.div
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : {}}
              transition={{ duration: 1.2, delay: 0.5, ease: 'easeInOut' }}
              className="h-full origin-left"
              style={{ backgroundColor: 'var(--color-accent)', opacity: 0.6 }}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {config.pasos.map((paso, i) => (
              <motion.div
                key={paso.numero}
                custom={i}
                variants={stepVariants}
                initial="hidden"
                animate={isInView ? 'visible' : 'hidden'}
                className="flex flex-col items-center text-center"
              >
                {/* Número */}
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold font-serif mb-5 border-2"
                  style={{
                    color: 'var(--color-accent)',
                    borderColor: 'var(--color-accent)',
                    backgroundColor: 'rgba(74,156,199,0.1)',
                  }}
                >
                  {paso.numero}
                </div>

                {/* Título */}
                <h3 className="font-serif font-semibold text-xl text-white mb-3">
                  {paso.titulo}
                </h3>

                {/* Descripción */}
                <p className="text-slate-400 text-sm leading-relaxed">
                  {paso.descripcion}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

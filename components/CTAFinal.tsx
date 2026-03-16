'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { MessageCircle, Clock } from 'lucide-react'
import { ClienteConfig } from '@/types/config'
import { getWhatsAppUrl } from '@/lib/utils'

interface CTAFinalProps {
  config: ClienteConfig
}

export default function CTAFinal({ config }: CTAFinalProps) {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const whatsappUrl = getWhatsAppUrl(config)

  const subtitulo = config.promo?.activa
    ? config.promo.texto
    : `Turnos disponibles esta semana. ${config.contacto.horarios}.`

  return (
    <section
      id="contacto-final"
      ref={ref}
      className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 text-white"
      style={{ backgroundColor: 'var(--color-primary)' }}
    >
      <div className="max-w-3xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="font-serif text-3xl sm:text-4xl lg:text-5xl text-white mb-5 text-balance"
        >
          ¿Listo para recuperar tu sonrisa?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-slate-300 text-lg mb-8 max-w-xl mx-auto"
        >
          {subtitulo}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-[#25D366] hover:bg-[#20ba58] text-white font-bold px-10 py-4 rounded-full text-lg transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-105"
            aria-label="Sacar turno por WhatsApp"
          >
            <MessageCircle size={22} />
            Sacar turno por WhatsApp
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-6 flex items-center justify-center gap-2 text-slate-400 text-sm"
        >
          <Clock size={14} />
          {config.contacto.horarios}
          {config.contacto.horarioUrgencias && (
            <>
              <span className="mx-2">·</span>
              {config.contacto.horarioUrgencias}
            </>
          )}
        </motion.div>
      </div>
    </section>
  )
}

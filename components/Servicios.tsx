'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import {
  Sun, AlignCenter, Anchor, Stethoscope, Star, Search,
  Sparkles, Zap, Heart, Shield, type LucideIcon
} from 'lucide-react'
import { MessageCircle } from 'lucide-react'
import { ClienteConfig } from '@/types/config'
import { getWhatsAppUrl } from '@/lib/utils'

interface ServiciosProps {
  config: ClienteConfig
}

const iconMap: Record<string, LucideIcon> = {
  Sun,
  AlignCenter,
  Anchor,
  Stethoscope,
  Star,
  Search,
  Sparkles,
  Zap,
  Heart,
  Shield,
}

function getIcon(nombre: string): LucideIcon {
  return iconMap[nombre] ?? Stethoscope
}

export default function Servicios({ config }: ServiciosProps) {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const whatsappUrl = getWhatsAppUrl(config)

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0, 0, 0.2, 1] as const } },
  }

  return (
    <section
      id="servicios"
      ref={ref}
      className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-white"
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
            Nuestros Tratamientos
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-slate-500 text-lg max-w-2xl mx-auto"
          >
            {config.negocio.diferencial}
          </motion.p>
        </div>

        {/* Grid de servicios */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {config.servicios.map((servicio, i) => {
            const IconoComponente = getIcon(servicio.icono)
            return (
              <motion.div
                key={i}
                variants={cardVariants}
                className={`relative bg-white rounded-2xl p-6 shadow-sm transition-all duration-300 hover:shadow-lg hover:scale-[1.02] cursor-default flex flex-col ${
                  servicio.destacado
                    ? 'border-2'
                    : 'border border-slate-100'
                }`}
                style={
                  servicio.destacado
                    ? { borderColor: 'var(--color-primary)' }
                    : {}
                }
              >
                {/* Badge "Más elegido" */}
                {servicio.destacado && (
                  <span
                    className="absolute -top-3 left-6 text-white text-xs font-bold px-3 py-1 rounded-full"
                    style={{ backgroundColor: 'var(--color-accent)' }}
                  >
                    Más elegido
                  </span>
                )}

                {/* Ícono */}
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 text-white"
                  style={{ backgroundColor: 'var(--color-primary)' }}
                  aria-hidden="true"
                >
                  <IconoComponente size={22} />
                </div>

                {/* Contenido */}
                <h3 className="font-serif font-semibold text-xl text-slate-800 mb-2">
                  {servicio.titulo}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed flex-1">
                  {servicio.descripcion}
                </p>

                {/* Precio */}
                {servicio.precio && (
                  <div
                    className="mt-3 font-bold text-base"
                    style={{ color: 'var(--color-primary)' }}
                  >
                    {servicio.precio}
                  </div>
                )}

                {/* Botón */}
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-sm font-semibold text-white transition-colors duration-200"
                  style={{ backgroundColor: 'var(--color-primary)' }}
                  aria-label={`Consultar sobre ${servicio.titulo}`}
                >
                  <MessageCircle size={16} />
                  Consultar
                </a>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

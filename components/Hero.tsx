'use client'

import { useRef, useEffect, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { MessageCircle, ChevronDown } from 'lucide-react'
import { ClienteConfig } from '@/types/config'
import { getWhatsAppUrl } from '@/lib/utils'

interface HeroProps {
  config: ClienteConfig
}

export default function Hero({ config }: HeroProps) {
  const ref = useRef<HTMLElement>(null)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  // En mobile sin parallax para evitar que la imagen se desencuadre
  const y = useTransform(scrollYProgress, [0, 1], isMobile ? ['0%', '0%'] : ['0%', '25%'])
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  const whatsappUrl = getWhatsAppUrl(config)

  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.15, delayChildren: 0.3 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0, 0, 0.2, 1] as const } },
  }

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Foto de fondo con parallax */}
      <motion.div
        style={{ y, height: '115%', top: '-7.5%' }}
        className="absolute inset-x-0 w-full pointer-events-none"
        aria-hidden="true"
      >
        <img
          src="/images/hero-bg.png"
          alt="Consultorio odontológico"
          className="w-full h-full object-cover"
          style={{ objectPosition: '60% center' }}
          sizes="100vw"
        />
      </motion.div>

      {/* Overlay: más oscuro en mobile, degradado en desktop */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(to bottom, rgba(10,25,50,0.82) 0%, rgba(10,25,50,0.68) 40%, rgba(10,25,50,0.88) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Contenido */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-24 pt-32"
      >
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center gap-6"
        >
          {/* Badge diferencial */}
          <motion.div variants={itemVariants}>
            <span
              className="inline-block px-4 py-2 rounded-full text-sm font-semibold text-white"
              style={{ backgroundColor: 'var(--color-accent)' }}
            >
              ✨ {config.hero.badgeDiferencial}
            </span>
          </motion.div>

          {/* Título */}
          <motion.h1
            variants={itemVariants}
            className="font-serif text-4xl sm:text-5xl lg:text-6xl text-white leading-tight text-balance max-w-4xl"
            style={{ textShadow: '0 2px 16px rgba(0,0,0,0.55)' }}
          >
            {config.hero.titulo}
          </motion.h1>

          {/* Subtítulo */}
          <motion.p
            variants={itemVariants}
            className="text-white/90 text-lg sm:text-xl max-w-2xl leading-relaxed font-medium"
            style={{ textShadow: '0 1px 8px rgba(0,0,0,0.5)' }}
          >
            {config.hero.subtitulo}
          </motion.p>

          {/* Botones */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 mt-2"
          >
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba58] text-white font-semibold px-8 py-4 rounded-full text-base transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-105"
              aria-label={config.hero.ctaTexto}
            >
              <MessageCircle size={20} />
              {config.hero.ctaTexto}
            </a>
            <a
              href="#servicios"
              className="flex items-center justify-center gap-2 border-2 border-white text-white hover:bg-white hover:text-[var(--color-primary)] font-semibold px-8 py-4 rounded-full text-base transition-all duration-200"
            >
              Ver servicios
            </a>
          </motion.div>

          {/* Indicadores de confianza */}
          {config.negocio.especialidades && (
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center justify-center gap-3 mt-4"
            >
              {config.negocio.especialidades.slice(0, 3).map((esp) => (
                <span
                  key={esp}
                  className="text-xs text-slate-400 flex items-center gap-1"
                >
                  <span className="w-1 h-1 rounded-full bg-[var(--color-accent)] inline-block" />
                  {esp}
                </span>
              ))}
            </motion.div>
          )}
        </motion.div>
      </motion.div>

      {/* Flecha scroll down */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-400"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden="true"
      >
        <ChevronDown size={28} />
      </motion.div>
    </section>
  )
}

'use client'

import { useState, useEffect } from 'react'
import { Menu, X, Clock } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { ClienteConfig } from '@/types/config'
import { getWhatsAppUrl } from '@/lib/utils'

interface NavbarProps {
  config: ClienteConfig
}

export default function Navbar({ config }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [menuAbierto, setMenuAbierto] = useState(false)
  const whatsappUrl = getWhatsAppUrl(config)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const links = [
    { href: `/${config.slug}#servicios`, label: 'Servicios' },
    { href: `/${config.slug}/sobre-nosotros`, label: 'Sobre nosotros' },
    { href: `/${config.slug}/contacto`, label: 'Contacto' },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-md' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo / nombre */}
          <a
            href="#"
            className={`font-serif font-bold text-lg lg:text-xl transition-colors duration-300 ${
              scrolled ? 'text-[var(--color-primary)]' : 'text-white'
            }`}
            aria-label={`Inicio — ${config.negocio.nombre}`}
          >
            {config.negocio.nombre}
          </a>

          {/* Links desktop */}
          <div className="hidden lg:flex items-center gap-8">
            {links.map(link => (
              <a
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors duration-300 hover:text-[var(--color-accent)] ${
                  scrolled ? 'text-slate-700' : 'text-slate-200'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Badge horario + CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <span
              className={`flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full transition-colors duration-300 ${
                scrolled
                  ? 'bg-slate-100 text-slate-600'
                  : 'bg-white/10 text-slate-200'
              }`}
            >
              <Clock size={12} />
              {config.contacto.horarios}
            </span>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[var(--color-primary)] hover:bg-[var(--color-accent)] text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors duration-200"
              aria-label="Sacar turno por WhatsApp"
            >
              Sacar turno
            </a>
          </div>

          {/* Hamburger mobile */}
          <button
            onClick={() => setMenuAbierto(!menuAbierto)}
            className={`lg:hidden p-2 rounded-lg transition-colors duration-300 ${
              scrolled ? 'text-slate-700' : 'text-white'
            }`}
            aria-label={menuAbierto ? 'Cerrar menú' : 'Abrir menú'}
          >
            {menuAbierto ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Menú mobile desplegable */}
      <AnimatePresence>
        {menuAbierto && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden bg-white border-t border-slate-100 overflow-hidden"
          >
            <div className="px-4 py-4 flex flex-col gap-4">
              {links.map(link => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuAbierto(false)}
                  className="text-slate-700 font-medium py-2 border-b border-slate-100 hover:text-[var(--color-accent)] transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <div className="flex items-center gap-2 text-xs text-slate-500 pt-1">
                <Clock size={12} />
                {config.contacto.horarios}
              </div>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[var(--color-primary)] text-white text-sm font-semibold px-5 py-3 rounded-full text-center transition-colors hover:bg-[var(--color-accent)]"
                aria-label="Sacar turno por WhatsApp"
              >
                Sacar turno por WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

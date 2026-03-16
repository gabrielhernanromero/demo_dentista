'use client'

import { useState, useRef } from 'react'
import Image from 'next/image'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import { ClienteConfig } from '@/types/config'

interface GaleriaProps {
  config: ClienteConfig
}

type Categoria = 'todos' | 'consultorio' | 'equipo' | 'resultado'

const categoriaLabels: Record<Categoria, string> = {
  todos: 'Todos',
  consultorio: 'Consultorio',
  equipo: 'Equipo',
  resultado: 'Resultados',
}

export default function Galeria({ config }: GaleriaProps) {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const [categoriaActiva, setCategoriaActiva] = useState<Categoria>('todos')
  const [lightboxUrl, setLightboxUrl] = useState<string | null>(null)
  const [lightboxAlt, setLightboxAlt] = useState('')

  if (!config.galeria || config.galeria.length === 0) return null

  const categorias: Categoria[] = ['todos', 'consultorio', 'equipo', 'resultado']
  const fotosFiltradas = categoriaActiva === 'todos'
    ? config.galeria
    : config.galeria.filter(f => f.categoria === categoriaActiva)

  return (
    <section
      id="galeria"
      ref={ref}
      className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-slate-50"
    >
      <div className="max-w-6xl mx-auto">
        {/* Encabezado */}
        <div className="text-center mb-10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="font-serif text-3xl sm:text-4xl lg:text-5xl text-slate-800 mb-4"
          >
            Nuestro consultorio
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-slate-500 text-lg"
          >
            Tecnología de última generación y un espacio diseñado para tu comodidad
          </motion.p>
        </div>

        {/* Filtros con conteo */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 mb-10"
        >
          {categorias.map((cat) => {
            const count = cat === 'todos'
              ? config.galeria!.length
              : config.galeria!.filter(f => f.categoria === cat).length
            if (count === 0) return null
            return (
              <button
                key={cat}
                onClick={() => setCategoriaActiva(cat)}
                className={`flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  categoriaActiva === cat
                    ? 'text-white shadow-md'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-[var(--color-accent)] hover:text-[var(--color-primary)]'
                }`}
                style={categoriaActiva === cat ? { backgroundColor: 'var(--color-primary)' } : {}}
              >
                {categoriaLabels[cat]}
                <span className={`text-xs px-1.5 py-0.5 rounded-full font-semibold ${
                  categoriaActiva === cat ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
                }`}>
                  {count}
                </span>
              </button>
            )
          })}
        </motion.div>

        {/* Grid masonry */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {fotosFiltradas.map((foto, i) => (
            <motion.div
              key={foto.url + i}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="break-inside-avoid rounded-2xl overflow-hidden cursor-pointer relative group shadow-sm hover:shadow-lg transition-shadow duration-300"
              onClick={() => { setLightboxUrl(foto.url); setLightboxAlt(foto.alt) }}
            >
              <Image
                src={foto.url}
                alt={foto.alt}
                width={600}
                height={400}
                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                unoptimized
              />
              {/* Overlay con info al hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <div>
                  {foto.categoria && (
                    <span className="inline-block text-xs font-semibold uppercase tracking-wider px-2 py-1 rounded-full mb-1"
                      style={{ backgroundColor: 'var(--color-accent)', color: 'white' }}>
                      {categoriaLabels[foto.categoria as Categoria]}
                    </span>
                  )}
                  <p className="text-white text-sm leading-snug">{foto.alt}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxUrl && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
            onClick={() => setLightboxUrl(null)}
          >
            <button
              onClick={() => setLightboxUrl(null)}
              className="absolute top-4 right-4 text-white bg-black/40 hover:bg-black/60 rounded-full p-2 transition-colors"
              aria-label="Cerrar imagen"
            >
              <X size={24} />
            </button>
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              className="max-w-4xl max-h-[90vh] rounded-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={lightboxUrl}
                alt={lightboxAlt}
                width={1200}
                height={800}
                className="w-full h-auto max-h-[90vh] object-contain"
                unoptimized
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

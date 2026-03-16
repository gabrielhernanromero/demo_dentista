'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { ClienteConfig } from '@/types/config'

interface MetricasProps {
  config: ClienteConfig
}

function useCounter(target: number, isInView: boolean, duration = 2000) {
  const [count, setCount] = useState(0)
  const started = useRef(false)

  useEffect(() => {
    if (!isInView || started.current) return
    started.current = true

    const steps = 60
    const increment = target / steps
    const interval = duration / steps

    let current = 0
    const timer = setInterval(() => {
      current += increment
      if (current >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, interval)

    return () => clearInterval(timer)
  }, [isInView, target, duration])

  return count
}

function formatNumber(n: number): string {
  if (n >= 1000) {
    return n.toLocaleString('es-AR').replace(',', '.')
  }
  return n.toString()
}

interface MetricCardProps {
  numero: string
  label: string
  isInView: boolean
  delay: number
}

function MetricCard({ numero, label, isInView, delay }: MetricCardProps) {
  const numericValue = parseInt(numero.replace(/\D/g, ''), 10) || 0
  const count = useCounter(numericValue, isInView)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
      className="flex flex-col items-center text-center px-6 py-8"
    >
      <span
        className="font-serif text-5xl sm:text-6xl font-bold mb-2"
        style={{ color: 'var(--color-primary)' }}
      >
        {formatNumber(count)}+
      </span>
      <span className="text-slate-500 text-base font-medium">{label}</span>
    </motion.div>
  )
}

export default function Metricas({ config }: MetricasProps) {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      id="metricas"
      ref={ref}
      className="py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-white"
    >
      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-100">
          {config.metricas.map((metrica, i) => (
            <MetricCard
              key={i}
              numero={metrica.numero}
              label={metrica.label}
              isInView={isInView}
              delay={i * 0.15}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

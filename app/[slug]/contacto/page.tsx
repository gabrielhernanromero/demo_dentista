'use client'

import { useState } from 'react'
import { MessageCircle, MapPin, Mail, Clock, Phone, Send } from 'lucide-react'
import { useParams } from 'next/navigation'
import { getCliente } from '@/lib/clientes'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import WhatsAppFlotante from '@/components/WhatsAppFlotante'
import { getWhatsAppUrl } from '@/lib/utils'

type FormData = {
  nombre: string
  email: string
  telefono: string
  mensaje: string
}

type FormState = 'idle' | 'loading' | 'success' | 'error'

export default function ContactoPage() {
  const params = useParams()
  const slug = params.slug as string
  const config = getCliente(slug)

  const [formData, setFormData] = useState<FormData>({
    nombre: '',
    email: '',
    telefono: '',
    mensaje: '',
  })
  const [estado, setEstado] = useState<FormState>('idle')
  const [errors, setErrors] = useState<Partial<FormData>>({})

  if (!config) {
    return <div className="p-10 text-center">Página no encontrada.</div>
  }

  const whatsappUrl = getWhatsAppUrl(config)

  function validate(): boolean {
    const newErrors: Partial<FormData> = {}
    if (!formData.nombre.trim()) newErrors.nombre = 'El nombre es requerido'
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'El email no es válido'
    }
    if (!formData.mensaje.trim()) newErrors.mensaje = 'El mensaje es requerido'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!validate()) return

    setEstado('loading')
    // Simulación de envío — en producción conectar con API route / Resend / etc.
    setTimeout(() => {
      setEstado('success')
      setFormData({ nombre: '', email: '', telefono: '', mensaje: '' })
    }, 1200)
  }

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name as keyof FormData]) {
      setErrors(prev => ({ ...prev, [name]: undefined }))
    }
  }

  return (
    <>
      <style>{`
        :root {
          --color-primary: ${config.marca.colorPrimario};
          --color-primary-dark: ${config.marca.colorSecundario};
          --color-accent: ${config.marca.colorAcento};
        }
      `}</style>

      <Navbar config={config} />

      <main className="pt-24 pb-20 px-4 sm:px-6 lg:px-8 bg-slate-50 min-h-screen">
        <div className="max-w-5xl mx-auto">

          {/* Hero */}
          <div
            className="rounded-3xl p-10 text-white text-center mb-14"
            style={{ backgroundColor: 'var(--color-primary)' }}
          >
            <h1 className="font-serif text-4xl sm:text-5xl mb-4">
              Turnos y contacto
            </h1>
            <p className="text-slate-300 text-lg max-w-xl mx-auto">
              Escribinos por WhatsApp para el turno más rápido, o completá el formulario y te respondemos a la brevedad.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Información de contacto */}
            <div className="flex flex-col gap-6">
              {/* CTA WhatsApp */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#20ba58] text-white font-bold px-8 py-5 rounded-2xl text-lg transition-all duration-200 shadow-md hover:shadow-lg hover:scale-[1.02]"
                aria-label="Sacar turno por WhatsApp"
              >
                <MessageCircle size={24} />
                Sacar turno por WhatsApp
              </a>

              {/* Datos */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col gap-4">
                {config.contacto.direccion && (
                  <div className="flex items-start gap-3">
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 text-white mt-0.5"
                      style={{ backgroundColor: 'var(--color-accent)' }}
                    >
                      <MapPin size={16} />
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 uppercase tracking-wide mb-0.5">Dirección</p>
                      <p className="text-slate-700 font-medium">
                        {config.contacto.direccion}, {config.contacto.barrio},{' '}
                        {config.contacto.ciudad}
                      </p>
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-3">
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 text-white mt-0.5"
                    style={{ backgroundColor: 'var(--color-accent)' }}
                  >
                    <Clock size={16} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 uppercase tracking-wide mb-0.5">Horarios</p>
                    <p className="text-slate-700 font-medium">{config.contacto.horarios}</p>
                    {config.contacto.horarioUrgencias && (
                      <p className="text-sm text-slate-500 mt-0.5">{config.contacto.horarioUrgencias}</p>
                    )}
                  </div>
                </div>

                {config.contacto.email && (
                  <div className="flex items-start gap-3">
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 text-white mt-0.5"
                      style={{ backgroundColor: 'var(--color-accent)' }}
                    >
                      <Mail size={16} />
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 uppercase tracking-wide mb-0.5">Email</p>
                      <a
                        href={`mailto:${config.contacto.email}`}
                        className="text-slate-700 font-medium hover:text-[var(--color-accent)] transition-colors"
                      >
                        {config.contacto.email}
                      </a>
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-3">
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 text-white mt-0.5"
                    style={{ backgroundColor: 'var(--color-accent)' }}
                  >
                    <Phone size={16} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 uppercase tracking-wide mb-0.5">WhatsApp</p>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-700 font-medium hover:text-[var(--color-accent)] transition-colors"
                    >
                      +{config.contacto.whatsapp}
                    </a>
                  </div>
                </div>
              </div>

              {/* Mapa embed */}
              {config.contacto.direccion && (
                <div className="rounded-2xl overflow-hidden shadow-sm border border-slate-100 h-48">
                  <iframe
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    loading="lazy"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                    src={`https://maps.google.com/maps?q=${encodeURIComponent(
                      `${config.contacto.direccion}, ${config.contacto.barrio}, ${config.contacto.ciudad}`
                    )}&z=15&output=embed`}
                    title="Ubicación del consultorio"
                  />
                </div>
              )}
            </div>

            {/* Formulario */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-100">
              <h2 className="font-serif text-2xl text-slate-800 mb-6">
                Enviar consulta
              </h2>

              {estado === 'success' ? (
                <div className="text-center py-10">
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-white"
                    style={{ backgroundColor: '#25D366' }}
                  >
                    <Send size={28} />
                  </div>
                  <h3 className="font-serif text-xl text-slate-800 mb-2">
                    ¡Mensaje enviado!
                  </h3>
                  <p className="text-slate-500">
                    Te respondemos a la brevedad. También podés escribirnos por WhatsApp para una respuesta inmediata.
                  </p>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 mt-6 bg-[#25D366] text-white font-semibold px-6 py-3 rounded-full hover:bg-[#20ba58] transition-colors"
                  >
                    <MessageCircle size={18} />
                    Ir a WhatsApp
                  </a>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
                  {/* Nombre */}
                  <div>
                    <label htmlFor="nombre" className="block text-sm font-medium text-slate-700 mb-1">
                      Nombre *
                    </label>
                    <input
                      id="nombre"
                      name="nombre"
                      type="text"
                      value={formData.nombre}
                      onChange={handleChange}
                      placeholder="Tu nombre completo"
                      className={`w-full px-4 py-3 rounded-xl border bg-slate-50 text-slate-800 text-sm focus:outline-none focus:ring-2 transition-all ${
                        errors.nombre
                          ? 'border-red-400 focus:ring-red-200'
                          : 'border-slate-200 focus:ring-[var(--color-accent)]/30 focus:border-[var(--color-accent)]'
                      }`}
                    />
                    {errors.nombre && (
                      <p className="mt-1 text-xs text-red-500">{errors.nombre}</p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">
                      Email *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="tu@email.com"
                      className={`w-full px-4 py-3 rounded-xl border bg-slate-50 text-slate-800 text-sm focus:outline-none focus:ring-2 transition-all ${
                        errors.email
                          ? 'border-red-400 focus:ring-red-200'
                          : 'border-slate-200 focus:ring-[var(--color-accent)]/30 focus:border-[var(--color-accent)]'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-500">{errors.email}</p>
                    )}
                  </div>

                  {/* Teléfono */}
                  <div>
                    <label htmlFor="telefono" className="block text-sm font-medium text-slate-700 mb-1">
                      Teléfono
                    </label>
                    <input
                      id="telefono"
                      name="telefono"
                      type="tel"
                      value={formData.telefono}
                      onChange={handleChange}
                      placeholder="11 1234-5678"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]/30 focus:border-[var(--color-accent)] transition-all"
                    />
                  </div>

                  {/* Mensaje */}
                  <div>
                    <label htmlFor="mensaje" className="block text-sm font-medium text-slate-700 mb-1">
                      Mensaje *
                    </label>
                    <textarea
                      id="mensaje"
                      name="mensaje"
                      rows={4}
                      value={formData.mensaje}
                      onChange={handleChange}
                      placeholder="¿En qué te podemos ayudar?"
                      className={`w-full px-4 py-3 rounded-xl border bg-slate-50 text-slate-800 text-sm focus:outline-none focus:ring-2 transition-all resize-none ${
                        errors.mensaje
                          ? 'border-red-400 focus:ring-red-200'
                          : 'border-slate-200 focus:ring-[var(--color-accent)]/30 focus:border-[var(--color-accent)]'
                      }`}
                    />
                    {errors.mensaje && (
                      <p className="mt-1 text-xs text-red-500">{errors.mensaje}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={estado === 'loading'}
                    className="flex items-center justify-center gap-2 w-full py-4 rounded-xl text-white font-semibold text-base transition-all duration-200 disabled:opacity-70 hover:scale-[1.01]"
                    style={{ backgroundColor: 'var(--color-primary)' }}
                  >
                    {estado === 'loading' ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                        Enviando...
                      </>
                    ) : (
                      <>
                        <Send size={18} />
                        Enviar consulta
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer config={config} />
      <WhatsAppFlotante config={config} />
    </>
  )
}

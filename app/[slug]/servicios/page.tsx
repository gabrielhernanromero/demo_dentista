import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import {
  Sun, AlignCenter, Anchor, Stethoscope, Star, Search,
  Sparkles, Zap, Heart, Shield, MessageCircle, type LucideIcon
} from 'lucide-react'
import { getCliente, getAllSlugs } from '@/lib/clientes'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import WhatsAppFlotante from '@/components/WhatsAppFlotante'
import { getWhatsAppUrl } from '@/lib/utils'

interface PageProps {
  params: { slug: string }
}

export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const config = getCliente(params.slug)
  if (!config) return { title: 'No encontrado' }
  return {
    title: `Tratamientos | ${config.negocio.nombre} — Odontología en ${config.contacto.barrio ?? config.contacto.ciudad}`,
    description: `Conocé todos los tratamientos disponibles en ${config.negocio.nombre}. ${config.negocio.diferencial}`,
  }
}

const iconMap: Record<string, LucideIcon> = {
  Sun, AlignCenter, Anchor, Stethoscope, Star, Search, Sparkles, Zap, Heart, Shield,
}

export default function ServiciosPage({ params }: PageProps) {
  const config = getCliente(params.slug)
  if (!config) notFound()

  const whatsappUrl = getWhatsAppUrl(config)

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
          {/* Hero section */}
          <div
            className="rounded-3xl p-10 text-white text-center mb-14"
            style={{ backgroundColor: 'var(--color-primary)' }}
          >
            <h1 className="font-serif text-4xl sm:text-5xl mb-4">
              Nuestros Tratamientos
            </h1>
            <p className="text-slate-300 text-lg max-w-xl mx-auto">
              {config.negocio.diferencial}
            </p>
          </div>

          {/* Lista detallada de servicios */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {config.servicios.map((servicio, i) => {
              const IconoComponente = iconMap[servicio.icono] ?? Stethoscope
              return (
                <div
                  key={i}
                  className={`bg-white rounded-2xl p-8 shadow-sm border flex flex-col gap-4 ${
                    servicio.destacado ? 'border-2' : 'border-slate-100'
                  }`}
                  style={servicio.destacado ? { borderColor: 'var(--color-primary)' } : {}}
                >
                  {servicio.destacado && (
                    <span
                      className="self-start text-white text-xs font-bold px-3 py-1 rounded-full"
                      style={{ backgroundColor: 'var(--color-accent)' }}
                    >
                      Más elegido
                    </span>
                  )}

                  <div className="flex items-center gap-4">
                    <div
                      className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 text-white"
                      style={{ backgroundColor: 'var(--color-primary)' }}
                    >
                      <IconoComponente size={24} />
                    </div>
                    <div>
                      <h2 className="font-serif text-xl font-semibold text-slate-800">
                        {servicio.titulo}
                      </h2>
                      {servicio.precio && (
                        <span
                          className="text-sm font-bold"
                          style={{ color: 'var(--color-accent)' }}
                        >
                          {servicio.precio}
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="text-slate-600 leading-relaxed">
                    {servicio.descripcion}
                  </p>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-3 rounded-xl text-sm font-semibold text-white mt-auto transition-colors"
                    style={{ backgroundColor: 'var(--color-primary)' }}
                    aria-label={`Consultar sobre ${servicio.titulo}`}
                  >
                    <MessageCircle size={16} />
                    Consultar por WhatsApp
                  </a>
                </div>
              )
            })}
          </div>

          {/* Obras sociales */}
          {config.contacto.obrasSociales && (
            <div className="mt-12 bg-white rounded-2xl p-8 shadow-sm border border-slate-100 text-center">
              <h3 className="font-serif text-2xl text-slate-800 mb-4">
                Obras sociales y prepagas
              </h3>
              <div className="flex flex-wrap justify-center gap-3">
                {config.contacto.obrasSociales.map((os) => (
                  <span
                    key={os}
                    className="bg-slate-50 border border-slate-200 text-slate-700 text-sm font-medium px-4 py-2 rounded-full"
                  >
                    {os}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer config={config} />
      <WhatsAppFlotante config={config} />
    </>
  )
}

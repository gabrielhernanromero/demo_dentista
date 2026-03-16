import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import { Award, Users, Star, MessageCircle } from 'lucide-react'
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
  const nombre = config.negocio.dueno ?? config.negocio.nombre
  return {
    title: `${nombre} | ${config.negocio.nombre}`,
    description: `Conocé al equipo de ${config.negocio.nombre}. ${config.negocio.slogan}`,
  }
}

export default function SobreNosotrosPage({ params }: PageProps) {
  const config = getCliente(params.slug)
  if (!config) notFound()

  const whatsappUrl = getWhatsAppUrl(config)
  const fotoEquipo = config.galeria?.find(f => f.categoria === 'equipo')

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

      <main className="pt-24 pb-20 px-4 sm:px-6 lg:px-8 bg-white min-h-screen">
        <div className="max-w-5xl mx-auto">

          {/* Hero */}
          <div
            className="rounded-3xl p-10 text-white text-center mb-14"
            style={{ backgroundColor: 'var(--color-primary)' }}
          >
            <h1 className="font-serif text-4xl sm:text-5xl mb-4">
              {config.negocio.dueno
                ? `Sobre el ${config.negocio.dueno}`
                : `Sobre nosotros`}
            </h1>
            <p className="text-slate-300 text-lg max-w-xl mx-auto">
              {config.negocio.slogan}
            </p>
            {config.negocio.matricula && (
              <p className="mt-3 text-sm text-slate-400">
                Mat. Prof. {config.negocio.matricula}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Foto */}
            {fotoEquipo && (
              <div className="rounded-2xl overflow-hidden shadow-md">
                <Image
                  src={fotoEquipo.url}
                  alt={fotoEquipo.alt}
                  width={700}
                  height={500}
                  className="w-full h-auto object-cover"
                  unoptimized
                />
              </div>
            )}

            {/* Texto */}
            <div className="flex flex-col gap-6">
              <div>
                <h2 className="font-serif text-2xl text-slate-800 mb-3">
                  {config.negocio.añosExperiencia} años de experiencia en odontología
                </h2>
                <p className="text-slate-600 leading-relaxed">
                  {config.negocio.descripcion}
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-slate-800 mb-3">Diferencial</h3>
                <p className="text-slate-600 leading-relaxed">
                  {config.negocio.diferencial}
                </p>
              </div>

              {/* Especialidades */}
              {config.negocio.especialidades && (
                <div>
                  <h3 className="font-semibold text-slate-800 mb-3">Especialidades</h3>
                  <ul className="space-y-2">
                    {config.negocio.especialidades.map((esp) => (
                      <li key={esp} className="flex items-center gap-2 text-slate-600">
                        <span
                          className="w-2 h-2 rounded-full flex-shrink-0"
                          style={{ backgroundColor: 'var(--color-accent)' }}
                        />
                        {esp}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Métricas rápidas */}
              <div className="grid grid-cols-3 gap-4 bg-slate-50 rounded-2xl p-5">
                <div className="text-center">
                  <Award
                    size={20}
                    className="mx-auto mb-1"
                    style={{ color: 'var(--color-accent)' }}
                  />
                  <p
                    className="font-serif font-bold text-xl"
                    style={{ color: 'var(--color-primary)' }}
                  >
                    {config.metricas[0].numero}+
                  </p>
                  <p className="text-xs text-slate-500">{config.metricas[0].label}</p>
                </div>
                <div className="text-center border-x border-slate-200">
                  <Users
                    size={20}
                    className="mx-auto mb-1"
                    style={{ color: 'var(--color-accent)' }}
                  />
                  <p
                    className="font-serif font-bold text-xl"
                    style={{ color: 'var(--color-primary)' }}
                  >
                    {config.metricas[1].numero}+
                  </p>
                  <p className="text-xs text-slate-500">{config.metricas[1].label}</p>
                </div>
                <div className="text-center">
                  <Star
                    size={20}
                    className="mx-auto mb-1"
                    style={{ color: 'var(--color-accent)' }}
                  />
                  <p
                    className="font-serif font-bold text-xl"
                    style={{ color: 'var(--color-primary)' }}
                  >
                    4.9
                  </p>
                  <p className="text-xs text-slate-500">Google</p>
                </div>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba58] text-white font-semibold px-8 py-4 rounded-full text-base transition-all duration-200"
                aria-label="Sacar turno por WhatsApp"
              >
                <MessageCircle size={20} />
                Sacar turno por WhatsApp
              </a>
            </div>
          </div>
        </div>
      </main>

      <Footer config={config} />
      <WhatsAppFlotante config={config} />
    </>
  )
}

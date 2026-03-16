import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getCliente, getAllSlugs } from '@/lib/clientes'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import WhatsAppFlotante from '@/components/WhatsAppFlotante'
import Galeria from '@/components/Galeria'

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
    title: `Galería | ${config.negocio.nombre} — Resultados reales`,
    description: `Mirá el consultorio y los resultados de tratamientos de ${config.negocio.nombre} en ${config.contacto.barrio ?? config.contacto.ciudad}.`,
  }
}

export default function GaleriaPage({ params }: PageProps) {
  const config = getCliente(params.slug)
  if (!config) notFound()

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

      <main className="pt-24 pb-20 min-h-screen bg-slate-50">
        {/* Header */}
        <div
          className="py-14 px-4 text-white text-center mb-0"
          style={{ backgroundColor: 'var(--color-primary)' }}
        >
          <h1 className="font-serif text-4xl sm:text-5xl mb-3">Galería</h1>
          <p className="text-slate-300 text-lg">
            Consultorio, equipo y resultados reales
          </p>
        </div>

        {/* Galería reutiliza el componente */}
        <Galeria config={config} />
      </main>

      <Footer config={config} />
      <WhatsAppFlotante config={config} />
    </>
  )
}

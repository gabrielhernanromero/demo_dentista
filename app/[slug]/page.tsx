import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getCliente, getAllSlugs } from '@/lib/clientes'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import PromoBanner from '@/components/PromoBanner'
import Problema from '@/components/Problema'
import Servicios from '@/components/Servicios'
import ComoFunciona from '@/components/ComoFunciona'
import Metricas from '@/components/Metricas'
import Resenas from '@/components/Resenas'
import FAQ from '@/components/FAQ'
import CTAFinal from '@/components/CTAFinal'
import Footer from '@/components/Footer'
import WhatsAppFlotante from '@/components/WhatsAppFlotante'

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
    title: config.seo.title,
    description: config.seo.description,
    keywords: config.seo.keywords,
    openGraph: {
      title: config.seo.title,
      description: config.seo.description,
      locale: 'es_AR',
      type: 'website',
    },
  }
}

export default function LandingPage({ params }: PageProps) {
  const config = getCliente(params.slug)

  if (!config) notFound()

  // Schema.org tipo Dentist
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Dentist',
    name: config.negocio.nombre,
    description: config.negocio.descripcion,
    address: {
      '@type': 'PostalAddress',
      streetAddress: config.contacto.direccion ?? '',
      addressLocality: config.contacto.ciudad,
      addressRegion: 'Buenos Aires',
      addressCountry: 'AR',
    },
    telephone: `+${config.contacto.whatsapp}`,
    openingHours: config.contacto.horarios,
    priceRange: '$$',
    medicalSpecialty: ['Dentistry', 'Orthodontics'],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      reviewCount: config.resenas?.length ?? 10,
    },
  }

  return (
    <>
      {/* Inyección de variables CSS de colores del cliente */}
      <style>{`
        :root {
          --color-primary: ${config.marca.colorPrimario};
          --color-primary-dark: ${config.marca.colorSecundario};
          --color-accent: ${config.marca.colorAcento};
        }
      `}</style>

      {/* JSON-LD Schema.org */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      {/* Secciones */}
      <Navbar config={config} />
      <main>
        <Hero config={config} />
        <PromoBanner config={config} />
        <Problema config={config} />
        <Servicios config={config} />
        <ComoFunciona config={config} />
        <Metricas config={config} />
        <Resenas config={config} />
        <FAQ config={config} />
        <CTAFinal config={config} />
      </main>
      <Footer config={config} />
      <WhatsAppFlotante config={config} />
    </>
  )
}

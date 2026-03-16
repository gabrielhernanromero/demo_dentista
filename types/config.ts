export type ClienteConfig = {
  slug: string
  negocio: {
    nombre: string
    rubro: string
    slogan: string
    descripcion: string
    diferencial: string
    añosExperiencia?: number
    dueno?: string
    matricula?: string
    especialidades?: string[]
  }
  contacto: {
    whatsapp: string
    email?: string
    direccion?: string
    ciudad: string
    barrio?: string
    horarios: string
    horarioUrgencias?: string
    obrasSociales?: string[]
    redesSociales?: {
      instagram?: string
      facebook?: string
    }
  }
  marca: {
    colorPrimario: string
    colorSecundario: string
    colorAcento: string
    tieneLogo: boolean
    logo?: string
  }
  hero: {
    titulo: string
    subtitulo: string
    ctaTexto: string
    badgeDiferencial: string
    mensajeWhatsapp: string
    imagenFondo?: string
  }
  audiencia: {
    descripcion: string
    problemas: [string, string, string]
  }
  servicios: Array<{
    icono: string
    titulo: string
    descripcion: string
    precio?: string
    destacado?: boolean
  }>
  pasos: [
    { numero: 1; titulo: string; descripcion: string },
    { numero: 2; titulo: string; descripcion: string },
    { numero: 3; titulo: string; descripcion: string },
    { numero: 4; titulo: string; descripcion: string }
  ]
  metricas: [
    { numero: string; label: string; sufijo?: string },
    { numero: string; label: string; sufijo?: string },
    { numero: string; label: string; sufijo?: string }
  ]
  faq: Array<{
    pregunta: string
    respuesta: string
  }>
  galeria?: Array<{
    url: string
    alt: string
    categoria?: 'consultorio' | 'equipo' | 'resultado'
  }>
  resenas?: Array<{
    nombre: string
    texto: string
    estrellas: number
    tratamiento?: string
  }>
  seo: {
    title: string
    description: string
    keywords: string[]
    ciudad: string
    barrio: string
  }
  promo?: {
    texto: string
    activa: boolean
    badge?: string
  }
}

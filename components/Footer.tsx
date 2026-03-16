import { Instagram, Facebook, MapPin, Mail, Clock, Phone } from 'lucide-react'
import { ClienteConfig } from '@/types/config'
import { getWhatsAppUrl, getInstagramUrl, getFacebookUrl, getCurrentYear } from '@/lib/utils'

interface FooterProps {
  config: ClienteConfig
}

export default function Footer({ config }: FooterProps) {
  const whatsappUrl = getWhatsAppUrl(config)
  const instagramUrl = getInstagramUrl(config)
  const facebookUrl = getFacebookUrl(config)
  const year = getCurrentYear()

  const serviciosFooter = config.servicios.slice(0, 5)

  return (
    <footer
      className="text-slate-400 pt-14 pb-6 px-4 sm:px-6 lg:px-8"
      style={{ backgroundColor: '#0A1929' }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Grid principal */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Columna marca */}
          <div className="lg:col-span-1">
            <h3 className="font-serif text-xl text-white font-semibold mb-2">
              {config.negocio.nombre}
            </h3>
            {config.negocio.matricula && (
              <p className="text-xs text-slate-500 mb-3">
                Mat. Prof. {config.negocio.matricula}
              </p>
            )}
            <p className="text-sm leading-relaxed text-slate-400 mb-4">
              {config.negocio.slogan}
            </p>
            {/* Redes sociales */}
            <div className="flex gap-3">
              {instagramUrl && (
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-[var(--color-accent)] hover:text-white transition-all duration-200"
                  aria-label="Instagram"
                >
                  <Instagram size={16} />
                </a>
              )}
              {facebookUrl && (
                <a
                  href={facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-[var(--color-accent)] hover:text-white transition-all duration-200"
                  aria-label="Facebook"
                >
                  <Facebook size={16} />
                </a>
              )}
            </div>
          </div>

          {/* Tratamientos */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wide mb-4">
              Tratamientos
            </h4>
            <ul className="space-y-2">
              {serviciosFooter.map((s, i) => (
                <li key={i}>
                  <a
                    href="#servicios"
                    className="text-sm hover:text-white transition-colors duration-200"
                  >
                    {s.titulo}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Horarios */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wide mb-4">
              Horarios
            </h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <Clock size={14} className="mt-0.5 flex-shrink-0 text-[var(--color-accent)]" />
                <span>{config.contacto.horarios}</span>
              </li>
              {config.contacto.horarioUrgencias && (
                <li className="flex items-start gap-2">
                  <Phone size={14} className="mt-0.5 flex-shrink-0 text-[var(--color-accent)]" />
                  <span>{config.contacto.horarioUrgencias}</span>
                </li>
              )}
              {config.contacto.obrasSociales && (
                <li className="mt-3">
                  <p className="text-xs text-slate-500 uppercase tracking-wide mb-1">
                    Obras sociales
                  </p>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {config.contacto.obrasSociales.join(' · ')}
                  </p>
                </li>
              )}
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wide mb-4">
              Contacto
            </h4>
            <ul className="space-y-3 text-sm">
              {config.contacto.direccion && (
                <li className="flex items-start gap-2">
                  <MapPin size={14} className="mt-0.5 flex-shrink-0 text-[var(--color-accent)]" />
                  <span>
                    {config.contacto.direccion}, {config.contacto.barrio},{' '}
                    {config.contacto.ciudad}
                  </span>
                </li>
              )}
              {config.contacto.email && (
                <li className="flex items-start gap-2">
                  <Mail size={14} className="mt-0.5 flex-shrink-0 text-[var(--color-accent)]" />
                  <a
                    href={`mailto:${config.contacto.email}`}
                    className="hover:text-white transition-colors"
                  >
                    {config.contacto.email}
                  </a>
                </li>
              )}
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mt-2 text-[#25D366] hover:text-white transition-colors font-medium"
                  aria-label="Sacar turno por WhatsApp"
                >
                  Sacar turno por WhatsApp →
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Pie */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-600">
          <p>
            © {year} {config.negocio.nombre}. Todos los derechos reservados.
          </p>
          <p>
            Desarrollado por{' '}
            <span className="text-[var(--color-accent)]">ResiliencIA</span>
          </p>
        </div>
      </div>
    </footer>
  )
}

import { ClienteConfig } from '@/types/config'
import { getWhatsAppUrl } from '@/lib/utils'

interface PromoBannerProps {
  config: ClienteConfig
}

export default function PromoBanner({ config }: PromoBannerProps) {
  if (!config.promo?.activa) return null

  const whatsappUrl = getWhatsAppUrl(config)

  return (
    <div
      className="py-4 px-4 text-white text-center"
      style={{ backgroundColor: 'var(--color-accent)' }}
    >
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-3 text-sm sm:text-base font-medium">
        {config.promo.badge && (
          <span className="bg-white text-[var(--color-primary)] font-bold text-xs px-3 py-1 rounded-full uppercase tracking-wide flex-shrink-0">
            {config.promo.badge}
          </span>
        )}
        <span>{config.promo.texto}</span>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-shrink-0 bg-white text-[var(--color-primary)] font-bold text-sm px-5 py-1.5 rounded-full hover:bg-slate-100 transition-colors whitespace-nowrap"
          aria-label="Reservar turno por WhatsApp"
        >
          Reservar ahora →
        </a>
      </div>
    </div>
  )
}

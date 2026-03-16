'use client'

import { useState } from 'react'
import { MessageCircle } from 'lucide-react'
import { ClienteConfig } from '@/types/config'
import { getWhatsAppUrl } from '@/lib/utils'

interface WhatsAppFlotanteProps {
  config: ClienteConfig
}

export default function WhatsAppFlotante({ config }: WhatsAppFlotanteProps) {
  const [hovered, setHovered] = useState(false)
  const whatsappUrl = getWhatsAppUrl(config)

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3">
      {/* Tooltip */}
      {hovered && (
        <div className="hidden sm:block bg-slate-800 text-white text-sm font-medium px-3 py-2 rounded-xl shadow-lg whitespace-nowrap">
          Sacar turno por WhatsApp
        </div>
      )}

      {/* Botón */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="relative flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#25D366] text-white shadow-xl hover:bg-[#20ba58] transition-all duration-200 hover:scale-110"
        aria-label="Sacar turno por WhatsApp"
        style={{
          animation: 'whatsapp-pulse 2.5s ease-in-out infinite',
        }}
      >
        <MessageCircle size={28} />
        {/* Anillo de pulso */}
        <span
          className="absolute inset-0 rounded-full bg-[#25D366] opacity-30 animate-ping"
          aria-hidden="true"
        />
      </a>

      <style jsx>{`
        @keyframes whatsapp-pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.08); }
        }
      `}</style>
    </div>
  )
}

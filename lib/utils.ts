import { ClienteConfig } from '@/types/config'

export function getWhatsAppUrl(config: ClienteConfig): string {
  const mensaje = encodeURIComponent(config.hero.mensajeWhatsapp)
  return `https://wa.me/${config.contacto.whatsapp}?text=${mensaje}`
}

export function getInstagramUrl(config: ClienteConfig): string | null {
  const ig = config.contacto.redesSociales?.instagram
  if (!ig) return null
  const handle = ig.startsWith('@') ? ig.slice(1) : ig
  return `https://instagram.com/${handle}`
}

export function getFacebookUrl(config: ClienteConfig): string | null {
  const fb = config.contacto.redesSociales?.facebook
  if (!fb) return null
  if (fb.startsWith('http')) return fb
  return `https://${fb}`
}

export function getCurrentYear(): number {
  return new Date().getFullYear()
}

export function getStarsArray(count: number): number[] {
  return Array.from({ length: 5 }, (_, i) => i + 1)
}

export function getInitials(nombre: string): string {
  return nombre
    .split(' ')
    .slice(0, 2)
    .map(n => n[0])
    .join('')
    .toUpperCase()
}

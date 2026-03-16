import { ClienteConfig } from '@/types/config'
import dentistaGarcia from '@/clientes/dentista-garcia'

const clientes: ClienteConfig[] = [dentistaGarcia]

export function getCliente(slug: string): ClienteConfig | null {
  return clientes.find(c => c.slug === slug) ?? null
}

export function getAllSlugs(): string[] {
  return clientes.map(c => c.slug)
}

export default clientes

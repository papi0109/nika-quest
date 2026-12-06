import type { areas } from '../data/content.ts'

export type AreaId = typeof areas[number]['id']

export function visit(previous: AreaId[], id: AreaId): AreaId[] {
  return previous.includes(id) ? previous : [...previous, id]
}

export function readLocal(key:string): string | null {
  try { return localStorage.getItem(key) } catch { return null }
}

export function writeLocal(key:string, value:string) {
  try { localStorage.setItem(key,value) } catch { /* Browsing still works without storage. */ }
}

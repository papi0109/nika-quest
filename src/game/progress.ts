import { areas } from '../data/content.ts'

export type AreaId = typeof areas[number]['id']
export const progressKey = 'nika-quest:visited'
export function parseProgress(raw: string | null): AreaId[] {
  try {
    const data: unknown = JSON.parse(raw ?? '[]')
    if (Array.isArray(data)) return areas.filter(area => data.includes(area.id)).map(area => area.id)
  } catch { /* A stale value starts a new adventure. */ }
  return []
}

export function visit(previous: AreaId[], id: AreaId): AreaId[] {
  return previous.includes(id) ? previous : [...previous, id]
}

export function readLocal(key:string): string | null {
  try { return localStorage.getItem(key) } catch { return null }
}

export function writeLocal(key:string, value:string) {
  try { localStorage.setItem(key,value) } catch { /* Browsing still works without storage. */ }
}

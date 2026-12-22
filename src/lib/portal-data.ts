import { prod } from '../data/portal/prod.ts'

export function isDemoMode(): boolean {
  if (import.meta.env.PROD) return false
  return import.meta.env.DEV && import.meta.env.PUBLIC_UNBJ_DEMO === '1'
}

export async function getPortalData() {
  if (import.meta.env.DEV && isDemoMode()) {
    return (await import('../data/portal/demo.ts')).demo
  }
  return prod
}

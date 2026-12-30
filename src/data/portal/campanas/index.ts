import type { Campana } from '../../../contracts/portal.ts'
import { eterno2026 } from './eterno-2026.ts'
import { oracionYAyuno2026 } from './oracion-y-ayuno-2026.ts'

// Un archivo por campaña. prod.ts las valida con el contrato Portal.
export const campanas: Campana[] = [eterno2026, oracionYAyuno2026]

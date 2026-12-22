export function fechaLocal(now: Date) {
  return now.toLocaleDateString('sv-SE', { timeZone: 'America/Mexico_City' })
}

export function mesTexto(mes: string) {
  return new Date(mes + '-01T12:00Z').toLocaleDateString('es-MX', {
    month: 'long', year: 'numeric', timeZone: 'UTC',
  })
}

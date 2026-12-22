import type { Actividad } from '../../contracts/portal.ts'
import { localDate } from './calendar-utils.ts'

const utc = (date: Date) => date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z')
const escapeText = (s: string) => s.replace(/[\\;,]/g, '\\$&').replace(/\r\n?|\n/g, '\\n')

// RFC 5545 limits physical lines to 75 octets, including continuation spaces.
function fold(line: string) {
  const encoder = new TextEncoder()
  let result = '', length = 0
  for (const char of line) {
    const bytes = encoder.encode(char).length
    if (length + bytes > 75) {
      result += '\r\n '
      length = 1
    }
    result += char
    length += bytes
  }
  return result
}

export function generateICS(a: Actividad, stamp: Date) {
  // The portal already stores an exclusive end, including local midnights.
  const value = (iso: string) => a.diaCompleto
    ? ';VALUE=DATE:' + localDate(new Date(iso), a.zona).replaceAll('-', '')
    : ':' + utc(new Date(iso))
  return [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//UNBJ Mexico//Agenda//ES',
    'CALSCALE:GREGORIAN', 'X-WR-TIMEZONE:' + a.zona, 'BEGIN:VEVENT',
    'UID:' + a.id + '@unbj.cnbm.mx', 'DTSTAMP:' + utc(stamp),
    'DTSTART' + value(a.inicio), 'DTEND' + value(a.fin),
    'SUMMARY:' + escapeText(a.titulo), 'LOCATION:' + escapeText(a.ubicacion),
    'END:VEVENT', 'END:VCALENDAR', '',
  ].map(fold).join('\r\n')
}

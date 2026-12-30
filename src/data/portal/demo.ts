import { Portal } from '../../contracts/portal.ts'
import { prod } from './prod.ts'

// Fechas y vigencias de muestra para reproducir los estados históricos de Pencil.
export const fechaEterno = '2026-10-30T12:00:00-06:00'
const campus = 'https://campus-unbj-staging.vercel.app/'
const [registro] = prod.convocatorias
const [eterno, enero] = prod.campanas
const [congreso] = prod.actividades

export const demo = Portal.parse({
  institucion: {
    ...prod.institucion,
    mision: 'Unir y formar a los jóvenes bautistas de México para que sigan a Jesús y sirvan en sus iglesias y comunidades.',
    vision: 'Ver a una generación de jóvenes bautistas que vive su fe en cada rincón de México y comparte el amor de Cristo.',
  },
  actividades: [{
    id: 'taller', titulo: 'Taller de liderazgo juvenil', zona: 'America/Mexico_City',
    inicio: '2027-07-10T00:00:00-06:00', fin: '2027-07-11T00:00:00-06:00', diaCompleto: true,
    modalidad: 'En línea', ubicacion: 'En línea', categoria: 'Capacitación', imagen: '53.jpg',
    visible: true, destino: { tipo: 'curso', enlace: campus },
  }, {
    id: 'saltillo', titulo: 'Congreso de jóvenes', zona: 'America/Monterrey',
    inicio: '2027-07-17T10:00:00-06:00', fin: '2027-07-17T14:00:00-06:00', diaCompleto: false,
    modalidad: 'Presencial', ubicacion: 'Saltillo, Coahuila', categoria: 'Federaciones',
    imagen: '78.jpg', visible: true, destino: { tipo: 'ficha' },
  }, {
    ...congreso, destino: { tipo: 'inscripcion', enlace: registro.enlace },
  }],
  convocatorias: [{
    ...registro,
    vigencia: { inicio: '2026-10-01T00:00:00-06:00', fin: congreso.inicio },
  }],
  federaciones: [{
    id: 'nc', nombre: 'Federación de Jóvenes Bautistas del Norte de Coahuila', siglas: 'FJBNC',
    territorio: 'Norte de Coahuila', entidades: ['coahuila'], redes: [],
  }],
  campanas: [{
    ...eterno, imagen: 'eterno.jpg',
    vigencia: { inicio: '2026-10-01T00:00:00-06:00', fin: '2026-11-01T00:00:00-06:00' },
  }, {
    ...enero, imagen: 'oracion.jpg',
  }],
  plataformas: prod.plataformas,
  publicaciones: [
    { id: 'foto-315', imagen: '315.jpg', alt: '', orden: 1 },
    { id: 'foto-78', imagen: '78.jpg', alt: '', orden: 2, ordenMovil: 1 },
    { id: 'foto-309', imagen: '309m.jpg', alt: '', orden: 3, ordenMovil: 3, movil: '309.jpg' },
    { id: 'foto-193', imagen: '193.jpg', alt: '', orden: 4 },
    { id: 'foto-248', imagen: '248m.jpg', alt: '', orden: 5, ordenMovil: 2 },
  ],
  redes: prod.redes,
} satisfies Portal)

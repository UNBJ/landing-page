import { Portal, type Episodio } from '../../contracts/portal.ts'
import { prod } from './prod.ts'

// Fechas y vigencias de muestra para reproducir los estados históricos de Pencil.
export const fechaEterno = '2026-10-30T12:00:00-06:00'
const campus = 'https://campus-unbj-staging.vercel.app/'
const [galeria, conajeba] = prod.plataformas
const [eterno, enero] = prod.campanas
const [congreso] = prod.actividades
function video(numero: number, titulo: string, autor: string, clave: string): Episodio {
  return {
    id: 'eterno-' + numero, numero, titulo, autor, fecha: '2026-10-' + (numero + 10),
    medio: { proveedor: 'YouTube', formato: 'Video', enlace: 'https://www.youtube.com/watch?v=' + clave },
  }
}

export const demo = Portal.parse({
  institucion: {
    ...prod.institucion, totalFederaciones: 43,
    sellos: { naranja: 'fed-naranja.png', tinta: 'fed-tinta.png', inverso: 'fed.png' },
    presentacion: 'La Unión Nacional Bautista de Jóvenes reúne a jóvenes de iglesias bautistas de todo México. Nos une la fe en Jesús y el deseo de servir juntos.',
    mision: 'Unir y formar a los jóvenes bautistas de México para que sigan a Jesús y sirvan en sus iglesias y comunidades.',
    vision: 'Ver a una generación de jóvenes bautistas que vive su fe en cada rincón de México y comparte el amor de Cristo.',
  },
  actividades: [{
    id: 'taller', titulo: 'Taller de liderazgo juvenil', zona: 'America/Mexico_City',
    inicio: '2027-07-10T00:00:00-06:00', fin: '2027-07-11T00:00:00-06:00', diaCompleto: true,
    modalidad: 'En línea', ubicacion: 'En línea', categoria: 'Capacitación', imagen: '53.jpg',
    visible: true, destino: { tipo: 'curso', enlace: campus },
  }, {
    id: 'saltillo', titulo: 'Encuentro de jóvenes', zona: 'America/Monterrey',
    inicio: '2027-07-17T10:00:00-06:00', fin: '2027-07-17T14:00:00-06:00', diaCompleto: false,
    modalidad: 'Presencial', ubicacion: 'Saltillo, Coahuila', categoria: 'Federaciones',
    imagen: '78.jpg', visible: true, destino: { tipo: 'ficha' },
  }, {
    ...congreso, imagen: '186.jpg', destino: { tipo: 'inscripcion', enlace: conajeba.enlace },
  }],
  convocatorias: [{
    id: 'registro', actividadId: congreso.id, accion: 'Inscripciones', enlace: conajeba.enlace,
    vigencia: { inicio: '2026-10-01T00:00:00-06:00', fin: congreso.inicio },
  }],
  federaciones: [{
    id: 'nc', nombre: 'Federación de Jóvenes Bautistas del Norte de Coahuila', siglas: 'FJBNC',
    territorio: 'Norte de Coahuila', entidades: ['coahuila'], redes: [],
  }],
  campanas: [{
    ...eterno, imagen: 'eterno.jpg',
    vigencia: { inicio: '2026-10-01T00:00:00-06:00', fin: '2026-11-01T00:00:00-06:00' },
    episodios: [
      ...eterno.episodios,
      video(19, 'La esperanza que sostiene en tiempos difíciles', 'Josué Blanco', '2AUPF3MgnQg'),
      video(18, 'Cristo, nuestra esperanza', 'María José Canul', 'bkGqQUwF-kg'),
      video(17, 'Esperar cuando no entiendo', 'Clau Olivas', 'K14b_tNr6Dk'),
      video(16, 'Una esperanza que no decepciona', 'Keren Chablé', 'mnFZX92u8kU'),
    ],
  }, {
    ...enero, imagen: 'oracion.jpg', descripcion: '21 días de oración y ayuno con jóvenes de todo México.',
  }],
  plataformas: [{
    id: 'campus', nombre: 'Campus Virtual', orden: 1, imagen: 'web1.jpg', movil: 'v2/movil0.jpg', alt: '',
    descripcion: 'Aprende a tu ritmo con cursos prácticos para servir en tu iglesia y en tu comunidad.',
    accion: 'Explorar cursos', enlace: campus,
  }, { ...galeria, accion: 'Ver las 881 fotos' }, {
    ...conajeba, accion: 'Ver paquetes',
    descripcion: 'Consulta los paquetes disponibles para Torreón y da seguimiento a tu inscripción.',
  }],
  publicaciones: [
    { id: 'foto-315', imagen: '315.jpg', alt: '', orden: 1 },
    { id: 'foto-78', imagen: '78.jpg', alt: '', orden: 2, ordenMovil: 1 },
    { id: 'foto-309', imagen: '309m.jpg', alt: '', orden: 3, ordenMovil: 3, movil: '309.jpg' },
    { id: 'foto-193', imagen: '193.jpg', alt: '', orden: 4 },
    { id: 'foto-248', imagen: '248m.jpg', alt: '', orden: 5, ordenMovil: 2 },
  ],
  redes: [prod.redes[0], { nombre: 'Facebook', enlace: 'https://www.facebook.com/share/18zs37UpEw/?mibextid=wwXIfr' }, ...prod.redes.slice(1)],
} satisfies Portal)

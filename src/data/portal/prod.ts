import { Portal } from '../../contracts/portal.ts'
import { campanas } from './campanas/index.ts'

// Fuentes y pendientes editoriales en docs/portal-unbj/README.md.
export const prod = Portal.parse({
  institucion: {
    nombre: 'Unión Nacional Bautista de Jóvenes',
    lema: 'Un Latir por el Reino',
    cita: 'Que todos sean uno, como tú, Padre, en mí, y yo en ti, para que el mundo crea que tú me enviaste.',
    referencia: 'Juan 17:21',
    totalFederaciones: 43,
    sellos: { naranja: 'fed-naranja.png', tinta: 'fed-tinta.png', inverso: 'fed.png' },
    directiva: {
      imagen: 'directiva.png',
      integrantes: [
        { nombre: 'Sofía Miranda', cargo: 'Difusión', x: 7.55, y: 19.3 },
        { nombre: 'Yeye Pérez', cargo: 'Congresos', x: 19.1, y: 21.7 },
        { nombre: 'Tábatha Luna', cargo: 'Presidente', x: 33.85, y: 24.2 },
        { nombre: 'Pastor Mizraim y Karen Baltazar', cargo: 'Matrimonio consejero', x: 50.9, y: 9.5, pareja: true },
        { nombre: 'Abisaí Aguirre', cargo: 'Administración', x: 67.6, y: 15 },
        { nombre: 'Felipe Hernández', cargo: 'Edificación cristiana', x: 79.7, y: 9.5 },
        { nombre: 'Jonathan Moncada', cargo: 'Evangelismo y misiones', x: 91.55, y: 0 },
      ],
    },
  },
  actividades: [{
    id: 'conajeba-2027', titulo: 'CONAJEBA 2027', zona: 'America/Monterrey',
    inicio: '2027-07-26T00:00:00-06:00', fin: '2027-07-31T00:00:00-06:00', diaCompleto: true,
    modalidad: 'Presencial', ubicacion: 'Torreón, Coahuila', categoria: 'Congreso nacional', imagen: '186.jpg',
    visible: true, destino: { tipo: 'ficha' },
  }],
  campanas,
  plataformas: [{
    id: 'campus', nombre: 'Campus Virtual', orden: 1, imagen: 'web1.jpg', movil: 'v2/movil0.jpg', alt: '',
    descripcion: 'Aprende a tu ritmo con cursos prácticos para servir en tu iglesia y en tu comunidad.',
    accion: 'Explorar cursos', enlace: 'https://campus.unbj.app/',
  }, {
    id: 'galeria', nombre: 'Galería UNBJ', orden: 2, imagen: 'web0.jpg', movil: 'v2/movil1.jpg', alt: '',
    descripcion: 'Vuelve a vivir CONAJEBA 2026 y descarga tus fotos favoritas del álbum Como el Alba.',
    accion: 'Ver galería', enlace: 'https://galeria.unbj.app/',
  }],
  redes: [
    { nombre: 'Instagram', enlace: 'https://www.instagram.com/unbjmx/' },
    { nombre: 'Facebook', enlace: 'https://www.facebook.com/unbjmx' },
    { nombre: 'Spotify', enlace: 'https://open.spotify.com/show/4Oc9AiblXSoXH8s2fyX8tn' },
    { nombre: 'YouTube', enlace: 'https://youtube.com/@unionnacionaljuvenilbautis603' },
    { nombre: 'WhatsApp', enlace: 'https://whatsapp.com/channel/0029Va6l4e04IBhCKrZIih1C' },
  ],
  federaciones: [], publicaciones: [],
  // Precios de contado y cierre copiados de conajeba2027.com el 28 de diciembre de 2026. Mantener iguales.
  convocatorias: [{
    id: 'registro', actividadId: 'conajeba-2027', accion: 'Inscribirme', enlace: 'https://conajeba2027.com/',
    vigencia: { inicio: '2026-12-28T00:00:00-06:00', fin: '2027-05-31T00:00:00-06:00' },
    paquetes: [
      { nombre: 'Solo Congreso', precio: 1777.72, incluye: 'Congreso, kit, 3 comidas y 4 cenas.' },
      { nombre: 'Élite', precio: 4386.67, incluye: 'Lo anterior, 4 desayunos y 4 noches de hotel en habitación cuádruple.' },
    ],
    condiciones: 'Precios de contado. También puedes pagar en 3 cuotas.',
  }],
} satisfies Portal)

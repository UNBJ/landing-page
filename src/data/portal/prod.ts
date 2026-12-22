import { Portal } from '../../contracts/portal.ts'

// Fuentes y pendientes editoriales en docs/portal-unbj/README.md.
export const prod = Portal.parse({
  institucion: {
    nombre: 'Unión Nacional Bautista de Jóvenes',
    lema: 'Un Latir por el Reino',
    cita: 'Que todos sean uno, como tú, Padre, en mí, y yo en ti, para que el mundo crea que tú me enviaste.',
    referencia: 'Juan 17:21',
  },
  actividades: [{
    id: 'conajeba-2027', titulo: 'CONAJEBA 2027', zona: 'America/Monterrey',
    inicio: '2027-07-26T00:00:00-06:00', fin: '2027-07-31T00:00:00-06:00', diaCompleto: true,
    modalidad: 'Presencial', ubicacion: 'Torreón, Coahuila', categoria: 'Congreso nacional',
    visible: true, destino: { tipo: 'ficha' },
  }],
  campanas: [{
    slug: 'eterno-2026', nombre: 'Mes de la Juventud', serie: 'Eterno', mes: '2026-10',
    descripcion: 'Mes de la Juventud. Devocionales sobre la esperanza en Cristo.',
    episodios: [{
      id: 'eterno-20', numero: 20, titulo: 'Vivir hoy con los ojos puestos en la eternidad',
      autor: 'Carolina Ayala', fecha: '2026-10-30',
      medio: { proveedor: 'Spotify', formato: 'Audio', enlace: 'https://open.spotify.com/episode/150TIdgTAlmcSjLswDic2X' },
    }],
  }, {
    slug: 'oracion-y-ayuno-2026', nombre: 'Oración y Ayuno', serie: 'Oración y Ayuno', mes: '2026-01',
    descripcion: 'Consulta los episodios de enero en los canales oficiales de la UNBJ.', episodios: [],
  }],
  plataformas: [{
    id: 'galeria', nombre: 'Galería UNBJ', orden: 2, imagen: 'web0.jpg', movil: 'v2/movil1.jpg', alt: '',
    descripcion: 'Vuelve a vivir CONAJEBA 2026 y descarga tus fotos favoritas del álbum Como el Alba.',
    accion: 'Ver galería', enlace: 'https://galeria.unbj.app/',
  }, {
    id: 'conajeba', nombre: 'CONAJEBA 2027', orden: 3, imagen: 'web2.jpg', movil: 'v2/movil2.jpg', alt: '',
    descripcion: 'Conoce más sobre el encuentro en Torreón, Coahuila.',
    accion: 'Ver CONAJEBA', enlace: 'https://conajeba2027.com/',
  }],
  redes: [
    { nombre: 'Instagram', enlace: 'https://www.instagram.com/unbjmx/' },
    { nombre: 'Spotify', enlace: 'https://open.spotify.com/show/4Oc9AiblXSoXH8s2fyX8tn' },
    { nombre: 'YouTube', enlace: 'https://youtube.com/@unionnacionaljuvenilbautis603' },
    { nombre: 'WhatsApp', enlace: 'https://whatsapp.com/channel/0029Va6l4e04IBhCKrZIih1C' },
  ],
  federaciones: [], publicaciones: [], convocatorias: [],
} satisfies Portal)

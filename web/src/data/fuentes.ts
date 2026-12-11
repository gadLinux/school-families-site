/**
 * Fuentes citadas en /datos. Los códigos Fxxx coinciden con el registro de
 * datos de la investigación, para poder seguir cada cifra hasta su original.
 */
export interface Fuente {
  id: string;
  titulo: string;
  autor: string;
  /** Enlace público al original. Sin URL = documento no publicado en internet. */
  url?: string;
  fecha: string;
  consultada?: string;
  nota?: string;
}

export const fuentes = {
  F002: {
    id: 'F002',
    titulo: 'Resultados académicos: 2.º Bachillerato, titulación, notas medias y PAU',
    autor: 'IES Diego Velázquez',
    url: 'https://site.educa.madrid.org/ies.velazquez.torrelodones/wp-content/uploads/ies.velazquez.torrelodones/2026/03/02-Resultados-2-Bach-y-EVAU.pdf',
    fecha: 'marzo de 2026',
    consultada: '10/07/2026',
  },
  F003: {
    id: 'F003',
    titulo: 'Cartel «Resultados PAU 2026»',
    autor: 'IES Diego Velázquez',
    url: 'https://site.educa.madrid.org/ies.velazquez.torrelodones/wp-content/uploads/ies.velazquez.torrelodones/2026/06/Resultados-PAU-2026_page-0001.jpg',
    fecha: 'junio de 2026',
    consultada: '10/07/2026',
  },
  F008: {
    id: 'F008',
    titulo: 'Recopilación estadística de 2.º ESO, curso 2025-2026',
    autor: 'IES Diego Velázquez (dirección)',
    fecha: '17/07/2026',
    url: '/documentos/F008_recopilacion_estadistica_2eso_2025-26.pdf',
    nota: 'Documento que el centro entregó a la familia (PDF de 27 páginas, solo datos agregados por grupo). Lo publicamos aquí porque no está en internet.',
  },
  F022: {
    id: 'F022',
    titulo: 'Anexo Excel de la resolución 09-OPEN-00285.5/2026: promoción y repetición de la ESO',
    autor: 'Comunidad de Madrid, D.G. de Bilingüismo y Calidad de la Enseñanza (Estadística de la Enseñanza)',
    fecha: '13/11/2026',
    nota: 'Respuesta a una solicitud de acceso a la información pública. Solo datos agregados por curso y nivel.',
  },
  F023: {
    id: 'F023',
    titulo: 'Informes de la Inspección Educativa por curso, ESO 2012-13 a 2024-25',
    autor: 'Comunidad de Madrid, Subdirección General de Inspección Educativa',
    fecha: '13/11/2026',
    nota: 'Anexo de la resolución 09-OPEN-00285.5/2026. Solo datos agregados por centro y nivel.',
  },
  F009: {
    id: 'F009',
    titulo: 'Presentación de resultados PAU 2026',
    autor: 'Comunidad de Madrid, D. G. de Universidades, y universidades públicas de Madrid',
    url: 'https://www.comunidad.madrid/docs/2026-06/presentacion-resultados-pau-2026_vd.pdf?VersionId=YZRTi4DMYdXw5a4lwBLMwbXQtZS2Zg.X',
    fecha: 'junio de 2026',
    consultada: '22/09/2026',
  },
  F011: {
    id: 'F011',
    titulo: 'Buscador de centros educativos: ficha del IES Diego Velázquez (pestaña «Resultados académicos»)',
    autor: 'Comunidad de Madrid, Consejería de Educación',
    url: 'https://gestiona.comunidad.madrid/wpad_pub/run/j/MostrarFichaCentro.icm?cdCentro=28037089',
    fecha: 'consulta en línea',
    consultada: '22/09/2026',
  },
  F019: {
    id: 'F019',
    titulo: 'Serie de la PAU por centro: presentados, % de aptos y notas medias del IES Diego Velázquez, 2013-14 a 2023-24 (Excel, expediente 09-OPEN-00284.4/2026)',
    autor: 'Comunidad de Madrid, D.G. de Universidades',
    fecha: 'notificado el 12/11/2026',
    nota: 'Documento recibido por notificación en respuesta a una solicitud de acceso; no está publicado en internet.',
  },
  F012: {
    id: 'F012',
    titulo: 'Buscador de centros educativos: ficha del IES Diego Velázquez (otras series de «Resultados académicos» y «Datos estadísticos»)',
    autor: 'Comunidad de Madrid, Consejería de Educación',
    url: 'https://gestiona.comunidad.madrid/wpad_pub/run/j/MostrarFichaCentro.icm?cdCentro=28037089',
    fecha: 'consulta en línea',
    consultada: '24/09/2026',
    nota: 'Las series se eligen con las opciones de cada gráfica: «Bachillerato» en titulación; «Nº de alumnos presentados» y «% de alumnos aptos» en la PAU; «Bachillerato» en admisión.',
  },
  F013: {
    id: 'F013',
    titulo: 'Estadística de la Enseñanza: tasas de idoneidad en Educación Obligatoria por edad y sexo',
    autor: 'Comunidad de Madrid, D. G. de Bilingüismo y Calidad de la Enseñanza',
    url: 'https://gestiona.comunidad.madrid/este_web/Report/ReportTemplate?ReportName=27_TasasIdoneidad_EducObligatoriaEdadSexo&ReportDescription=Tasas%20de%20idoneidad&Width=100&Height=650',
    fecha: 'datos provisionales hasta 2023-24',
    consultada: '24/09/2026',
    nota: 'Se elige el área (Comunidad, D.A.T. Oeste o municipio de Torrelodones) y el curso. El municipio incluye todos sus centros, no solo el IES.',
  },
  RD534: {
    id: 'RD 534/2024',
    titulo: 'Real Decreto 534/2024, requisitos de acceso a las enseñanzas universitarias oficiales de Grado',
    autor: 'Boletín Oficial del Estado',
    url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2024-11858',
    fecha: 'texto consolidado',
    nota: 'Art. 10.1: solo pueden presentarse a la PAU quienes tengan el título de Bachiller.',
  },
} satisfies Record<string, Fuente>;

export type FuenteId = keyof typeof fuentes;

/** Una cita concreta: qué fuente y en qué página está la cifra. */
export interface Cita {
  fuente: FuenteId;
  pagina?: string;
  dato?: string;
}

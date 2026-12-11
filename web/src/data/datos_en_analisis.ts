/**
 * Datos en análisis (/datos-en-analisis).
 *
 * Solo datos estadísticos o agregados del centro que las familias han pedido.
 * No se incluye ningún dato de alumnos identificables, ni de salud, ni de
 * expedientes personales. Cada entrada se redacta como hecho verificable:
 * fecha, respuesta recibida y norma aplicable, sin imputar intención.
 *
 * Estados: «En tramitación» (el órgano todavía no ha resuelto), «Punto muerto»
 * (sin respuesta en plazo, o respuesta que no resuelve lo pedido) o «Resuelto».
 */

export type Estado = 'En tramitación' | 'Punto muerto' | 'Resuelto';

export interface DatoEnAnalisis {
  id: string;
  /** Qué dato se ha pedido, en términos agregados. */
  dato: string;
  /** Organismo al que se pidió. */
  pedidoA: string;
  /** Fechas de la solicitud. */
  fechaSolicitud: string;
  /** Respuesta recibida, o ausencia de ella. */
  respuesta: string;
  /** Norma que se considera aplicable. Valoración pendiente del órgano competente. */
  norma: string;
  /** Vía en la que está el asunto (DAT, Transparencia, CTPD…). */
  via: string;
  /** true si el órgano ha denegado lo pedido (en todo o en parte). */
  denegado: boolean;
  /** Por qué se considera incumplido el marco legal. Vacío si no hay denegación. */
  motivoIncumplimiento: string;
  estado: Estado;
  /** Siguiente paso previsto. */
  siguientePaso: string;
}

export const datosEnAnalisis: DatoEnAnalisis[] = [
  {
    id: 'D01',
    dato: 'Número de alumnos de 2.º de Bachillerato (2025-26) por modalidad, titulados en ordinaria y extraordinaria, no titulados y no presentados a la PAU, en cifras absolutas.',
    pedidoA: 'IES Diego Velázquez',
    fechaSolicitud: '10/09/2026 y 15/10/2026',
    respuesta: 'Remite a los análisis publicados en la web. Dice que el resto de datos «no son elaborados por el centro con carácter general».',
    norma: 'Ley 10/2019 de la Comunidad de Madrid, art. 40.2.c (un tratamiento informatizado de uso corriente no es reelaboración); art. 43.2 (respuesta motivada).',
    via: 'Consejo de Transparencia y Protección de Datos (CTPD)',
    denegado: true,
    motivoIncumplimiento: 'Denegado el 4/11: dice que el dato no se elabora. Contar matriculados y titulados de las actas es un tratamiento informatizado de uso corriente (art. 40.2.c Ley 10/2019), y la respuesta no está motivada (art. 43.2).',
    estado: 'En tramitación',
    siguientePaso: 'Reclamación E009 presentada el 11/11/2026 (nº 53/101032.9/26) y ampliada el 01/12; el Consejo la admitió a trámite el 03/12/2026 (expediente 1021/2026). Resolución prevista antes del 11/02/2027.',
  },
  {
    id: 'D02',
    dato: 'Método de cálculo de las cifras de aptos en la PAU que publica el centro: convocatorias y alumnos incluidos, responsable de la elaboración y fecha de inicio de la serie.',
    pedidoA: 'IES Diego Velázquez',
    fechaSolicitud: '10/09/2026 y 15/10/2026',
    respuesta: '«No procede» una explicación más detallada; las cifras proceden de universidades e Inspección.',
    norma: 'Ley 19/2013, art. 20.2 (motivación de la resolución); Ley 10/2019 CM, art. 43.2 y 43.6 (la remisión a la web solo vale para lo publicado).',
    via: 'CTPD',
    denegado: true,
    motivoIncumplimiento: 'Denegado el 4/11: «no procede» explicar el método. No es una causa de inadmisión ni de denegación (arts. 18 y 20.2 Ley 19/2013). Las cifras las publica el propio centro, y la respuesta no está motivada.',
    estado: 'En tramitación',
    siguientePaso: 'Incluido en la reclamación E009 (expediente 1021/2026, resolución prevista antes del 11/02/2027).',
  },
  {
    id: 'D03',
    dato: 'Matrícula de la ESO por curso y grupo (2023-24 a 2026-27); continuidad de un curso a otro; promoción en convocatoria ordinaria y extraordinaria por separado; repetidores.',
    pedidoA: 'IES Diego Velázquez',
    fechaSolicitud: '10/09/2026 y 15/10/2026',
    respuesta: 'Remite a los datos publicados por niveles. Dice que «no existe análisis de la continuidad»; que no se elaboran el resto de datos.',
    norma: 'Ley 10/2019 CM, art. 40.2.c y 43.6; Ley 19/2013, art. 20.2.',
    via: 'CTPD',
    denegado: true,
    motivoIncumplimiento: 'Denegado en parte el 4/11: dice que la continuidad «no existe» y que el resto no se elabora. Los datos agregados de matrícula de cursos consecutivos son un tratamiento de uso corriente (art. 40.2.c Ley 10/2019), y la respuesta no está motivada (art. 20.2 Ley 19/2013).',
    estado: 'En tramitación',
    siguientePaso: 'Incluido en la reclamación E009. La comunicación del Consejo solo menciona la parte de E002: se vigila si abre expediente también por esta parte. La continuidad de la ESO se reclama además a la Consejería (E013).',
  },
  {
    id: 'D04',
    dato: 'Horas lectivas sin profesor en un grupo de 2.º de ESO (2025-26) y número de partes de guardia registrados.',
    pedidoA: 'IES Diego Velázquez',
    fechaSolicitud: '10/09/2026 y 15/10/2026',
    respuesta: 'El centro (4/11) dice que no tiene esos datos ni archivo de guardias. La DAT Madrid-Oeste (resolución de 09/12/2026, notificada el 10/12) desestima la queja: considera motivada la respuesta del centro y dice que la información requiere reelaboración.',
    norma: 'Ley 19/2013, art. 18.1.c (causa de inadmisión por reelaboración, que exige resolución motivada), art. 19.2 (concreción de la solicitud antes de inadmitir) y art. 20.2. La Orden de 29 de junio de 1994 (instrucción 101) prevé el parte de guardia.',
    via: 'DAT Madrid-Oeste (Inspección)',
    denegado: true,
    motivoIncumplimiento: 'Denegado el 4/11: dice que no tiene los datos. La DAT desestima la queja el 09/12 sin señalar qué datos exigen reelaboración: lo que ya existe (partes de guardia, tareas dejadas por el profesorado ausente) puede entregarse sin reelaborar, y el art. 19.2 obliga a pedir concreción antes de inadmitir. La instrucción 101 de 1994 obliga a anotar las ausencias en el parte de guardia.',
    estado: 'En tramitación',
    siguientePaso: 'Reclamación ante el Consejo de Transparencia presentada el 10/12/2026 (nº 53/299950.9/26) contra la denegación del centro; se pidió además a la DAT el informe de la Inspección de 28/11/2026 (10/12, resolución hacia el 30/12) y al centro los documentos de guardias que ya existan (se entrega el 11/12).',
  },
  {
    id: 'D05',
    dato: 'Serie oficial de la PAU (aptos, presentados y matriculados), desde el curso 2013-14, con desglose por convocatoria y método de cálculo.',
    pedidoA: 'Consejería de Educación, Ciencia y Universidades (Transparencia)',
    fechaSolicitud: '15/10/2026',
    respuesta: 'Excel recibido el 12/11/2026 (2013-14 a 2023-24): presentados, % de aptos y notas medias. No incluye matriculados ni titulados ni el desglose por convocatoria. El punto 2 (cifras por convocatoria hasta 2024-25 o 2025-26) queda «en curso de elaboración», sin plazo.',
    norma: 'Ley 10/2019 CM, art. 42.1 (plazo de 20 días hábiles, ampliable en 20).',
    via: 'Transparencia CM',
    denegado: true,
    motivoIncumplimiento: 'El punto 2 se deja «en curso de elaboración» sin plazo. La Consejería ya elaboró el Excel hasta 2023-24, y una respuesta sin fecha no atiende lo pedido (arts. 42 y 43 Ley 10/2019).',
    estado: 'En tramitación',
    siguientePaso: 'Reclamación presentada el 26/11/2026 (nº 53/216536.9/26, ampliada el 01/12) por el punto 2. Resolución prevista hacia el 26/02/2027.',
  },
  {
    id: 'D06',
    dato: 'Denominador de la PAU: matriculados, titulados y presentados del centro por curso.',
    pedidoA: 'Consejería de Educación, Ciencia y Universidades (Transparencia)',
    fechaSolicitud: '15/10/2026',
    respuesta: 'Resolución 13/11/2026 (09-OPEN-00283.3): matrícula de 2.º de Bachillerato por modalidad y titulación 2016-17 a 2024-25. El anexo se recibió el 01-02/12/2026 (E014): 2.º de Bachillerato 2025-26 = 209 alumnos. No da presentados ni titulados por convocatoria; los puntos de PAU se declaran «no contestables».',
    norma: 'Ley 10/2019 CM, art. 42.1 y 43.2 (respuesta motivada).',
    via: 'Transparencia CM',
    denegado: true,
    motivoIncumplimiento: 'Denegado en parte el 13/11: los puntos de PAU no se contestan. La misma Consejería facilitó el 12/11 los presentados de la PAU del centro (Excel de la D.G. de Universidades). Así, la motivación para no darlos no se sostiene.',
    estado: 'En tramitación',
    siguientePaso: 'Reclamación presentada el 01/12/2026 (E013, nº 53/238593.9/26). Resolución prevista hacia el 01/03/2027.',
  },
  {
    id: 'D07',
    dato: 'Matrícula y continuidad de la ESO (1.º a 4.º), y promoción y repetición por evaluación ordinaria y extraordinaria.',
    pedidoA: 'Consejería de Educación, Ciencia y Universidades (Transparencia e Inspección)',
    fechaSolicitud: '15/10/2026',
    respuesta: 'Resoluciones 13/11/2026 (09-OPEN-00285.5 y 09-OPEN-00283.3). Promoción y repetición de la ESO por curso, 2012-13 a 2024-25 (Excel y 39 informes de Inspección). Matrícula de la ESO por curso y grupo, 2023-24 a 2025-26. No da la continuidad de un curso a otro ni la promoción por convocatoria.',
    norma: 'Ley 10/2019 CM, art. 42.1 y 43.2 (respuesta motivada).',
    via: 'Transparencia CM',
    denegado: true,
    motivoIncumplimiento: 'Denegado en parte el 13/11: no se contesta el criterio de cómputo de la serie ni la definición de promoción (puntos 4 y 5), y se remite a la LOMLOE. Eso no responde a lo pedido.',
    estado: 'En tramitación',
    siguientePaso: 'Reclamaciones presentadas el 01/12/2026: E012 por los puntos 4 y 5 (criterio y definición de promoción; nº 53/237344.9/26) y E013 por la continuidad de la ESO. Resolución prevista hacia el 01/03/2027.',
  },
  {
    id: 'D08',
    dato: 'Excel con las cifras de la serie oficial de la PAU, anunciado en la resolución de la solicitud D05.',
    pedidoA: 'D.G. de Universidades',
    fechaSolicitud: '11/11/2026',
    respuesta: 'Excel recibido el 12/11/2026 (nº 69/314709.9/26): presentados, aptos y notas de la PAU del centro de 2013-14 a 2023-24.',
    norma: 'Ley 10/2019 CM, art. 42.1.',
    via: 'Transparencia CM (D.G. de Universidades)',
    denegado: false,
    motivoIncumplimiento: '',
    estado: 'Resuelto',
    siguientePaso: 'Atendido. Los datos se usan en la comparativa de PAU de la sección Análisis.',
  },
  {
    id: 'D09',
    dato: 'Anexo Excel de la resolución 09-OPEN-00283.3: tablas de la Estadística de la Enseñanza de 2.º de Bachillerato y de la ESO.',
    pedidoA: 'Consejería de Educación, Ciencia y Universidades (Transparencia CM)',
    fechaSolicitud: '15/10/2026',
    respuesta: 'Anexo recibido el 01-02/12/2026 de la D.G. de Bilingüismo (petición del 01/12, nº 69/516862.9/26): matrícula de 2.º de Bachillerato por modalidad y edad, matrícula de la ESO por curso y grupo 2023-24 a 2025-26.',
    norma: 'Ley 10/2019 CM, art. 42.1 (anexo de la resolución).',
    via: 'Transparencia CM',
    denegado: false,
    motivoIncumplimiento: '',
    estado: 'Resuelto',
    siguientePaso: 'Atendido. Sus datos se usan en la sección Análisis.',
  },
  {
    id: 'D10',
    dato: 'Estudio interno al que se refirió el centro en el Consejo Escolar (resultados, abandono y continuidad), o un resumen suyo.',
    pedidoA: 'IES Diego Velázquez',
    fechaSolicitud: '10/09/2026 y 15/10/2026',
    respuesta: 'Carta del 4/11/2026: deniega por «inconcreta» y dice que el acta solo la pueden pedir los miembros del Consejo Escolar.',
    norma: 'Ley 19/2013, arts. 12, 13 y 20.2 (la denegación debe motivarse); art. 19.2 (pedir concreción antes de inadmitir).',
    via: 'CTPD',
    denegado: true,
    motivoIncumplimiento: 'Se inadmite por «inconcreta» sin haber pedido concreción al solicitante, que es lo que exige el art. 19.2 de la Ley 19/2013.',
    estado: 'En tramitación',
    siguientePaso: 'Reclamación E402 presentada el 11/11/2026 (nº 53/100741.9/26). Expediente 1022/2026, resolución prevista antes del 11/02/2027.',
  },
  {
    id: 'D11',
    dato: 'Protocolo antiacoso del centro y su Plan de Convivencia.',
    pedidoA: 'IES Diego Velázquez',
    fechaSolicitud: '15/10/2026',
    respuesta: 'Carta del 4/11/2026: remite a protocolos públicos de la Subdirección General de Inspección. No facilita el Plan de Convivencia ni la concreción propia del centro.',
    norma: 'Ley 19/2013, arts. 12 y 13; Ley 10/2019 CM, art. 43.2 y 43.6.',
    via: 'IES Diego Velázquez',
    denegado: true,
    motivoIncumplimiento: 'La remisión a protocolos generales solo atiende lo publicado; no responde por el documento propio del centro.',
    estado: 'En tramitación',
    siguientePaso: 'Por decidir si se reclama o se pide por separado el Plan de Convivencia.',
  },
  {
    id: 'D12',
    dato: 'Nombramientos y ceses de la dirección del centro desde 2014.',
    pedidoA: 'Consejería de Educación, Ciencia y Universidades (Transparencia)',
    fechaSolicitud: '15/10/2026',
    respuesta: 'Concedido el 27/10/2026 (ref. 69/170272.9/26), con cuatro anexos.',
    norma: 'Ley 10/2019 CM, art. 42.1.',
    via: 'Transparencia CM',
    denegado: false,
    motivoIncumplimiento: '',
    estado: 'Resuelto',
    siguientePaso: 'Atendido.',
  },
];

/**
 * Datos reclamados a fuentes distintas del centro. Sirve para ver qué se ha
 * tenido que pedir fuera del IES.
 */
export const otrasFuentes = [
  'Consejería de Educación, Ciencia y Universidades (Transparencia CM): series de PAU y matrícula.',
  'D.G. de Universidades: cifras de la PAU y anexo de la resolución de la serie oficial.',
  'Servicio de Inspección Educativa (vía Transparencia CM): promoción y repetición de la ESO.',
  'Consejo de Transparencia y Protección de Datos de la Comunidad de Madrid: reclamaciones por las respuestas del IES.',
];

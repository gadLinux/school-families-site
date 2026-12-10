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
    siguientePaso: 'Reclamación presentada el 11/11/2026. Resolución prevista antes del 11/02/2027.',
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
    siguientePaso: 'Incluido en la reclamación del 11/11/2026.',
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
    siguientePaso: 'Incluido en la reclamación del 11/11/2026.',
  },
  {
    id: 'D04',
    dato: 'Horas lectivas sin profesor en un grupo de 2.º de ESO (2025-26) y número de partes de guardia registrados.',
    pedidoA: 'IES Diego Velázquez',
    fechaSolicitud: '10/09/2026 y 15/10/2026',
    respuesta: 'El centro (4/11) dice que no tiene esos datos, que no dispone de medios automatizados para extraerlos y que no guarda archivo de las actividades de guardia. La DAT Madrid-Oeste (resolución de 09/12/2026, notificada el 10/12/2026) desestima la queja: considera motivada la respuesta del centro y dice que la información requiere una acción previa de reelaboración.',
    norma: 'Ley 19/2013, art. 18.1.c (causa de inadmisión por reelaboración, que exige resolución motivada), art. 19.2 (concreción de la solicitud antes de inadmitir) y art. 20.2. La Orden de 29 de junio de 1994 (instrucción 101) prevé el parte de guardia.',
    via: 'DAT Madrid-Oeste (Inspección)',
    denegado: true,
    motivoIncumplimiento: 'Denegado el 4/11: dice que no tiene los datos. La DAT desestima la queja el 09/12 sin señalar qué datos exigen reelaboración: lo que ya existe (partes de guardia, tareas dejadas por el profesorado ausente) puede entregarse sin reelaborar, y el art. 19.2 obliga a pedir concreción antes de inadmitir. La instrucción 101 de 1994 obliga a anotar las ausencias en el parte de guardia.',
    estado: 'Resuelto',
    siguientePaso: 'Valorar la reclamación ante el Consejo de Transparencia (Ley 10/2019, arts. 47 y 48; Ley 19/2013, art. 24.2). Plazo de un mes desde la notificación de la respuesta del centro, fecha por confirmar.',
  },
  {
    id: 'D05',
    dato: 'Serie oficial de la PAU (aptos, presentados y matriculados), desde el curso 2013-14, con desglose por convocatoria y método de cálculo.',
    pedidoA: 'Consejería de Educación, Ciencia y Universidades (Transparencia)',
    fechaSolicitud: '15/10/2026',
    respuesta: 'Excel recibido el 12/11/2026 (2013-14 a 2023-24): presentados, % de aptos y notas medias. No incluye matriculados ni titulados, ni el desglose por convocatoria. Comparado con lo publicado por el centro (ver la comparativa de esta página).',
    norma: 'Ley 10/2019 CM, art. 42.1 (plazo de 20 días hábiles, ampliable en 20).',
    via: 'Transparencia CM',
    denegado: false,
    motivoIncumplimiento: '',
    estado: 'En tramitación',
    siguientePaso: 'Pedir los matriculados y titulados y el desglose por convocatoria. Los datos que se reciban se comunicarán al CTPD.',
  },
  {
    id: 'D06',
    dato: 'Denominador de la PAU: matriculados, titulados y presentados del centro por curso.',
    pedidoA: 'Consejería de Educación, Ciencia y Universidades (Transparencia)',
    fechaSolicitud: '15/10/2026',
    respuesta: 'Resolución 13/11/2026 (09-OPEN-00283.3): matrícula de 2.º de Bachillerato por modalidad y titulación 2016-17 a 2024-25, de la Estadística. No da presentados ni titulados por convocatoria. Los puntos de PAU se declaran «no contestables» porque la Estadística no los recoge.',
    norma: 'Ley 10/2019 CM, art. 42.1 y 43.2 (respuesta motivada).',
    via: 'Transparencia CM',
    denegado: true,
    motivoIncumplimiento: 'Denegado en parte el 13/11: los puntos de PAU no se contestan. La misma Consejería facilitó el 12/11 los presentados de la PAU del centro (Excel de la D.G. de Universidades). Así, la motivación para no darlos no se sostiene.',
    estado: 'En tramitación',
    siguientePaso: 'Reclamación ante el CTPD (art. 47 Ley 10/2019) antes del 13/12/2026. Decidir si va junto con D07.',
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
    siguientePaso: 'Reclamación ante el CTPD (art. 47 Ley 10/2019) antes del 13/12/2026 por los puntos 4 y 5. Ver E008.',
  },
  {
    id: 'D08',
    dato: 'Excel con las cifras de la serie oficial de la PAU, anunciado en la resolución de la solicitud D05.',
    pedidoA: 'D.G. de Universidades',
    fechaSolicitud: '11/11/2026',
    respuesta: 'Pendiente. Solicitud presentada tras la comunicación de inicio del expediente.',
    norma: 'Ley 10/2019 CM, art. 42.1.',
    via: 'Transparencia CM (D.G. de Universidades)',
    denegado: false,
    motivoIncumplimiento: '',
    estado: 'En tramitación',
    siguientePaso: 'Esperar la remisión. Si no llega, valorar reclamación.',
  },
  {
    id: 'D09',
    dato: 'Anexo Excel de la resolución 09-OPEN-00283.3: tablas de la Estadística de la Enseñanza de 2.º de Bachillerato y de la ESO.',
    pedidoA: 'Consejería de Educación, Ciencia y Universidades (Transparencia CM)',
    fechaSolicitud: '15/10/2026',
    respuesta: 'Citado en la resolución del 13/11/2026. No recibido en el momento de esta página.',
    norma: 'Ley 10/2019 CM, art. 42.1 (anexo de la resolución).',
    via: 'Transparencia CM',
    denegado: false,
    motivoIncumplimiento: '',
    estado: 'En tramitación',
    siguientePaso: 'Comprobar en la sede electrónica. Si no está, pedirlo a la D.G. de Bilingüismo.',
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

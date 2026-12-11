/**
 * Registro de cambios de la web, del más reciente al más antiguo. Se conservan
 * solo los 4 últimos cambios; al añadir uno nuevo, se borra el más antiguo.
 * La portada los muestra todos. Cada versión separa lo añadido, lo modificado,
 * lo verificado y, sobre todo, las correcciones de datos: si una cifra publicada
 * estaba mal, aquí se dice cuál, por qué y qué la sustituye.
 */
export interface Version {
  /** Fecha de publicación, en texto. */
  fecha: string;
  /** Commit desplegado, si se conoce. */
  commit?: string;
  resumen: string;
  anadido: string[];
  modificado: string[];
  verificaciones: string[];
  correcciones: string[];
}

export const versiones: Version[] = [
  {
    fecha: '11 de diciembre de 2026',
    resumen: 'Nueva sección Análisis con seis análisis detallados en pestañas, Datos con filtros por tema y «Datos en análisis» al día.',
    anadido: [
      'Sección [Análisis](/analisis): seis análisis, cada uno en una pestaña (PAU, quien suspende y pasa de curso, repetidores y cuántos repiten en el centro, Matemáticas, grupos de 2.º, promoción frente a la Comunidad) con sus datos, qué significan, conclusiones y límites, y botones de Me gusta y No me gusta.',
      'En [Análisis](/analisis#perdon-eso): tasa de promoción de quienes suspenden alguna materia, de 1.º a 4.º ESO, 2012-13 a 2024-25, comparada con los centros públicos de la Comunidad y de la DAT Madrid-Oeste, con sus conclusiones y sus límites.',
    ],
    modificado: [
      '[Datos en análisis](/datos-en-analisis): D08 y D09 pasan a resueltos (Excel de la PAU y anexo recibidos), se actualizan las reclamaciones en curso (D01 a D07) y se añaden D10 a D12 (estudio del Consejo Escolar, protocolo antiacoso, nombramientos de la dirección).',
      '[Datos](/datos): vuelve a tener solo las tarjetas, con filtros por tema; los análisis se han movido a su sección.',
    ],
    verificaciones: [
      'La tasa se calcula con las columnas «Positiva todas» y «Sí promocionan o titulan» de los informes de Inspección. Las dos columnas cuadran con la suma de alumnos que promocionan con 0 a 4 materias suspensas en los 52 casos del centro.',
      'Revisión de todas las cifras de Datos y Análisis contra los documentos originales: Excel de la D.G. de Universidades, PDF del centro, Excel de la Consejería, los 39 informes de Inspección, la estadística interna de 2.º ESO y las capturas del buscador de centros. Coinciden salvo lo que se corrige abajo.',
      'La serie de idoneidad (12 a 15 años) solo tiene captura guardada de 2023-24, que coincide. La de 2014-15 a 2022-23 se leyó del portal de estadística y queda pendiente de cotejar.',
    ],
    correcciones: [
      'Repetidores: el acumulado dejaba fuera 2024-25, aunque el Excel trae los dos datos. Ahora va de 2012-13 a 2024-25: 397 de 675 repiten en el centro (58,8 %) y 278 se van (41,2 %). Antes: 382 de 655 (58,3 %).',
      'Matemáticas y Lengua de 4.º ESO, 2018-19 a 2021-22: el informe de Inspección repite cada materia en dos bloques y se sumaban los dos. Corregido, la cifra de la Comunidad cambia hasta 1,2 puntos (Matemáticas 2018-19: 69,2 % en lugar de 68,1 %) y la del IES de 2020-21 pasa de 88,3 % a 87,6 %.',
      'Matemáticas de 4.º ESO en 2024-25: el 78,7 % de la Comunidad es el aprobado de quienes cursan Matemáticas B, no el de todo el alumnado. Ahora se dice así, y se explica que esa comparación perjudica al IES.',
      'Promoción frente a la Comunidad: la diferencia más pequeña es de 1,0 puntos (no 1,1), y las medias son 11,7 en 2.º, 9,6 en 1.º y 4.º y 7,0 en 3.º, calculadas con las mismas cifras que muestra la tabla.',
      'Nota media de la PAU de 2014-15 en el CSV de notas: 6,92, como en el PDF del centro (ponía 6,97).',
      'Promoción de 2.º ESO desde 2015-16: entre el 90,1 % y el 97,7 % (ponía 89,5 %, que es la cifra de la Inspección y no la del gráfico).',
      'Tasa de promoción de quien suspende: la distancia con la Comunidad en 3.º ESO no «se ha duplicado», sino que pasa de 1,7 a 11,6 puntos. Los niveles tienen de 130 a 215 alumnos, no de 140 a 200.',
      'PAU: la cifra oficial se atribuye a su fuente (Excel de la D.G. de Universidades, F019) y el CSV descargable cubre ya de 2013-14 a 2023-24.',
    ],
  },
  {
    fecha: '13 de noviembre de 2026',
    resumen: 'Promoción de la ESO con cifras oficiales desde 2012-13, comparada con los centros públicos de la Comunidad, y corrección de la serie que mezclaba dos columnas.',
    anadido: [
      'En [Análisis](/analisis#promocion-eso-comparativa): promoción de 1.º a 4.º ESO del IES y de los centros públicos de la Comunidad, 2012-13 a 2024-25, con sus conclusiones, sus límites y las discrepancias del centro.',
      'Dos resoluciones nuevas (09-OPEN-00283.3 y 09-OPEN-00285.5), con su anexo Excel y 39 informes de Inspección por curso.',
    ],
    modificado: [
      'Gráfica de promoción de 1.º y 2.º ESO en [Datos](/datos): ahora usa las cifras oficiales de 2012-13 a 2024-25. Solo 2025-26 sigue siendo dato del centro, sin cifra oficial todavía.',
      'D06 y D07 de «Datos en análisis» se actualizan con la respuesta del 13/11. Se marcan como denegados en parte, y se añade D09 (anexo no recibido).',
    ],
    verificaciones: [
      'El Excel de la Consejería coincide con los informes de Inspección en el número de alumnos evaluados en 42 de 52 celdas. Las diferencias son de 1 a 4 alumnos y se concentran en 4.º ESO.',
      'Cada cifra de promoción se calcula como promocionan entre evaluados, y se contrasta con la columna «Sí promocionan o titulan» de la Inspección.',
    ],
    correcciones: [
      'La serie de promoción de 1.º ESO que publicábamos mezclaba dos columnas. El salto de 2015-16 (de 76 % a 98,9 %, +22,9 puntos) comparaba «aprobados en todas las materias» con «promocionan o titulan». Con la misma columna, la subida es de 4,9 puntos.',
      'La serie de 2.º ESO del centro (F008) daba 93,2 % para 2018-19, frente al 97,7 % de la Inspección. Para 2019-20, 2023-24 y 2024-25 también hay diferencias de menos de un punto.',
      'La serie de 2012-13 a 2014-15 del centro no coincide con ninguna columna oficial. Se sustituye por la oficial.',
    ],
  },
  {
    fecha: '12 de noviembre de 2026',
    resumen: 'Comparativa PAU: las cifras oficiales de la Comunidad de Madrid frente a las que publica el centro, con sus conclusiones y sus límites.',
    anadido: [
      'En [Análisis](/analisis#pau-oficial-publicado): tabla por curso (2013-14 a 2023-24) con presentados, % de aptos y notas medias, oficiales y publicadas por el centro.',
      'Conclusiones y límites de la comparativa, redactados como hechos verificables.',
    ],
    modificado: [
      'La fila de la serie oficial de la PAU refleja el Excel recibido el 12/11/2026.',
    ],
    verificaciones: [
      'Las cifras publicadas por el centro se han comprobado una a una contra el documento original F002 (páginas 4 y 5): coinciden.',
      'Las cifras oficiales proceden del Excel de la D.G. de Universidades, con su fecha de notificación.',
    ],
    correcciones: [],
  },
  {
    fecha: '12 de noviembre de 2026',
    commit: 'f8a24e3',
    resumen: 'Nueva sección «Datos en análisis»: los datos estadísticos que se han pedido al centro, cuáles se han denegado y qué norma creemos incumplida.',
    anadido: [
      'Página [Datos en análisis](/datos-en-analisis): una fila por dato pedido, con fecha, respuesta, norma aplicable (subrayada), vía y estado.',
      'Los datos denegados aparecen en rojo, con el motivo por el que creemos que se incumple la norma. Los que siguen en trámite no llevan esa marca.',
      'Otras fuentes: los datos que el centro no ha facilitado y que se han pedido a la Consejería, a la D.G. de Universidades, a la Inspección o al Consejo de Transparencia.',
    ],
    modificado: [
      'Enlace «Datos en análisis» en el menú. «Datos» solo se marca como activo en su propia página.',
      'Los datos de la nueva sección están en una base de datos de PocketBase, con lectura pública. Se pueden añadir datos sin cambiar la web.',
    ],
    verificaciones: [
      'Las normas citadas (Ley 19/2013, arts. 18.1.c y 20.2; Ley 10/2019 de la Comunidad de Madrid, arts. 40.2.c, 42, 43 y 48; instrucción 101 de 1994) se han cotejado con los textos consolidados.',
      'La sección no incluye datos de alumnos identificables, de salud ni de expedientes personales.',
    ],
    correcciones: [],
  },
];

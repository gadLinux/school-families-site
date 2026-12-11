/**
 * Promoción en la ESO: IES frente a centros públicos de la Comunidad, 2012-13 a 2024-25.
 *
 * ies: % que promociona (o titula, en 4.º) en el IES, según el Excel de la Consejería
 *      (09-OPEN-00285.5/2026, F022). Coincide con los informes de Inspección (F023)
 *      salvo 4.º ESO en algún curso y un alumno en 2.º 2021-22.
 * cm:  % que promociona en los centros públicos de la Comunidad, según los informes de
 *      Inspección (F023, documento 1 GLOBAL).
 * Orden de niveles: 1.º, 2.º, 3.º y 4.º ESO.
 */

export interface FilaPromocionEso {
  curso: string;
  ies: number[];
  cm: number[];
}

export const comparativaEso: FilaPromocionEso[] = [
  { curso: '2012-13', ies: [91.2, 90.6, 88.5, 89.2], cm: [81.3, 75.0, 79.2, 78.6] },
  { curso: '2013-14', ies: [91.4, 91.0, 81.8, 80.5], cm: [82.1, 77.2, 80.8, 78.7] },
  { curso: '2014-15', ies: [94.0, 90.6, 88.9, 89.6], cm: [83.9, 75.0, 81.4, 80.1] },
  { curso: '2015-16', ies: [98.9, 90.1, 90.1, 88.2], cm: [84.5, 79.6, 80.5, 81.8] },
  { curso: '2016-17', ies: [93.1, 91.6, 86.2, 88.2], cm: [84.6, 79.5, 79.9, 77.3] },
  { curso: '2017-18', ies: [97.7, 97.3, 94.7, 86.7], cm: [84.5, 81.5, 82.4, 79.3] },
  { curso: '2018-19', ies: [93.1, 97.7, 86.8, 88.5], cm: [87.2, 81.9, 81.2, 78.5] },
  { curso: '2019-20', ies: [100.0, 96.2, 96.3, 99.4], cm: [90.7, 88.2, 90.1, 89.9] },
  { curso: '2020-21', ies: [96.8, 95.2, 89.2, 95.5], cm: [88.3, 82.5, 80.6, 80.6] },
  { curso: '2021-22', ies: [97.4, 90.1, 87.1, 90.4], cm: [86.1, 86.0, 83.7, 81.9] },
  { curso: '2022-23', ies: [97.9, 94.7, 92.2, 93.4], cm: [87.6, 85.7, 87.5, 82.4] },
  { curso: '2023-24', ies: [96.7, 92.2, 95.9, 97.1], cm: [88.7, 84.1, 87.7, 85.8] },
  { curso: '2024-25', ies: [95.7, 95.2, 96.4, 98.8], cm: [89.0, 84.4, 87.5, 86.2] },
];

/** Conclusiones redactadas como hechos verificables. Sin imputar intención. */
export const conclusionesEso = [
  'En los 52 casos (13 cursos por 4 niveles), el % de promoción del IES es superior al de los centros públicos de la Comunidad. La diferencia más pequeña es de 1,0 puntos (3.º ESO, 2013-14).',
  'La diferencia media es de 11,7 puntos en 2.º ESO, 9,6 en 1.º, 9,6 en 4.º y 7,0 en 3.º.',
  'Las dos fuentes oficiales coinciden en el número de alumnos evaluados en 42 de 52 celdas. En 4.º ESO de 2018-19 a 2022-23 el Excel tiene entre 2 y 4 alumnos menos que el informe de Inspección; las otras cinco celdas difieren en un alumno. La Consejería no lo explica.',
  'El salto de 1.º ESO en 2015-16 que publicábamos (de 76 % a 98,9 %) mezclaba dos columnas distintas. Con la misma columna, la subida es de 4,9 puntos (de 94,0 % a 98,9 %), y en 2.º ESO baja 0,5 puntos.',
];

/** Lo que no permiten saber estas cifras. */
export const limitesEso = [
  'No separan la convocatoria ordinaria de la extraordinaria. La Consejería lo confirma en la resolución 09-OPEN-00285.5/2026.',
  'No dan la continuidad de un alumno de un curso a otro. La Estadística no hace seguimiento individual (resolución 09-OPEN-00283.3/2026).',
  'No explican por qué el Excel y la Inspección difieren en el número de evaluados de 4.º ESO.',
  'No explican las celdas vacías de repetidores en 2020-21 (1.º y 4.º ESO) del Excel.',
];

/**
 * Datos del centro que no coinciden con los oficiales, y en qué sentido van.
 * «Centro» = F008 (estadística interna del IES) y F012/F002 (cifras publicadas).
 */
export const discrepanciasCentro = [
  'Promoción de 2.º ESO según F008 (datos del centro) frente a la Inspección: 2018-19, 93,2 % frente a 97,7 %; 2019-20, 96,9 % frente a 96,2 %; 2023-24, 93,0 % frente a 92,2 %; 2024-25, 95,0 % frente a 95,2 %. En 2018-19 la diferencia es de 4,5 puntos.',
  'La serie de F008 de 2012-13 a 2014-15 no coincide con ninguna de las dos columnas oficiales («Positiva todas» o «Sí promocionan»). En 2015-16 se pasa a la columna «Sí promocionan», que es la que la Inspección publica para la promoción.',
  'El 2025-26 solo tiene cifras del centro (F008). No hay todavía cifra oficial, así que la caída de 2.º ESO que destaca la página se basa en un dato no verificado.',
  'Aptos de la PAU que publica el centro frente a los oficiales: el centro es más alto en los seis cursos desde 2018-19 (entre 0,55 y 3,04 puntos). Ver la comparativa PAU de esta página.',
];

/** Sesgo: sentido de las diferencias y lo que no puede descartarse. */
export const sesgoCentro = [
  'En la PAU, todas las diferencias van en el mismo sentido: el centro publica más aptos que la cifra oficial. Eso no prueba una intención; sí indica que la cifra del centro no es la oficial.',
  'En la promoción de la ESO, las diferencias van en los dos sentidos. Cuando no coinciden, la serie del centro se aparta de la oficial en la misma dirección que la nota que se publica (en 2018-19 más alta).',
  'Los datos del centro se usan en esta web solo para lo que las fuentes oficiales no cubren (2025-26) o para lo que el centro publica como suyo. En cada gráfico se indica la fuente.',
];

/**
 * % de promoción de 2.º ESO según F008 (estadística interna del IES), para contrastar
 * con el oficial de `comparativaEso`. 2025-26 no tiene cifra oficial, así que no se compara.
 */
export const f008Promo2eso: Record<string, number> = {
  '2012-13': 79, '2013-14': 78, '2014-15': 79, '2015-16': 90.1, '2016-17': 91.6,
  '2017-18': 97.3, '2018-19': 93.18, '2019-20': 96.9, '2020-21': 95.2, '2021-22': 89.5,
  '2022-23': 94.7, '2023-24': 93, '2024-25': 95,
};

/**
 * Alumnos con alguna materia suspensa y que aun así promocionan (informes de Inspección, F023, documento 1 GLOBAL).
 * Pos = «Positiva todas» (% que aprueba todas las materias). Si = «Sí promocionan o titulan (4.º)».
 * ies = centro; cm = centros públicos de la Comunidad; dat = centros públicos del área territorial (DAT Oeste).
 * Orden de niveles: 1.º, 2.º, 3.º y 4.º ESO. Las cifras son porcentajes sobre los alumnos evaluados.
 */
export interface FilaPerdon {
  curso: string;
  iesPos: number[]; iesSi: number[];
  cmPos: number[]; cmSi: number[];
  datPos: number[]; datSi: number[];
}

export const perdonEsoBase: FilaPerdon[] = [
  { curso: '2012-13', iesPos: [74.4, 73.5, 63.4, 65.3], iesSi: [91.3, 90.6, 88.5, 89.2], cmPos: [50.8, 48.6, 45.9, 55.9], cmSi: [81.3, 75.0, 79.2, 78.6], datPos: [57.9, 55.6, 51.0, 57.1], datSi: [86.3, 81.0, 82.9, 80.6] },
  { curso: '2013-14', iesPos: [76.1, 72.3, 56.7, 60.5], iesSi: [91.4, 91.0, 81.9, 80.5], cmPos: [51.1, 50.2, 47.4, 56.0], cmSi: [82.1, 77.2, 80.8, 78.7], datPos: [61.3, 56.0, 53.0, 59.5], datSi: [86.0, 81.2, 84.7, 81.8] },
  { curso: '2014-15', iesPos: [75.3, 75.9, 64.3, 64.4], iesSi: [94.0, 90.6, 88.9, 89.1], cmPos: [53.9, 51.0, 49.9, 57.4], cmSi: [83.9, 75.0, 81.4, 80.1], datPos: [63.6, 61.0, 56.9, 61.2], datSi: [88.6, 82.1, 85.1, 82.7] },
  { curso: '2015-16', iesPos: [77.0, 70.3, 72.5, 68.0], iesSi: [98.9, 90.1, 90.5, 88.2], cmPos: [55.6, 52.7, 49.3, 59.4], cmSi: [84.5, 79.6, 80.5, 81.8], datPos: [67.1, 61.5, 57.6, 63.6], datSi: [90.3, 85.6, 84.8, 84.3] },
  { curso: '2016-17', iesPos: [76.4, 70.7, 67.2, 64.2], iesSi: [93.1, 91.6, 86.2, 88.2], cmPos: [56.8, 50.6, 48.3, 50.3], cmSi: [84.6, 79.5, 79.9, 77.3], datPos: [67.7, 60.5, 58.6, 54.3], datSi: [90.1, 85.9, 84.5, 80.7] },
  { curso: '2017-18', iesPos: [87.2, 75.5, 71.4, 69.5], iesSi: [97.7, 97.3, 94.7, 87.2], cmPos: [58.0, 52.9, 51.8, 50.1], cmSi: [84.5, 81.5, 82.4, 79.3], datPos: [70.1, 62.1, 59.3, 55.8], datSi: [89.7, 86.1, 85.3, 82.0] },
  { curso: '2018-19', iesPos: [79.2, 81.8, 76.3, 59.6], iesSi: [93.1, 97.7, 86.8, 88.8], cmPos: [58.8, 51.9, 51.5, 49.2], cmSi: [87.2, 81.9, 81.2, 78.5], datPos: [70.4, 62.1, 59.5, 54.8], datSi: [92.3, 87.0, 84.2, 82.6] },
  { curso: '2019-20', iesPos: [91.7, 83.8, 85.8, 95.9], iesSi: [100.0, 96.2, 96.3, 99.4], cmPos: [71.0, 66.0, 66.9, 70.1], cmSi: [90.7, 88.2, 90.1, 89.9], datPos: [78.7, 73.3, 72.0, 74.3], datSi: [94.4, 91.7, 91.8, 92.9] },
  { curso: '2020-21', iesPos: [86.4, 78.1, 74.1, 80.6], iesSi: [96.8, 95.2, 89.2, 95.6], cmPos: [65.8, 57.7, 54.0, 52.9], cmSi: [88.3, 82.5, 80.6, 80.6], datPos: [75.7, 67.3, 60.3, 58.4], datSi: [93.5, 88.2, 85.0, 84.3] },
  { curso: '2021-22', iesPos: [84.0, 73.0, 74.1, 69.8], iesSi: [97.4, 89.5, 87.1, 89.2], cmPos: [58.1, 53.0, 51.0, 50.2], cmSi: [86.1, 86.0, 83.7, 81.9], datPos: [66.5, 63.2, 58.1, 51.7], datSi: [89.1, 89.1, 85.9, 84.5] },
  { curso: '2022-23', iesPos: [78.6, 65.5, 66.9, 61.4], iesSi: [97.9, 94.7, 92.2, 92.9], cmPos: [57.5, 52.6, 52.6, 50.0], cmSi: [87.6, 85.7, 87.5, 82.4], datPos: [66.0, 61.9, 60.1, 54.1], datSi: [92.5, 89.1, 90.9, 85.8] },
  { curso: '2023-24', iesPos: [75.2, 75.2, 68.6, 64.0], iesSi: [96.7, 92.2, 95.9, 97.1], cmPos: [58.5, 52.3, 53.0, 58.4], cmSi: [88.7, 84.1, 87.7, 85.8], datPos: [68.5, 59.2, 61.3, 61.4], datSi: [93.0, 85.7, 91.4, 89.4] },
  { curso: '2024-25', iesPos: [78.3, 66.4, 56.8, 62.0], iesSi: [95.7, 95.2, 96.4, 98.8], cmPos: [59.4, 53.0, 53.9, 58.7], cmSi: [89.0, 84.4, 87.5, 86.2], datPos: [70.3, 60.3, 58.9, 61.6], datSi: [94.7, 86.4, 90.5, 89.1] },
];

/** De los alumnos con alguna materia suspensa, % que promociona: (Si − Pos) / (100 − Pos) · 100. */
export function tasaPerdon(pos: number, si: number): number {
  return Math.round(((si - pos) / (100 - pos)) * 1000) / 10;
}

export const conclusionesPerdon = [
  'En 2022-25 promociona, de los alumnos con alguna materia suspensa, el 85,7 % en 1.º ESO, el 79,6 % en 2.º, el 85,0 % en 3.º y el 90,1 % en 4.º. En los centros públicos de la Comunidad: 72,2 %, 67,8 %, 73,4 % y 65,8 %.',
  'En 3.º y 4.º ESO la tasa del IES ha subido unos 20 y 23 puntos entre 2012-20 y 2022-25; en los centros públicos de la Comunidad ha subido unos 10 en cada nivel. En 2024-25 fue del 91,7 % en 3.º y del 96,8 % en 4.º.',
  'La tasa del IES cambia más de un año a otro que la de la Comunidad (desviación típica del cambio anual de la promoción en 3.º ESO: 6,2 puntos frente a 4,3).',
];
export const limitesPerdon = [
  'No se sabe qué criterio aplicó cada equipo docente ni cuántas materias suspensas tenía cada alumno que promocionó con más de dos. Esa información se pidió al IES (E002 y E004) y está en reclamación.',
  'La LOMLOE (desde 2022-23) flexibiliza la promoción en todo el sistema; por eso se compara con la Comunidad y con la DAT Oeste, que también suben. La diferencia que queda es la que no explica el cambio de norma por sí solo.',
  'Es una medida agregada: no distingue entre convocatoria ordinaria y extraordinaria, que los informes de Inspección no separan.',
  'Una tasa alta no prueba por sí sola una evaluación indulgente. Puede reflejar un alumnado con más apoyo familiar o un centro que recupera bien a final de curso. Se publica para que se pueda preguntar.',
];

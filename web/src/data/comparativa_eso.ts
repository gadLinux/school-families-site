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
  'En los 52 casos (13 cursos por 4 niveles), el % de promoción del IES es superior al de los centros públicos de la Comunidad. La diferencia más pequeña es de 1,1 puntos (3.º ESO, 2013-14).',
  'La diferencia media es de 11,6 puntos en 2.º ESO, 9,7 en 1.º, 9,5 en 4.º y 7,1 en 3.º.',
  'Las dos fuentes oficiales coinciden en el número de alumnos evaluados en 42 de 52 celdas. En 4.º ESO de 2018-19 a 2022-23 el Excel tiene entre 2 y 4 alumnos menos que el informe de Inspección. La Consejería no lo explica.',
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

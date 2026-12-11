/**
 * Datos derivados para la sección Análisis (Matemáticas, Lengua, repetidores).
 * GENERADO por data/_analisis/scripts/generar_csv_web.py: no editar a mano.
 * Origen: F023 (informes MATERIAS de la Inspección, vía csv/f023_materias.csv) y F022 (Excel de la Consejería).
 * Orden de niveles: 1.º, 2.º, 3.º y 4.º ESO. null = sin dato.
 * 4.º ESO 2021-22, 2023-24 y 2024-25: la cifra de la Comunidad es la de quienes cursan la Matemáticas académica (B), no la de todos.
 */

export interface FilaMateria { curso: string; ies: (number | null)[]; cm: (number | null)[]; }

/** % de aprobados en Matemáticas (media ponderada por alumnos de las variantes de la materia): IES y centros públicos de la Comunidad. */
export const matematicasEso: FilaMateria[] = [
  { curso: '2012-13', ies: [81.9, 80.7, 79.5, 79.7], cm: [68.1, 65.0, 65.4, 72.3] },
  { curso: '2013-14', ies: [82.7, 81.3, 68.5, 72.2], cm: [68.3, 65.9, 65.7, 72.3] },
  { curso: '2014-15', ies: [81.9, 81.3, 68.9, 71.9], cm: [70.6, 66.5, 67.5, 73.6] },
  { curso: '2015-16', ies: [84.7, 75.3, 80.8, 76.5], cm: [72.1, 68.5, 67.2, 75.1] },
  { curso: '2016-17', ies: [89.1, 82.1, 79.2, 71.1], cm: [72.6, 68.7, 65.8, 66.8] },
  { curso: '2017-18', ies: [91.9, 83.4, 79.3, 75.0], cm: [73.5, 70.7, 69.9, 68.1] },
  { curso: '2018-19', ies: [89.4, 84.5, 86.9, 69.6], cm: [69.6, 68.5, 69.3, 69.2] },
  { curso: '2019-20', ies: [96.1, 93.5, 91.2, 98.9], cm: [79.5, 80.5, 82.3, 83.5] },
  { curso: '2020-21', ies: [90.4, 80.0, 86.5, 87.6], cm: [74.5, 71.6, 70.6, 71.4] },
  { curso: '2021-22', ies: [91.0, 77.0, 81.2, 79.4], cm: [70.5, 68.8, 69.9, 73.3] },
  { curso: '2022-23', ies: [80.0, 70.8, 79.2, null], cm: [73.1, 70.4, 70.0, null] },
  { curso: '2023-24', ies: [84.3, 84.4, 74.8, 74.8], cm: [73.4, 67.3, 69.6, 78.1] },
  { curso: '2024-25', ies: [87.7, 69.2, 59.5, 59.2], cm: [73.7, 67.9, 69.7, 78.7] },
];

/** % de aprobados en Lengua (media ponderada por alumnos): IES y centros públicos de la Comunidad. */
export const lenguaEso: FilaMateria[] = [
  { curso: '2012-13', ies: [86.3, 91.2, 75.0, 89.8], cm: [73.3, 72.9, 70.4, 77.7] },
  { curso: '2013-14', ies: [89.3, 91.0, 81.7, 81.5], cm: [73.2, 74.2, 72.4, 79.0] },
  { curso: '2014-15', ies: [88.5, 89.2, 82.5, 93.0], cm: [75.0, 75.0, 74.2, 79.2] },
  { curso: '2015-16', ies: [95.1, 84.1, 91.4, 96.9], cm: [75.9, 76.7, 75.5, 80.8] },
  { curso: '2016-17', ies: [97.7, 96.1, 88.2, 91.1], cm: [77.0, 77.6, 74.3, 77.6] },
  { curso: '2017-18', ies: [97.7, 96.6, 91.0, 88.4], cm: [78.0, 79.1, 76.8, 78.1] },
  { curso: '2018-19', ies: [92.3, 94.5, 84.8, 87.4], cm: [74.6, 76.6, 75.2, 78.0] },
  { curso: '2019-20', ies: [98.7, 97.1, 97.9, 99.4], cm: [82.3, 85.3, 87.4, 89.0] },
  { curso: '2020-21', ies: [97.4, 94.6, 87.1, 97.2], cm: [79.6, 79.9, 77.1, 79.3] },
  { curso: '2021-22', ies: [97.4, 92.9, 84.9, 87.5], cm: [75.9, 77.1, 75.2, 78.8] },
  { curso: '2022-23', ies: [97.2, 95.9, 88.3, 93.4], cm: [77.7, 78.9, 77.7, 79.1] },
  { curso: '2023-24', ies: [98.0, 97.9, 98.1, 97.1], cm: [78.1, 75.7, 77.8, 81.8] },
  { curso: '2024-25', ies: [94.9, 94.5, 97.7, 98.0], cm: [78.2, 75.9, 78.1, 82.1] },
];

export interface FilaRepeticion { curso: string; nivel: number; noPromocionan: number | null; repetidoresSiguiente: number | null; }
/** Alumnos que no promocionan en el curso t (repetidores) y repetidores del mismo nivel registrados en el IES en t+1 (repiten en el centro). F022. */
export const repeticionEso: FilaRepeticion[] = [
  { curso: '2012-13', nivel: 1, noPromocionan: 14, repetidoresSiguiente: 14 },
  { curso: '2012-13', nivel: 2, noPromocionan: 17, repetidoresSiguiente: 6 },
  { curso: '2012-13', nivel: 3, noPromocionan: 22, repetidoresSiguiente: 20 },
  { curso: '2012-13', nivel: 4, noPromocionan: 23, repetidoresSiguiente: 14 },
  { curso: '2013-14', nivel: 1, noPromocionan: 17, repetidoresSiguiente: 11 },
  { curso: '2013-14', nivel: 2, noPromocionan: 15, repetidoresSiguiente: 7 },
  { curso: '2013-14', nivel: 3, noPromocionan: 39, repetidoresSiguiente: 29 },
  { curso: '2013-14', nivel: 4, noPromocionan: 37, repetidoresSiguiente: 19 },
  { curso: '2014-15', nivel: 1, noPromocionan: 11, repetidoresSiguiente: 10 },
  { curso: '2014-15', nivel: 2, noPromocionan: 19, repetidoresSiguiente: 8 },
  { curso: '2014-15', nivel: 3, noPromocionan: 22, repetidoresSiguiente: 11 },
  { curso: '2014-15', nivel: 4, noPromocionan: 21, repetidoresSiguiente: 10 },
  { curso: '2015-16', nivel: 1, noPromocionan: 2, repetidoresSiguiente: 2 },
  { curso: '2015-16', nivel: 2, noPromocionan: 18, repetidoresSiguiente: 4 },
  { curso: '2015-16', nivel: 3, noPromocionan: 21, repetidoresSiguiente: 15 },
  { curso: '2015-16', nivel: 4, noPromocionan: 21, repetidoresSiguiente: 13 },
  { curso: '2016-17', nivel: 1, noPromocionan: 12, repetidoresSiguiente: 6 },
  { curso: '2016-17', nivel: 2, noPromocionan: 16, repetidoresSiguiente: 10 },
  { curso: '2016-17', nivel: 3, noPromocionan: 27, repetidoresSiguiente: 17 },
  { curso: '2016-17', nivel: 4, noPromocionan: 24, repetidoresSiguiente: 12 },
  { curso: '2017-18', nivel: 1, noPromocionan: 4, repetidoresSiguiente: 4 },
  { curso: '2017-18', nivel: 2, noPromocionan: 5, repetidoresSiguiente: 5 },
  { curso: '2017-18', nivel: 3, noPromocionan: 10, repetidoresSiguiente: 7 },
  { curso: '2017-18', nivel: 4, noPromocionan: 22, repetidoresSiguiente: 6 },
  { curso: '2018-19', nivel: 1, noPromocionan: 9, repetidoresSiguiente: 10 },
  { curso: '2018-19', nivel: 2, noPromocionan: 4, repetidoresSiguiente: 3 },
  { curso: '2018-19', nivel: 3, noPromocionan: 25, repetidoresSiguiente: 15 },
  { curso: '2018-19', nivel: 4, noPromocionan: 20, repetidoresSiguiente: 9 },
  { curso: '2019-20', nivel: 1, noPromocionan: null, repetidoresSiguiente: null },
  { curso: '2019-20', nivel: 2, noPromocionan: 5, repetidoresSiguiente: 2 },
  { curso: '2019-20', nivel: 3, noPromocionan: 7, repetidoresSiguiente: 3 },
  { curso: '2019-20', nivel: 4, noPromocionan: 1, repetidoresSiguiente: null },
  { curso: '2020-21', nivel: 1, noPromocionan: 5, repetidoresSiguiente: 3 },
  { curso: '2020-21', nivel: 2, noPromocionan: 7, repetidoresSiguiente: 3 },
  { curso: '2020-21', nivel: 3, noPromocionan: 15, repetidoresSiguiente: 2 },
  { curso: '2020-21', nivel: 4, noPromocionan: 8, repetidoresSiguiente: 7 },
  { curso: '2021-22', nivel: 1, noPromocionan: 4, repetidoresSiguiente: 3 },
  { curso: '2021-22', nivel: 2, noPromocionan: 15, repetidoresSiguiente: 14 },
  { curso: '2021-22', nivel: 3, noPromocionan: 19, repetidoresSiguiente: 9 },
  { curso: '2021-22', nivel: 4, noPromocionan: 13, repetidoresSiguiente: 8 },
  { curso: '2022-23', nivel: 1, noPromocionan: 3, repetidoresSiguiente: 3 },
  { curso: '2022-23', nivel: 2, noPromocionan: 9, repetidoresSiguiente: 3 },
  { curso: '2022-23', nivel: 3, noPromocionan: 12, repetidoresSiguiente: 8 },
  { curso: '2022-23', nivel: 4, noPromocionan: 9, repetidoresSiguiente: 2 },
  { curso: '2023-24', nivel: 1, noPromocionan: 5, repetidoresSiguiente: 4 },
  { curso: '2023-24', nivel: 2, noPromocionan: 11, repetidoresSiguiente: 1 },
  { curso: '2023-24', nivel: 3, noPromocionan: 7, repetidoresSiguiente: 6 },
  { curso: '2023-24', nivel: 4, noPromocionan: 4, repetidoresSiguiente: 4 },
  { curso: '2024-25', nivel: 1, noPromocionan: 6, repetidoresSiguiente: 6 },
  { curso: '2024-25', nivel: 2, noPromocionan: 7, repetidoresSiguiente: 3 },
  { curso: '2024-25', nivel: 3, noPromocionan: 5, repetidoresSiguiente: 5 },
  { curso: '2024-25', nivel: 4, noPromocionan: 2, repetidoresSiguiente: 1 },
];

/**
 * Comparativa PAU: cifras oficiales frente a las que publica el centro.
 *
 * Oficial: Excel de la D.G. de Universidades (expediente 09-OPEN-00284.4/2026,
 * notificado el 12/11/2026). Publicado: gráficos del propio centro, F002 págs. 4 y 5
 * (PAU/EvAU, marzo de 2026). Los cursos están en formato 2013-14 (curso de inicio
 * = año de la fila del Excel). Solo cursos con las dos fuentes: 2013-14 a 2022-23.
 */

export interface FilaPau {
  curso: string;
  presentados: number;
  aptosOficial: number;
  aptosPublicado: number;
  notaAptosOficial: number;
  notaPublicada: number;
  notaFaseGeneralOficial: number;
}

export const comparativaPau: FilaPau[] = [
  { curso: '2013-14', presentados: 133, aptosOficial: 96.24, aptosPublicado: 96.14, notaAptosOficial: 7.34, notaPublicada: 7.34, notaFaseGeneralOficial: 6.78 },
  { curso: '2014-15', presentados: 141, aptosOficial: 97.87, aptosPublicado: 97.87, notaAptosOficial: 6.92, notaPublicada: 6.92, notaFaseGeneralOficial: 6.85 },
  { curso: '2015-16', presentados: 151, aptosOficial: 96.69, aptosPublicado: 96.69, notaAptosOficial: 6.8, notaPublicada: 6.8, notaFaseGeneralOficial: 6.69 },
  { curso: '2016-17', presentados: 151, aptosOficial: 94.04, aptosPublicado: 94.04, notaAptosOficial: 7.1, notaPublicada: 7.1, notaFaseGeneralOficial: 6.88 },
  { curso: '2017-18', presentados: 168, aptosOficial: 97.02, aptosPublicado: 97.02, notaAptosOficial: 7.19, notaPublicada: 7.19, notaFaseGeneralOficial: 6.77 },
  { curso: '2018-19', presentados: 228, aptosOficial: 94.3, aptosPublicado: 97.2, notaAptosOficial: 7.34, notaPublicada: 7.55, notaFaseGeneralOficial: 6.75 },
  { curso: '2019-20', presentados: 210, aptosOficial: 91.9, aptosPublicado: 93.1, notaAptosOficial: 7.26, notaPublicada: 7.25, notaFaseGeneralOficial: 6.68 },
  { curso: '2020-21', presentados: 197, aptosOficial: 96.45, aptosPublicado: 97.0, notaAptosOficial: 7.24, notaPublicada: 7.48, notaFaseGeneralOficial: 6.65 },
  { curso: '2021-22', presentados: 199, aptosOficial: 92.96, aptosPublicado: 96.0, notaAptosOficial: 7.07, notaPublicada: 7.27, notaFaseGeneralOficial: 6.34 },
  { curso: '2022-23', presentados: 206, aptosOficial: 98.06, aptosPublicado: 99.4, notaAptosOficial: 7.6, notaPublicada: 7.8, notaFaseGeneralOficial: 7.28 },
  { curso: '2023-24', presentados: 172, aptosOficial: 96.51, aptosPublicado: 99.3, notaAptosOficial: 7.27, notaPublicada: 7.38, notaFaseGeneralOficial: 6.89 },
];

/** Conclusiones redactadas como hechos verificables. Sin imputar intención. */
export const conclusionesPau = [
  'Desde 2013-14 hasta 2017-18, las cifras del centro coinciden con las oficiales: el % de aptos y la nota media de los aptos son iguales, salvo en 2013-14, donde el % difiere en 0,10 puntos.',
  'Desde 2018-19, el % de aptos que publica el centro supera al oficial en los seis cursos: entre 0,55 y 3,04 puntos, con una media de 1,97. En 2018-19 la diferencia es de 2,90 puntos, en 2020-21 de 0,55 y en 2021-22 de 3,04.',
  'Los presentados coinciden en todos los cursos en los que el centro los publica (2019-20 a 2023-24).',
  'La nota media que publica el centro desde 2018-19 coincide con la oficial de los aptos en 2019-20 (7,25 frente a 7,26), pero en los demás cursos es entre 0,11 y 0,24 puntos más alta. Frente a la nota media de la fase general oficial, la diferencia es de 0,49 a 0,93 puntos.',
  'El propio centro indica que desde 2018-19 calcula la nota media. Por eso, la diferencia entre sus cifras y las oficiales no puede atribuirse a un error de transcripción: hay que preguntar el criterio de cálculo que usa (es lo que pidió E002).',
];

/** Lo que no permite saber esta comparación. */
export const limitesPau = [
  'El Excel no incluye matriculados ni titulados, así que no permite calcular el denominador de la PAU.',
  'No incluye el desglose por convocatoria ordinaria y extraordinaria que pedía E007.',
  'No explica por qué difieren las cifras del centro y las oficiales. Las causas posibles (criterio de cálculo, alumnos incluidos o fuente) hay que pedirlas al centro o a la Consejería.',
];

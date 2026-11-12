/// <reference path="../pb_data/types.d.ts" />

// Base de datos de «Datos en análisis» (/datos-en-analisis).
// Lectura pública; escritura solo desde el panel de administración de PocketBase.
// Solo se guardan datos agregados del centro: nada de alumnos identificables,
// salud ni expedientes personales (ver web/src/data/datos_en_analisis.ts).
migrate(
  (app) => {
    app.save(
      new Collection({
        type: 'base',
        name: 'datos_analisis',
        listRule: '',
        viewRule: '',
        createRule: null,
        updateRule: null,
        deleteRule: null,
        fields: [
          { name: 'orden', type: 'number', required: true, min: 0 },
          { name: 'dato', type: 'text', required: true, min: 10, max: 600 },
          { name: 'pedido_a', type: 'text', required: true, max: 200 },
          { name: 'fecha_solicitud', type: 'text', required: true, max: 120 },
          { name: 'respuesta', type: 'text', required: true, max: 600 },
          { name: 'norma', type: 'text', required: true, max: 600 },
          { name: 'via', type: 'text', required: true, max: 200 },
          {
            name: 'estado',
            type: 'select',
            required: true,
            maxSelect: 1,
            values: ['En tramitación', 'Punto muerto', 'Resuelto'],
          },
          { name: 'siguiente_paso', type: 'text', required: true, max: 600 },
          { name: 'created', type: 'autodate', onCreate: true },
          { name: 'updated', type: 'autodate', onCreate: true, onUpdate: true },
        ],
      }),
    );

    const col = app.findCollectionByNameOrId('datos_analisis');
    const filas = [
      {
        orden: 1,
        dato: 'Número de alumnos de 2.º de Bachillerato (2025-26) por modalidad, titulados en ordinaria y extraordinaria, no titulados y no presentados a la PAU, en cifras absolutas.',
        pedido_a: 'IES Diego Velázquez',
        fecha_solicitud: '10/09/2026 y 15/10/2026',
        respuesta: 'Remite a los análisis publicados en la web. Dice que el resto de datos «no son elaborados por el centro con carácter general».',
        norma: 'Ley 10/2019 de la Comunidad de Madrid, art. 40.2.c (un tratamiento informatizado de uso corriente no es reelaboración); art. 43.2 (respuesta motivada).',
        via: 'Consejo de Transparencia y Protección de Datos (CTPD)',
        estado: 'En tramitación',
        siguiente_paso: 'Reclamación presentada el 11/11/2026. Resolución prevista antes del 11/02/2027.',
      },
      {
        orden: 2,
        dato: 'Método de cálculo de las cifras de aptos en la PAU que publica el centro: convocatorias y alumnos incluidos, responsable de la elaboración y fecha de inicio de la serie.',
        pedido_a: 'IES Diego Velázquez',
        fecha_solicitud: '10/09/2026 y 15/10/2026',
        respuesta: '«No procede» una explicación más detallada; las cifras proceden de universidades e Inspección.',
        norma: 'Ley 19/2013, art. 20.2 (motivación de la resolución); Ley 10/2019 CM, art. 43.2 y 43.6 (la remisión a la web solo vale para lo publicado).',
        via: 'CTPD',
        estado: 'En tramitación',
        siguiente_paso: 'Incluido en la reclamación del 11/11/2026.',
      },
      {
        orden: 3,
        dato: 'Matrícula de la ESO por curso y grupo (2023-24 a 2026-27); continuidad de un curso a otro; promoción en convocatoria ordinaria y extraordinaria por separado; repetidores.',
        pedido_a: 'IES Diego Velázquez',
        fecha_solicitud: '10/09/2026 y 15/10/2026',
        respuesta: 'Remite a los datos publicados por niveles. Dice que «no existe análisis de la continuidad»; que no se elaboran el resto de datos.',
        norma: 'Ley 10/2019 CM, art. 40.2.c y 43.6; Ley 19/2013, art. 20.2.',
        via: 'CTPD',
        estado: 'En tramitación',
        siguiente_paso: 'Incluido en la reclamación del 11/11/2026.',
      },
      {
        orden: 4,
        dato: 'Horas lectivas sin profesor en un grupo de 2.º de ESO (2025-26) y número de partes de guardia registrados.',
        pedido_a: 'IES Diego Velázquez',
        fecha_solicitud: '10/09/2026 y 15/10/2026',
        respuesta: 'Dice que no tiene esos datos, que no dispone de medios automatizados para extraerlos y que no guarda archivo de las actividades de guardia.',
        norma: 'Ley 19/2013, art. 18.1.c (causa de inadmisión por reelaboración, que exige resolución motivada) y art. 20.2. La Orden de 29 de junio de 1994 (instrucción 101) prevé el parte de guardia.',
        via: 'DAT Madrid-Oeste (Inspección)',
        estado: 'En tramitación',
        siguiente_paso: 'Escrito E302 presentado a la DAT el 11/11/2026. Vence el 11/02/2027.',
      },
      {
        orden: 5,
        dato: 'Serie oficial de la PAU (aptos, presentados y matriculados), desde el curso 2013-14, con desglose por convocatoria y método de cálculo.',
        pedido_a: 'Consejería de Educación, Ciencia y Universidades (Transparencia)',
        fecha_solicitud: '15/10/2026',
        respuesta: 'Expediente 09-OPEN-00284.4/2026 en tramitación; comunicación de inicio del 27/10/2026.',
        norma: 'Ley 10/2019 CM, art. 42.1 (plazo de 20 días hábiles, ampliable en 20).',
        via: 'Transparencia CM',
        estado: 'En tramitación',
        siguiente_paso: 'Pendiente de resolución. Los datos que se entreguen se comunicarán al CTPD.',
      },
      {
        orden: 6,
        dato: 'Denominador de la PAU: matriculados, titulados y presentados del centro por curso.',
        pedido_a: 'Consejería de Educación, Ciencia y Universidades (Transparencia)',
        fecha_solicitud: '15/10/2026',
        respuesta: 'Sin resolución en el momento de esta página.',
        norma: 'Ley 10/2019 CM, art. 42.1 y 42.3 (silencio: desestimación).',
        via: 'Transparencia CM',
        estado: 'En tramitación',
        siguiente_paso: 'Plazo de resolución: 13/11/2026. Si no hay respuesta, reclamación ante el CTPD en el plazo de un mes.',
      },
      {
        orden: 7,
        dato: 'Matrícula y continuidad de la ESO (1.º a 4.º), y promoción y repetición por evaluación ordinaria y extraordinaria.',
        pedido_a: 'Consejería de Educación, Ciencia y Universidades (Transparencia e Inspección)',
        fecha_solicitud: '15/10/2026',
        respuesta: 'Sin resolución en el momento de esta página.',
        norma: 'Ley 10/2019 CM, art. 42.1 y 42.3.',
        via: 'Transparencia CM',
        estado: 'En tramitación',
        siguiente_paso: 'Plazo de resolución: 13/11/2026. Si no hay respuesta, reclamación ante el CTPD.',
      },
      {
        orden: 8,
        dato: 'Excel con las cifras de la serie oficial de la PAU, anunciado en la resolución de la solicitud de la serie oficial.',
        pedido_a: 'D.G. de Universidades',
        fecha_solicitud: '11/11/2026',
        respuesta: 'Pendiente. Solicitud presentada tras la comunicación de inicio del expediente.',
        norma: 'Ley 10/2019 CM, art. 42.1.',
        via: 'Transparencia CM (D.G. de Universidades)',
        estado: 'En tramitación',
        siguiente_paso: 'Esperar la remisión. Si no llega, valorar reclamación.',
      },
    ];
    for (const f of filas) {
      const r = new Record(col);
      r.load(f);
      app.save(r);
    }
  },
  (app) => {
    app.delete(app.findCollectionByNameOrId('datos_analisis'));
  },
);

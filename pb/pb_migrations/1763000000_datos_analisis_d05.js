/// <reference path="../pb_data/types.d.ts" />

// Actualiza la fila 5 (serie oficial de la PAU) con el Excel recibido el 12/11/2026.
migrate(
  (app) => {
    for (const r of app.findAllRecords('datos_analisis')) {
      if (r.getInt('orden') !== 5) continue;
      r.set(
        'respuesta',
        'Excel recibido el 12/11/2026 (2013-14 a 2023-24): presentados, % de aptos y notas medias. No incluye matriculados ni titulados, ni el desglose por convocatoria. Comparado con lo publicado por el centro (ver la comparativa de esta página).',
      );
      r.set(
        'siguiente_paso',
        'Pedir los matriculados y titulados y el desglose por convocatoria. Los datos que se reciban se comunicarán al CTPD.',
      );
      app.save(r);
    }
  },
  (app) => {
    for (const r of app.findAllRecords('datos_analisis')) {
      if (r.getInt('orden') !== 5) continue;
      r.set(
        'respuesta',
        'Expediente 09-OPEN-00284.4/2026 en tramitación; comunicación de inicio del 27/10/2026.',
      );
      r.set('siguiente_paso', 'Pendiente de resolución. Los datos que se entreguen se comunicarán al CTPD.');
      app.save(r);
    }
  },
);

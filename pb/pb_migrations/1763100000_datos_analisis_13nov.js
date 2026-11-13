/// <reference path="../pb_data/types.d.ts" />

// Resoluciones de 13/11/2026 (09-OPEN-00283.3 y 09-OPEN-00285.5).
// Actualiza las filas 6 y 7 y añade la 9 (anexo de 00283.3 no recibido).
// Solo datos agregados; el mismo texto va en web/src/data/datos_en_analisis.ts.
const CAMBIOS = {
  6: {
    respuesta:
      'Resolución 13/11/2026 (09-OPEN-00283.3): matrícula de 2.º de Bachillerato por modalidad y titulación 2016-17 a 2024-25, de la Estadística. No da presentados ni titulados por convocatoria. Los puntos de PAU se declaran «no contestables» porque la Estadística no los recoge.',
    norma: 'Ley 10/2019 CM, art. 42.1 y 43.2 (respuesta motivada).',
    denegado: true,
    motivo:
      'Denegado en parte el 13/11: los puntos de PAU no se contestan. La misma Consejería facilitó el 12/11 los presentados de la PAU del centro (Excel de la D.G. de Universidades). Así, la motivación para no darlos no se sostiene.',
    siguiente:
      'Reclamación ante el CTPD (art. 47 Ley 10/2019) antes del 13/12/2026. Decidir si va junto con D07.',
  },
  7: {
    respuesta:
      'Resoluciones 13/11/2026 (09-OPEN-00285.5 y 09-OPEN-00283.3). Promoción y repetición de la ESO por curso, 2012-13 a 2024-25 (Excel y 39 informes de Inspección). Matrícula de la ESO por curso y grupo, 2023-24 a 2025-26. No da la continuidad de un curso a otro ni la promoción por convocatoria.',
    norma: 'Ley 10/2019 CM, art. 42.1 y 43.2 (respuesta motivada).',
    denegado: true,
    motivo:
      'Denegado en parte el 13/11: no se contesta el criterio de cómputo de la serie ni la definición de promoción (puntos 4 y 5), y se remite a la LOMLOE. Eso no responde a lo pedido.',
    siguiente: 'Reclamación ante el CTPD (art. 47 Ley 10/2019) antes del 13/12/2026 por los puntos 4 y 5. Ver E008.',
  },
};

migrate(
  (app) => {
    for (const r of app.findAllRecords('datos_analisis')) {
      const c = CAMBIOS[r.getInt('orden')];
      if (!c) continue;
      r.set('respuesta', c.respuesta);
      r.set('norma', c.norma);
      r.set('denegado', c.denegado);
      r.set('motivo_incumplimiento', c.motivo);
      r.set('siguiente_paso', c.siguiente);
      app.save(r);
    }

    const col = app.findCollectionByNameOrId('datos_analisis');
    const r = new Record(col);
    r.set('orden', 9);
    r.set('dato', 'Anexo Excel de la resolución 09-OPEN-00283.3: tablas de la Estadística de la Enseñanza de 2.º de Bachillerato y de la ESO.');
    r.set('pedido_a', 'Consejería de Educación, Ciencia y Universidades (Transparencia CM)');
    r.set('fecha_solicitud', '15/10/2026');
    r.set('respuesta', 'Citado en la resolución del 13/11/2026. No recibido en el momento de esta página.');
    r.set('norma', 'Ley 10/2019 CM, art. 42.1 (anexo de la resolución).');
    r.set('via', 'Transparencia CM');
    r.set('estado', 'En tramitación');
    r.set('siguiente_paso', 'Comprobar en la sede electrónica. Si no está, pedirlo a la D.G. de Bilingüismo.');
    r.set('denegado', false);
    r.set('motivo_incumplimiento', '');
    app.save(r);
  },
  (app) => {
    for (const r of app.findAllRecords('datos_analisis')) {
      if (r.getInt('orden') === 9) app.delete(r);
      if (r.getInt('orden') === 6 || r.getInt('orden') === 7) {
        r.set('denegado', false);
        r.set('motivo_incumplimiento', '');
        app.save(r);
      }
    }
  },
);

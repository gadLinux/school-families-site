/// <reference path="../pb_data/types.d.ts" />

// Marca las peticiones denegadas y el motivo por el que se considera roto
// el marco legal (texto breve y verificado en Legal/). Solo los datos pedidos
// al IES el 4/11/2026 se marcan como denegados; el resto sigue en trámite.
const MOTIVOS = {
  1: {
    denegado: true,
    motivo:
      'Denegado el 4/11: dice que el dato no se elabora. Contar matriculados y titulados de las actas es un tratamiento informatizado de uso corriente (art. 40.2.c Ley 10/2019), y la respuesta no está motivada (art. 43.2).',
  },
  2: {
    denegado: true,
    motivo:
      'Denegado el 4/11: «no procede» explicar el método. No es una causa de inadmisión ni de denegación (arts. 18 y 20.2 Ley 19/2013). Las cifras las publica el propio centro, y la respuesta no está motivada.',
  },
  3: {
    denegado: true,
    motivo:
      'Denegado en parte el 4/11: dice que la continuidad «no existe» y que el resto no se elabora. Los datos agregados de matrícula de cursos consecutivos son un tratamiento de uso corriente (art. 40.2.c Ley 10/2019), y la respuesta no está motivada (art. 20.2 Ley 19/2013).',
  },
  4: {
    denegado: true,
    motivo:
      'Denegado el 4/11: dice que no tiene los datos. Se invoca la reelaboración sin resolución motivada (arts. 18.1.c y 20.2 Ley 19/2013). La instrucción 101 de 1994 obliga a anotar las ausencias en el parte de guardia.',
  },
  5: { denegado: false, motivo: '' },
  6: { denegado: false, motivo: '' },
  7: { denegado: false, motivo: '' },
  8: { denegado: false, motivo: '' },
};

migrate(
  (app) => {
    const col = app.findCollectionByNameOrId('datos_analisis');
    col.fields.add(new BoolField({ name: 'denegado' }));
    col.fields.add(new TextField({ name: 'motivo_incumplimiento', max: 800 }));
    app.save(col);

    for (const r of app.findAllRecords('datos_analisis')) {
      const m = MOTIVOS[r.getInt('orden')];
      if (!m) continue;
      r.set('denegado', m.denegado);
      r.set('motivo_incumplimiento', m.motivo);
      app.save(r);
    }
  },
  (app) => {
    const col = app.findCollectionByNameOrId('datos_analisis');
    col.fields.removeByName('denegado');
    col.fields.removeByName('motivo_incumplimiento');
    app.save(col);
  },
);

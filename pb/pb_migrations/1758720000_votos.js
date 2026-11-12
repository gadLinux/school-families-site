/// <reference path="../pb_data/types.d.ts" />

// Votos ▲ (hay que visibilizarlo) y ▼ (no es importante) en las tarjetas.
// Un voto por cuenta y experiencia: el índice único lo garantiza aunque se
// pulse dos veces. Cambiar de opinión es un update del mismo registro.
migrate(
  (app) => {
    const users = app.findCollectionByNameOrId('users');

    app.save(
      new Collection({
        type: 'base',
        name: 'votos',
        // Cada cuenta solo ve y gestiona lo suyo; el público usa la vista.
        listRule: 'usuario = @request.auth.id',
        viewRule: 'usuario = @request.auth.id',
        createRule: '@request.auth.verified = true && @request.body.usuario = @request.auth.id',
        updateRule: 'usuario = @request.auth.id',
        deleteRule: 'usuario = @request.auth.id',
        fields: [
          { name: 'experiencia', type: 'text', required: true, max: 120, pattern: '^[a-z0-9-]+$' },
          { name: 'usuario', type: 'relation', required: true, maxSelect: 1, collectionId: users.id, cascadeDelete: true },
          { name: 'valor', type: 'select', required: true, maxSelect: 1, values: ['arriba', 'abajo'] },
          { name: 'created', type: 'autodate', onCreate: true },
          { name: 'updated', type: 'autodate', onCreate: true, onUpdate: true },
        ],
        indexes: ['CREATE UNIQUE INDEX idx_votos_unico ON votos (experiencia, usuario)'],
      }),
    );

    // Recuento público por experiencia, sin datos de quién votó.
    app.save(
      new Collection({
        type: 'view',
        name: 'votos_conteo',
        listRule: '',
        viewRule: '',
        viewQuery: `
          SELECT experiencia AS id,
                 SUM(CASE WHEN valor = 'arriba' THEN 1 ELSE 0 END) AS arriba,
                 SUM(CASE WHEN valor = 'abajo' THEN 1 ELSE 0 END) AS abajo
          FROM votos GROUP BY experiencia`,
      }),
    );
  },
  (app) => {
    for (const nombre of ['votos_conteo', 'votos']) {
      app.delete(app.findCollectionByNameOrId(nombre));
    }
  },
);

/// <reference path="../pb_data/types.d.ts" />

// Sesión larga: el token de las cuentas dura 90 días (por defecto, 7). Con la
// renovación en cada visita (web/src/lib/participacion.ts) la sesión no caduca
// mientras la familia siga entrando. PocketBase fija la duración por colección,
// no por usuario, así que vale para todas las cuentas.
migrate(
  (app) => {
    const users = app.findCollectionByNameOrId('users');
    users.authToken.duration = 60 * 60 * 24 * 90;
    app.save(users);
  },
  (app) => {
    const users = app.findCollectionByNameOrId('users');
    users.authToken.duration = 60 * 60 * 24 * 7;
    app.save(users);
  },
);

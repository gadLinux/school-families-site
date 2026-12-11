/// <reference path="../pb_data/types.d.ts" />

// Actualiza «Datos en análisis» a 11/12/2026 y añade D10-D12.
const CAMBIOS = {
  "1": {
    "estado": "En tramitación",
    "siguiente_paso": "Reclamación E009 presentada el 11/11/2026 (nº 53/101032.9/26) y ampliada el 01/12; el Consejo la admitió a trámite el 03/12/2026 (expediente 1021/2026). Resolución prevista antes del 11/02/2027."
  },
  "2": {
    "estado": "En tramitación",
    "siguiente_paso": "Incluido en la reclamación E009 (expediente 1021/2026, resolución prevista antes del 11/02/2027)."
  },
  "3": {
    "estado": "En tramitación",
    "siguiente_paso": "Incluido en la reclamación E009. La comunicación del Consejo solo menciona la parte de E002: se vigila si abre expediente también por esta parte. La continuidad de la ESO se reclama además a la Consejería (E013)."
  },
  "4": {
    "respuesta": "El centro (4/11) dice que no tiene esos datos ni archivo de guardias. La DAT Madrid-Oeste (resolución de 09/12/2026, notificada el 10/12) desestima la queja: considera motivada la respuesta del centro y dice que la información requiere reelaboración.",
    "estado": "En tramitación",
    "siguiente_paso": "Reclamación ante el Consejo de Transparencia presentada el 10/12/2026 (nº 53/299950.9/26) contra la denegación del centro; se pidió además a la DAT el informe de la Inspección de 28/11/2026 (10/12, resolución hacia el 30/12) y al centro los documentos de guardias que ya existan (se entrega el 11/12)."
  },
  "5": {
    "respuesta": "Excel recibido el 12/11/2026 (2013-14 a 2023-24): presentados, % de aptos y notas medias. No incluye matriculados ni titulados ni el desglose por convocatoria. El punto 2 (cifras por convocatoria hasta 2024-25 o 2025-26) queda «en curso de elaboración», sin plazo.",
    "estado": "En tramitación",
    "siguiente_paso": "Reclamación presentada el 26/11/2026 (nº 53/216536.9/26, ampliada el 01/12) por el punto 2. Resolución prevista hacia el 26/02/2027.",
    "denegado": true,
    "motivo_incumplimiento": "El punto 2 se deja «en curso de elaboración» sin plazo. La Consejería ya elaboró el Excel hasta 2023-24, y una respuesta sin fecha no atiende lo pedido (arts. 42 y 43 Ley 10/2019)."
  },
  "6": {
    "respuesta": "Resolución 13/11/2026 (09-OPEN-00283.3): matrícula de 2.º de Bachillerato por modalidad y titulación 2016-17 a 2024-25. El anexo se recibió el 01-02/12/2026 (E014): 2.º de Bachillerato 2025-26 = 209 alumnos. No da presentados ni titulados por convocatoria; los puntos de PAU se declaran «no contestables».",
    "siguiente_paso": "Reclamación presentada el 01/12/2026 (E013, nº 53/238593.9/26). Resolución prevista hacia el 01/03/2027."
  },
  "7": {
    "siguiente_paso": "Reclamaciones presentadas el 01/12/2026: E012 por los puntos 4 y 5 (criterio y definición de promoción; nº 53/237344.9/26) y E013 por la continuidad de la ESO. Resolución prevista hacia el 01/03/2027."
  },
  "8": {
    "respuesta": "Excel recibido el 12/11/2026 (nº 69/314709.9/26): presentados, aptos y notas de la PAU del centro de 2013-14 a 2023-24.",
    "estado": "Resuelto",
    "siguiente_paso": "Atendido. Los datos se usan en la comparativa de PAU de la sección Análisis."
  },
  "9": {
    "respuesta": "Anexo recibido el 01-02/12/2026 de la D.G. de Bilingüismo (petición del 01/12, nº 69/516862.9/26): matrícula de 2.º de Bachillerato por modalidad y edad, matrícula de la ESO por curso y grupo 2023-24 a 2025-26.",
    "estado": "Resuelto",
    "siguiente_paso": "Atendido. Sus datos se usan en la sección Análisis."
  }
};
const NUEVAS = [
  {
    "orden": 10,
    "dato": "Estudio interno al que se refirió el centro en el Consejo Escolar (resultados, abandono y continuidad), o un resumen suyo.",
    "pedido_a": "IES Diego Velázquez",
    "fecha_solicitud": "10/09/2026 y 15/10/2026",
    "respuesta": "Carta del 4/11/2026: deniega por «inconcreta» y dice que el acta solo la pueden pedir los miembros del Consejo Escolar.",
    "norma": "Ley 19/2013, arts. 12, 13 y 20.2 (la denegación debe motivarse); art. 19.2 (pedir concreción antes de inadmitir).",
    "via": "CTPD",
    "denegado": true,
    "motivo_incumplimiento": "Se inadmite por «inconcreta» sin haber pedido concreción al solicitante, que es lo que exige el art. 19.2 de la Ley 19/2013.",
    "estado": "En tramitación",
    "siguiente_paso": "Reclamación E402 presentada el 11/11/2026 (nº 53/100741.9/26). Expediente 1022/2026, resolución prevista antes del 11/02/2027."
  },
  {
    "orden": 11,
    "dato": "Protocolo antiacoso del centro y su Plan de Convivencia.",
    "pedido_a": "IES Diego Velázquez",
    "fecha_solicitud": "15/10/2026",
    "respuesta": "Carta del 4/11/2026: remite a protocolos públicos de la Subdirección General de Inspección. No facilita el Plan de Convivencia ni la concreción propia del centro.",
    "norma": "Ley 19/2013, arts. 12 y 13; Ley 10/2019 CM, art. 43.2 y 43.6.",
    "via": "IES Diego Velázquez",
    "denegado": true,
    "motivo_incumplimiento": "La remisión a protocolos generales solo atiende lo publicado; no responde por el documento propio del centro.",
    "estado": "En tramitación",
    "siguiente_paso": "Por decidir si se reclama o se pide por separado el Plan de Convivencia."
  },
  {
    "orden": 12,
    "dato": "Nombramientos y ceses de la dirección del centro desde 2014.",
    "pedido_a": "Consejería de Educación, Ciencia y Universidades (Transparencia)",
    "fecha_solicitud": "15/10/2026",
    "respuesta": "Concedido el 27/10/2026 (ref. 69/170272.9/26), con cuatro anexos.",
    "norma": "Ley 10/2019 CM, art. 42.1.",
    "via": "Transparencia CM",
    "denegado": false,
    "motivo_incumplimiento": "",
    "estado": "Resuelto",
    "siguiente_paso": "Atendido."
  }
];

migrate(
  (app) => {
    for (const r of app.findAllRecords('datos_analisis')) {
      const c = CAMBIOS[String(r.getInt('orden'))];
      if (!c) continue;
      for (const [k, v] of Object.entries(c)) r.set(k, v);
      app.save(r);
    }
    const col = app.findCollectionByNameOrId('datos_analisis');
    for (const f of NUEVAS) {
      const r = new Record(col);
      r.load(f);
      app.save(r);
    }
  },
  () => {},
);

import { relevancia, intensidadDebate } from './ranking';
import { enDiscusion, esCompartida, proporcionAcuerdo, type Valoraciones } from './reglas';

/**
 * Lo disparan «A mí también» y los votos cuando ya han escrito sus recuentos
 * reales en las tarjetas. Entonces el tablero se reclasifica con esos números.
 */
export const RECUENTOS_PINTADOS = 'recuentos:pintados';

/** Lee de la tarjeta sus números ya pintados (dato estático + recuento real). */
function leerValoraciones(card: HTMLElement): Valoraciones {
  const numero = (selector: string) => Number(card.querySelector(selector)?.textContent ?? 0);
  return {
    publicada: card.querySelector('time')!.dateTime,
    aMiTambien: numero('.btn-metoo__n'),
    votosArriba: numero('.vote__btn[data-dir="up"] span'),
    votosAbajo: numero('.vote__btn[data-dir="down"] span'),
  };
}

/** Cinta y barra de acuerdo según el estado actual, con el mismo marcado que ExperienceCard.astro. */
function pintarEstado(card: HTMLElement, v: Valoraciones): void {
  card.querySelectorAll('.card__ribbon, .balance').forEach((n) => n.remove());
  card.classList.toggle('card--compartida', esCompartida(v));
  card.classList.toggle('card--discusion', enDiscusion(v));

  if (esCompartida(v)) {
    const cinta = document.createElement('p');
    cinta.className = 'card__ribbon card__ribbon--compartida';
    cinta.append('🤝 Compartido por ', Object.assign(document.createElement('strong'), { textContent: `${v.aMiTambien} familias` }));
    card.querySelector('.card__head')!.before(cinta);
  }

  if (enDiscusion(v)) {
    const cinta = document.createElement('p');
    cinta.className = 'card__ribbon card__ribbon--discusion';
    cinta.textContent = '⚖️ Opiniones divididas · en discusión';
    card.querySelector('.card__head')!.before(cinta);

    const acuerdo = Math.round(proporcionAcuerdo(v) * 100);
    const enlace = card.querySelector<HTMLAnchorElement>('.card__title a')!.getAttribute('href') ?? '';
    const elemento = (tag: string, clase: string, texto = '') => {
      const el = document.createElement(tag);
      el.className = clase;
      el.textContent = texto;
      return el;
    };
    const barra = elemento('div', 'balance');
    barra.setAttribute('aria-label', `${acuerdo}% de acuerdo, ${100 - acuerdo}% en desacuerdo`);
    const pista = elemento('div', 'balance__bar');
    const parte = elemento('span', 'balance__up');
    parte.style.width = `${acuerdo}%`;
    pista.append(parte);
    const etiquetas = elemento('div', 'balance__labels');
    etiquetas.append(elemento('span', '', `▲ ${acuerdo}% de acuerdo`), elemento('span', '', `${100 - acuerdo}% en desacuerdo ▼`));
    const cta = elemento('a', 'balance__cta', '💬 Únete a la conversación');
    cta.setAttribute('href', `${enlace}#conversacion`);
    barra.append(pista, etiquetas, cta);
    card.querySelector('.card__actions')!.before(barra);
  }
}

/**
 * Reparte las tarjetas con sus recuentos reales: las que están en discusión
 * pasan a su columna; el resto se ordena por relevancia en dos columnas.
 * Las pendientes (sin botones) se quedan arriba, como las pinta el listado.
 */
export function reordenar(): void {
  const columnas = [...document.querySelectorAll<HTMLElement>('.historias__col')];
  const debate = document.querySelector<HTMLElement>('.debate__lista');
  if (columnas.length === 0 || !debate) return;

  const tarjetas = [...document.querySelectorAll<HTMLButtonElement>('.btn-metoo[data-slug]')].map(
    (b) => b.closest<HTMLElement>('.card')!,
  );
  const datos = tarjetas.map((card) => {
    const v = leerValoraciones(card);
    pintarEstado(card, v);
    return { card, v };
  });

  const discusion = datos.filter((d) => enDiscusion(d.v)).sort((a, b) => intensidadDebate(b.v) - intensidadDebate(a.v));
  const resto = datos
    .filter((d) => !enDiscusion(d.v))
    .sort((a, b) => relevancia(b.v) - relevancia(a.v) || new Date(b.v.publicada).getTime() - new Date(a.v.publicada).getTime());

  debate.querySelector('.debate__vacio')?.remove();
  discusion.forEach(({ card }, i) => {
    card.style.order = String(i);
    debate.append(card);
  });
  if (discusion.length === 0) {
    const vacio = document.createElement('p');
    vacio.className = 'debate__vacio';
    vacio.textContent = 'Ahora mismo no hay temas en discusión.';
    debate.append(vacio);
  }

  resto.forEach(({ card }, k) => {
    card.style.order = String(k);
    columnas[k % columnas.length].append(card);
  });
}

/** Activa la reclasificación cada vez que llegan recuentos nuevos. */
export function activarTablero(): void {
  document.addEventListener(RECUENTOS_PINTADOS, reordenar);
}

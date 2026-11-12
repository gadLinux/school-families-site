import { asegurarSesion, conteosVotos, mensajeError, misVotos, votar, type Recuento, type Voto } from './participacion';
import { RECUENTOS_PINTADOS } from './tablero';

/**
 * Conecta los botones `.vote__btn[data-slug][data-dir]` con PocketBase.
 * Número mostrado = data-base (valor de partida de src/data/experiencias.ts,
 * normalmente 0) + recuento real.
 */
export async function activarBotonesVoto(): Promise<void> {
  const botones = [...document.querySelectorAll<HTMLButtonElement>('.vote__btn[data-slug]')];
  if (botones.length === 0) return;

  let conteos = new Map<string, Recuento>();
  let mios = new Map<string, { id: string; valor: Voto }>();

  function pintar(boton: HTMLButtonElement) {
    const slug = boton.dataset.slug!;
    const dir: Voto = boton.dataset.dir === 'up' ? 'arriba' : 'abajo';
    const n = Number(boton.dataset.base ?? 0) + (conteos.get(slug)?.[dir] ?? 0);
    boton.querySelector('span')!.textContent = String(n);
    boton.setAttribute('aria-pressed', String(mios.get(slug)?.valor === dir));
  }

  async function cargar() {
    try {
      [conteos, mios] = await Promise.all([conteosVotos(), misVotos()]);
    } catch {
      // Sin servidor (p. ej. vista previa estática): quedan los números de partida.
    }
    botones.forEach(pintar);
    document.dispatchEvent(new Event(RECUENTOS_PINTADOS));
  }

  for (const boton of botones) {
    boton.addEventListener('click', async () => {
      if (!(await asegurarSesion())) return;
      const slug = boton.dataset.slug!;
      const dir: Voto = boton.dataset.dir === 'up' ? 'arriba' : 'abajo';
      boton.disabled = true;
      try {
        await votar(slug, dir, mios.get(slug));
        // Releer del servidor evita llevar la cuenta a mano: los números son los guardados.
        await cargar();
      } catch (err) {
        alert(mensajeError(err));
      } finally {
        boton.disabled = false;
      }
    });
  }

  document.addEventListener('sesion:cambio', cargar);
  await cargar();
}

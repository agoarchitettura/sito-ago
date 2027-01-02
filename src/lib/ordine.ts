import type { CollectionEntry } from 'astro:content';
type P = CollectionEntry<'progetti'>;
const soloProgetto = (p: P) => (p.data.stato === 'Progetto' ? 1 : 0);
/** Prima le opere realizzate o in costruzione, poi quelle rimaste sulla carta; in ogni gruppo il numero di commessa più alto davanti. */
export const perOrdine = (a: P, b: P) => soloProgetto(a) - soloProgetto(b) || b.data.ordine - a.data.ordine;

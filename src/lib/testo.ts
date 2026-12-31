import { u } from './url';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/**
 * Link nei testi delle schede: [Casa San Giuseppe](casa-san-giuseppe) apre la scheda in una nuova scheda del browser.
 * Se il progetto non è pubblicato resta il solo nome. Sono ammessi anche indirizzi https://.
 */
export function conLink(testo: string, slug: string[]): string {
  return esc(testo).replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, nome, meta) => {
    const href = meta.startsWith('https://') ? meta : slug.includes(meta) ? u(`/progetti/${meta}/`) : '';
    return href ? `<a href="${href}" target="_blank" rel="noopener">${nome}</a>` : nome;
  });
}

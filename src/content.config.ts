import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Il pannello di modifica salva i percorsi delle immagini senza «./»: lo aggiungiamo qui.
const rel = (v: unknown) => (typeof v === 'string' && !v.startsWith('.') && !v.startsWith('/') ? `./${v}` : v);

const voce = z.object({ voce: z.string(), valore: z.string() });

export const CATEGORIE = [
  'Restauro', 'Nuova edificazione', 'Arredo urbano e light design',
  'Architettura rurale', 'New rural', 'Sport', 'Interni',
] as const;

const progetti = defineCollection({
  loader: glob({ pattern: '*/index.md', base: './src/content/progetti' }),
  schema: ({ image }) => {
    const img = () => z.preprocess(rel, image());
    // intera: l'immagine a larghezza piena non viene ritagliata (planimetrie e disegni)
    const foto = z.object({ img: img(), didascalia: z.string(), intera: z.boolean().optional() });
    return z.object({
      titolo: z.string(),
      sottotitolo: z.string(),
      sintesi: z.string(),
      categoria: z.enum(CATEGORIE),
      // fino a due categorie in più: il progetto compare anche sotto questi filtri; colore ed etichetta restano della principale
      altre_categorie: z.preprocess((v) => v ?? [], z.array(z.enum(CATEGORIE)).max(2)),
      stato: z.enum(['Progetto', 'In costruzione', 'Realizzato']),
      luogo: z.string(),
      anni: z.string(),
      committente: z.string(),
      in_evidenza: z.boolean().default(false),
      // numero di commessa (non mostrato): i progetti sono ordinati dal più recente (numero più alto) al più vecchio
      ordine: z.number().default(0),
      copertina: img(),
      apertura: img(),
      carosello: z.array(img()).default([]),
      dati: z.array(voce),
      sezioni: z.array(z.object({
        titolo: z.string(),
        testo: z.array(z.string()),
        // accanto al testo, nella colonna del titolo: una foto, oppure una piccola galleria
        accanto: z.array(foto).default([]),
        schizzi: z.array(foto).default([]),
        figure: z.array(foto).default([]),
        tuttoschermo: z.array(foto).max(1, 'una sola immagine a larghezza piena per sezione: la seconda va in «accanto» o in un\'altra sezione').default([]),
        tabella: z.array(voce).optional(),
        nota_tabella: z.string().optional(),
        inglese: z.array(z.string()).optional(),
        // 'cronologia', 'superfici' o il nome di un grafico in src/components/grafico-<nome>.html
        extra: z.string().optional(),
      })),
      cronologia: z.array(z.object({
        data: z.string(), titolo: z.string(), testo: z.string(), img: img().optional(),
      })).default([]),
      superfici: z.array(z.object({ voce: z.string(), mq: z.number() })).default([]),
      disegni: z.array(foto).default([]),
      galleria: z.array(foto).default([]),
    });
  },
});

export const collections = { progetti };

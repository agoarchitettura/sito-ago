// tutte le categorie di un progetto, la principale per prima, senza ripetizioni
export const categorieDi = (d: { categoria: string; altre_categorie?: string[] }): string[] =>
  [...new Set([d.categoria, ...(d.altre_categorie ?? [])])];

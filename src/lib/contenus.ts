import { getCollection } from 'astro:content';
import { langues, parametre, t, type Langue } from './langues';

export const lireGammes = async () => (await getCollection('collections')).sort((a, b) => a.data.ordre - b.data.ordre);
export const lireSculptures = async () => (await getCollection('sculptures')).sort((a, b) => a.data.ordre - b.data.ordre);
/** De la plus récente à la plus ancienne. Sans date : en tête. */
export const lireExpositions = async () =>
  (await getCollection('expositions')).sort((a, b) => (b.data.debut?.getTime() ?? Infinity) - (a.data.debut?.getTime() ?? Infinity) || a.id.localeCompare(b.id));

/** Les champs d’une fiche dans la langue voulue. Un champ non traduit reste en français. */
export function traduire<T extends { en?: object }>(data: T, langue: Langue): Omit<T, 'en'> {
  const { en = {}, ...base } = data;
  if (langue === 'fr') return base;
  return { ...base, ...Object.fromEntries(Object.entries(en).filter(([, v]) => v !== undefined)) } as Omit<T, 'en'>;
}

/** Une page par langue. */
export const parLangue = () => langues.map((langue) => ({ params: { langue: parametre(langue) }, props: { langue } }));

/** Rappelle, pendant le build, les textes qui n’ont pas de version anglaise. */
export async function signalerTraductionsManquantes() {
  const fiches = [...(await lireGammes()), ...(await lireSculptures()), ...(await getCollection('pages'))];
  const manquantes = fiches.filter((f) => f.body?.trim() && !f.data.en?.texte).map((f) => f.filePath ?? f.id);
  if (manquantes.length) console.warn(`Texte anglais manquant (le français sera affiché) :\n  ${manquantes.join('\n  ')}`);
}

export function periode(langue: Langue, debut?: Date, fin?: Date) {
  if (!debut) return t(langue).dates;
  const format = new Intl.DateTimeFormat(langue === 'fr' ? 'fr-FR' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  return fin ? format.formatRange(debut, fin) : format.format(debut);
}

/** « 1 200 € », « Vendue », ou rien si le prix n’est pas renseigné. */
export function etiquette(langue: Langue, { prix, vendue }: { prix?: number; vendue: boolean }) {
  if (vendue) return t(langue).vendue;
  if (prix === undefined) return undefined;
  return new Intl.NumberFormat(langue === 'fr' ? 'fr-FR' : 'en-GB', { style: 'currency', currency: 'EUR', minimumFractionDigits: Number.isInteger(prix) ? 0 : 2 }).format(prix);
}

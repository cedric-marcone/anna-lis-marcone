import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const gammes = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/collections' }),
  schema: ({ image }) =>
    z.object({
      nom: z.string(),
      nomCourt: z.string(),
      ordre: z.number(),
      image: image(),
      /** Version verticale pour téléphone, si l’image principale y est trop coupée. */
      imageVerticale: image().optional(),
      alt: z.string(),
      /** Couleur du texte posé sur l’image. */
      couleurTexte: z.enum(['blanc', 'noir']),
      en: z.object({ nom: z.string(), nomCourt: z.string(), alt: z.string(), texte: z.string().optional() }).optional(),
    }),
});

const sculptures = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/sculptures' }),
  schema: ({ image }) =>
    z.object({
      nom: z.string(),
      collection: reference('collections'),
      ordre: z.number(),
      /** La première photo sert de vignette, la deuxième apparaît au survol. */
      photos: z.array(z.object({ src: image(), alt: z.string(), altEn: z.string().optional() })).min(1),
      /** Photos sur fond blanc : le fond se fond dans le gris de la page. */
      fondBlanc: z.boolean().default(false),
      accueil: z.boolean().default(false),
      terre: z.string().optional(),
      dimensions: z.string().optional(),
      annee: z.string().optional(),
      /** En euros. Sans prix, rien n’est affiché. */
      prix: z.number().positive().optional(),
      /** Une pièce vendue affiche « Vendue » à la place du prix. */
      vendue: z.boolean().default(false),
      en: z.object({ nom: z.string().optional(), terre: z.string().optional(), dimensions: z.string().optional(), annee: z.string().optional(), texte: z.string().optional() }).optional(),
    }),
});

const expositions = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/expositions' }),
  schema: ({ image }) =>
    z.object({
      titre: z.string(),
      lieu: z.string(),
      /** Une exposition devient « passée » le lendemain de `fin` (ou de `debut` sans date de fin). */
      debut: z.coerce.date().optional(),
      fin: z.coerce.date().optional(),
      lien: z.url().optional(),
      /** Photos du déroulé, montrées une fois l’exposition passée. La première ouvre la page. */
      photos: z
        .array(z.object({ src: image(), alt: z.string(), altEn: z.string().optional(), legende: z.string().optional(), legendeEn: z.string().optional() }))
        .default([]),
      en: z.object({ titre: z.string().optional(), lieu: z.string().optional(), texte: z.string().optional() }).optional(),
    }),
});

const pages = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/pages' }),
  schema: ({ image }) =>
    z.object({
      titre: z.string(),
      portrait: image().optional(),
      portraitAlt: z.string().optional(),
      en: z.object({ titre: z.string().optional(), portraitAlt: z.string().optional(), texte: z.string().optional() }).optional(),
    }),
});

export const collections = { collections: gammes, sculptures, expositions, pages };

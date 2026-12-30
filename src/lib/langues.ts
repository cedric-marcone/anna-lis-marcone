export const langues = ['fr', 'en'] as const;
export type Langue = (typeof langues)[number];

/** Adresse de chaque rubrique, par langue. Le français est à la racine, l’anglais sous /en/. */
const adresses = {
  accueil: { fr: '/', en: '/en/' },
  collections: { fr: '/collections/', en: '/en/collections/' },
  sculptures: { fr: '/sculptures/', en: '/en/sculptures/' },
  expositions: { fr: '/expositions/', en: '/en/exhibitions/' },
  apropos: { fr: '/a-propos/', en: '/en/about/' },
  instagram: { fr: '/instagram/', en: '/en/instagram/' },
  contact: { fr: '/contact/', en: '/en/contact/' },
} satisfies Record<string, Record<Langue, string>>;
export type Rubrique = keyof typeof adresses;

export const lien = (langue: Langue, rubrique: Rubrique, id?: string) => adresses[rubrique][langue] + (id ? `${id}/` : '');

const normaliser = (chemin: string) => chemin.replace(/\/?$/, '/');
export const langueDe = (url: URL): Langue => (normaliser(url.pathname).startsWith('/en/') ? 'en' : 'fr');

/** La même page dans l’autre langue. */
export function traduireChemin(url: URL, vers: Langue): string {
  const chemin = normaliser(url.pathname);
  const depuis = langueDe(url);
  for (const adresse of Object.values(adresses).reverse()) {
    if (chemin.startsWith(adresse[depuis])) return adresse[vers] + (adresse[depuis] === adresses.accueil[depuis] ? '' : chemin.slice(adresse[depuis].length));
  }
  return adresses.accueil[vers];
}

/** Paramètre d’URL : vide en français, « en » en anglais. */
export const parametre = (langue: Langue) => (langue === 'fr' ? undefined : langue);

const fr = {
  metier: 'artiste céramiste',
  description: 'Anna Lis Marcone, artiste céramiste. Sculptures, collections et expositions.',
  accueil: 'accueil',
  allerContenu: 'Aller au contenu',
  menuPrincipal: 'Menu principal',
  piedDePage: 'Pied de page',
  fermer: 'Fermer',
  collections: 'Collections',
  collectionsDescription: 'Les collections de sculptures d’Anna Lis Marcone.',
  collectionDescription: (nom: string) => `${nom}, sculptures en céramique d’Anna Lis Marcone.`,
  decouvrir: 'Découvrir la collection',
  sculptures: 'Sculptures',
  sculptureDescription: (nom: string, collection: string) => `${nom}, sculpture en céramique d’Anna Lis Marcone. ${collection}.`,
  memeCollection: 'Dans la même collection',
  terre: 'Terre',
  dimensions: 'Dimensions',
  annee: 'Année',
  vendue: 'Vendue',
  demander: 'Demander cette pièce',
  demanderProche: 'Demander une pièce proche',
  expositions: 'Expositions',
  expositionsDescription: 'Les expositions d’Anna Lis Marcone.',
  voirExpositions: 'Voir les expositions',
  aVenir: 'À venir',
  passees: 'Passées',
  aucuneExposition: 'Aucune exposition annoncée pour le moment.',
  voirRecit: 'Voir l’exposition en images',
  recitDescription: (titre: string, lieu: string) => `${titre}, ${lieu}. Exposition d’Anna Lis Marcone en images.`,
  toutesExpositions: 'Toutes les expositions',
  siteLieu: 'Site de l’exposition',
  dates: '[Dates]',
  apropos: 'À propos',
  aproposDescription: 'Anna Lis Marcone, artiste céramiste : son parcours et son atelier.',
  portrait: 'Portrait d’Anna à l’atelier',
  portraitAlt: 'Anna Lis Marcone',
  instagram: 'Instagram',
  instagramDescription: 'Les dernières publications d’Anna Lis Marcone sur Instagram.',
  publication: 'Publication Instagram',
  contact: 'Contact',
  contactDescription: 'Écrire à Anna Lis Marcone, artiste céramiste.',
  invitation: 'Une question, une commande, une visite d’atelier : écrivez à Anna.',
  nom: 'Votre nom',
  email: 'Votre e-mail',
  message: 'Votre message',
  envoyer: 'Envoyer le message',
  /** %s : nom de la pièce. */
  demande: 'Bonjour, je souhaite en savoir plus sur la pièce « %s ».',
  demandeProche: 'Bonjour, la pièce « %s » est vendue. Je cherche une pièce proche.',
  nonRelie: 'L’envoi n’est pas encore activé sur ce site. Votre message n’a pas été transmis.',
  envoye: 'Message envoyé. Anna vous répondra par e-mail.',
  echec: 'Le message n’est pas parti. Vérifiez votre connexion, puis réessayez.',
};

const en: typeof fr = {
  metier: 'ceramic artist',
  description: 'Anna Lis Marcone, ceramic artist. Sculptures, collections and exhibitions.',
  accueil: 'home',
  allerContenu: 'Skip to content',
  menuPrincipal: 'Main menu',
  piedDePage: 'Footer',
  fermer: 'Close',
  collections: 'Collections',
  collectionsDescription: 'Collections of sculptures by Anna Lis Marcone.',
  collectionDescription: (nom) => `${nom}, ceramic sculptures by Anna Lis Marcone.`,
  decouvrir: 'Discover the collection',
  sculptures: 'Sculptures',
  sculptureDescription: (nom, collection) => `${nom}, ceramic sculpture by Anna Lis Marcone. ${collection}.`,
  memeCollection: 'From the same collection',
  terre: 'Clay',
  dimensions: 'Dimensions',
  annee: 'Year',
  vendue: 'Sold',
  demander: 'Enquire about this piece',
  demanderProche: 'Enquire about a similar piece',
  expositions: 'Exhibitions',
  expositionsDescription: 'Exhibitions by Anna Lis Marcone.',
  voirExpositions: 'See the exhibitions',
  aVenir: 'Upcoming',
  passees: 'Past',
  aucuneExposition: 'No exhibitions announced at the moment.',
  voirRecit: 'See the exhibition in pictures',
  recitDescription: (titre, lieu) => `${titre}, ${lieu}. Exhibition by Anna Lis Marcone in pictures.`,
  toutesExpositions: 'All exhibitions',
  siteLieu: 'Exhibition website',
  dates: '[Dates]',
  apropos: 'About',
  aproposDescription: 'Anna Lis Marcone, ceramic artist: her work and her studio.',
  portrait: 'Portrait of Anna in her studio',
  portraitAlt: 'Anna Lis Marcone',
  instagram: 'Instagram',
  instagramDescription: 'The latest posts by Anna Lis Marcone on Instagram.',
  publication: 'Instagram post',
  contact: 'Contact',
  contactDescription: 'Write to Anna Lis Marcone, ceramic artist.',
  invitation: 'A question, a commission, a studio visit: write to Anna.',
  nom: 'Your name',
  email: 'Your email',
  message: 'Your message',
  envoyer: 'Send message',
  demande: 'Hello, I would like to know more about the piece “%s”.',
  demandeProche: 'Hello, the piece “%s” has been sold. I am looking for a similar piece.',
  nonRelie: 'Sending is not active on this site yet. Your message was not sent.',
  envoye: 'Message sent. Anna will reply by email.',
  echec: 'Your message was not sent. Check your connection, then try again.',
};

const textes = { fr, en };
export const t = (langue: Langue) => textes[langue];

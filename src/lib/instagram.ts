import type { ImageMetadata } from 'astro';
import { site } from '../site';
import detail from '../assets/provisoire/h-detail.jpg';
import arche from '../assets/provisoire/arche.jpg';
import brut from '../assets/provisoire/h-brut.jpg';
import noir from '../assets/provisoire/h-noir.jpg';
import blanc from '../assets/provisoire/h-blanc.jpg';
import cairn from '../assets/provisoire/colonne.jpg';
import galet from '../assets/provisoire/galet.jpg';
import voile from '../assets/provisoire/h-voile.jpg';
import torse from '../assets/provisoire/totem.jpg';

export interface Post {
  image: ImageMetadata | string;
  alt: string;
  lien?: string;
}

interface Media {
  caption?: string;
  media_type: 'IMAGE' | 'VIDEO' | 'CAROUSEL_ALBUM';
  media_url?: string;
  thumbnail_url?: string;
  permalink: string;
}

export interface Fil {
  /** Nom du compte, sans @ : lu chez Instagram, ou dans src/site.ts tant qu’il n’y a pas de jeton. */
  compte: string;
  posts: Post[];
}

const API = 'https://graph.instagram.com/v27.0';

async function appeler<T>(chemin: string, jeton: string, parametres: Record<string, string>): Promise<T> {
  const url = new URL(`${API}/${chemin}`);
  url.search = new URLSearchParams({ ...parametres, access_token: jeton }).toString();
  const reponse = await fetch(url);
  if (!reponse.ok) throw new Error(`Instagram a répondu ${reponse.status}. Lancer « npm run instagram » pour vérifier le jeton.`);
  return reponse.json() as Promise<T>;
}

async function telecharger(jeton: string, nombre: number) {
  const { user_id, username } = await appeler<{ user_id: string; username: string }>('me', jeton, { fields: 'user_id,username' });
  const { data } = await appeler<{ data: Media[] }>(`${user_id}/media`, jeton, {
    fields: 'caption,media_type,media_url,thumbnail_url,permalink',
    limit: String(nombre),
  });
  return { username, medias: data };
}
// Une seule lecture par build, partagée entre le français et l’anglais.
let lecture: ReturnType<typeof telecharger> | undefined;

/**
 * Lit le compte et ses derniers posts au moment du build. Les images sont copiées dans le site :
 * le visiteur ne contacte jamais Instagram. Si le jeton est refusé, le build échoue,
 * et la version déjà en ligne reste en place.
 */
export async function lireInstagram(altParDefaut: string, nombre = 12): Promise<Fil> {
  const jeton = import.meta.env.INSTAGRAM_TOKEN;
  if (!jeton) {
    return { compte: site.instagram, posts: [detail, arche, brut, noir, blanc, cairn, galet, voile, torse].map((image, i) => ({ image, alt: `${altParDefaut} ${i + 1}` })) };
  }
  const { username, medias } = await (lecture ??= telecharger(jeton, nombre));
  const posts = medias.flatMap((m) => {
    const image = m.media_type === 'VIDEO' ? m.thumbnail_url : m.media_url;
    if (!image) return [];
    const alt = m.caption?.split('\n')[0].slice(0, 140) || altParDefaut;
    return [{ image, alt, lien: m.permalink }];
  });
  return { compte: username, posts };
}

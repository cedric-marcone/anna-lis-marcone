// Vérifie le jeton Instagram du fichier .env, puis le prolonge de 60 jours. Le jeton n’est jamais affiché.
import { readFile, writeFile } from 'node:fs/promises';

const fichier = new URL('../.env', import.meta.url);
const contenu = await readFile(fichier, 'utf8').catch(() => '');
const jeton = contenu.match(/^INSTAGRAM_TOKEN=(.*)$/m)?.[1].trim().replace(/^["']|["']$/g, '');

const arreter = (message) => {
  console.error(message);
  process.exit(1);
};
if (!jeton) arreter('Aucun jeton : coller le jeton dans .env, juste après INSTAGRAM_TOKEN=');

async function appeler(chemin, parametres) {
  const reponse = await fetch(`https://graph.instagram.com/${chemin}?${new URLSearchParams({ ...parametres, access_token: jeton })}`);
  const donnees = await reponse.json().catch(() => ({}));
  return { ok: reponse.ok, donnees, erreur: donnees.error?.message ?? `erreur ${reponse.status}` };
}

const profil = await appeler('v27.0/me', { fields: 'user_id,username,media_count' });
if (!profil.ok) arreter(`Jeton refusé par Instagram : ${profil.erreur}`);
console.log(`Jeton valide. Compte : @${profil.donnees.username}, ${profil.donnees.media_count ?? '?'} publications.`);

const suite = await appeler('refresh_access_token', { grant_type: 'ig_refresh_token' });
if (!suite.ok || !suite.donnees.access_token) {
  console.log(`Jeton non prolongé (${suite.erreur}). C’est normal pendant les 24 heures qui suivent sa création.`);
} else {
  await writeFile(fichier, contenu.replace(/^INSTAGRAM_TOKEN=.*$/m, () => `INSTAGRAM_TOKEN=${suite.donnees.access_token}`));
  console.log(`Jeton prolongé de ${Math.round(suite.donnees.expires_in / 86400)} jours.`);
}

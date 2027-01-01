import type { MetadataRoute } from 'next';
import {
 projectMist,
 thickAsThieves,
 zeroParades,
 mechanicusII,
 romestead,
 paralives,
 minaTheHollower,
 firstLight007,
 jumpKingQuest,
 starminer,
 fatekeeper,
 enginefall,
 voidlingBound,
 lunaAbyss,
 sellLemons,
 fearsToFathom,
 growAGarden2,
 spacecraft,
 cursemark,
 deltarune,
 taskBarHero,
 palworld,
 moonlightPeaks,
 forensicsCrimeSceneDetective,
 catMailCo,
 theMoundOmenOfCthulhu,
 mothkeep,
 type GameConfig,
} from '@/lib/games';
import { voidlingEntries } from '@/lib/voidling-bound';
import { mistfallHunterGuideLinks } from '@/lib/mistfall-hunter';

const BASE_URL = 'https://enjoy4game.com';

function gameSubPages(
 game: GameConfig,
 priorityBase = 0.68,
  lastModified = '2026-07-03',
): MetadataRoute.Sitemap {
 return game.guideLinks.map((link) => ({
 url: `${BASE_URL}${link.href}`,
 lastModified,
 changeFrequency: 'weekly' as const,
 priority: priorityBase,
 }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const today = '2026-07-03';

 const staticPages: MetadataRoute.Sitemap = [
 { url: `${BASE_URL}/games/deltarune/chapters-in-order`, lastModified: '2026-12-14', changeFrequency: 'weekly', priority: 0.68 },
 { url: `${BASE_URL}/games/spacecraft/roadmap`, lastModified: '2026-12-14', changeFrequency: 'weekly', priority: 0.68 },
 { url: `${BASE_URL}/games/fears-to-fathom/chapters-in-order`, lastModified: '2026-12-13', changeFrequency: 'weekly', priority: 0.68 },
 { url: `${BASE_URL}/free-single-player-games-steam`, lastModified: '2026-12-13', changeFrequency: 'weekly', priority: 0.68 },
 { url: `${BASE_URL}/games/the-mound-omen-of-cthulhu/crossplay`, lastModified: '2026-12-13', changeFrequency: 'weekly', priority: 0.68 },
 { url: `${BASE_URL}/games/fatekeeper/roadmap`, lastModified: '2026-12-13', changeFrequency: 'weekly', priority: 0.68 },
 { url: `${BASE_URL}/games/enginefall/ps5-xbox-crossplay-invites`, lastModified: '2026-12-13', changeFrequency: 'weekly', priority: 0.68 },
 { url: BASE_URL, lastModified: today, changeFrequency: 'daily', priority: 1.0 },
 { url: `${BASE_URL}/guides`, lastModified: today, changeFrequency: 'daily', priority: 0.9 },
 { url: `${BASE_URL}/games`, lastModified: today, changeFrequency: 'weekly', priority: 0.8 },
 { url: `${BASE_URL}/games/mistfall-hunter`, lastModified: '2026-06-22', changeFrequency: 'weekly', priority: 0.76 },
 { url: `${BASE_URL}/steam-deck`, lastModified: today, changeFrequency: 'weekly', priority: 0.75 },
 { url: `${BASE_URL}/games/warhammer-40000-rogue-trader/dlc-guide-2026`, lastModified: '2026-06-18', changeFrequency: 'weekly', priority: 0.68 },
 { url: `${BASE_URL}/games/lightyear-frontier/1-0-save-or-restart`, lastModified: '2026-11-05', changeFrequency: 'weekly', priority: 0.68 },
 { url: `${BASE_URL}/games/loftia/demo-progress-and-early-access`, lastModified: '2026-11-05', changeFrequency: 'weekly', priority: 0.68 },
  { url: `${BASE_URL}/best-of`, lastModified: today, changeFrequency: 'weekly', priority: 0.8 },
  { url: `${BASE_URL}/best-survival-games-steam-2026`, lastModified: today, changeFrequency: 'weekly', priority: 0.76 },
  { url: `${BASE_URL}/best-free-games-steam-2026`, lastModified: today, changeFrequency: 'weekly', priority: 0.76 },
  { url: `${BASE_URL}/about`, lastModified: today, changeFrequency: 'monthly', priority: 0.4 },
 { url: `${BASE_URL}/privacy-policy`, lastModified: today, changeFrequency: 'yearly', priority: 0.3 },
 { url: `${BASE_URL}/terms-of-use`, lastModified: today, changeFrequency: 'yearly', priority: 0.3 },
 { url: `${BASE_URL}/copyright-infringement`, lastModified: today, changeFrequency: 'yearly', priority: 0.3 },
 ];

 // Directive 8020 pages (root-level, not under /games/)
 const d8020Pages: MetadataRoute.Sitemap = [
 { url: `${BASE_URL}/directive-8020-overview`, lastModified: today, changeFrequency: 'weekly', priority: 0.8 },
 { url: `${BASE_URL}/directive-8020-system-requirements`, lastModified: today, changeFrequency: 'monthly', priority: 0.8 },
 { url: `${BASE_URL}/directive-8020-release-time`, lastModified: today, changeFrequency: 'monthly', priority: 0.9 },
 { url: `${BASE_URL}/directive-8020-characters`, lastModified: today, changeFrequency: 'weekly', priority: 0.7 },
 { url: `${BASE_URL}/directive-8020-review`, lastModified: today, changeFrequency: 'weekly', priority: 0.9 },
 { url: `${BASE_URL}/directive-8020-beginner-tips`, lastModified: today, changeFrequency: 'weekly', priority: 0.9 },
 { url: `${BASE_URL}/directive-8020-turning-points-story-tree`, lastModified: today, changeFrequency: 'weekly', priority: 0.9 },
 { url: `${BASE_URL}/directive-8020-movie-night-multiplayer`, lastModified: today, changeFrequency: 'weekly', priority: 0.8 },
 { url: `${BASE_URL}/directive-8020-deluxe-edition`, lastModified: today, changeFrequency: 'weekly', priority: 0.8 },
 { url: `${BASE_URL}/directive-8020-steam-deck`, lastModified: today, changeFrequency: 'weekly', priority: 0.85 },
 { url: `${BASE_URL}/directive-8020-community-questions`, lastModified: today, changeFrequency: 'weekly', priority: 0.9 },
 { url: `${BASE_URL}/directive-8020-death-scenes-guide`, lastModified: today, changeFrequency: 'weekly', priority: 0.9 },
 { url: `${BASE_URL}/directive-8020-stealth-guide`, lastModified: today, changeFrequency: 'weekly', priority: 0.85 },
 { url: `${BASE_URL}/directive-8020-collectibles-heirlooms`, lastModified: today, changeFrequency: 'weekly', priority: 0.85 },
 { url: `${BASE_URL}/directive-8020-o-death-secrets-curator`, lastModified: today, changeFrequency: 'weekly', priority: 0.85 },
 { url: `${BASE_URL}/directive-8020-crashing-fix`, lastModified: today, changeFrequency: 'weekly', priority: 0.9 },
 { url: `${BASE_URL}/directive-8020-all-endings`, lastModified: today, changeFrequency: 'weekly', priority: 0.9 },
 { url: `${BASE_URL}/directive-8020-cycle-13-explained`, lastModified: today, changeFrequency: 'weekly', priority: 0.85 },
 { url: `${BASE_URL}/directive-8020-how-long-to-beat`, lastModified: today, changeFrequency: 'weekly', priority: 0.85 },
 { url: `${BASE_URL}/directive-8020-how-to-save-everyone`, lastModified: today, changeFrequency: 'weekly', priority: 0.9 },
 { url: `${BASE_URL}/directive-8020-choices-consequences`, lastModified: today, changeFrequency: 'weekly', priority: 0.8 },
 { url: `${BASE_URL}/directive-8020-mimic-detection-survival-guide`, lastModified: today, changeFrequency: 'weekly', priority: 0.88 },
 { url: `${BASE_URL}/directive-8020-trophy-guide`, lastModified: today, changeFrequency: 'weekly', priority: 0.8 },
 { url: `${BASE_URL}/directive-8020-trophy-list`, lastModified: today, changeFrequency: 'weekly', priority: 0.9 },
 { url: `${BASE_URL}/directive-8020-walkthrough`, lastModified: today, changeFrequency: 'daily', priority: 0.9 },
 { url: `${BASE_URL}/directive-8020-little-star-walkthrough`, lastModified: today, changeFrequency: 'weekly', priority: 0.82 },
 { url: `${BASE_URL}/directive-8020-best-laid-plans-walkthrough`, lastModified: today, changeFrequency: 'weekly', priority: 0.82 },
 { url: `${BASE_URL}/directive-8020-the-sample-walkthrough`, lastModified: today, changeFrequency: 'weekly', priority: 0.82 },
 { url: `${BASE_URL}/directive-8020-dragnet-walkthrough`, lastModified: today, changeFrequency: 'weekly', priority: 0.82 },
 { url: `${BASE_URL}/directive-8020-mr-williams-walkthrough`, lastModified: today, changeFrequency: 'weekly', priority: 0.85 },
 { url: `${BASE_URL}/directive-8020-hostile-takeover-walkthrough`, lastModified: today, changeFrequency: 'weekly', priority: 0.85 },
 { url: `${BASE_URL}/directive-8020-revelation-walkthrough`, lastModified: today, changeFrequency: 'weekly', priority: 0.85 },
 { url: `${BASE_URL}/directive-8020-come-true-walkthrough`, lastModified: today, changeFrequency: 'weekly', priority: 0.9 },
 ];

 // Game hub pages
 const gameHubs: MetadataRoute.Sitemap = [
 projectMist, thickAsThieves, zeroParades, mechanicusII, romestead,
 paralives, minaTheHollower, firstLight007, jumpKingQuest, starminer,
 fatekeeper, enginefall, voidlingBound, lunaAbyss, sellLemons, fearsToFathom, growAGarden2, spacecraft, cursemark, deltarune, taskBarHero, palworld, moonlightPeaks, forensicsCrimeSceneDetective, catMailCo, theMoundOmenOfCthulhu, mothkeep,
 ].map((game) => ({
 url: `${BASE_URL}${game.hubPath}`,
 lastModified: game.id === 'enginefall' ? '2026-06-10' : game.id === 'sell-lemons' ? '2026-06-12' : game.id === 'fears-to-fathom' ? '2026-06-11' : game.id === 'grow-a-garden-2' ? '2026-06-15' : game.id === 'spacecraft' ? '2026-06-17' : game.id === 'cursemark' ? '2026-06-17' : game.id === 'deltarune' ? '2026-06-25' : game.id === 'task-bar-hero' ? '2026-07-02' : game.id === 'palworld' ? '2026-07-06' : game.id === 'moonlight-peaks' ? '2026-07-07' : game.id === 'forensics-crime-scene-detective' ? '2026-07-07' : game.id === 'cat-mail-co' ? '2026-07-08' : game.id === 'the-mound-omen-of-cthulhu' ? '2026-07-09' : game.id === 'mothkeep' ? '2026-07-09' : today,
 changeFrequency: 'daily' as const,
 priority: ['palworld', 'moonlight-peaks', 'forensics-crime-scene-detective', 'cat-mail-co', 'the-mound-omen-of-cthulhu', 'mothkeep'].includes(game.id) ? 0.8 : 0.74,
 }));

 // Auto-generate sub-pages from each game config
 const gameSubs: MetadataRoute.Sitemap = [
 ...gameSubPages(projectMist),
 ...gameSubPages(thickAsThieves),
 ...gameSubPages(zeroParades).map((entry) =>
  entry.url === `${BASE_URL}/games/zero-parades/achievements-trophy-guide`
   ? { ...entry, lastModified: '2026-12-15' }
   : entry.url === `${BASE_URL}/games/zero-parades/pass-time` ||
       entry.url === `${BASE_URL}/games/zero-parades/character-creation`
     ? { ...entry, lastModified: '2026-12-16' }
     : entry,
 ),
 ...gameSubPages(mechanicusII),
 ...gameSubPages(romestead),
 { url: `${BASE_URL}/games/romestead/move-buildings`, lastModified: '2027-01-01', changeFrequency: 'monthly', priority: 0.68 },
 ...gameSubPages(paralives),
 ...gameSubPages(minaTheHollower),
 ...gameSubPages(firstLight007),
 ...gameSubPages(jumpKingQuest),
 ...gameSubPages(starminer).map((entry) =>
  entry.url === `${BASE_URL}/games/starminer/roadmap`
   ? { ...entry, lastModified: '2026-12-15' }
   : entry,
 ),
 ...gameSubPages(fatekeeper),
 ...gameSubPages(enginefall, 0.68, '2026-06-10'),
 ...gameSubPages(voidlingBound, 0.7, '2026-06-10'),
 ...gameSubPages(lunaAbyss),
 ...gameSubPages(sellLemons, 0.72, '2026-06-12'),
 ...gameSubPages(fearsToFathom, 0.7, '2026-06-11').map((entry) =>
  entry.url === `${BASE_URL}/games/fears-to-fathom/length`
   ? { ...entry, lastModified: '2026-12-12' }
   : entry,
 ),
 ...gameSubPages(growAGarden2, 0.72, '2026-06-15'),
 ...gameSubPages(spacecraft, 0.68, '2026-06-17'),
 ...gameSubPages(cursemark, 0.68, '2026-06-17'),
 ...gameSubPages(deltarune, 0.74, '2026-06-25'),
 ...gameSubPages(taskBarHero, 0.74, '2026-07-02'),
 ...gameSubPages(palworld, 0.78, '2026-07-06'),
 ...gameSubPages(moonlightPeaks, 0.78, '2026-07-07'),
 ...gameSubPages(forensicsCrimeSceneDetective, 0.78, '2026-07-07'),
 ...gameSubPages(catMailCo, 0.78, '2026-07-08'),
 ...gameSubPages(theMoundOmenOfCthulhu, 0.78, '2026-07-09'),
 ...gameSubPages(mothkeep, 0.78, '2026-07-09'),
 ...mistfallHunterGuideLinks
  .filter((link) => link.href !== '/games/mistfall-hunter')
  .map((link) => ({
   url: `${BASE_URL}${link.href}`,
   lastModified: '2026-06-22',
   changeFrequency: 'weekly' as const,
   priority: link.href.endsWith('/how-to-extract') ? 0.74 : 0.7,
  })),
 ...[
  { url: `${BASE_URL}/games/grow-a-garden-2/night-stealing`, lastModified: '2026-06-15', changeFrequency: 'weekly' as const, priority: 0.7 },
  { url: `${BASE_URL}/games/grow-a-garden-2/beginner-guide`, lastModified: '2026-06-15', changeFrequency: 'weekly' as const, priority: 0.75 },
 ],
 ];

 const voidlingDetailPages: MetadataRoute.Sitemap = voidlingEntries.map((entry) => ({
 url: `${BASE_URL}/games/voidling-bound/voidlings/${entry.slug}`,
 lastModified: '2026-06-10',
 changeFrequency: 'weekly' as const,
 priority: 0.56,
 }));

 return [...staticPages, ...d8020Pages, ...gameHubs, ...gameSubs, ...voidlingDetailPages];
}

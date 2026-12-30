import { PlayerGuide, playerMetadata, type PlayerGuideData } from '@/components/player-guide';

const path = '/games/starminer/roadmap';

const guide: PlayerGuideData = {
  game: 'Starminer',
  hub: '/games/starminer',
  title: 'Starminer Roadmap 2026: Live Features and Future Plans',
  description: 'Check current Starminer Early Access features, what patch 0.33.14.0 changed, and whether multiplayer has a release date.',
  h1: 'Starminer Roadmap and Version Progress',
  category: 'Roadmap',
  answer: 'Starminer is in Early Access. Patch 0.33.14.0 added Chinese language support and more missions in December. The developer also named co-op and PvP for the next update. Multiplayer has no announced release date, and the current patch does not add it.',
  checked: '2026-12-30',
  facts: [
    ['Current phase', 'Steam Early Access'],
    ['Latest patch checked', '0.33.14.0'],
    ['Multiplayer', 'Announced for the next update; no date'],
    ['Firm 1.0 date', 'Not announced'],
  ],
  table: {
    title: 'Roadmap status by version',
    intro: 'Read the June roadmap alongside the December next-update announcement. The developer has moved features between milestones before.',
    headers: ['Roadmap stage', 'Verified status', 'What the player should expect'],
    rows: [
      ['0.33+ Foundations', 'Released and still being polished', 'Core mining, building, logistics, missions, UI work, autopilot improvements, bug fixes, and localization are playable.'],
      ['0.34 Expanding Foundations', 'Partly represented; no completion notice', 'Revised tutorials and automation work have shipped, while the dynamic economy, fleet command, blueprint editor, and campaign rework should not be treated as one finished milestone.'],
      ['0.35 Living Galaxy', 'Mixed: gate travel shipped; broader systems still planned', 'Patch 8 added a Gate Network, but NPC expansion, the enemy meta game, galactic events, and blueprint sharing need separate release confirmation.'],
      ['0.36 Industry and Warfare', 'Planned with no firm date', 'Explosives, tractor beams, gas mining, mega-asteroids, megastructures, deeper manufacturing, and new alien races remain roadmap items.'],
      ['Next update', 'Announced; no date', 'The December notes name co-op and PvP, a redesigned interface, asteroids that break apart as you mine them, and a reworked campaign and progression.'],
      ['0.37+ Ongoing Expansion', 'Original long-term plan', 'The June roadmap grouped multiplayer with modding and endgame projects. The December notes put multiplayer in the next update; they give no new timing for Workshop, faction wars, or endgame projects.'],
      ['Version 1.0', 'No fixed date', 'Buy for the current Early Access build. The developer plans a higher price at full release, but has not announced a final date or exact price.'],
    ],
  },
  sections: [
    {
      title: 'What has actually shipped since the roadmap',
      body: 'Patch 5 moved smarter autopilot and logistics work to the main branch. Patch 8 then combined beta patches 6 and 7 into a larger main-branch release. It delivered several roadmap-adjacent systems, but the version number remained in the 0.33 line, showing why the roadmap should not be read as a rigid checklist.',
      points: [
        'Optional Arcade, Assisted, Simulation, and preserved Newtonian flight settings.',
        'Revised tutorials plus a searchable F1 Codex for onboarding.',
        'Gate travel between built T1 Gates and new station stores.',
        'Patch 0.33.14.0 added Simplified and Traditional Chinese, missions at Europa, Enceladus, and Saturn, and autosaves before and after map jumps.',
        'Performance, UI scaling, upscaling, stability, mission, and automation fixes.',
      ],
    },
    {
      title: 'What is still a future feature',
      body: 'The most ambitious systems are still roadmap direction until a specific patch says they are on the main branch. A beta announcement, work-in-progress note, or “almost there” comment is not a release.',
      points: [
        'Dynamic faction economy and expanding NPC stations.',
        'Enemy sector conquest and random galactic events.',
        'New mining methods, mega-asteroids, megastructures, and expanded manufacturing.',
        'Co-op and PvP are announced for the next update. The current patch notes do not list either as playable.',
      ],
    },
    {
      title: 'Should you return now or wait?',
      body: 'Return now if easier flight, better tutorials, gate travel, UI scaling, or the current logistics loop was your blocker. Wait if your decision depends on co-op, Workshop mods, a living NPC economy, large faction wars, or a finished campaign.',
      points: [
        'New player: the assisted flight presets and revised tutorials reduce the original onboarding barrier.',
        'Returning builder: Patch 8 is the meaningful checkpoint for gate networks, performance, and station quality of life.',
        'Co-op player: wait for the release notes that confirm multiplayer is playable before planning a session.',
        '1.0 buyer: there is no firm launch date, so do not plan around an unofficial countdown.',
      ],
    },
    {
      title: 'Why roadmap version numbers can look out of order',
      body: 'Patch 8 shipped a Gate Network originally listed under the 0.35 vision while the main build remained 0.33.x. That means features can move between milestones, arrive partially, or land early. Version headings are development buckets, not contractual release dates.',
      points: [
        'Released: named in a main-branch patch or live store announcement.',
        'Partial: some features shipped, but the milestone has no completion notice.',
        'Planned: named only in the roadmap or a work-in-progress update.',
      ],
    },
    {
      title: 'How this roadmap is maintained',
      body: 'The official Steam news feed is the release authority. The June roadmap establishes the long-term scope, while later main-branch patch notes determine which individual systems have actually shipped.',
      points: [
        'Beta-only features stay labeled beta until the main-branch note appears.',
        '“Almost there” remains work in progress.',
        'A store Early Access estimate is not converted into a guaranteed 1.0 date.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Does Starminer have an official roadmap?',
      answer: 'Yes. The developer published a 2026 roadmap covering versions 0.33+ through 0.37+, but it does not provide firm dates for each milestone.',
    },
    {
      question: 'What did the latest Starminer patch add?',
      answer: 'Patch 0.33.14.0 added Simplified and Traditional Chinese, more missions, and autosaves around map jumps. Patch 8 was the earlier update that shipped new flight presets, the Codex, and gate travel.',
    },
    {
      question: 'Is Starminer multiplayer available now?',
      answer: 'No. The developer named co-op and PvP in its December preview of the next update, but the latest published patch does not include multiplayer. The studio has not given the next update a date.',
    },
    {
      question: 'Is the Starminer Gate Network live?',
      answer: 'Yes. Patch 8 added T1 Gate travel on the main branch, even though the June roadmap originally grouped Gate Network under the 0.35 vision.',
    },
    {
      question: 'When will Starminer leave Early Access?',
      answer: 'The developer has not announced a firm 1.0 date. Buy for the current build rather than an unofficial Early Access countdown.',
    },
  ],
  sources: [
    ['Official Steam news — Starminer 2026 Development Roadmap', 'https://store.steampowered.com/news/posts/?enddate=1781187596&feed=steam_community_announcements'],
    ['Official Steam news — patch 0.33.14.0, next update preview, and Patch 8', 'https://steamcommunity.com/app/1116050/allnews/'],
    ['Official Steam store — Early Access state and current update feed', 'https://store.steampowered.com/app/1116050/Starminer/'],
    ['Official Steam news — Patch 5 main-branch release', 'https://store.steampowered.com/oldnews/?appgroupname=ILL+Space&appids=1116050&feed=steam_community_announcements&l=english'],
  ],
  related: [
    ['Starminer guide hub', '/games/starminer'],
    ['Beginner guide', '/games/starminer/beginner-guide'],
    ['Mining and logistics', '/games/starminer/mining-logistics'],
    ['Multiplayer, mods, and blueprints', '/games/starminer/multiplayer-mods-blueprints'],
  ],
};

export const metadata = playerMetadata(guide, path);

export default function StarminerRoadmapPage() {
  return <PlayerGuide guide={guide} path={path} />;
}

import { PlayerGuide, playerMetadata, type PlayerGuideData } from '@/components/player-guide';

const path = '/games/spacecraft/roadmap';

const guide: PlayerGuideData = {
  game: 'SpaceCraft',
  hub: '/games/spacecraft',
  title: 'SpaceCraft Roadmap: Major Update 2 and What Comes Next',
  description: 'SpaceCraft roadmap with the live Major Update 2, Motherships, Horizon season, ship blueprints, trading, and what is known about Early Access and version 1.0.',
  h1: 'SpaceCraft Roadmap and Update Timeline',
  category: 'Roadmap',
  answer: 'Major Update #2 is live. Shiro Games published the release notes on December 16, 2026, covering Motherships, the Horizon season, ship delivery requests, and reusable ship designs. The developer has not set a date for version 1.0.',
  checked: '2026-12-26',
  facts: [
    ['Latest major release', 'Major Update #2'],
    ['Release notes published', 'December 16, 2026'],
    ['Current phase', 'Steam Early Access'],
  ],
  table: {
    title: 'Confirmed update timeline',
    intro: 'The roadmap is assembled from the Steam store and developer news. Announced content is kept separate from released content so players can decide whether to return now or wait.',
    headers: ['Milestone', 'Verified status', 'Player decision'],
    rows: [
      ['Early Access launch', 'Released June 11, 2026', 'The core exploration, mining, crafting, automation, economy, ships, bases, and corporations are playable.'],
      ['Community Update #2', 'Released November 18, 2026', 'Return now for automated farming, collaborative building, base relocation, Hoverbike, racing, and the Galaxy Map overhaul.'],
      ['Major Update #2', 'Live — release notes published December 16, 2026', 'Check the Mothership Yard permit if you want a mobile base, or use a Ship Request to plan a build around its delivery requirements.'],
      ['Later Early Access work', 'Direction confirmed; dates not promised', 'Expect more content, features, polish, balance, and bug fixes. Do not assume a firm 1.0 date.'],
      ['Version 1.0', 'No fixed release date', 'Buy for the current game, not for an unofficial launch countdown. The store estimate is not a guarantee.'],
    ],
    storeLinks: [
      'https://store.steampowered.com/app/3276050/SpaceCraft/',
      'https://store.steampowered.com/news/app/3276050/view/690899569819517295',
      'https://store.steampowered.com/news/app/3276050/view/655999718150635719',
      'https://store.steampowered.com/app/3276050/SpaceCraft/',
      'https://store.steampowered.com/app/3276050/SpaceCraft/',
    ],
  },
  sections: [
    {
      title: 'What shipped in Major Update #2',
      body: 'The release notes for build v0.7.28341 confirm the features below. Later patches can change individual contract requirements and rewards.',
      points: [
        'Motherships serve as mobile bases. The developer lists level 6 in Tech, Exploration, and Science before buying the Mothership Yard permit.',
        'The Horizon season follows Origin. The update introduced equippable leaderboard medals and revised Corporation requests.',
        'Ship delivery requests check your build against contract requirements. A ship blueprint saves a design that you can build from or use to convert an existing ship if you have the materials.',
        'A Mothership can dock standard ships for editing and use HyperJumps. Check its Mag-Plasma capacity and available jump range before choosing a destination.',
        'The Ship Trade Nexus adds a way for players to buy and sell ships and ship blueprints.',
      ],
    },
    {
      title: 'Should you return now or wait?',
      body: 'Pick the activity you want to try first. Mothership construction has its own unlock path. For a standard ship, a delivery request or a reusable blueprint gives you a separate goal.',
      points: [
        'Returning player pursuing a Mothership: check all three progression levels, then check the permit and Yard in the current build before collecting construction materials.',
        'Standard-ship builder: pin an active delivery request in the ship editor if you are building for a contract. Check the required materials when applying a saved design.',
        'Returning after a break: read the latest patch notes before planning around weekly contract requirements or rewards.',
      ],
    },
    {
      title: 'What the Early Access roadmap actually promises',
      body: 'The Steam store describes a direction rather than a locked feature calendar. The developer plans more galaxy content, exploration, social systems, polish, balance, and bug fixes. The store also estimates an Early Access period, but explicitly frames plans as subject to development.',
      points: [
        'Treat dated developer announcements as stronger evidence than undated roadmap summaries.',
        'Treat the 1.0 timing as open until the developer publishes a firm release announcement.',
        'Expect pricing to change toward 1.0, but do not publish an exact future price without a new official notice.',
      ],
    },
    {
      title: 'How this roadmap is kept current',
      body: 'This page uses the official Steam news feed as the live source of truth and the store page for the broader Early Access direction. A third-party roadmap tracker can be useful for discovery, but it can lag behind official announcements, so it is never used to mark an update as released.',
      points: [
        'Upcoming means announced with a future date.',
        'Released means the developer has posted the patch or update as live.',
        'Planned means the developer has named the direction without a dependable date.',
      ],
    },
  ],
  faqs: [
    {
      question: 'When is SpaceCraft Major Update 2?',
      answer: 'Major Update #2 is live. The developer published the live patch notes on December 16, 2026.',
    },
    {
      question: 'Are Motherships in SpaceCraft now?',
      answer: 'Yes. Major Update #2 added Motherships and the Mothership Yard. Check the permit requirements before starting construction.',
    },
    {
      question: 'When does SpaceCraft Season 2 start?',
      answer: 'Horizon is the new season introduced with Major Update #2. The live patch notes also confirm the end of Origin.',
    },
    {
      question: 'Does SpaceCraft have a full 1.0 release date?',
      answer: 'No fixed 1.0 date is confirmed. The Steam Early Access description gives development plans and an estimate, not a guaranteed launch date.',
    },
    {
      question: 'Should I buy SpaceCraft for future roadmap features?',
      answer: 'Buy only if the current released feature set is worth the price to you. Wait if your purchase depends on an announced feature that has not shipped.',
    },
  ],
  sources: [
    ['Official Steam news — Major Update #2 release notes', 'https://store.steampowered.com/news/app/3276050/view/655999718150635719'],
    ['Official Steam news — later patches', 'https://steamcommunity.com/app/3276050/allnews'],
    ['Official Steam store — Early Access state and development direction', 'https://store.steampowered.com/app/3276050/SpaceCraft/'],
    ['Official Steam news — Community Update #2 release', 'https://store.steampowered.com/news/app/3276050/view/690899569819517295'],
  ],
  related: [
    ['SpaceCraft guide hub', '/games/spacecraft'],
    ['Beginner guide', '/games/spacecraft/beginner-guide'],
    ['Is SpaceCraft worth it?', '/games/spacecraft/is-it-worth-it'],
    ['Ship building guide', '/games/spacecraft/ship-building'],
  ],
};

export const metadata = playerMetadata(guide, path);

export default function SpaceCraftRoadmapPage() {
  return <PlayerGuide guide={guide} path={path} />;
}

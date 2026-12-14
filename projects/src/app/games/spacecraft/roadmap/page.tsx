import { PlayerGuide, playerMetadata, type PlayerGuideData } from '@/components/player-guide';

const path = '/games/spacecraft/roadmap';

const guide: PlayerGuideData = {
  game: 'SpaceCraft',
  hub: '/games/spacecraft',
  title: 'SpaceCraft Roadmap: Major Update 2 and What Comes Next',
  description: 'The verified SpaceCraft roadmap, including the December 15 Major Update 2, Motherships, Season 2, ship trading, progression and Early Access plans.',
  h1: 'SpaceCraft Roadmap and Update Timeline',
  category: 'Roadmap',
  answer: 'The next confirmed SpaceCraft milestone is Major Update #2 on December 15, 2026. It is announced to add Motherships, Season 2, ship requests and trading, level 7 progression, direct exchange, Chat V2, base-energy priorities, and performance work. It was not yet live when this page was checked on December 14.',
  checked: '2026-12-14',
  facts: [
    ['Next milestone', 'Major Update #2'],
    ['Announced date', 'December 15, 2026'],
    ['Current phase', 'Steam Early Access'],
  ],
  table: {
    title: 'Confirmed update timeline',
    intro: 'The roadmap is assembled from the Steam store and developer news. Announced content is kept separate from released content so players can decide whether to return now or wait.',
    headers: ['Milestone', 'Verified status', 'Player decision'],
    rows: [
      ['Early Access launch', 'Released June 11, 2026', 'The core exploration, mining, crafting, automation, economy, ships, bases, and corporations are playable.'],
      ['Community Update #2', 'Released November 18, 2026', 'Return now for automated farming, collaborative building, base relocation, Hoverbike, racing, and the Galaxy Map overhaul.'],
      ['Major Update #2', 'Announced for December 15, 2026', 'Wait for the live patch before planning around Motherships, Season 2, ship requests, or level 7 systems.'],
      ['Later Early Access work', 'Direction confirmed; dates not promised', 'Expect more content, features, polish, balance, and bug fixes. Do not assume a firm 1.0 date.'],
      ['Version 1.0', 'No fixed release date', 'Buy for the current game, not for an unofficial launch countdown. The store estimate is not a guarantee.'],
    ],
    storeLinks: [
      'https://store.steampowered.com/app/3276050/SpaceCraft/',
      'https://store.steampowered.com/news/app/3276050/view/690899569819517295',
      'https://steamcommunity.com/app/3276050/allnews',
      'https://store.steampowered.com/app/3276050/SpaceCraft/',
      'https://store.steampowered.com/app/3276050/SpaceCraft/',
    ],
  },
  sections: [
    {
      title: 'What Major Update #2 is announced to add',
      body: 'The December 10 developer announcement is unusually specific, but every item below remains announced rather than live until the patch can be verified on December 15.',
      points: [
        'Personal and Corporation Motherships, unlocked with a permit after reaching level 6 in Tech, Exploration, and Science.',
        'Season 2 rewards and medals when Season 1 ends on December 15.',
        'Ship requests, weekly procedural blueprint requests, and a Ship Trade Nexus for ships and blueprints.',
        'Level 7 Technology and Exploration systems, including remote base management and route-chaining ship equipment.',
        'Player direct exchange, Chat V2, base-energy priorities, performance improvements, and additional progression changes.',
      ],
    },
    {
      title: 'Should you return now or wait?',
      body: 'Return now if Community Update #2 already solves the activity you wanted, such as automated farming, base relocation, Hoverbike travel, racing, or map resource finding. Wait until the December 15 patch is confirmed live if your decision depends on Motherships, Season 2, ship trading, or level 7 progression.',
      points: [
        'Existing player with a corporation: prepare level 6 Tech, Exploration, and Science, but do not claim a Mothership permit before the patch is live.',
        'Solo builder: Community Update #2 is already usable; evaluate the current game on that released feature set.',
        'Performance-sensitive player: wait for post-update player reports because the developer describes optimization as ongoing work, not a finished guarantee.',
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
      answer: 'The developer announced Major Update #2 for December 15, 2026. It was still upcoming when this page was checked on December 14.',
    },
    {
      question: 'Are Motherships in SpaceCraft now?',
      answer: 'Not at the December 14 check. Motherships are announced for Major Update #2, so verify the live patch before building plans around them.',
    },
    {
      question: 'When does SpaceCraft Season 2 start?',
      answer: 'The announcement says Season 1 ends and Season 2 begins on December 15, 2026.',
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
    ['Official Steam news — SpaceCraft Major Update #2 announcement', 'https://steamcommunity.com/app/3276050/allnews'],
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

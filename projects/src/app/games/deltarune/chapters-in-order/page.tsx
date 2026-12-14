import { PlayerGuide, playerMetadata, type PlayerGuideData } from '@/components/player-guide';

const path = '/games/deltarune/chapters-in-order';

const guide: PlayerGuideData = {
  game: 'DELTARUNE',
  hub: '/games/deltarune',
  title: 'DELTARUNE Chapters in Order: What to Play First (2026)',
  description: 'Play DELTARUNE Chapters 1–5 in order, see what is available now, understand the free demo and full game, and move your save safely.',
  h1: 'DELTARUNE Chapters in Order',
  category: 'Chapter order',
  answer: 'For a first playthrough, play Chapters 1, 2, 3, 4, then 5. Chapters 1–5 are playable now. The Chapter 1&2 demo is free, the full game includes the later chapters, and future chapters are planned as free updates. You may start any chapter, but doing so skips story context.',
  checked: '2026-12-14',
  facts: [
    ['Playable now', 'Chapters 1–5'],
    ['Free starting point', 'Chapter 1&2 demo'],
    ['Best first run', 'Play in number order'],
  ],
  table: {
    title: 'Chapter order and starting decision',
    intro: 'This table separates what you can play now from what is still only planned. It also tells a new or returning player where to start without spoiling chapter events.',
    headers: ['Chapter', 'Availability', 'What the player should do'],
    rows: [
      ['Chapter 1', 'Playable in the free demo and full game', 'Start here on a first run. It establishes the characters, rules, and save history.'],
      ['Chapter 2', 'Playable in the free demo and full game', 'Continue after Chapter 1. Finishing it leaves the cleanest handoff into the paid chapters.'],
      ['Chapter 3', 'Playable in the full game', 'Import or continue your Chapter 1&2 save when possible; otherwise the game lets you start here.'],
      ['Chapter 4', 'Playable in the full game', 'Play after Chapter 3 to preserve the intended story sequence.'],
      ['Chapter 5', 'Playable in the full game', 'Play after Chapter 4. This is the latest completed chapter as of this check.'],
      ['Later chapters', 'Planned, not completed', 'Do not treat fan release dates as confirmed. Watch the official site or newsletter for an announcement.'],
    ],
  },
  sections: [
    {
      title: 'Can you start with Chapter 3, 4, or 5?',
      body: 'Yes. The official FAQ says every chapter can be selected from the start, so a missing old save does not block the later chapters. That permission is a recovery option, not the best first-play order.',
      points: [
        'Start later only if you already know the earlier story or are recovering from a lost save.',
        'A chapter-start save uses a prepared state, so it is not identical to carrying your own choices and recruits forward.',
        'For a first run, the official recommendation is still to play the chapters in order.',
      ],
    },
    {
      title: 'How the free demo and full game fit together',
      body: 'The current demo contains Chapters 1 and 2. On PC and Mac, compatible demo progress should work in the full game automatically. On supported consoles, the full game checks for demo data on first startup and offers an import when the data is on the same console and user account.',
      points: [
        'Keep the demo save installed until the full game confirms the import.',
        'Use the same console user account that created the demo save.',
        'If you decline a console import and then create full-game save data, the official FAQ warns that showing the prompt again can require deleting the new full-game save. Back up and proceed carefully.',
      ],
    },
    {
      title: 'What carries between chapters?',
      body: 'DELTARUNE is designed so the story can continue across chapter saves, but the game also provides fallback starting states. Carrying your own save is most useful for continuity, remembered choices, recruits, and inventory history; it is not required merely to open the next chapter.',
      points: [
        'Continue from the completed prior chapter when the option is available.',
        'Keep a separate save before replaying a chapter or testing an alternate route.',
        'Do not delete the only working save while troubleshooting an import.',
      ],
    },
    {
      title: 'How many chapters are confirmed?',
      body: 'Five chapters are playable as of December 14, 2026. The developer says more chapters are planned and Chapter 6 is in development, but has not completed it. This page therefore labels later chapters as planned instead of publishing an unofficial total or release day as fact.',
      points: [
        'Chapter 5 is not the end of the project.',
        'Future chapters are stated to be free updates once ready.',
        'Recheck official news before relying on a fan countdown or store rumor.',
      ],
    },
  ],
  faqs: [
    {
      question: 'What order should I play DELTARUNE chapters?',
      answer: 'Play Chapters 1, 2, 3, 4, and 5 in number order on your first playthrough.',
    },
    {
      question: 'Can I play DELTARUNE Chapter 5 first?',
      answer: 'Yes. The game allows you to start any chapter, but the official FAQ recommends playing in order the first time because Chapter 5 assumes earlier story context.',
    },
    {
      question: 'Are DELTARUNE Chapters 1 and 2 still free?',
      answer: 'Yes. Chapters 1 and 2 make up the current free demo. The full game is needed for the later playable chapters.',
    },
    {
      question: 'Does my DELTARUNE demo save transfer?',
      answer: 'On PC and Mac it should work automatically. On supported consoles, the full game checks for demo data on first startup and offers an import when the save is on the same console and user account.',
    },
    {
      question: 'Is DELTARUNE finished after Chapter 5?',
      answer: 'No. The official FAQ says more chapters are planned and that Chapter 6 is in development, but it is not completed.',
    },
  ],
  sources: [
    ['Official DELTARUNE FAQ — chapter access, save import, price and future updates', 'https://deltarune.com/help/'],
    ['Official DELTARUNE site — Chapters 1–5 available now', 'https://deltarune.com/'],
    ['Official gameplay reminder — chapter-start save behavior', 'https://deltarune.com/cheatsheet/'],
  ],
  related: [
    ['DELTARUNE guide hub', '/games/deltarune'],
    ['Beginner guide', '/games/deltarune/beginner-guide'],
    ['Chapter 5 walkthrough and secrets', '/games/deltarune/chapter-5-walkthrough-secrets'],
  ],
};

export const metadata = playerMetadata(guide, path);

export default function DeltaruneChaptersInOrderPage() {
  return <PlayerGuide guide={guide} path={path} />;
}

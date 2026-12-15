import { PlayerGuide, playerMetadata, type PlayerGuideData } from '@/components/player-guide';

const path = '/games/zero-parades/achievements-trophy-guide';

const guide: PlayerGuideData = {
  game: 'ZERO PARADES: Director\'s Cut',
  hub: '/games/zero-parades',
  title: 'ZERO PARADES Achievement and Trophy Guide: 61-Item Route',
  description: 'Plan a spoiler-light ZERO PARADES 100% run with the verified 61-achievement total, save checkpoints, missable categories, route conflicts, and cleanup order.',
  h1: 'ZERO PARADES Achievement and Trophy Guide',
  category: 'Achievements',
  answer: 'Steam currently lists 61 achievements for ZERO PARADES: Director\'s Cut: 13 are visible before unlock and 48 are hidden. The safest completion plan is a normal first run, then cleanup from named saves before recruitment choices and the final operation. Do not trust a one-playthrough claim unless it explains the conflicting routes.',
  checked: '2026-12-15',
  facts: [
    ['Steam total', '61 achievements'],
    ['Visible before unlock', '13'],
    ['Best safety net', 'Named manual saves'],
  ],
  table: {
    title: 'Spoiler-light completion route',
    intro: 'This route groups the list by player task instead of copying 61 unlock descriptions. It tells you when to save, what to finish, and when a choice can close another route.',
    headers: ['Checkpoint', 'What to finish', 'Why it matters'],
    rows: [
      ['Start of the run', 'Make a clean manual save, learn Conditioning, and keep a second rotating save.', 'System achievements begin early, while a clean save protects you from a failed check or misunderstood route.'],
      ['Open exploration', 'Visit every district, inspect side activities, track consumables, shrines, thoughts, tools, and collectible sets.', 'The visible list confirms exploration, ideology, skill, and consumable achievements; cleanup is faster when you track them as you go.'],
      ['Recruitment phase', 'Create a named save before committing to mutually exclusive allies or resolving their final recruitment choices.', 'Community route maps show at least one recruitment conflict, so a single overwritten save can force a long replay.'],
      ['Before the final call', 'Finish side stories, recruit the crew you want, and create a permanent pre-operation save.', 'The operation call is the practical point of no return for cleanup and ending branches.'],
      ['Ending cleanup', 'Reload the pre-operation save and change one major route variable at a time.', 'Changing one variable per branch makes the missing unlock diagnosable and avoids replaying the whole game.'],
      ['Director\'s Cut cleanup', 'Recheck the live platform list after updating the game, then use an older compatible save only when the route still exists.', 'The Director\'s Cut adds content, but platform lists and patch behavior can differ; the live client is the final authority.'],
    ],
  },
  sections: [
    {
      title: 'A practical 100% roadmap',
      body: 'Treat the 61 achievements as six work queues: story progress, exploration, Conditioning and skills, recruitment, outcome branches, and Director\'s Cut cleanup. The official Steam page verifies the count and the 13 public descriptions. Hidden requirements come from in-game unlocks and community testing, so keep them separate from official facts.',
      points: [
        'Run 1: play normally, open districts, learn the systems, and avoid reading hidden-story details.',
        'Cleanup: use your midgame saves for collectibles, consumables, shrines, thoughts, and recruitment.',
        'Branches: use the pre-operation save for mutually exclusive allies and outcome changes.',
        'Patch check: compare your live achievement list after every major update before chasing an old checklist.',
      ],
    },
    {
      title: 'Save checkpoints that prevent a full replay',
      body: 'Use descriptive save names rather than relying on autosave. A useful name records the story phase and the choice you have not made yet. Keep the pre-operation file untouched and branch from copies.',
      points: [
        'EARLY-SYSTEMS: before spending scarce resources or committing to an ideology.',
        'RECRUITMENT: before the choice that decides which conflicting ally route continues.',
        'PRE-OPERATION: before making the call that begins the final assignment.',
        'DIRECTORS-CUT: before entering added content on an older campaign save.',
      ],
    },
    {
      title: 'What is actually missable?',
      body: 'Story unlocks are the least risky. The failure points are optional exploration, a consumable or collectible left behind, mutually exclusive recruitment, and branch outcomes. Some hidden achievements also depend on unusual failure states; use the in-game description after reveal and keep a save before testing them.',
      points: [
        'Track all six collectible cups from the first hours instead of trying to remember them at the end.',
        'Do not assume every ally can be recruited in the same branch.',
        'Finish optional errands before the final operation call.',
        'When an unlock does not trigger, test one requirement at a time from a named save.',
      ],
    },
    {
      title: 'Steam achievements versus console trophies',
      body: 'The verified baseline on this page is the live Steam list. Console trophy and achievement menus may use the same underlying goals, but names, points, platinum handling, and patch timing are platform data. Check the list on the platform you are actually completing.',
      points: [
        'Do not infer a PlayStation platinum from the Steam page.',
        'Do not expect cross-platform auto-unlocks without an explicit platform notice.',
        'If your platform shows a different count, follow the live client rather than an older article.',
      ],
    },
    {
      title: 'How this guide avoids false completion claims',
      body: 'Public lists disagree most often when a patch adds content or when hidden goals are exposed out of order. This guide uses the official live count for the baseline, then uses community route evidence only for planning conflicts and checkpoints.',
      points: [
        'Official count and visible descriptions: Steam achievement page.',
        'Route and missable evidence: the current community 100% guide, cross-checked against other live lists.',
        'No claim that every achievement is possible in one uninterrupted playthrough.',
      ],
    },
  ],
  faqs: [
    {
      question: 'How many achievements are in ZERO PARADES: Director\'s Cut?',
      answer: 'Steam lists 61 achievements. Thirteen are visible before unlock and 48 are hidden at the December 15, 2026 check.',
    },
    {
      question: 'Can you get every ZERO PARADES achievement in one playthrough?',
      answer: 'Do not plan on one uninterrupted route. Recruitment and outcome branches can conflict, so keep named saves before those decisions and before the final operation.',
    },
    {
      question: 'What is the most important save for achievement cleanup?',
      answer: 'Keep a permanent manual save immediately before the call that starts the final operation. Use copies of that save for ending and route cleanup.',
    },
    {
      question: 'Are any ZERO PARADES achievements missable?',
      answer: 'Yes. Optional exploration, collectible and consumable tracking, recruitment choices, and outcome branches can be missed or closed by progression.',
    },
    {
      question: 'Does this Steam achievement count guarantee the same PS5 trophy list?',
      answer: 'No. The Steam page verifies the Steam total. Check the live PS5 trophy menu for its names, values, platinum status, and current patch state.',
    },
  ],
  sources: [
    ['Official Steam achievements — current count and visible descriptions', 'https://steamcommunity.com/achievements/2863680'],
    ['Official Steam store — current Director\'s Cut version and updates', 'https://store.steampowered.com/app/2863680/ZERO_PARADES/'],
    ['Steam Community 100% guide — route conflicts and missable planning', 'https://steamcommunity.com/sharedfiles/filedetails/?id=3747045361'],
    ['TrueSteamAchievements — independent live-list cross-check', 'https://truesteamachievements.com/game/ZERO-PARADES/achievements'],
  ],
  related: [
    ['ZERO PARADES guide hub', '/games/zero-parades'],
    ['Walkthrough', '/games/zero-parades/walkthrough'],
    ['Best build guide', '/games/zero-parades/best-build'],
    ['Game length', '/games/zero-parades/length'],
  ],
};

export const metadata = playerMetadata(guide, path);

export default function ZeroParadesAchievementsPage() {
  return <PlayerGuide guide={guide} path={path} />;
}

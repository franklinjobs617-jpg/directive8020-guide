import { PlayerGuide, playerMetadata, type PlayerGuideData } from '@/components/player-guide';

const path = '/games/zero-parades/pass-time';

const guide: PlayerGuideData = {
  game: 'ZERO PARADES: Director\'s Cut',
  hub: '/games/zero-parades',
  title: 'How to Pass Time in ZERO PARADES: Sleep, Wait and Work',
  description: 'Pass time in ZERO PARADES with the yellow tree, sleep, side jobs, magazines and conversations. Compare time moved, costs, and what to do when sleep is locked.',
  h1: 'How to Pass Time in ZERO PARADES',
  category: 'Time Guide',
  answer: 'For a precise, repeatable wait, use the large yellow tree in Party Alley: community testing on the current Director\'s Cut reports that each interaction advances about 10 minutes. For a long jump, sleep at FOTO 24 when the bed is available or take a side job. If sleep is locked, skim magazines, finish conversations, or use the tree until the time or opening hour you need.',
  checked: '2026-12-16',
  facts: [
    ['Best precise wait', 'Yellow tree in Party Alley'],
    ['Best long jump', 'Sleep or a side job'],
    ['Walking alone', 'Does not advance the clock'],
  ],
  table: {
    title: 'Ways to advance the clock',
    intro: 'Choose a method by the size of the gap and the cost you can accept. Save first when a quest or appointment may change. Times below are current player-tested values, not guarantees for every patch or story state.',
    headers: ['Method', 'How to use it', 'Time and trade-off'],
    rows: [
      ['Yellow tree', 'Interact with the large yellow tree in Party Alley and choose to wait.', 'About 10 minutes per interaction; repeatable and no reported pressure cost. Best for exact opening times.'],
      ['Sleep at FOTO 24', 'Use Hershel\'s bed when the game allows another sleep.', 'Large time jump and pressure recovery. The bed can be unavailable soon after sleeping.'],
      ['Side jobs', 'Work for the bartender, Boatman, or janitor when that shift is available.', 'Roughly four hours in player reports and earns Sol, but can raise Fatigue, Anxiety, or Delirium.'],
      ['Magazine stand', 'Choose to skim a magazine; repeat when the dialogue option remains available.', 'About 10-15 minutes per selection in current community testing. Useful when the tree is inconvenient.'],
      ['Books and conversations', 'Read available material or finish dialogue branches you have not exhausted.', 'Moves smaller blocks of time while also revealing context or earning progress.'],
      ['Payphone dolphin', 'Use the dolphin interaction on a payphone when available.', 'Player reports describe a longer once-per-day jump and Anxiety relief; treat the live prompt as authoritative.'],
    ],
  },
  sections: [
    {
      title: 'The shortest reliable route to the yellow tree',
      body: 'Open the map and travel to Party Alley. Look for the large yellow tree near the aero-tram area. Interact with it and choose the wait option. Repeat until the clock reaches the opening hour or appointment window you need.',
      points: [
        'Check the clock after the first interaction so you know the current build accepted the wait.',
        'Use the map\'s displayed opening hours before spending a full day.',
        'Stop at the target hour; waiting longer is unnecessary and may change who is available.',
      ],
    },
    {
      title: 'What to do when you cannot sleep',
      body: 'The bed is not a universal skip button. When Hershel has slept recently or the prompt is unavailable, switch to a repeatable small action instead of walking across the map. The yellow tree and magazine skim are the clearest recovery routes.',
      points: [
        'Need less than an hour: use the tree or magazine stand.',
        'Need several hours and can absorb pressure: take an available shift.',
        'Need pressure recovery: wait until the bed becomes available rather than stacking stressful jobs.',
        'If an interaction is missing, leave the area, verify the correct location and story state, then reload your manual save if necessary.',
      ],
    },
    {
      title: 'Check schedules before you wait',
      body: 'Time matters because people, clinics, bars, and task states use schedules. An official May patch added opening times to scheduled locations in the Map menu. Read that time first, then use the smallest skip that reaches it.',
      points: [
        'Do not assume every location opens in the morning; some Portofiro venues run at night.',
        'A side job can overshoot a narrow appointment window, while the tree gives fine control.',
        'Create a named save before waiting through a quest-sensitive period.',
      ],
    },
    {
      title: 'Pressure is the real cost of a long wait',
      body: 'Passing time at the tree is low-risk, but working and some interactions can raise Fatigue, Anxiety, or Delirium. A filled pressure meter can damage a run, so compare the clock gain with Hershel\'s current state before choosing a four-hour shift.',
      points: [
        'Use a free small wait when you only need a shop to open.',
        'Use work when you also need Sol and have room on the pressure meters.',
        'Use sleep when both the clock and pressure recovery matter.',
      ],
    },
    {
      title: 'Failure recovery checklist',
      body: 'If time is not moving, confirm that you completed an action rather than only moving Hershel. If the target NPC still does not appear, check the map schedule, finish the relevant journal step, and reload the save made before the wait.',
      points: [
        'Walking between points does not move the clock by itself.',
        'Some prompts depend on time, story state, or whether a daily interaction was already used.',
        'Use the current on-screen clock and prompt result over an older guide value after a patch.',
      ],
    },
  ],
  faqs: [
    {
      question: 'How do you pass time in ZERO PARADES?',
      answer: 'Use the yellow tree in Party Alley for short repeatable waits, sleep at FOTO 24 for a long jump and pressure recovery, or take a side job for a multi-hour jump that can raise pressure.',
    },
    {
      question: 'Why can\'t I sleep in ZERO PARADES?',
      answer: 'Hershel cannot always sleep again immediately. Use the yellow tree, skim magazines, finish conversations, or work a shift until the bed becomes available.',
    },
    {
      question: 'Where is the yellow tree in ZERO PARADES?',
      answer: 'It is in Party Alley near the aero-tram area. Interact with the large yellow tree and choose the wait option.',
    },
    {
      question: 'Does walking around advance time?',
      answer: 'No. Current player testing shows that the clock advances through actions and conversations, not movement alone.',
    },
    {
      question: 'What is the safest way to wait for a shop to open?',
      answer: 'Check the opening time on the map, save, then use the yellow tree in short steps so you do not overshoot the schedule.',
    },
  ],
  sources: [
    ['Official ZERO PARADES news — current patches and scheduled-location map changes', 'https://steamcommunity.com/app/2863680/allnews/'],
    ['Official Steam store — current Director\'s Cut features and pressure systems', 'https://store.steampowered.com/app/2863680/ZERO_PARADES/'],
    ['Steam discussion — community-tested waiting methods and current increments', 'https://steamcommunity.com/app/2863680/discussions/0/837251589453446181/'],
    ['Steam discussion — repeatable magazine method', 'https://steamcommunity.com/app/2863680/discussions/0/565911090118083564/'],
    ['How to Video Game — independent method and schedule cross-check', 'https://howtovideogame.com/zero-parades-pass-time/'],
  ],
  related: [
    ['ZERO PARADES guide hub', '/games/zero-parades'],
    ['Game length and time limits', '/games/zero-parades/length'],
    ['Walkthrough', '/games/zero-parades/walkthrough'],
    ['Beginner guide', '/games/zero-parades/beginner-guide'],
  ],
};

export const metadata = playerMetadata(guide, path);

export default function ZeroParadesPassTimePage() {
  return <PlayerGuide guide={guide} path={path} />;
}

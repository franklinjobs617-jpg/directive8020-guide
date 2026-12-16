import { PlayerGuide, playerMetadata, type PlayerGuideData } from '@/components/player-guide';

const path = '/games/zero-parades/character-creation';

const guide: PlayerGuideData = {
  game: 'ZERO PARADES: Director\'s Cut',
  hub: '/games/zero-parades',
  title: 'ZERO PARADES Character Creation: Presets or Custom Build',
  description: 'Choose a ZERO PARADES starting archetype or make a custom build. Compare Kinetic, Charismatic and Analytical starts, then place bonus skill points safely.',
  h1: 'ZERO PARADES Character Creation Guide',
  category: 'Character Creation',
  answer: 'Choose Kinetic if you want Action-led physical solutions, Charismatic for Relation-led dialogue and manipulation, or Analytical for Intellect-led investigation. Pick Custom only when you already know which faculty and individual skills you want to prioritize. Character creation defines Hershel\'s starting strengths; it does not change the protagonist or create a different avatar.',
  checked: '2026-12-16',
  facts: [
    ['Preset choices', 'Kinetic, Charismatic, Analytical'],
    ['Custom choice', 'Build your own faculty spread'],
    ['Skill structure', '15 skills across 3 faculties'],
  ],
  table: {
    title: 'Starting archetypes compared',
    intro: 'The official feature reveal confirms three preset archetypes plus a custom option. The labels below describe the player task each start supports; the live creation screen remains the authority for exact point values after a patch.',
    headers: ['Choice', 'Pick it when', 'Main trade-off'],
    rows: [
      ['Kinetic', 'You want Action checks, physical intervention, fast reactions, and direct field solutions.', 'Relation and Intellect options will be less reliable at the start.'],
      ['Charismatic', 'You want Relation checks, cover stories, persuasion, reading people, and social control.', 'Physical or technical routes may require more early investment.'],
      ['Analytical', 'You want Intellect checks, investigation, records, machines, and clue-heavy play.', 'Direct confrontation and social improvisation begin with less support.'],
      ['Custom', 'You know the checks you want to specialize in and accept sharper weaknesses.', 'Poor allocation can make routine checks outside your specialty harder until you earn more points.'],
    ],
  },
  sections: [
    {
      title: 'Character creation in four decisions',
      body: 'ZERO PARADES creates a build for Hershel Wilk rather than a new protagonist. First choose a preset or Custom. Then inspect the three faculties, read every skill description, place the prompted bonus points, and confirm only after checking that each choice supports the same play style.',
      points: [
        'Action covers the physical and field-operative side of the build.',
        'Relation covers social perception, persuasion, identity, and interpersonal pressure.',
        'Intellect covers analysis, knowledge, systems, and investigative reasoning.',
        'The creation screen prompts an additional skill choice within each faculty; place those points where you want the game to speak up most often.',
      ],
    },
    {
      title: 'The safest first-run choice',
      body: 'Use a preset on a blind first playthrough. Presets give a readable strength and protect you from accidentally building a narrow custom character before you understand the check system. Analytical is the clearest fit for players who want to inspect and investigate; Charismatic is better for dialogue-led routes; Kinetic supports direct action.',
      points: [
        'Choose for the scenes you want to solve, not for the archetype name you like.',
        'Read the lower faculties too; every run still encounters physical, social, and intellectual checks.',
        'Failure is part of the narrative design, so no preset removes every weak route.',
      ],
    },
    {
      title: 'How to make a custom build without trapping the run',
      body: 'Custom is useful when you want a specific faculty combination or an unusual specialist. Keep a functional floor outside the main faculty, then concentrate the remaining points on a coherent task: physical infiltration, social manipulation, or investigation.',
      points: [
        'Do not spread every point evenly if you want a build with a clear strength.',
        'Do not strip a secondary faculty just to maximize one favorite check.',
        'Pair the bonus skill in each faculty with the same overall plan rather than three unrelated favorites.',
        'Take a screenshot of the final screen or write down the spread before confirming.',
      ],
    },
    {
      title: 'Character creation versus the best-build page',
      body: 'This page explains the opening screen and the preset-versus-custom decision. The best-build guide covers longer-term skill investment, Conditioning, and first-run strategy after creation. Use both pages only if you want an optimized route; creation alone is enough to start playing.',
      points: [
        'Creation question: which starting structure should I choose?',
        'Build question: which skills and Conditioning choices should I invest in next?',
        'If you already started, continue the run and spend future skill points deliberately rather than restarting for a small difference.',
      ],
    },
    {
      title: 'What to do if the build feels wrong',
      body: 'Do not assume a weak early roll means the character is broken. Check whether the roll used a low faculty, whether pressure or Conditioning changed the situation, and whether failure opened another route. There is no clearly documented full reset button for spent skill points, so keep a manual save before confirming a custom spread.',
      points: [
        'Reload the pre-confirmation save if you immediately chose the wrong preset or point.',
        'Use new skill points to strengthen a repeated weak area during the run.',
        'Change Conditioning separately; it is not the same as rebuilding the creation screen.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Does ZERO PARADES have character creation?',
      answer: 'Yes. You choose one of three preset character archetypes or create a custom starting build for Hershel Wilk.',
    },
    {
      question: 'Can you create a different protagonist in ZERO PARADES?',
      answer: 'No. You play Hershel Wilk. Character creation changes the starting skill and faculty build, not the protagonist\'s identity or appearance.',
    },
    {
      question: 'Which ZERO PARADES archetype is best for beginners?',
      answer: 'Choose the preset that matches how you want to solve scenes: Analytical for investigation, Charismatic for dialogue, or Kinetic for direct physical action. A preset is safer than Custom on a blind first run.',
    },
    {
      question: 'How many skills are in ZERO PARADES?',
      answer: 'The official feature materials describe 15 skills divided among Action, Relation, and Intellect.',
    },
    {
      question: 'Can you respec after character creation?',
      answer: 'The current public documentation does not establish a full character-creation reset for spent skill points. Keep a save before confirming Custom and treat later skill points and Conditioning as separate progression tools.',
    },
  ],
  sources: [
    ['Official feature trailer post — three presets, custom build, and 15 skills', 'https://steamcommunity.com/games/2863680/announcements/detail/701015907648930726'],
    ['Official Steam store — current Director\'s Cut systems and protagonist', 'https://store.steampowered.com/app/2863680/ZERO_PARADES/'],
    ['PlayStation Blog — official skill, Exertion, and Conditioning explanation', 'https://blog.playstation.com/2025/03/19/zero-parades-for-dead-spies-first-gameplay-of-the-mind-bending-spy-rpg-out-2026-on-ps5/'],
    ['ZERO PARADES Wiki — creation flow and current faculty allocation cross-check', 'https://zeroparades.fandom.com/wiki/Skills'],
    ['RPG Site — independent feature reveal cross-check', 'https://www.rpgsite.net/news/20325-zaum-shares-features-gameplay-trailer-for-zero-parades'],
  ],
  related: [
    ['ZERO PARADES guide hub', '/games/zero-parades'],
    ['Best build guide', '/games/zero-parades/best-build'],
    ['Beginner guide', '/games/zero-parades/beginner-guide'],
    ['Walkthrough', '/games/zero-parades/walkthrough'],
  ],
};

export const metadata = playerMetadata(guide, path);

export default function ZeroParadesCharacterCreationPage() {
  return <PlayerGuide guide={guide} path={path} />;
}

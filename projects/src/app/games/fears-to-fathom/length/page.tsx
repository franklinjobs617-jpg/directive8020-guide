import Link from 'next/link';
import { Breadcrumb } from '@/components/breadcrumb';
import { FAQSection } from '@/components/faq-section';
import { createFearsToFathomMetadata, fearsToFathomImages, fearsToFathomSteamUrl } from '@/lib/fears-to-fathom';
import { SessionPlanner } from './session-planner';

const title = 'How Long Is Fears to Fathom Scratch Creek? Co-op Time Planner';
const description = 'Plan 2.5–3 hours for a first Scratch Creek co-op run or 4+ hours for all achievements. Enter your start time to estimate when you and a friend will finish.';
const canonical = '/games/fears-to-fathom/length';

export const metadata = createFearsToFathomMetadata({ title, description, canonical, image: fearsToFathomImages.driving });

const plans = [
  { time: '2½–3 hours', goal: 'Main story', advice: 'If one of you has to leave at 11 PM, aim to be in the game by 8 PM. Meet earlier to sort out invites and audio.' },
  { time: '3–4 hours', goal: 'Exploration', advice: 'Give yourselves an extra hour if you like checking messages and exploring every stop on the drive.' },
  { time: '4+ hours', goal: '100% completion', advice: 'This is the total budget, including your first run. Decide before you start whether both of you want to replay sections for missed achievements.' },
];

const faqs = [
  {
    question: 'Can we finish Scratch Creek in two hours?',
    answer: 'Possibly, especially on a replay. Some players report a two-hour estimate in the game, but a first-time pair can spend much longer working out a single puzzle. If two hours is a hard limit, pick a longer evening.',
  },
  {
    question: 'Can we quit now and resume tomorrow?',
    answer: 'Players describe retrying checkpoints during a session. We could not verify that closing the game and forming a new lobby restores the same spot. If you need to finish together, plan for one sitting.',
  },
  {
    question: 'How much time should we allow per chapter?',
    answer: 'The time shown during the story is part of the narrative. It won’t tell you how many minutes are left. A pair that gets through a puzzle immediately can finish well ahead of a pair that needs several tries.',
  },
  {
    question: 'Can I start alone while I wait for my friend?',
    answer: 'Scratch Creek requires two players online. You can invite a friend or use duo matchmaking. If you want to play the story together, start the clock once both of you are in the game.',
  },
];

const linkStyle = 'font-medium text-foreground underline decoration-slate-400 underline-offset-4 hover:decoration-pink-600';

export default function FearsToFathomLengthPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-6 text-foreground sm:px-6 sm:py-8">
      <Breadcrumb items={[
        { label: 'Games', href: '/games' },
        { label: 'Scratch Creek', href: '/games/fears-to-fathom' },
        { label: 'Length', href: canonical },
      ]} />
      <h1 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">How Long Is Fears to Fathom Scratch Creek?</h1>
      <p className="mt-4 text-lg leading-7 text-charcoal-plum">
        Allow <strong className="text-foreground">2.5 to 3 hours</strong> for your first online co-op playthrough.
        If you and a friend start at 8 PM, plan to finish around 10:30 to 11 PM.
        For all 10 Steam achievements, set aside <strong className="text-foreground">4 hours or more</strong> in total.
      </p>
      <SessionPlanner />

      <section className="mt-9" aria-labelledby="time-budgets">
        <h2 id="time-budgets" className="text-2xl font-bold tracking-tight">How much time should you set aside?</h2>
        <dl className="mt-4 divide-y divide-border border-y border-border">
          {plans.map(({ time, goal, advice }) => (
            <div key={goal} className="grid gap-2 py-4 sm:grid-cols-[10rem_1fr] sm:gap-5">
              <dt className="font-semibold">{goal}<span className="ml-2 text-sm font-medium text-charcoal-plum sm:ml-0 sm:mt-1 sm:block">{time}</span></dt>
              <dd className="leading-7 text-charcoal-plum">{advice}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-9" aria-labelledby="completion">
        <h2 id="completion" className="text-2xl font-bold tracking-tight">What adds time after the story?</h2>
        <p className="mt-3 leading-7 text-charcoal-plum">
          Steam awards <strong>Survivor</strong> for finishing the episode. <strong>Holy Cow</strong> is a separate
          achievement for reaching 100,000,000 in Cow Clicker. If one player has to leave soon, skip the minigame
          and keep the story moving. Four of the ten achievements are hidden, so save the{' '}
          <a className={linkStyle} href="https://steamcommunity.com/achievements/4121170">Steam achievement list</a> for later if you want to avoid spoilers.
        </p>
      </section>

      <FAQSection faqs={faqs} />

      <aside className="mt-8 rounded-xl bg-mist p-5" aria-label="More Scratch Creek guides">
        <h2 className="font-bold">More Scratch Creek guides</h2>
        <p className="mt-2 text-sm leading-6">
          Before you play, check the <Link href="/games/fears-to-fathom/co-op-guide" className={linkStyle}>co-op setup guide</Link> or compare{' '}
          <Link href="/games/fears-to-fathom/marcus-vs-tessa" className={linkStyle}>Marcus vs Tessa</Link>.
        </p>
        <p className="mt-2 text-sm leading-6">
          Ready for spoilers? Open the <Link href="/games/fears-to-fathom/walkthrough" className={linkStyle}>full walkthrough</Link> or see{' '}
          <Link href="/games/fears-to-fathom/all-endings" className={linkStyle}>all endings</Link>.
        </p>
        <Link href="/games/fears-to-fathom" className={`mt-3 inline-block text-sm ${linkStyle}`}>Scratch Creek guide hub</Link>
      </aside>

      <footer className="mt-8 text-sm leading-6 text-charcoal-plum">
        <h2 className="text-base font-bold text-foreground">Where the estimates come from</h2>
        <p className="mt-2">
          <a href={fearsToFathomSteamUrl} className={linkStyle}>Rayll Studios on Steam</a> confirms two-player online co-op.
          For timing, we compared <a href="https://steamcommunity.com/app/4121170/discussions/0/572666489558199478/" className={linkStyle}>players’ first runs</a> with{' '}
          <a href="https://horrorgamestoplay.com/games/fears-to-fathom-scratch-creek" className={linkStyle}>Horror Games to Play’s summary of HowLongToBeat</a> and{' '}
          <a href="https://nerdschalk.com/how-long-is-fears-to-fathom-scratch-creek/" className={linkStyle}>NerdsChalk’s playstyle breakdown</a>.
          One pair <a href="https://steamcommunity.com/app/4121170/discussions/0/572666489558103465/" className={linkStyle}>described a checkpoint retry</a>.
          The planner uses these community estimates and excludes setup time and breaks.
        </p>
        <p className="mt-2">Updated <time dateTime="2026-12-12">December 12, 2026</time>.</p>
      </footer>
    </article>
  );
}

import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumb } from '@/components/breadcrumb';
import { FAQSection } from '@/components/faq-section';
import { JsonLd, generateFAQSchema } from '@/components/json-ld';

const path = '/games/romestead/move-buildings';
const settlementPath = '/games/romestead/settlement-building-citizens';
const title = 'How to Move Buildings in Romestead | Rebuild Checklist';
const description = 'Move a Romestead production building by dismantling and rebuilding it. Check the new site, recover materials, and get the first batch running again.';
const canonical = 'https://enjoy4game.com' + path;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical },
  openGraph: { type: 'article', title, description, url: canonical, siteName: 'Enjoy4Game' },
};

const checklist = [
  'Confirm the new footprint fits inside town and leaves a clear walking route.',
  'Move stored goods and stage the materials needed to start the replacement.',
  'Note the current building tier, worker, and supply routes that depend on it.',
  'After removing the old building, check what came back before removing another.',
  'Reconnect the worker and supplies, then verify one finished batch at the new site.',
];

const faqs = [
  {
    question: 'Can you move a completed building directly in Romestead?',
    answer: 'The documented method for a completed production building is to remove it and rebuild at the new spot. The developer described this for the base game. Preview the new placement before dismantling the old building.',
  },
  {
    question: 'Do you get your building materials back?',
    answer: 'The 0.26.1 patch fixed missing refunds for decoration materials and earlier tiers of upgraded buildings. Check what your build actually returns before depending on those materials for your next move. Clear stored goods separately.',
  },
  {
    question: 'Can you move the whole town by moving the Town Core?',
    answer: 'The developer said the Town Core could be removed only after the town’s buildings were removed. For a long-distance move, plan a second settlement and keep the old one working while you transfer supplies.',
  },
  {
    question: 'What if you cannot fit or staff the new building?',
    answer: 'Keep the old site running while you clear another footprint or arrange a worker. If the old building is already gone, restore that service first at a spot you can build on before moving other buildings.',
  },
];

const linkStyle = 'font-semibold text-violet-800 underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4';

export default function MoveBuildingsPage() {
  return (
    <article className="mx-auto max-w-3xl px-5 py-7 text-slate-900 sm:px-8 sm:py-10">
      <Breadcrumb items={[{ label: 'Romestead', href: '/games/romestead' }, { label: 'Settlement building', href: settlementPath }, { label: 'Move buildings', href: path }]} />
      <JsonLd data={generateFAQSchema(faqs)} />
      <h1 className="mb-4 text-3xl font-bold tracking-tight text-midnight-ink sm:text-5xl">How to Move Buildings in Romestead</h1>
      <p className="text-base leading-7 sm:text-lg">
        To move a completed production building, dismantle it and rebuild at the new spot. Before you take down a working station, preview the replacement site and move stored goods to somewhere you can still reach.
      </p>
      <form className="mt-6 rounded-xl border border-violet-200 bg-violet-50 p-4 sm:p-6" autoComplete="off">
        <fieldset aria-describedby="checklist-help">
          <legend className="text-xl font-bold">One-building move checklist</legend>
          <p id="checklist-help" className="mt-2 text-sm leading-6 text-slate-700">Tick each check as you play. The checklist stays on this page and does not change your game.</p>
          <div className="mt-3 grid gap-2">
            {checklist.map((step) => (
              <label key={step} className="flex min-h-11 cursor-pointer items-start gap-3 rounded-md border border-violet-100 bg-white px-3 py-3 leading-6">
                <input type="checkbox" className="mt-1 size-4 shrink-0 accent-violet-700 focus-visible:outline-2 focus-visible:outline-offset-4" />
                <span>{step}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <button type="reset" className="mt-3 min-h-11 rounded-md border border-violet-300 bg-white px-4 font-semibold text-violet-950 focus-visible:outline-2 focus-visible:outline-offset-4">Reset checklist</button>
      </form>

      <section aria-labelledby="sequence-heading" className="mt-9">
        <h2 id="sequence-heading" className="text-2xl font-bold">Decide what to move first</h2>
        <dl className="mt-4 grid gap-4 sm:grid-cols-2">
          {[
            ['An isolated station', 'If nothing is waiting on its output, move this one first. A small move lets you check placement and returned materials before touching a production chain.'],
            ['Your only source of a material', 'Stock one batch of its output somewhere safe before the move. If there is space and you have spare materials, get a replacement working first.'],
            ['A workshop used by several workers', 'Move one supplier or station at a time. After rebuilding, check that a worker can get supplies, make the item, and put it where the next station can find it.'],
            ['The entire settlement', 'Keep the first town intact while you scout and set up the new one. Move supplies and services in stages. Taking down the Town Core is a separate, larger job.'],
          ].map(([label, guidance]) => (
            <div key={label} className="rounded-lg border border-border p-4">
              <dt className="font-semibold">{label}</dt>
              <dd className="mt-1 leading-7">{guidance}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="example-heading" className="mt-9">
        <h2 id="example-heading" className="text-2xl font-bold">Example: moving a working Blacksmith</h2>
        <p className="mt-3 leading-7">Suppose you want the Blacksmith closer to storage. Check that the new footprint fits and stage fuel and a recipe’s inputs there. Put its finished goods in a separate store. After rebuilding, try one recipe you could make before the move. If it stalls, check the station tier, fuel, inputs, and worker before changing the route again.</p>
        <p className="mt-3 leading-7">If the returned materials are short, pause the move and compare what you collected against the replacement recipe. Restore the missing service before dismantling another station. For plans that add new buildings, use the <Link className={linkStyle} href={settlementPath}>settlement layout guide</Link>.</p>
      </section>

      <FAQSection faqs={faqs} />
      <section aria-labelledby="sources-heading" className="mt-9 border-t border-border pt-5">
        <h2 id="sources-heading" className="text-xl font-bold">Sources and version notes</h2>
        <p className="mt-3 leading-7">Checked <time dateTime="2027-01-01">January 1, 2027</time> for Steam Early Access. The checklist and the Blacksmith example are planning aids.</p>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li><a className={linkStyle} href="https://steamcommunity.com/app/1805320/discussions/0/833873889733963674/">Developer answers on moving buildings and the Town Core</a></li>
          <li><a className={linkStyle} href="https://steamdb.info/patchnotes/25041797/">Autumn Update 0.26.1 notes on material refunds</a></li>
          <li><a className={linkStyle} href="https://store.steampowered.com/news/app/1805320/view/687524885344290734">December developer update on the next major release</a></li>
        </ul>
      </section>
    </article>
  );
}

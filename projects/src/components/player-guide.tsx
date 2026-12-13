import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumb } from '@/components/breadcrumb';
import { FAQSection } from '@/components/faq-section';
import { JsonLd, generateFAQSchema } from '@/components/json-ld';

export interface PlayerGuideData {
  game: string;
  hub: string;
  title: string;
  description: string;
  h1: string;
  category: string;
  answer: string;
  checked: string;
  facts: [string, string][];
  table: {
    title: string;
    intro: string;
    headers: [string, string, string];
    rows: [string, string, string][];
    storeLinks?: string[];
  };
  sections: { title: string; body: string; points: string[] }[];
  faqs: { question: string; answer: string }[];
  sources: [string, string][];
  related: [string, string][];
}

export function playerMetadata(guide: PlayerGuideData, path: string): Metadata {
  const url = 'https://enjoy4game.com' + path;
  const { title, description } = guide;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: { type: 'article', title, description, url, siteName: 'Enjoy4Game' },
    twitter: { card: 'summary', title, description },
  };
}

const linkStyle = 'font-semibold text-violet-800 underline decoration-violet-300 underline-offset-4 hover:text-violet-950 focus-visible:outline-2 focus-visible:outline-offset-4';
const heading = 'text-2xl font-bold tracking-tight text-midnight-ink';

export function PlayerGuide({ guide, path }: { guide: PlayerGuideData; path: string }) {
  const { table } = guide;
  const checked = new Date(guide.checked).toLocaleDateString('en-US', {
    month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC',
  });
  return (
    <article className="mx-auto max-w-4xl px-5 py-7 text-foreground sm:px-8 sm:py-10">
      <Breadcrumb items={[{ label: guide.game, href: guide.hub }, { label: guide.category, href: path }]} />
      <JsonLd data={generateFAQSchema(guide.faqs)} />
      <header>
        <p className="mb-3 flex flex-wrap items-baseline gap-x-4 gap-y-1 text-xs text-slate-600">
          <span className="font-bold uppercase tracking-widest text-violet-800">{guide.category}</span>
          <span>Checked <time dateTime={guide.checked}>{checked}</time></span>
        </p>
        <h1 className="text-balance text-3xl font-bold leading-tight tracking-tight text-midnight-ink sm:text-5xl">{guide.h1}</h1>
        <p className="mt-5 text-base leading-7 text-slate-800 sm:text-lg sm:leading-8">{guide.answer}</p>
        <dl className="mt-6 grid gap-px overflow-hidden rounded-xl border border-violet-200 bg-violet-200 sm:grid-cols-3">
          {guide.facts.map(([key, value]) => (
            <div key={key} className="flex items-center justify-between gap-3 bg-violet-50 px-4 py-3 sm:block sm:py-5">
              <dt className="text-xs font-medium text-slate-700">{key}</dt>
              <dd className="text-right text-sm font-bold text-violet-950 sm:mt-1 sm:text-left sm:text-base">{value}</dd>
            </div>
          ))}
        </dl>
        <nav aria-label="On this page" className="mt-3 flex flex-wrap gap-x-6 text-sm">
          <a className={linkStyle + ' py-3'} href="#compare">Compare</a>
          <a className={linkStyle + ' py-3'} href="#faq-heading">Questions</a>
          <a className={linkStyle + ' py-3'} href="#sources">Sources</a>
        </nav>
      </header>
      <section id="compare" aria-labelledby="compare-heading" className="mt-6 scroll-mt-24">
        <h2 id="compare-heading" className={heading}>{table.title}</h2>
        <p className="mt-3 leading-7 text-slate-700">{table.intro}</p>
        <table aria-labelledby="compare-heading" className="mt-5 block w-full text-left text-sm leading-6 md:table">
          <thead className="hidden bg-midnight-ink text-white md:table-header-group">
            <tr>{table.headers.map(label => <th key={label} scope="col" className="px-4 py-3">{label}</th>)}</tr>
          </thead>
          <tbody className="block md:table-row-group">
            {table.rows.map(([name, ...cells], i) => (
              <tr key={name} className="mb-3 block rounded-lg border border-border bg-white align-top md:table-row md:even:bg-slate-50">
                <th scope="row" className="block rounded-t-lg bg-slate-100 px-4 py-3 text-base md:table-cell md:w-1/4 md:bg-transparent md:text-sm">
                  {table.storeLinks?.[i] ? <a className={linkStyle} href={table.storeLinks[i]}>{name}</a> : name}
                </th>
                {cells.map((cell, j) => (
                  <td key={table.headers[j + 1]} className="block px-4 py-3 md:table-cell md:first-of-type:w-1/4">
                    <span className="block text-xs font-semibold text-slate-600 md:hidden">{table.headers[j + 1]}</span>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      {guide.sections.map(section => (
        <section key={section.title} className="mt-10">
          <h2 className={heading}>{section.title}</h2>
          <p className="mt-3 leading-7">{section.body}</p>
          {section.points.length > 0 && (
            <ul className="mt-3 list-disc space-y-2 pl-6 leading-7 marker:text-violet-700">
              {section.points.map(point => <li className="pl-1" key={point}>{point}</li>)}
            </ul>
          )}
        </section>
      ))}
      <div className="[&_h2]:scroll-mt-24"><FAQSection faqs={guide.faqs} /></div>
      <section className="mt-10 rounded-xl bg-violet-50 p-5">
        <h2 className="font-bold">More from Enjoy4Game</h2>
        <ul className="mt-2">
          {guide.related.map(([label, href]) => <li key={href}><Link className={linkStyle + ' inline-block py-2'} href={href}>{label}</Link></li>)}
        </ul>
      </section>
      <section id="sources" className="mt-10 scroll-mt-24 border-t border-border pt-6">
        <h2 className="font-bold">Sources</h2>
        <ul className="mt-3 text-sm">
          {guide.sources.map(([label, href]) => (
            <li key={href}><a className={linkStyle + ' inline-block py-2.5'} href={href}>{label}</a></li>
          ))}
        </ul>
      </section>
    </article>
  );
}

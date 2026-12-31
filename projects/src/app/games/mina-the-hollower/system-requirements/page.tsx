import { ArticleImage } from '@/components/article-media';
import {
 ActionTable,
 BlufBox,
 SearchAnswerPanel,
 SourceCheckTable,
 StatusPanel,
} from '@/components/guide-blocks';
import { MinaArticle } from '@/components/mina-the-hollower-article';
import {
 createMinaMetadata,
 minaFeatureRows,
 minaImages,
 minaMacLinuxSpecs,
 minaSpecActionRows,
 minaSpecJumpLinks,
 minaSpecSearchIntent,
 minaSpecSourceRows,
 minaSpecStatusItems,
 minaWindowsSpecs,
} from '@/lib/mina-the-hollower';

const title = 'Mina the Hollower System Requirements - PC, Mac & Linux Specs';
const description =
 'Check Mina the Hollower’s PC, Mac, and Linux specs, including which Windows and macOS versions Steam supports and the game’s glibc 2.36 minimum.';
const canonical = '/games/mina-the-hollower/system-requirements';

export const metadata = createMinaMetadata({
 title,
 description,
 canonical,
 image: minaImages.screenshot2,
});

const faqs = [
 {
 question: 'What are Mina the Hollower minimum PC specs?',
 answer:
 'For a supported Steam setup, use 64-bit Windows 10 or later. The game lists an Intel Core 4th generation or AMD Bulldozer CPU, 4 GB RAM, Intel HD 5000 or Radeon HD 7000 or Nvidia 900 Series graphics, DirectX 12, and 860 MB of available storage.',
 },
 {
 question: 'Does Mina the Hollower have recommended PC specs?',
 answer:
 'Steam lists a 64-bit processor and operating system in the Windows recommended section. It does not publish a separate recommended CPU, GPU, or performance target.',
 },
 {
 question: 'Does Mina the Hollower support Mac?',
 answer:
 'Yes. The game lists macOS 11, Apple M1, 4 GB RAM, and 860 MB of storage as minimums. The Steam client no longer runs on macOS 11, so use macOS 12 or later for Steam.',
 },
 {
 question: 'What does Mina the Hollower require on Linux?',
 answer: 'The Steam listing requires a 64-bit Linux system with glibc 2.36 or later. Check your distro version before buying if you use an older Linux release.',
 },
 {
 question: 'Does Mina the Hollower support controller?',
 answer:
 'Yes. Steam lists full controller support for Mina the Hollower.',
 },
];

export default function MinaSystemRequirementsPage() {
 return (
 <MinaArticle
 title={title}
 description={description}
 canonical={canonical}
 label="System Requirements"
 heroImage={minaImages.screenshot2}
 heroAlt="Mina the Hollower system requirements guide image"
 faqs={faqs}
 >
 <BlufBox title="Specs Answer">
 <p>
 <strong>Check your operating system before buying on Steam.</strong>{' '}
 Use 64-bit Windows 10 or later, or macOS 12 or later on an Apple M1 or newer.
 For native Linux, check for 64-bit and glibc 2.36 or later. The game lists 4 GB RAM
 and 860 MB of available storage across all three systems.
 </p>
 </BlufBox>

 <SearchAnswerPanel
 title="Mina the Hollower Specs Quick Answer"
 answer="The game lists 4 GB RAM and 860 MB of storage. Steam supports 64-bit Windows 10 or later and macOS 12 or later. The native Linux build requires glibc 2.36 or later."
 intentRows={minaSpecSearchIntent}
 jumpLinks={minaSpecJumpLinks}
 />

 <StatusPanel items={minaSpecStatusItems} />

 <section className="prose-game" id="windows-minimum">
 <h2>Windows Minimum Specs</h2>
 <ArticleImage
 src={minaImages.screenshot2}
 alt="Mina the Hollower Windows minimum specs"
 caption="Check the game’s hardware minimums and the Steam client’s Windows requirements before buying."
 />
 </section>

 <div className="my-6 overflow-hidden rounded-lg border border-border bg-white">
 <table className="w-full text-sm">
 <thead>
 <tr className="border-b border-border bg-mist">
 <th className="px-4 py-3 text-left font-medium text-muted-foreground">Component</th>
 <th className="px-4 py-3 text-left font-medium text-muted-foreground">Official minimum or note</th>
 </tr>
 </thead>
 <tbody>
 {minaWindowsSpecs.map(([component, value]) => (
 <tr key={component} className="border-b border-border last:border-0">
 <th scope="row" className="px-4 py-3 text-left font-semibold text-foreground">{component}</th>
 <td className="px-4 py-3 text-muted-foreground">{value}</td>
 </tr>
 ))}
 </tbody>
 </table>
 </div>

 <section className="prose-game">
 <h2 id="mac-linux">Mac, Linux, Controller, and Cloud</h2>
 <ArticleImage
 src={minaImages.screenshot3}
 alt="Mina the Hollower Mac Linux controller and cloud support"
 caption="Steam lists macOS and Linux support alongside full controller support and Steam Cloud."
 />
 </section>

 <div className="my-6 overflow-hidden rounded-lg border border-border bg-white">
 <table className="w-full text-sm">
 <thead>
 <tr className="border-b border-border bg-mist">
 <th className="px-4 py-3 text-left font-medium text-muted-foreground">Area</th>
 <th className="px-4 py-3 text-left font-medium text-muted-foreground">Official note</th>
 </tr>
 </thead>
 <tbody>
 {minaMacLinuxSpecs.map(([area, note]) => (
 <tr key={area} className="border-b border-border last:border-0">
 <th scope="row" className="px-4 py-3 text-left font-semibold text-foreground">{area}</th>
 <td className="px-4 py-3 text-muted-foreground">{note}</td>
 </tr>
 ))}
 </tbody>
 </table>
 </div>

 <section className="prose-game">
 <h2 id="steam-features">Steam Feature Support</h2>
 <ArticleImage
 src={minaImages.screenshot7}
 alt="Mina the Hollower Steam features"
 caption="Controller support and Steam Cloud are practical setup details to check before choosing PC or handheld play."
 />
 </section>

 <div className="my-6 overflow-hidden rounded-lg border border-border bg-white">
 <table className="w-full text-sm">
 <thead>
 <tr className="border-b border-border bg-mist">
 <th className="px-4 py-3 text-left font-medium text-muted-foreground">Feature</th>
 <th className="px-4 py-3 text-left font-medium text-muted-foreground">Status</th>
 </tr>
 </thead>
 <tbody>
 {minaFeatureRows.slice(1, 6).map(([feature, status]) => (
 <tr key={feature} className="border-b border-border last:border-0">
 <th scope="row" className="px-4 py-3 text-left font-semibold text-foreground">{feature}</th>
 <td className="px-4 py-3 text-muted-foreground">{status}</td>
 </tr>
 ))}
 </tbody>
 </table>
 </div>

 <h2 className="mb-4 mt-10 text-2xl font-bold text-foreground">5-Step Spec Check Plan</h2>
 <ActionTable rows={minaSpecActionRows} />

 <SourceCheckTable title="Mina the Hollower Specs Sources" rows={minaSpecSourceRows} />
 </MinaArticle>
 );
}

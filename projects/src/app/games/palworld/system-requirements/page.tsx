import Link from "next/link";
import { BlufBox, SearchAnswerPanel } from "@/components/guide-blocks";
import { PalworldArticle } from "@/components/palworld-article";
import { createPalworldMetadata, palworldImages, palworldSpecRows } from "@/lib/palworld";

const title = "Palworld System Requirements: PC Specs & How Many GB It Needs";
const description =
  "Check current Palworld PC requirements, compare minimum and recommended hardware, and see why Steam lists 40 GB of free SSD space.";
const canonical = "/games/palworld/system-requirements";

export const metadata = createPalworldMetadata({
  title,
  description,
  canonical,
  image: palworldImages.siteHero,
});

const faqs = [
  {
    question: "What are the minimum requirements to run Palworld?",
    answer:
      "Steam lists 64-bit Windows 10, an Intel Core i5-9400F, 16 GB RAM, a GeForce GTX 1660, DirectX 11, broadband internet, and 40 GB free on an SSD.",
  },
  {
    question: "How many GB is Palworld? How much storage does it need?",
    answer:
      "Steam lists 40 GB of available SSD space for both tiers. Use that figure to check the free space on your install drive. The download size and extra space needed for a particular update can differ.",
  },
  {
    question: "What are the recommended specs for smooth performance?",
    answer:
      "Steam recommends 64-bit Windows 11, an Intel Core i5-12400 or AMD Ryzen 5 5600X, 32 GB RAM, and a GeForce RTX 3060 Ti or Radeon RX 6700 XT. DirectX, network, and SSD requirements are the same for both tiers.",
  },
  {
    question: "Which requirements should I use for Palworld 1.0?",
    answer:
      "Use the current storefront requirements. Steam lists the GTX 1660 as the minimum GPU. Pocketpair notes that performance can vary with the number of active Pals.",
  },
  {
    question: "Can Palworld run on Steam Deck?",
    answer:
      "Valve currently lists Palworld as Steam Deck Verified. Check the compatibility details on Steam for handheld-specific information.",
  },
  {
    question: "Is Palworld playable on mobile?",
    answer:
      "Palworld Mobile is a separate game from KRAFTON's PUBG Studios. Use the mobile game's official site for its availability and device requirements.",
  },
];

const searchIntentRows = [
  {
    query: "Palworld minimum requirements",
    answer: "i5-9400F, 16 GB RAM, GTX 1660, DirectX 11, and 40 GB free on an SSD.",
    href: "#specs",
    label: "Minimum",
  },
  {
    query: "Palworld recommended requirements",
    answer: "i5-12400 or Ryzen 5 5600X, 32 GB RAM, and RTX 3060 Ti or RX 6700 XT.",
    href: "#specs",
    label: "Recommended",
  },
  {
    query: "Will Palworld 1.0 need better specs",
    answer: "Compare your PC against the current storefront requirements before relying on an older guide.",
    href: "#will-1-0-change-this",
    label: "1.0 impact",
  },
];

const jumpLinks = [
  { href: "#specs", label: "Specs" },
  { href: "#will-1-0-change-this", label: "1.0 impact" },
  { href: "#other-platforms", label: "Other platforms" },
  { href: "/games/palworld/1-0-release-date", label: "1.0 release" },
];

export default function PalworldSystemRequirementsPage() {
  return (
    <PalworldArticle
      title={title}
      description={description}
      canonical={canonical}
      label="System Requirements"
      heroImage={palworldImages.siteHero}
      heroAlt="Palworld system requirements PC specs"
      faqs={faqs}
      lastModified="2026-12-29"
      showSources={false}
    >
      <SearchAnswerPanel
        title="What PC specs do you need to run Palworld?"
        answer="Steam lists an i5-9400F, a GTX 1660, and 16 GB RAM as the minimum. Both PC tiers require 40 GB free on an SSD. Compare the rest of your system against the table below."
        intentRows={searchIntentRows}
        jumpLinks={jumpLinks}
      />

      <BlufBox title="Quick Verdict">
        <p>
          <strong>Check your graphics card and install drive before you download.</strong>{" "}
          A PC with a GTX 1660 and 16 GB RAM matches those two minimum entries. If you use a hard drive,
          choose an SSD with at least 40 GB free. Compare your processor and Windows version in the table
          before deciding which tier you meet.
        </p>
      </BlufBox>

      <section id="specs">
        <h2 className="mb-4 text-xl font-bold text-foreground">Official Minimum vs. Recommended Specs</h2>
        <div className="overflow-x-auto rounded-lg border border-border bg-white">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-mist">
                <th className="px-4 py-3 text-left font-semibold text-foreground">Component</th>
                <th className="px-4 py-3 text-left font-semibold text-foreground">Minimum</th>
                <th className="px-4 py-3 text-left font-semibold text-foreground">Recommended</th>
              </tr>
            </thead>
            <tbody>
              {palworldSpecRows.map(([component, min, rec]) => (
                <tr key={component} className="border-b border-border last:border-0">
                  <td className="px-4 py-3 font-medium text-foreground">{component}</td>
                  <td className="px-4 py-3 text-muted-foreground">{min}</td>
                  <td className="px-4 py-3 text-muted-foreground">{rec}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Checked December 29, 2026 against{" "}
          <a href="https://store.steampowered.com/app/1623730/Palworld/" className="text-foreground underline">
            Steam
          </a>{" "}
          and the{" "}
          <a href="https://store.epicgames.com/p/palworld-e691bb" className="text-foreground underline">
            Epic Games Store
          </a>.
        </p>
      </section>

      <section id="will-1-0-change-this" className="my-10">
        <h2 className="mb-4 text-xl font-bold text-foreground">Which Specs Apply to Palworld 1.0?</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          The table reflects the current Windows release. Pocketpair notes that performance can vary with
          the number of active Pals. If you are comparing older benchmarks, check their game version and
          whether the test was done around a busy base. See the{" "}
          <Link href="/games/palworld/1-0-release-date" className="text-foreground underline">
            1.0 release date guide
          </Link>{" "}
          for the release timeline.
        </p>
      </section>

      <section id="other-platforms" className="my-10">
        <h2 className="mb-4 text-xl font-bold text-foreground">Console, Steam Deck, and Mobile</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          PlayStation and Xbox players should check their console storefront for available versions and
          storage details. Steam currently marks Palworld as Deck Verified. For phone and tablet information,
          see the separate{" "}
          <a href="https://www.palworldmobile.com/en" className="text-foreground underline">
            Palworld Mobile site
          </a>.
        </p>
      </section>
    </PalworldArticle>
  );
}

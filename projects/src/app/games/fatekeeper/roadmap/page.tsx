import { PlayerGuide, playerMetadata, type PlayerGuideData } from '@/components/player-guide';

const path = '/games/fatekeeper/roadmap';

const guide: PlayerGuideData = {
  "game": "Fatekeeper",
  "hub": "/games/fatekeeper",
  "title": "Fatekeeper Roadmap – Next Update, Arena Mode and 1.0",
  "description": "See what changed in Fatekeeper 0.1.4.1, what the winter update could add to the campaign and when to return for new areas or Arena Mode.",
  "h1": "Fatekeeper roadmap and when to return",
  "category": "Update guide",
  "answer": "If you finished the opening campaign and want a new area to explore, wait for the first major content update. Paraglacial is aiming for winter, with no exact date announced. If you were waiting for controller support, you can come back now. The November 4 hotfix also fixed several rebinding problems.",
  "facts": [
    [
      "Latest patch checked",
      "0.1.4.1"
    ],
    [
      "Campaign expansion",
      "Winter target"
    ],
    [
      "Version 1.0",
      "No fixed date"
    ]
  ],
  "table": {
    "title": "What changed since you last played?",
    "intro": "Find the last update you remember. The first four rows cover playable changes in 2026. The final two cover what Paraglacial hopes to deliver next.",
    "headers": [
      "Update",
      "What changed",
      "What it means for you"
    ],
    "rows": [
      [
        "June 11 · 0.1.2",
        "A new save spot in the Forgotten Halls",
        "Look for it before the first large encounter if you had to repeat a long section."
      ],
      [
        "July 30 · 0.1.3",
        "A radial menu and a way to reset skills",
        "Check the chart table in Haven for a respec potion before starting a new character."
      ],
      [
        "Oct 30 · 0.1.4",
        "Controller support and five new languages",
        "Try the game again if keyboard controls or the English text stopped you."
      ],
      [
        "Nov 4 · 0.1.4.1",
        "Rebinding fixes, sensitivity controls and an inverted look option",
        "Revisit the gamepad settings if the camera felt awkward in October."
      ],
      [
        "Winter plan",
        "New campaign areas and enemies",
        "The team estimates 1–2 extra hours. Wait for the release notes before planning a longer run."
      ],
      [
        "Arena proposal",
        "A separate mode the team hopes to include in that update",
        "Check for a specific Arena announcement before reinstalling for this feature."
      ]
    ]
  },
  "sections": [
    {
      "title": "Does the latest patch open a new area?",
      "body": "The November hotfix covers controls and interface fixes. Haven and the Forgotten Halls were already playable in June. If you see those names in patch notes, look at what changed there. Adding a save point can shorten a retry without extending the campaign. The winter announcement gives no area names or map count.",
      "points": [
        "For more story, look for a release announcement that names new campaign content and explains how to reach it.",
        "For a fresh run through familiar places, October’s update changed the contents of many chests and added optional boss health bars."
      ]
    },
    {
      "title": "How Arena Mode could fit into a campaign save",
      "body": "In its August development log, Paraglacial outlined a separate Arena where progress could also help your campaign character, and vice versa. The team wants that connection to be optional. The October update repeated the winter goal for more campaign content without giving Arena a launch date.",
      "points": [
        "Keep your existing save if you want to revisit it. The announcements do not say whether an old save will unlock Arena immediately.",
        "Before starting over, check the eventual patch notes for save compatibility, entry requirements and any rewards that carry between modes."
      ]
    },
    {
      "title": "How to tell when the winter update arrives",
      "body": "Open the Steam news archive below and check the newest dated post. A development log tells you what the studio is building. A release post tells you what you can play. For example, the October 26 preview announced controller plans, and the October 30 patch confirmed players could use them.",
      "points": []
    }
  ],
  "faqs": [
    {
      "question": "Is the winter update guaranteed by December 31?",
      "answer": "No. The August and October announcements give a season without a firm day or a year-end deadline."
    },
    {
      "question": "When could Fatekeeper reach 1.0?",
      "answer": "Steam lists an Early Access launch on June 2, 2026 and a development estimate of 18 months. Counting forward gives roughly December 2027. Paraglacial has yet to confirm a release date."
    },
    {
      "question": "Can I play the full 15-hour story now?",
      "answer": "The developer estimates about two hours for the opening Early Access content. Around 15 hours is the goal for the finished game. The planned winter addition is only one step toward that goal."
    },
    {
      "question": "Which languages arrived with controller support?",
      "answer": "German, French, Russian, Ukrainian and Simplified Chinese arrived in 0.1.4. The studio says some translations are still being refined."
    }
  ],
  "sources": [
    [
      "Paraglacial on Steam · Patch archive and November hotfix",
      "https://steamcommunity.com/app/2186990/allnews/"
    ],
    [
      "Paraglacial · August development log and winter plans",
      "https://store.steampowered.com/news/app/2186990/view/670626123911005294"
    ],
    [
      "Paraglacial · October controller and language update",
      "https://store.steampowered.com/news/app/2186990/view/707787161892554740"
    ],
    [
      "Steam · Early Access timing and full game estimates",
      "https://store.steampowered.com/app/2186990/Fatekeeper/"
    ]
  ],
  "related": [
    [
      "Plan a session and find your save files",
      "/games/fatekeeper/length"
    ],
    [
      "Check launch details and platforms",
      "/games/fatekeeper/release-date"
    ],
    [
      "Decide whether to buy during Early Access",
      "/games/fatekeeper/is-it-worth-it"
    ]
  ],
  "checked": "2026-12-13"
};

export const metadata = playerMetadata(guide, path);

export default function Page() {
  return <PlayerGuide guide={guide} path={path} />;
}

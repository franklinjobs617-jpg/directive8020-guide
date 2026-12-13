import { PlayerGuide, playerMetadata, type PlayerGuideData } from '@/components/player-guide';

const path = '/free-single-player-games-steam';

const guide: PlayerGuideData = {
  "game": "Free Steam games",
  "hub": "/best-free-games-steam-2026",
  "title": "5 Best Free Single-Player Steam Games in 2026 | 1 GB or Less",
  "description": "Pick a free Steam game for one player with 100 MB to 1 GB of listed Windows storage. Compare puzzles, stories and art games, then skip the paid extras.",
  "h1": "5 free single-player games on Steam that fit in 1 GB",
  "category": "Solo PC picks",
  "answer": "Start with 20 Small Mazes if you want a puzzle you can finish in an evening. For a quick break, try Travellin Cats in Jingle Jam. Both list just 100 MB of Windows storage, and you can play either one without waiting for teammates or opponents.",
  "facts": [
    [
      "Free base games",
      "5 picks"
    ],
    [
      "Windows space",
      "100 MB–1 GB"
    ],
    [
      "Players needed",
      "Just you"
    ]
  ],
  "table": {
    "title": "Which game fits your evening?",
    "intro": "Choose a title to open its Steam store page. These are the minimum Windows storage figures on Steam. Leave a little extra room for installation and updates.",
    "headers": [
      "Game",
      "Space",
      "Pick it if you want to…"
    ],
    "rows": [
      [
        "20 Small Mazes",
        "100 MB",
        "Solve twenty puzzles with a clear finish line. The developer estimates about one to two hours."
      ],
      [
        "Travellin Cats in Jingle Jam",
        "100 MB",
        "Spot 200 cats across two winter scenes. You can use hints when the last few are hard to see."
      ],
      [
        "A Raven Monologue",
        "174 MB",
        "Follow a short, wordless story through hand-drawn scenes and piece together what happened."
      ],
      [
        "Coloring Pixels",
        "500 MB",
        "Fill numbered squares at your own pace. The base game includes more than 90 free levels."
      ],
      [
        "Poco",
        "1 GB",
        "Explore a tiny world as a clown, find objects and help a group of unusual friends build a rocket."
      ]
    ],
    "storeLinks": [
      "https://store.steampowered.com/app/2570630/",
      "https://store.steampowered.com/app/2608050/",
      "https://store.steampowered.com/app/744810/",
      "https://store.steampowered.com/app/897330/",
      "https://store.steampowered.com/app/3454610/"
    ]
  },
  "sections": [
    {
      "title": "Two games fit the same 100 MB budget",
      "body": "The deciding factor is how soon you might need to stop. If you have ten minutes before a call, set yourself a target of ten cats in Jingle Jam. Start in one corner, scan a single street and use a hint if you get stuck. Ten cats is a personal challenge you can finish without clearing a whole scene.",
      "points": [
        "For a longer puzzle session, choose 20 Small Mazes. You’ll need a keyboard and mouse on PC. One puzzle asks you to type, and a few rely on English.",
        "Playing with the sound off? The developer confirms that none of the mazes require audio or color recognition.",
        "For a late-night cat hunt, try night mode and adjust the brightness before you start searching."
      ]
    },
    {
      "title": "Choose how much attention you want to give the game",
      "body": "Poco is the pick for a story where you get to do the investigating. Talk to the characters and follow their requests to figure out which objects matter. If you prefer a quiet story, follow the raven’s encounters in A Raven Monologue and decide for yourself what they mean.",
      "points": [
        "If you’d rather solve a problem than interpret a story, Poco also gives you minigames to complete along the way.",
        "For something to do while listening to a podcast, choose Coloring Pixels. Pick one number and fill its matching squares. If the numbers are hard to read, try a different font or contrast setting."
      ]
    },
    {
      "title": "How to get the free game when Steam shows a price",
      "body": "Open the game’s Steam link below. Look for the box with the exact game title and the Play Game button. Check that it says Free or Free To Play in your region before installing.",
      "points": [
        "Jingle Jam appears in paid collections alongside other cat games. The standalone Jingle Jam listing has its own free button.",
        "Poco’s soundtrack and A Raven Monologue’s fan pack are optional extras. You can skip both.",
        "Coloring Pixels sells extra picture packs. Start with the free levels before choosing another set."
      ]
    }
  ],
  "faqs": [
    {
      "question": "Do any of these games need a second player?",
      "answer": "No. All five Steam listings include Single-player. You can start the activities above without joining a public match, finding a partner or hosting a lobby."
    },
    {
      "question": "Are these demos or limited free weekends?",
      "answer": "Each of the five has a free base game on Steam. We excluded demos, prologues and temporary weekend offers. These are our 2026 picks, including games released in earlier years."
    },
    {
      "question": "Will a game listed at 100 MB use exactly 100 MB of internet data?",
      "answer": "The number is the free disk space listed for Windows. Check Steam’s install prompt for the current download size and space needed on your selected drive."
    },
    {
      "question": "Can I play these games without Wi-Fi?",
      "answer": "Single-player tells you how many people you need. If you’re planning for a trip, install and launch your choice while connected, then test it in Steam Offline Mode before leaving."
    }
  ],
  "sources": [
    [
      "20 Small Mazes on Steam",
      "https://store.steampowered.com/app/2570630/"
    ],
    [
      "Travellin Cats in Jingle Jam on Steam",
      "https://store.steampowered.com/app/2608050/"
    ],
    [
      "A Raven Monologue on Steam",
      "https://store.steampowered.com/app/744810/"
    ],
    [
      "Coloring Pixels on Steam",
      "https://store.steampowered.com/app/897330/"
    ],
    [
      "Poco on Steam",
      "https://store.steampowered.com/app/3454610/"
    ]
  ],
  "related": [
    [
      "Browse more free Steam games, including multiplayer picks",
      "/best-free-games-steam-2026"
    ],
    [
      "Find a game by genre",
      "/best-of"
    ]
  ],
  "checked": "2026-12-13"
};

export const metadata = playerMetadata(guide, path);

export default function Page() {
  return <PlayerGuide guide={guide} path={path} />;
}

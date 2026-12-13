import { PlayerGuide, playerMetadata, type PlayerGuideData } from '@/components/player-guide';

const path = '/games/enginefall/ps5-xbox-crossplay-invites';

const guide: PlayerGuideData = {
  "game": "Enginefall",
  "hub": "/games/enginefall",
  "title": "Can PS5 and Xbox Friends Join an Enginefall PC Playtest?",
  "description": "Can a PS5 or Xbox friend join your Enginefall playtest? Check the launch plan, Steam invite rules and the point where two PC players can finally team up.",
  "h1": "Can PS5 or Xbox players join a friend in Enginefall?",
  "category": "Crossplay and invites",
  "answer": "No. A friend on PS5 or Xbox Series X or S can’t join your Enginefall session from that console. Red Rover plans to launch on PC first. If you both have Windows PCs, check whether each Steam library contains Enginefall Playtest before you try to form a group.",
  "facts": [
    [
      "Planned launch",
      "PC via Steam in 2027"
    ],
    [
      "Console release",
      "No date announced"
    ],
    [
      "December test",
      "Free on Steam"
    ]
  ],
  "table": {
    "title": "Can your group play together?",
    "intro": "Start with the device each person will actually use. For two PC players, check how far each person has made it into the test.",
    "headers": [
      "Your setup",
      "Can you team up?",
      "What to do next"
    ],
    "rows": [
      [
        "PC and PS5",
        "No PS5 version announced",
        "Ask if your friend has a Windows PC that meets the Steam requirements."
      ],
      [
        "PC and Xbox",
        "No Xbox version announced",
        "Skip the Game Pass purchase. A subscription won’t unlock this Steam test on Xbox."
      ],
      [
        "PS5 and Xbox",
        "Neither has a confirmed build",
        "Choose another game for this session and wait for news about both platforms."
      ],
      [
        "Two PCs, one player waiting for access",
        "One player still needs entry",
        "Check Steam Playtest invite eligibility or the developer’s access instructions for that round."
      ],
      [
        "Two PCs, both admitted",
        "Yes, during a playable test",
        "In the December build, finish both solo tutorials and meet in Open Rails."
      ]
    ]
  },
  "sections": [
    {
      "title": "What the developers said about consoles",
      "body": "In a May 2026 player Q&A, Red Rover’s John King said the team was looking into console versions after the PC launch. Steam now lists 2027 for PC. If you’re waiting to play with a console friend, look for two announcements before setting a date.",
      "points": [
        "A release announcement that names your friend’s console.",
        "Confirmation that players on that console can join the same sessions as Steam players."
      ]
    },
    {
      "title": "When your friend can’t get into the playtest",
      "body": "A Steam Playtest invitation gives someone access to the test. Valve requires you to have been Steam friends for at least 30 days to use that invitation feature. If you added each other yesterday, check the developer’s separate entry options.",
      "points": [
        "For the December 10–14, 2026 test, Red Rover offered free keys through Enginefall Rewards. Claiming one required a public Steam profile. A Steam access request alone carried no guarantee.",
        "To use a key, open Games in the Steam desktop client, choose Activate a Product on Steam and enter the code. Look for Enginefall Playtest in your library.",
        "Already redeemed a key? Returning testers kept access for December. Check the latest test announcement for server dates before arranging another session."
      ]
    },
    {
      "title": "When both players can launch but can’t group up",
      "body": "Imagine you added each other on Steam this morning and each already has access. You can both start the game, but your friend is still on the second tutorial mission. You can skip the Steam Playtest invitation because you’re both in. The December build makes both tutorial missions solo. Finish them separately, return to Open Rails and send the in-game invitation there.",
      "points": []
    }
  ],
  "faqs": [
    {
      "question": "Can I redeem an Enginefall Steam key on my console?",
      "answer": "No. The key adds the playtest to a Steam account. It gives you no PlayStation Store or Xbox license."
    },
    {
      "question": "Does online co-op on the Steam page mean crossplay?",
      "answer": "No. Online co-op tells you that players can work together online. You still need confirmation that your specific pair of platforms can connect."
    },
    {
      "question": "Why is the playtest still in my library between sessions?",
      "answer": "Steam lets a developer close a test while players keep access on their accounts. Check the next server window before you look for another key or reinstall."
    }
  ],
  "sources": [
    [
      "Red Rover’s John King on console plans",
      "https://www.reddit.com/r/Games/comments/1tjnay2/comment/on3rgm0/"
    ],
    [
      "Steam listing and Windows requirements",
      "https://store.steampowered.com/app/2437390/Enginefall/"
    ],
    [
      "Valve’s Steam Playtest friend invite rules",
      "https://partner.steamgames.com/doc/features/playtest"
    ],
    [
      "Red Rover’s December FAQ and tutorial patch notes",
      "https://steamcommunity.com/app/2437390/allnews/"
    ],
    [
      "Official Enginefall Rewards portal",
      "https://rewards.enginefall.com/"
    ]
  ],
  "related": [
    [
      "Plan your first Enginefall run",
      "/games/enginefall-beginner-guide"
    ],
    [
      "How to extract with your loot",
      "/games/enginefall/how-to-extract"
    ]
  ],
  "checked": "2026-12-13"
};

export const metadata = playerMetadata(guide, path);

export default function Page() {
  return <PlayerGuide guide={guide} path={path} />;
}

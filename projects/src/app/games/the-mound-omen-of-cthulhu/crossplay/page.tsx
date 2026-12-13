import { PlayerGuide, playerMetadata, type PlayerGuideData } from '@/components/player-guide';

const path = '/games/the-mound-omen-of-cthulhu/crossplay';

const guide: PlayerGuideData = {
  "game": "The Mound",
  "hub": "/games/the-mound-omen-of-cthulhu",
  "title": "The Mound Omen of Cthulhu Crossplay and Lobby Codes",
  "description": "Play The Mound with friends on Steam, PS5 and Xbox Series X/S. Find a lobby by code, keep it private and fix a missing crossplay session.",
  "h1": "The Mound: Omen of Cthulhu crossplay guide",
  "category": "Co-op setup",
  "answer": "Yes, The Mound: Omen of Cthulhu supports crossplay between PC, PS5 and Xbox Series X/S. Have one player host an online lobby and send its join code to the others. To keep the session private, the host can also set a password. Up to four people can play together, including the host.",
  "facts": [
    [
      "Online co-op",
      "2–4 players"
    ],
    [
      "Find a lobby",
      "Join code"
    ],
    [
      "Private access",
      "Optional password"
    ]
  ],
  "table": {
    "title": "Who can join your group?",
    "intro": "Pick your pair below. For a group of three or four, have everyone use the same host’s code. Check online multiplayer access on each console before you start.",
    "headers": [
      "Your pair",
      "Can you play?",
      "Check first"
    ],
    "rows": [
      [
        "Steam + PS5",
        "Yes",
        "The PS5 player needs PlayStation Plus for online play."
      ],
      [
        "Steam + Xbox Series X/S",
        "Yes",
        "The Xbox player needs a Game Pass plan with console multiplayer."
      ],
      [
        "PS5 + Xbox Series X/S",
        "Yes",
        "Each player needs their own console’s online access. Either can host."
      ],
      [
        "Two players on one PS5",
        "No local split screen",
        "Sony lists one local player. Plan on separate devices for co-op."
      ]
    ]
  },
  "sections": [
    {
      "title": "Join a friend’s private lobby",
      "body": "Suppose you’re playing on Steam and your friend is on PS5. If your Steam invite list only shows Steam friends, you can still meet in the game.",
      "points": [
        "Host on Steam. Create an online lobby with crossplay enabled. If you want to limit entry to your group, set a session password.",
        "Send your friend the generated lobby code in a private message. If you set a password, label it separately so they know which one to enter first.",
        "Guest on PS5. Open the multiplayer session search and look up the lobby using the join code. Enter the optional password when prompted.",
        "Check that you can both see each other in the same lobby before leaving for the expedition. A pair expecting two more friends has two places left."
      ]
    },
    {
      "title": "Why a password alone won’t find the room",
      "body": "Early guides describe searching by a password because that was how patch 1.01 worked. On August 31, 2026, patch 1.04 introduced a code generated for each lobby. The code finds the session. The password controls who gets in. Quickmatch is useful if you want an available group, but it can put you in a different session from your friend.",
      "points": []
    },
    {
      "title": "If your friend still can’t get in",
      "body": "Start with what the guest sees. If the room appears and asks for a password, the search has already worked.",
      "points": [
        "No lobby appears. Have the host read the current code again, especially after recreating the room. Check Crossplay under gameplay options on both devices. Menu wording can vary.",
        "The code works for one person only. Check for pending game updates. If a Steam player opted into a test build, switch back to the default release. The developer disabled crossplay on the July open beta.",
        "The lobby appears but entry fails. Confirm the session password with the host and count the players already inside. Four people fill the room.",
        "Everyone joined but one voice is missing. Check the affected player’s microphone and in-game voice settings. Patch 1.05 addressed crossplay audio problems, so confirm the game is updated before recreating the lobby."
      ]
    }
  ],
  "faqs": [
    {
      "question": "Can three friends on three different platforms play together?",
      "answer": "Yes. A Steam player, a PS5 player and an Xbox Series X/S player can share one online lobby. The group still has room for a fourth player."
    },
    {
      "question": "Does it matter who hosts?",
      "answer": "It can matter for map access. For Tsathoggua’s Lair, choose the player who has unlocked the map. The developer says only the host needs that unlock for the rest of the crew to join."
    },
    {
      "question": "Can I use the same code next time?",
      "answer": "Ask for the code shown in the new lobby. Each lobby generates its own code, so an old message may point to a session that has ended."
    },
    {
      "question": "Does joining a friend move my save to their platform?",
      "answer": "Joining a crossplay session lets you play together. It does not establish that your save will transfer between Steam, PlayStation and Xbox. Check save support for the specific versions before switching platforms."
    }
  ],
  "sources": [
    [
      "ACE Team on Steam · crossplay between platforms",
      "https://steamcommunity.com/app/2569760/discussions/0/571540300205540478/"
    ],
    [
      "ACE Team · lobby codes, voice updates and host unlocks",
      "https://steamcommunity.com/app/2569760/allnews/"
    ],
    [
      "SteamDB · archived patch 1.04 notes",
      "https://steamdb.info/patchnotes/24958042/"
    ],
    [
      "ACE Team · July Steam beta limitations",
      "https://steamcommunity.com/app/2569760/discussions/0/572669961862957695/"
    ],
    [
      "PlayStation Store · local and online player counts",
      "https://store.playstation.com/en-us/product/EP6665-PPSA26223_00-MND0000000000000"
    ],
    [
      "PlayStation Store · PS Plus requirement",
      "https://store.playstation.com/en-us/product/EP6665-PPSA26223_00-MND00DELUXE00001"
    ],
    [
      "Xbox · cross-platform co-op and online access",
      "https://www.xbox.com/en-US/games/store/The-Mound-Omen-of-Cthulhu/9P1WWPB272WT"
    ]
  ],
  "related": [
    [
      "The Mound release and platform guide",
      "/games/the-mound-omen-of-cthulhu/release-date-platforms"
    ]
  ],
  "checked": "2026-12-13"
};

export const metadata = playerMetadata(guide, path);

export default function Page() {
  return <PlayerGuide guide={guide} path={path} />;
}

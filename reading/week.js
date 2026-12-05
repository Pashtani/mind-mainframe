// =====================================================================
//  THIS WEEK'S WORDS  (the only file you change each week)
//
//  How to update on GitHub:
//    1. Open reading/week.js on github.com and click the pencil (Edit) icon.
//    2. Select everything, delete it, and paste in the new week's file.
//    3. Click "Commit changes". The site updates in a minute or two.
//
//  Rules so nothing breaks:
//    - Keep every word inside "quotes".
//    - Keep the commas between items and the [ ] { } brackets.
//    - Change "id" every week (any new text works, a date is easiest).
//      A new id gives every student a fresh start on every activity.
// =====================================================================

const WEEK = {
  id: "2026-12-07",
  title: "R-Controlled Vowels",

  // Shown on the Word Study page, one line each.
  patternRules: [
    "The /ar/ sound spelled with ar (as in jar)",
    "The /ər/ sound spelled with er, ir, ur, ear, and or (as in nerve, sir, spur, earn, worth)",
    "The /or/ sound spelled with or, ore, and oar (as in torn, chore, hoarse)"
  ],

  // Sound groups for Word Sort. Every word here is also a spelling word,
  // so put the vocabulary words in their group too.
  // Use 2 or 3 groups. "key" is the number students press.
  sounds: [
    { key: "1", label: "ar", example: "jar",
      words: ["jar", "hard", "yard", "march", "barbed", "barred"] },
    { key: "2", label: "ər", example: "her",
      words: ["earn", "search", "pearl", "worth", "worst", "nerve", "spur", "serve", "lurk", "sir", "admirable", "affirmative"] },
    { key: "3", label: "or", example: "for",
      words: ["torn", "snort", "hoarse", "horse", "core", "chore", "boar", "bore", "score", "snore", "absorbent", "affordable"] }
  ],

  // Vocabulary words for Vocab Match and Example or Not.
  vocab: [
    { word: "barbed",
      definition: "having sharp points or hooks sticking out, like barbed wire on a fence",
      examples: [
        "The fence around the cow field had sharp metal points twisted along the wire.",
        "The fishhook had a tiny backward point so the fish could not slip off."
      ],
      nonexamples: [
        "The baby's blanket was soft and smooth all over.",
        "Mia ran her hand along the smooth, round stair railing."
      ] },
    { word: "barred",
      definition: "blocked or closed off with bars so no one can get through, like a barred window or gate",
      examples: [
        "The zoo kept the tiger behind thick metal bars so no one could get in.",
        "Workers put a gate with bars across the old mine so no one could enter."
      ],
      nonexamples: [
        "The front door was wide open, and everyone walked right in.",
        "The playground had no fence, so kids ran in and out freely."
      ] },
    { word: "admirable",
      definition: "so good that people look up to it and want to copy it, like being kind to a new student",
      examples: [
        "Jada helped a new student find her classroom on the first day.",
        "Leo practiced reading every night so he could read to his little brother.",
        "Kai kept running in the race even after he fell down."
      ],
      nonexamples: [
        "Owen took the last cookie and did not share with his sister."
      ] },
    { word: "affirmative",
      definition: "meaning \"yes\" or agreeing with something",
      examples: [
        "When Mom asked if Sam finished his homework, he nodded and said, \"Yes.\"",
        "The teacher asked who wanted extra recess, and everyone shouted, \"Yes!\""
      ],
      nonexamples: [
        "Ella shook her head no when her friend asked to borrow a crayon.",
        "Dad said, \"Not today,\" when Max asked to go to the park."
      ] },
    { word: "absorbent",
      definition: "able to soak up liquid, like a sponge or a paper towel",
      examples: [
        "Grace used a sponge to soak up the spilled juice.",
        "Leo dried his wet hands with a fluffy towel."
      ],
      nonexamples: [
        "The rain rolled right off Noah's plastic raincoat.",
        "The milk spilled on the metal tray and stayed in a puddle."
      ] },
    { word: "affordable",
      definition: "cheap enough that you have enough money to buy it",
      examples: [
        "Ava had $5 and bought a notebook that cost $3.",
        "Lucy found a book on sale for $1 and paid with coins from her piggy bank."
      ],
      nonexamples: [
        "Ben wanted a $200 bike but only had $10 saved.",
        "The toy cost more money than anyone in the family had."
      ] }
  ],

  // Word Chains. Each chain has its words in order, and one clue for
  // each step after the first word (so clues has one fewer item).
  chains: [
    { words: ["jar", "car", "bar", "barb", "barbed"],
      clues: ["Change the j to c.", "Change the c to b.", "Add a b to the end.", "Add -ed to the end."] },
    { words: ["yard", "hard", "card", "bard", "barred"],
      clues: ["Change the y to h.", "Change the h to c.", "Change the c to b.", "Sounds the same as bard, but means blocked with bars."] },
    { words: ["or", "for", "ford", "afford", "affordable"],
      clues: ["Add an f to the start.", "Add a d to the end.", "Add af to the start.", "Add -able to the end."] },
    { words: ["core", "bore", "chore", "snore", "score"],
      clues: ["Change the c to b.", "Change the b to ch.", "Change the ch to sn.", "Change the n to c."] },
    { words: ["sir", "fir", "firm", "affirm", "affirmative"],
      clues: ["Change the s to f.", "Add an m to the end.", "Add af to the start.", "Add -ative to the end."] }
  ]
};
